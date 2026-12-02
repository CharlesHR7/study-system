# D-TC01 — TC Map & Rating Split

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-TC01** (Layer 3 — assessment delta, TC) |
| The delta is | **Placement**: where each core topic falls inside Transport Canada's AME exam architecture — Licence M (Standard Practices M, Airframe, Powerplant), Licence S (Standard Practices S + Structures rating), Licence E (Standard Practices E + Avionics rating), the shared REGS exam, and the Balloons rating |
| Workbook anchor | This is a placement sheet, not a theory sheet: its anchor is the **TP 14038E topic maps as carried in the house guides** (`compass-qualidade/aprofundamento-resumos.md`, Guides 1–10) read against the **live AME bank's own placement metadata** (1,441 items: `ratingCode` · `examCode` · `tcSectionCode` · `tcTopicCode` · `topicPath` · `sheetIds`). The theory each placement points into lives in the Layer 1/2 sheets and their workbooks — this sheet teaches the map, and invents no theory |
| Listing v2 anchors | §4.3: D-TC01 "TC Map & Rating Split" · TC · **Class D** — "Placement: where each core falls (SP-M/Airframe/PP M, SP-S/Structures, SP-E/Avionics)" |
| Class / depth | Class D · the depth is the map itself: recognition of placement, stated exactly |
| Agency coverage (listing v2) | TC: covered — the whole sheet is the TC delta · FAA: no badge claimed (the FAA placement deltas are D-FAA01–03) · ANAC: no badge claimed (D-ANAC01/03/04) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications, skipped in this wave's order for exactly that reason) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DTC01-1 to F-DTC01-6 in §6 |

## 2. What this sheet is — and is not

Every Layer 1 sheet declares a TC anchor ("SP-M 7.0", "Airframe 22.0", "SP-E 23.0"…), but no sheet has yet taught the architecture those numbers live in: that Canada examines the AME in **separate licence exams**, that the same topic number can exist in three different exams with three different depths, and that one regulation exam (REGS) is shared by all licences. A student who does not know the split studies the wrong depth in the wrong place — the classic case is corrosion, examined as a foundation topic in M (SP-M 6.0), as a choosing-and-classifying topic in S (ST 7.0/17.0) and as an electrical-practice topic in E (SPE 7.0), all grounded in the same workbook chapter.

This sheet is that architecture, drawn from the topic maps the house guides carry and **verified against the live bank item by item** (confrontation report: `producao/confronto-tc-map-rating-split.md` — 1,441 items, placement codes complete on 1,441/1,441, zero items in a wrong exam or section). It is **not** a substitute for the official TP 14038E study guide: the TP document itself is not in the house corpus, and §6 flags exactly where this map rests on the guides and the bank's metadata rather than on the TP text (owner's fidelity law — the boundary is taught, not hidden).

> **Read the original.** This sheet is a study summary of the exam map. The authoritative source is Transport Canada's TP 14038E study guide for the licence you are writing; the theory behind each placement is in the workbook chapters named on the Layer 1/2 sheets, available in the Hangar 101 Library. Where this summary and the official guide differ, the official guide governs.

## 3. The map — every exam, its sections, and where the core falls

**Licence M** — three technical exams plus REGS:

| Exam | Sections | Bank sets | Primary Layer 1/2 homes |
|---|---|---|---|
| Standard Practices M (SP) | 1.0–10.0 | SP-010…SP-100 (150 items) | 1.0→C01 · 2.0→C10 · 3.0→C04 · 4.0→C02 · 5.0→C09 · 6.0→C03+C06 · 7.0→C07 · 8.0→C11+C12 · 9.0→C08 · 10.0→A02/A03/A04/A05 |
| Airframe (AF) | 11.0–30.0 | AF-110…AF-300 (318 items) | 11.0→C13 · 12.0→A01 · 13.0→A07 · 14.0→A08 · 15.0→A08 · 16.0→A02 · 17.0→A03+A04 · 18.0→A03 · 19.0→A05 · 20.0→A06 · 21.0→A13 · 22.0→A09 · 23.0→A10 · 24.0→A12 · 25.0→A11 · 26.0→A13+P10 · 27.0→C10+V07 · 28.0→V01 · 29.0→V02+V03+V06 · 30.0→V05 |
| Powerplant (PP) | 31.0–42.0 | PP-310…PP-420 (309 items) | 31.0→P01+P09 · 32.0→P03+P04 · 33.0→P05 · 34.0→P06 · 35.0→P10 · 36.0→P02+P07 · 37.0→P06 · 38.0→P04 · 39.0→P03 · 40.0→P07 · 41.0→**R-TC06** (water injection — legacy, Layer 4) · 42.0→P08 |

