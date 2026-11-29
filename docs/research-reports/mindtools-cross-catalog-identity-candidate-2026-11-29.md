# MindTools cross-catalog identity candidate

**Analysis timestamp:** 2026-11-29T03:12:55+02:00  
**Status:** strong same-site candidate; no canonical merge.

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

TN3A2-22 is captured in the TN3A2 targeted dataset. TN3A-04, TN3B-34 and TN3D-43 remain unresolved because the relevant source-case records are not yet imported into the repository. The candidate cluster is therefore recorded as an editorial identity hypothesis, not a canonical merge. No canonical site ID is assigned.

Machine-readable candidate record: `data/relationships/mindtools-alias-candidate-2022.jsonl`.

**Update (29 Nov 2026):** The TN3D Index row for TN3D-43 confirms the same MindTools URL and explicitly includes TN3A2-22 and TN3B-34. The older UK Index points to TN3A-04 and TN3B-34. Three of the four code records are now captured; TN3A-04 remains a source-code reference without its own captured target record. No canonical merge has been made.


## Preliminary TN3A record recovered (no code)

The preliminary TN3A survey page (14 May 2019) lists MindTools in its Important section with evaluation ○ and the exact same `https://www.mindtools.com/` URL. The preliminary row does **not** show the code TN3A-04. It is captured separately as `src-tn3a-preliminary-html-2019:row:MindTools` and linked to the later TN3A-04 UK Index occurrence as a candidate based on exact name and URL. Therefore TN3A-04 remains unresolved in the exact-code resolution dataset.

The page links to a detailed DOCX, but the web viewer does not support it and direct download failed; the binary is registered but not captured or inspected. The preliminary page also states 117 sites listed while its visible 68 evaluated rows plus 40 omitted irrelevant/neglected sites total 108; this nine-site discrepancy is left unresolved.
