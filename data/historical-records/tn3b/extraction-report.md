# TN3B complete visible source-pair extraction

Extraction timestamp (UTC): 2026-11-29T04:21:07.197641+00:00

- Visible Index rows extracted: **97**
- Sites description anchors extracted: **99**
- Matching source codes: **97**
- Index-only codes: none
- Sites-only codes: TN3B-09, TN3B-15
- Duplicate Index codes: none
- Duplicate Sites codes: none

## Historical count statements retained

The Index page says Yahoo Japan returned 194 sites. Its displayed evaluation subtotals are 10 ◎ + 26 ○ + 64 □ + 33 △ + 56 irrelevant/neglected = 189. The 24-count difference is unresolved and is not filled by inference.

The extraction counts only visible coded Index rows and named Sites anchors. Differences between Index and Sites are reported as source discrepancies, not silently repaired.

## Preservation

Every extracted record contains the original row/block HTML (plus raw cell/description fragments where applicable). The complete original response bodies remain preserved separately in the TN3B source-capture directory.

## Output files

- index-tn3b.jsonl — one record per visible Index row.
- sites-tn3b.jsonl — one record per visible Sites anchor/block.
- extraction-manifest.json — counts and source-code crosswalk summary.
