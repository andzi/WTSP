# TN3A2 / TN3B / TN3C / TN3E original HTML source archive

**Capture batch:** `20261129T035559Z`  
**Capture timestamp (UTC):** 20261129T035559Z  
**Repository:** `andzi/WTSP`, branch `main`  
**Archive commit:** `1248f0c` — Archive remaining TN3 source pages  
**Workflow run:** https://github.com/andzi/WTSP/actions/runs/46222535673  
**Method:** byte-preserving HTTP response-body download from the primary `www.osaka-gu.ac.jp` host. No HTML parsing, normalization, rewriting or reserialization was applied to the archived response bodies.

## Captured source files

| Source page | HTTP | Bytes | SHA-256 | HTTP Last-Modified |
|---|---:|---:|---|---|
| TN3A2/Index-TN3A2.html | 200 | 148,793 | `11fc4edaed131e64bf26b67762c11d2413819141f293aed1db7d97e19cd80775` | Thu, 23 Mar 2023 05:13:27 GMT |
| TN3A2/Sites-TN3A2.html | 200 | 163,691 | `1e10d249cc857fcb94afe39f667ea53f0600b7afeb5531df62d3d97aa50e7f0e` | Wed, 03 Aug 2022 14:15:38 GMT |
| TN3B/Index-TN3B.html | 200 | 190,220 | `010cc10a3d309d10e92446f69fc001db3d15af583a4c325504f322bf8cbc5afb` | Thu, 23 Mar 2023 05:13:27 GMT |
| TN3B/Sites-TN3B.html | 200 | 205,325 | `9731c23f203a6c5f299daaf303144ae75ddbdb7b336192558b3fbaffe15c8c19` | Mon, 08 Aug 2022 09:51:01 GMT |
| TN3C/Index-TN3C.html | 200 | 213,321 | `7ff071c3c61f467f97c45e672bbf06db7c37d05191344d8c5d80c3a25934c38b` | Thu, 23 Mar 2023 05:13:27 GMT |
| TN3C/Sites-TN3C.html | 200 | 240,124 | `f7febc93015d13fc46e482d01f01ab9b4bb41aad08503284fa3fe12817a78fb9` | Mon, 08 Aug 2022 09:55:36 GMT |
| TN3E/Index-TN3E.html | 200 | 117,674 | `7217c783a28d8161cb879dc231c86e4d42d253802171d8b4e436493dc00184d4` | Thu, 23 Mar 2023 05:13:26 GMT |
| TN3E/Sites-TN3E.html | 200 | 175,446 | `2b63e25f896f83555b63b9b80785d649fbc1ab7206da2f648f8dd0bd092cdd31` | Tue, 31 May 2022 14:17:40 GMT |

All eight source requests returned HTTP 200. The capture manifest also records each requested URL, final URL, content type and ETag. The source pages retain their own historical version dates; capture date is not a replacement for source version date.

## Repository locations

- Raw files: `data/source-captures/tn3-remaining/20261129T035559Z/{TN3A2,TN3B,TN3C,TN3E}/`
- Manifest: `data/source-captures/tn3-remaining/20261129T035559Z/capture-manifest.json`
- Artifact register: `data/source-artifacts.jsonl` (seven existing records enriched with archive path/checksum; one TN3A2 Sites record added)
- Source register: `sources/source-register.md`
- Coverage matrix: `source-capture-coverage-matrix-2026-11-29.md`
- Activity log: `logs/2026-11-29.md`

## Interpretation and limits

1. These are original HTTP response bodies, not screenshots or re-created HTML. Their byte counts and SHA-256 digests are recorded to support later integrity checks.
2. The archive does not resolve source count discrepancies or missing/unrendered rows. No identities or descriptions have been inferred.
3. Structured historical records remain a separate layer. TN3B and TN3C still have targeted structured subsets; TN3A2 has only two targeted Index records; TN3E has 63 Index and 63 Sites structured records, with source-version differences retained and narrative transcription still partial.
4. TN3D's original Index/Sites pair was archived earlier under `data/source-captures/tn3d/20261129T030225Z/`.
5. The capture manifest initially contained an erroneous trailing literal escape; this was corrected in a separate commit and the JSON was parsed successfully afterward.

## Version trail

- `2f26b93`: enable manual trigger for source-page archive workflow.
- `1248f0c`: archive the eight original HTML response bodies.
- `eccac01`: correct capture-manifest JSON syntax.
- `0a463bc`: record this archive operation in the dated activity log.
- `b32f1bc`: register archive paths and checksums in the source-artifact register.
- `de1ffff`: update the source register.
- `94d0e8a`: update the coverage matrix.

This report documents source preservation only; it is not a catalogue completeness or quality audit.
