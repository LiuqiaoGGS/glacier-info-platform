#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Broaden and continuously watch glacier-related news for the Glacier Information Platform.

Three capabilities (all best-effort; never blocks the daily refresh):
  1. Targeted + broad source polling:
     Google News RSS (en/zh, site-targeted and broad keywords), BBS WordPress REST API,
     Dialogue Earth RSS, ICIMOD RSS, bestbhutan sitemap, optional GDELT (NEWS_WATCH_GDELT=1).
  2. Modified-time re-check of already tracked article URLs (article:modified_time /
     dateModified / Last-Modified / sitemap <lastmod>) to catch in-page updates that
     have no new URL. Emits an explicit "(page updated)" news item when a tracked
     page changes.
  3. Shared, widened GLACIER_KW keyword list (also mirrored in cloud_gmail_sync.py).

Outputs (both gitignored from dist, kept as data snapshots):
  data/news_watch.json        auto-discovered news items (merged by extract_data.js)
  data/news_watch_state.json  seen URLs / last modified timestamps / last run time
"""
import concurrent.futures
import email.utils
import hashlib
import html as htmlmod
import json
import os
import re
import socket
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

ROOT = os.environ.get("GLACIER_ROOT") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
OUT = os.path.join(DATA, "news_watch.json")
STATE = os.path.join(DATA, "news_watch_state.json")
EXTRA = os.path.join(DATA, "extra_news.json")
PLATFORM = os.path.join(DATA, "platform_data.json")
UA = {"User-Agent": "Mozilla/5.0 (compatible; GlacierInfoPlatform/1.0)"}

# Widened keyword list: hazard + mitigation/adaptation + local place names (mirrored in cloud_gmail_sync.py).
GLACIER_KW = re.compile(
    r"glacier|glacial|ice\s*avalanche|ice-rock|GLOF|lake\s*outburst|j[oö]kulhlaup|"
    r"cryosphere|permafrost|moraine|serac|ice\s*dam|ice\s*sheet|snow\s*avalanche|"
    r"siphon|lake\s*lowering|drawdown|bathymetric|icefall|Thorthormi|Thorthomi|"
    r"Tsho|Lunana|Sintaphu|Rapstreng|Punakha|"
    r"冰川|冰湖|冰崩|冰岩崩|冰碛|冰缘|冰冻圈|雪崩|虹吸|溃决|降水位|融雪洪水", re.I)

# Core terms required in the TITLE for an auto-discovered item (avoid generic "climate change" noise).
CORE_KW = re.compile(
    r"glacier|glacial|GLOF|lake\s*outburst|ice\s*avalanche|ice-rock|permafrost|"
    r"moraine|siphon|Thorthormi|Thorthomi|Sintaphu|冰湖|冰川|冰崩|冰岩崩|虹吸|溃决|雪崩", re.I)
# Finance/stock-ticker noise (GLOF is also a ticker symbol in some feeds).
BAD_KW = re.compile(r"\$\d|\b(stock|stocks|shares|support|resistance|traders|earnings|etf|nasdaq|bullish|bearish)\b", re.I)
STOPWORDS = set("the a an of to in on for and or with by from at as is are was were its their this that "
                "two three new after amid over under into via says say step steps threat risks risk "
                "admin administration to strengthen".split())


def title_tokens(s):
    return {w for w in re.findall(r"[a-z0-9\u4e00-\u9fa5]+", str(s or "").lower())
            if len(w) > 2 and w not in STOPWORDS}


STORY_ENTITY = re.compile(
    r"shimla|himachal|thorthormi|thorthomi|sintaphu|bhutan|lunana|punakha|kashmir|"
    r"ladakh|nepal|alaska|peru|chile|iceland|greenland|tibet|xizang|kyrgyz|almaty|"
    r"indus|ganga|brahmaputra|pho\s*chu|palcacocha|luggye|rapstreng|gurez|drass|"
    r"喜马拉雅|不丹|西藏|尼泊尔|克什米尔|冰湖", re.I)
TOP_SOURCES = ("BBS", "Kuensel", "Dialogue Earth", "ICIMOD", "The Tribune", "Reuters", "AP", "AFP", "Xinhua", "Eos")


def near_dup(title, titles_tokens):
    t = title_tokens(title)
    if not t:
        return False
    for other in titles_tokens:
        if not other:
            continue
        inter = len(t & other)
        if inter >= 3 and inter / float(len(t | other)) >= 0.42:
            return True
    return False


def story_key(title, date_str):
    ents = sorted(set(m.group(0).lower() for m in STORY_ENTITY.finditer(title or "")))
    return (date_str[:10], ents[0]) if ents and date_str else None

QUERIES = [
    # Targeted Bhutan / HMA local sources (Google News RSS supports site: scoping)
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('site:bbs.bt (Thorthormi OR "glacial lake" OR GLOF) when:30d')
     + "&hl=en-US&gl=US&ceid=US:en", "BBS 定向"),
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('site:kuenselonline.com ("glacial lake" OR GLOF OR Thorthormi) when:30d')
     + "&hl=en-US&gl=US&ceid=US:en", "Kuensel 定向"),
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('site:dailybhutan.com (Thorthormi OR "glacial lake" OR GLOF) when:30d')
     + "&hl=en-US&gl=US&ceid=US:en", "Daily Bhutan 定向"),
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('site:bestbhutan.com (Thorthormi OR siphon OR GLOF) when:30d')
     + "&hl=en-US&gl=US&ceid=US:en", "Best Bhutan 定向"),
    # Broad global coverage
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('("glacial lake outburst" OR GLOF OR "ice avalanche" OR "glacier lake") when:7d')
     + "&hl=en-US&gl=US&ceid=US:en", "全球英文 7d"),
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('(Thorthormi OR ("siphon" "glacial lake") OR "lake lowering" OR "moraine dam") when:14d')
     + "&hl=en-US&gl=US&ceid=US:en", "冰湖工程缓解 14d"),
    ("gnews", "https://news.google.com/rss/search?q="
     + urllib.parse.quote('("冰湖溃决" OR "冰崩" OR "冰川" "冰湖" OR "虹吸" 冰湖) when:7d')
     + "&hl=zh-CN&gl=CN&ceid=CN:zh-Hans", "中文广域 7d"),
    # Direct publisher feeds / APIs
    ("bbs_wp", "https://www.bbs.bt/wp-json/wp/v2/posts?search="
     + urllib.parse.quote("glacial lake") + "&per_page=20", "BBS REST"),
    ("bbs_wp", "https://www.bbs.bt/wp-json/wp/v2/posts?search="
     + urllib.parse.quote("Thorthormi") + "&per_page=20", "BBS REST"),
    ("rss", "https://dialogue.earth/en/feed/", "Dialogue Earth RSS"),
    ("rss", "https://www.icimod.org/feed/", "ICIMOD RSS"),
]

MAX_NEW_PER_RUN = 30
MAX_TRACKED_PER_RUN = 20
MAX_AGE_DAYS = 45


def proxy_opener():
    proxy = None
    for host_port in ("127.0.0.1:7897", "127.0.0.1:7890", "127.0.0.1:10809"):
        try:
            s = socket.create_connection((host_port.split(":")[0], int(host_port.split(":")[1])), timeout=0.8)
            s.close()
            proxy = "http://" + host_port
            break
        except Exception:
            continue
    if not proxy:
        proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or ""
    return urllib.request.build_opener(
        urllib.request.ProxyHandler({"https": proxy, "http": proxy})) if proxy else urllib.request.build_opener()


OP = proxy_opener()


def get(url, timeout=20, retries=2):
    for i in range(retries + 1):
        try:
            return OP.open(urllib.request.Request(url, headers=UA), timeout=timeout)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and i < retries:
                time.sleep(1.5 * (i + 1))
                continue
            raise


def clean(s):
    s = htmlmod.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    return re.sub(r"\s+", " ", s).strip()


def norm_title(s):
    return re.sub(r"[^a-z0-9\u4e00-\u9fa5]", "", str(s or "").lower())


def norm_url(u):
    return str(u or "").split("?")[0].rstrip("/").lower()


def md5(s):
    return hashlib.md5(str(s).encode("utf-8")).hexdigest()


def parse_date(s):
    if not s:
        return ""
    try:
        return email.utils.parsedate_to_datetime(s).strftime("%Y-%m-%d")
    except Exception:
        m = re.match(r"(\d{4}-\d{2}-\d{2})", str(s))
        return m.group(1) if m else ""


def classify(title, summary):
    s = (title + " " + summary).lower()
    if any(k in s for k in ("study", "paper", "research", "doi:", "arxiv", "研究", "论文")):
        return "research"
    if any(k in s for k in ("policy", "government", "minister", "committee", "project", "funding", "plan", "政策", "工程", "监测", "降水位")):
        return "policy"
    if any(k in s for k in ("assessment", "survey", "report", "inventory", "risk", "评估", "调查", "实测")):
        return "assessment"
    if any(k in s for k in ("outlook", "review", "roundup", "展望", "综述", "复盘")):
        return "outlook"
    return "watch"


def load_json(path, default):
    if not os.path.exists(path):
        return default
    try:
        return json.load(open(path, encoding="utf-8"))
    except Exception:
        return default


def recent_enough(date_str):
    if not date_str:
        return True
    try:
        d = time.strptime(date_str[:10], "%Y-%m-%d")
        age = (time.time() - time.mktime(d)) / 86400.0
        return age <= MAX_AGE_DAYS and age >= -3
    except Exception:
        return True


def fetch_google_news(url, label):
    root = ET.fromstring(get(url, 25).read())
    out = []
    for it in root.findall(".//item"):
        title_raw = clean(it.findtext("title") or "")
        link = (it.findtext("link") or "").strip()
        pub = parse_date(it.findtext("pubDate") or "")
        desc = clean(it.findtext("description") or "")
        src_el = it.find("source")
        source = clean(src_el.text or "") if src_el is not None else label
        # Google News titles end with " - Publisher"; strip suffix for cleaner title.
        title = re.sub(r"\s+-\s+" + re.escape(source) + r"\s*$", "", title_raw).strip() or title_raw
        if not title or not link:
            continue
        if re.search(r"\b(archives?|category:|tag:)\b", title, re.I):
            continue
        if BAD_KW.search(title + " " + source):
            continue
        if not CORE_KW.search(title):
            continue
        out.append({"date": pub, "title": title, "url": link, "source": "Google News · " + source,
                    "summary": desc[:420], "channel": label})
    return out


def fetch_bbs_wp(url, label):
    arr = json.loads(get(url, 25).read().decode("utf-8"))
    out = []
    for p in arr if isinstance(arr, list) else []:
        title = clean(p.get("title", {}).get("rendered", ""))
        link = (p.get("link") or "").strip()
        pub = str(p.get("date", ""))[:10]
        mod = str(p.get("modified", ""))[:10]
        summary = clean(p.get("excerpt", {}).get("rendered", ""))[:420]
        if not title or not link or not CORE_KW.search(title):
            continue
        out.append({"date": pub, "modified": mod, "title": title, "url": link,
                    "source": "BBS（不丹广播公司）", "summary": summary, "channel": label})
    return out


def fetch_rss(url, label):
    root = ET.fromstring(get(url, 25).read())
    out = []
    for it in root.findall(".//item"):
        title = clean(it.findtext("title") or "")
        link = (it.findtext("link") or "").strip()
        pub = parse_date(it.findtext("pubDate") or "") or str(it.findtext("{http://purl.org/dc/elements/1.1/}date") or "")[:10]
        summary = clean(it.findtext("description") or "")[:420]
        if not title or not link or not CORE_KW.search(title):
            continue
        out.append({"date": pub, "title": title, "url": link, "source": label,
                    "summary": summary, "channel": label})
    return out


def fetch_channel(kind, url, label):
    try:
        if kind == "gnews":
            return fetch_google_news(url, label)
        if kind == "bbs_wp":
            return fetch_bbs_wp(url, label)
        return fetch_rss(url, label)
    except Exception as e:
        print("[WARN]", label, str(e)[:120], flush=True)
        return []


def fetch_sitemap_lastmod():
    """Map URL -> lastmod for bestbhutan sitemap (cheap in-page update detector)."""
    out = {}
    try:
        idx = ET.fromstring(get("https://bestbhutan.com/sitemap.xml", 20).read())
        locs = [(e.text or "").strip() for e in idx.iter() if e.tag.endswith("loc")]
        for loc in locs[:12]:
            if "sitemap" not in loc:
                continue
            root = ET.fromstring(get(loc, 20).read())
            for u in root.iter():
                if not u.tag.endswith("url"):
                    continue
                l = next(((c.text or "").strip() for c in u if c.tag.endswith("loc")), "")
                m = next(((c.text or "").strip() for c in u if c.tag.endswith("lastmod")), "")
                if l and m:
                    out[l] = m[:10]
    except Exception as e:
        print("[WARN] sitemap", repr(e)[:160], flush=True)
    return out


def page_modified(url, sitemap_map):
    if url in sitemap_map:
        return sitemap_map[url]
    try:
        r = get(url, 15)
        raw = r.read(400000).decode("utf-8", "replace")
        for pat in (r'property="article:modified_time"\s+content="([^"]+)"',
                    r'"dateModified"\s*:\s*"([^"]+)"',
                    r'name="last-modified"\s+content="([^"]+)"'):
            m = re.search(pat, raw, re.I)
            if m:
                return m.group(1)[:10]
        lm = r.headers.get("Last-Modified")
        return parse_date(lm)
    except Exception:
        return ""


def main():
    state = load_json(STATE, {"urls": {}, "lastRun": ""})
    state.setdefault("urls", {})
    watched = load_json(OUT, {"items": []})
    extra = load_json(EXTRA, {"items": []})
    platform = load_json(PLATFORM, {"news": []})
    existing = (watched.get("items") or []) + (extra.get("items") or []) + (platform.get("news") or [])

    # Source news (hazard platform snapshot) also used for dedupe when available.
    src_news = os.path.join(ROOT, "data", "input", "glacier_related_news.json")
    if os.path.exists(src_news):
        existing += (load_json(src_news, {"items": []}).get("items") or [])

    known_ids = {str(x.get("id", "")) for x in existing}
    known_urls = {norm_url(x.get("url")) for x in existing if x.get("url")}
    known_titles = {norm_title(x.get("title")) for x in existing}
    title_token_sets = []
    story_keys = set()
    for x in existing:
        for t in (x.get("title"), (x.get("en") or {}).get("title"), x.get("originalTitle")):
            tk = title_tokens(t)
            if tk:
                title_token_sets.append(tk)
            sk = story_key(t, x.get("date", ""))
            if sk:
                story_keys.add(sk)

    # 1) Multi-source polling
    candidates = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(fetch_channel, k, u, lbl) for k, u, lbl in QUERIES]
        for f in concurrent.futures.as_completed(futs):
            candidates.extend(f.result() or [])

    candidates.sort(key=lambda c: (0 if any(s.lower() in c.get("source", "").lower() for s in TOP_SOURCES) else 1,
                                   str(c.get("date", "")), c.get("channel", "")))
    new_items = []
    for c in candidates:
        if len(new_items) >= MAX_NEW_PER_RUN:
            break
        u, nt = norm_url(c["url"]), norm_title(c["title"])
        if not u or u in known_urls or nt in known_titles:
            continue
        if near_dup(c["title"], title_token_sets):
            continue
        sk = story_key(c["title"], c.get("date", ""))
        if sk and sk in story_keys:
            continue
        if not recent_enough(c.get("date")):
            continue
        summary = c.get("summary") or ""
        ident = "RN-WATCH-" + md5(u)[:10].upper()
        if ident in known_ids:
            continue
        known_ids.add(ident)
        known_urls.add(u)
        known_titles.add(nt)
        title_token_sets.append(title_tokens(c["title"]))
        if sk:
            story_keys.add(sk)
        item = {
            "id": ident, "date": c.get("date") or time.strftime("%Y-%m-%d"),
            "title": c["title"], "category": classify(c["title"], summary),
            "source": c["source"], "summary": summary or c["title"],
            "url": c["url"], "relatedEvent": "",
            "location": {}, "watchChannel": c.get("channel", ""),
            "note": "news_watch 自动检索发现（%s）；按扩展关键词与去重规则筛选，待人工复核。" % c.get("channel", ""),
        }
        new_items.append(item)
        state["urls"].setdefault(item["url"], {"modified": c.get("modified", ""), "title": item["title"]})

    # 2) Modified-time re-check of tracked URLs (from extra_news + watch items)
    sitemap_map = fetch_sitemap_lastmod()
    track = []
    for x in (extra.get("items") or []) + (watched.get("items") or []):
        if x.get("url") and x.get("url") not in [t["url"] for t in track]:
            track.append({"url": x["url"], "title": x.get("title", ""),
                          "date": x.get("date", ""), "category": x.get("category", "watch"),
                          "source": x.get("source", ""), "relatedEvent": x.get("relatedEvent", ""),
                          "location": x.get("location", {})})
    updates = []
    for t in track[:MAX_TRACKED_PER_RUN]:
        url = t["url"]
        prev = (state["urls"].get(url) or {}).get("modified", "")
        cur = page_modified(url, sitemap_map)
        if not cur:
            continue
        if prev and cur > prev and cur >= (t.get("date") or ""):
            upd_date = cur
            ident = "RN-WATCH-UPD-" + md5(url)[:8].upper() + "-" + upd_date.replace("-", "")
            if ident not in known_ids:
                known_ids.add(ident)
                updates.append({
                    "id": ident, "date": upd_date,
                    "title": t["title"] + "（页面更新）",
                    "category": t["category"],
                    "source": t["source"],
                    "summary": "自动复核发现该资讯页面于 %s 更新（此前记录 %s）。原条目：%s。本条提示内容变更，具体更新请核查原页面。" % (cur, prev, t["title"]),
                    "url": url, "relatedEvent": t.get("relatedEvent", ""),
                    "location": t.get("location", {}),
                    "watchUpdate": True,
                    "note": "news_watch 页面修改时间复核生成；依据 article:modified_time / dateModified / sitemap lastmod。",
                    "en": {"title": t["title"] + " (page updated)",
                           "summary": "Automated re-check detected that this news page was updated on %s (previously %s). Original item: %s. Please inspect the source page for the revised content." % (cur, prev, t["title"])},
                })
        state["urls"].setdefault(url, {})
        state["urls"][url]["modified"] = cur
        state["urls"][url]["title"] = t["title"]
        state["urls"][url]["lastChecked"] = time.strftime("%Y-%m-%d %H:%M:%S")

    # Seed sitemap lastmod into state for tracked bestbhutan URLs
    for url, m in sitemap_map.items():
        if url in state["urls"]:
            state["urls"][url]["sitemapLastmod"] = m

    all_items = (watched.get("items") or []) + new_items + updates
    # Keep recent history bounded (<= 250 items)
    all_items = sorted(all_items, key=lambda x: str(x.get("date", "")), reverse=True)[:250]
    state["lastRun"] = time.strftime("%Y-%m-%d %H:%M:%S")
    os.makedirs(DATA, exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump({"generatedAt": state["lastRun"], "items": all_items}, f, ensure_ascii=False, indent=1)
    with open(STATE, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=1)
    print(json.dumps({"new": len(new_items), "updates": len(updates), "tracked": len(track),
                      "total": len(all_items), "sitemapUrls": len(sitemap_map)}, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
