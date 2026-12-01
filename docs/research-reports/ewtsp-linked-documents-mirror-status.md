# eWTSP linked non-HTML document mirror — status

**Scope:** Recognized non-HTML document links found in the 83-page eWTSP HTML mirror; no third-party website crawling.

- HTML files scanned: 83
- Document-link occurrences: 1837
- Globally unique document URLs: 330
- Archived: 223
- Still unsuccessful: 107
- Pending first-pass downloads: 0
- Second-pass retry queue: 172; processed: 172; remaining: 0
- Last updated (UTC): 2026-12-01T18:53:38.032197+00:00

| Source country / group | Unique document URLs | Archived | Failed | Pending |
|---|---:|---:|---:|---:|
| Austria | 2 | 2 | 0 | 0 |
| Germany | 1 | 1 | 0 | 0 |
| Japan | 8 | 6 | 2 | 0 |
| South Korea | 1 | 1 | 0 | 0 |
| Malaysia | 2 | 1 | 1 | 0 |
| Russia Region | 5 | 5 | 0 | 0 |
| Austria (4th-round survey) | 20 | 16 | 4 | 0 |
| Belgium (4th-round survey) | 4 | 1 | 3 | 0 |
| Czech Republic (4th-round survey) | 2 | 1 | 1 | 0 |
| Denmark (4th-round survey) | 5 | 3 | 2 | 0 |
| Finland (4th-round survey) | 3 | 1 | 2 | 0 |
| France (4th-round survey) | 5 | 3 | 2 | 0 |
| Germany (4th-round survey) | 8 | 5 | 3 | 0 |
| Greece (4th-round survey) | 3 | 1 | 2 | 0 |
| Hungary (4th-round survey) | 5 | 3 | 2 | 0 |
| Ireland (4th-round survey) | 5 | 5 | 0 | 0 |
| Italy (4th-round survey) | 5 | 1 | 4 | 0 |
| Netherlands (4th-round survey) | 16 | 9 | 7 | 0 |
| Norway (4th-round survey) | 1 | 1 | 0 | 0 |
| Poland (4th-round survey) | 9 | 2 | 7 | 0 |
| Portugal (4th-round survey) | 11 | 3 | 8 | 0 |
| Romania (4th-round survey) | 2 | 1 | 1 | 0 |
| Spain (4th-round survey) | 19 | 7 | 12 | 0 |
| Sweden (4th-round survey) | 4 | 2 | 2 | 0 |
| Switzerland (4th-round survey) | 6 | 3 | 3 | 0 |
| United Kingdom (4th-round survey) | 8 | 3 | 5 | 0 |
| Iran (4th-round survey) | 3 | 1 | 2 | 0 |
| Israel (4th-round survey) | 4 | 1 | 3 | 0 |
| Turkey (4th-round survey) | 12 | 7 | 5 | 0 |
| Bangladesh (4th-round survey) | 2 | 0 | 2 | 0 |
| Hong Kong (4th-round survey) | 7 | 4 | 3 | 0 |
| India (4th-round survey) | 19 | 6 | 13 | 0 |
| Indonesia (4th-round survey) | 21 | 4 | 17 | 0 |
| Korea (4th-round survey) | 11 | 8 | 3 | 0 |
| Pakistan (4th-round survey) | 1 | 0 | 1 | 0 |
| Philippines (4th-round survey) | 2 | 0 | 2 | 0 |
| Singapore (4th-round survey) | 4 | 1 | 3 | 0 |
| Sri Lanka (4th-round survey) | 3 | 3 | 0 | 0 |
| Taiwan (4th-round survey) | 3 | 2 | 1 | 0 |
| Thailand (4th-round survey) | 4 | 2 | 2 | 0 |
| Vietnam (4th-round survey) | 2 | 2 | 0 | 0 |
| Australia (4th-round survey) | 4 | 1 | 3 | 0 |
| New Zealand (4th-round survey) | 1 | 0 | 1 | 0 |
| Canada (4th-round survey) | 6 | 4 | 2 | 0 |
| Argentina (4th-round survey) | 2 | 2 | 0 | 0 |
| Bolivia (4th-round survey) | 2 | 1 | 1 | 0 |
| Brazil (4th-round survey) | 12 | 8 | 4 | 0 |
| Colombia (4th-round survey) | 2 | 0 | 2 | 0 |
| Costa Rica (4th-round survey) | 4 | 1 | 3 | 0 |
| Mexico (4th-round survey) | 20 | 8 | 12 | 0 |
| Nicaragua (4th-round survey) | 2 | 0 | 2 | 0 |
| Uruguay (4th-round survey) | 2 | 1 | 1 | 0 |
| Egypt (4th-round survey) | 2 | 2 | 0 | 0 |
| Kenya (4th-round survey) | 2 | 0 | 2 | 0 |
| Morocco (4th-round survey) | 2 | 0 | 2 | 0 |
| South Africa (4th-round survey) | 1 | 1 | 0 | 0 |
| Arabic Language (4th-round survey) | 3 | 2 | 1 | 0 |
| Spanish Language (4th-round survey) | 5 | 4 | 1 | 0 |