**Licence S** — one exam code in the bank (ST), two map halves:

| Half | Sections | Bank sets | Primary homes |
|---|---|---|---|
| Standard Practices S | 1.0–12.0 | ST-010…ST-120 (120 items) | 1.0→A01 foundations · 2.0→**D-TC03** · 3.0→C01+C13 · 4.0→C03+C04 · 5.0→C02 · 6.0→C09 · 7.0→C06+C03 · 8.0→C07 · 9.0→C11+C12 · 10.0→C08 · 11.0→**D-TC03**+A01 · 12.0→**D-TC03**+C12 |
| Structures rating | 13.0–20.0 | ST-130…ST-200 (144 items) | 13.0→A02 · 14.0→A05 · 15.0→A03 · 16.0→A04 · 17.0→C06 · 18.0→C07 · 19.0→C05 · 20.0→A04 |

**Licence E** — two exams:

| Exam | Sections | Bank sets | Primary homes |
|---|---|---|---|
| Standard Practices E (SPE) | 1.0–23.0 (map) | AV-SP sets (92 items; **12 of the 23 sections carry live items** — §6, F-DTC01-3) | 1.0→V07+C10 spans · 3.0→C04 · 6.0→V01 · 7.0→C06 · 10.0→C07 · 12.0→C08+D-TC02 · 15.0→A11 · 16.0→A09 · 17.0→A13+P10 · 19.0→A12 · 20.0→A10 · 23.0→**D-TC02**+C10+V04+V07 |
| Avionics rating (AV) | 24.0–28.0 | AV-24×…AV-28× (92 items) | 24.0→V02+V03 · 25.0→V05 · 26.0→V07+V04+V06+P05 (26.9 starting) · 27.0→V06 · 28.0→V01+V03 |

**Shared and rating exams:**

| Exam | Sections | Bank sets | Homes |
|---|---|---|---|
| REGS (ratingCode GLOBAL — one exam for M, S and E) | CARs 1.0–6.0 + Standards 7.0–35.0 | REGS sets (176 items) | CARs 1–6→R-TC01 · Standards 9/10/27/28→R-TC02 · 16/19/20/21/26→R-TC03 · 8/11–15/17/18/22–25/29–33/35→R-TC04 · **7.0 claimed by no R-TC scope line — flagged, F-DTC01-5** · 34.0 absent from bank and guide map alike |
| Balloons (BREGS) | one section, 1.0, topics 1.1–1.4 | BREGS-110…140 (40 items) | R-TC05 (Layer 4); the bank's BREGS Standards file is empty — the B frame in the bank is regulation-only, matching Guide 10's frame |

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-RATINGSPLIT** — the placement fact that a TC topic number names a *section of one specific licence exam*, not a universal subject: the number is meaningless until its exam is named, and the same subject can be examined in several licences at different depths. Concepts referenced without redefinition: every Layer 1/2 sheet's declared TC anchor (this sheet is their index).

## 4. Units

<details>
<summary><strong>Unit 1 — The architecture: three licences, seven technical exams, one shared REGS</strong> — the frame every other unit hangs on.</summary>

- Transport Canada does not examine "aircraft maintenance" as one paper. The M candidate writes **Standard Practices M, Airframe and Powerplant**; the S candidate writes **Standard Practices S and the Structures rating** (one bank exam code, ST, two map halves); the E candidate writes **Standard Practices E and the Avionics rating**. All three also write **REGS** — the bank marks its items `ratingCode: GLOBAL` for exactly that reason.
- The Balloons rating (B) stands apart: its bank is a single regulation frame (BREGS), and its technical frame is the R-TC05 sheet's subject (Layer 4).
- The practical consequence: a topic's **exam** decides its depth. Standard Practices in each licence is the foundation *of that licence* — SP-M foundations serve the whole aircraft, SP-S foundations serve structure, SP-E foundations serve electrical practice. Same word, three different papers.
</details>

