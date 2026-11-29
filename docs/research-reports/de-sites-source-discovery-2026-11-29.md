# Germany Sites-DE source discovery and coverage clarification

**Review date:** 2026-11-29  
**Source page:** [Sites-DE.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Sites-DE.html)  
**Author:** Toru Nakagawa  
**Posted:** 16 Dec 2022  
**Latest update:** 30 Jan 2024

## 1. Source discovery

The separate `Sites-DE.html` page exists and is accessible. Its editor note explicitly states that it contains site descriptions for websites with codes DE-nn and DEx-mm. This corrects the earlier inventory wording that implied no Sites page had been located.

The source page is registered as `src-de-sites-html-2024` (source-register S63). An ogjc mirror is also registered as an accessible mirror.

## 2. Alignment with the captured Index

The existing `data/historical-records/de/index-de-2022.jsonl` contains 52 unique records:
- 36 local German records: DE-01 through DE-36.
- 16 out-of-Germany records: DEx-01 through DEx-16.

These are exactly the two code ranges named by the Sites-DE editor note. The separate `neglected-sites-2022.jsonl` contains 14 additional neglected-site records and is not part of the 52-code Sites-DE description range.

## 3. Current capture state

- Index: 52 records captured.
- Neglected list: 14 records captured.
- Sites-DE source page: verified and registered.
- Sites-DE structured historical records: not yet transcribed into JSONL.
- DE-03 owner close introduction: separately registered as HTML and PDF artifacts; the PDF binary was not downloaded or checksummed.

The Sites-DE page is a combined source containing TRIZ Sites, Around-TRIZ Sites and out-of-Germany site descriptions. It is not necessary to search for another separate Sites page.

## 4. Next capture method

Create `data/historical-records/de/sites-de-2024.jsonl` with 52 source-linked records, preserving each site's original code, form fields, writer/date, and whether a substantive description or only an editor note is present. Keep any editorial paraphrases in a separate `data/research-notes` file, following D-017. Do not copy long source prose; keep total paraphrased summaries under 200 words for this source page.

This report clarifies source availability and coverage; it does not claim that the 52 description records have already been imported.
