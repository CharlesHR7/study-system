# D-FAA01 — ACS Architecture & Figure/Task Language

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-FAA01** (Layer 3 — assessment delta, FAA) |
| The delta is | **The architecture of the FAA mechanic written exams**: how the Airman Certification Standards (FAA-S-ACS-1) split one trade across three tests — General (AMG), Airframe (AMA), Powerplant (AMP) — where each subject lands, and the two languages the system speaks: the **task code** (area.task) that places every subject, and the **figure reference** that carries part of the real exam's questions |
| Workbook anchor | This is a placement sheet, not a theory sheet. Its anchors are: the **live bank's own ACS placement metadata** for the complete FAA bank (1,500 items: `ratingCode` / `examCode` / `faaSectionCode` / `faaSectionTitle` / `faaTopicCode` / `faaTopicTitle` / `topicPath`), swept programmatically in this wave; and the **FAA-S-ACS-1 reference every item carries**, whose area/task code is identical to the item's own placement code in 1,500 of 1,500 items. The theory behind every placement lives in the Layer-1 sheets; the values layer is D-FAA04. The ACS document itself is **not in the house corpus** — this sheet declares that (§6, F-DFAA01-1) and claims nothing from the ACS text beyond what the bank's own metadata and references demonstrate |
| Listing v2 anchors | §4.3: D-FAA01 "ACS Architecture & Figure/Task Language" · FAA · **Class D** — "AMG/AMA/AMP distribution and ACS task/figure language" |
| Class / depth | Class D · the depth is the placement itself, stated exactly: what is examined, in which test, under which code |
| Agency coverage (listing v2) | FAA: covered — the whole sheet is the FAA delta · TC: no badge claimed (the TC split is D-TC01's) · ANAC: no badge claimed (its module architecture is D-ANAC01's) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DFAA01-1 to F-DFAA01-4 in §6 |

## 2. What this sheet is — and is not

The FAA does not examine "aircraft maintenance". It examines **three separate written tests**, and the Airman Certification Standards are the map that decides which subject is asked where. A candidate who studies by subject alone — "I know electricity" — is studying blind: electricity is examined in **all three tests**, at three different depths, under three different codes (Unit 8). This sheet teaches the map itself: the three-test split, the anatomy of the code that places each subject, the weight each area carries in the bank, and the two surface languages of the system — the imperative task language of the ACS and the figure references the real exam leans on.

This sheet is **not** theory (Layer 1 teaches it, once, universally), **not** the values-and-examples layer (D-FAA04), **not** the certification regulation (Part 65's privileges and the ACS's legal frame belong to R-FAA01), and **not** a substitute for FAA-S-ACS-1: the ACS document is not in the house corpus (§6, F-DFAA01-1), so every architectural claim here is a claim about **the bank's demonstrated placement state**, verified item by item — where the ACS text itself is the authority, this sheet says so and stops.

> **Read the original.** This sheet is a study summary of a placement. The authoritative architecture source is the FAA's **Mechanic Airman Certification Standards (FAA-S-ACS-1)**; the theory behind each placement is in FAA-H-8083-30B / 31B / 32B, available in the Hangar 101 Library. Where this summary and the official ACS differ, the official ACS governs.

## 3. The architecture — the three-test split and the code

