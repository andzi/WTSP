# Original WTSP indexing schemes and classification codes

**Primary source:** Toru Nakagawa, *Multiple Sets of Indexing Schemes for the WTSP Catalog System*  
https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-DatabaseSystem/eWTSP-CatalogSystem-IndexSchemes.html  
Original draft: 30 April 2019; posted 24 May 2019; revised through 29 August 2023.

**Related implementation guidance:** *WTSP Guidelines for Building World WTSP Catalogs*, section (13), updated 20 November 2020.  
https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-A4-Guidelines.html

This document transcribes and summarizes the historical taxonomy for research and implementation. It is not a claim that every country or language code is current, standardized, or exhaustive. The source page itself contains historical spellings, legacy codes and dated additions. Preserve source codes exactly in historical data; use a separate normalized mapping for modern interoperability.

## 1. What the indexing schemes are

Nakagawa defines an indexing scheme as a system of categories representing one aspect of user interest. Categories should have clear, distinguishable meanings and collectively cover the relevant range. The WTSP system uses multiple independent aspects so a site can be found through different user questions.

The schemes are:
- A. Location (site location)
- B. Language (language used in the site)
- C. Roles (role of the site or its owner)
- D. Application phases
- E. Application fields
- F. Methods
- X. Evaluation

**Important historical distinction:** The indexing schemes were first developed as part of a proposed WTSP database system in 2019. Nakagawa states that the database software proposal was not adopted for practical reasons, but that the indexing schemes themselves were retained and used in the WTSP Catalog system. Therefore, the taxonomy is original WTSP methodology; a database implementation is not.

Multiple answers are expected for most schemes. Where several apply, retain the original instruction to order them by relevance/importance. Do not force a site into one role, one country, one language, one application phase, one field or one method.

## 2. Scheme A — Location

The scheme locates a site by country or region. The source says to use country codes used in URLs and gives values in the form `A-at-Austria` or `A-Europe`. Multiple locations may apply where a site operates in several countries or has language-specific subsidiary sites.

| Region code | Region | Country / area codes listed in the source |
|---|---|---|
| A | Europe | at Austria; be Belgium; ch Switzerland; cz Czech; de Germany; dk Denmark; ee Estonia; es Spain; eu EU; fi Finland; fr France; gr Greece; hu Hungary; ie Ireland; it Italy; nl Netherlands; no Norway; pl Poland; pt Portugal; ro Romania; se Sweden; sk Slovakia; uk United Kingdom; yu Yugoslavia |
| B | Russia and ex-USSR | az Azerbaijan (source spelling: Azerbijian); by Belarus; md Moldova; ru Russia; ua Ukraine |
| C | Middle East | il Israel; ir Iran; jo Jordan; lb Lebanon; ps Palestine; sa Saudi Arabia; tr Turkey; ae UAE; iq Iraq; kw Kuwait; qa Qatar |
| D | Asia | cn China; hk Hong Kong; id Indonesia (source spelling: Indonasia); in India; jp Japan; kr Korea; my Malaysia; ph Philippines; pk Pakistan; sg Singapore; th Thailand; tw Taiwan; vn Vietnam |
| E | Oceania | au Australia; nz New Zealand |
| F | North America | ca Canada; us United States of America |
| G | Central and South America | ar Argentina; br Brazil; co Colombia (source page has a spelling correction note); cl Chile; mx Mexico; ni Nicaragua |
| H | Africa | eg Egypt; ma Morocco; za South Africa; dz Algeria |
| I | Others | int International; global Global; notclear Not clear |

The source notes that four Middle East codes (ae, iq, kw, qa) were added on 29 August 2023 and Algeria (dz) was added on that date. It also notes the difficulty of assigning a single location to internationally operated sites without a clear main center.

**Modernization rule:** Do not silently convert these historical values into ISO codes. Store the original WTSP value and, separately, any verified modern country/region mapping. Codes such as `yu`, `eu`, `int`, `global` and `notclear` are not interchangeable with present-day ISO country codes.

## 3. Scheme B — Language

The source asks for the languages used in the site itself, not merely the language of an individual catalog description. Multiple answers are expected and should be ordered by usage within the site.