<details>
<summary><strong>Unit 2 — Licence M, Standard Practices (SP-M 1.0–10.0): the foundation exam</strong> — where the universal core is examined for M.</summary>

- The ten sections are the house's foundation in exam order: 1.0 Mathematics and Physics (C01) · 2.0 Electricity and Electronics (C10) · 3.0 Aircraft Hardware (C04) · 4.0 Aircraft Drawing (C02) · 5.0 Weight and Balance (C09) · 6.0 Metallurgy and Corrosion Prevention (C03+C06) · 7.0 Nondestructive Testing (C07) · 8.0 General Servicing and Standard Practices (C11+C12) · 9.0 Tools and Measuring Devices (C08) · 10.0 Sheet Metal, Tubular, Wood and Composite Structures (the A02/A03/A04/A05 crafts at foundation depth).
- Note what SP-M 10.0 does: it samples the structures crafts *before* the Airframe exam examines them in full — the first appearance of the split's repeating pattern (foundation pass in SP, depth pass in the rating exam).
</details>

<details>
<summary><strong>Unit 3 — Licence M, Airframe (11.0–30.0): the systems exam</strong> — twenty sections, and the avionics tail that surprises M students.</summary>

- The run is structural first (11.0 aerodynamics → C13; 12.0 structures → A01; 13.0 controls → A07; 14.0/15.0 rotary-wing → A08 — the placement D-TC04 examines in depth), then crafts (16.0–20.0 → A02/A03+A04/A03/A05/A06), then systems (21.0–26.0 → A13/A09/A10/A12/A11/A13+P10).
- The tail is the lesson: **27.0 Aircraft Electrical Systems, 28.0 Instrument Systems, 29.0 Communication/Navigation/Recording, 30.0 Autopilot** sit inside the *M* Airframe exam. The M licence examines avionics **as airframe systems** — at the depth the V-sheets' AF sets show (installation, function, servicing) — while the E licence examines the same systems as a specialty (Unit 7). An M student who skips the tail is skipping four of his twenty sections.
</details>

<details>
<summary><strong>Unit 4 — Licence M, Powerplant (31.0–42.0): the engine exam, and its two metadata quirks</strong> — read from the bank's topic codes, because its section field is flat.</summary>

- The twelve sections run the engine in order: 31.0 reciprocating (P01) · 32.0 fuel/induction (P03+P04) · 33.0 ignition & starting (P05) · 34.0 lubrication & cooling (P06) · 35.0 fire (P10) · 36.0 turbine & instruments (P02+P07) · 37.0 cooling (P06) · 38.0 fuel control (P04) · 39.0 induction/exhaust (P03) · 40.0 recording & indicating (P07) · **41.0 Water Injection** · 42.0 propellers (P08).
- Quirk one (recorded, not hidden): every PP item's `tcSectionCode` is the flat string **"PP"** — the section lives in its `tcTopicCode` (31.1, 42.2…) and `topicPath`. The confrontation verified placement through the topic codes: all 309 agree with their files. The map is intact; the metadata field is simply less granular here than in every other exam.
- Quirk two: **41.0 Water Injection has no FAA workbook chapter and no Layer 1 sheet** — it is a legacy TC topic whose home is R-TC06 (Layer 4), and its 16 bank items are the only PP items carrying no sheet leg. D-TC04 takes up its placement story.
</details>

<details>
<summary><strong>Unit 5 — Licence S (SP-S 1.0–12.0 + Structures 13.0–20.0): the same numbers, a different exam</strong> — the split's sharpest trap.</summary>

