> **Superseded on 2026-11-29:** A complete re-open of the primary Index exposed 63 rows across four tables (6/21/30/6), not 60. See [TN3E Index complete rendered-table audit](tn3e-index-complete-rendered-table-audit-2026-11-29.md). The analysis below records the earlier incomplete rendering observation and must not be used as the current row count.

# TN3E Index rendered-row visibility audit

**Audit timestamp:** 2026-11-29T04:09:00+02:00  
**Research session:** TN3E-INDEX-AUDIT-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Primary source:** [Index-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Index-TN3E.html)  
**Source author/editor:** Toru Nakagawa  
**Source page latest update:** 31 May 2022  
**Status:** Source re-opened; full import blocked by material disagreement between stated counts and rows exposed in the accessible rendering. No new historical records created in this audit.

## 1. Source statements retained separately

The page contains several distinct count statements:

- Initial Yahoo Japan search: 186 sites.
- Editor's note: top 96 used; grade allocation 5 ◎, 18 ○, 37 □, 15 △ and 17 －. These categories sum to 92, not 96.
- Survey-method narrative: 95 sites visited/evaluated; 91 remaining sites neglected.
- Interim grade table: 5 ◎, 13 ○, 5 ◎○, 29 □, 8 □△, 14 △, 1 △－ and 17 －. These values sum to 92.
- Survey-results heading (revised May 2022): says 95 sites evaluated as ◎○□, which conflicts with the 60 implied by the interim ◎/○/□/composite groups (5 + 13 + 5 + 29 + 8).

These are preserved as separate source claims. None is silently selected as the correct total.

## 2. Rows exposed in the accessible HTML rendering

The browser-readable page exposes:
- ◎ section: 6 rows (TN3E-01, -02, -04, -05, -09, -03), despite the section heading saying 5.
- ○ section: 19 rows (TN3E-06, -07, -08, -10, -11, -12, -14, -15, -16, -17, -18, -19, -20, -21, -23, -24, -22, -25, -26), despite the heading saying 18.
- Worthy-in-World section: 29 rows visible, including composite □△ rows, despite the heading saying 37.
- Deleted-from-World-Catalogs section: 6 rows visible (TN3E-35, -39, -44, -45, -48, -54), despite the interim grade statement saying 17.
- The separate △ section (14 △ + 1 △－ in the interim statement) is not exposed as a row list in the accessible rendering between the Worthy-in-World and Deleted sections.

Thus the current browser-readable extraction exposes 60 rows in total (54 in the ◎/○/□ World Catalog sections and 6 in the deleted section). This is a count of rows visible to the current extraction, not a claim that the original HTML file itself contains only 60 records.

## 3. Implications for repository capture

The existing `data/historical-records/tn3e/cross-referenced-index-records.jsonl` remains a 13-record targeted subset. It must not be relabeled as a full TN3E import.

The current extraction is insufficient to safely create a complete Index dataset:
- the △ list is not exposed;
- 8 rows are not exposed relative to the □ section heading;
- 11 rows are not exposed relative to the deleted-section count;
- the visible ◎ and ○ row counts each exceed their respective headings by one;
- the source's 95/96/92 totals cannot be reconciled from the accessible row rendering.

No identities, codes, grades or missing rows are inferred. Existing targeted records remain unchanged.

## 4. Next acquisition steps

1. Recover the exact companion DOCX linked from the TN3E source page, if a verifiable direct link or another authoritative copy can be located.
2. Inspect the TN3E Sites page and any separately linked result documents for a complementary row list, without treating them as substitutes unless their scope/version is verified.
3. Revisit the primary HTML source with a method that exposes the complete table, including the △ and deleted rows.
4. Only then create a full historical Index dataset, preserving all section labels, exact composite evaluation strings, original source order, URLs, roles, notes and blank fields.
5. Compare the full dataset against the existing 13 targeted records by exact TN3E code; retain source observations and do not merge identities.

## 5. Source access note

The registered ogjc mirror timed out in the earlier access attempt. The primary `www.osaka-gu.ac.jp` URL opened successfully on 29 November 2026. Clicking the page's internal section navigation did not expose a separate △ table or an alternate full-list page in the browser-readable result. The visible page advertises a `.docx` companion, but its exact download URL was not exposed in the browser link list during this audit; no URL has been guessed.

This is an acquisition/visibility checkpoint, not a completed TN3E import or a current evaluation of any listed website.
