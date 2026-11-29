# UK Index-UK cross-catalog rows — resolution against captured WTSP datasets

**Initial resolution pass:** 2026-11-29T03:08:55+02:00  
**Current update:** 2026-11-29T14:50:00+02:00  
**Input:** 50 external-code occurrences in `data/relationships/uk-index-cross-catalog-occurrences-2022.jsonl`.

## 1. Current resolution outcome

| Measure | Result |
|---|---:|
| Source occurrences | 50 |
| Unique external codes | 49 |
| Occurrences matched to an existing captured historical record | 50 |
| Unique external codes matched | 49 |
| Unresolved occurrences | 0 |
| Unique unresolved external codes | 0 |

All 49 unique external codes are resolved. TN2F-29 appears twice in the UK Index (TRIZ and Around-TRIZ components) and maps to the same historical TN2F record.

Resolved unique codes:

TN2A-04, TN2A-08, TN2A-09, TN2A-17, TN2A-33, TN2A-35, TN2A-46, TN2A-47, TN2F-29, TN3A-04, TN3A2-14, TN3B-30, TN3B-34, TN3B-45, TN3B-59, TN3B-75, TN3B-77, TN3B-78, TN3C-101, TN3C-108, TN3C-113, TN3C-117, TN3C-20, TN3C-21, TN3C-22, TN3C-45, TN3C-52, TN3C-63, TN3C-68, TN3C-73, TN3C-76, TN3C-80, TN3C-81, TN3C-85, TN3D-04, TN3D-16, TN3D-43, TN3E-06, TN3E-11, TN3E-15, TN3E-18, TN3E-27, TN3E-28, TN3E-33, TN3E-43, TN3E-45, TN3E-53, TN3E-54, TN3E-56

The machine-readable resolution file now points to the full visible Index datasets wherever the exact code is present. Four TN3C codes remain linked to the explicitly captured targeted cross-reference subset because they are not present in the primary visible TN3C Index dataset: TN3C-101, TN3C-108, TN3C-113 and TN3C-117. These are resolved historical records, but their provenance is correctly labelled as targeted-subset-only.

- Occurrences: [uk-index-cross-catalog-occurrences-2022.jsonl](../../data/relationships/uk-index-cross-catalog-occurrences-2022.jsonl)
- Resolutions: [uk-index-cross-catalog-resolution-2022.jsonl](../../data/relationships/uk-index-cross-catalog-resolution-2022.jsonl)

## 2. Target coverage by catalog case

| Target case | UK occurrences | Current target source | Coverage qualification |
|---|---:|---|---|
| TN2A | 8 | [Final Index-TN2A](../../data/historical-records/tn2a/index-tn2a.jsonl) | Final Index/Sites pair: 49/49 codes match |
| TN2F | 2 | [Final Index-TN2F](../../data/historical-records/tn2f/index-tn2f.jsonl) | Final Index/Sites pair: 44/44 codes match |
| TN3A | 1 | [Final Index-TN3A](../../data/historical-records/tn3a/index-tn3a.jsonl) | Final Index/Sites pair: 20/20 codes match |
| TN3A2 | 1 | [Visible Index-TN3A2](../../data/historical-records/tn3a2/index-tn3a2.jsonl) | 95 visible Index rows, 96 Sites anchors; 95/96 code match; source declares 194 search results |
| TN3B | 7 | [Visible Index-TN3B](../../data/historical-records/tn3b/index-tn3b.jsonl) | 97 visible Index rows, 99 Sites anchors; 97/99 code match |
| TN3C | 12 | [Visible Index-TN3C](../../data/historical-records/tn3c/index-tn3c.jsonl) | 99/99 visible Index/Sites codes match |
| TN3C targeted subset | 4 | [Cross-referenced TN3C records](../../data/historical-records/tn3c/cross-referenced-index-records.jsonl) | Exact codes captured in targeted subset; absent from primary visible Index JSONL |
| TN3D | 3 | [Visible Index-TN3D](../../data/historical-records/tn3d/index-tn3d.jsonl) | 139 visible Index rows, 140 Sites anchors; 139/140 code match |
| TN3E | 12 | [Structured Index-TN3E](../../data/historical-records/tn3e/index-tn3e.jsonl) | Structured 63/63 pair; primary visible Index page has 62 rows vs 63 Sites anchors; TN3E-20 is Sites-only in the primary rendering |

