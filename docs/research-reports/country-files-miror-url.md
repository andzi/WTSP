# Country files — original and mirrored URLs

**Scope:** the 15 country/region records in the country-manuscript / World Catalog mirror only. The fourth-round survey material is deliberately excluded: no `S4-*` records and no files from `eWTSP-Outputs-Survey-4th` are listed here.

**Mirror root:** [`eWTSP-html/`](https://github.com/andzi/WTSP/tree/main/eWTSP-html)  
**Machine-readable capture records:** [`data/ewtsp-html-mirror/`](https://github.com/andzi/WTSP/tree/main/data/ewtsp-html-mirror)  
**Earlier operational status report (includes the separate survey queue):** [ewtsp-country-html-mirror-status.md](ewtsp-country-html-mirror-status.md)

## Counting method and interpretation

- **Site links** = absolute HTTP(S) links from a mirrored HTML page to hosts outside Osaka Gakuin / OGU. **Distinct hosts** is counted within that individual file; it is not a deduplicated count across all files in a country.
- **Document links** = links whose target filename has a recognizable document/archive extension (PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, ODT/ODS/ODP, RTF, ZIP, RAR). These are references found in the HTML, not proof that the linked document itself has been mirrored.
- The link counts are reproducible page-level indicators, not a claim that every link is a unique organization/site. Index, Sites, and country manuscript pages can refer to the same site more than once.
- File sizes are the captured HTML byte counts from the mirror manifest. Source HTTP status was 200 for every captured file.
- The Japan queue contained one obsolete placeholder link returning 404; it is not counted as a captured file. See the Japan record below.

## Country / region files

| Country / region | File / role | Original source URL | Mirrored repository file | HTML bytes | External site links | Distinct external hosts | Document links |
|---|---|---|---|---:|---:|---:|---:|
| Austria (AT) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Austria-230723.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Austria-230723.html) | 25,348 | 9 | 4 | 2 |
| China P.R. (CN) | Index | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-cn/Index-CN.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-cn/Index-CN.html) | 33,138 | 12 | 12 | 2 |
| China P.R. (CN) | Sites list | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-cn/Sites-CN.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-cn/Sites-CN.html) | 43,034 | 1 | 1 | 1 |
| Czech Republic (CZ) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-CzechRepublic-230726.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-CzechRepublic-230726.html) | 29,476 | 15 | 7 | 2 |
| Germany (DE) | Index | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Index-DE.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Index-DE.html) | 107,696 | 67 | 65 | 0 |
| Germany (DE) | Sites list | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Sites-DE.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Sites-DE.html) | 115,622 | 56 | 55 | 3 |
| Germany (DE) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/eWTSP-Output-A-de-Germany-221213.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/eWTSP-Output-A-de-Germany-221213.html) | 177,633 | 117 | 66 | 1 |
| Finland (FI) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Finland-230729.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Finland-230729.html) | 27,696 | 9 | 6 | 1 |
| Greece (GR) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Greece-230731.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Greece-230731.html) | 22,519 | 7 | 5 | 1 |
| Hungary (HU) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Hungary-230801.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Hungary-230801.html) | 24,299 | 10 | 6 | 1 |
| Ireland (IE) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Ireland-230928.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-A-Europe/eWTSP-Outputs-A-Ireland-230928.html) | 29,189 | 10 | 6 | 1 |
| Japan (JP) | Index | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Index-JP.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Index-JP.html) | 53,181 | 23 | 23 | 2 |
| Japan (JP) | Sites list | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Sites-JP.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Sites-JP.html) | 85,014 | 63 | 62 | 1 |
| Japan (JP) | Site introduction — THPJ | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/SiteIntro-JP-01-THPJ.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/SiteIntro-JP-01-THPJ.html) | 137,315 | 0 | 0 | 4 |
| Japan (JP) | Site introduction — MOST / Kazuya Yamaguchi | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/SiteIntro-JP-10-MOST-KazuyaYamaguchi.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/SiteIntro-JP-10-MOST-KazuyaYamaguchi.html) | 59,429 | 6 | 3 | 3 |
| Japan (JP) | Country catalog page | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/eWTSP-World-D-jp-Japan.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/eWTSP-World-D-jp-Japan.html) | 151,178 | 218 | 194 | 3 |
| South Korea (KR) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-kr-Korea-240429.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-kr-Korea-240429.html) | 75,840 | 62 | 44 | 2 |
| MENA Arabic Region (MENA) | Regional manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-C-MidEast/eWTSP-Outputs-C-MENA-230829.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-C-MidEast/eWTSP-Outputs-C-MENA-230829.html) | 57,047 | 14 | 14 | 1 |
| Malaysia (MY) | Index | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/Index-MY.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/Index-MY.html) | 38,341 | 18 | 18 | 2 |
| Malaysia (MY) | Sites list | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/Sites-MY.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/Sites-MY.html) | 27,328 | 6 | 6 | 2 |
| Malaysia (MY) | Site introduction — MyTRIZ | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/SiteIntro-MY-01-MyTRIZ.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/SiteIntro-MY-01-MyTRIZ.html) | 32,908 | 2 | 2 | 7 |
| Russia Region (RUL) | Index | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru/Index-RUL.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru/Index-RUL.html) | 66,186 | 46 | 45 | 7 |
| Russia Region (RUL) | Sites list | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru/Sites-RUL.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru/Sites-RUL.html) | 71,299 | 0 | 0 | 6 |
| Russia Region (RUL) | Site introduction — Altshuller Foundation | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru/SiteIntro-RUL-01-AltshullerFoundation.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru/SiteIntro-RUL-01-AltshullerFoundation.html) | 14,845 | 1 | 1 | 0 |
| Taiwan (TW) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-tw-Taiwan-230716.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-tw-Taiwan-230716.html) | 145,921 | 59 | 38 | 1 |
| United Kingdom (UK) | Index | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk/Index-UK.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk/Index-UK.html) | 116,070 | 67 | 65 | 2 |
| United Kingdom (UK) | Sites list | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk/Sites-UK.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk/Sites-UK.html) | 60,619 | 28 | 28 | 1 |
| United Kingdom (UK) | Country manuscript | [Source](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk/eWTSP-Output-A-uk-UK-220301.html) | [Mirror](https://github.com/andzi/WTSP/blob/main/eWTSP-html/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk/eWTSP-Output-A-uk-UK-220301.html) | 96,325 | 56 | 29 | 1 |

## Summary

| Measure | Result |
|---|---:|
| Country / region records | 15 |
| Captured HTML files | 28 |
| Captured HTML bytes | 1,924,496 |
| External website-link references (sum across files; not deduplicated) | 982 |
| Distinct external host references (sum of per-file distinct counts; not deduplicated across files) | 805 |
| Document-file link references (not deduplicated) | 60 |
| Captured-file HTTP failures | 0 |
| Unresolved same-country HTML links | 0 |

## Exceptions and notes

- **Japan (JP):** five HTML pages were captured. The sixth queued URL, `World-A-TRIZSites-Catalogs.html`, was an obsolete empty placeholder and returned 404; it is not a missing captured page.
- **Russia Region (RUL):** the first attempted folder suffix was wrong and redirected to the OGU 404 page. The source folder was corrected to `eWTSP-WorldCatalog-B-ru/`; the three files listed above are the verified captures.
- **Survey separation:** the previous operational report combines country manuscripts with fourth-round survey captures. This document intentionally excludes every fourth-round survey row and the survey folder, so it is the clean country/catalog-file index requested.

## Provenance

Counts and paths were taken from the per-country JSON capture records in `data/ewtsp-html-mirror/{AT,CN,CZ,DE,FI,GR,HU,IE,JP,KR,MENA,MY,RUL,TW,UK}.json` and checked against the actual mirrored HTML files. Source links are the recorded original Osaka Gakuin URLs; mirror links point directly to the corresponding GitHub files.
