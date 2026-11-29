# TN3E Index complete rendered-table audit — correction to earlier visibility report

**Audit timestamp:** 2026-11-29T05:05:00+02:00  
**Session:** TN3E-INDEX-COMPLETE-AUDIT-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Primary source:** [Index-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Index-TN3E.html)  
**Source author/editor:** Toru Nakagawa  
**Page latest update:** 31 May 2022  
**Status:** Complete code-labelled table visibility verified in the current browser-readable rendering. This report supersedes the earlier 60-row visibility estimate.

## 1. Corrected visible row inventory

A full re-open of the primary Index now exposes all four rendered tables and the six deleted entries. The table counts are:

| Index table | Heading count printed in source | Rows visibly rendered |
|---|---:|---:|
| ◎ Most important | 5 | 6 |
| ○ Important | 18 | 21 |
| □ Worthy in World | 37 | 30 |
| Deleted from World Catalogs | no explicit count in heading | 6 |
| **Total visible** | — | **63** |

The six ◎ rows are TN3E-01, -02, -04, -05, -09 and -03.
The 21 ○ rows are TN3E-06, -07, -08, -10, -11, -12, -14, -15, -16, -17, -18, -19, -20, -21, -23, -24, -22, -25, -26, -47 and -55.
The 30 □ table rows are TN3E-27, -28, -29, -30, -31, -33, -34, -36, -37, -38, -40, -42, -43, -46, -50, -51, -52, -13, -32, -41, -49, -53, -56, -57, -58, -59, -60, -61, -62 and -63.
The six deleted rows are TN3E-35, -39, -44, -45, -48 and -54.

Validation of the four rendered groups:
- 63 total rows.
- 63 unique codes.
- Exact coverage of TN3E-01 through TN3E-63.
- No duplicate codes and no missing code in the 01–63 sequence.

The earlier 60-row estimate was based on an incomplete browser-readable extraction and is superseded. The separate △ list is not rendered as a 14-row table in this current view; the six deleted records are rendered separately.

## 2. Source count statements remain inconsistent

The page separately states:
- Yahoo Japan search produced 186 sites.
- The editor's note says the top 96 were used.
- The survey-method narrative says 95 sites were visited/evaluated and 91 were neglected.
- The revised survey-results heading says 95 sites evaluated as ◎○□ are shown.
- The interim grade table totals 92: 5 ◎ + 13 ○ + 5 ○□ + 29 □ + 8 □△ + 14 △ + 1 △－ + 17 －.
- The source's initial grade allocation (5, 18, 37, 15, 17) also totals 92, not 96.

The currently rendered 63 rows do not resolve these aggregate statements. The table itself shows 6/21/30/6, which differs from the headings 5/18/37 and does not display the 14 △ plus 1 △－ as a separate complete list. Do not infer the identities of unrendered candidates or treat 63 as a reconciliation of 95/96/92.

## 3. Relationship to the Sites companion page

The companion Sites page (latest update 18 May 2022) has 63 code-labelled entries TN3E-01–63. The Index page is dated 31 May 2022. Both pages therefore provide distinct historical observations.

The Sites structured dataset now contains 63 metadata records. The 13-record targeted Index subset comparison found 10 exact field matches and three differences:
- TN3E-33: Index URL has no trailing slash; Sites URL has trailing slash.
- TN3E-53: Index URL has no trailing slash; Sites URL has trailing slash.
- TN3E-54: role label capitalization differs for `(a1) dedicated/Dedicated for information sending`.

The targeted comparison does not substitute for a full Index dataset. The 63-row Index table should be captured as a separate historical dataset, preserving its own row order, values and omissions.

## 4. Corrected source-section interpretation

The Sites page's □ section is explicitly headed as 37 sites and covers the original code sequence TN3E-27 through TN3E-63. Later evaluation-change notes do not move a record out of its historical section in the Sites page. The structured Sites dataset now records that source section for all 37 codes, while preserving each raw evaluation string separately.

## 5. Next steps

1. Capture the full 63-row Index table as its own dataset, in Index page order and with Index-version values.
2. Compare all 63 Index rows with the 63 Sites records by code and field; preserve source differences.
3. Recover the linked DOCX or another authoritative working file to investigate the missing 14 △ and 1 △－ row list and the 95/96/92 arithmetic.
4. Keep this count problem open until each aggregate can be tied to source rows.

This is a historical-source capture audit, not a current evaluation of any listed website.


## Preliminary-source cross-check added 29 Nov 2026

The original preliminary survey HTML has now been reopened. It shows a country-worthy heading of 14 △ but only 13 visible △ rows, plus one △－ row (Azrights). It also states 17 － records without rendering their individual rows. These preliminary records are separately captured; they are not assigned TN3E codes or merged into the 63 final Index/Sites records. See [TN3E preliminary candidate-list audit](tn3e-preliminary-candidate-list-audit-2026-11-29.md).
