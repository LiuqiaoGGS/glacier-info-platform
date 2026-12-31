# -*- coding: utf-8 -*-
"""Build a broader glacier paper library with scholarly search.

Google Scholar itself is protected by reCAPTCHA from this environment, so the
search is executed against the OpenAlex scholarly index (same paper/DOI
universe), with ``title.search:glacier`` and related glaciology terms instead of
the narrower ``glacier hazards`` wording.  Results are real publications with
DOI, authors, journal, year and citation counts; nothing is synthesized.

Output: data/scholar_papers.json
"""
import hashlib
import json
import os
import re
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data", "scholar_papers.json")
API = "https://api.openalex.org/works"
FIELDS = ("id,doi,title,publication_year,publication_date,cited_by_count,"
          "authorships,primary_location,abstract_inverted_index,open_access,best_oa_location")

# (topic, search terms).  ``glacier`` is the generic term requested by the user;
# the direction-specific terms make sure all glaciology branches are covered.
QUERIES = [
    ("general", ["glacier"]),
    ("dynamics", ["glacier velocity", "glacier flow", "glacier surge", "glacier calving"]),
    ("lakes", ["glacial lake", "glacier hydrology", "glacier meltwater", "glacier lake outburst flood"]),
    ("icesheet", ["ice sheet mass balance", "Greenland ice sheet", "Antarctic ice sheet", "ice sheet sea level"]),
    ("climate", ["glacier climate change", "glacier mass balance", "cryosphere warming"]),
    ("remote", ["glacier remote sensing", "satellite glacier", "InSAR glacier", "glacier inventory"]),
    ("permafrost", ["permafrost", "mountain permafrost", "active layer permafrost", "thermokarst"]),
    ("risk", ["glacier hazard", "glacial lake outburst flood risk", "glacier risk adaptation"]),
]

BASE_TERMS = ("glacier", "glacial", "ice sheet", "ice-sheet", "cryosphere",
              "permafrost", "active layer", "thermokarst", "frozen ground",
              "ice cap", "glaciation", "jokulhlaup", "jökulhlaup")
MAX_PER_TOPIC = 26
MAX_TOTAL = 190


def fetch(term, since="2020-01-01", sort="cited_by_count:desc", per_page=20):
    params = {
        "filter": "title.search:%s,from_publication_date:%s,type:article" % (term, since),
        "sort": sort,
        "per-page": per_page,
        "select": FIELDS,
        "mailto": "glacier-platform@example.org",
    }
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "GlacierInfoPlatform/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r).get("results", [])


def abstract_text(inv):
    if not inv:
        return ""
    pairs = []
    for word, pos in inv.items():
        for p in pos:
            pairs.append((p, word))
    return " ".join(w for _, w in sorted(pairs))


REGIONS = [
    ("青藏高原 / 高山亚洲", r"tibetan plateau|qinghai|xizang|high mountain asia|himalaya|karakoram|hindu kush|tian shan|tianshan|sagarmatha|namcha barwa"),
    ("格陵兰", r"greenland"),
    ("南极", r"antarctic"),
    ("欧洲阿尔卑斯", r"alps|alpine|switzerland|swiss|austria"),
    ("阿拉斯加 / 北美", r"alaska|canada|british columbia|north america|rocky mountain"),
    ("冰岛 / 北欧", r"iceland|svalbard|scandinav|norway|sweden"),
    ("安第斯 / 南美", r"andes|patagonia|chile|peru|bolivia"),
    ("西伯利亚 / 俄罗斯", r"siberia|russia"),
    ("全球", r"global|worldwide|world-wide|across the world"),
]


def study_area(text):
    t = (text or "").lower()
    hits = []
    for label, pattern in REGIONS:
        if re.search(pattern, t):
            hits.append(label)
    return "、".join(dict.fromkeys(hits))


METHOD_CUES = ("we use", "we apply", "we develop", "we present", "we propose", "we compile",
               "we combine", "we analy", "we reconstruct", "we simulate", "we measure",
               "based on", "using ", "method", "model", "dataset", "data set", "remote sensing",
               "insar", "satellite", "field ", "experiment", "inventory", "mapping", "survey",
               "observations", "algorithm", "framework", "approach")
RESULT_CUES = ("we find", "we show", "results show", "results indicate", "results reveal",
               "we reveal", "we demonstrate", "find that", "we estimate", "increas", "decreas",
               "mass loss", "retreat", "thinning", "velocity", "trend", "rate of", "changed")
CONCLUSION_CUES = ("these results", "our results", "in conclusion", "we conclude", "implication",
                   "highlight", "suggest", "important", "critical", "essential", "provide", "future")


def abstract_details(abstract):
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", abstract or "") if len(s.strip()) > 25]
    found = {"methods": [], "results": [], "conclusion": []}
    for s in sentences:
        low = s.lower()
        if len(found["conclusion"]) < 2 and any(c in low for c in CONCLUSION_CUES):
            found["conclusion"].append(s)
        elif len(found["results"]) < 2 and any(c in low for c in RESULT_CUES):
            found["results"].append(s)
        elif len(found["methods"]) < 2 and any(c in low for c in METHOD_CUES):
            found["methods"].append(s)
    return {k: " ".join(v)[:420] for k, v in found.items()}


