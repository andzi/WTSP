#!/usr/bin/env python3
"""WTSP sitemap generator V_6.

Builds a fresh sitemap + inventory from the mirror crawl data (checkpoint.json),
i.e. from what the crawler actually found by following links, not from a stale
site-provided sitemap.xml.

Outputs (data/ewtsp-mirror/):
  wtsp-sitemap_V_6.xml   standard sitemap.org urlset: captured pages/assets + large external videos
  wtsp-inventory_V_6.csv every resource with status/kind/path/bytes/sha256
"""
import csv
import json
import re
import sys
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape

STATE_V_6 = Path("data/ewtsp-mirror/checkpoint.json")
OUT_DIR_V_6 = Path("data/ewtsp-mirror")
SCOPE_V_6 = ("/php/nakagawa/TRIZ/eTRIZ/eWTSP/", "/php/nakagawa/TRIZ/WTSP/")  # sitemap lists only WTSP-branch URLs; shared site assets stay in inventory


def nk_V_6(u):
    """Same key as nk_V_1 in mirror_ewtsp.py: scheme/www/index.html-insensitive."""
    p = urlsplit(u or "")
    h = p.netloc.lower()
    path = re.sub(r"/index\.html?$", "/", p.path)
    return (h[4:] if h.startswith("www.") else h) + path + ("?" + p.query if p.query else "")


def canon_V_6(u):
    p = urlsplit(u)
    host = p.netloc.lower()
    if host == "osaka-gu.ac.jp":
        host = "www.osaka-gu.ac.jp"
    return "https://" + host + p.path + ("?" + p.query if p.query else "")


def own_V_6(u):
    p = urlsplit(u)
    return p.netloc.lower().endswith("osaka-gu.ac.jp") and p.path.startswith(SCOPE_V_6)


def lastmod_V_6(lm):
    try:
        d = parsedate_to_datetime(lm)
        return d.date().isoformat() if d.year > 1990 else None
    except Exception:
        return None


def build_V_6(s):
    rows = {}  # nk -> row, first writer wins in priority order
    def add(url, status, kind, path="", nbytes="", sha="", lm=None, ctype=""):
        k = nk_V_6(url)
        if k in rows:
            return
        rows[k] = {"url": canon_V_6(url), "status": status, "kind": kind, "path": path,
                   "bytes": nbytes, "sha256": sha, "lastmod": lastmod_V_6(lm) if lm else "",
                   "content_type": ctype}
    for u, r in s.get("records", {}).items():
        add(r.get("final_url") or u, "captured", r.get("kind", ""), r.get("path", ""),
            r.get("bytes_published_V_1", r.get("bytes", "")), r.get("sha256", ""),
            r.get("last_modified"), r.get("content_type", ""))
    for u, r in s.get("large_external_V_4", {}).items():
        add(u, "large_external", "asset", "", r.get("bytes", ""), r.get("sha256", ""),
            r.get("last_modified"), r.get("content_type", ""))
    for r in s.get("source_unavailable_V_1", []):
        add(r["url"], "source_unavailable", "asset", "", "", "", None, "")
    for r in s.get("external_failures_V_1", []):
        add(r["url"], "external_unreachable", "external", "", "", "", None, "")
    return sorted(rows.values(), key=lambda r: r["url"])


def write_V_6(rows, s, out_dir=OUT_DIR_V_6):
    out_dir.mkdir(parents=True, exist_ok=True)
    ts = s.get("updated_utc") or datetime.now(timezone.utc).isoformat()
    listed = [r for r in rows if r["status"] in ("captured", "large_external") and own_V_6(r["url"])]
    xml = ['<?xml version="1.0" encoding="UTF-8"?>',
           f"<!-- WTSP sitemap_V_6 generated from mirror crawl data; crawl state {ts}; urls={len(listed)} -->",
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for r in listed:
        xml.append("  <url><loc>" + escape(r["url"]) + "</loc>" +
                   (f"<lastmod>{r['lastmod']}</lastmod>" if r["lastmod"] else "") + "</url>")
    xml.append("</urlset>")
    (out_dir / "wtsp-sitemap_V_6.xml").write_text("\n".join(xml) + "\n", encoding="utf-8")
    cols = ["url", "status", "kind", "path", "bytes", "sha256", "lastmod", "content_type"]
    with (out_dir / "wtsp-inventory_V_6.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)
    return len(listed)


def main_V_6():
    s = json.loads(STATE_V_6.read_text(encoding="utf-8"))
    rows = build_V_6(s)
    n = write_V_6(rows, s)
    counts = {}
    for r in rows:
        counts[r["status"]] = counts.get(r["status"], 0) + 1
    print(json.dumps({"sitemap_urls": n, "inventory": len(rows), "by_status": counts}))


if __name__ == "__main__":
    sys.exit(main_V_6())
