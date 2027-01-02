#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Cloud-only refresh/build entry for the Glacier Information Platform.

Runs entirely inside the repository directory, with no dependency on the
author's Windows workstation.  GitHub Actions secrets supply the Gmail bridge
URL/key; all other sources are public APIs (OpenAlex, Unpaywall, Google
Translate).  Data snapshots are committed back to the repository by the
workflow so each run resumes from the previous state.
"""
import hashlib
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, "tools")
DATA = os.path.join(ROOT, "data", "platform_data.json")


def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def run(label, cmd, best_effort=False):
    print("[RUN %s] %s" % (label, " ".join(cmd)), flush=True)
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    if r.stdout:
        print(r.stdout.strip()[:2500], flush=True)
    if r.returncode != 0:
        msg = "[WARN %s] %s" % (label, r.stderr.strip()[:600])
        if best_effort:
            print(msg, flush=True)
            return False
        print(msg, flush=True)
        raise SystemExit(r.returncode)
    return True


def main():
    py = sys.executable
    run("gmail", [py, os.path.join(TOOLS, "cloud_gmail_sync.py"), "--days", "7"], best_effort=True)
    run("news_watch", [py, os.path.join(TOOLS, "news_watch.py")], best_effort=True)
    run("papers", [py, os.path.join(TOOLS, "refresh_recent_papers.py")], best_effort=True)
    # First extract populates platform_data.json so the incremental translator
    # can see any newly added Chinese items; second extract attaches fresh en layer.
    run("extract", ["node", os.path.join(TOOLS, "extract_data.js")])
    run("translate", [py, os.path.join(TOOLS, "translate_glacier_content_en.py")], best_effort=True)
    run("extract", ["node", os.path.join(TOOLS, "extract_data.js")])
    run("build", [py, os.path.join(TOOLS, "build_site.py")])

    d = json.load(open(DATA, encoding="utf-8"))
    result = {
        "generatedAt": d.get("generatedAt"),
        "events": sum(len(v) for v in d.get("years", {}).values()),
        "news": len(d.get("news", [])),
        "papers": len(d.get("papers", [])),
        "md5_index": md5(os.path.join(ROOT, "dist", "index.html")),
        "md5_data": md5(os.path.join(ROOT, "dist", "data.json")),
    }
    print("[RESULT] " + json.dumps(result, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
