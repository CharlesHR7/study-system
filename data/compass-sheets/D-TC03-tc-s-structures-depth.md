# D-TC03 — TC-S Structures Depth

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-TC03** (Layer 2 — technical extension, TC) |
| Extends | **A01** (Aircraft Structures, 31B Ch. 1) and **A02** (Sheet Metal, Riveting & Metal Structural Repair, 31B Ch. 4 + AC Ch. 4) — this sheet re-reads the two structures workbooks at the depth the Canadian **Licence S** map (TP 14038E, Standard Practices — Structures, SP-S) demands |
| Workbook anchor | **FAA-H-8083-31B, Chapter 1 — Aircraft Structures** and **Chapter 4 — Aircraft Metal Structural Repair**, read together at S depth (load-path spans, construction and load-sharing spans, damage classification spans) |
| Declared co-source | **AC 43.13-1B, Chapter 4, Section 4** — ¶4-38 (transfer of stresses), ¶4-50 (structural members; the repair load-path rule), ¶4-52 (stressed-skin repair data) — the same declared co-source A01/A02 already rest on, verified verbatim in waves 12/13 and re-verified for this sheet. No other co-source is used. |
| Listing v2 anchors | TC SP-S map (depth points named in the listing: **load path · design philosophies · technical repair classification**); bank anchors SP-S 2.0 / 11.0 / 12.0, Airframe 12.0 / 16.0 |
| Class / depth | Class B · L2–3 |
| Agency coverage (listing v2) | TC: covered for the spans demonstrated in §3 (one SP-S depth point is a flagged gap — safe-life, §6) · FAA: no badge claimed (Layer-2 TC extension; the FAA badge for this theory lives on A01/A02) · ANAC: no badge claimed · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA badge is claimed) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DTC03-1 to F-DTC03-5 in §6 |

## 2. What this sheet is — and is not

A01 teaches the airframe once, at the depth the M licence's Airframe 12.0 map demands: the five stresses, the construction types, the members, the damage logic. A02 teaches the metal repair craft: rivets, layout mathematics, the damage glossary, the four classes. The Canadian S licence examines the same structure **as a load-carrying system to be classified and judged**: how stresses flow through it and through a repair, what happens by design when a member fails, and how damage is technically classified before anyone picks up a drill. This sheet is that second reading. It does not re-teach A01's construction catalogue or A02's rivet craft; it takes the load-path, philosophy and classification spans of the two chapters — with their declared AC layer — at full depth.

It is **not** a repair-procedure sheet (that is A02), not an inspection-method sheet (C07/C12), and not a regulation sheet: the formal Canadian definitions of *major repair* and *primary structure* live in the CARs and belong to the R-TC sheets. This sheet teaches the **technical** classification the S technician applies before the regulatory paperwork begins.

Three honest findings stand at the door, and §6 flags each: the workbooks **never name safe-life** (searched in full — Chapter 1, Chapter 4, the AC chapter, and the 30B in wave 12); they **never use the term "damage tolerance"** either, although Chapter 1 teaches its idea in so many words; and the phrase **"load path" itself occurs zero times** — the workbook's own language is stresses *flowing* through a *continuous path* and *entering, sustaining and returning* through a repair. Nothing was invented to fill any of these (owner's fidelity law).

> **Read the original.** This sheet is a study summary. The complete, authoritative texts are FAA-H-8083-31B, Chapters 1 and 4, and AC 43.13-1B, Chapter 4, available in the Hangar 101 Library. Where this summary and the handbooks differ, the handbooks govern — always study the original chapters before the exam.

## 3. The structures corpus read at S depth — the spans and their state

