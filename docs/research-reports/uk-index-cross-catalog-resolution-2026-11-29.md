# UK Index-UK cross-catalog rows — resolution against captured WTSP datasets

**Initial resolution pass:** 2026-11-29T03:08:55+02:00  
**Last updated:** 2026-11-29T03:19:20+02:00  
**Input:** 50 external-code occurrences in `data/relationships/uk-index-cross-catalog-occurrences-2022.jsonl`.

## 1. Resolution outcome

| Measure | Result |
|---|---:|
| Source occurrences | 50 |
| Unique external codes | 49 |
| Occurrences matched to an existing captured record | 49 |
| Unique external codes matched | 48 |
| Unresolved occurrences | 1 |
| Unique unresolved external codes | 1 |

Resolved codes: TN2A-04, TN2A-47, TN2A-09, TN2A-33, TN2A-08, TN2A-17, TN2A-35, TN2A-46, TN2F-29, TN3D-16, TN3B-75, TN3A2-14, TN3B-34, TN3B-30, TN3B-59, TN3B-45, TN3B-78, TN3B-77, TN3E-06, TN3E-11, TN3E-15, TN3E-18, TN3E-27, TN3E-28, TN3E-33, TN3E-43, TN3E-53, TN3E-56, TN3E-45 and TN3E-54. TN2F-29 appears twice in the UK index (TRIZ and Around-TRIZ) but resolves to the same captured TN2F record.

## 2. Why some codes remain unresolved

- TN2A and TN2F are represented by complete final Index captures in this repository; the referenced codes listed above resolve exactly.
- TN3B, TN3C, TN3D and TN3E are represented only by targeted cross-reference subsets, not complete case imports. Codes absent from those subsets remain unresolved; absence from a targeted subset does not prove that the original WTSP case never contained the code.
- TN3A2-14 and TN3A2-22 have now been captured as targeted records; TN3A2-14 resolves exactly. The full TN3A2 index (194 sites) is still not imported. TN3A-04 was unresolved at the time of this earlier snapshot; the final TN3A Index/Sites pair has since been recovered and the code now resolves. A preliminary TN3A MindTools row without a code has now been captured and linked as a candidate by exact name and URL; it is not treated as an original code assignment.

## 3. Resolution rules

1. Match only on exact `original_site_code` in a captured historical Index record.
2. Do not resolve on name/URL similarity alone in this pass.
3. Do not create a new canonical site record for an external code occurrence.
4. Preserve repeated occurrences (especially TN2F-29) and source component membership.
5. Record a null target for unresolved codes; never invent missing records.

Machine-readable results are in `data/relationships/uk-index-cross-catalog-resolution-2022.jsonl`, validated by `schemas/cross-catalog-resolution.schema.json`.

**Update:** TN3A2-14 (Skills You Need) was captured from the TN3A2 index and now resolves to `src-tn3a2-index-html-2022:TN3A2-14`. The targeted capture is not a full TN3A2 import.

## 4. MindTools identity candidate (not merged)

A strong same-site candidate cluster links TN3A-04, TN3A2-22, TN3B-34 and TN3D-43. The source rows use the MindTools name and mindtools.com domain, and their notes explicitly cross-reference one another. TN3A2-22, TN3B-34 and TN3D-43 have targeted captured records. A preliminary TN3A MindTools row without a code is also captured and linked as a candidate to TN3A-04; the final coded TN3A-04 record has since been recovered. This is recorded as an editorial identity hypothesis only; no canonical site ID or merge is assigned. See [MindTools identity candidate report](mindtools-cross-catalog-identity-candidate-2026-11-29.md).


## 5. TN3B cross-reference records added

Six previously unresolved codes were found in the complete rendered TN3B Index and captured as targeted records: TN3B-34, TN3B-30, TN3B-59, TN3B-45, TN3B-78 and TN3B-77. The latter four appear in the TN3B page's “Deleted from World WTSP Catalogs” section, with current historical evaluations `△←□` or `－←□`; the UK Index retains the older `□` evaluation. TN3B-30 is `○□` in TN3B versus `□` in the UK Index. TN3B-34 also has a different historical evaluation string. TN3B-77 has a location conflict: UK Index says UK, TN3B Index says USA. Exact code matches resolve the references, but these differences remain visible and are not normalized.


## 6. TN3C cross-reference records added

Sixteen previously unresolved TN3C codes were found in Index-TN3C and captured: TN3C-22, -20, -21, -52, -63, -80, -81, -85, -68, -76, -101, -73, -45, -113, -117 and -108. TN3C-22, -21, -63 and -101 carry evaluation history strings that differ from the UK Index; these remain preserved independently. The TN3C index was opened through the `www.osaka-gu.ac.jp` host after the registered `ogjc` host timed out. The TN3C import remains partial.


## 7. TN3D cross-reference records added

Two remaining TN3D codes were captured from Index-TN3D: TN3D-04 (Project Smart) and TN3D-43 (MindTools). TN3D-43's current Index note includes TN3A2-22 and TN3B-34, whereas the older UK Index note includes TN3A-04 and TN3B-34. The code references are preserved by source version; TN3A-04 remains unresolved. The TN3D subset now contains seven targeted records, not a full case import.


## 8. TN3E cross-reference records added

Twelve remaining TN3E codes were captured from Index-TN3E: TN3E-06, -11, -15, -18, -27, -28, -33, -43, -53, -56, -45 and -54. TN3E-45 and TN3E-54 are in the source's “Deleted from World WTSP Catalogs” section with evaluation `△←□`, while the UK Index retains `□`. TN3E-53 carries `□△←□`; TN3E-56 is `□△`. Name expansions/abbreviations in the source are preserved. The TN3E subset now contains 13 targeted records; it is not a full case import.


## 9. TN3A preliminary MindTools source recovered

The preliminary TN3A HTML page (14 May 2019) lists MindTools in its Important section with evaluation `○` and the same `https://www.mindtools.com/` URL as the later UK Index's TN3A-04 row. The preliminary row has no TN3A-04 code, so it is captured as a no-code historical record and linked through a separate candidate relationship. At the time of the original report the exact-code resolution count was 49/50; after final TN3A pair recovery it is 50/50. The page links to a detailed DOCX, but the viewer does not support it and direct download failed; the binary is registered but not captured. The page's stated 117 sites versus 68 visible rows + 40 omitted records (108) is an unresolved count discrepancy. See [the MindTools candidate report](mindtools-cross-catalog-identity-candidate-2026-11-29.md).


## Correction — final TN3A pair recovered and UK TN3A-04 resolved (29 Nov 2026)

The final [Index-TN3A](../../data/historical-records/tn3a/index-tn3a.jsonl) and [Sites-TN3A](../../data/historical-records/tn3a/sites-tn3a.jsonl) datasets now contain 20 matching records. The UK external occurrence `rel-uk-index-around-07` with code TN3A-04 is resolved to `src-tn3a-index-html-2019:row:TN3A-04` in the final TN3A Index. The UK cross-catalog resolution dataset has been updated accordingly.

The earlier preliminary MindTools row remains a separate no-code historical observation; its link to TN3A-04 is recorded in `data/relationships/tn3a-preliminary-mindtools-to-tn3a-04-confirmed.jsonl`. This confirms the historical code linkage, not a canonical entity merge. The UK external-code occurrence set is now 50/50 resolved to 49 unique historical records.
