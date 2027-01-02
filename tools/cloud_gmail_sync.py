#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Pull Google Alerts / Google Scholar alert emails via an Apps Script HTTPS bridge.

Credential/config file: .workbuddy/secrets/gmail_bridge.json
  {"url": "https://script.google.com/macros/s/.../exec", "key": "<BRIDGE_KEY>"}

Modes:
  --inspect   fetch emails, save raw HTML samples, print parsed links (no writes)
  --dry-run   parse + deduplicate, print candidates (no writes)
  (default)   append new items to hazard news / scholar papers, rebuild chains
"""
import argparse
import datetime
import hashlib
import html as htmllib
import json
import os
import re
import shutil
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAMPLE_DIR = os.path.join(ROOT, "data", "gmail_bridge_samples")
STATE = os.path.join(ROOT, "data", "gmail_bridge_state.json")

INFO = ROOT
NEWS_JSON = os.path.join(ROOT, "data", "input", "glacier_related_news.json")
SCHOLAR_JSON = os.path.join(ROOT, "data", "scholar_papers.json")

# Widened keyword list (mirrored in tools/news_watch.py).
# Suggested extra Google Alert queries:
#   "Thorthormi OR siphon OR lake lowering", "site:bbs.bt \"glacial lake\"",
#   "site:kuenselonline.com GLOF", "冰湖溃决 OR 冰川 冰崩"
GLACIER_KW = re.compile(
    r"glacier|glacial|ice\s*avalanche|ice-rock|GLOF|lake\s*outburst|j[oö]kulhlaup|"
    r"cryosphere|permafrost|moraine|serac|ice\s*dam|ice\s*sheet|snow\s*avalanche|"
    r"siphon|lake\s*lowering|drawdown|bathymetric|icefall|Thorthormi|Thorthomi|"
    r"Tsho|Lunana|Sintaphu|Rapstreng|Punakha|"
    r"冰川|冰湖|冰崩|冰岩崩|冰碛|冰缘|冰冻圈|雪崩|虹吸|溃决|降水位|融雪洪水", re.I)
GOOGLE_SKIP = re.compile(r"google\.com|googleusercontent|gstatic|googleapis|schema\.org|w3\.org", re.I)


def opener():
    """Cloud runner uses direct HTTPS; honour standard proxy env vars if set."""
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or ""
    return urllib.request.build_opener(
        urllib.request.ProxyHandler({"https": proxy, "http": proxy})) if proxy else urllib.request.build_opener()


def unwrap(u):
    u = htmllib.unescape((u or "").strip())
    if "google.com/url?" in u.lower():
        try:
            q = urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
            u = q.get("url", q.get("q", [u]))[0]
        except Exception:
            pass
    u = u.split("#")[0]
    return u


def norm_title(s):
    return re.sub(r"[^a-z0-9\u4e00-\u9fa5]", "", str(s or "").lower())


def clean_text(s):
    return re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def fetch_bridge(days, op):
    base = os.environ.get("GMAIL_BRIDGE_URL", "").strip()
    key = os.environ.get("GMAIL_BRIDGE_KEY", "").strip()
    if not base or not key:
        return None
    url = base.rstrip("?&") + ("&" if "?" in base else "?") + \
        urllib.parse.urlencode({"key": key, "days": days})
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    raw = op.open(req, timeout=60).read().decode("utf-8", "replace")
    if raw.strip().startswith("unauthorized"):
        raise SystemExit("桥接密钥校验失败：检查 GMAIL_BRIDGE_KEY")
    return json.loads(raw)


def extract_links(html_s):
    out = []
    for m in re.finditer(r"<a\b[^>]*href=[\"']([^\"']+)[\"'][^>]*>(.*?)</a>", html_s or "", re.I | re.S):
        href = unwrap(m.group(1))
        text = clean_text(m.group(2))
        if not href.startswith("http") or GOOGLE_SKIP.search(href):
            continue
        if not text or len(text) < 12:
            continue
        ctx = clean_text(html_s[max(0, m.start() - 120):min(len(html_s), m.end() + 420)])
        out.append({"title": text[:260], "url": href[:500], "context": ctx[:520]})
    return out


def classify_mail(subject, frm):
    s = (subject or "") + " " + (frm or "")
    if "scholar" in s.lower():
        return "scholar"
    if "google alert" in s.lower() or "googlealerts" in s.lower():
        return "alert"
    return "other"


def classify_news(title, summary):
    s = (title + " " + summary).lower()
    if any(k in s for k in ("doi", "study", "paper", "journal", "论文", "研究")):
        return "research"
    if any(k in s for k in ("outlook", "展望", "forecast")):
        return "outlook"
    if any(k in s for k in ("policy", "warning system", "政策", "预警系统")):
        return "policy"
    return "assessment"


def lookup_openalex(title, op):
    """Resolve a Scholar alert title to a full OpenAlex record."""
    url = "https://api.openalex.org/works?" + urllib.parse.urlencode({
        "search": title[:180], "per-page": 3,
        "mailto": "glacier-platform@example.org",
    })
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "GlacierBridge/1.0"})
        rows = json.loads(op.open(req, timeout=25).read().decode("utf-8")).get("results", [])
    except Exception:
        return None
    nt = norm_title(title)
    for w in rows:
        if norm_title(w.get("title")) == nt or nt in norm_title(w.get("title")):
            return w
    return rows[0] if rows else None


def scholar_record(w, title):
    sys.path.insert(0, os.path.join(INFO, "tools"))
    from refresh_recent_papers import build_record
    return build_record(w)


def backup(path):
    """Cloud builds keep history in git; no local .bak files."""
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=7)
    ap.add_argument("--inspect", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--no-build", action="store_true")
    args = ap.parse_args()

    op = opener()
    data = fetch_bridge(args.days, op)
    if data is None:
        print("[SKIP] GMAIL_BRIDGE_URL / GMAIL_BRIDGE_KEY not configured", flush=True)
        return
    items = data.get("items", [])
    print("bridge fetched %d emails (%s)" % (len(items), data.get("generatedAt")), flush=True)
    if args.inspect:
        os.makedirs(SAMPLE_DIR, exist_ok=True)
        for i, m in enumerate(items[:6]):
            p = os.path.join(SAMPLE_DIR, "%02d.html" % (i + 1))
            open(p, "w", encoding="utf-8").write(m.get("html") or "")
            print("[MAIL]", i + 1, m.get("date"), classify_mail(m.get("subject"), m.get("from")),
                  "|", (m.get("subject") or "")[:100], "| links", len(extract_links(m.get("html"))))
            for l in extract_links(m.get("html"))[:6]:
                print("   ", l["title"][:80], "->", l["url"][:130])
        return

    news = json.load(open(NEWS_JSON, encoding="utf-8"))
    scholar = json.load(open(SCHOLAR_JSON, encoding="utf-8"))
    seen_news_url = {str(x.get("url", "")).split("?")[0].rstrip("/") for x in news["items"]}
    seen_news_title = {norm_title(x.get("title")) for x in news["items"]}
    seen_p_title = {norm_title(x.get("title")) for x in scholar["papers"]}
    seen_p_doi = {str(x.get("doi", "")).lower() for x in scholar["papers"] if x.get("doi")}

    new_news, new_papers = [], []
    for m in items:
        kind = classify_mail(m.get("subject"), m.get("from"))
        html_s = m.get("html") or ""
        links = extract_links(html_s)
        if kind == "alert":
            for l in links:
                if not GLACIER_KW.search(l["title"] + " " + l["context"]):
                    continue
                u0 = l["url"].split("?")[0].rstrip("/")
                nt = norm_title(l["title"])
                if u0 in seen_news_url or nt in seen_news_title:
                    continue
                seen_news_url.add(u0)
                seen_news_title.add(nt)
                summary = clean_text(l["context"])[:420]
                new_news.append({
                    "id": "RN-GALERT-" + hashlib.md5(u0.encode("utf-8")).hexdigest()[:10].upper(),
                    "date": str(m.get("date", ""))[:10],
                    "title": l["title"],
                    "category": classify_news(l["title"], summary),
                    "source": "Google Alert · " + (m.get("subject") or "As-it-happens"),
                    "summary": summary,
                    "url": l["url"],
                    "note": "Google Alert（as-it-happens）经 Apps Script 桥接自动接入；按现有口径去重。",
                    "location": {}
                })
        elif kind == "scholar":
            for l in links:
                if not GLACIER_KW.search(l["title"]):
                    continue
                nt = norm_title(l["title"])
                if nt in seen_p_title:
                    continue
                w = lookup_openalex(l["title"], op)
                if not w:
                    continue
                doi = str(w.get("doi") or "").lower().replace("https://doi.org/", "")
                if doi and doi in seen_p_doi:
                    continue
                rec = scholar_record(w, l["title"])
                seen_p_title.add(nt)
                if doi:
                    seen_p_doi.add(doi)
                new_papers.append(rec)
                time.sleep(0.25)

    print(json.dumps({"new_news": len(new_news), "new_papers": len(new_papers),
                      "news_titles": [x["title"][:90] for x in new_news[:12]],
                      "paper_titles": [x["title"][:90] for x in new_papers[:12]]},
                     ensure_ascii=False, indent=1), flush=True)
    if args.dry_run or not (new_news or new_papers):
        return

    if new_news:
        backup(NEWS_JSON)
        news["items"].extend(new_news)
        news["generatedAt"] = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        with open(NEWS_JSON + ".tmp", "w", encoding="utf-8") as f:
            json.dump(news, f, ensure_ascii=False, indent=1)
        os.replace(NEWS_JSON + ".tmp", NEWS_JSON)
    if new_papers:
        backup(SCHOLAR_JSON)
        scholar["papers"].extend(new_papers)
        scholar["generatedAt"] = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        with open(SCHOLAR_JSON + ".tmp", "w", encoding="utf-8") as f:
            json.dump(scholar, f, ensure_ascii=False, indent=1)
        os.replace(SCHOLAR_JSON + ".tmp", SCHOLAR_JSON)

    json.dump({"lastRun": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
               "emails": len(items), "new_news": len(new_news), "new_papers": len(new_papers)},
              open(STATE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    # Cloud build chain is executed by cloud_refresh.py; this script only updates data snapshots.


if __name__ == "__main__":
    main()
