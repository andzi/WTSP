#!/usr/bin/env python3
"""WTSP file validator V_1.

Shared by the mirror scripts and usable as a CLI:
  python scripts/wtsp_validate_V_1.py report [--out PATH]
  python scripts/wtsp_validate_V_1.py quarantine   # git mv invalid files to data/quarantine_V_1/

A capture is valid only if its BYTES match its claimed type. HTTP 200 and a
file suffix are never accepted as evidence (V_1).
"""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

VERSION_V_1 = "V_1"
QUARANTINE_DIR_V_1 = Path("data/quarantine_V_1")
REPORT_PATH_V_1 = Path("data/validation/validation-report_V_1.json")
ROOTS_V_1 = ("eWTSP/", "eWTSP-files/", "eWTSP-html/", "data/source-captures/")

OLE_V_1 = b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1"
IMAGE_MAGIC_V_1 = (b"\xff\xd8", b"\x89PNG", b"GIF8", b"BM", b"RIFF", b"II*\x00", b"MM\x00*", b"\x00\x00\x01\x00", b"<svg", b"<?xml")
MAGIC_V_1 = {
    ".pdf": (b"%PDF-",),
    ".docx": (b"PK\x03\x04",), ".xlsx": (b"PK\x03\x04",), ".pptx": (b"PK\x03\x04",),
    ".odt": (b"PK\x03\x04",), ".ods": (b"PK\x03\x04",), ".odp": (b"PK\x03\x04",), ".zip": (b"PK\x03\x04",),
    ".doc": (OLE_V_1, b"{\\rtf", b"PK\x03\x04"),
    ".xls": (OLE_V_1, b"PK\x03\x04"),
    ".ppt": (OLE_V_1, b"PK\x03\x04"),
    ".rtf": (b"{\\rtf",),
    ".mp3": (b"ID3", b"\xff\xfb", b"\xff\xf3", b"\xff\xf2"),
    ".mp4": (), ".mov": (), ".m4v": (),  # container check: 'ftyp' within first 12 bytes
}
IMAGE_EXT_V_1 = {".gif", ".jpg", ".jpeg", ".png", ".bmp", ".ico", ".tif", ".tiff", ".webp", ".svg"}
HTML_EXT_V_1 = {".html", ".htm"}
SOFT_MARKERS_V_1 = (
    b"one moment, please", b"making sure you're not a bot", b"making sure you&#39;re not a bot",
    b"just a moment", b"attention required", b"cf-browser-verification", b"checking your browser",
    b"oh noes", b"enable javascript and cookies", b"access denied", b"request blocked",
)
_JP_NF_V_3 = "ページが見つかりません"  # V_3: osaka-gu.ac.jp soft-404 title ("page not found"), served with HTTP 200
NOT_FOUND_TITLE_V_1 = re.compile(rb"<title[^>]*>[^<]{0,80}(404|not found|page cannot be found|" + re.escape(_JP_NF_V_3.encode("utf-8")) + rb"|" + re.escape(_JP_NF_V_3.encode("shift_jis")) + rb")", re.I)  # V_3


def sha256_V_1(data):
    return hashlib.sha256(data).hexdigest()


def looks_html_V_1(head):
    return bool(re.search(rb"<!doctype html|<html|<head|<body|<title", head[:2048].lower()))


