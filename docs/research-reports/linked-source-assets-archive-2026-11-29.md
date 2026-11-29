# Linked source assets discovered and archived — 29 November 2026

**Capture batch:** `20261129T040828Z`  
**Repository:** `andzi/WTSP`, branch `main`  
**Workflow run:** https://github.com/andzi/WTSP/actions/runs/46223460026 — completed successfully  
**Discovery scope:** `href`, `src` and `data` links with known document, image, archive, audio or video extensions in every archived registered HTML source page  
**Method:** byte-preserving HTTP response-body download; no transformation or conversion

## Results

| Measure | Result |
|---|---:|
| Unique linked asset URLs discovered | 180 |
| Already archived before this batch | 9 |
| Newly archived response bodies | 158 |
| Failed downloads | 13 |
| Newly archived bytes | 62,949,431 (about 60.0 MiB) |
| Files verified present in Git tree | 158 / 158 |
| Git tree byte sizes matching manifest | 158 / 158 |

## Newly archived file types

| Extension | Files |
|---|---:|
| GIF | 101 |
| JPG | 31 |
| PDF | 20 |
| DOC | 4 |
| DOCX | 1 |
| PNG | 1 |
| **Total** | **158** |

The captures include original World Catalog print PDFs, Japanese TRIZ symposium keynote PDFs, a Malaysian MyTRIZ site-introduction PDF and its 19 slide images, Michael Orloff's site-introduction PDF and page images, GenTRIZ presentation figures, Korea WTSP call/forum images and other shared WTSP assets. They also include common site navigation images. These are preserved as source assets, not interpreted as catalogue records.

## Failed downloads

All 13 failed URLs were under `www.ogjc.osaka-gu.ac.jp` and failed TLS certificate hostname verification. They include shared navigation images, the TN3C/TN3E-linked French preliminary DOCX, TN3C and TN3E manuscript DOCX files, and two shared PDFs. The exact URLs, error details and source-page references are preserved in the capture manifest. These failures are not counted as successful captures.

The equivalent primary host `www.osaka-gu.ac.jp` is used elsewhere in the source collection. A separate recovery attempt may be made by requesting the identical URL path on that host; any such copy must retain the failed original URL as provenance and must not overwrite or mislabel the failed ogjc request.

## Integrity

Every one of the 158 newly archived paths is present in the Git tree. For every file, the Git tree byte size equals the manifest `byte_count`. The manifest records requested and final URLs, HTTP status, content type, Last-Modified and ETag headers where supplied, SHA-256, byte count, and every source page that linked the asset.

## Repository locations

- Raw assets: `data/source-captures/linked-assets/20261129T040828Z/assets/`
- Full manifest: `data/source-captures/linked-assets/20261129T040828Z/capture-manifest.json`
- Workflow: `.github/workflows/archive-linked-source-assets.yml`
- Source-page artifact register: `data/source-artifacts.jsonl`

The linked-asset manifest is a separate provenance layer from the 61 registered source-page artifacts. This prevents a PDF or image linked from a page from being confused with the page itself. The manifest is the authoritative inventory for these 180 discovered URLs and their source-page relationships.


## Primary-host recovery of old-host failures — 29 November 2026

A follow-up workflow retried all 13 failed `www.ogjc.osaka-gu.ac.jp` asset paths by substituting the primary `www.osaka-gu.ac.jp` hostname while retaining the original failed URL in the recovery manifest.

- 12 assets returned valid non-HTML responses with HTTP 200 and are preserved as alternate-host copies at `data/source-captures/linked-assets-primary-host-recovery/20261129T041216Z/`.
- One PNG URL returned a soft 404: HTTP 200 but redirected to `https://www.ogu.ac.jp/404.html` with `text/html`. It is not treated as a recovered image.
- All 13 response paths (including the soft-404 diagnostic HTML) are present in the Git tree and their byte sizes match the recovery manifest.
- The 12 valid recovered assets include the French preliminary DOCX, TN3C and TN3E survey manuscript DOCX files, shared WTSP PDFs and shared navigation GIFs. The manuscript DOCX checksums match previously archived copies where duplicates exist.
- `data/linked-assets.jsonl` now records the original URL, primary-host recovery URL, capture metadata and explicit soft-404 status. The original ogjc URL remains recorded as a failed TLS alias; the alternate host is not substituted into source provenance.

Thus the linked-asset crawl has 158 original-host captures plus 12 valid alternate-host recoveries. One asset remains unresolved (the TN3E image soft-404); the two hostnames are retained as separate observations.


## Final linked-asset registry reconciliation — 29 November 2026

The 9 URLs that the crawl classified as already archived were cross-matched to existing original DOC/DOCX/PDF source artifacts and added to `data/linked-assets.jsonl` as `already_archived_as_source_artifact`, without copying or relabeling their existing archive bytes. The linked-assets registry now contains exactly 180 unique URL records:

| Status | URLs |
|---|---:|
| Newly archived from original linked URL | 158 |
| Recovered from primary host after old-host TLS failure | 12 |
| Already archived under registered source-artifact records | 9 |
| Unresolved soft-404 response | 1 |
| **Total discovered** | **180** |

Therefore, original bytes are preserved for 179 of 180 discovered linked URLs. The single unresolved item is the TN3E `Index-TN3E_clip_image002.png` link, which returned an HTML 404 page on the primary host. `data/linked-assets.jsonl` now provides one stable record per discovered URL, including provenance and archive/recovery status.
