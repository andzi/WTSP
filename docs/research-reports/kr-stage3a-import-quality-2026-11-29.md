# South Korea TRIZ Sites — Stage 3a source capture and quality report

**Capture timestamp:** 2026-11-29T02:52:53+02:00  
**Source contributor:** Min-Gyu Lee (South Korea)  
**Source page posted:** 15 May 2024  
**Index version:** v1.2, dated 14 May 2024  
**Site-description section:** dated 16 April 2024  
**Source URL:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-kr-Korea-240429.html  
**Status:** 26 Index rows and 26 matching site-description records captured; raw one-line descriptions summarized rather than reproduced verbatim.

## 1. Source scope and history

The page combines three components: preparation history, an Index Table (v1.2) and site descriptions. The index and descriptions are not two separate HTML pages; both are components of one combined source artifact.

The history table records:
- 19 Sep 2018: Nakagawa's initial list of 72 Korean sites.
- 3 Oct 2022: Min-Gyu Lee's v0.5 work, described as 9+9 selected sites plus 5 additions (23 total).
- 19 Feb 2023: v0.7, described as 28 sites; the same history table also lists 8 TN additions, 6 TN+MG Lee additions and 24 independently added sites, an arithmetic statement that does not reconcile with 28.
- 20 Feb 2023: first review by Nakagawa.
- 28 Mar 2024: updated list sent to site owners/key persons for review.
- 16 Apr 2024: owners' review and completion of v1.0.
- 2 May 2024: Nakagawa's temporary HTML version and evaluation changes.
- 13 May 2024: Min-Gyu Lee's v1.2 URL checks and addition of English/Chinese pages.
- 14 May 2024: editor note says one evaluation changed □←○ and seven changed ○□←□.

The page's top-level heading gives 16 April and 14 May as contribution/update dates and says it was posted 15 May 2024. The Site Descriptions heading spells the contributor's name “Min-Gu Lee,” while the page header and Index heading use “Min-Gyu Lee”; both spellings are preserved in component attribution.

## 2. Dataset capture

- `data/historical-records/kr/index-kr.jsonl`: 26 index rows.
- `data/historical-records/kr/sites-kr.jsonl`: 26 corresponding site-description rows.
- Source codes are KR-01 through KR-13 and KR-15 through KR-27. **KR-14 is absent in the source**; no record or code was invented.
- Index and Sites code sequences match 26/26.
- The page reports 26 sites: 4 ◎ (or ◎L), 11 ○ (or ○□), 8 □ and 3 △. This distribution uses the current leading evaluation symbol; composite historical strings remain unchanged in records.

## 3. Fidelity and copyright handling

The Index metadata is transcribed, preserving names, grades, locations, languages, role codes and URL strings. Apparent URL typos are retained, including the malformed English-language URLs for KR-10 and KR-12 and the `http;//` value for KR-21. These are source observations, not corrections.

The Site Descriptions section contains short one-line introductions, key-person names, Korean site names and additional notes. To avoid reproducing the full source prose, the capture stores concise editorial summaries in `raw_record`, labels them as non-verbatim, and leaves `raw_description: null`. These summaries do not replace the original text.

The Index and Sites sections contain material differences that are preserved independently. The Sites component lists only the Korean-language URL for KR-10, KR-11 and KR-12, while the Index also lists malformed or secondary English-language URL strings; KR-21's Index URL is rendered as `http;//www.uniinno.com`, while the Sites component shows `http://www.uniinno.com`. The IP Education Portal URL in the Sites section is a deeper path than the root URL in the Index. The Sites component also lists additional URLs for KSA (KR-23), eTRIZ (KR-24), QM&E Innovation (KR-16), Uni Innovation Lab (KR-21) and TRIZ Solver (KR-20). These component-specific values are retained separately. The evaluation note for KR-03 is dated 17 May 2024, after the page's 15 May posted date/footer.

## 4. Source anomalies and open questions

1. **Missing code KR-14:** the published index jumps from KR-13 to KR-15. Both components contain 26 entries; the source does not identify a KR-14 record.
2. **History arithmetic:** v0.7 is described as 28 sites, while the component additions 8 + 6 + 24 sum to 38. Preserve both statements.
3. **Evaluation-change chronology:** the May 14 editor note says one □←○ and seven ○□←□ changes; the history table's May 2 note lists one □←○ and four ○□←□, while May 13 says three more ○□←□. This appears arithmetically consistent (4+3=7), but remains a sequence of source notes, not an independently verified evaluation.
4. **KR-03 activity note:** a 17 May 2024 note says the site had been inactive since 2023. This is a historical editor statement, not our current verification.
5. **Current status:** none of the 26 sites has been rechecked for present-day operation in this capture.

## 5. Validation

- 26 Index JSONL records and 26 Sites JSONL records parse.
- 26 unique codes in each component; exact one-to-one code alignment.
- All 52 records use the same verified source artifact ID and source URL.
- All records are checked against the historical-source schema's required fields, allowed top-level properties and enumerated values.
- Index records are marked `transcribed_unverified`; Sites records are `partial` because source descriptions are summarized rather than copied verbatim.
- No current canonical site entities or new editorial grades were created.

## 6. Next steps

1. Compare the 26 records against any original Korea XLSX/DOCX source files if their links can be recovered.
2. Preserve the Stage 2b v0.7 manuscript as a separate version if its underlying file can be obtained.
3. Review all 26 current websites separately before creating canonical site records.
4. Follow the source page's cross-links to the unfinished-manuscript index and related Korean source materials, retaining the stage history.