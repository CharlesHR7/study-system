# D-TC04 — TC Rotary-Wing & Legacy-Topic Placement

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-TC04** (Layer 3 — assessment delta, TC) |
| The delta is | **Placement and depth of Airframe 14.0–15.0**: the two rotary-wing sections inside Transport Canada's Licence M Airframe exam — where they sit, how their subtopics split, how deep the bank's sets actually go, and the honest reading of the legacy topics they carry |
| Workbook anchor | This is a placement sheet, not a theory sheet. Its anchors are: the **TP 14038E topic maps as carried in the house guides** (`compass-qualidade/aprofundamento-resumos.md`, Airframe guide map paragraphs for 14.0 and 15.0); the **live bank's own placement metadata** for the complete AF-140 (32 items) and AF-150 (15 items) sets; and, for the depth reading, the rotary-wing block of **FAA-H-8083-31B, Chapter 2 — Aerodynamics, Aircraft Assembly, & Rigging** (the A08 sheet's workbook), confronted item by item in wave 19 and in the owner's-source run that followed it. The theory itself lives in **A08** — this sheet teaches the placement and invents no theory |
| Listing v2 anchors | §4.3: D-TC04 "TC Rotary-Wing & Legacy-Topic Placement" · TC · **Class D** — "Placement/depth of Airframe 14.0–15.0 and honest reading of legacy topics" |
| Class / depth | Class D · the depth is the placement itself, stated exactly: what is examined, where, and on what grounding |
| Agency coverage (listing v2) | TC: covered — the whole sheet is the TC delta · FAA: no badge claimed (FAA rotorcraft placement belongs to the AMA frame, D-FAA03's territory) · ANAC: no badge claimed (the listing holds ANAC rotary-wing applicability open — A08 claims no ANAC badge either) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DTC04-1 to F-DTC04-6 in §6 |

## 2. What this sheet is — and is not

D-TC01 drew the whole TC map. This sheet zooms into the map's one anomaly: **a fixed-wing licence that examines helicopters**. Two of the twenty M Airframe sections — 14.0 Fundamentals of Rotary-Wing Aircraft and 15.0 Rotary Wing Controls & Rigging — are rotary-wing, and they behave unlike every other section in the exam:

- Their bank sets are **course-depth flashcard conversions in draft status**, not live items built on the workbook (wave 19's structural finding, §0 of its confrontation report).
- Their grounding is **split in two**: 27 of the 47 items are grounded in the FAA workbook (31B Chapter 2, rotary block); the other 20 are grounded only in the course lineage the sets were converted from — verified item by item against the owner's delivered sources (Jeppesen — Helicopter Maintenance and the owner's own compiled questions document) after the owner testified the questions appeared in recent TC exams, including his own.
- Several of their topics are **legacy topics** in the precise sense this sheet defines (§3): retained in the exam map and, per the owner's testimony, still examined — but taught at a depth the foundation workbook does not reach.

This sheet is **not** rotary-wing theory (that is A08), **not** a substitute for TP 14038E (the TP document is not in the house corpus — §6, F-DTC04-1), and **not** a claim that the draft sets are live exam preparation: their status is stated wherever it matters (Unit 7).

> **Read the original.** This sheet is a study summary of a placement. The authoritative scope source is Transport Canada's TP 14038E study guide; the rotary-wing theory behind the placement is FAA-H-8083-31B Chapter 2 (rotary-wing block), available in the Hangar 101 Library, and every actual rigging, tracking or balancing job is performed to the helicopter manufacturer's maintenance manual. Where this summary and the official guide differ, the official guide governs.

## 3. The placement — where 14.0 and 15.0 sit, and how they split

**In the M Airframe exam** (D-TC01 §3): sections run 11.0–30.0. The rotary pair sits early, between 13.0 Flight Controls & Rigging (A07) and 16.0 Sheet Metal (A02) — two sections of twenty, the exam's only helicopter territory. No other TC exam carries rotary-wing: not SP-M, not Powerplant, not S, not E.

**Airframe 14.0 — Fundamentals of Rotary-Wing Aircraft** (bank set AF-140, 32 items, all `status: draft`). Subtopic census from the items' own placement metadata (`tcTopicCode` / `topicPath`):

| Subtopic (bank metadata title) | Items | Share | Primary grounding |
|---|---|---|---|
| 14.1 Rotary-wing aircraft — theory of flight | 12 (AF-140-001…012) | 37.5% | 31B Ch. 2 rotary block; ETL item grounded in the course lineage (Unit 8) |
| 14.2 Types of rotor systems — characteristics, components, inspection and construction | 8 (AF-140-013…020) | 25% | Split: rotor-system types in the workbook; construction/phenomena items in the course lineage |
| 14.4 Vibration analysis — theory and application | 4 (AF-140-021…024) | 12.5% | 1/rev signature in the workbook; diagnostic-tuning items in the course lineage |
| 14.5 Power train — transmissions and clutches — theory and operation | 6 (AF-140-025…030) | 18.75% | Freewheeling mechanism in the workbook; brake/reduction items split |
| 14.6 Auto rotation — theory and application | 2 (AF-140-031…032) | 6.25% | Workbook for the flight side; 032's key in the course lineage, its explanation partially (Unit 10) |
| **14.3 — no bank items** | **0** | — | **Gap flagged, never filled (§6, F-DTC04-2)** |

**Airframe 15.0 — Rotary Wing Controls & Rigging** (bank set AF-150, 15 items, all `status: draft`):

| Subtopic (bank metadata title) | Items | Share | Primary grounding |
|---|---|---|---|
| 15.1 Flight control system rigging — theory and application | 8 (AF-150-001…005, 009…011) | 53% | Swashplate/collective doctrine in the workbook; pitch-link bearings and artificial feel in the course lineage |
| 15.2 Rotor tracking/balancing — theory and application | 5 (AF-150-006…008, 012, 013) | 33% | Tip-path doctrine and Vibrex kit in the workbook; chordwise alignment in the course lineage |
| 15.3 Gearboxes and drive shaft system — theory and application | 2 (AF-150-014, 015) | 13% | Chip detectors in the workbook; shaft supports/couplings in the course lineage |

**The grounding census (current bank state, verified by this wave's sweep):** of the 47 items, **27 carry an FAA-H-8083-31B reference** (AF-140 ×16, AF-150 ×11 — exactly wave 19's CONFERE set) and **20 carry a Jeppesen — Helicopter Maintenance reference** (AF-140 ×16, AF-150 ×4 — the 19 wave-19 SEM LASTRO items plus AF-140-007, reattributed after the owner's-source verification and his decision on the ETL item). Placement metadata is complete on 47/47: `ratingCode: M`, `examCode: AF`, section code equal to the file, topic prefix equal to the section, `topicPath` consistent, and a `[A08]` sheetIds leg on every item (AF-140-013 also carries `[A01]`).

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-LEGACYTOPIC** — a subject the exam map retains and the authority still examines, whose examinable depth lives in course and type material rather than in the foundation workbook: the map placement is current, the workbook support is partial, and both facts must be taught together or the student is misled in one direction or the other. Concepts referenced without redefinition: **CON-RATINGSPLIT** (D-TC01).

## 4. Units

<details>
<summary><strong>Unit 1 — The placement: two helicopter sections inside a fixed-wing licence</strong> — the fact the whole delta hangs on.</summary>

- The M licence is a fixed-wing licence in its weight: eighteen of its twenty Airframe sections are aeroplane territory. Sections 14.0 and 15.0 are the exception — Transport Canada examines rotary-wing fundamentals and rotary-wing controls & rigging of every M candidate, helicopter endorsement or not.
- The Airframe guide's map paragraphs state the expected depth plainly: 14.0 expects *the fundamentals* — what the rotor system does and why torque reaction must be countered; 15.0 turns on the collective-versus-cyclic distinction and on rigging as tracking and balance, not only control travel.
- Placement consequence: a student cannot skip the pair as "not my aircraft". Two sections of twenty is a tenth of the Airframe paper's map — and, per the owner's testimony, the questions are not historical: they appeared in recent TC exams, his own included (testimony recorded as testimony, §6 F-DTC04-5).
</details>

<details>
<summary><strong>Unit 2 — 14.0's internal split: theory first, then systems, then the two diagnostic topics</strong> — how the 32 items distribute.</summary>

- **14.1 Theory of flight (12 items)** is the largest block: dissymmetry of lift, precession, Coriolis, coning, transverse flow, translational lift, torque, blade twist, pedals by rotation sense. This is A08 units 8.3–8.8 territory, and it is where the section's workbook grounding is densest.
- **14.2 Rotor systems (8 items)**: the three head types and their hinges are workbook material; the block's second half — underslinging, mast bumping, ground resonance, blade construction, elastomeric bearing ratings — is course lineage (Unit 9).
- **14.4 Vibration analysis (4 items)** and **14.5 Power train (6 items)** are the applied blocks: vibration signatures and the freewheeling/transmission chain. **14.6 Autorotation (2 items)** closes the section with the smallest block — and its most contested item (Unit 10).
- The split itself is the study order: theory (14.1) unlocks systems (14.2), which unlock the diagnostics (14.4–14.6).
</details>

<details>
<summary><strong>Unit 3 — 15.0's internal split: rigging carries the section</strong> — controls, tracking, drivetrain hardware.</summary>

- **15.1 Flight control system rigging (8 of 15 items)** dominates: collective and cyclic function, the swashplate mechanism, rigging checks and stop sequencing. The Airframe guide's exam angle — collective changes all blades together, cyclic changes them around the cycle — is this block's spine.
- **15.2 Rotor tracking/balancing (5 items)**: tip-path purpose, pitch-link correction, the Vibrex/Strobex kit, mass imbalance versus track. **15.3 Gearboxes and drive shafts (2 items)**: chip detectors and the tail-rotor drive line.
- Note the seam with 14.0: a vibration *symptom* is examined in 14.4, its *correction* in 15.2. The same phenomenon is split across the two sections by the map — symptom in Fundamentals, remedy in Controls & Rigging.
</details>

<details>
<summary><strong>Unit 4 — The missing 14.3</strong> — a gap stated, not filled.</summary>

- The bank's 14.0 items carry subtopics 14.1, 14.2, 14.4, 14.5 and 14.6. **No item sits under 14.3**, and no source in the house corpus names what 14.3 is: the TP 14038E document is not in the corpus (F-DTC04-1), the Airframe guide's map paragraph names the section, not its subtopics, and the workbook has no TC numbering.
- This sheet therefore does not name 14.3, does not guess its subject, and does not treat the five present subtopics as the whole of 14.0. If 14.3 carries examinable content, it is a coverage gap for the final traceability pass — flagged here, exactly as the listing's own Standards 7.0 gap was flagged in D-TC01 (F-DTC01-5).
</details>

<details>
<summary><strong>Unit 5 — Depth: a fundamentals map carrying course-depth sets</strong> — the inversion at the centre of this delta.</summary>

- Read the map and you expect fundamentals depth: the guide's 14.0 paragraph asks for torque reaction and the anti-torque function as "the irreducible core". Read the bank's sets and you find **type-course depth**: elastomeric bearing load ratings, stabilizer-bar damper tuning, chordwise balance behaviour across the RPM range — the register of the TCA AME Airframe II — Helicopters course the flashcards were converted from (provenance note carried on every item).
- The depth numbers agree with that reading: item difficulty runs L1 ×19, L2 ×18, L3 ×10 across the 47 — a third of the sets sit at the bank's middle difficulty and a fifth at its top, which is not a fundamentals profile.
- The honest teaching: **the placement is fundamentals; the preparation cannot be.** A08 teaches the workbook's fundamentals completely; the course-depth layer is named in Unit 9 so the student knows it exists and knows the workbook will not cover it.
</details>

<details>
<summary><strong>Unit 6 — The grounding split: 27 workbook items, 20 course-lineage items</strong> — and how to study each half.</summary>

- **The 27** (AF-140 ×16, AF-150 ×11) cite FAA-H-8083-31B and were verified verbatim or in substance against Chapter 2's rotary block in wave 19 (CONFERE 27). Study route: A08 → the workbook chapter.
- **The 20** (AF-140 ×16, AF-150 ×4) cite Jeppesen — Helicopter Maintenance. Wave 19 found no grounding for them in the workbook (SEM LASTRO 19, plus the ETL divergence); the owner's-source run then verified **19 keys in full and 1 key with a partial explanation** against the delivered sources — zero not found, zero contradicted. Study route: the topics are named in Unit 9; the house does not reproduce the commercial text (copyright — verification and citation only, as the owner's-source report records).
- A reference on an item in these sets therefore tells you which world the item lives in. That is deliberate: the reattribution (applied, commits `1bb594a`/`13ea180`) replaced generic locators with the exact source of each item, so the split is visible in the bank itself, not only in this sheet.
</details>

<details>
<summary><strong>Unit 7 — Draft status: what these sets are today</strong> — stated without disguise.</summary>

- All 47 items carry `status: "draft"` and the provenance note *"Converted from the student's own study flashcards (TCA AME Airframe II — Helicopters). Draft for in-app validation."* They are **not live bank items**: the live AME bank contains no rotary-wing item today (wave 19 verified this by content sweep; D-TC01's census of the 1,441 live items agrees — the AF live sets run 110–300 with 140/150 present only as these drafts in their files).
- Placement verdicts in this wave's confrontation therefore describe the **draft sets' metadata** — where the items will sit when validated — not live behaviour.
- What draft status does not mean: unexamined. The sets have passed two full confrontations (workbook, then owner's sources) and one owner decision; what they await is the in-app validation the house applies to converted decks, not a first review.
</details>

<details>
<summary><strong>Unit 8 — The ETL register: the one source-against-source divergence</strong> — AF-140-007, decided, kept visible.</summary>

- The item asks the speed at which effective translational lift is noticed. The workbook (31B Ch. 2, rotary block) prints **"about 16–24 knots"**. The item's key prints **"15 to 20 mph"** — which is the Jeppesen text verbatim (Chapter II) and the owner's course document twice over.
- These are not the same band in different units: 15–20 mph ≈ 13–17 kt, below the workbook's band. Wave 19 recorded it as the sets' only DIVERGE; the owner's-source run confirmed the key against its own lineage; **the owner decided (Dec 1, 2026) to keep the Jeppesen key**, and the bank file stands byte-identical to that decision.
- A08 teaches the workbook band (16–24 kt) and records this divergence as its trap. The lesson generalises: in these two sections, **the unit register is itself a lineage marker** — mph belongs to the course text, knots to the FAA workbook — and a candidate must know which source a question is speaking.
</details>

<details>
<summary><strong>Unit 9 — The legacy topics, named</strong> — what the workbook does not teach and the exam still asks.</summary>

- **Mast bumping** (AF-140-017) — the teetering head's classic hazard; the workbook never names it. **Ground resonance** (AF-140-018) — named nowhere in the chapter's frequency-classed vibration section. **Underslinging** (AF-140-016) — the semirigid geometry the workbook describes in two sentences without the term.
- **Elastomeric bearing ratings** (AF-140-020), **stabilizer-bar damper tuning** (AF-140-024), **lead-lag damper symptoms** (AF-140-023), **chordwise balance behaviour** (AF-140-022, AF-150-007), **blade skin construction** (AF-140-019), **rotor brake placement** (AF-140-027), **main-rotor mast load cases** (AF-140-028), **the free-turbine twist grip's gas-generator function** (AF-140-030), **pitch-link spherical bearings** (AF-150-003), **artificial feel / gradient units** (AF-150-005), **tail-rotor shaft supports and flexible couplings** (AF-150-015), **blade twist as a defined term** (AF-140-009), **stabilizer airfoil form** (AF-140-010), **transverse-flow mechanism** (AF-140-006).
- Every topic in this unit is grounded in the course lineage (Unit 6) — verified there, absent here in the workbook. Under the fidelity law this sheet names them and claims nothing more about them; A08 flags the same perimeter as its SEM LASTRO register. They are the priority list for any future named-source import (§9 enrichment phase), exactly as the GPWS and data-bus gaps were registered in the Avionics waves.
</details>

<details>
<summary><strong>Unit 10 — The one partial item: AF-140-032</strong> — confirmed key, open explanation.</summary>

- AF-140-032 (14.6, autorotation) is the single item in the 47 whose grounding is **partial**: the owner's-source run confirmed its key in full, but the explanation's mechanism — a residual *friction* torque in the drivetrain during autorotation — is supported only in part: the Jeppesen text supports a *change in torque effect* in autorotation and does not name drivetrain friction, and the workbook's autorotation passage does not carry the mechanism either.
- The item stands as applied (reference reattributed to its confirmed source; content untouched). Whether the explanation's wording stays as course elaboration or is aligned is **the owner's content call — still open**, carried by this sheet without resolution (F-DTC04-4). It is the only open content question in the two sections.
</details>

<details>
<summary><strong>Unit 11 — Exam traps of this placement</strong> — where candidates lose the marks these sections hold.</summary>

- **Collective versus cyclic** (15.1): together versus around-the-cycle — the guide's named distinction, and the stem of AF-150-001/002. Any 15.0 question returns to it.
- **Pedal sense follows rotation sense** (14.1): left pedal for the American (counterclockwise) design, right for the European — AF-140-011/012 are a mirrored pair; answering from habit instead of from the stated rotation loses both.
- **The 90° rule lives in 14.1, not 15.0**: precession is theory of flight (AF-140-003), even though its application is the cyclic — the map files the principle under Fundamentals and the mechanism under Controls.
- **Symptom versus correction**: a 1/rev vertical signature is diagnosed in 14.4 (AF-140-021) and corrected in 15.2 (AF-150-012/013) — the sections split the same event, and confusing which half a question asks is the placement's own trap.
- **Unit register** (Unit 8): mph in a stem signals the course lineage; knots signal the workbook. The ETL item is the standing example.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| Sections 14.0/15.0 exist in the M Airframe exam, with these titles and this expected depth | House Airframe guide map paragraphs (`aprofundamento-resumos.md`, "14.0 Fundamentals of Rotary-Wing Aircraft (map)" / "15.0 Rotary-Wing Controls and Rigging (map)"); D-TC01 §3 (the full split) |
| Subtopic titles and the item census per subtopic | The items' own placement metadata (`tcTopicCode`, `tcTopicTitle`, `topicPath`) in `data/m/airframe/14.json` and `15.json` — this wave's programmatic sweep (`~/workspace/.scratch/dtc04/sweep.py`) |
| All 47 items draft; provenance note text | The items' `status` and provenance fields, same sweep; wave 19 confrontation §0 |
| Workbook grounding of the 27; course-lineage grounding of the 20 | Wave 19 confrontation (`producao/confronto-rotary-wing.md`: CONFERE 27 · DIVERGE 1 · SEM LASTRO 19) and the owner's-source confrontation (`producao/confronto-rotary-wing-fontes.md`: 20 checked → LASTRO CONFIRMADO 19 · LASTRO PARCIAL 1 · NÃO ENCONTRADO 0 · CONTRADIZ 0) |
| ETL bands (16–24 kt workbook; 15–20 mph key) and the owner's decision | Wave 19 D-A08-01; owner's-source report §1; application report `producao/aplicacao-rotary-fontes-relatorio.md` (commits `1bb594a` + `13ea180`; 14.json byte-identical to the pre-decision backup) |
| AF-140-032 partial grounding | Owner's-source report (AF-140-032 entry: key confirmed, explanation mechanism partial) |
| Difficulty census (L1 ×19 · L2 ×18 · L3 ×10) | The items' `difficulty` fields, same sweep |

## 6. Coverage & fidelity flags

- **F-DTC04-1 — TP 14038E not in the local corpus** (inherited from F-DTC01-1): section titles and expected depth rest on the house guides' maps plus the bank's metadata, concordant everywhere they can be checked against each other; the subtopic titles are the bank's own metadata titles, not quotations of the TP text.
- **F-DTC04-2 — the 14.3 gap**: no bank item sits under subtopic 14.3 and no corpus source names it. Not filled, not guessed (Unit 4). Carried to the final traceability pass as a possible coverage gap.
- **F-DTC04-3 — draft perimeter**: every verdict in the companion confrontation is a verdict about draft sets. If the sets' status changes at in-app validation, the placement census must be re-run, not assumed.
- **F-DTC04-4 — AF-140-032's explanation wording** remains the owner's open content call (Unit 10). This sheet records it; it does not settle it.
- **F-DTC04-5 — the owner's testimony** (the sets' questions appeared in recent TC exams, including his own) is recorded as testimony. It is consistent with the verified course lineage of the material, but it is not independently verifiable from the corpus, and the sheet's claims are worded accordingly.
- **F-DTC04-6 — the commercial-source boundary**: the 20 course-lineage items rest on a commercial text (Jeppesen — Helicopter Maintenance) that the house holds for verification and citation only. This sheet names its topics and cites the book as the items' source; it reproduces none of its text, and no sheet in the programme may.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DTC04-1, F-DTC04-6 — every census figure in §3 was recomputed from the bank files by this wave's sweep; every historical tally was re-read from the wave-19 and owner's-source reports, not carried from memory). *Curricular:* PASS (scope is exactly the listing's §4.3 line; the 14.3 gap is the listing's perimeter meeting the corpus's limit, flagged rather than papered over). *Examiner:* PASS (placement unicity verified item by item in the companion confrontation: 47/47 items sit in exactly one exam, one section, one subtopic, with one theory home — A08). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a placement; it replaces nothing. The scope authority is **Transport Canada TP 14038E** (the M licence Airframe study guide). The theory home of both sections is **FAA-H-8083-31B, Chapter 2 — Aerodynamics, Aircraft Assembly, & Rigging** (rotary-wing block), taught in sheet **A08** and available in the Hangar 101 Library. The course-lineage items cite **Jeppesen — Helicopter Maintenance** in the bank itself; that book is a commercial text — consult it in the original if you hold it. And every real rigging, tracking or balancing task is performed to the **helicopter manufacturer's maintenance manual**, never to a summary.
