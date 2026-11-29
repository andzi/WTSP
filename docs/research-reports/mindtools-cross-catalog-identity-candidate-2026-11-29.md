# MindTools cross-catalog identity candidate

**Analysis timestamp:** 2026-11-29T03:12:55+02:00  
**Status:** all four exact-code records captured; strong same-site relationship cluster; no canonical merge.

## Candidate code cluster

- TN3A-04
- TN3A2-22
- TN3B-34
- TN3D-43

## Evidence

- All four source rows use the name MindTools and the mindtools.com domain (http and https variants).
- TN3A2-22 explicitly says “See TN3D-43”.
- TN3D-43 explicitly includes TN3A-04 and TN3B-34; both of those rows point back to TN3D-43.
- These explicit cross-references and the matching domain make this a strong same-site candidate.

## Resolution boundary

At the time of this original report, TN3A2-22 was captured while TN3A-04, TN3B-34 and TN3D-43 were incomplete. All four exact-code records are now present in their source Index datasets. The cluster remains a source-linked same-site hypothesis, not a canonical merge. No canonical site ID is assigned.

Machine-readable candidate record: `data/relationships/mindtools-alias-candidate-2022.jsonl`.

**Update (29 Nov 2026):** The TN3D Index row for TN3D-43 confirms the same MindTools URL and explicitly includes TN3A2-22 and TN3B-34. The older UK Index points to TN3A-04 and TN3B-34. At the time of that update, three of the four code records were captured; TN3A-04 remained unresolved. No canonical merge has been made.


## Preliminary TN3A record recovered (no code)

The preliminary TN3A survey page (14 May 2019) lists MindTools in its Important section with evaluation ○ and the exact same `https://www.mindtools.com/` URL. The preliminary row does **not** show the code TN3A-04. It is captured separately as `src-tn3a-preliminary-html-2019:row:MindTools` and linked to the later TN3A-04 UK Index occurrence as a candidate based on exact name and URL. The final TN3A Index/Sites pair has since been imported; TN3A-04 is now resolved in the exact-code resolution dataset.

The page links to a detailed DOCX, but the web viewer does not support it and direct download failed; the binary is registered but not captured or inspected. The preliminary page also states 117 sites listed while its visible 68 evaluated rows plus 40 omitted irrelevant/neglected sites total 108; this nine-site discrepancy is left unresolved.


## Final source-code resolution update — all four records captured (29 Nov 2026)

The final TN3A Index/Sites pair has now been recovered. All four codes in the MindTools cluster are present as exact historical Index records:
- TN3A-04 — MindTools
- TN3A2-22 — Mind Tools
- TN3B-34 — MindTools
- TN3D-43 — MindTools

The source notes explicitly connect these records through TN3D-43 and related codes. The UK Index's TN3A-04 occurrence is now resolved, bringing the UK external-code occurrence set to 50/50 resolved (49 unique historical records).

Machine-readable cluster: [mindtools-four-code-cluster-verified.json](../../data/relationships/mindtools-four-code-cluster-verified.json). This records all exact code records and the evidence, while explicitly retaining the four historical codes as separate records. The same-site relationship is strongly supported, but no canonical identity merge or site ID has been assigned.
