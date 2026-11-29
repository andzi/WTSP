# TN3E complete Index capture and Sites cross-version comparison

**Audit timestamp:** 2026-11-29T05:22:00+02:00  
**Session:** TN3E-INDEX-CAPTURE-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Index source:** [Index-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Index-TN3E.html), latest update 31 May 2022  
**Sites source:** [Sites-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Sites-TN3E.html), latest update 18 May 2022  
**Source author/editor:** Toru Nakagawa  
**Status:** All 63 Index table rows have structured records; comparison against all 63 Sites records completed. Narrative text is not part of the Index table and remains in the separate Sites component.

## 1. Index dataset

File: `data/historical-records/tn3e/index-tn3e.jsonl`

- 63 rows, 63 unique codes.
- Exact coverage TN3E-01 through TN3E-63, no gaps or duplicate codes.
- Preserves Index row order and section placement: ◎ 6, ○ 21, □ 30, deleted 6.
- Captures evaluation, site name, URL, location, language, roles, description field where present, note and site-search page count/placeholder.
- Index-specific values and formatting are retained rather than overwritten with Sites values.

The separate Index code inventory remains at `data/research-notes/tn3e-index-code-inventory.jsonl`.

## 2. Full Index–Sites comparison

All 63 Index records were compared with the 63 Sites records using exact code and these fields: evaluation, site name, URL, location, language, roles and site-search-page count.

- 63/63 codes matched.
- 48/63 records match exactly across the compared fields.
- 15/63 records have one or more field differences:

| Code | Index (31 May 2022) | Sites (18 May 2022) | Difference |
|---|---|---|---|
| TN3E-01 | `http://www.iphandbook.org/`; 618 | `https://www.iphandbook.org/`; no count | URL scheme and page count |
| TN3E-02 | `#####` | `235,000` | Page-count placeholder vs numeric value |
| TN3E-05 | `(g10) Multimedia preseners`; `#####` | `(g10) Multimedia presenters`; `1,370,000` | Source typo and page-count placeholder |
| TN3E-09 | `WIPO (World Intellectual Property Organization): WIPO IP Portal`; `54300` | Name contains a space before colon; `54,300` | Name spacing and number formatting |
| TN3E-03 | `Research Gate` | `ResearchGate` | Site-name spacing |
| TN3E-19 | `20600` | `20,600` | Number formatting |
| TN3E-20 | `6E+06` | `5,570,000` | Different displayed count/notation |
| TN3E-55 | `2850` | `2,850` | Number formatting |
| TN3E-33 | URL without trailing slash | URL with trailing slash | URL formatting |
| TN3E-37 | URL without trailing slash | URL with trailing slash | URL formatting |
| TN3E-53 | URL without trailing slash | URL with trailing slash | URL formatting |
| TN3E-57 | `jp, en` | `Japanese, en` | Language-code representation |
| TN3E-58 | `en` | `Japanese, en` | Language field differs |
| TN3E-61 | `https://www.uni-stuttgart.de/` | `https://www.uni-stuttgart.de/en` | URL path differs |
| TN3E-62 | `https://missionbarns.com`; 12 | `https://missionbarns.com/`; no count | URL formatting and page-count difference |

No values were reconciled by overwriting one page with the other. The source versions are distinct, and the 15 differences are retained as source observations. The earlier 13-record comparison found only three differences because it covered a selected subset; the full comparison reveals 15.

## 3. Relationship to the Sites dataset

The Index is the tabular index component; Sites is the companion description component. They are separate historical sources and versions, not duplicate exports. In particular:
- Index table values may differ from Sites metadata.
- Sites includes narrative descriptions, dated editorial notes and the Bill Fowlkes owner form for TN3E-23.
- Index section placement reflects the table as published on 31 May 2022.
- Sites' original □ section covers codes TN3E-27–63, even where later evaluation history records changes.
- TN3E-62 carries a transition from Robert Yaman's personal site to Mission Barns; retain both chronological identity states.

## 4. Count reconciliation remains open

The Index page says 186 search results, top 96 used, 95 visited/evaluated, and a revised heading of 95 ◎○□ sites. Its interim grade groups sum to 92. The rendered Index rows total 63 (6/21/30/6). The 14 △ and 1 △－ categories in the interim table are not shown as a complete separate 15-row table. This dataset does not identify the missing rows or reconcile 95/96/92.

## 5. Next steps

1. Independently verify all Index table transcriptions against the original HTML/DOCX; the dataset is transcribed but not yet independently verified.
2. Recover the linked DOCX or another authoritative working file to locate the 14 △ and 1 △－ entries and determine how the 95/96/92 figures were produced.
3. Complete verbatim Sites descriptions for the remaining summary-only records and verify the 54 transcribed descriptions.
4. Keep the two historical components separate in normalized records, and add current website verification only as a distinct modern layer.

This is a historical source reconstruction, not a current evaluation of any listed website.


## Preliminary survey source cross-check

The 19 Sep 2019 preliminary HTML is a separate earlier source. It visibly lists 13 △ rows and one △－ row, although the heading says 14 △; it states 17 － records without listing them individually. These candidates are stored separately and remain uncoded. The exact attached DOCX URL has not yet been recovered. This does not change the 63-row Index/Sites comparison or resolve the 95/96/92 aggregate discrepancy.
