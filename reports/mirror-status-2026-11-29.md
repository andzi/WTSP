# WTSP source mirror — status and source register

**Snapshot:** 2026-11-29 13:14:06 UTC  
**Repository:** [andzi/WTSP](https://github.com/andzi/WTSP)  
**Branch:** `main`  
**Snapshot commit:** [`8deda4e9a44c9e1759e2abc509ea03fcf3916828`](https://github.com/andzi/WTSP/commit/8deda4e9a44c9e1759e2abc509ea03fcf3916828)  
**Scope:** WTSP/eWTSP HTML pages recursively plus explicitly linked recognized assets. Third-party sites listed in the catalog are excluded from this mirror scope.

> This report is a snapshot of the latest committed mirror manifests, not a declaration of completeness. The crawler workflow was still reported as running when checked. Counts below are taken from the latest committed checkpoint/manifest and are subject to change as later batches are committed.

## 1. Current totals

| Measure | Verified count | Meaning |
|---|---:|---|
| Page captures | **322** | Entries classified by the crawler as pages |
| Asset captures | **540** | PDFs, office documents, images, media, stylesheets and other linked assets |
| **Total archived entries** | **862** | Pages + assets; includes reused prior captures |
| Cumulative failed attempts | **113** | Failed capture records across committed batches |
| Unresolved failures | **85** | Latest manifest's unresolved-failure count |
| Remaining queue | **534** | Items still queued; not equivalent to failures |
| Batch manifests | **39** | Individually linked below |
| Completion flag | **false** | Mirror is incomplete |

**Counting caveats**
- “Assets” is broader than documents; it includes images, video/audio and other linked resources.
- These are manifest record counts, not counts of unique original URLs. A source may be reused across batches.
- A capture record is not proof that the returned bytes are the intended document. Redirects and content types must be checked. For example, the latest batch includes a URL ending in `.pdf` that redirected to the site's homepage and was recorded as HTML.
- Some earlier records have `archived_reused` status. Their original capture path is recorded in the source inventory/manifest, and the archive may live in an earlier batch.
- Git LFS objects are represented in the repository by pointer files; pointer metadata checks do not independently verify retrieval of the full binary payload.

## 2. Batch-by-batch register

Each row links to (a) the exact JSON manifest containing every source URL, final URL, status, content type, byte count, SHA-256 and archive path, and (b) the batch's archived-resource directory. Use the manifest as the authoritative per-source register.

| # | Batch (UTC timestamp) | Pages | Assets | Failed records | Queue remaining after batch | Source manifest | Archived files |
|---:|---|---:|---:|---:|---:|---|---|
| 1 | 20261129T120646004921Z | 16 | 0 | 9 | 180 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120646004921Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120646004921Z/resources) |
| 2 | 20261129T120746536539Z | 25 | 0 | 0 | 262 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120746536539Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120746536539Z/resources) |
| 3 | 20261129T120748265111Z | 14 | 11 | 0 | 494 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120748265111Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120748265111Z/resources) |
| 4 | 20261129T120800975463Z | 19 | 6 | 0 | 520 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120800975463Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120800975463Z/resources) |
| 5 | 20261129T120820909694Z | 12 | 13 | 0 | 517 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120820909694Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120820909694Z/resources) |
| 6 | 20261129T120837021495Z | 17 | 8 | 0 | 601 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120837021495Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120837021495Z/resources) |
| 7 | 20261129T120856980201Z | 21 | 4 | 0 | 601 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120856980201Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120856980201Z/resources) |
| 8 | 20261129T120917831392Z | 16 | 8 | 1 | 587 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120917831392Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120917831392Z/resources) |
| 9 | 20261129T120935413324Z | 8 | 17 | 0 | 574 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120935413324Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120935413324Z/resources) |
| 10 | 20261129T120945466355Z | 2 | 23 | 0 | 549 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120945466355Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120945466355Z/resources) |
| 11 | 20261129T120949781052Z | 2 | 23 | 0 | 534 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120949781052Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120949781052Z/resources) |
| 12 | 20261129T120953500654Z | 0 | 25 | 0 | 509 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120953500654Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120953500654Z/resources) |
| 13 | 20261129T120955016641Z | 15 | 10 | 0 | 514 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T120955016641Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T120955016641Z/resources) |
| 14 | 20261129T121020742841Z | 6 | 18 | 1 | 503 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121020742841Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121020742841Z/resources) |
| 15 | 20261129T121110679412Z | 18 | 6 | 1 | 581 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121110679412Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121110679412Z/resources) |
| 16 | 20261129T121147213356Z | 25 | 0 | 0 | 726 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121147213356Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121147213356Z/resources) |
| 17 | 20261129T121209979339Z | 18 | 6 | 1 | 739 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121209979339Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121209979339Z/resources) |
| 18 | 20261129T121233131479Z | 16 | 6 | 3 | 750 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121233131479Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121233131479Z/resources) |
| 19 | 20261129T121256997309Z | 19 | 6 | 0 | 758 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121256997309Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121256997309Z/resources) |
| 20 | 20261129T121333567761Z | 7 | 18 | 0 | 742 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121333567761Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121333567761Z/resources) |
| 21 | 20261129T121341537523Z | 0 | 25 | 0 | 717 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121341537523Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121341537523Z/resources) |
| 22 | 20261129T121353688428Z | 0 | 25 | 0 | 692 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121353688428Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121353688428Z/resources) |
| 23 | 20261129T121832357628Z | 3 | 20 | 2 | 667 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121832357628Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121832357628Z/resources) |
| 24 | 20261129T121926039791Z | 6 | 19 | 0 | 656 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121926039791Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121926039791Z/resources) |
| 25 | 20261129T121952064530Z | 11 | 14 | 0 | 631 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T121952064530Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T121952064530Z/resources) |
| 26 | 20261129T122025676665Z | 10 | 14 | 1 | 607 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T122025676665Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T122025676665Z/resources) |
| 27 | 20261129T122102484938Z | 1 | 23 | 1 | 582 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T122102484938Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T122102484938Z/resources) |
| 28 | 20261129T122139800599Z | 0 | 25 | 0 | 557 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T122139800599Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T122139800599Z/resources) |
| 29 | 20261129T122203088317Z | 2 | 23 | 0 | 532 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T122203088317Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T122203088317Z/resources) |
| 30 | 20261129T122239027884Z | 2 | 17 | 6 | 533 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T122239027884Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T122239027884Z/resources) |
| 31 | 20261129T123250044074Z | 2 | 6 | 17 | 512 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T123250044074Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T123250044074Z/resources) |
| 32 | 20261129T124255706752Z | 3 | 10 | 12 | 496 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T124255706752Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T124255706752Z/resources) |
| 33 | 20261129T124351438577Z | 0 | 23 | 2 | 471 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T124351438577Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T124351438577Z/resources) |
| 34 | 20261129T124422710527Z | 1 | 22 | 2 | 447 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T124422710527Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T124422710527Z/resources) |
| 35 | 20261129T124450178772Z | 1 | 18 | 6 | 442 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T124450178772Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T124450178772Z/resources) |
| 36 | 20261129T124522751214Z | 2 | 12 | 11 | 555 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T124522751214Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T124522751214Z/resources) |
| 37 | 20261129T125223089554Z | 1 | 10 | 14 | 558 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T125223089554Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T125223089554Z/resources) |
| 38 | 20261129T125635344242Z | 0 | 14 | 11 | 533 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T125635344242Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T125635344242Z/resources) |
| 39 | 20261129T130649226559Z | 1 | 12 | 12 | 534 | [manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/batch-manifest.json) | [resources](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources) |
| **Total / latest** | **39 batches** | **322** | **540** | **113** | **534** | — | — |

