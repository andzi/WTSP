#!/usr/bin/env python3
"""Reconcile checkpoints with quarantined files V_1.

After `wtsp_validate_V_1.py quarantine`, files that were wrongly counted as
archived must stop being 'archived' in every checkpoint and be queued for a
fresh fetch by the next workflow run. Reads data/quarantine_V_1/moved_V_1.json.
"""
import json
from pathlib import Path

MOVED_V_1 = Path("data/quarantine_V_1/moved_V_1.json")
MIRROR_CP_V_1 = Path("data/ewtsp-mirror/checkpoint.json")
LINKED_CP_V_1 = Path("data/ewtsp-linked-doc-mirror/checkpoint.json")
V3_CP_V_1 = Path("data/ewtsp-linked-doc-mirror/archive-v3-checkpoint.json")


def load_V_1(p):
    return json.loads(p.read_text(encoding="utf-8"))


def save_V_1(p, o):
    p.write_text(json.dumps(o, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main_V_1():
    moved = {m["path"]: m for m in load_V_1(MOVED_V_1)}
    out = {"mirror_requeued": 0, "linked_docs_reset": 0}
    if MIRROR_CP_V_1.exists():
        s = load_V_1(MIRROR_CP_V_1)
        for url, rec in list(s["records"].items()):
            m = moved.get(rec["path"])
            if not m:
                continue
            del s["records"][url]
            s["done"] = [u for u in s["done"] if u != url]
            if m["status"] != "soft_fallback" and url not in s["queue"]:  # V_1: fallback pages are not retried
                s["queue"].append(url)
            s.setdefault("quarantined_V_1", []).append({"url": url, "status": m["status"], "reason": m["reason"], "sha256": m["sha256"], "quarantined_to": m["quarantined_to"]})
            out["mirror_requeued"] += 1
        s["failure_retry_passes"] = 0
        save_V_1(MIRROR_CP_V_1, s)
    if LINKED_CP_V_1.exists():
        s = load_V_1(LINKED_CP_V_1)
        reset = []
        for i, d in enumerate(s["documents"]):
            m = moved.get(d.get("path", ""))
            if m:
                d["quarantined_V_1"] = {"status": m["status"], "reason": m["reason"], "quarantined_to": m["quarantined_to"]}
                d["status"] = "failed"
                d.pop("path", None)
                d.pop("archive_v3_capture", None)
                reset.append(i)
        out["linked_docs_reset"] = len(reset)
        save_V_1(LINKED_CP_V_1, s)
        if reset and V3_CP_V_1.exists():
            v3 = load_V_1(V3_CP_V_1)
            v3["queue"] = sorted(set(v3["queue"]) | set(reset))
            v3["cursor"] = 0 if reset else v3["cursor"]
            save_V_1(V3_CP_V_1, v3)
    print(json.dumps(out))


if __name__ == "__main__":
    main_V_1()