| Main language code | Language | Notes / other language codes shown |
|---|---|---|
| en | English | |
| ru | Russian | |
| de | German | |
| fr | French | |
| es | Spanish | |
| jp | Japanese | |
| kr | Korean | |
| cn | Chinese | |
| ar | Arabic | Added 29 August 2023 |
| xx | Others | Examples shown: it Italian; - Dutch (source formatting is incomplete); pl Polish. Other minor languages are to be specified individually, mostly using two-letter country codes. |

The source uses language identifiers such as `jp`, `kr`, and `cn`, which are not ISO 639 language codes. Preserve historical values in the source layer and map to current language standards only in a separate normalized field. Do not infer a site's languages from its country.

## 4. Scheme C — Roles of site or site owner

Multiple answers are expected at both main and subcategory levels. The source recommends using subcategories where possible; if no subcategory fits, use the parent category. Order multiple roles by importance to the site. Roles may describe the site itself or the role of its owner.

| Main code | Main category | Subcategory codes and labels |
|---|---|---|
| a | Information-sending sites | a1 Dedicated for information sending; a2 Public websites for information sending; a3 Hub sites |
| b | Promoter organizations | b1 Dedicated associations; b2 Dedicated (academic) societies; b3 International conferences; b4 Domestic conferences; b5 Dedicated regional/domestic associations |
| c | Public organizations | c1 International organizations; c2 National organizations; c3 Municipal organizations; c4 Professional organizations (e.g. patent offices); c5 Funding organizations |
| d | Academia | d1 Universities; d2 Research institutes; d3 Laboratories; d4 Academic societies in general fields; d5 Research projects; d6 Dedicated education courses; d7 Open education (MOOC etc.); d8 Public education; d9 Extension schools |
| e | Developer organizations | e1 Method developers; e2 Software/tool developers; e3 Dealers; e4 Consultants; e5 Training organizations; e6 Seminar organizations; e7 Networking/matching organizations; e8 Solution providers; e9 Financial organizations; e10 Software/tool services (free or charged); e11 Think tanks |
| f | Publishing organizations | f1 Journals; f2 Publishers; f3 Repository; f4 Book sellers; f5 Information retrieval; f6 Software/tool/application sellers; f7 Patent/IP databases; f8 Handbooks; f9 Open-access publishing; f10 Self-publishing; f11 Book/video recommendation |
| g | Information sharing | g1 Mass media; g2 Technology news; g3 Knowledge sharing; g4 Social networking; g5 Encyclopedia / term dictionaries; g6 Museums / exhibitions; g7 Libraries; g8 Electronic magazines; g9 Multimedia presenters (voice, movies, etc.) |
| h | User organizations | h1 Industrial organizations; h2 Companies; h3 Educational organizations; h4 User organizations; h5 User groups; h6 Start-up companies |
| i | Personal | i1 Individual researchers; i2 User persons; i3 Personal websites; i4 Personal blog sites |

### Role taxonomy provenance and changes

The source includes dated additions and clarifications. Examples:
- a2 clarified 14 April 2022.
- b5 added 19 December 2022.
- c5 added 30 September 2019.
- d5 added 30 September 2019; d6 and d7 added 25 February 2022; d8 added 21 March 2022; d9 added 22 April 2022.
- e7 added 6 July 2019; e8/e9 added 30 September 2019; e10 added 20 March 2022; e11 added 26 March 2022.
- f5–f8 added 30 September 2019; f9 added 20 April 2022; f10 added 18 November 2022; f11 added 25 November 2022.
- g6 added 6 July 2019; g7 added 25 February 2022; g8 added 22 March 2022; g9 added 2 April 2022; g4 and g5 wording revised in March/April 2022.
- h4 inserted 30 September 2019; h6 added 17 May 2022.

The source marks several categories as dedicated to TRIZ-related methodologies, while others may represent either a dedicated/promoting role or a user site in TRIZ. Retain the source's full explanatory notes when reproducing the taxonomy in a UI or data dictionary; do not infer that every organization in a role is itself a TRIZ developer.

## 5. Scheme D — Application phases

Multiple answers are expected at both main and subcategory levels. The source allows either generic main-category answers or more specific subcategories, and permits new subcategories or explanatory notes where needed.

