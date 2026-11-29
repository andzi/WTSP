# WTSP catalog-record coverage — 2026-11-29

**Purpose:** report the state of actual WTSP catalog records and source-index imports, not crawler batches or arbitrary linked files.

**Attribution and status:** The original World TRIZ & Around-TRIZ Sites Project was initiated and led by Toru Nakagawa. This repository is an independent continuation and reconstruction effort; this report does not imply official WTSP status or endorsement.

## 1. What is counted

Counts below are rows in historical source-index JSONL datasets currently present in this repository. A row is a historical WTSP source observation, not necessarily a unique website. The same website may occur in multiple country/team indexes and survey cases. These counts do not measure live website status or homepage mirroring.

## 2. Current imported source-index rows

| WTSP domain | Source set | Historical index rows | Repository dataset |
|---|---|---:|---|
| A — TRIZ | Germany (DE) | 52 | [index-de-2022.jsonl](../data/historical-records/de/index-de-2022.jsonl) |
| A — TRIZ | Japan (JP) | 26 | [index-jp.jsonl](../data/historical-records/jp/index-jp.jsonl) |
| A — TRIZ | South Korea (KR) | 26 | [index-kr.jsonl](../data/historical-records/kr/index-kr.jsonl) |
| A — TRIZ | Malaysia (MY) | 18 | [index-my.jsonl](../data/historical-records/my/index-my.jsonl) |
| A — TRIZ | TN2A final worldwide TRIZ survey | 49 | [index-tn2a.jsonl](../data/historical-records/tn2a/index-tn2a.jsonl) |
| A — TRIZ | TN2F USA TRIZ survey | 44 | [index-tn2f.jsonl](../data/historical-records/tn2f/index-tn2f.jsonl) |
| A — TRIZ | Taiwan (TW) | 33 | [index-tw.jsonl](../data/historical-records/tw/index-tw.jsonl) |
| A — TRIZ | United Kingdom (UK) | 29 | [index-uk-local-2022.jsonl](../data/historical-records/uk/index-uk-local-2022.jsonl) |
| **A subtotal** | **8 source sets** | **277** | |
| C — Around-TRIZ | TN3A2 creative thinking methods | 95 | [index-tn3a2.jsonl](../data/historical-records/tn3a2/index-tn3a2.jsonl) |
| C — Around-TRIZ | TN3B creative/problem-solving methods | 97 | [index-tn3b.jsonl](../data/historical-records/tn3b/index-tn3b.jsonl) |
| C — Around-TRIZ | TN3C innovation process/management | 99 | [index-tn3c.jsonl](../data/historical-records/tn3c/index-tn3c.jsonl) |
| C — Around-TRIZ | TN3D quality/value/cost/productivity | 139 | [index-tn3d.jsonl](../data/historical-records/tn3d/index-tn3d.jsonl) |
| C — Around-TRIZ | TN3E patents/IP | 63 | [index-tn3e.jsonl](../data/historical-records/tn3e/index-tn3e.jsonl) |
| **C subtotal** | **5 source sets** | **493** | |
| **Combined** | **13 source sets** | **770** | |

The separately preserved [TN2A preliminary survey](../data/historical-records/tn2a-preliminary/index-2a-english-world.jsonl) contains 62 visible rows. It is an earlier survey version and is deliberately excluded from the 770-row final/current-source-set subtotal to avoid silently combining versions.

## 3. Known source-count discrepancies

The repository's [extraction summary](../data/extracted-source-records/extraction-summary.json) reports 102 TN3B Index rows and 118 TN3C Index rows in its BeautifulSoup extraction datasets. The curated historical index datasets linked above currently contain 97 TN3B and 99 TN3C rows respectively. These are not interchangeable counts. The difference is unresolved here and must be reconciled against the exact rendered source tables and source versions before any completeness claim.

TN2A final source documentation separately records 49 visible rows while its section headings imply 50; one □ record remains unidentified. TN2F's visible final paired Index/Sites tables contain 44 rows, while a separate preliminary source contains 68 rows. The [TN2F import report](../docs/research-reports/tn2f-full-import-quality-2026-11-29.md) explains that distinction.

## 4. What this does not establish

- This is not a count of unique canonical websites.
- It does not establish that all official A and C catalog components or country contributions have been imported.
- It does not establish current website availability.
- It does not establish that the homepage of any listed site has been archived.
- It does not establish completeness or fidelity of every narrative Sites description.
- It does not count linked documents or assets as websites.

The detailed historical Index and Sites observations remain in their source-specific JSONL files. Original grade strings, site codes, source ordering, source URLs and provenance must remain attached to those records. Historical WTSP grades (◎, ○, □, △, － and composite notations) must not be overwritten by new editorial evaluations.

## 5. Next work — catalog-first sequence

1. Reconcile all imported Index datasets against the official World A and World C indexes and the original source-document register; enumerate every missing source set.
2. Resolve TN3B/TN3C count differences and TN2A/TN2F count issues without fabricating missing rows.
3. Build a cross-source occurrence register and evidence-based relationships. Do not merge records solely by matching hostnames.
4. Build a distinct website-homepage capture register keyed to historical source records. Each row must show the exact homepage URL, retrieval date, HTTP status, final URL, exact archive path, and independent verification state.
5. Keep linked documents/assets in an auxiliary artifact register. They are not substitutes for site records or homepage captures.

**Status label:** partial historical catalog-record import; website-level mirror coverage not yet established.