| SP-S depth point (listing v2) | Source span | State |
|---|---|---|
| Load path — stresses flowing (TP SP-S 11.0) | AC ¶4-38 "Transfer of Stresses Within a Structure"; AC ¶4-50a member-loading table; 31B Ch. 1 stress and member spans | **Demonstrated** — Units 1–3 |
| Load path — the repair rule (SP-S 11.0/13.0) | AC ¶4-50b (enter–sustain–return; equal, not stronger or stiffer); AC ¶4-37b (a too-strong joint creates stress risers) | **Demonstrated** — Unit 4 |
| Criticality — concentrated loads, primary structure (SP-S 2.0/11.0) | AC ¶4-50a (complex stresses, sometimes in three dimensions); 31B Ch. 1 primary-load spans | **Demonstrated** — Unit 5 |
| Design philosophy — fail-safe (SP-S 2.0) | 31B Ch. 1: "Fail-safe means that should one member of a complex structure fail, some other part of the structure assumes the load of the failed member and permits continued operation"; the two-section fail-safe spar; "no single piece is failure critical" | **Demonstrated** — Unit 6 |
| Design philosophy — damage tolerance (SP-S 2.0) | The **idea** is in Ch. 1 (a semimonocoque "may withstand considerable damage and still be strong enough to hold together"); the **term** occurs 0 times in Ch. 1, Ch. 4 and the AC chapter | **Demonstrated as an idea; term flagged** — Unit 7 (F-DTC03-3) |
| Design philosophy — safe-life (SP-S 2.0) | *No span* — "safe-life" and "safe life" occur **0 times** in Ch. 1, Ch. 4, AC Ch. 4 (and in the 30B, searched in wave 12) | **Gap in the corpus** — Unit 8 teaches the boundary (F-DTC03-2) |
| Compression members — buckling (Airframe 16.0) | Ch. 1 names buckling only in the skin/stringer context; Ch. 4 only in forming and rivet contexts; the general column rule is stated in neither | **Partial — thin ground, recorded** — Unit 9 (F-DTC03-5) |
| Repair classification — allowable damage first (SP-S 12.0) | 31B Ch. 4: "Remember to consult the SRM for specific aircraft to obtain the maximum allowable damage that may be repaired and the suggested method for accomplishing the repair"; Ch. 1 manufacturer-data rule | **Demonstrated** — Unit 10 |
| Repair classification — the four classes (SP-S 12.0) | 31B Ch. 4, "Classification of Damage" (produced in full in A02 Unit 2.17) | **Demonstrated** — Unit 11 |
| Repair classification — beyond limits, approved data (SP-S 11.0/12.0) | AC ¶4-52 (extensive stressed-skin repairs to FAA-approved manufacturer data); AC ¶6-113a disposition layer via C06 | **Demonstrated** — Unit 12 |
| Repair classification — major repair (SP-S 12.0) | 31B Ch. 4: AC data "generally pertain to minor repairs" and serve major repairs only as a basis for approval; the formal CAR definition is **not** in these workbooks | **Demonstrated as a technical class; regulatory definition out of scope** — Unit 13 |

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-ALLOWABLEDAMAGE** — the manufacturer's published limits for a specific structure, consulted before any repair decision: damage within them may remain or be blended out; damage beyond them must be repaired or the part replaced. **CON-DAMAGETOLERANCE** — the design idea that structure is built and inspected so that damage can exist, be found, and be carried safely until it is found; Chapter 1 teaches the idea ("no single piece is failure critical… may withstand considerable damage") without ever printing the term — the term is the map's and the bank's, recorded as such. Concepts referenced without redefinition: **CON-LOAD-PATH**, **CON-FAIL-SAFE**, **CON-PRIMARY-STRUCTURE**, **CON-DAMAGE-LOGIC** (all A01), **CON-DAMAGE-CLASS** (A02), **CON-SEMIMONOCOQUE** (A01).

## 4. Units

<details>
<summary><strong>Unit 1 — The continuous path: stresses flow, and the path must not break</strong> — AC ¶4-38, the load-path doctrine in the workbook's own words.</summary>

- *"An aircraft structure must be designed in such a way that it will accept all of the stresses imposed upon it by the flight and ground loads without any permanent deformation. Any repair made must accept the stresses, carry them across the repair, and then transfer them back into the original structure."*
- *"These stresses are considered as flowing through the structure, so there must be a continuous path for them, with no abrupt changes in cross-sectional areas along the way."* An abrupt change under cyclic loading *"will result in stress concentration that may induce fatigue cracking and eventual failure"* — and the paragraph's smallest example is the largest lesson: *"A scratch or gouge in the surface of a highly-stressed piece of metal will cause a stress concentration at the point of damage."*
- Inside a multirow lap joint the flow is not shared equally: each row transfers the maximum it can without rivet shear failure, which is why stacked doublers are sized row by row (¶4-38a/b). The listing calls all of this the **load path**; the workbook never uses that phrase (F-DTC03-4) — the doctrine is identical, the words are the AC's.
</details>

<details>
<summary><strong>Unit 2 — Who carries what: the member-loading table</strong> — AC ¶4-50a read as a classification instrument, not a list.</summary>

