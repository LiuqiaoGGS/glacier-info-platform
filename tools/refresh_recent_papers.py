# -*- coding: utf-8 -*-
"""Incrementally add newly published glacier papers to the paper library.

Why this script exists
----------------------
``build_paper_library.py`` ranks results by citation count and caps the number
of papers per topic.  A paper published yesterday has (almost) no citations, so
it is dropped even when a generic ``glacier`` search returns it.  Google Scholar
alerts ("glacier - 新的结果") are exactly those brand-new, zero-citation papers.
This script performs a separate recency pass (OpenAlex full-text search sorted
by publication date), filters it with the same glaciology relevance rules, and
appends only genuinely new DOIs to ``data/scholar_papers.json``.

The full library build stays untouched; running this script repeatedly is
idempotent because DOIs and normalised titles are deduplicated.

Output: updates data/scholar_papers.json in place.
"""
import datetime
import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

from build_paper_library import (  # noqa: E402
    FIELDS, BASE_TERMS, abstract_text, abstract_details, study_area,
    classify, relevant, norm_title, doi_key,
)
from enrich_pdf_links import unpaywall, check_pdf  # noqa: E402

PAPERS = os.path.join(ROOT, "data", "scholar_papers.json")
API = "https://api.openalex.org/works"
EMAIL = "glacier-platform@example.org"
UA = "GlacierInfoPlatform/1.0 (+recent-paper-refresh)"
TERMS = ("glacier", "glacial lake", "ice sheet", "cryosphere", "permafrost")
# Full-text search returns papers that merely cite a glacier somewhere; a
# title-level glaciology gate keeps the library on topic while still covering
# firn / glaciohydrology / ice-shelf / moraine-dam work that lacks "glacier".
RECENT_TERMS = BASE_TERMS + (
    "firn", "glacio", "proglacial", "supraglacial", "subglacial",
    "ice shelf", "ice-shelf", "ice stream", "ice core", "ice mass",
    "moraine", "nunatak", "cryoconite", "periglacial", "sea ice",
    "greenland", "antarctic", "glacier-fed", "glacier game", "snowpack",
    "calving", "glacier lake", "lake outburst", "ice-rich", "ice-covered",
)
RECENT_PATTERN = re.compile("|".join(re.escape(t) for t in RECENT_TERMS), re.I)
MAX_NEW = 160
PER_PAGE = 200


def title_relevant(title):
    return bool(RECENT_PATTERN.search(title or ""))


def fetch_recent(term, since):
    """OpenAlex full-text search, newest first, with 429 backoff."""
    params = {
        "search": term,
        "filter": "from_publication_date:%s,type:article" % since,
        "sort": "publication_date:desc",
        "per-page": PER_PAGE,
        "select": FIELDS,
        "mailto": EMAIL,
    }
    url = API + "?" + urllib.parse.urlencode(params)
    last = ""
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=45) as r:
                return json.load(r).get("results", [])
        except Exception as exc:
            last = str(exc)[:160]
            time.sleep(3 * (attempt + 1))
    print("[WARN] query failed: %s -> %s" % (term, last), file=sys.stderr)
    return []


