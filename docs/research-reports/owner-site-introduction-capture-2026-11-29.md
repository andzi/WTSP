# WTSP optional close site introductions — source capture and metadata report

**Capture timestamp:** 2026-11-29T02:49:43+02:00  
**Primary source:** Toru Nakagawa, *Source Documents of the World WTSP Catalogs*, section (5), optional close site introductions; latest update 2 April 2023.  
**Source page:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html  
**Status:** Seven listed introductions inspected; source metadata and editorial summaries captured. Raw page files and linked binary assets are not archived.

## 1. Source-register scope

The original source-document register lists **seven** optional close site introductions, not eight:

| Team/case | Site code | Author/contributor | Source date | Posted/updated |
|---|---|---|---|---|
| Japan | JP-01 | Toru Nakagawa | 12 Feb 2020 | 13 Feb 2020 |
| Russian-language region | RUL-01 | Larisa Komarcheva | 9 Mar 2020 | 19 Apr 2020 |
| Malaysia | MY-01 | Eng Hoo Tan | 5 Jun 2020 | 15 Jun 2020; updated 27 Apr 2023 |
| Japan | JP-10 | Kazuya Yamaguchi | 31 Aug 2020 | 29 Sep 2020 |
| USA / TN2F | TN2F-06 | Larry Ball | 21 Aug 2020 | 23 Dec 2020 |
| USA / TN2F | TN2F-07 | Simon Litvin | 23–24 Mar 2021 | 18 Apr 2021; copied/updated 22 Aug 2021 |
| Germany | DE-03 | Michael Orloff | 22 Dec 2022 | 29 Dec 2022; revised 30 Jan 2024 |

The source page's order is contribution chronology. The table above preserves that sequence.

## 2. Capture actions

- Followed each of the seven explicit close-introduction links from the original source-document register.
- Reviewed the rendered HTML pages and their visible author, date, posting, update and component metadata.
- Confirmed that the contributions differ in structure: some combine surveyor introduction, owner Standard Form and free-format close introduction; others are presentations, multilingual pages or annual-report supplements.
- Created `data/research-notes/owner-site-introduction-summaries.jsonl` with seven editorial summaries. Each record links to the source artifact and original site code.
- Added seven distinct owner-introduction artifacts to the source artifact manifest and source register. The artifacts remain separate from the historical Index/Sites records and from current canonical site entities.

## 3. Material source observations

- **JP-01:** Toru Nakagawa's overview organizes selected articles by historical period and theme, covering TRIZ, USIT, the Six-Box Scheme, education, Japan TRIZ Society activity and WTSP.
- **RUL-01:** Larisa Komarcheva's introduction describes the Foundation's reference-work purpose, multilingual content and distinction between personal/noncommercial access and republication rights.
- **MY-01:** Eng Hoo Tan's contribution was extended in 2023 with Malaysia TRIZ progress information and the MyTRIZ Annual Report 2022. The page keeps the Standard Form, free-format introduction and annual report as distinct components.
- **JP-10:** Kazuya Yamaguchi's contribution is Japanese-language and contains a third-party introduction, an owner Standard Form dated 20 Aug 2020 and a 16-page owner introduction dated 31 Aug 2020.
- **TN2F-06:** Larry Ball describes practical product-development algorithms and reorganized TRIZ tool collections, emphasizing deliberate practice and adaptive use.
- **TN2F-07:** Simon Litvin's presentation addresses global TRIZ promotion challenges, GEN TRIZ's network and innovation projects, and commercializing TRIZ-based services.
- **DE-03:** Michael Orloff's Modern TRIZ Academy introduction combines surveyor metadata, an owner Standard Form and a 26-page close introduction. The page records a lightly revised author version in January 2024.

These are editorial summaries, not verbatim source text. They do not replace or alter historical `raw_description` values.

## 4. Additional PDF verification — DE-03

The DE-03 HTML page links to a separate PDF at [SiteIntro-DE-03-ModernTRIZAcademy.pdf](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/epapers/e2022Papers/eOrloff-MTRIZSite/SiteIntro-DE-03-ModernTRIZAcademy.pdf). The PDF's extracted text identifies the essay as revised 25 Jan 2024 and exposes 28 pages. The source-document register describes the close introduction as 26 pages. Both observations are retained; page-count interpretation is not silently reconciled. The PDF binary was not downloaded or checksummed.

## 5. Fidelity and limitations

- All seven pages were reached by following explicit links from the original source-document register.
- Rendered page content and metadata were reviewed; raw HTML files were not downloaded or checksummed.
- Linked PDFs, slides, images and editable DOCX files were not systematically acquired.
- A page being accessible is not evidence that the underlying site is currently operational or that its historical evaluation remains valid.
- No current canonical-site verification or new editorial quality grade was assigned.

## 6. Next actions

1. Acquire and checksum linked PDFs/slide decks where direct links are available.
2. Compare each owner Standard Form with the corresponding historical Sites record, retaining all differences.
3. Review the full owner introductions for useful, source-attributed metadata without bulk-republishing copyrighted prose.
4. Continue capturing the 2023 source-document register and the separate 2024 unfinished-manuscript index as independent historical artifacts.
