# WTSP unfinished source-data manuscripts — 2024 index capture

**Capture timestamp:** 2026-11-29T02:51:04+02:00  
**Editor:** Toru Nakagawa  
**Source page:** [World WTSP Catalogs: Unfinished Source Data Manuscripts (Index Page)](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-UnfinishedManuscripts-Index.html)  
**Header latest update:** 15 May 2024  
**Rendered footer:** 22 October 2023  
**Status:** All 19 visible manuscript entries captured as a source-register dataset. Linked manuscript files are not yet acquired.

## 1. Why this index matters

Nakagawa created this separate index to track manuscripts at intermediate stages and reduce the risk of losing valuable material. The page explicitly defines stages from initial survey through full integration in the World WTSP Catalogs. This is a separate historical source from the 2 April 2023 Source Documents register; it is later and records work that may not yet have reached published source-data or catalog status.

## 2. Original five-stage system

| Stage | Original sub-stages | Meaning |
|---|---|---|
| 1 — Initial survey | 1a–1c | Search/listing; quick visits and brief introductions; basic site information including roles and evaluation |
| 2 — Preliminary manuscript | 2a–2e | Selected-site tables progressing from incomplete drafts through completed submission |
| 3 — Completed manuscript | 3a–3b | Standard-form country/SIG manuscript, then duplication/consistency adjustment |
| 4 — Published source data | 4a–4b | Published source data, with differing degrees of cross-source checking; main World Catalog indexes may still await revision |
| 5 — Published in World Catalogs | 5a–5b | Integration into World Catalog indexes; 5b also includes print-type catalogs |

The source states that stages 1 and 2 are carried out by WTSP teams/country editors, while stages 3–5 are carried out by the project leader. This is the original WTSP process; it must not be conflated with our own operational statuses.

## 3. Captured entries

The dataset `data/source-register/unfinished-manuscripts-2024.jsonl` contains 19 visible entries, in source-page order:

| Stage | Count | Entries |
|---|---:|---|
| 1 — Initial survey | 2 | 40-country survey summary; 52-country/3-language-group survey index |
| 2 — Preliminary manuscript | 11 | MENA; three Taiwan drafts/versions; Korea v0.7; Austria, Czech Republic, Finland, Greece, Hungary and Ireland |
| 3 — Completed manuscript | 3 | South Korea; Taiwan; revised Russian-language-region manuscript |
| 4 — Published source data | 3 | Malaysia; Germany; UK |
| 5 — Published in World Catalogs | 0 visible | Section heading exists, but no manuscript entries are exposed in the rendered page |

The count is **19 visible entries**, not 19 independent country catalogs: multiple records refer to successive drafts of the same Taiwan work, and the same country may appear at more than one stage.

## 4. Important records and stage transitions

- **Taiwan:** The page lists three earlier preliminary records (March, April and July 2023), then a revised Stage 3a manuscript dated 30 January 2024. Preserve all versions; do not overwrite the drafts.
- **South Korea:** A preliminary v0.7 record from February 2023 is listed at Stage 2b; a separate manuscript dated April/May 2024 is listed at Stage 3a with 26 sites.
- **Russian-language region:** The revised 55-site manuscript is listed at Stage 3a and explicitly described as not yet integrated into the World Catalogs, despite the earlier 37-site version already having been published.
- **Malaysia:** The revised 18-site manuscript is listed at Stage 4b and said to have been incorporated into the published Malaysia source manuscript.
- **Germany and UK:** Each is described as completed at Stage 4a and published as a country part after duplicate adjustment at Stage 4b.

These descriptions are the source editor's statements. They are not independent verification of the linked manuscript files or current catalog status.

## 5. Source-page date discrepancy and capture limitations

The page header says latest update **15 May 2024**, while its rendered footer says **22 October 2023**. The South Korea Stage 3a record itself includes dates 16 April and 14 May 2024, supporting the later header update. Both date statements are preserved.

The rendered page exposes image controls for manuscript links, but the extraction interface exposes the shared image target rather than the underlying manuscript destination. Therefore:
- each entry is captured with a source-page locator and entry order;
- no direct manuscript URL is guessed;
- linked Word/Excel/HTML/PDF files are not claimed as acquired;
- the source-link destination remains unresolved until it can be followed or independently verified.

## 6. Dataset and validation

- 19 JSONL records, UMS-001 through UMS-019.
- Source-page order preserved.
- Original stage labels preserved, including ambiguous labels such as “Stage 2d (or 3a)” and entries that explicitly point to a later revision.
- Count statements are stored as source text, not recalculated or normalized.
- Every record is marked as a non-verbatim editorial summary from the rendered index page.
- A dedicated JSON Schema is provided at `schemas/unfinished-manuscript-register.schema.json`. These records are source-register metadata, not historical website records; do not validate them against the historical site-record schema.

## 7. Next work

1. Recover the actual link destinations for the 19 manuscript entries without guessing filenames or paths.
2. Acquire linked manuscripts and record format, dates, contributors, checksums and capture fidelity.
3. Compare the Stage 4 records with the 2023 Source Documents register and published catalog pages.
4. Trace Taiwan, South Korea and Russian-language-region transitions across versions.
5. Check whether any Stage 5 materials exist outside this index; the blank visible Stage 5 section is not proof that no other relevant publication exists.