- **Longerons and stringers** are *"designed to carry principally axial loads, but are sometimes required to carry side loads and bending moments, as when they frame cutouts"* (confrontation, ST-110-003). **Truss members** carry *"axial (tension and compression) loads applied to their ends only"* (ST-110-005) — a side load at mid-span is a load the member was never designed for.
- **Frame members** carry side loads and bending in addition to axial loads; **beam members** carry large side loads and bending; **beam-columns** resist large axial loads, particularly compression, combined with side loads and bending.
- **Skins, plates, shells, wing ribs, bulkheads, ring frames, intercostal members, gussets, fittings** *"are designed to resist complex stresses, sometimes in three dimensions"* (ST-110-009). The S-depth point: the table is how you classify an unknown member — ask how it is loaded, and the table tells you what kind of member it is and how seriously its damage must be taken.
</details>

<details>
<summary><strong>Unit 3 — Load sharing: in semimonocoque structure, nobody carries alone</strong> — the construction fact underneath the philosophy of Unit 6.</summary>

- In **monocoque** construction the skin carries the primary loads (ST-110-001). In **semimonocoque** construction *"the skin is reinforced by longitudinal members called longerons… the metal skin or covering carries part of the load"* (ST-110-002, AF-160-001): skin, longerons, stringers, frames and bulkheads share the work, and Chapter 1 draws the consequence in the same passage — *"no single piece is failure critical."*
- The wing repeats the pattern chordwise: *"The ribs give the wing its cambered shape and transmit the load from the skin and stringers to the spars"* (ST-110-006) — skin collects, ribs transmit, spars carry. Every structures question about "what does this part do" is a question about where the part sits in that flow.
</details>

<details>
<summary><strong>Unit 4 — The repair rule: equal to the original — not stronger, not stiffer, not weaker</strong> — AC ¶4-50b, the most examined sentence in the S map.</summary>

- *"Any repair made on an aircraft structure must allow all of the stresses to enter, sustain these stresses, and then allow them to return into the structure. The repair must be equal to the original structure, but not stronger or stiffer, which will cause stress concentrations or alter the resonant frequency of the structure."* (ST-110-007, ST-130-014.)
- The AC states the same rule from the joint side (¶4-37b): a joint *"must not have too much extra strength. A joint that is too weak cannot be tolerated, but neither can one that is too strong because it can create stress risers that may cause cracks in other locations."* Chapter 4's introduction agrees: an over-strong joint throws excessive flexing onto its own edges.
- The instinct "stronger is safer" is therefore a technical error, not a style choice: excess strength and stiffness move the flexing — and the cracking — somewhere else.
</details>

<details>
<summary><strong>Unit 5 — Concentrated loads and criticality: why a cracked bulkhead is not a cracked fairing</strong> — classification begins with what the member does.</summary>

- A **bulkhead** sits in ¶4-50a's complex-stress family *and* introduces concentrated loads into the structure — landing-gear loads, engine loads, pressurization loads enter the airframe at members like it. A cracked bulkhead at a station where gear loads and fuselage bending combine is a critical load-path failure, not a skin defect (ST-110-009).
- The working concept of **primary structure** (A01): structure carrying significant flight and ground loads, whose failure would be catastrophic — a wing spar is the bank's example (ST-020-008). Secondary structure carries only minor loads. The formal Canadian definition lives in CAR 101.01 and belongs to the R-TC sheets; the S technician's working discrimination — *what does this member carry, and what happens if it fails?* — is this unit.
</details>

<details>
<summary><strong>Unit 6 — Design philosophy I: fail-safe — the structure is designed to survive a failure</strong> — Chapter 1's named philosophy, verbatim.</summary>

- *"Fail-safe means that should one member of a complex structure fail, some other part of the structure assumes the load of the failed member and permits continued operation."* Chapter 1's hardware example is the **two-section fail-safe spar**: *"if either section of this type of spar breaks, the other section can still carry the load. This is the fail-safe feature."*
- Semimonocoque construction is the same philosophy at fuselage scale (Unit 3): loads spread among skin and members mean *"no single piece is failure critical,"* and the structure *"may withstand considerable damage and still be strong enough to hold together."*
- The bank's discrimination (ST-020-009): a fuselage designed so that when one element cracks or fails the rest still carries the load **until inspection finds it** is fail-safe. The inspection clause is part of the concept — the redundancy buys time, and inspection spends it.
</details>

<details>
<summary><strong>Unit 7 — Design philosophy II: damage tolerance — the idea the chapter teaches without the term</strong> — recorded honestly, per flag F-DTC03-3.</summary>

