# UK Index-UK cross-catalog rows — resolution against captured WTSP datasets

**Resolution timestamp:** 2026-11-29T03:08:55+02:00  
**Input:** 50 external-code occurrences in `data/relationships/uk-index-cross-catalog-occurrences-2022.jsonl`.

## 1. Resolution outcome

| Measure | Result |
|---|---:|
| Source occurrences | 50 |
| Unique external codes | 49 |
| Occurrences matched to an existing captured record | 12 |
| Unique external codes matched | 11 |
| Unresolved occurrences | 38 |
| Unique unresolved external codes | 38 |

Resolved codes: TN2A-04, TN2A-47, TN2A-09, TN2A-33, TN2A-08, TN2A-17, TN2A-35, TN2A-46, TN2F-29, TN3D-16 and TN3B-75. TN2F-29 appears twice in the UK index (TRIZ and Around-TRIZ) but resolves to the same captured TN2F record.

## 2. Why some codes remain unresolved

- TN2A and TN2F are represented by complete final Index captures in this repository; the referenced codes listed above resolve exactly.
- TN3B, TN3C, TN3D and TN3E are represented only by targeted cross-reference subsets, not complete case imports. Codes absent from those subsets remain unresolved; absence from a targeted subset does not prove that the original WTSP case never contained the code.
- TN3A and TN3A2 have no historical-records dataset in the current repository tree, so TN3A-04 and TN3A2-14 remain unresolved pending source capture.

## 3. Resolution rules

1. Match only on exact `original_site_code` in a captured historical Index record.
2. Do not resolve on name/URL similarity alone in this pass.
3. Do not create a new canonical site record for an external code occurrence.
4. Preserve repeated occurrences (especially TN2F-29) and source component membership.
5. Record a null target for unresolved codes; never invent missing records.

Machine-readable results are in `data/relationships/uk-index-cross-catalog-resolution-2022.jsonl`, validated by `schemas/cross-catalog-resolution.schema.json`.