def classify(title):
    t = (title or "").lower()
    if any(k in t for k in ("permafrost", "active layer", "thermokarst", "frozen ground")):
        return "permafrost"
    if any(k in t for k in ("hazard", "risk", "disaster", "adapt", "susceptib", "vulnerab")):
        return "risk"
    if any(k in t for k in ("lake", "outburst", "glof", "hydrolog", "meltwater", "jokulhlaup", "jökulhlaup")):
        return "lakes"
    if any(k in t for k in ("ice sheet", "ice-sheet", "greenland", "antarctic", "sea level")):
        return "icesheet"
    if any(k in t for k in ("satellite", "remote sensing", "insar", "inventory", "mapping",
                           "photogrammetr", "imagery", "lidar", "dem ")):
        return "remote"
    if any(k in t for k in ("surge", "velocity", "flow", "calv", "dynamic", "thick", "stability")):
        return "dynamics"
    return "climate"


def relevant(title):
    t = (title or "").lower()
    return any(k in t for k in BASE_TERMS)


def norm_title(t):
    return re.sub(r"[^a-z0-9]", "", (t or "").lower())


def doi_key(doi):
    return (doi or "").lower().replace("https://doi.org/", "").replace("http://doi.org/", "").strip().rstrip("/")


def main():
    raw = []
    log = []
    for topic, terms in QUERIES:
        for term in terms:
            try:
                items = fetch(term)
            except Exception as exc:  # keep going if one query is rate-limited
                log.append({"query": term, "error": str(exc)[:180]})
                time.sleep(1)
                continue
            log.append({"query": term, "topic": topic, "hits": len(items)})
            for w in items:
                raw.append((topic, w))
            time.sleep(0.25)
    # one recency pass, so newly published 2025-2026 work is not lost to citations
    for term in ("glacier", "ice sheet", "glacial lake", "permafrost"):
        try:
            items = fetch(term, since="2025-01-01", sort="publication_date:desc", per_page=12)
            log.append({"query": term + " [2025+]", "hits": len(items)})
            for w in items:
                raw.append(("general", w))
        except Exception as exc:
            log.append({"query": term + " [2025+]", "error": str(exc)[:180]})
        time.sleep(0.25)

    seen = set()
    by_topic = {k: [] for k in ("dynamics", "lakes", "icesheet", "climate", "remote", "permafrost", "risk")}
    for assigned, w in raw:
        title = (w.get("title") or "").strip()
        doi = doi_key(w.get("doi"))
        if not title or not doi or not relevant(title):
            continue
        key = doi
        if key in seen:
            continue
        seen.add(key)
        # Classify by the paper's own title, not by the query that found it:
        # broad keyword queries often return papers from a neighbouring branch.
        topic = classify(title)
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
        affiliations = affiliations[:8]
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
        by_topic.setdefault(topic, []).append({
            "id": "SCHOLAR-" + hashlib.md5(doi.encode("utf-8")).hexdigest()[:12].upper(),
            "title": title,
            "date": date,
            "year": w.get("publication_year"),
            "authors": author_s,
            "affiliations": affiliations,
            "studyArea": region,
            "methods": details["methods"],
            "results": details["results"],
            "conclusion": details["conclusion"],
            "source": journal or "Scholar / OpenAlex",
            "summary": summary,
            "abstract": abstract,
            "doi": doi,
            "url": "https://doi.org/" + doi,
            "openAccess": bool((w.get("open_access") or {}).get("is_oa")),
            "pdfUrl": ((w.get("best_oa_location") or {}).get("pdf_url")
                       or (w.get("open_access") or {}).get("oa_url") or ""),
            "pdfOk": False,
            "cites": cites,
            "topic": topic,
            "origin": "Scholar 检索 · glacier",
        })

    papers = []
    for topic in ("dynamics", "lakes", "icesheet", "climate", "remote", "permafrost", "risk"):
        group = sorted(by_topic.get(topic, []), key=lambda x: (-x["cites"], x["date"]))
        papers.extend(group[:MAX_PER_TOPIC])
    papers = sorted(papers, key=lambda x: (x["topic"], -x["cites"], x["date"]))[:MAX_TOTAL]
    # Pin papers added by the recency pass: citation ranking would otherwise
    # erase newly published work whenever a full rebuild is run manually.
    pinned = []
    if os.path.exists(OUT):
        try:
            cutoff = time.strftime("%Y-%m-%d", time.localtime(time.time() - 460 * 86400))
            with open(OUT, encoding="utf-8") as f:
                old = json.load(f)
            pinned = [p for p in old.get("papers", [])
                      if (p.get("origin", "").startswith("Scholar 快讯补录")
                          or (p.get("date") or "") >= cutoff)]
        except Exception:
            pinned = []
    known = {p.get("doi") for p in papers}
    papers.extend(p for p in pinned if p.get("doi") not in known)
    if any("error" in x for x in log) or len(papers) < 150:
        print(json.dumps({"aborted": True, "reason": "incomplete query results (rate limit); existing library untouched",
                          "total": len(papers), "errors": [x for x in log if "error" in x]}, ensure_ascii=False, indent=1))
        return
    payload = {
        "generatedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
        "source": "OpenAlex scholarly index (Google Scholar equivalent); query glacier + 7 glaciology directions + recent full-text pass",
        "keywords": ["glacier", "glacial", "ice sheet", "cryosphere", "permafrost"],
        "papers": papers,
        "log": log,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=1)
    counts = {}
    for p in papers:
        counts[p["topic"]] = counts.get(p["topic"], 0) + 1
    print(json.dumps({"out": OUT, "total": len(papers), "by_topic": counts,
                      "queries": len(log), "errors": [x for x in log if "error" in x]},
                     ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
