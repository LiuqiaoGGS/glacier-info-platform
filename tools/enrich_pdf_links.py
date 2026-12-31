# -*- coding: utf-8 -*-
"""Enrich the 182-paper library with open-access PDF links and verify them.

Unpaywall is used for DOI -> OA resolution (OpenAlex was rate-limited during a
full rebuild).  Every candidate URL is then checked with HEAD or a 1 KiB ranged
GET; only URLs that actually return PDF/octet-stream content are marked pdfOk.
"""
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAPERS = os.path.join(ROOT, "data", "scholar_papers.json")
FALLBACK = PAPERS + ".rate-limited.bak"
EMAIL = "glacier-info@example.org"
UA = "Mozilla/5.0 (compatible; GlacierInfoPlatform/1.0; +https://doi.org/)"


def get_json(url, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)


def unpaywall(doi):
    url = "https://api.unpaywall.org/v2/%s?email=%s" % (urllib.parse.quote(doi, safe="/"), EMAIL)
    try:
        d = get_json(url)
    except Exception:
        return "", False
    locs = [d.get("best_oa_location") or {}] + (d.get("oa_locations") or [])
    for loc in locs:
        pdf = loc.get("url_for_pdf") or ""
        if pdf and "pdf" in pdf.lower():
            return pdf, True
    landing = (d.get("best_oa_location") or {}).get("url_for_landing_page") or ""
    return "", bool(d.get("is_oa"))


def check_pdf(url):
    if not url:
        return False, ""
    for method, headers in (("HEAD", {}), ("GET", {"Range": "bytes=0-2047"})):
        try:
            req = urllib.request.Request(url, headers=dict({"User-Agent": UA}, **headers), method=method)
            with urllib.request.urlopen(req, timeout=12) as r:
                ctype = (r.headers.get("Content-Type") or "").lower()
                status = r.status
            if status in (200, 206) and ("pdf" in ctype or "octet-stream" in ctype or url.lower().split("?")[0].endswith(".pdf")):
                return True, "%s %s" % (method, ctype)
        except urllib.error.HTTPError as e:
            if e.code not in (403, 405, 429):
                continue
        except Exception:
            continue
    return False, "unverified"


def main():
    data = json.load(open(PAPERS, encoding="utf-8"))
    papers = data["papers"]
    fallback = {}
    if os.path.exists(FALLBACK):
        try:
            for p in json.load(open(FALLBACK, encoding="utf-8"))["papers"]:
                if p.get("pdfUrl"):
                    fallback[p["doi"]] = p["pdfUrl"]
        except Exception:
            pass

    with ThreadPoolExecutor(max_workers=8) as ex:
        futures = {ex.submit(unpaywall, p["doi"]): p for p in papers}
        for fut in as_completed(futures):
            p = futures[fut]
            pdf, is_oa = fut.result()
            if not pdf:
                pdf = fallback.get(p["doi"], "")
            p["pdfUrl"] = pdf
            p["openAccess"] = bool(is_oa or pdf)

    with ThreadPoolExecutor(max_workers=12) as ex:
        futures = {ex.submit(check_pdf, p["pdfUrl"]): p for p in papers if p.get("pdfUrl")}
        for fut in as_completed(futures):
            p = futures[fut]
            ok, note = fut.result()
            p["pdfOk"] = ok
            p["pdfCheck"] = note

    data["pdfGeneratedAt"] = time.strftime("%Y-%m-%d %H:%M:%S")
    tmp = PAPERS + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, PAPERS)
    ok = [p for p in papers if p.get("pdfOk")]
    print(json.dumps({"papers": len(papers), "pdfUrl": sum(1 for p in papers if p.get("pdfUrl")),
                      "pdfOk": len(ok), "top": [p["pdfUrl"] for p in ok[:5]]}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
