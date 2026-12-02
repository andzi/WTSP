#!/usr/bin/env python3
"""Content-addressed dedupe V_1.

Canonical copies stay in the path-faithful trees (eWTSP/, eWTSP-files/, eWTSP-html/).
Raw timestamped copies under data/source-captures/ that are byte-identical to a
canonical copy are removed, and the mapping is written to
data/canonical-manifest_V_1.jsonl so inventories keep resolving.

  python scripts/wtsp_dedupe_V_1.py plan     # print stats only
  python scripts/wtsp_dedupe_V_1.py apply    # write manifest + git rm duplicates
"""
import hashlib
import json
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

MANIFEST_V_1 = Path("data/canonical-manifest_V_1.jsonl")
CANON_ORDER_V_1 = ("eWTSP/", "eWTSP-files/", "eWTSP-html/")
RAW_PREFIX_V_1 = "data/source-captures/"


def files_V_1():
    out = subprocess.check_output(["git", "ls-files", "-z"]).decode("utf-8", "surrogateescape")
    return [f for f in out.split("\0") if f and f.startswith(CANON_ORDER_V_1 + (RAW_PREFIX_V_1,)) and Path(f).is_file()]


def main_V_1():
    mode = sys.argv[1] if len(sys.argv) > 1 else "plan"
    groups = defaultdict(list)
    for f in files_V_1():
        p = Path(f)
        if p.stat().st_size < 1:
            continue
        groups[hashlib.sha256(p.read_bytes()).hexdigest()].append(f)
    rows, removable, saved = [], [], 0
    for sha, paths in sorted(groups.items()):
        canon = sorted([p for p in paths if p.startswith(CANON_ORDER_V_1)], key=lambda p: (CANON_ORDER_V_1.index(next(c for c in CANON_ORDER_V_1 if p.startswith(c))), p))
        raws = [p for p in paths if p.startswith(RAW_PREFIX_V_1)]
        if not canon or not raws:
            continue
        for r in raws:
            saved += Path(r).stat().st_size
            removable.append(r)
        rows.append({"sha256": sha, "canonical": canon[0], "removed_aliases": raws, "other_canonical_copies": canon[1:]})
    print(json.dumps({"groups": len(rows), "removable_files": len(removable), "saved_MB": round(saved / 1e6, 1)}))
    if mode == "apply":
        MANIFEST_V_1.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows), encoding="utf-8")
        for i in range(0, len(removable), 200):
            subprocess.check_call(["git", "rm", "-q", "--"] + removable[i:i + 200])


if __name__ == "__main__":
    main_V_1()
