# WTSP data layers

This directory contains pilot data illustrating the project's two-layer architecture.

## Structure

- `source-artifacts.jsonl` — source artifact manifest. Each line is one original source artifact.
- `historical-records/` — source-faithful historical observations, grouped by source team/case.
- `current/sites/` — normalized canonical website records, each with a stable project ID.

## Pilot: Japan (JP-01)

The pilot uses the historical Japan team index and site-description pages:
- `historical-records/jp/index-jp.jsonl` — the JP-01 row as shown in the historical index.
- `historical-records/jp/sites-jp.jsonl` — the corresponding JP-01 site-description/form section.
- `current/sites/site_000001.json` — a candidate canonical site linked to both historical observations.

The current record is intentionally not marked active or published. Its operational status is `unknown`, its canonical URL is null, and `last_verified_at` is null. The historical ◎ grade, old URLs, and old descriptions are not assertions about the website today.

## Capture quality

These pilot entries are transcriptions from the accessible historical HTML pages, not verified binary captures of the original XLSX/DOCX files. The index page identifies those companion files, but their binary retrieval and checksums have not yet been completed.

Do not use the pilot as a complete import or as an endorsement of current site status. It exists to test identity, provenance, source pairing, historical-value preservation and schema design.

## Data rules

1. One JSON object per line in JSONL files.
2. Do not edit historical values to match current observations.
3. Correct transcription errors through documented correction events.
4. Link current sites to every relevant historical record.
5. Keep source artifacts and capture fidelity explicit.
6. Do not publish a candidate current record until current verification and editorial review are complete.
