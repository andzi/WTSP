# TN3B–TN3E Index source re-access and count reconciliation checkpoint

**Review date:** 2026-11-29  
**Researcher/source author:** Toru Nakagawa  
**Purpose:** Reopen the four final Index pages, verify source access and record the page-level count statements before attempting full row extraction.

## 1. Source access

- TN3B Index: primary `www.osaka-gu.ac.jp` URL opens.
- TN3C Index: the registered `ogjc` host timed out; the corresponding `www.osaka-gu.ac.jp` URL opens.
- TN3D Index: the registered `ogjc` host timed out; the corresponding `www.osaka-gu.ac.jp` URL opens.
- TN3E Index: the registered `ogjc` host timed out; the corresponding `www.osaka-gu.ac.jp` URL opens.

The accessible pages are the original WTSP HTML pages, not current website evaluations. The source artifacts remain separate from any current catalog records.

## 2. Source count statements

| Case | Preliminary search statement | Later HTML table statement | Interim grade totals | Arithmetic observation |
|---|---:|---:|---:|---|
| TN3B | 194 search results | 172 rearranged sites | 171 | One-row discrepancy between the stated 172 and the sum of the interim grade groups |
| TN3C | 194 search results | 207 rearranged sites | 206 | One-row discrepancy between the stated 207 and the sum of the interim grade groups |
| TN3D | 223 search results | 140 sites in the ◎/○/□ World Catalog table | 217 across all interim grades | 140 World Catalog total reconciles with the ◎/○/□ groups; six fewer than the 223 preliminary results are accounted for in the interim grade groups |
| TN3E | 186 search results; 95 visited, 91 neglected | 95 sites stated in the visited/used scope | 92 | Three-row discrepancy between the 95 visited/used statement and the sum of the interim grade groups |

These are source-statement comparisons, not assertions that the same rows are missing. Do not invent site identities to close the gaps.

## 3. Current repository coverage

The repository still contains targeted subsets only:
- TN3B Index: 10 records.
- TN3C Index: 18 records.
- TN3D Index: 7 records.
- TN3E Index: 13 records.

The full source pages are now reachable via the primary host, but that does not mean full row-level extraction has been completed. The TN3B page's 172-row statement and its interim grade arithmetic already require explicit reconciliation. Similar source-count differences are recorded above.

## 4. Next extraction protocol

1. Capture the full visible HTML table row-by-row, including historical codes, evaluation strings, site names, URLs, locations, languages, roles, notes and source row order.
2. Keep World Catalog ◎/○/□ entries distinct from △ and deleted/neglected sections; preserve each original evaluation string and section.
3. Compare captured row totals against both the page's headline and interim grade totals. Do not silently force arithmetic agreement.
4. Preserve current targeted subsets as separate datasets or merge only by exact historical code after a verified row-level comparison.
5. Repeat for TN3B, TN3C, TN3D and TN3E. Keep Site Description pages as separate artifacts and datasets.

## 5. Original source pages

- TN3B: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3B-CreativeProblemSolve/Index-TN3B.html
- TN3C: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3C-InnovationProcess/Index-TN3C.html
- TN3D: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3D-Quality/Index-TN3D.html
- TN3E: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Index-TN3E.html