- SP-S re-runs the foundation numbers with a structures accent: 2.0 is aerodynamics & structural loads and the design philosophies (the D-TC03 sheet's home), 3.0 carries stress/strain by name (topic 3.4), 11.0 is basic structural concepts and 12.0 maintenance procedures — sections that do not exist under those numbers in SP-M at all.
- The rating half (13.0–20.0) is the crafts examined as *structures*: sheet metal (13.0→A02), tubular (14.0→A05), wood & fabric (15.0→A03), composites (16.0→A04), corrosion (17.0→C06), NDT (18.0→C07), fluid lines (19.0→C05), thermoplastics (20.0→A04).
- The trap, stated plainly: **ST 10.0 is Tools; SP 10.0 is Structures crafts; SPE 10.0 is NDT.** A topic number without its exam named is not a placement — it is a guess (CON-RATINGSPLIT).
</details>

<details>
<summary><strong>Unit 6 — Licence E, Standard Practices (SP-E 1.0–23.0): the widest foundation, the thinnest bank coverage</strong> — the map is 23 sections; the live bank speaks for 12.</summary>

- The SP-E map runs to 23.0 — more than double SP-M's ten — because the E foundation includes both electrical practice (1.0, 23.0) and the aircraft systems the avionics technician services (the bank's file 5 samples 15.0 fuel, 16.0 hydraulics, 17.0 fire, 19.0 environmental, 20.0 landing gear, each grounded in the corresponding A-sheet).
- Section 23.0 is the depth section: 23.1 electrical safety, 23.16 number systems, 23.19 load analysis — the D-TC02 sheet's territory, and the place where the TC course register repeatedly outruns the workbooks (the D-TC02 flags stand).
- The honest coverage statement: live items exist for sections **1, 3, 6, 7, 10, 12, 15, 16, 17, 19, 20, 23** only. Sections **2, 4, 5, 8, 9, 11, 13, 14, 18, 21, 22** have **no live bank items** — a bank coverage gap against the exam map, recorded here so no one mistakes the bank's silence for the exam's scope (F-DTC01-3).
</details>

<details>
<summary><strong>Unit 7 — Licence E, Avionics rating (24.0–28.0): five sections, the specialty itself</strong> — and its border with the M tail.</summary>

