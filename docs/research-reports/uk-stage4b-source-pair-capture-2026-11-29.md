# United Kingdom TRIZ and Around-TRIZ Sites — Stage 4b source pair capture

**Capture timestamp:** 2026-11-29T03:05:13+02:00  
**Author/editor:** Toru Nakagawa  
**Manuscript date:** 1 Mar 2022  
**Posted:** 2 Mar 2022  
**Index-UK updated:** 16 Dec 2022  
**Sites-UK footer:** 2 Mar 2022  

## 1. Captured local UK records

- `data/historical-records/uk/index-uk-local-2022.jsonl`: 29 UK-coded rows — 15 TRIZ and 14 Around-TRIZ.
- `data/historical-records/uk/sites-uk-2022.jsonl`: 29 matching historical site-description records; 26 concise non-verbatim editorial summaries (164 words total) are stored separately in `data/research-notes/uk-site-description-summaries.jsonl`. Six records have no substantive site description (three editor/access notes only, three no narrative text). No long source prose is reproduced.
- Local code sequence: UK-01 through UK-29. Index order is preserved within the TRIZ and Around-TRIZ groups.

## 2. Important distinction: published Index-UK contains external cross-references

The published Index-UK page is not limited to 29 UK-coded records. Its rendered table contains 24 TRIZ rows and 55 Around-TRIZ rows (79 total). Of these, 29 carry UK-01–UK-29 codes; the other 50 rows carry codes from TN2A, TN2F and TN3 catalog cases. They are separate cross-catalog references and are **not included** in the 29-row local dataset. They are captured in a separate relationship/cross-reference dataset rather than merged into UK site identities.

Three local UK records explicitly cross-reference existing catalog records: UK-01 ↔ TN2A-04, UK-02 ↔ TN2A-09 and UK-19 ↔ TN2A-33. UK-04 and UK-05 are marked as global sites (USA).

## 3. Source-version discrepancy

Index-UK.html says posted 2 Mar 2022 and updated 16 Dec 2022. Sites-UK.html says posted 2 Mar 2022 and its footer still says last updated 2 Mar 2022. The 2023 Source Documents register lists the UK pair as published on 2 Mar 2022 but does not explain the later Index update. These page-level dates are preserved independently.

## 4. Evaluation and description fidelity

All Index evaluation strings are preserved, including L◎?, G◎, ◎〇 and □?. These are not normalized to the five base symbols in the historical layer. The Sites page includes About Us extracts and editor notes for many records; summaries are concise, non-verbatim and clearly labeled. No current site verification is implied.

## 5. Notes and next work

- The editor's note on the Index page calls this the first manuscript and requests UK TRIZ colleagues to revise and enhance both the site list and descriptions.
- Historical search counts and access notes (e.g. Bath, Brunel, Cranfield, Northumbria, Nottingham Trent) are statements from 2022, not current measurements.
- Cross-catalog references should be mapped to existing TN2A/TN2F/TN3 codes; do not create duplicate canonical entities.
- The 50 external-code rows are captured separately. Exact-code resolution links 49 occurrences to 48 unique historical records; TN3A-04 remains unresolved. See the [cross-catalog resolution report](uk-index-cross-catalog-resolution-2026-11-29.md).
- Recheck current websites and roles in a separate research pass.

## 6. Index/Sites component differences

The Index-UK and Sites-UK pages are captured independently. Notable differences include:
- UK-01: Index evaluation is `L◎？`; Sites page shows `◎？` and lists only role (a2), while the Index also lists (a1).
- UK-04 and UK-05: Index uses `G◎`; Sites page shows `◎` and the Index notes global (USA) reach.
- UK-20: Index uses `○`; Sites page uses `〇`.
- UK-22: Index shows `(e1) Method developers ?`; Sites page leaves Roles blank and notes access may be restricted.
These are preserved in separate component records; no normalization is applied.