- What Chapter 1 actually contains: structure designed so that damage does not immediately mean failure — loads redistributed (Unit 6), considerable damage withstood (Unit 3), and a maintenance regime of periodic inspection standing behind it (the pressurization/fatigue passage: cycling *"causes metal fatigue,"* which is why pressurized structures undergo extensive periodic inspection).
- What it does not contain: the **term** "damage tolerance" — 0 occurrences in Chapter 1, Chapter 4 and the AC chapter (the 13 "toleran*" hits in Chapter 4 are all dimensional tolerances). The SP-S map and its draft programme (draft ST-110-012 asks what damage tolerance *adds* to fail-safe) presume the named concept.
- Per the fidelity law, this sheet teaches the idea from the chapter's passages and names the term as the map's vocabulary — one doctrine, two registers, recorded and not harmonised (the V03 "SSEC / position error" precedent).
</details>

<details>
<summary><strong>Unit 8 — Design philosophy III: safe-life — the flagged gap</strong> — SP-S 2.0 presumes a doctrine the structures corpus does not carry; this unit teaches the boundary and nothing beyond it.</summary>

- What the concept is, as the bank tests it (ST-020-010): a component with **no practical inspection** that can find cracking in time is given a **fixed life in cycles** and is **retired at that limit even if it looks perfect**. The key is sound, standard doctrine — and it is contradicted by nothing in the workbooks.
- What the workbooks contain: nothing. *"Safe-life"* and *"safe life"* occur **0 times** in 31B Chapter 1, 31B Chapter 4 and AC 43.13-1B Chapter 4 — full-text verified for this sheet, completing the search wave 12 ran on Chapter 1, the 30B and the AC. The philosophy pair the S map examines (fail-safe *versus* safe-life — draft programme SPX-080-011, draft ST-110-011) is therefore only half-grounded in the house corpus.
- Per the fidelity law, this sheet does **not** reconstruct safe-life doctrine from memory. The gap is registered (F-DTC03-2) as a candidate for a named imported source in the enrichment phase, alongside the GPWS modes, the AV-27× recorder family and the number systems of D-TC02. ST-020-010 keeps its "Reference pending" note from wave 12; this wave re-confirms the verdict and adds this sheet's leg, so the item points at the sheet that flags its gap.
</details>

<details>
<summary><strong>Unit 9 — Compression members and buckling: a true rule on thin ground</strong> — the recorded observation, closed as a search.</summary>

- The bank's rule (AF-160-007): a slender member in compression fails by **buckling** — bowing sideways and collapsing — at a load below the material's crushing strength; hence compression members are made short, thick, or braced.
- The workbooks' actual text: Chapter 1 names buckling only where gussets and stringers prevent **skin** buckling; Chapter 4 names it in forming and rivet contexts (skin buckling between rivets, buckled shanks, buckles worked out of flanges). The general column rule is **stated in neither chapter** (full-text verified for this sheet — wave 12's open hope that Chapter 4 would state it expressly is now closed, negatively).
- The key is consistent with everything the chapters do say and contradicted by nothing: the item stays CONFERE with its thin-ground observation carried (F-DTC03-5), and this sheet teaches the rule *as the bank's*, anchored to the skin-buckling passages that are its nearest workbook ground.
</details>

<details>
<summary><strong>Unit 10 — Classification step 1: the allowable-damage limits come before any repair</strong> — the first move of technical classification.</summary>

- Chapter 4's instruction stands at the head of its repair examples: *"Remember to consult the SRM for specific aircraft to obtain the maximum allowable damage that may be repaired and the suggested method for accomplishing the repair."* Chapter 1 states the governing rule behind it: the manufacturer's instructions for the specific aircraft **supersede** the general methods of AC 43.13-1/-2, which apply only where the manufacturer has published none.
- So the classification sequence opens with a lookup, not a judgement: open the SRM's **allowable damage** chapter for that structure (ST-120-001). Within limits → the damage may remain, or be blended out, under the negligible class (Unit 11). Beyond limits → a repair class applies, and the repair itself needs data (Units 12–13).
</details>

<details>
<summary><strong>Unit 11 — The four classes: negligible · patching · insertion · replacement</strong> — Chapter 4's classification, the S-depth decision frame (produced in full in A02 Unit 2.17).</summary>

