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
    rows = []
    section_names = {"MostImportant", "Important", "WorthyWorld", "WorthyWOrld", "Deleted", "Irrelevant"}
    for tr in soup.find_all("tr"):
        cells = tr.find_all("td", recursive=False)
        codes = []
        # Some Index rows have plain-text site codes rather than linked anchors.
        for cell in cells:
            m = CODE_RE.match(clean_text(cell))
            if m and m.group(1).startswith(case + "-"):
                codes.append(m.group(1))
        for a in tr.find_all("a", href=True):
            m = CODE_RE.match(clean_text(a))
            if m and m.group(1).startswith(case + "-"):
                codes.append(m.group(1))
        codes = list(dict.fromkeys(codes))
        if not codes:
            continue
        section_anchor = None
        for previous in tr.find_all_previous("a"):
            value = previous.get("name") or previous.get("id")
            if value in section_names:
                section_anchor = value
                break
        for code in codes:
            rows.append({
                "record_id": f"{case}:index:{code}",
                "case_code": case,
                "source_type": "Index",
                "source_file": str(source_path),
                "source_row_order": len(rows) + 1,
                "original_site_code": code,
                "source_section_anchor_raw": section_anchor,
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
    seen, unique = set(), []
    for a, code in anchors:
        if code not in seen:
            seen.add(code); unique.append((a, code))
    out = []
    for anchor, code in unique:
        anchor_p = anchor.find_parent("p") or anchor.parent
        following = []
        metadata = None
        blockquote = None
        for node in anchor_p.next_siblings:
            if isinstance(node, Tag):
                # Stop before the next record's code anchor.
                next_code = None
                for candidate in node.find_all("a"):
                    for attr in ("name", "id"):
                        val = candidate.get(attr, "")
                        if CODE_RE.match(val) and val.startswith(case + "-") and val != code:
                            next_code = val
                            break
                    if next_code:
                        break
                if next_code:
                    break
                following.append(node)
                if metadata is None and node.name == "p" and clean_text(node):
                    metadata = node
                if node.name == "blockquote" and blockquote is None:
                    blockquote = node
        links = []
        for container in [metadata, blockquote]:
            if isinstance(container, Tag):
                for a in container.find_all("a"):
                    links.append({"text": clean_text(a), "href_raw": a.get("href")})
        out.append({
            "record_id": f"{case}:sites:{code}",
            "case_code": case,
            "source_type": "Sites",
            "source_file": str(source_path),
            "source_record_order": len(out) + 1,
            "original_site_code": code,
            "anchor_html": str(anchor_p) if isinstance(anchor_p, Tag) else "",
            "metadata_text_raw": clean_text(metadata),
            "metadata_html": str(metadata) if isinstance(metadata, Tag) else "",
            "description_and_notes_text_raw": clean_text(blockquote),
            "description_and_notes_html": str(blockquote) if blockquote else "",
            "following_source_fragments_html": [str(node) for node in following],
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

# Re-extraction revision: capture metadata paragraphs following record anchors.

# Preserve original Index section-anchor references rather than page-navigation text.

# Re-extraction trigger for source-section anchors.

# Index parser also detects unlinked plain-text code cells.
