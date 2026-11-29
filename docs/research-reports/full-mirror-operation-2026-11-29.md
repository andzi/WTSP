# WTSP full source mirror operation — 2026-11-29

## Log record

- Started: 2026-11-29 09:08 UTC
- Repository: `andzi/WTSP`
- Branch: `main`
- Initial implementation commit: `1d4d66e30b75a9019a524a3139ea11b9f22ac97e`
- Crawler correction commit: `2f2e0ee5f64faefad4940053bfdd04f7290475cf`
- Workflow commit: `b83e14988e63d87e724870102bfccbcdbd2afad4`
- GitHub Actions run: [46245923018](https://github.com/andzi/WTSP/actions/runs/46245923018)
- Initial run status at log creation: in progress

## Decision

Prioritize byte-preserving acquisition of original WTSP source pages and linked source files before further content audits or normalization. Keep raw captures separate from extracted/normalized records. Record every discovered URL and its outcome; do not silently omit failed or pending resources.

## Implemented

- Added `scripts/mirror_wtsp_source_corpus.py`.
- Added workflow `.github/workflows/mirror-wtsp-source-corpus.yml`, triggered by workflow dispatch or a push to the workflow file.
- Seeds include the World Catalog top page, WTSP project index, source-document index, registered HTML sources and URLs in the primary source register.
- Follows links recursively within the original WTSP eWTSP site tree and discovers linked document/media assets, including externally hosted files.
- Stores original HTTP response bodies without HTML rewriting or document conversion.
- Records request/final URLs, HTTP status, content type, validators, byte count and SHA-256 where available.
- Writes a timestamped mirror manifest and cumulative `data/full-mirror-url-inventory.jsonl`.

## Scope boundary

This operation mirrors WTSP source materials, not the third-party websites merely listed as catalog entries. The initial crawler's internal-page scope is the Nakagawa eWTSP tree; external links are followed only when they identify recognized file/media resources. A separate scope review is required for linked WTSP materials hosted outside that tree that are HTML pages.

## Completion criteria

The mirror is not complete merely because the workflow succeeds. Completion requires:
1. Exhausting the discovered in-scope page/link queue.
2. Recording every discovered URL as archived, duplicate/reused, redirected, unavailable, failed, or pending.
3. Investigating every failure and retrying where appropriate.
4. Resolving or explicitly documenting every redirect and missing resource.
5. Verifying archived file existence, byte counts and SHA-256 checksums.
6. Re-running discovery against archived pages until no new in-scope URLs are found.
7. Reconciling the resulting inventory with the original WTSP source-document register and all relevant page indexes.

## Limitations to check after the first run

- The crawler has a configurable 5,000-page cap; a non-empty pending queue means another run or continuation is required.
- HTTP errors and inaccessible resources remain failures until retried or explicitly classified.
- Linked HTML pages outside the eWTSP tree are not recursively followed by this first implementation.
- Some server responses may be blocked, rate-limited, or too large for a normal Git commit; these need a documented alternative archive strategy.
- Reusing an existing archive is not the same as revalidating the live source. Integrity and live-source recheck must be reported separately.

## Next action

Inspect the first workflow run, validate the manifest and inventory, fix crawler defects, broaden the crawl scope where source evidence requires it, and repeat until the completion criteria above are met. Do not claim a complete mirror before all criteria are demonstrated.
