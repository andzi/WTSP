# TN2A ↔ TN3B cross-reference capture

**Capture timestamp:** 2026-11-29T02:03:15+02:00  
**Purpose:** Follow explicit cross-references from the final TN2A TRIZ index into the TN3B Around-TRIZ source pair.

## 1. Captured records

Four TN3B records explicitly referenced from TN2A have been transcribed from both the TN3B Index and Sites pages.

| TN2A record | TN3B record | Website | Index search-count field | Sites search-count field |
|---|---|---|---:|---:|
| TN2A-14 | TN3B-04 | SlideShare | #### | 140,000 |
| TN2A-04 | TN3B-07 | The TRIZ Journal | 970 | 970 |
| TN2A-18 | TN3B-35 | SpringerLink | #### | 370,000 |
| TN2A-35 | TN3B-75 | Emerald Insight | #### | 102,000 |

The differing search-count fields are retained as source-specific values. The #### placeholders in the Index page are not replaced with the Sites page's values.

## 2. Important source observations

- **TN3B-04 SlideShare:** the Sites page notes that the site is evaluated ○ in the TRIZ Site Catalogs and ◎ in the Around-TRIZ catalogs. The TN2A record has its own historical evaluation.
- **TN3B-07 The TRIZ Journal:** the 2022 note records browser security warnings and changes the evaluation notation to ◎?; the raw composite string is preserved.
- **TN3B-35 SpringerLink:** the 2022 note explicitly distinguishes its evaluation as ○ in TRIZ catalogs and ◎ in Around-TRIZ catalogs.
- **TN3B-75 Emerald Insight:** the TN3B record carries a source cross-reference to TN2A-35 and a historical grade-change notation.

## 3. Relationship semantics

The four links are stored as cross_reference_in_historical_source relationships. They show that the original WTSP surveyors connected the records across source cases. They are not automatic instructions to merge records, delete duplicates or assert a canonical identity. Any current-site identity decision must be made separately with evidence.

## 4. Capture scope and limitations

- Four of the TN3B records are captured; this is a targeted cross-reference subset, not a complete TN3B import.
- Narrative text is transcribed from the rendered HTML pages and marked transcribed_unverified.
- The source pages' historical search counts and evaluations are not current measurements or current judgments.