- **Negligible** — surface damage that does not affect structural integrity: may remain or be corrected by a simple procedure (smoothing, sanding, stop-drilling) without additional material, with corrective action so it does not spread and frequent re-inspection; the limits are the manufacturer's, per component.
- **Repairable by patching** — beyond negligible limits, but bridgeable by splice members overlapping sound structure; patch material is normally the original type **one gauge heavier**, with filler of the original gauge restoring contour.
- **Repairable by insertion** — too large to patch, or where repair members would disturb alignment: the damaged portion is cut out and an identical member spliced in at each end.
- **Necessitating replacement** — location or extent makes repair impractical or uneconomical (castings, forgings, hinges, small members), or the part is so highly stressed that repair would not restore an adequate margin. The repairability judgement itself runs on five criteria: type of damage, type of original material, location, type of repair required, and the tools and equipment available. The damage **glossary** that feeds the first criterion is A02's Unit 2.16 — this sheet classifies; it does not re-define.
</details>

<details>
<summary><strong>Unit 12 — Classification step 2: beyond the limits means approved data</strong> — where the disposition hardens.</summary>

- Damage that **exceeds the manufacturer's limits cannot be treated as negligible** — the disposition concept the corrosion set tests (ST-010-007, grounded in AC ¶6-113a via C06): remove all the damage and follow the manufacturer's limits and approved data. "Blend it out and fly" is not a class.
- For the stressed skin of monocoque-type structures the data rule is named: *"Extensive repairs to damaged stressed skin on monocoque-types of aluminum alloy structures must be made in accordance with FAA-approved manufacturer's instructions or other FAA-approved source"* (AC ¶4-52; ST-110-010 and its twin ST-010-006). The technician's preferred textbook is never the source.
</details>

<details>
<summary><strong>Unit 13 — Classification step 3: a repair outside the data is a major repair</strong> — the technical class, with its regulatory boundary stated.</summary>

- Chapter 4 frames the AC's own data: the repairs in it *"generally pertain to minor repairs. The repairs identified in this AC may only be used as a basis for FAA approval for major repairs."* A repair that **changes the load path of a primary structure** and is **not described in the SRM** is therefore classified **major**: approved data, documentation, and the approval process are required — it is never a minor repair the technician designs and signs off alone (ST-120-006).
- The boundary, stated plainly: *why* it is major is technical (load path changed, primary structure, no approved data); the *formal definition* of a major repair in Canadian law — and its paperwork — belongs to the CARs and the R-TC sheets. This sheet teaches the technical classification the S licence examines and stops where the regulation begins.
</details>

<details>
<summary><strong>Unit 14 — Exam traps</strong> — the confusions this depth's bank items are built on, each settled by the units above.</summary>

- **"Stronger is safer" is the standing first trap**: a repair stronger or stiffer than the original concentrates stress and cracks appear elsewhere (Units 4, 13). The key is always **equal**.
- **Fail-safe ≠ safe-life**: fail-safe survives a failure by redundancy until inspection (Unit 6); safe-life retires a part at a fixed life because inspection cannot protect it (Unit 8). ST-020-009 and ST-020-010 are the pair, asked in both directions — and the draft programme asks it as a direct contrast.
- **Negligible is a limit, not an opinion**: damage beyond the manufacturer's limits is never negligible, however small it looks (Units 10, 12).
- **The SRM is opened at the allowable-damage chapter**, not at a repair procedure (Unit 10). Procedure before classification is the error.
- **A bulkhead is not a panel**: complex stresses in three dimensions plus concentrated loads make its classification critical (Unit 5).
- **Truss members take loads at their ends only** — a mid-span side load is outside the design, however light (Unit 2).
- **Buckling is not crushing**: the slender compression member bows and collapses *before* the material crushes (Unit 9).
</details>

## 5. Source map

