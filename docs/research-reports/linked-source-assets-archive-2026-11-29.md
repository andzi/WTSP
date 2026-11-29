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