def classify_bytes_V_1(data, ext):
    """Return (status, reason). status 'ok' means the bytes match the claimed type."""
    ext = ext.lower()
    if not data:
        if ext in (".js", ".css"):  # V_1: empty script/style files are legitimate
            return "ok", "empty script/style"
        return "empty", "zero bytes"
    head = data[:4096]
    if head.startswith(b"version https://git-lfs.github.com/spec"):
        return "lfs_pointer", "Git LFS pointer, real content not present in checkout"
    if ext in HTML_EXT_V_1:
        low = data[:65536].lower()
        if len(data) < 30000 and any(m in low for m in SOFT_MARKERS_V_1):
            return "captcha_or_block", "bot-challenge/blocked page"
        if NOT_FOUND_TITLE_V_1.search(low[:8192]):  # V_3: no size cap, the real soft-404 page is 88 KB
            return "soft_404", "HTML page titled as not found"
        return "ok", "html"
    marks = MAGIC_V_1.get(ext)
    is_binary_claim = marks is not None or ext in IMAGE_EXT_V_1
    if not is_binary_claim:
        return "ok", "type not checked"
    lowhead = head.lstrip().lower()
    if looks_html_V_1(head) and not head.startswith(b"<svg"):
        low = data[:65536].lower()
        if any(m in low for m in SOFT_MARKERS_V_1):
            return "captcha_or_block", "bot-challenge page served instead of " + ext
        if NOT_FOUND_TITLE_V_1.search(low):
            return "soft_404", "not-found page served instead of " + ext
        return "html_masquerade", "HTML served instead of " + ext
    if ext in IMAGE_EXT_V_1:
        if any(head.startswith(m) or lowhead.startswith(m) for m in IMAGE_MAGIC_V_1):
            return "ok", "image"
        return "bad_signature", "not a recognised image signature"
    if ext in (".mp4", ".mov", ".m4v"):
        return ("ok", "container") if b"ftyp" in head[:16] or b"moov" in head[:64] else ("bad_signature", "no MP4/MOV ftyp")
    if any(head.startswith(m) or lowhead.startswith(m) for m in marks):
        if ext == ".pdf" and b"%%EOF" not in data[-4096:] and len(data) > 1024:
            return "truncated", "PDF lacks %%EOF in last 4 KiB (Common Crawl cuts records at 1 MiB)"
        return "ok", "signature"
    return "bad_signature", "signature does not match " + ext


def tracked_files_V_1(root=Path(".")):
    out = subprocess.check_output(["git", "ls-files", "-z"], cwd=root).decode("utf-8", "surrogateescape")
    return [f for f in out.split("\0") if f and f.startswith(ROOTS_V_1)]


def scan_V_1(files):
    rows = []
    for f in files:
        p = Path(f)
        if not p.is_file():
            continue
        data = p.read_bytes()
        status, reason = classify_bytes_V_1(data, p.suffix)
        rows.append({"path": f, "bytes": len(data), "sha256": sha256_V_1(data), "status": status, "reason": reason})
    return rows


def write_report_V_1(rows, out=REPORT_PATH_V_1):
    counts = {}
    for r in rows:
        counts[r["status"]] = counts.get(r["status"], 0) + 1
    out.parent.mkdir(parents=True, exist_ok=True)
    report = {"version": VERSION_V_1, "files": len(rows), "counts": counts,
              "invalid": [r for r in rows if r["status"] != "ok"]}
    out.write_text(json.dumps(report, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return report


def quarantine_V_1(report):
    """git mv invalid files (evidence is kept, but they stop counting as archived)."""
    moved = []
    for r in report["invalid"]:
        if r["status"] == "lfs_pointer":
            continue  # pointer is legitimate Git state; handled by LFS fetch, not quarantine
        src = Path(r["path"])
        dst = QUARANTINE_DIR_V_1 / r["status"] / r["path"]
        dst.parent.mkdir(parents=True, exist_ok=True)
        subprocess.check_call(["git", "mv", "-k", "--", str(src), str(dst)])
        moved.append({**r, "quarantined_to": dst.as_posix()})
    mp = QUARANTINE_DIR_V_1 / "moved_V_1.json"  # V_1: accumulate across runs, reconcile is idempotent
    prev = json.loads(mp.read_text(encoding="utf-8")) if mp.exists() else []
    seen = {m["path"] for m in prev}
    mp.write_text(json.dumps(prev + [m for m in moved if m["path"] not in seen], ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return moved


def main_V_1():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["report", "quarantine"])
    ap.add_argument("--out", default=str(REPORT_PATH_V_1))
    a = ap.parse_args()
    rows = scan_V_1(tracked_files_V_1())
    report = write_report_V_1(rows, Path(a.out))
    print(json.dumps({"files": report["files"], "counts": report["counts"]}))
    if a.cmd == "quarantine":
        print("quarantined", len(quarantine_V_1(report)))


if __name__ == "__main__":
    main_V_1()
