# WTSP listed-site homepage capture — 29 November 2026

**Snapshot:** 2026-11-29T14:34:31.089464+00:00  
**Workflow:** [Capture websites listed in WTSP — run 46273290753](https://github.com/andzi/WTSP/actions/runs/46273290753)  
**Status:** in progress; this is a durable interim snapshot, not completion.

## Queue scope

The queue is built from historical WTSP Index/preliminary records, preserving each source occurrence and grouping only identical normalized HTTP(S) URL targets.

| Measure | Snapshot |
|---|---:|
| Historical URL occurrences | 1062 |
| Valid unique HTTP(S) targets | 761 |
| Repeated valid occurrences | 237 |
| Rejected raw URL occurrences for manual review | 64 |
| Targets processed | 130 / 761 |
| Targets remaining | 631 |
| HTTP-200 HTML response candidates archived | 87 |
| Failed HTTP/network captures | 43 |
| Non-HTML responses archived | 0 |
| Response bodies with token redaction | 1 |

## Detailed register

The [CSV register](../data/site-homepage-captures/site-homepage-capture-register-2026-11-29.csv) contains one row per processed normalized URL target, including:
- requested and final URL;
- HTTP status, content type, response size and original response SHA-256;
- exact archived path, archived size and archived SHA-256;
- whether the requested URL was a root path and whether the final host matches;
- secret-redaction count;
- historical source datasets, record IDs and site codes linked to that target;
- a direct GitHub link to each archived response where a response body was saved.

The authoritative live checkpoint is [checkpoint.json](../data/site-homepage-state/checkpoint.json). Individual batch manifests and response bodies are stored under [data/site-homepage-captures/batches](../data/site-homepage-captures/batches).

## Archive integrity check at this snapshot

- 87 response bodies have archive paths in the checkpoint.
- An independent recursive Git-tree check found all 87 paths present and every stored file size equal to `archive_byte_count` (or `byte_count` for pre-redaction events).
- This check establishes path existence and byte-size agreement. It does not claim independent SHA-256 recomputation from every Git blob.

## Redaction exception

GitHub push protection blocked an earlier attempt to publish the homepage response for `http://www.mpc.gov.my/` because it contained a Mapbox access token. The token was not pushed. The capture worker now stores a sanitized response with the token replaced by `[REDACTED_MAPBOX_TOKEN]` and preserves the original response's size and SHA-256 separately from the sanitized archive's size and SHA-256. One response body has one such redaction. See the [dated project log](../logs/2026-11-29.md).

## Interpretation

An HTTP-200 HTML response is a **capture candidate**, not proof that the current live website is the correct site or that the page is a homepage. Cross-host redirects, Wayback snapshots, error pages, parked domains, access-denied pages and deep paths require separate classification. The detailed register exposes final URLs and host-match flags so these are not silently counted as successful live-homepage captures.

This queue is based on the historical Index/preliminary datasets currently imported. It is not yet a complete inventory of all official WTSP contributions. CN, RUL, X1BZ and X2TL added 70 further URL occurrences in part 3; those are now included in the active checkpoint's total of 761 unique targets.

## Next steps

1. Finish the remaining 631 targets in checkpointed batches.
2. Classify redirects, Wayback snapshots, non-homepage paths, error pages and access denials separately.
3. Reconcile the 64 malformed/ambiguous raw URL occurrences in the [manual-review file](../data/research-queues/homepage-url-manual-review.jsonl).
4. Add remaining source cases and their Index occurrences before declaring catalog-wide coverage.
5. Regenerate this register from the final checkpoint and publish a reconciled site-occurrence status table.