| Unit | Source |
|---|---|
| 1 | AC 43.13-1B ¶4-38 (Transfer of Stresses Within a Structure), incl. ¶4-38a/b multirow transfer and stacked doublers |
| 2 | AC 43.13-1B ¶4-50a (structural members and their design loads) |
| 3 | FAA-H-8083-31B Ch. 1 — Fuselage (Monocoque / Semimonocoque); Wings (ribs and spars) |
| 4 | AC 43.13-1B ¶4-50b; ¶4-37b (joint strength); 31B Ch. 4 introduction (repair principles) |
| 5 | AC 43.13-1B ¶4-50a (complex stresses); 31B Ch. 1 primary-load spans (working concept; formal definition CAR 101.01 — R-TC scope) |
| 6 | FAA-H-8083-31B Ch. 1 — fail-safe spar passage; Semimonocoque ("no single piece is failure critical") |
| 7 | FAA-H-8083-31B Ch. 1 — Semimonocoque withstand-damage passage; Pressurization (fatigue/inspection); and the verified absence of the term (F-DTC03-3) |
| 8 | The verified absences recorded in §6 (F-DTC03-2); the bank item ST-020-010 as the statement of the tested concept |
| 9 | FAA-H-8083-31B Ch. 1 (skin/stringer buckling context); Ch. 4 (forming/rivet buckling contexts) — and the recorded absence of the general rule (F-DTC03-5) |
| 10 | FAA-H-8083-31B Ch. 4 (SRM allowable-damage passage); Ch. 1 (Maintaining the Aircraft — manufacturer data governs) |
| 11 | FAA-H-8083-31B Ch. 4 — Classification of Damage (full production in A02 Unit 2.17) |
| 12 | AC 43.13-1B ¶4-52 (stressed-skin repair data); ¶6-113a (beyond-limits disposition, via C06's confrontation) |
| 13 | FAA-H-8083-31B Ch. 4 (AC data pertain to minor repairs; major-repair approval basis) |
| 14 | Drawn from the confrontation report for this sheet (producao/confronto-tc-s-structures-depth.md) |

## 6. Coverage & fidelity flags

- **F-DTC03-1 — TC anchor sets are all draft.** The ST/AF sets confronted for this sheet are draft status, like every structures set before them; verdicts rest on the workbook texts, and the sets await the owner's editorial pass. Programme-wide flag, carried.
- **F-DTC03-2 — The safe-life gap (SP-S 2.0).** "Safe-life"/"safe life" occur 0 times in 31B Ch. 1, 31B Ch. 4 and AC 43.13-1B Ch. 4 — full-text verified for this sheet, completing wave 12's search (Ch. 1, 30B, AC). The S map presumes the fail-safe/safe-life contrast (and two draft programmes test it directly: SPX-080-011, draft ST-110-011), but only the fail-safe half has a workbook home. Unit 8 teaches the boundary only. Registered as a candidate for a named imported source in the §9 enrichment phase — joining the AV-241 mechanisms, GPWS modes, hexadecimal, the AV-25× register, the AV-27× recorder family and the D-TC02 number systems.
- **F-DTC03-3 — "Damage tolerance" is an idea in the chapter, not a term.** The phrase occurs 0 times in Ch. 1, Ch. 4 and the AC chapter; Chapter 4's 13 "toleran*" hits are dimensional tolerances, the AC's single hit is machining "close tolerances". Chapter 1 teaches the substance (redundancy, withstanding considerable damage, inspection behind it) without naming it. Unit 7 teaches the substance and flags the term — recorded, not harmonised.
- **F-DTC03-4 — "Load path" is the listing's phrase, not the workbook's.** The phrase occurs 0 times in Ch. 1, Ch. 4 and the AC chapter. The doctrine is fully present in the AC's own words — stresses *flowing*, a *continuous path*, no abrupt section changes (¶4-38); stresses that *enter, sustain and return* (¶4-50b). The sheet uses the listing's term as shorthand and anchors every statement to the AC's sentences.
- **F-DTC03-5 — Buckling's general rule is thinly grounded.** Neither structures chapter states the column rule (slender compression member fails by buckling below crushing load): Ch. 1's buckling is skin/stringer context, Ch. 4's is forming/rivet context (full-text verified). AF-160-007 stays CONFERE (consistent, uncontradicted) with wave 12's OBS-1 carried and its open question closed negatively.
- **N-DTC03-1 — Boundaries.** Damage glossary → A02 (Unit 2.16) · inspection/SRM method → C12, NDT → C07 · formal CAR definitions (major repair, primary structure, PSE) → R-TC sheets (REGS-110-007/028 await those waves) · rivet and layout mathematics → A02 · weight-and-balance consequences of structural repairs → C09 (ST-060-005/010) · corrosion disposition depth → C06 (ST-010-007's home leg stays C06; this sheet adds its classification leg) · flight-load factor → C13's flagged PHAK gap (ST-020-002, assessed without verdict in the confrontation).

## 7. Read the original

This sheet is a study summary of **FAA-H-8083-31B, Chapters 1 and 4**, read at the depth of the Transport Canada SP-S map, with the declared co-source **AC 43.13-1B, Chapter 4** as labelled. It does not replace the handbooks. Read the original chapters in the Hangar 101 Library before the exam — the summary points you there; the knowledge is there.
