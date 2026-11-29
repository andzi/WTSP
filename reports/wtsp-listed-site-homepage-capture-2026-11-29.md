# WTSP listed-site homepage capture — 29 November 2026

**Snapshot:** 2026-11-29T14:52:03.407176+00:00  
**Workflow:** [Capture websites listed in WTSP — run 46273290753](https://github.com/andzi/WTSP/actions/runs/46273290753)  
**Status:** in progress; this is a durable interim snapshot, not completion.

## Queue scope

The queue is built from historical WTSP Index/preliminary records, preserving each source occurrence and grouping only identical normalized HTTP(S) URL targets.

| Measure | Snapshot |
|---|---:|
| Historical URL occurrences | 1082 |
| Valid unique HTTP(S) targets | 773 |
| Repeated valid occurrences | 245 |
| Rejected raw URL occurrences for manual review | 64 |
| Targets processed | 520 / 773 |
| Targets remaining | 253 |
| HTTP-200 HTML response candidates archived | 379 |
| HTTP-200 non-HTML responses archived | 1 |
| HTTP errors | 89 |
| Network errors | 51 |
| Response bodies with token redaction | 2 |

## Detailed register and provenance

The [CSV register](../data/site-homepage-captures/site-homepage-capture-register-2026-11-29.csv) contains one row per processed normalized URL target, including:
- requested and final URL, HTTP status and content type;
- original response size and SHA-256, separately recorded archive size and SHA-256;
- exact archived path and a direct GitHub link to the archived response;
- whether the requested URL was a root path and whether the final host matches;
- secret-redaction count;
- links to historical Index JSONL files, record IDs, original site codes and original WTSP Index URLs.

The [compact live checkpoint](../data/site-homepage-state/checkpoint.json) tracks progress. The separate [target index](../data/site-homepage-state/target-index.json) maps every normalized target to all historical source occurrences without inflating the checkpoint. Individual batch manifests and response bodies are stored under [data/site-homepage-captures/batches](../data/site-homepage-captures/batches).

## Response classification at this snapshot

| Response classification | Count |
|---|---:|
| HTTP-200 HTML candidates, same requested host | 305 |
| HTTP-200 HTML candidates, redirected to another host | 74 |
| Wayback snapshots among cross-host redirects | 2 |
| HTTP-200 non-HTML responses | 1 |
| HTTP errors | 89 |
| Network errors | 51 |

Host-changing redirects include both legitimate domain changes and Wayback snapshots. They are retained with their final URLs and are not automatically treated as proof of a currently live homepage. Of the same-host HTML candidates, 276 were requested at the URL root; paths such as `/portal` or `/en` remain distinct targets.

The single non-HTML response is `https://www.innovationservices.philips.com/`: HTTP 200 with `text/plain` content type and a 2-byte body. It is archived as a non-HTML response, not counted as an HTML homepage candidate.

## Archive integrity check at this snapshot

- 380 response bodies have archive paths in the checkpoint.
- An independent recursive Git-tree check found all 380 paths present and every stored file size equal to `archive_byte_count` (or `byte_count` for pre-redaction events).
- This establishes path existence and byte-size agreement. It does not claim independent SHA-256 recomputation from every Git blob.

## Redaction exceptions

GitHub push protection blocked two attempted homepage response commits because their HTML contained Mapbox access tokens. The tokens were not pushed. The capture worker stores sanitized responses with tokens replaced by `[REDACTED_MAPBOX_TOKEN]` and preserves original response sizes/SHA-256 separately from sanitized archive sizes/SHA-256. Two response bodies have one token redaction each:
- `http://www.mpc.gov.my/` — original 171,916 bytes; sanitized archive 171,847 bytes.
- `https://www.6kare.com/` — original 195,442 bytes; sanitized archive 195,373 bytes.

Exact original/archive hashes and byte offsets are in the checkpoint, batch manifests and [dated project log](../logs/2026-11-29.md). No push-protection bypass was used.

## Interpretation and limitations

An HTTP-200 HTML response is a **capture candidate**, not proof that the current live website is the correct site or that the page is a homepage. Cross-host redirects, Wayback snapshots, error pages, parked domains, access-denied pages and deep paths require separate classification. The detailed register exposes final URLs and host-match flags so these are not silently counted as successful live-homepage captures.

This queue covers the historical Index/preliminary datasets currently imported, not every official WTSP contribution. It includes CN, RUL, X1BZ, X2TL and the recovered TN3A final Index rows. More source sets must be added before claiming catalog-wide homepage coverage.

## Next steps

1. Finish the remaining 253 targets in checkpointed batches.
2. Classify redirects, Wayback snapshots, non-homepage paths, error pages and access denials separately.
3. Reconcile the 64 malformed/ambiguous raw URL occurrences in the [manual-review file](../data/research-queues/homepage-url-manual-review.jsonl).
4. Add remaining source cases and their Index occurrences before declaring catalog-wide coverage.
5. Regenerate this register from the final checkpoint and publish a reconciled site-occurrence status table.
