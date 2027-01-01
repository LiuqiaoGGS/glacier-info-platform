#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Build the standalone Glacier Information Platform page.

Reads site/template.html, data/platform_data.json and the original platform's
local Leaflet assets, then writes dist/index.html with everything inlined.
"""
import base64
import hashlib
import json
import os
import shutil
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPLATE = os.path.join(ROOT, "site", "template.html")
DATA = os.path.join(ROOT, "data", "platform_data.json")
PUBLIC_DATA = os.path.join(ROOT, "data", "public_data.json")
ENDPOINT_FILE = os.path.join(ROOT, "api_endpoint.json")
VENDOR = os.environ.get("GLACIER_VENDOR_DIR") or os.path.join(ROOT, "vendor")
OUT = os.path.join(ROOT, "dist", "index.html")
STANDALONE = os.path.join(ROOT, "dist", "冰川信息平台_单文件版.html")
ONEDRIVE_DIR = os.environ.get("ONEDRIVE_DIR") or ""  # Cloud builds skip OneDrive
ONEDRIVE_FILE = "冰川信息平台_单文件版.html"

# Leaflet's stock icon PNGs are not shipped in vendor/images; inline tiny SVGs
# so the standalone file has zero external resource references.
_ICONS = {
    "images/layers.png": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2 2 8l10 6 10-6z" fill="#333"/><path d="M2 12l10 6 10-6" fill="none" stroke="#333" stroke-width="2"/></svg>',
    "images/layers-2x.png": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2 2 8l10 6 10-6z" fill="#333"/><path d="M2 12l10 6 10-6" fill="none" stroke="#333" stroke-width="2"/></svg>',
    "images/marker-icon.png": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36"><path d="M12 1a11 11 0 0 0-11 11c0 8 11 23 11 23s11-15 11-23A11 11 0 0 0 12 1z" fill="#3b82f6" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="#fff"/></svg>',
}


def inline_icons(css):
    for rel, svg in _ICONS.items():
        uri = "data:image/svg+xml;base64," + base64.b64encode(svg.encode("utf-8")).decode()
        css = css.replace("url(" + rel + ")", "url(" + uri + ")")
    return css


def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def sync_to_onedrive(src):
    dst = os.path.join(ONEDRIVE_DIR, ONEDRIVE_FILE)
    if not os.path.isdir(ONEDRIVE_DIR):
        print("[同步跳过] OneDrive 目录不存在:", ONEDRIVE_DIR)
        return False
    src_md5 = md5(src)
    if os.path.exists(dst) and md5(dst) == src_md5:
        print("[同步] 内容未变化，跳过:", dst)
        return True
    tmp = dst + ".tmp"
    for i in range(6):
        try:
            shutil.copyfile(src, tmp)
            os.replace(tmp, dst)
            if md5(dst) != src_md5:
                raise IOError("md5 校验不一致")
            print("[同步] 已替换:", dst)
            print("[同步] md5 校验一致:", src_md5)
            return True
        except (OSError, IOError) as e:
            if os.path.exists(tmp):
                try:
                    os.remove(tmp)
                except OSError:
                    pass
            if i == 5:
                print("[同步失败]", e)
                return False
            time.sleep(1.5 * (i + 1))
    return False


def main():
    # 云端只构建公开列表数据；详情永不进入 GitHub 仓库或 Pages。
    import subprocess
    import sys
    if not os.path.exists(PUBLIC_DATA) or os.path.getmtime(PUBLIC_DATA) < os.path.getmtime(DATA):
        subprocess.run([sys.executable, os.path.join(ROOT, "tools", "split_details.py"),
                        DATA, PUBLIC_DATA, "-"], check=True)
    endpoint = ""
    if os.path.exists(ENDPOINT_FILE):
        try:
            endpoint = json.load(open(ENDPOINT_FILE, encoding="utf-8")).get("endpoint", "")
        except Exception:
            endpoint = ""
    with open(TEMPLATE, encoding="utf-8") as f:
        html = f.read()
    with open(PUBLIC_DATA, encoding="utf-8") as f:
        data = json.load(f)
    # Avoid closing the inline <script> tag from any data payload.
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    blob = blob.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
    with open(os.path.join(VENDOR, "leaflet.css"), encoding="utf-8") as f:
        css = inline_icons(f.read())
    with open(os.path.join(VENDOR, "leaflet.js"), encoding="utf-8") as f:
        js = f.read()
    html = (html.replace("__LEAFLET_CSS__", css).replace("__LEAFLET_JS__", js)
                .replace("__DATA_JSON__", blob).replace("__AUTH_API__", json.dumps(endpoint)))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)
    # Publish a standalone data file so the online page can refresh at runtime
    # by fetching data.json (with a cache-busting query) without rebuilding HTML.
    DATA_OUT = os.path.join(ROOT, "dist", "data.json")
    with open(DATA_OUT, "w", encoding="utf-8") as f:
        f.write(blob)
    shutil.copyfile(OUT, STANDALONE)
    synced = sync_to_onedrive(STANDALONE)
    print(json.dumps({"out": OUT, "standalone": STANDALONE,
                      "bytes": os.path.getsize(STANDALONE),
                      "md5": md5(STANDALONE), "onedriveSynced": synced,
                      "events": sum(len(v) for v in data["years"].values()),
                      "news": len(data["news"])}, ensure_ascii=False))


if __name__ == "__main__":
    main()
