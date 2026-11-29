#!/usr/bin/env python3
"""Extract loss-aware row records from byte-preserved WTSP TN3 HTML snapshots.

The raw source captures remain authoritative and immutable. This script creates
machine-readable working extractions; it does not normalize or evaluate sites.
"""
from __future__ import annotations
import json, re
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = Path("data/source-captures")
OUT = Path("data/extracted-source-records")
CASES = {
    "TN3D": ROOT / "tn3d/20261129T030225Z",
    "TN3A2": ROOT / "tn3-remaining/20261129T030803Z/TN3A2",
    "TN3B": ROOT / "tn3-remaining/20261129T030803Z/TN3B",
    "TN3C": ROOT / "tn3-remaining/20261129T030803Z/TN3C",
    "TN3E": ROOT / "tn3-remaining/20261129T030803Z/TN3E",
}
CODE_RE = re.compile(r"^(TN3[A-Z0-9]+-\d{2,3})$")

def clean_text(node):
    if node is None:
        return ""
    return re.sub(r"\s+", " ", node.get_text(" ", strip=True)).strip()

def write_jsonl(path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="\n") as f:
        for row in rows:
            f.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + "\n")

def index_records(case, source_path):
    soup = BeautifulSoup(source_path.read_text(encoding="utf-8", errors="replace"), "html.parser")
    rows, section = [], None
    for tr in soup.find_all("tr"):
        cells = tr.find_all("td", recursive=False)
        text = clean_text(tr)
        codes = []
        for a in tr.find_all("a", href=True):
            m = CODE_RE.match(clean_text(a))
            if m and m.group(1).startswith(case + "-"):
                codes.append(m.group(1))
        if not codes:
            low = text.lower()
            if "most important" in low:
                section = text
            elif "important" in low and "most important" not in low:
                section = text
            elif "worthy world" in low or "worthy in world" in low:
                section = text
            elif "deleted from" in low or "irrelevant" in low:
                section = text
            continue
        for code in codes:
            rows.append({
                "record_id": f"{case}:index:{code}",
                "case_code": case,
                "source_type": "Index",
                "source_file": str(source_path),
                "source_row_order": len(rows) + 1,
                "original_site_code": code,
                "source_section_raw": section,
                "cell_count": len(cells),
                "cells_raw": [clean_text(c) for c in cells],
                "cells_html": [str(c) for c in cells],
                "anchors": [{"text": clean_text(a), "href_raw": a.get("href")} for c in cells for a in c.find_all("a")],
                "row_html": str(tr),
            })
    return rows

def sites_records(case, source_path):
    soup = BeautifulSoup(source_path.read_text(encoding="utf-8", errors="replace"), "html.parser")
    anchors = []
    for a in soup.find_all("a"):
        for attr in ("name", "id"):
            value = a.get(attr, "")
            if CODE_RE.match(value) and value.startswith(case + "-"):
                anchors.append((a, value))
                break
    # De-duplicate an anchor that has both name and id.
    seen, unique = set(), []
    for a, code in anchors:
        if code not in seen:
            seen.add(code); unique.append((a, code))
    out = []
    for anchor, code in unique:
        meta = anchor.find_parent("p")
        if meta is None:
            meta = anchor.parent
        blockquote = None
        # The description/note block is normally the first blockquote after the metadata paragraph.
        for node in meta.next_elements:
            if isinstance(node, Tag) and node.name == "blockquote":
                blockquote = node
                break
            if isinstance(node, Tag) and node.name == "a":
                value = node.get("name") or node.get("id") or ""
                if CODE_RE.match(value) and value.startswith(case + "-") and value != code:
                    break
        links = []
        for a in (meta.find_all("a") if isinstance(meta, Tag) else []):
            links.append({"text": clean_text(a), "href_raw": a.get("href")})
        if blockquote:
            for a in blockquote.find_all("a"):
                links.append({"text": clean_text(a), "href_raw": a.get("href")})
        out.append({
            "record_id": f"{case}:sites:{code}",
            "case_code": case,
            "source_type": "Sites",
            "source_file": str(source_path),
            "source_record_order": len(out) + 1,
            "original_site_code": code,
            "metadata_text_raw": clean_text(meta),
            "metadata_html": str(meta) if isinstance(meta, Tag) else "",
            "description_and_notes_text_raw": clean_text(blockquote),
            "description_and_notes_html": str(blockquote) if blockquote else "",
            "links": links,
        })
    return out

def main():
    summary = {"method": "BeautifulSoup HTML extraction; source snapshots are unchanged",
               "records": {}, "warnings": []}
    for case, folder in CASES.items():
        idx = folder / f"Index-{case}.html"
        sites = folder / f"Sites-{case}.html"
        if idx.exists():
            rows = index_records(case, idx)
            write_jsonl(OUT / case.lower() / "index-records.jsonl", rows)
            summary["records"][case] = {"index": len(rows)}
        else:
            summary["warnings"].append(f"{case}: missing Index source {idx}")
        if sites.exists():
            rows = sites_records(case, sites)
            write_jsonl(OUT / case.lower() / "sites-records.jsonl", rows)
            summary["records"].setdefault(case, {})["sites"] = len(rows)
        else:
            summary["warnings"].append(f"{case}: missing Sites source {sites}")
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "extraction-summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()

# Extraction workflow trigger revision: 2026-11-29.
