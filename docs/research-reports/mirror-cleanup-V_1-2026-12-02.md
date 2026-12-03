# Mirror cleanup V_1 — 2026-12-02

Audit-driven cleanup using only content already in the repository (the source site was not reachable from the cleanup environment).

## What changed
- `scripts/wtsp_validate_V_1.py` — bytes must match claimed type (magic bytes, HTML-for-PDF, bot-challenge, soft-404, LFS pointer, 1 MiB Common Crawl truncation). Used as a gate by `mirror_ewtsp.py` and `mirror_wtsp_source_corpus.py`.
- 83 invalid files + 2 server-fallback pages moved to `data/quarantine_V_1/<status>/…` (evidence kept, no longer counted as archived). List: `data/quarantine_V_1/moved_V_1.json`.
- `scripts/wtsp_reconcile_V_1.py` — quarantined URLs removed from `records`/`done` and re-queued (62 mirror URLs, 9 linked documents); the next workflow run refetches them. Fallback pages are not retried.
- `scripts/wtsp_dedupe_V_1.py` — 836 raw duplicates under `data/source-captures/` (~709 MB) removed; mapping in `data/canonical-manifest_V_1.jsonl`. The corpus mirror resolves old paths through it.
- `recover_ewtsp_archive_v3.py` — rejects WARC records flagged `WARC-Truncated`.
- `mirror_ewtsp.py` — validation before write; link rewriting is byte-lossless (32 non-UTF-8 pages were silently skipped); integrity check accepts rewritten size (`bytes_published_V_1`).
- `mirror_wtsp_source_corpus.py` — reused files reported as `reused_not_refetched` with no fake HTTP 200; 95 MiB cap for non-LFS files; unparsable JSONL lines are reported.
- Workflows: `build-ewtsp-mirror` no longer cancels itself and no longer uses `git add -A`; new `validate-wtsp-files_V_1`.

## Still to do (needs network access to the source)
1. Run `build-ewtsp-mirror` to refetch the re-queued URLs.
2. 106 linked documents still failed (SSL mismatch, >100 MiB videos, blocks); videos need LFS/Releases.
3. 13 LFS-pointer videos need `git lfs pull` or refetch.
4. Merge the ~30 copy-pasted workflows and the five `extract_tn3*_source_pair.py` clones into parameterised ones.

## Scope (V_1, per owner instruction 2026-12-03)
- Mirror scope = Toru Nakagawa's own material only (osaka-gu.ac.jp / ogjc.osaka-gu.ac.jp under `/php/nakagawa/`).
- Third-party links may be saved but are a separate, opt-in activity (`WTSP_INCLUDE_EXTERNAL=1`) and not part of mirror completeness.
- Already present third-party content (297 files under `eWTSP/_linked-assets/<other-host>/`, `eWTSP-files/external/`, `eWTSP-files/recovered/`) is kept as-is and is out of scope for completeness criteria.
- Non-UTF-8 pages (31 Shift_JIS, 1 ISO-8859-1) are the author's original encoding; bytes are preserved.

## V_3 follow-up (2026-12-03)
- `osaka-gu.ac.jp` answers non-existent URLs with HTTP 200 and its "ページが見つかりません | 大阪学院大学 - OGU" page (88 271 B). 80 mirror records were that page saved under the missing URL's name (incl. 14 × `World-A-TRIZSites-Catalogs.html`, 2 × `.mp4`, a `.css`). They are not captures: files removed, records moved to `source_unavailable_V_1`.
- Validator now detects the soft-404 title (UTF-8 and Shift_JIS) at any size. Previously only ASCII titles under 30 KB were caught.
- Integrity check reads the real size from Git LFS pointers (CI checks out pointers, which caused false "size mismatch" for 5 real videos).
- HTML pages that were link-rewritten earlier still contain relative links to the 80 removed files; those links were already broken at the source.
- Open question: video URLs under `/php/nakagawa/TRIZ/WTSP/…` (not `…/eTRIZ/eWTSP/…`) suggest the project also lives under `/TRIZ/WTSP/`; that root is not seeded yet.

## V_4 (2026-12-03)
- Second crawl root `/php/nakagawa/TRIZ/WTSP/` → `WTSP/` (20 links into it were found on captured eWTSP pages; 19 files already captured, 1 page `Japan-TRIZSites/WTSP-jp-JapanTRIZSites.html` not crawled). Seeded only from that observed link, no guessed entry points.
- Verifier splits unresolved links: blocking vs author-side (target missing at the source, or malformed relative link such as `href="www.x.com"`). `Complete` no longer depends on the latter.
- Files over 100 MiB are stream-hashed (sha256, bytes, ETag, Last-Modified) and left at the source; recorded in `large_external_V_4` and listed in the verification report. They stay external links in mirrored pages. Limit `WTSP_LARGE_MAX_BYTES` (default 2 GiB), 2 files per batch, 3 attempts.

## V_5 (2026-12-03)
Result of the V_4 run: 1134 captures (192 under `/TRIZ/WTSP/`), 6 large videos hashed (154–822 MB), 0 blocking failures. Remaining items and fixes:
- Pages captured before the second root existed were never rescanned, so links from them into `/TRIZ/WTSP/` (2 pages) were never queued. `rescan_links_V_5` re-reads captured pages each run and queues unseen in-scope links (65 found: 2 pages + 63 assets referenced as `../eWTSP/…` from `/TRIZ/WTSP/` pages, i.e. `/TRIZ/eWTSP/…`; whether they exist is decided by the next run, soft-404s go to `source_unavailable_V_1`).
- URL key treats `dir/` and `dir/index.html` as one resource (`eSIReview/`).
- Earlier quarantined soft-404 URLs (e.g. `eWTSP-A3-Platform.html-OldA`) are registered as source-side misses.
- 8 "size mismatch" were legacy link-rewritten pages without a `bytes_published_V_1` stamp; they are stamped instead of failing.
