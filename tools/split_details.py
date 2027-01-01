#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 platform_data.json 拆成「公开列表数据」与「登录后下发的详情数据」。

公开侧只保留列表、筛选、地图点位与统计所需字段；其余字段（过程、影响、来源链接、
摘要全文、方法/结果/结论、原文 URL 等）全部归到本机详情文件，绝不进入 dist/ 或 GitHub。

用法：
  python tools/split_details.py <platform_data.json> <public_data.json> [details_out.json]
  details_out 省略或为 '-' 时只生成公开数据（云端刷新使用，避免详情入库）。
"""
import json
import os
import sys

# 公开字段白名单；其余字段一律视为受保护详情
PUBLIC = {
    "event": {
        "id", "date", "dateText", "name", "place", "country", "lat", "lng",
        "type", "category", "sourceCount", "heat", "deaths", "volumeM3",
        "countryFull", "crossBorder", "crossBorderCountries",
    },
    "news": {
        "id", "date", "title", "category", "source", "summary",
        "relatedEvent", "province", "location", "originalTitle",
    },
    "paper": {
        "id", "title", "date", "year", "authors", "source", "summary",
        "doi", "cites", "topic", "origin", "pdfUrl", "openAccess", "pdfOk", "pdfCheck",
    },
}
PUBLIC_EN = {
    "event": {"name", "place", "type", "dateText"},
    "news": {"title", "summary", "source"},
    "paper": set(),
}
TOP_PUBLIC = {"generatedAt", "categories", "paperSource", "paperGeneratedAt"}


def split_one(item, kind):
    keep = PUBLIC[kind]
    keep_en = PUBLIC_EN[kind]
    pub = {k: v for k, v in item.items() if k in keep}
    sec = {k: v for k, v in item.items() if k not in keep}
    if isinstance(item.get("en"), dict):
        en_pub = {k: v for k, v in item["en"].items() if k in keep_en}
        en_sec = {k: v for k, v in item["en"].items() if k not in keep_en}
        if en_pub:
            pub["en"] = en_pub
        if en_sec:
            sec["en"] = en_sec
    return pub, sec


def main():
    src, pub_out = sys.argv[1], sys.argv[2]
    det_out = sys.argv[3] if len(sys.argv) > 3 else "-"
    with open(src, encoding="utf-8") as f:
        data = json.load(f)

    pub = {k: v for k, v in data.items() if k in TOP_PUBLIC}
    details = {"event": {}, "news": {}, "paper": {}}

    years = {}
    for y, arr in data.get("years", {}).items():
        years[y] = []
        for e in arr:
            p, s = split_one(e, "event")
            years[y].append(p)
            if s:
                details["event"][e["id"]] = s
    pub["years"] = years

    pub["news"] = []
    for x in data.get("news", []):
        p, s = split_one(x, "news")
        pub["news"].append(p)
        if s:
            details["news"][x["id"]] = s

    pub["papers"] = []
    for x in data.get("papers", []):
        p, s = split_one(x, "paper")
        pub["papers"].append(p)
        if s:
            details["paper"][x["id"]] = s

    os.makedirs(os.path.dirname(os.path.abspath(pub_out)), exist_ok=True)
    with open(pub_out, "w", encoding="utf-8") as f:
        json.dump(pub, f, ensure_ascii=False, separators=(",", ":"))

    if det_out and det_out != "-":
        os.makedirs(os.path.dirname(os.path.abspath(det_out)), exist_ok=True)
        with open(det_out, "w", encoding="utf-8") as f:
            json.dump(details, f, ensure_ascii=False, separators=(",", ":"))

    print(json.dumps({
        "public": pub_out, "publicBytes": os.path.getsize(pub_out),
        "details": det_out if det_out != "-" else "(skipped)",
        "detailsBytes": os.path.getsize(det_out) if det_out and det_out != "-" else 0,
        "counts": {k: len(v) for k, v in details.items()},
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