def build_record(w):
    title = (w.get("title") or "").strip()
    doi = doi_key(w.get("doi"))
    authorships = w.get("authorships") or []
    authors = [a.get("author", {}).get("display_name", "") for a in authorships[:6]]
    author_s = ", ".join(a for a in authors if a)
    if len(authorships) > 6:
        author_s += " et al."
    affiliations = []
    for a in authorships[:6]:
        for inst in a.get("institutions") or []:
            name = inst.get("display_name", "")
            if name and name not in affiliations:
                affiliations.append(name)
    loc = w.get("primary_location") or {}
    journal = (loc.get("source") or {}).get("display_name") or ""
    date = w.get("publication_date") or ("%s-01-01" % w.get("publication_year", ""))
    cites = int(w.get("cited_by_count") or 0)
    abstract = abstract_text(w.get("abstract_inverted_index"))
    details = abstract_details(abstract)
    region = study_area(title + " " + abstract)
    summary = "被引 %d 次" % cites
    if abstract:
        summary += " · " + re.sub(r"\s+", " ", abstract)[:220]
    elif journal:
        summary += " · " + journal
    oa = w.get("open_access") or {}
    pdf = ((w.get("best_oa_location") or {}).get("pdf_url") or oa.get("oa_url") or "")
    return {
        "id": "SCHOLAR-" + hashlib.md5(doi.encode("utf-8")).hexdigest()[:12].upper(),
        "title": title,
        "date": date,
        "year": w.get("publication_year"),
        "authors": author_s,
        "affiliations": affiliations[:8],
        "studyArea": region,
        "methods": details["methods"],
        "results": details["results"],
        "conclusion": details["conclusion"],
        "source": journal or "Scholar / OpenAlex",
        "summary": summary,
        "abstract": abstract,
        "doi": doi,
        "url": "https://doi.org/" + doi,
        "openAccess": bool(oa.get("is_oa")),
        "pdfUrl": pdf,
        "pdfOk": False,
        "cites": cites,
        "topic": classify(title),
        "origin": "Scholar 快讯补录 · OpenAlex 全文检索",
    }


def main():
    with open(PAPERS, encoding="utf-8") as f:
        data = json.load(f)
    existing = data.get("papers", [])
    seen_doi = {doi_key(p.get("doi")) for p in existing if p.get("doi")}
    seen_title = {norm_title(p.get("title")) for p in existing}

    since = (datetime.datetime.now() - datetime.timedelta(days=460)).strftime("%Y-%m-%d")
    raw = []
    for term in TERMS:
        found = fetch_recent(term, since)
        print("[FETCH] %-14s %d results" % (term, len(found)), flush=True)
        raw.extend(found)
        time.sleep(0.4)

    candidates = {}
    for w in raw:
        title = (w.get("title") or "").strip()
        doi = doi_key(w.get("doi"))
        if not title or not doi or doi in seen_doi:
            continue
        abstract = abstract_text(w.get("abstract_inverted_index"))
        # Titles without any glaciology term are usually keyword noise from
        # full-text search ("glacier" in a reference list, etc.).
        if not title_relevant(title):
            continue
        key = norm_title(title)
        if key in seen_title or key in candidates:
            continue
        rec = build_record(w)
        candidates[key] = rec

    newest = sorted(candidates.values(),
                    key=lambda p: (p["date"], p["cites"]), reverse=True)[:MAX_NEW]

    # Resolve open-access PDFs only for newly appended papers (in parallel:
    # a serial pass over ~160 DOIs would take several minutes).
    def enrich(rec):
        if not rec["pdfUrl"]:
            pdf, is_oa = unpaywall(rec["doi"])
            rec["pdfUrl"] = pdf
            rec["openAccess"] = bool(rec["openAccess"] or is_oa or pdf)
        if rec["pdfUrl"]:
            ok, note = check_pdf(rec["pdfUrl"])
            rec["pdfOk"] = ok
            rec["pdfCheck"] = note
        else:
            rec["pdfCheck"] = "no open-access PDF"
        return rec

    with ThreadPoolExecutor(max_workers=24) as pool:
        futures = [pool.submit(enrich, rec) for rec in newest]
        for fut in as_completed(futures):
            fut.result()

    data["papers"] = existing + newest
    data["generatedAt"] = time.strftime("%Y-%m-%d %H:%M:%S")
    data["source"] = ("OpenAlex scholarly index (Google Scholar equivalent); "
                      "query glacier + 7 glaciology directions + recent full-text pass")
    tmp = PAPERS + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, PAPERS)

    counts = {}
    for p in newest:
        counts[p["topic"]] = counts.get(p["topic"], 0) + 1
    print(json.dumps({"since": since, "candidates": len(candidates),
                      "added": len(newest), "total": len(data["papers"]),
                      "by_topic": counts,
                      "latest": [p["date"] for p in newest[:3]]},
                     ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
