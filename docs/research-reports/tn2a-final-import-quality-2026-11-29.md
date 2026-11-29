# TN2A final source pair — import quality report

**Capture timestamp:** 2026-11-29T01:59:54+02:00  
**Index source:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN2A-English/Index-TN2A.html  
**Sites source:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN2A-English/Sites-TN2A.html  
**Surveyor/editor:** Toru Nakagawa  
**Original survey:** 16 March 2019; index catalog setting 26 July 2019; site descriptions posted 4 August 2019  
**Page footers:** Index-TN2A 22 March 2023; Sites-TN2A 26 May 2022

## 1. Discovery and source relationship

The final TN2A source pair was located through a real site-code link from the published A1 World TRIZ Sites Top Index. Clicking TN2A-04 opened the final Sites-TN2A page; the Sites page's explicit Index page link led to Index-TN2A.html. This verifies the actual source URLs rather than guessing directory paths.

The pair is distinct from the earlier preliminary 2A survey page. The preliminary survey remains separately preserved as its own artifact and is not overwritten by this later catalog version.

## 2. Index capture

| Measure | Result |
|---|---:|
| Visible index records captured | 49 |
| Visible site-description anchors captured | 49 |
| Matching site codes | 49 |
| Narrative descriptions captured from Sites page | 6 |
| Site records without individual narrative text | 43 |
| Original code with incomplete printed form | 1 (`TN2A-`, KS Toolkit) |

The Index-TN2A page declares:
- 6 ◎ sites;
- 15 ○ sites;
- 24 □ sites;
- 3 neglected sites (2 △ and 1 －);
- 2 later-inserted sites (TN2A-47 and TN2A-48, both ◎).

This implies 50 records across the sections. Only 49 rows are visible in the accessible index and description pages: 6 + 15 + 23 + 3 + 2. One □ row implied by the declared count of 24 is not visible. The missing row is unresolved; it has not been fabricated. A cross-source arithmetic comparison suggests this may be the same underlying □ record not visible in the preliminary HTML: the preliminary source declares 29 □ but shows 28; five visible preliminary □ sites are later reclassified out of the □ section (IET and 12Manage into ○; Free Flow Partners, QFDI and KS Toolkit into the neglected section). The 28 visible preliminary □ rows minus those five reclassifications equal the 23 visible final □ rows. The declared 29 minus five equals the final section header's 24. This is consistent with one underlying missing record carried through the count, but its identity cannot be established without the original DOCX.

## 3. Historical evaluation notation

The index contains composite notation such as:
- `◎? ←◎`
- `◎L`
- `○L←○`
- `◎○L← ○`
- `○←□`
- `○L← ☐`
- `○L←□`

These strings encode historical grade changes, cross-catalog status or editorial notes. They are retained as raw source values and must not be collapsed to one symbol during historical import. The original WTSP grade symbols remain distinct from current editorial evaluations.

## 4. Site-description capture

Sites-TN2A contains 49 anchors corresponding to the 49 visible index rows. The editor's note (3 August 2019) explicitly says descriptions were not documented well because the priority at that time was to survey more sites rather than describe each site closely.

Six records contain narrative text in this capture:
- TN2A-04 — The TRIZ Journal
- TN2A-06 — ICG Training & Consulting
- TN2A-33 — IET
- TN2A-38 — 12Manage
- TN2A-47 — Systematic Innovation Inc.
- TN2A-48 — AULIVE

Other records preserve their source metadata, notes and cross-references; where no individual prose was present, `raw_description` remains null. Examples include TN2A-05 referring to JP-01 and several entries referring to TN3 survey records.

## 5. Provenance and fidelity

- Index rows and Sites anchors are stored in separate JSONL files.
- Original site codes, including the incomplete `TN2A-`, are preserved.
- Raw URL strings, blank fields, historical grade notation, section order and cross-references are retained.
- Narrative text is transcribed from the rendered HTML and marked `transcribed_unverified`; no original binary spreadsheet/document comparison was possible.
- Current website status is not inferred from 2019–2023 records.

## 6. Preliminary-to-final comparison

A separate [preliminary-to-final comparison report](tn2a-preliminary-final-comparison-2026-11-29.md) matches 47 final records to visible preliminary rows by hostname, identifies 15 preliminary-only △ records, and confirms two later-inserted final records (TN2A-47 and TN2A-48). This is a research comparison only; historical records remain separate.

## 7. Next steps

1. Investigate the one missing □ row implied by the source's declared count of 24.
2. Compare the 49 visible preliminary 2A rows against the final TN2A index using source-preserving identity matching; document grade/name/URL changes without destructive deduplication.
3. Inspect the remaining 43 Sites-TN2A entries and confirm which have no individual narrative text versus content omitted by HTML extraction.
4. Continue with TN2F or TN3B after the TN2A source pair is validated.


## 8. Count-gap re-investigation checkpoint — 2026-11-29

The original rendered Index-TN2A page was reopened and checked against the captured dataset. The page visibly contains 49 coded/uncoded rows: 6 ◎, 15 ○, 23 □, 3 neglected rows (2 △ and one － with the incomplete code TN2A-), and two later-inserted ◎ records. Its section heading declares 24 □, so one □ entry remains unaccounted for in the rendered table. No missing code or site identity can be inferred from the sequence.

The arithmetic link to the preliminary survey remains plausible but unproven: 28 visible preliminary □ entries minus five visible later reclassifications equals 23 final visible □ entries; the declared totals 29 minus five equals the final heading's 24. This does not identify the missing record or establish that the same site is missing in both artifacts.

The preliminary DOCX companion link is verified, but retrieval attempts through the original HTTPS URL and the available alternate host/browser retrieval did not produce the binary. No checksum or DOCX-derived row has been created. The missing final □ record therefore remains unresolved pending access to the original source document or another authoritative source copy.
