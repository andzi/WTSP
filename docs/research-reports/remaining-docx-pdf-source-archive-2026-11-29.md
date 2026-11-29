# Remaining DOCX/PDF source archive — 29 November 2026

**Capture batch:** `20261129T040029Z`  
**Repository:** `andzi/WTSP`, branch `main`  
**Method:** byte-preserving HTTP response-body download; no conversion, extraction or reserialization  
**Files archived:** 5  
**Failures:** 0

## Captured original documents

| Artifact ID | Bytes | SHA-256 | Content type |
|---|---:|---|---|
| src-tn2a-pre2a-docx-2019 | 41,107 | `a2e6024cee35e21592aa41259d94f9faa8165fc6fde8af2f52504d9a722a75da` | application/vnd.openxmlformats-officedocument.wordprocessingml.document |
| src-de-siteintro-de03-pdf-2024 | 3,742,686 | `c6dea5dd48cabd47c5e571999e12656ff4cb8934dbf2d1e25eac6bc94c549bc4` | application/pdf |
| src-kr-stage2b-linkedin-pdf-2023 | 494,831 | `a1a2e968962aa97abacde03c86c2fef058f0e8135ceb1dfa7f05d42460186673` | application/pdf |
| src-kr-stage2b-tfc2023-report6-pdf | 776,461 | `0dd734d7e65d6a8d33926769a82f6f2c16eb34eac4861b778483a940a202ca7f` | application/pdf |
| src-tn3a-preliminary-docx-2019 | 106,297 | `ac8aca6a7d8a2b2a6034bf4ae6d44e62cbd10695010f344b26754222b00211f1` | application/vnd.openxmlformats-officedocument.wordprocessingml.document |

All five source requests returned HTTP 200. The manifest records the requested/final URLs, ETags, Last-Modified headers, response content types, byte counts and SHA-256 checksums. All five archive paths are present in the Git tree and their tree byte sizes match the manifest.

## Important result

Two linked working documents previously marked as unavailable in earlier notes were successfully retrieved in this capture batch:
- TN2A preliminary survey DOCX (`src-tn2a-pre2a-docx-2019`).
- TN3A preliminary survey DOCX (`src-tn3a-preliminary-docx-2019`).

The archive also preserves the DE-03 PDF and two Korea WTSP project PDFs. These binaries remain separate from any extracted text or editorial summaries.

## Repository locations

- Raw files: `data/source-captures/unarchived-binary/20261129T040029Z/`
- Manifest: `data/source-captures/unarchived-binary/20261129T040029Z/capture-manifest.json`
- Artifact register: `data/source-artifacts.jsonl`
- Workflow: `.github/workflows/archive-remaining-binary-sources.yml`

This capture does not archive the separate LinkedIn announcement page. The two TN3D ogjc mirror aliases also remain unarchived because of TLS hostname mismatch; their equivalent primary www-host HTML pages are preserved under the TN3D capture batch.
