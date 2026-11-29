# TN3C complete visible source-pair extraction

Extraction timestamp (UTC): 2026-11-29T04:23:30.082485+00:00

- Visible Index rows extracted: **99**
- Sites description anchors extracted: **99**
- Matching source codes: **99**
- Index-only codes: none
- Sites-only codes: none
- Duplicate Index codes: none
- Duplicate Sites codes: none

## Historical count statements retained

The Index page says Yahoo Japan returned 194 sites. Its displayed evaluation subtotals are 10 ◎ + 26 ○ + 64 □ + 33 △ + 56 irrelevant/neglected = 189. The 12-count excess is unresolved and is not filled by inference.

The extraction counts only visible coded Index rows and named Sites anchors. Differences between Index and Sites are reported as source discrepancies, not silently repaired.

## Preservation

Every extracted record contains the original row/block HTML (plus raw cell/description fragments where applicable). The complete original response bodies remain preserved separately in the TN3C source-capture directory.

## Output files

- index-tn3c.jsonl — one record per visible Index row.
- sites-tn3c.jsonl — one record per visible Sites anchor/block.
- extraction-manifest.json — counts and source-code crosswalk summary.