The sum of batch entries is **862** (pages 322 + assets 540). The latest cumulative counters in the final manifest are pages 322, assets 540, failures 113; the small difference between per-batch row sums and cumulative counters, if any, reflects reused/legacy cumulative accounting and must not be silently reconciled by assumption.

## 3. Latest batch — direct source and archive links

Batch: [`20261129T130649226559Z`](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T130649226559Z) · [full manifest](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/batch-manifest.json)

| Type | Original source URL | Captured archive file | Bytes | SHA-256 (prefix) |
|---|---|---|---:|---|
| Page* | [Aluflex PDF URL](https://www.aluflex.com/Filer/PDF-Kataloger/PDF-katalog%20Item%20Nyheter%202019%2011.pdf) | [captured HTML](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.aluflex.com/90f41f933c0b-index.html) | 134,671 | `41bbae91d2ce` |
| Asset | [Iranian textbook PDF](http://chap.sch.ir/sites/default/files/lbooks/96-97/148/167-186-C210654.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/chap.sch.ir/e4c1fc92c641-167-186-C210654.pdf) | 2,001,631 | `70feb0a9f9ff` |
| Asset | [Shamaa journal PDF](http://search.shamaa.org/PDF/Articles/EGJfeau/JfeauVol32No4P2Y2016/jfeau_2016-v32-n4-p2_463-539.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/search.shamaa.org/0c69f7e6172a-jfeau_2016-v32-n4-p2_463-539.pdf) | 11,389,322 | `088300fa56d9` |
| Asset | [TRIZ summary PDF](https://www.uv.mx/apps/afbgcursos/Antologia%20PC%202017/Documentos/Morales,%20M.%20(2016)%20TRIZ%20%20Resumen.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.uv.mx/ba9cdfdbe1a8-Morales-M.-2016-TRIZ-Resumen.pdf) | 475,365 | `96486622edb7` |
| Asset | [LACCEI tutorial PDF](http://www.laccei.org/LACCEI2005-Cartagena/Presentations/Tutorial_LeonRovira.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.laccei.org/d2d40ee95262-Tutorial_LeonRovira.pdf) | 7,047,859 | `e0571517f0d7` |
| Asset | [UTFPR TRIZ course PDF](http://www.utfpr.edu.br/cursos/coordenacoes/stricto-sensu/ppgem-ct/documentos/disciplinas-horarios-ensalamento/ementario-de-disciplinas/pmn18-triz-e-inovacao-sistematica.pdf) | [captured file](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.utfpr.edu.br/d2217b1e992d-pmn18-triz-e-inovacao-sistematica.pdf) | 203,897 | `4d5b4049464c` |
| Asset | [SEGET paper PDF](https://www.aedb.br/seget/arquivos/artigos14/2720384.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.aedb.br/73274c5c5173-2720384.pdf) | 937,561 | `f80f1fd17095` |
| Asset | [ABEPRO paper PDF](http://www.abepro.org.br/biblioteca/enegep2011_tn_sto_143_903_17997.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/abepro.org.br/a2497e0b50ab-enegep2011_tn_sto_143_903_17997.pdf) | 650,554 | `8134022ad80d` |
| Asset | [UNESP repository PDF](https://repositorio.unesp.br/bitstream/handle/11449/139271/000865344.pdf?sequence=1&isAllowed=y) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/repositorio.unesp.br/b069da1e825b-content.pdf) | 969,738 | `2f5e303d0289` |
| Asset | [Semantic Scholar PDF](https://pdfs.semanticscholar.org/b826/758092ae24fd2edff3cfd56077280d8c8af5.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/pdfs.semanticscholar.org/772ecd166c9f-758092ae24fd2edff3cfd56077280d8c8af5.pdf) | 1,248,477 | `a3b460977ef6` |
| Asset | [UFS paper PDF](https://ri.ufs.br/bitstream/riufs/7682/2/MelhoriasQFDServicoPublicoTRIZ.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/ri.ufs.br/78bbc1f55f2d-MelhoriasQFDServicoPublicoTRIZ.pdf) | 563,026 | `1d9f5bd866a3` |
| Asset | [UFPR TRIZ article PDF](https://www.inf.ufpr.br/andrey/publicacoes/trizartigo.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.inf.ufpr.br/8ca024b650ee-trizartigo.pdf) | 193,102 | `dc973956ec03` |
| Asset | [SINGEP paper PDF](http://www.singep.org.br/4singep/resultado/684.pdf) | [PDF archive](https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/resources/www.singep.org.br/d18558c96ce9-684.pdf) | 1,219,340 | `a0716b905b9f` |

* **Not a valid PDF capture:** the Aluflex URL requested as a PDF redirected to `https://www.aluflex.com/` and returned HTML. The crawler manifest currently classifies it under `pages`; it should be treated as a redirect/content mismatch, not as a successfully mirrored PDF.

## 4. Latest unresolved failures

The latest batch recorded **12 failed captures** (three attempts each). The full error details are in the [latest manifest]( https://github.com/andzi/WTSP/blob/main/data/source-captures/full-mirror-batches/20261129T130649226559Z/batch-manifest.json ).

| Failed source | Result |
|---|---|
| [bosd.ir TRIZ book summary](http://www.bosd.ir/book-summary/TRIZ.pdf) | HTTP 404 |
| [MIAU journal PDF](http://journals.miau.ac.ir/article_2771_1be931d1d43a83f98cd921b71d1246a7.pdf) | HTTP 403 |
| [Al-Hussein University PDF](https://www.ahu.edu.jo/AHUJournal/Admin_Site/Articles/Images/49760049-0571-4830-be02-5b893b92609e.pdf) | Connection refused |
| [Redalyc PDF 816](https://www.redalyc.org/pdf/816/81629469012.pdf) | HTTP 404 |
| [Calidad Asistencial PDF](http://www.calidadasistencial.es/images/gestion_soc/documentos/199.pdf) | HTTP 404 |
| [Universitat Jaume I PDF](http://repositori.uji.es/xmlui/bitstream/10234/82666/1/Estudio+sobre+las+herramientas+de+TRIZ+para+determinar+su+utilidad+en+la+automatizacion+con+el+diseno+funcional.pdf) | HTTP 404 |
| [Acacia paper PDF](http://acacia.org.mx/busqueda/pdf/01-081_Edgardo_C__rdova_L__pez.pdf) | HTTP 404 |
| [SOMIM proceedings PDF](http://somim.org.mx/memorias/memorias2009/pdfs/A1/A1_19.pdf) | HTTP 403 |
| [SciELO Colombia PDF](http://www.scielo.org.co/pdf/pepsi/v11n2/v11n2a05.pdf) | Timeout |
| [Redalyc PDF 810](https://www.redalyc.org/pdf/810/81049426012.pdf) | HTTP 404 |
| [CORE PDF](https://core.ac.uk/download/pdf/157629615.pdf) | HTTP 403 |
| [UFSM repository PDF](https://repositorio.ufsm.br/bitstream/handle/1/8222/KUBOTA%2C%20FLAVIO%20ISSAO.pdf?sequence=1&isAllowed=y) | Timeout |

## 5. Execution and verification

- Latest committed batch: [`20261129T130649226559Z`](https://github.com/andzi/WTSP/tree/main/data/source-captures/full-mirror-batches/20261129T130649226559Z).
- Latest checkpoint file: [`checkpoint.json`](https://github.com/andzi/WTSP/blob/main/data/full-mirror-state/checkpoint.json). Its counters agree with the latest manifest, but its `created_utc` field is stale; use the manifest timestamp above for the capture snapshot.
- Workflow run: [Actions run #8](https://github.com/andzi/WTSP/actions/runs/46261568375). It was still `in_progress` at the last API check; do not infer completion from the committed batches.
- Current branch head at report preparation: `8deda4e9a44c9e1759e2abc509ea03fcf3916828`.

## 6. Scope exclusions and next validation targets

1. Third-party sites listed by WTSP are outside this source-mirroring run; this is the WTSP/eWTSP source corpus and linked recognized assets only.
2. The remaining queue is 534 items. The current report does not yet have a validated page-versus-asset breakdown for those queued items.
3. Reconcile all manifest records against the archive tree, including reused entries and redirects; do not treat HTTP 200 alone as success.
4. Verify the actual LFS payloads, not only pointer metadata.
5. Revisit failures with alternate canonical URLs or source-owner pages where possible; preserve the original failed URL and retry history.
6. Only declare completion after the discovery queue, failures, source inventory and archive tree have been independently reconciled.

---
Generated from committed batch manifests and checkpoint data. Historical WTSP source content and evaluations remain source material; this report is a current technical status record, not a new WTSP editorial evaluation.