These target-coverage qualifications matter: an exact code match resolves the UK cross-reference, but it does not mean every source case has a complete or discrepancy-free catalog import.

## 3. Resolution rules

1. Match on exact `original_site_code` in a captured historical Index record or an explicitly documented targeted cross-reference record.
2. Do not resolve on name/URL similarity alone in the UK code-resolution pass.
3. Do not create a new canonical site record for an external code occurrence.
4. Preserve repeated occurrences (especially TN2F-29) and source-component membership.
5. Where a code is present only in a targeted subset, keep that provenance explicit rather than implying it was in the primary visible Index.
6. Preserve historical grade, URL, location and note differences; exact code resolution is not a canonical identity merge.

## 4. Important source-version differences

### TN3B

TN3B-45, TN3B-59, TN3B-78 and TN3B-77 appear in the source's “Deleted from World WTSP Catalogs” section with current historical evaluations such as `△←□` or `－←□`; the UK Index retains older `□` values. TN3B-30 is `○□` in TN3B versus `□` in the UK Index. TN3B-34 also has a different historical evaluation string. TN3B-77 has a location conflict: UK Index says UK, TN3B Index says USA. Exact code matches resolve the references, but these differences remain visible and are not normalized.

### TN3C

The 12 UK occurrences matched in the primary visible TN3C Index are exact code matches. Four additional codes (TN3C-101, -108, -113 and -117) resolve through the targeted cross-reference dataset, not the primary visible Index. TN3C-22, TN3C-21, TN3C-63 and TN3C-101 carry evaluation-history strings that differ from the UK Index; preserve each source version independently.

### TN3D and TN3E

TN3D-04 (Project Smart), TN3D-16 and TN3D-43 (MindTools) resolve to the visible TN3D Index. TN3D-43 explicitly includes TN3A2-22 and TN3B-34; the older UK Index also references TN3A-04 and TN3B-34.

The 12 TN3E codes resolve to the structured 63-row TN3E Index dataset. The primary visible Index page contains 62 coded rows while the Sites page contains 63 anchors; TN3E-20 remains Sites-only in that primary rendering. The source-version discrepancy is preserved rather than silently filled.

## 5. MindTools cross-catalog relationship

The four historical codes TN3A-04, TN3A2-22, TN3B-34 and TN3D-43 now all have exact Index records. Their source rows use the MindTools name and mindtools.com domain and explicitly cross-reference one another.

The preliminary TN3A no-code MindTools observation is separately linked to final TN3A-04 by exact name and hyperlink target. The UK TN3A-04 occurrence is now resolved to the final Index row.

Machine-readable relationship evidence:
- [Verified four-code MindTools cluster](../../data/relationships/mindtools-four-code-cluster-verified.json)
- [Confirmed preliminary MindTools → TN3A-04 link](../../data/relationships/tn3a-preliminary-mindtools-to-tn3a-04-confirmed.jsonl)

This is strong same-site evidence, but no canonical site ID or identity merge has been assigned. All historical codes and source records remain separate.

## 6. TN3A preliminary source boundary

The preliminary TN3A HTML page (14 May 2019) lists MindTools with evaluation `○` and the same mindtools.com URL, but no TN3A code. Its linked DOCX was downloaded and preserved byte-for-byte, then structurally extracted (577 paragraphs, 68 visible candidate headings, no tables, one embedded image). The final TN3A Index/Sites pair is a separate later source version with 20 coded records.

The preliminary source states 117 search results, 68 evaluated entries (1 ◎, 4 ○, 15 □, 3 △, 45 －) and 40 quick-evaluated － entries not shown. 68+40=108, leaving a nine-site discrepancy. That count discrepancy remains unresolved; it does not affect the exact TN3A-04 code match.

## 7. Interpretation

- All 50 UK external-code occurrences now resolve to 49 unique captured historical records.
- Four TN3C records are targeted-subset-only; all other target codes in this set resolve to their full visible Index datasets.
- Historical code resolution does not authorize canonical identity merging.
- Source-level row-count, evaluation-history, location and Index/Sites differences remain documented in their case reports.
