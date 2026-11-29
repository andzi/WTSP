# TN2A preliminary-to-final source comparison

**Comparison date:** 2026-11-29  
**Preliminary source:** Pre2-(2A)-English-World, March 2019  
**Final source pair:** Index-TN2A.html and Sites-TN2A.html (2019–2023 page history)

## 1. Identity matching

Matching was performed on normalized hostnames for research comparison only. The stored historical URL strings were not changed.

| Measure | Count |
|---|---:|
| Preliminary HTML rows visible | 62 |
| Final TN2A index rows visible | 49 |
| Domain-level matches | 47 |
| Preliminary rows not carried into the final visible index | 15 |
| Later-inserted final records absent from preliminary list | 2 |

The 47 matched sites plus 15 visible preliminary-only entries account for the 62 rows actually captured from the preliminary HTML. This is not a complete preliminary-to-final reconciliation: the preliminary page declares 81 top-ranked sites, so 19 additional preliminary rows (1 □ and 18 △ by the grade totals) are not visible in the HTML and cannot yet be matched. The two final additions are TN2A-47 Systematic Innovation Inc. and TN2A-48 AULIVE. The final index itself still has one □ row unaccounted for relative to its declared 24 □ entries.

## 2. Preliminary-only records

The following 15 **visible** preliminary entries do not appear in the final visible TN2A index. They were all △ (Country-worthy) in the preliminary list. They are not necessarily the complete preliminary-only set because 18 of the 33 declared △ rows are absent from the HTML capture:

- TRIZTI
- ASME (The American Society of Mechanical Engineers)
- USAID ASSIST Project
- SPIE Digital Library
- LUT University
- Kyoto University Research Information Repository (KURENAI)
- TRIZ40.com
- Solid Creativity
- NPD Solutions
- Udemy
- IS (Innovazione Sistematica)
- Mycoted
- PRIMA Performance
- Open Badge Academy
- TRIZmeta.com

Their absence from the final World TRIZ list is consistent with the final catalog focusing on ◎/○/□ entries, with a small separate neglected-sites section. Do not delete the preliminary records.

## 3. Explicit source-version crosswalk

The 47 preliminary-to-final matches are represented in `data/relationships/tn2a-preliminary-to-final-crosswalk.jsonl`. Each link preserves the preliminary row ID, final record ID/site code, both source grades, names and URL strings. Matching removes the URL scheme, leading www prefix and embedded whitespace for comparison only; the original strings remain unchanged in the source records. This is a source-version crosswalk, not a canonical identity merge.

## 4. Grade and notation changes visible in the final source

Examples of explicit or marked changes:
- IET: preliminary □; final notation says ○ from □.
- 12Manage: preliminary □; final note says evaluation changed to ◎ from □.
- Emerald Insight: preliminary □; final notation ○←□.
- ToolsHero: preliminary □; final notation ○L←□.
- NCBI: preliminary □; final notation ○L←☐.
- Free Flow Partners: preliminary □; final note says changed to △ after Firefox error/warning.
- QFDI: preliminary □; final note says changed to △ after Firefox error/warning.
- KS Toolkit: preliminary □; final note says changed to － because of poor Easy Counter evaluation.
- TRIZ Journal: preliminary ◎; final notation ◎?←◎, with a 2022 note about browser security warnings.
- Research Gate and Science Direct carry composite ◎/○/L notation in the final index.

The meanings of L and all composite marks are not inferred here. The exact strings and accompanying notes remain in the final historical index records.

## 5. Interpretation limits

- Hostname matching is an identity-reconciliation aid, not proof that two historical records are identical in every respect.
- URL changes, names and evaluations remain source-specific observations.
- The final source pair is a later editorial state, not a destructive correction of the preliminary survey.
- The 19-row preliminary discrepancy (81 top-ranked claimed vs 62 visible: 1 □ and 18 △ not exposed) may be related to the final Index's one-row □ discrepancy. The arithmetic is consistent with the same missing □ candidate persisting through the later catalog: 28 visible preliminary □ rows minus five visible reclassifications (IET, 12Manage, Free Flow Partners, QFDI and KS Toolkit) equal 23 visible final □ rows; declared counts 29 minus five equal the final section header's 24. This does not identify the missing site. The original page links to a DOCX containing the original 106 search outputs; its exact URL is verified but the binary is not yet acquired.
- No current website availability or quality is inferred.

## 6. Next steps

1. Acquire the linked preliminary DOCX and identify the 19 missing preliminary rows (1 □ and 18 △) without guessing. Investigate the final Index's missing □ row independently.
2. Review all explicit cross-references to TN3 survey records (for example TN3B-07, TN3D-08, TN3D-10, TN3B-04, TN3C-03, TN3C-23, TN3D-16, TN3B-35, TN3D-11, TN3E-20, TN3B-75 and TN3D-45).
3. Preserve cross-case references as relationships, not duplicate-site deletion instructions.