**The split** (bank census, this wave's sweep — 1,500 items, placement metadata complete on 1,500/1,500, zero inconsistencies):

| Test | Code | Items | Areas | Tasks (topics) | Share of bank |
|---|---|---|---|---|---|
| General | AMG | 400 | 10 (I–X) | 44 | 26.7% |
| Airframe | AMA | 600 | 15 (I–XV) | 54 | 40.0% |
| Powerplant | AMP | 500 | 12 (I–XII) | 39 | 33.3% |
| **Total** | | **1,500** | **37** | **137** | |

**The code anatomy.** Every item carries a three-part placement: `AMG.I.A` reads **rating . area . task** — AMG (the test), I (the area, "Regulations"), A (the task, "Mechanic Certification — Eligibility, Application and Duration"). The item's `topicPath` repeats the same two levels, and its references cite **FAA-S-ACS-1 with the identical code** — in this wave's sweep, the ACS reference's topic equals the item's own `faaTopicCode` in **1,500 of 1,500 items**. The code is therefore not decoration: it is the item's address in the ACS architecture, stated twice, consistently, everywhere.

**Area census — AMG (General), 400 items:**

| Area | Title | Items |
|---|---|---|
| AMG.I | Regulations | 50 |
| AMG.II | Mathematics and Applied Physics | 50 |
| AMG.III | Aircraft Drawings | 36 |
| AMG.IV | Aircraft Weight and Balance | 40 |
| AMG.V | Aircraft Materials, Hardware and Processes | 44 |
| AMG.VI | Fluid Lines and Fittings | 30 |
| AMG.VII | Cleaning and Corrosion Control | 34 |
| AMG.VIII | Ground Operations and Servicing | 34 |
| AMG.IX | Inspection Concepts and Techniques | 36 |
| AMG.X | Basic Electricity | 46 |

**Area census — AMA (Airframe), 600 items:**

| Area | Title | Items |
|---|---|---|
| AMA.I | Metallic Structures | 70 |
| AMA.II | Non-Metallic Structures | 55 |
| AMA.III | Flight Controls | 45 |
| AMA.IV | Airframe Inspection | 55 |
| AMA.V | Landing Gear Systems | 45 |
| AMA.VI | Hydraulic and Pneumatic Systems | 52 |
| AMA.VII | Environmental Systems | 35 |
| AMA.VIII | Aircraft Instrument Systems | 40 |
| AMA.IX | Communication and Navigation Systems | 35 |
| AMA.X | Aircraft Fuel Systems | 40 |
| AMA.XI | Aircraft Electrical Systems | 45 |
| AMA.XII | Ice and Rain Control Systems | 25 |
| AMA.XIII | Airframe Fire Protection Systems | 25 |
| AMA.XIV | Rotorcraft Fundamentals | 25 |
| AMA.XV | Water and Waste Systems | 8 |

**Area census — AMP (Powerplant), 500 items:**

| Area | Title | Items |
|---|---|---|
| AMP.I | Reciprocating Engines | 72 |
| AMP.II | Turbine Engines | 62 |
| AMP.III | Engine Inspection | 52 |
| AMP.IV | Engine Fuel and Fuel Metering Systems | 56 |
| AMP.V | Induction and Exhaust Systems | 36 |
| AMP.VI | Engine Ignition and Starting Systems | 56 |
| AMP.VII | Engine Cooling Systems | 26 |
| AMP.VIII | Engine Lubrication Systems | 36 |
| AMP.IX | Propellers | 50 |
| AMP.X | Powerplant Electrical Systems | 28 |
| AMP.XI | Auxiliary Power Units | 8 |
| AMP.XII | Engine Fire Protection Systems | 18 |

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-ACSTASKCODE** — the three-part ACS address (rating.area.task) as the FAA system's placement language: a subject is not "known" for exam purposes until its code is known, because the code states which test asks it, in which area's company, and at that area's depth. Concepts referenced without redefinition: **CON-RATINGSPLIT** (D-TC01).

## 4. Units

<details>
<summary><strong>Unit 1 — Three tests, one trade</strong> — the fact the whole delta hangs on.</summary>

- The A&P is earned through **separate written tests**: General is the common trunk, examined on its own; Airframe and Powerplant are the two ratings. There is no single "mechanic exam" in which a strong subject can carry a weak one — each test is passed or failed alone (the house exam mirror: three written tests of 100 questions, 70% to pass).
- The bank mirrors the split exactly: 400 / 600 / 500 items under AMG / AMA / AMP, with no item placed in two tests — placement unicity in this wave's sweep is 1,500/1,500 (one rating, one area, one task per item).
- Study consequence: preparation is organised **by test, then by area** — the order the code itself gives. A study plan organised by textbook chapter crosses the test boundaries silently and leaves the candidate unable to say which paper a subject will appear on.
</details>

<details>
<summary><strong>Unit 2 — Reading a code: AMG.I.A</strong> — the placement language, letter by letter.</summary>

- **First element — the rating:** AMG, AMA or AMP. It names the test paper, nothing else: the same physical subject under two codes is two different exam obligations (Unit 8).
- **Second element — the area (Roman numeral):** the ACS's own grouping of the trade — 10 areas in General, 15 in Airframe, 12 in Powerplant. Areas are the unit at which the exam's weight sits (§3 tables).
- **Third element — the task (letter):** the examinable task within the area, e.g. AMG.I.A "Mechanic Certification — Eligibility, Application and Duration". The bank carries **137 distinct tasks**: AMG 44 · AMA 54 · AMP 39, each with a uniform title everywhere it appears (zero title conflicts in the sweep) and between 4 and 20 items — no orphan task, no single-item task.
- Every item states its code three ways that agree: the metadata fields, the two-level `topicPath`, and the FAA-S-ACS-1 reference whose topic is the same code. When prep material shows a code, it is making a placement claim — and in this bank the claim is checkable, and checked.
</details>

<details>
<summary><strong>Unit 3 — General: the trunk is not a warm-up</strong> — AMG's ten areas and their weight.</summary>

- General is the **largest single-subject concentration** of the three tests relative to its size: Regulations (50) and Mathematics and Applied Physics (50) are the two joint-heaviest areas in the test, and Basic Electricity (46) and Materials, Hardware and Processes (44) follow. The trunk is weighted like an exam, not like an introduction.
- General owns subjects the ratings never re-examine: **Weight and Balance lives only here** (AMG.IV, 40 items) although it serves both ratings in practice; Drawings (AMG.III), Fluid Lines (AMG.VI), Corrosion Control (AMG.VII) and Ground Operations (AMG.VIII) are likewise General-only placements in this architecture.
- The Layer-1 sheets that ground this test are the C-family (C01–C14) — the universal core and the General test are near-coterminous, which is exactly why the listing builds the core first.
</details>

<details>
<summary><strong>Unit 4 — Airframe: the widest test</strong> — AMA's fifteen areas.</summary>

- Airframe is the broadest paper: 15 areas, 600 items, and the bank's single heaviest area — **Metallic Structures (AMA.I, 70 items)**. Structures together (I + II) are 125 items, over a fifth of the test.
- Airframe is also where the FAA puts the **systems that touch the cabin and the airframe's own services**: instruments (VIII), communication & navigation (IX), fuel (X), electrical (XI), ice & rain (XII), fire protection (XIII), environmental (VII) — the placement D-FAA03 examines in depth, including its boundary with avionics depth.
- Two areas are deliberately thin in the bank: **Water and Waste Systems (AMA.XV, 8 items)** and Rotorcraft Fundamentals (AMA.XIV, 25) — the census is stated, not padded (F-DFAA01-3).
</details>

<details>
<summary><strong>Unit 5 — Powerplant: two engine families and a long systems tail</strong> — AMP's twelve areas.</summary>

- The engine cores dominate: Reciprocating (72, the bank's heaviest AMP area) + Turbine (62) = 134 items, over a quarter of the test. Around them the systems areas — fuel & metering (56), ignition & starting (56), inspection (52), propellers (50) — carry the next weight.
- The tail is thin by census: **Auxiliary Power Units (AMP.XI, 8 items)** and Engine Fire Protection (AMP.XII, 18) close the test. As with AMA.XV, the thinness is recorded as the bank's state (F-DFAA01-3), not corrected by invention.
- Note the asymmetry with Airframe: fire protection is examined in **both** rating tests (AMA.XIII and AMP.XII) — the subject is split by system ownership, engine-side versus airframe-side, which is the ACS's consistent rule (Unit 8).
</details>

<details>
<summary><strong>Unit 6 — Task language: what the ACS says versus what the stem asks</strong> — the two registers.</summary>

- The ACS states each task as an **objective** — something the applicant must be able to do or know, in imperative register. The written test converts that objective into an **interrogative** stem. The bank's stems show the conversion plainly: the commonest openings are *What* (273), *Why* (100), *How* (86), *Which* (72) — questions **about** tasks, not performances of them.
- The sharpest case is calculation: only **6 stems** in 1,500 carry the word *calculate* — yet calculation tasks run through the ACS (weight and balance, electrical values, engine arithmetic). The bank asks them as worked problems whose stem states the givens and asks for the result, and D-FAA04 confronted that layer key by key (127 worked keys recomputed, zero mismatches). The lesson: **do not search stems for the verb** — the task's demand is in the code and the givens, not in the wording.
- Practical reading rule: when a stem seems to ask something trivial, read its code. The task title (e.g. an inspection task inside AMG.IX) states the depth the ACS expects; the stem is one sample of it.
</details>

<details>
<summary><strong>Unit 7 — Figure language: the exam's second channel</strong> — and this bank's honest state.</summary>

- In the real testing system, part of the written exam is carried by **figures** — the question names a figure and the figure carries the data. A candidate who has only read text meets a second language on test day.
- In this bank the figure perimeter is exactly **two items**: FAA-AIR-15-007 and FAA-AIR-15-008, both citing FAA-H-8083-31B figures (15-47 and 15-48, water/waste heating) and both carrying the figure **inline** in the item (the house figure support, built in the Lista A run) — so here the figure is supplied, not external.
- A false friend, named so it is not mistaken for a third case: FAA-GEN-09-031/032 use the word *figure* for the **numeral exposed on a micrometer barrel** — instrument language, not an exam figure reference. The perimeter is two, not four.
- The gap is stated plainly: the bank's figure density is far below the real exam's. That is a bank-enrichment item for the §9 FAA phase (figure items drawn from the public-domain handbooks), **not** something this placement sheet can fix by description (F-DFAA01-4).
</details>

<details>
<summary><strong>Unit 8 — One subject, several codes</strong> — the split-by-ownership rule.</summary>

- **Electricity is examined three times**: as fundamentals in General (AMG.X Basic Electricity, 46), as airframe systems in AMA.XI Aircraft Electrical Systems (45), and as engine systems in AMP.X Powerplant Electrical Systems (28). Same physics, three depths: principle → installation → engine application. The Layer-1 home is C10 + V07; the TC depth extension is D-TC02; the FAA placement is this unit.
- **Fire protection twice** (AMA.XIII airframe-side, AMP.XII engine-side), **inspection twice** (AMG.IX concepts, AMP.III engine inspection — plus AMA.IV airframe inspection: three inspection placements, each scoped to its test's systems).
- The rule the ACS applies: **a subject is placed with the system that owns it**, and the common trunk keeps only what no single rating owns (mathematics, drawings, weight & balance, corrosion, ground operations). Reading any subject's code therefore tells you the angle from which it will be asked.
</details>

<details>
<summary><strong>Unit 9 — Depth profile of the bank against the map</strong> — difficulty and coverage evenness.</summary>

- Difficulty census across the 1,500: **L1 ×592 · L2 ×602 · L3 ×306** — a middle-weighted bank, with the top band a fifth of the whole; no area in §3 is carried by a single difficulty level.
- Coverage evenness: 137 tasks, 4–20 items each, titles uniform, metadata complete on every field the placement uses (rating, exam, section, topic, topicPath, references — 0 missing in 1,500). The architecture's weak points are not structural; they are the two thin areas (Unit 4/5) and the figure perimeter (Unit 7).
- The `status` field is uniform (`draft`) across all 1,500 FAA items — and equally uniform in the AME family's live files — so it carries **no placement signal** and this sheet draws no conclusion from it (F-DFAA01-2).
</details>

<details>
<summary><strong>Unit 10 — Exam traps of this architecture</strong> — where candidates lose marks the map holds.</summary>

- **Treating General as optional or easy**: it is a separate, weighted test — Regulations + Mathematics alone are 100 of its 400 bank items, and it is the only home of weight & balance.
- **Assuming a subject lives in one test**: electricity (×3), fire protection (×2), inspection (×3) — answering an AMA.XI question with AMG.X depth (principles when installation is asked) is the architecture's own trap.
- **Ignoring the code in prep material**: the code states the owning test and the expected angle; a fact learned under the wrong code is learned at the wrong depth.
- **Meeting figures unprepared**: the real exam's figure channel (Unit 7) rewards candidates who practise reading data off a drawing or chart, not only off a stem.
- **Confusing the barrel "figure" with an exam figure** (FAA-GEN-09-031/032): the micrometer's exposed numeral is a reading, not a reference — a small trap, and a real one in the Inspection area.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| Three tests AMG/AMA/AMP with 400/600/500 items, 10/15/12 areas, 44/54/39 tasks | The bank files `data/faa-general/`, `data/faa-airframe/`, `data/faa-powerplant/` — this wave's programmatic sweep (`~/workspace/.scratch/dfaa01/sweep.py`) |
| Placement metadata complete and consistent (prefix chains, topicPath, uniform titles, 0 inconsistencies in 1,500) | Same sweep: field-completeness and consistency checks per item |
| Every item cites FAA-S-ACS-1 with its own topic code (1,500/1,500) | Same sweep: references census and code-equality check |
| Area titles and item counts in §3 | The items' `faaSectionCode` / `faaSectionTitle` fields, same sweep |
| Figure perimeter = 2 (FAA-AIR-15-007/008, 31B Figs. 15-47/15-48, figure carried inline) | Same sweep (figure field + figure-language scan) and the Lista A figure-support record |
| Micrometer "figure" is the barrel numeral (FAA-GEN-09-031/032) | The two items' stems, read in full this wave |
| Stem-register census (What 273 · Why 100 · How 86 · Which 72; *calculate* ×6) | Same sweep: stem first-word and keyword counts |
| Difficulty census L1 592 · L2 602 · L3 306; items per task 4–20 | The items' `difficulty` and `faaTopicCode` fields, same sweep |
| Worked-key layer already confronted (127 W keys, zero mismatches) | Wave 47 confrontation (`producao/confronto-faa-handbook-values-worked-examples.md`) |
| Listing mandate for this sheet | Listing v2 §4.3 (D-FAA01 line) and §9 wave 6 |

## 6. Coverage & fidelity flags

- **F-DFAA01-1 — FAA-S-ACS-1 not in the local corpus**: the ACS document itself was not read in this wave (no copy exists in the house corpus). The architecture taught here rests on the bank's own placement metadata and on the ACS references the items carry — two independent carriers that agree everywhere they can be checked against each other (1,500/1,500 code-identical). Titles of areas and tasks are the bank's metadata titles, concordant with the ACS locators the items cite; they are not quotations of the ACS text. Importing FAA-S-ACS-1 is a named-source candidate for the §9 enrichment phase, exactly as TP 14038E is for the TC deltas (F-DTC01-1 precedent).
- **F-DFAA01-2 — the `status` field carries no signal**: all 1,500 FAA items read `status: "draft"`, and the AME family's live files read the same — the field is a house-wide data default, not a per-family validation mark. This sheet records the fact so no later wave misreads it as a D-TC04-style draft perimeter (there, draft status was set-specific and paired with a validation provenance note; no such pairing exists here).
- **F-DFAA01-3 — two thin areas**: AMA.XV Water and Waste Systems (8 items) and AMP.XI Auxiliary Power Units (8 items) are the bank's thinnest areas. The census is stated as the bank's state; whether the ACS weights these areas as lightly is a claim about the ACS document, which F-DFAA01-1 places outside this wave's evidence — flagged for the final traceability pass, not harmonised.
- **F-DFAA01-4 — the figure perimeter**: exactly 2 figure items in 1,500, against a real exam that leans on figures as a second channel. The sheet teaches the placement honestly (Unit 7) and registers figure-item enrichment — drawn from the public-domain handbooks, per the house visual-sourcing rule — as a §9 FAA-phase candidate. Not filled, not disguised.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DFAA01-1 — the ACS text is outside the corpus; every census figure in §3 was recomputed from the bank files by this wave's sweep, and every inherited tally was re-read from its source report). *Curricular:* PASS (scope is exactly the listing's §4.3 line — distribution + task/figure language; the zoom into Airframe's systems placement is left to D-FAA03, and General's trunk role to D-FAA02, as the listing orders them). *Examiner:* PASS (placement unicity verified item by item in the companion confrontation: 1,500/1,500 items sit in exactly one test, one area, one task, with the ACS reference stating the same address). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a placement; it replaces nothing. The architecture authority is the **FAA Mechanic Airman Certification Standards (FAA-S-ACS-1)** — read it in the original for the authoritative area and task text. The theory and values behind the placements are in **FAA-H-8083-30B** (General), **FAA-H-8083-31B** (Airframe) and **FAA-H-8083-32B** (Powerplant), available in the Hangar 101 Library and taught in the Layer-1 sheets and D-FAA04. The certification frame the ACS hangs on — who may test, and what the certificate allows — is **14 CFR Part 65**, confronted in sheet R-FAA01.
