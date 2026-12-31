#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Translate Chinese content in 冰川信息平台/data/platform_data.json to English.

Output: 冰川信息平台/data/content_en.json
  {"events.<id>": {"name": "...", "place": "...", ...}, "news.<id>": {...}, "src.<md5>": "..."}
Incremental: fields already translated are kept; only Chinese-containing fields are sent.
"""
import concurrent.futures
import hashlib
import json
import os
import re
import socket
import threading
import time
import urllib.parse
import urllib.request

INFO = os.environ.get("GLACIER_ROOT") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(INFO, "data", "platform_data.json")
OUT = os.path.join(INFO, "data", "content_en.json")
ZH = re.compile(r"[\u4e00-\u9fff]")

EV_FIELDS = ["name", "dateText", "place", "coordNote", "type", "process", "impact", "authority", "dedupNote"]
NEWS_FIELDS = ["title", "summary", "source", "contentDetail", "studyArea",
               "authorsPlain", "affiliations", "methods", "results", "conclusion", "abstract"]
MAX_CHUNK = 1200


def opener():
    proxy = None
    for p in ("127.0.0.1:7897", "127.0.0.1:7890", "127.0.0.1:10809"):
        try:
            s = socket.create_connection((p.split(":")[0], int(p.split(":")[1])), timeout=1)
            s.close()
            proxy = "http://" + p
            break
        except Exception:
            continue
    if not proxy:
        proxy = os.environ.get("HTTPS_PROXY") or ""
    return urllib.request.build_opener(
        urllib.request.ProxyHandler({"https": proxy, "http": proxy})) if proxy else urllib.request.build_opener()


OP = opener()


def chunks(text):
    """Split long text on sentence boundaries, packing to MAX_CHUNK chars."""
    text = str(text).strip()
    if len(text) <= MAX_CHUNK:
        return [text]
    parts = re.split(r"(?<=[。；;！？!?\n])", text)
    out, buf = [], ""
    for p in parts:
        if len(buf) + len(p) > MAX_CHUNK and buf:
            out.append(buf)
            buf = p
        else:
            buf += p
        while len(buf) > MAX_CHUNK:
            out.append(buf[:MAX_CHUNK])
            buf = buf[MAX_CHUNK:]
    if buf:
        out.append(buf)
    return out


def gtx(chunk):
    url = ("https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=en&dt=t&q="
           + urllib.parse.quote(chunk))
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            raw = OP.open(req, timeout=30).read().decode("utf-8", "replace")
            data = json.loads(raw)
            return "".join(seg[0] for seg in data[0] if seg and seg[0])
        except Exception as e:
            if attempt == 3:
                raise RuntimeError("translate failed: %s" % str(e)[:160])
            time.sleep(1.2 * (attempt + 1))
    return ""


def translate(text):
    cs = chunks(text)
    if len(cs) == 1:
        return gtx(cs[0])
    # translate chunks sequentially per field to keep sentence order
    return "".join(gtx(c) for c in cs)


def main():
    data = json.load(open(SRC, encoding="utf-8"))
    saved = json.load(open(OUT, encoding="utf-8")) if os.path.exists(OUT) else {}
    tasks = []

    def queue(key, field, text):
        if not text or not ZH.search(str(text)):
            return
        if isinstance(saved.get(key), dict) and saved[key].get(field):
            return
        tasks.append((key, field, str(text).strip()))

    for y in data.get("years", {}).values():
        for e in y:
            k = "events." + e["id"]
            for f in EV_FIELDS:
                queue(k, f, e.get(f))
            for s in (e.get("sources") or []):
                nm = s.get("name") or ""
                if ZH.search(nm):
                    sk = "src." + hashlib.md5(nm.encode("utf-8")).hexdigest()[:12]
                    saved.setdefault(sk, "")
                    if not saved[sk]:
                        tasks.append((sk, "__text__", nm.strip()))
    for x in data.get("news", []):
        k = "news." + x["id"]
        for f in NEWS_FIELDS:
            queue(k, f, x.get(f))

    print("pending tasks:", len(tasks), flush=True)
    done = 0
    lock = threading.Lock()

    def work(t):
        nonlocal done
        key, field, text = t
        val = translate(text)
        with lock:
            if field == "__text__":
                saved[key] = val
            else:
                saved.setdefault(key, {})[field] = val
            done += 1
            if done % 25 == 0 or done == len(tasks):
                with open(OUT + ".tmp", "w", encoding="utf-8") as f:
                    json.dump(saved, f, ensure_ascii=False, indent=1)
                os.replace(OUT + ".tmp", OUT)
                print("progress %d/%d" % (done, len(tasks)), flush=True)

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(work, t) for t in tasks]
        for f in concurrent.futures.as_completed(futs):
            try:
                f.result()
            except Exception as e:
                print("[ERR]", str(e)[:200], flush=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(saved, f, ensure_ascii=False, indent=1)
    print("saved", OUT, "keys", len(saved), flush=True)


if __name__ == "__main__":
    main()
