# TN3E complete visible source-pair extraction

Extraction timestamp (UTC): 2026-11-29T04:30:32.353697+00:00

- Visible Index rows extracted: **62**
- Sites description anchors extracted: **63**
- Matching source codes: **62**
- Index-only codes: none
- Sites-only codes: TN3E-20
- Duplicate Index codes: none
- Duplicate Sites codes: none
- Existing Index dataset codes not visible in current Index HTML: TN3E-20

## Historical count statements retained

The Index page says Yahoo Japan returned 186 sites, and states that the top 96 are used. Its displayed evaluation subtotals are 5 ◎ + 18 ○ + 37 □ + 15 △ + 17 irrelevant/neglected = 92. The 4-count gap against the top-96 statement is unresolved and is not filled by inference.

The extraction counts only visible coded Index rows and named Sites anchors. The pre-existing 63-row Index dataset includes TN3E-20, which is not visible in this captured Index HTML; that existing record is retained separately and is not deleted or silently inserted into the source-visible extraction. Differences between Index and Sites are reported as source discrepancies, not silently repaired.

## Preservation

Every extracted record contains the original row/block HTML (plus raw cell/description fragments where applicable). The complete original response bodies remain preserved separately in the TN3E source-capture directory.

## Output files

- index-tn3e.jsonl — one record per visible Index row.
- sites-tn3e.jsonl — one record per visible Sites anchor/block.
- extraction-manifest.json — counts and source-code crosswalk summary.