| Main code | Main category | Subcategory codes |
|---|---|---|
| a | General preparation phase | a1 Capability building; a2 Team and organization building; a3 Business and market planning |
| b | Problem finding and analysis phase | b1 Situation finding and analysis; b2 Needs finding and technology finding; b3 Problem finding and analysis; b4 Direction and goal finding |
| c | Solution generation phase | c1 Idea generation; c2 Solution building; c3 Solution evaluation and selection |
| d | Solution implementation phase | d1 Improving and implementing solutions; d2 Implementation evaluation and feedback; d3 Production, manufacturing, real application of solutions, etc. |
| e | Intellectual properties | No subcategories specified in this version |
| f | Business and market operation | No subcategories specified in this version |
| g | Others | No subcategories specified in this version |

Subcategory d3 was added on 20 November 2020.

## 6. Scheme E — Application fields

Multiple answers are expected, ordered by importance to the site. Main categories can be used when more detailed classification is not appropriate.

| Main code | Main category | Subcategory codes |
|---|---|---|
| a | General / universal | |
| b | Science | |
| c | Engineering | c1 Engineering in general; c2 Mechanical engineering; c3 Electrical/electronic engineering; c4 Communication and digital engineering; c5 System and software engineering; c6 Chemical and material engineering; c7 Architecture and civil engineering; c8 Transportation engineering (car, railroad, ship, airplane, etc.); c9 Other specific fields of engineering |
| d | Biological and medical fields | d1 Biology and its application fields; d2 Pharmaceutical, medical and health-related fields; d3 Agriculture, forestry and fishery fields |
| e | Business fields | |
| f | Social problems | |
| g | Humanity fields | |

## 7. Scheme F — Methods

Methods are classified generically by problem-solving stage, not only by individual method names. Multiple answers are expected. Specific method names may be added after a subcategory in parentheses. The source also permits main-category labels for Classical TRIZ methods (m) and Modernized TRIZ methods (n).

| Main code | Main category | Subcategory codes |
|---|---|---|
| a | Team formation | a1 Communication methods; a2 Team formation methods; a3 Facilitation methods; a4 Training methods; a5 Coaching methods |
| b | Needs and problem finding | b1 Gathering and analyzing Voice of Customers; b2 Quality Function Deployment (QFD); b3 Analysis of products and processes; b4 Voice of technology (evolution of technologies) |
| c | Statistical, logical and systematic thinking | c1 Statistical analysis of current situations; c2 Cause-effect analysis of problem situations; c3 Logical and critical thinking; c4 Systematic thinking |
| d | Creative thinking | d1 Creativity training; d2 Lateral thinking; d3 Multi-aspect thinking; d4 Breaking psychological inertia; d5 Animation thinking |
| e | Systems analysis | e1 Functions and attributes; e2 Functional analysis; e3 Analysis of root causes; e4 System representation; e5 Physical mechanism of the system; e6 Hierarchical structure of systems; e7 Evolution of the system |
| f | Use of knowledge | f1 Survey of technologies; f2 Use of scientific and technical knowledge; f3 Use of scientific references; f4 Use of patent information; f5 Use of knowledge of technology evolution |
| g | Idea generation tools | g1 Use of typical patterns of idea generation; g2 Use of contradiction analysis for guiding toward possibly effective idea-generation principles; g3 Other idea-generation methods |
| h | Solution building methods | h1 Design methods; h2 CAD and CAE tools |
| i | Solution evaluation methods | i1 Evaluation criteria; i2 Comparison of solutions; i3 Simulations; i4 Testing; i5 Quality engineering (Taguchi method) |
| j | Solution implementation methods | j1 Pilot project; j2 Process design; j3 Mass production |
| k | Intellectual properties | k1 Patent analysis; k2 Patent application; k3 Patent circumvention; k4 Patent protection |
| l | Business and market operation | No subcategories specified in this version |
| m | Classical TRIZ methods | No subcategories specified |
| n | Modernized TRIZ methods | No subcategories specified |

The source adds g3 on 23 May 2019 and introduces m/n as optional main categories on that date. Keep the generic category and any specific method name as separate concepts in a modern data model; do not replace the generic classification with a vendor/product/method name.

## 8. Scheme X — Evaluation

The source's main grades are qualitative. Intermediate and uncertain categories were provided for temporary use. A blank value means not yet evaluated; it must not be interpreted as a negative grade.

