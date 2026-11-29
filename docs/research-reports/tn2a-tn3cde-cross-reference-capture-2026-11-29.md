# TN2A ↔ TN3C/TN3D/TN3E cross-reference capture

**Capture timestamp:** 2026-11-29T02:05:12+02:00  
**Scope:** Eight explicit cross-references from final TN2A source records into the TN3C, TN3D and TN3E Around-TRIZ survey cases.

## 1. Captured records

| TN2A source | Referenced record | Case | Website | Captured description status |
|---|---|---|---|---|
| TN2A-15 | TN3C-03 | TN3C | LinkedIn | Narrative transcribed from Sites-TN3C |
| TN2A-16 | TN3C-23 | TN3C | Research Gate | No narrative text captured; raw description null |
| TN2A-12 | TN3D-08 | TN3D | Wikipedia | Editor note preserved separately; raw description null |
| TN2A-13 | TN3D-10 | TN3D | YouTube | Narrative transcribed from Sites-TN3D |
| TN2A-19 | TN3D-11 | TN3D | Amazon | Partial excerpt only |
| TN2A-17 | TN3D-16 | TN3D | ScienceDirect | Partial excerpt only |
| TN2A-42 | TN3D-45 | TN3D | ToolsHero | Narrative transcribed from Sites-TN3D |
| TN2A-24 | TN3E-20 | TN3E | NCBI | Partial excerpt only |

Eight Index records and eight Sites records are stored separately. The relationship file contains eight forward references from TN2A plus one additional reverse-source assertion from TN3C-23 to TN2A-17, which preserves a source mismatch. This is a targeted subset, not a complete import of TN3C, TN3D or TN3E.

## 2. Source dates

| Case | Index page last updated | Sites page last updated |
|---|---|---|
| TN3C | 31 May 2022 | 27 April 2022 |
| TN3D | 31 May 2022 | 9 May 2022 |
| TN3E | 31 May 2022 | 18 May 2022 |

Original posting dates are preserved in the source artifact manifest: TN3C Index 29 July 2019 / Sites 4 August 2019; TN3D Index and Sites 22 September 2019; TN3E Index and Sites 19 September 2019.

## 3. Cross-reference discrepancy

A mismatch exists between the two sides of the Research Gate reference:
- TN2A-16 (Research Gate) says 'See TN3C-23'.
- TN3C-23 (Research Gate) says 'Including TN2A-17'.
- TN2A-17 is Science Direct, not Research Gate; TN2A-17 separately points to TN3D-16 (ScienceDirect).

Both directional source assertions are preserved as separate relationship records. This may be a source typo or a historical cross-reference convention, but no correction is assumed.

## 4. Capture limitations

The full TN3C/TN3D/TN3E pages timed out when opened directly during this session. The source URLs were independently surfaced by targeted searches and the record excerpts were transcribed from accessible search-result page content. Consequently:
- Three site descriptions are transcribed from accessible page text (TN3C-03, TN3D-10, TN3D-45).
- Three descriptions are partial excerpts (TN3D-11, TN3D-16, TN3E-20).
- TN3C-23 and TN3D-08 have null raw descriptions in this capture; the Wikipedia editor note is stored as a note, not a description.
- All eight source records retain exact source codes, grades, URLs, roles, cross-references and search-count strings as visible in the source extracts.
- No current site status is asserted.

## 5. Relationship semantics

The relationship file stores eight TN2A-originating links plus one reverse-source assertion from TN3C-23 to TN2A-17, all typed as cross_reference_in_historical_source. They preserve the original surveyor's connections between TRIZ and Around-TRIZ cases. They do not prove duplicate identity and do not authorize merging or deletion of historical observations.

## 6. Next steps

1. Reopen the TN3C/TN3D/TN3E pages when available and complete full-page transcription for the partial records.
2. Compare the source values in the Index and Sites artifacts and record any differences.
3. Follow remaining TN2A references into other survey cases only when explicit source evidence is available.

## 5. Follow-up: original host accessible and eight description summaries completed

The earlier attempts to open the ogjc.osaka-gu.ac.jp mirror timed out. Repeating the source opens on the original www.osaka-gu.ac.jp host succeeded for all three Sites pages:
- TN3C Sites page, last updated 27 April 2022.
- TN3D Sites page, last updated 8 May 2022.
- TN3E Sites page, last updated 18 May 2022.

The eight targeted anchors were located and reviewed:
TN3C-03, TN3C-23, TN3D-08, TN3D-10, TN3D-11, TN3D-16, TN3D-45 and TN3E-20.

An editorial, non-verbatim summary was created for each record in `data/research-notes/tn3cde-site-description-summaries.jsonl`. Each summary preserves the source page, page version, source writer/date and applicable editor notes. These summaries are not presented as the original WTSP prose and do not overwrite existing historical raw_description fields.

The full Sites pages also confirm that the records contain different levels of detail: TN3C-03/23, TN3D-08/10/11/16/45 and TN3E-20 all have source descriptions or editorial notes. The targeted subset now has summaries for all eight records; the rest of the TN3C/D/E cases remain outside this task.