- 24.0 Navigation and Communication Systems (V02+V03) · 25.0 Autoflight Systems (V05) · 26.0 Electrical Systems (V07 at rating depth, with V04 digital, V06 fault isolation at 26.7 and P05's starting span at 26.9) · 27.0 Recording and Emergency Systems (V06) · 28.0 Instrument Systems (V01+V03).
- The border with Unit 3's tail is the split in one picture: AF 28.0/29.0/30.0 and AV 24.0/25.0/28.0 examine **the same systems** — instruments, comm/nav, autoflight — for two different licences. What changes is not the box on the aircraft; it is the depth and the maintenance the licence certifies. The V-sheets carry both sets, and their confrontations keep the two registers separate.
</details>

<details>
<summary><strong>Unit 8 — REGS: one exam, three licences, two source decks</strong> — the regulation placement, ahead of its Layer 4 sheets.</summary>

- REGS examines the CARs (sections 1.0–6.0, mapped to CARs Parts I–VII) and the Standards (7.0–35.0) for **every** AME licence — which is why its items are GLOBAL and why no Layer 1 sheet owns them: their homes are R-TC01 (framework, CARs 1–6), R-TC02 (licensing/AMO/PRM/RCA — Standards 9, 10, 27, 28), R-TC03 (maintenance control/inspection/schedules/release — 16, 19, 20, 21, 26) and R-TC04 (records/parts/ADs/modifications/NDT/specialized — 8, 11–15, 17, 18, 22–25, 29–33, 35).
- Two placement facts the Layer 4 waves inherit from this confrontation: **Standards 7.0 (Aircraft Registration) is claimed by no R-TC scope line in the listing** — its 2 items (REGS-710-301/302) have no assigned home yet (F-DTC01-5); and **34.0 appears in neither the bank nor the house guide map** — a consistent absence, recorded rather than filled.
- Container note (items unaffected): the bank's `regs/CARs.json` also holds 22 Standards-section items (a second source deck), so the file boundary is not the CARs/Standards boundary; every item's own codes are correct. Section 29.0's title is split across the two decks ("Specialized Maintenance" ×2, "Specialized Maintenance (Standards)" ×2) — cosmetic, recorded.
</details>

<details>
<summary><strong>Unit 9 — Balloons (BREGS): the single-section frame</strong> — the smallest exam on the map.</summary>

- The B rating's bank is one section — 1.0 Balloon Regulations & Procedures — with four topics (1.1 definitions/registration/flight authority · 1.2 · 1.3 · 1.4), 40 items, and an empty Standards file: in the bank, the balloon frame is regulation-only, and the balloon *machine* lives in R-TC05's workbook (FAA-H-8083-11B) at Layer 4.
- Placement lesson: BREGS is the proof that "REGS-style" does not mean "shared" — the B candidate's regulation exam is his own frame, not the GLOBAL one.
</details>

<details>
<summary><strong>Unit 10 — One subject, several exams: the empirical split</strong> — what the bank's sheet legs actually show after 48 waves.</summary>

- **Corrosion** is examined in four places: SP-M 6.0 (C06), ST 7.0 and ST 17.0 (C06 legs ×37 on ST items), SPE 7.0 (C06 legs ×10) — one workbook chapter (30B Ch. 8 + AC Ch. 6), four placements, three depths.
- **Electricity** is examined in every licence: SP-M 2.0 (C10), AF 27.0 (C10+V07), SPE 1.0/23.0 (C10/V07/D-TC02), AV 26.0 (V07) — the C10/V07/D-TC02 triangle exists because the split does.
- **Fire protection** splits by what burns: AF 26.0 (A13+P10), PP 35.0 (P10), SPE 17.0 (A13+P10 legs on AV-SP-05-006) — airframe systems and engine systems are different sections of different exams.
- **NDT** is a foundation topic in all three licences (SP-M 7.0, ST 8.0/18.0, SPE 10.0) and a Standards topic in REGS (23.0) — C07 serves the first three; the fourth is R-TC04's.
- The rule the legs prove: **a sheet's home is its workbook; its placement is many-to-many.** 1,187 of 1,441 items carry at least one sheet leg, and cross-exam legs are the norm wherever the map overlaps — they are the split made visible, not errors.
</details>

<details>
<summary><strong>Unit 11 — Study priority under the split</strong> — house judgement, labelled as such (listing §2.5 discipline).</summary>

- *Official scope* is the map above. *Observed frequency* is the bank's own distribution (AF 318 · PP 309 · ST 264 · REGS 176 · SP 150 · AV 92 · SPE 92 · BREGS 40) — the bank's weight, declared as the bank's, not the exam's.
- *Priority judgement* (house): study by **your licence's sections in map order**, and when a subject appears in two of your exams (corrosion for S; electricity for E; the avionics tail for M), study it once at the deeper placement and let the foundation placement come free. Cross-licence sections are not yours to study — the split is also a boundary.
</details>

<details>
<summary><strong>Unit 12 — Exam traps</strong> — the confusions the split itself creates, each settled by the units above.</summary>

- **The number without the exam**: "10.0" is structures crafts (SP-M), tools (SP-S) and NDT (SP-E). Any question, flashcard or plan that names a number without its exam is ambiguous — name the exam first (Units 1, 5).
- **REGS is not an M exam**: it is GLOBAL — S and E candidates write the same regulation frame (Unit 8).
- **The M avionics tail is real**: AF 27.0–30.0 are four of the M Airframe exam's twenty sections; skipping them as "E subjects" is a placement error (Unit 3).
- **SP-E's silence is not scope**: 11 of its 23 sections have no live bank items; the exam map is wider than the bank (Unit 6).
- **Water injection is not a Powerplant sheet topic**: PP 41.0 is a legacy placement whose home is R-TC06 — looking for it in P01–P10 wastes the search (Unit 4).
- **BREGS ≠ REGS**: the balloon frame is a single-section rating exam of its own (Unit 9).
</details>

## 5. Source map

| Unit | Source |
|---|---|
| 1 | Listing v2 §4.3 (D-TC01 scope) + house guides' exam frames (`aprofundamento-resumos.md` Guides 1–10) + bank metadata census (confrontation §2) |
| 2 | Guide 1 (SP-M topics 1.0–10.0) + listing §4.1 anchors of C01/C02/C04/C07/C08/C09/C10/C11/C12 + bank SP sets |
| 3 | Guide 2 (Airframe 11.0–30.0) + listing §4.1 anchors of A01–A13/C13/V01/V02/V03/V05/V06 + bank AF sets |
| 4 | Guide 3 (Powerplant 31.0–42.0) + listing §4.1 anchors of P01–P10 + bank PP sets (topic codes/topicPaths read item by item) |
| 5 | Guides 6–7 (SP-S + Structures rating sets 13–20) + listing §4.1/§4.2 anchors of D-TC03/A01–A05/C02/C05/C06/C07/C08/C09/C12 + bank ST sets |
| 6 | Guide 8 (SP-E sections 1.0–23.0; named points 23.1/23.16/23.19) + D-TC02 sheet + bank SPE sets (file↔section census) |
| 7 | Guide 9 (Avionics 24.0–28.0) + listing §4.1 anchors of V01–V07/P05 + bank AV sets |
| 8 | Guides 4–5 (CARs 1.0–6.0; Standards 7.0–35.0) + listing §4.4 scopes of R-TC01–R-TC04 + bank REGS sets (file↔section census) |
| 9 | Guide 10 (BREGS frame) + listing §4.4 R-TC05 + bank BREGS sets |
| 10 | The 48 waves' applied sheet legs, censused for this sheet (confrontation §4) |
| 11 | Bank distribution census (declared as the bank's) + the map of Units 2–9 |
| 12 | Drawn from the confrontation report for this sheet (producao/confronto-tc-map-rating-split.md) |

## 6. Coverage & fidelity flags

- **F-DTC01-1 — The TP 14038E document is not in the house corpus.** The map's curricular side rests on the topic lists as carried in the house guides (`aprofundamento-resumos.md`, built in Mission 1 from the TP maps) and on the bank's own placement metadata, which agree everywhere they can be checked (section titles are uniform per exam+section across all 1,441 items, with one cosmetic exception — F-DTC01-4). Where the two cannot be checked against the TP text itself, this sheet says so; nothing was reconstructed from memory of the TP.
- **F-DTC01-2 — PP metadata is flat.** All 309 PP items carry `tcSectionCode: "PP"`; placement was verified through `tcTopicCode`/`topicPath`/file agreement (309/309). A metadata-normalisation candidate for the final traceability pass — not a placement error, and no item moves.
- **F-DTC01-3 — SP-E bank coverage: 12 of 23 sections.** Sections 2, 4, 5, 8, 9, 11, 13, 14, 18, 21, 22 have no live items; the SP-E bank files are also not section-per-file (file 5 mixes six sections; sections 1.0 and 23.0 are each split across two files). The map (Guide 8) is the exam's; the gaps are the bank's. SP-E section titles beyond Guide 8's named points (23.1/23.16/23.19) rest on the bank's metadata alone — the same limitation, recorded.
- **F-DTC01-4 — REGS cosmetic splits.** Section 29.0's title differs across the bank's two REGS decks (×2 each way), and 22 Standards-section items live in `regs/CARs.json`. Item codes are correct in all cases; recorded for the Layer 4 waves' hygiene, not harmonised here.
- **F-DTC01-5 — Listing-level gap: Standards 7.0 has no R-TC home.** The listing's R-TC01–R-TC04 scope lines (§4.4) assign every REGS Standards section except 7.0 (Aircraft Registration, 2 items). This wave does not assign it silently: it is flagged for the Layer 4 production (the natural candidates are R-TC01, whose CARs Part II is registration, or R-TC04) — an owner/listing decision when those waves run. REGS 34.0 is absent from bank and guide map alike; no gap is claimed there.
- **F-DTC01-6 — Anchor sets are all draft.** Every AME set confronted across the programme is draft status; the placement verdicts rest on the metadata and the guide maps, and the sets await the owner's editorial pass. Programme-wide flag, carried.
- **N-DTC01-1 — Boundaries.** Rotary/legacy placement depth (AF 14.0/15.0, PP 41.0) → D-TC04 · REGS content → R-TC01–R-TC04 (Layer 4) · BREGS frame → R-TC05 · FAA placement → D-FAA01–03 · ANAC placement → D-ANAC01/03/04 · EASA crosswalk → D-EASA01/D-EASA02 (**blocked** until the Part-66 Appendix I map is imported — skipped in the §9 order for that reason, as the listing §10.1 requires).

## 7. Read the original

This sheet is a study summary of the **Transport Canada AME exam map (TP 14038E topic structure)** as carried in the house guides and verified against the Hangar 101 question bank. It does not replace the official study guide for your licence, and it teaches no theory — for the theory, follow each placement to its Layer 1/2 sheet and from there to the workbook chapter in the Hangar 101 Library. Read the original guide for the licence you are writing before the exam.
