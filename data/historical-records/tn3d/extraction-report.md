# TN3D complete visible source-pair extraction

Extraction timestamp (UTC): 2026-11-29T04:25:50.120723+00:00

- Visible Index rows extracted: **139**
- Sites description anchors extracted: **140**
- Matching source codes: **139**
- Index-only codes: none
- Sites-only codes: TN3D-132
- Duplicate Index codes: none
- Duplicate Sites codes: none

## Historical count statements retained

The Index page says Yahoo Japan returned 223 sites. Its displayed evaluation subtotals are 16 ◎ + 38 ○ + 86 □ + 36 △ + 41 irrelevant/neglected = 217. The 6-count gap is unresolved and is not filled by inference.

The extraction counts only visible coded Index rows and named Sites anchors. Differences between Index and Sites are reported as source discrepancies, not silently repaired.

## Preservation

Every extracted record contains the original row/block HTML (plus raw cell/description fragments where applicable). The complete original response bodies remain preserved separately in the TN3D source-capture directory.

## Output files

- index-tn3d.jsonl — one record per visible Index row.
- sites-tn3d.jsonl — one record per visible Sites anchor/block.
- extraction-manifest.json — counts and source-code crosswalk summary.