## Capture records

- [Discovered URL inventory](../../data/ewtsp-linked-doc-mirror/discovered-documents.json)
- [First-pass checkpoint](../../data/ewtsp-linked-doc-mirror/checkpoint.json)
- [First-pass capture events](../../data/ewtsp-linked-doc-mirror/capture-events.jsonl)
- [Second-pass retry checkpoint](../../data/ewtsp-linked-doc-mirror/retry-checkpoint.json)
- [Second-pass retry events](../../data/ewtsp-linked-doc-mirror/retry-events.jsonl)
- [Archived files](../../eWTSP-files/)

Retry requests used a browser-style User-Agent and document-oriented Accept headers. TLS certificate verification remained enabled. HTTP errors, timeouts, DNS errors, and HTML landing pages are not treated as archived documents.
## Third-pass recovery (original URL variants and Internet Archive)

- Recovery queue: 171; processed: 171; remaining: 0
- Archived after recovery: 218; unresolved: 112
- Candidate captures are accepted only when the downloaded bytes match the source extension's document signature. TLS verification remains enabled. Original source URLs and all attempted candidates are retained in the checkpoint and event log.
- [Recovery checkpoint](../../data/ewtsp-linked-doc-mirror/recovery-checkpoint.json)
- [Recovery events](../../data/ewtsp-linked-doc-mirror/recovery-events.jsonl)

## Fourth-pass Wayback recovery (all document MIME types)

- Queue: 112; processed: 112; remaining: 0
- Total archived: 219; unresolved: 111
- CDX queries do not restrict MIME type. Queries cover the original URL plus HTTP/HTTPS and www/non-www variants, retain only captures with the same URL path, and sample up to 12 captures across the available timeline per variant. Downloads are accepted only after extension-specific signature checks; TLS verification remains enabled.
- [Fourth-pass checkpoint](../../data/ewtsp-linked-doc-mirror/wayback-v2-checkpoint.json)
- [Fourth-pass events](../../data/ewtsp-linked-doc-mirror/wayback-v2-events.jsonl)


## Verified alternative-source captures

- Candidate sources tested: 3
- Total archived: 222; unresolved: 108
- Recovered 3 exact documents from alternative official/repository hosts; all downloads returned HTTP 200 and passed PDF signature validation. Original WTSP URLs remain canonical provenance.
- [Candidate manifest](../../data/ewtsp-linked-doc-mirror/verified-alternative-sources.json)
- [Alternative-source events](../../data/ewtsp-linked-doc-mirror/alternative-source-events.jsonl)

## Fourth-pass Wayback connectivity qualification

- The broad, no-MIME-filter Wayback pass processed 112 source URLs, but its event log records 417 CDX connection-refused errors across 422 recorded attempts. Only one additional file was recovered. Therefore, the pass did **not** establish that the remaining URLs have no archived copies.
- [Fourth-pass event log](../../data/ewtsp-linked-doc-mirror/wayback-v2-events.jsonl)
- [GitHub Actions run and logs](https://github.com/andzi/WTSP/actions/runs/46693084621)

## Fifth-pass independent archive search

- Queue: 108; processed: 28; remaining: 80
- Total archived: 223; unresolved: 107
- Sources: Arquivo.pt CDX and Common Crawl URL indexes, without a PDF-only MIME filter. Exact source path/query matching and file-signature validation are required. Empty indexes and connection errors are separately logged.
- [Checkpoint](../../data/ewtsp-linked-doc-mirror/archive-v3-checkpoint.json)
- [Events](../../data/ewtsp-linked-doc-mirror/archive-v3-events.jsonl)