| Main code | Historical WTSP symbol | Meaning |
|---|---|---|
| 5 | ◎ | Most important in the World WTSP Catalog (about top 30) |
| 4 | ○ | Important in the World WTSP Catalog (about next 100) |
| 3 | □ | Worthy in the World WTSP Catalog |
| 2 | △ | Worthy in the Country WTSP Catalog |
| 1 | － | Non-relevant / not included in WTSP catalogs |
| ? | — | Uncertain in evaluation (temporary) |
| L | — | Follow the evaluation listed elsewhere (temporary) |
| blank | — | Not yet evaluated |

Temporary intermediate/uncertain forms include:
- ◎○ or ◎? for grade 5 uncertainty.
- ○□ or ○? for grade 4 uncertainty.
- □△ or □? for grade 3 uncertainty.
- △－ or △? for grade 2 uncertainty.
- －? for grade 1 uncertainty.

Do not convert these into decimals or a numerical ranking in the user interface without an explicitly documented project decision. Preserve the exact original mark and its source.

## 9. Original description and classification workflow

The WTSP guideline describes three levels of site introduction:
- **(3a) Brief introduction:** surveyor-written, free format, typically 3–10 lines (another section describes 3–15 lines); based on actually visiting the site, including its top page, About page and representative main pages.
- **(3b) Standard Site Description Form:** one A4 page, intended to be completed by the site owner or key person. Includes basic information, roles, application phases, application fields, methods and a 5–10-line introduction. This is the core standardized description.
- **(3c) Close introduction:** optional owner-written free-format introduction, typically 2–5 or more A4 pages, especially desirable for high-evaluation sites.

The original Index Table fields are: site code; site name; site domain URL; site location; site language; role of site; evaluation; single-line description; manuscript availability flags (a, b, c); description writer name and date.

The guidelines specify that role, application phase, application field and method answers should be selected using these schemes, may be multiple, and should be ordered by relevance. The source explicitly says the site owner/key person is best placed to author the standard description; a surveyor's brief description is a separate artifact and should not be misrepresented as owner-confirmed content.

## 10. Modern data-model implications (project interpretation)

These are implementation recommendations for this independent continuation, not historical WTSP rules:

1. Store each classification assignment as a relation, not a single scalar field. Include scheme, original code, display label, ordering, source/version, author, confirmation status and notes.
2. Keep the source taxonomy versioned. A site's historical classification must remain reconstructable even after taxonomy changes.
3. Preserve original code strings exactly, including legacy codes and uncertainty marks.
4. Store normalized standards (e.g. ISO country/language identifiers) in separate fields with explicit mapping provenance and confidence.
5. Distinguish owner-confirmed classifications from surveyor/editor proposals.
6. Permit multiple primary/secondary roles and multi-valued application phases, fields, methods, locations and languages.
7. Do not conflate site role (what kind of site/operator it is) with application field (where methods are applied) or method (what approach it offers).
8. A and C catalog membership is a separate axis from role and method. A site may be included in both only with an explicit reason.
9. Historical grade, new project grade and current verification status are independent dimensions.
10. A blank grade is “not evaluated,” not “－”.

## 11. Source and interpretation notes

- The taxonomy page's latest update is 29 August 2023. It includes additions after the A4 Guidelines' 20 November 2020 update.
- The A4 guideline says the database software proposal was not selected, while the indexing scheme was adopted in the catalog.
- The taxonomy is a historical editorial classification, not a current global standards ontology.
- The source contains occasional spelling/formatting errors and legacy country/language codes. Do not silently “correct” the historical transcription; document corrections in normalized mappings.
- For any category not present in the source, mark it as a project proposal or pending classification rather than presenting it as original WTSP.

## References

1. Nakagawa, Toru. *Multiple Sets of Indexing Schemes for the WTSP Catalog System*. Latest update 29 Aug 2023. https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-DatabaseSystem/eWTSP-CatalogSystem-IndexSchemes.html
2. Nakagawa, Toru. *Guidelines for Building World WTSP Catalogs*. Latest update 20 Nov 2020. https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-A4-Guidelines.html
3. Nakagawa, Toru. *Proposal of the WTSP Database System*. Posted 24 May 2019; updated 20 Nov 2020. https://www.ogjc.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-DatabaseSystem/eWTSP-DBSystem-Proposal-190522.html
