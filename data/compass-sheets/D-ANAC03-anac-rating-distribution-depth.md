# D-ANAC03 — ANAC Rating Distribution & Depth

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-ANAC03** (Layer 3 — assessment delta, ANAC) |
| The delta is | **How the three MMA ratings divide the airframe–engine–avionics world, and at what depth each one examines it**: Célula spreads 500 items across 14 subjects as a **survey** — including an overview treatment of electrics, instruments and comm/nav — while Aviônicos concentrates 400 items into 8 subjects at **working depth**, with the bank's only real calculation load; and Grupo Motopropulsor concentrates its theory into a single core subject, **GMP.02 (90 items, 18% of the module)**, around which ten system booklets orbit |
| Workbook anchor | This is a distribution sheet, not a theory sheet. Its anchors are: the **live ANAC bank itself** (1,800 items in `data/anac-basico/`, `data/anac-cel/`, `data/anac-gmp/`, `data/anac-avi/` — swept programmatically in this wave: per-section item/topic counts, difficulty, digit-keyed keys, references, sheetIds); the **topic titles of the paired subjects** read side by side (CEL.10/11/12 against AVI.05/04/06); and the **listing v2 §4.1 curriculum anchors** that map each ANAC section to its Layer-1 family. The theory lives in the Layer-1 C/A/P/V sheets; the architecture and booklet format are D-ANAC01; the PT-BR/metric values layer is D-ANAC02; the Célula subject chunking is D-ANAC04. The IS documents are **not in the house corpus** (flag F-DANAC03-1, inherited) — distribution claims here are stated from the bank's own metadata, not quoted from the IS text |
| Listing v2 anchors | §4.3: D-ANAC03 "ANAC Rating Distribution & Depth" · ANAC · **Class C** — "Visão geral em Célula vs. profundidade em Aviônicos; onde GMP concentra teoria" |
| Class / depth | Class C · the depth is the distribution itself, demonstrated three ways from bank evidence: **stocking density** (items per subject and per topic), **numeric demand** (digit-keyed share per section) and **topic scope** (what the paired subjects' own topic lists include and omit). The bank's difficulty field is *not* used as depth evidence — it is a flat template (flag F-DANAC03-3) |
| Agency coverage (listing v2) | ANAC: covered — the whole sheet is the ANAC distribution delta · TC: no badge claimed (the TC split is D-TC01; its avionics depth is D-TC02) · FAA: no badge claimed (the FAA distribution is D-FAA03, where the avionics subjects sit *inside* the Airframe paper — the exact opposite arrangement) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DANAC03-1 to F-DANAC03-5 in §6; no content dossier in the companion confrontation |

## 2. What this sheet is — and is not

D-ANAC01 drew the architecture: a common base plus three rating modules, each examined in per-subject booklets. This sheet walks into the three rating modules and asks the distribution question — **who examines what, and how deep?** The answer is not symmetric. The same system families appear in more than one rating, but never at the same depth twice: aircraft electrics is a 45-item subject inside Célula and a 60-item subject inside Aviônicos, under the *identical* subject title; instruments is 40 items in Célula and 80 in Aviônicos; comm/nav is 20 in Célula and 60 in Aviônicos. And the depth difference is not a label — it is measurable in the bank: in topic scope (the Aviônicos topic lists add air-data computers, EFIS, shielding/bonding, data buses, radio fundamentals), in stocking density (Aviônicos holds 10.5 items per topic against Célula's 8.6), and above all in numeric demand (26.8% of Aviônicos keys carry a digit, against 5.2% in Célula and 5.0% in GMP). Grupo Motopropulsor makes a third, different choice: neither breadth nor spread depth, but **concentration** — its whole theory core, both engine cycles with construction and performance, sits in one subject of 90 items.

This sheet is **not** the architecture (D-ANAC01), **not** the theory (the Layer-1 families teach it), **not** the terminology/metric layer (D-ANAC02), **not** the Célula subject chunking (D-ANAC04), **not** the Technical-English thread that runs through all four modules (R-ANAC03), **not** the licensing regulation (R-ANAC01), and **not** a substitute for ANAC's own programme (§6, F-DANAC03-1).

> **Read the original.** This sheet is a study summary of a distribution. The authoritative sources are ANAC's **IS nº 141-007** (the MMA course programme, subject by subject) and **IS nº 00-003** (the theoretical-exam frame), under **RBAC 65** — available through ANAC and referenced from the Hangar 101 Library. Where this summary and ANAC's documents differ, ANAC's documents govern.

## 3. The distribution map — rating by rating

Bank census, this wave's sweep (1,800 items; placement re-verified 1,800/1,800; difficulty is numeric 1/2/3 in the data, read here as L1/L2/L3):

| Rating module | Subjects | Topics | Items | Items / subject | Items / topic | Digit-keyed | L3 share | Layer-1 centre of gravity |
|---|---|---|---|---|---|---|---|---|
| **Célula** (ANAC-CEL) | **14** | 58 | 500 | 35.7 | 8.6 | **26 (5.2%)** | 20.0% | A-family, with a V-family overview block (CEL.10–12) |
| **Grupo Motopropulsor** (ANAC-GMP) | 10 | 48 | 500 | 50.0 | 10.4 | **25 (5.0%)** | 20.0% | P-family, concentrated in GMP.02 |
| **Aviônicos** (ANAC-AVI) | **8** | 38 | 400 | 50.0 | **10.5** | **107 (26.8%)** | 20.0% | V-family at full depth, on a C10 electronics core |
| *(reference)* Básico | 16 | 71 | 400 | 25.0 | 5.6 | 81 (20.2%) | 19.5% | C-family foundations |

The three depth signals, stated once here and proven unit by unit below:

- **Stocking density rises as subjects narrow**: Básico stocks 5.6 items per topic; Célula 8.6; GMP 10.4; Aviônicos 10.5. The fewer booklets a rating has, the more preparation stock stands behind each of its topics.
- **Numeric demand is the sharpest divider**: Aviônicos carries 107 of the bank's 239 digit-keyed items — 44.8% of all ANAC calculation, in 22.2% of the bank. Célula and GMP together carry 51 (5.1% of their combined 1,000 items). Outside the base's mathematics booklet (BAS.01, 100% digit-keyed by nature), calculation in this licence *is* the avionics module.
- **The difficulty field divides nothing**: L3 is 20.0% of Célula, 20.0% of GMP, 20.0% of Aviônicos, and 20% of essentially every individual section (F-DANAC03-3). Depth in this bank must be read from density, numeric demand and topic scope — never from the difficulty mix, which is a construction template.

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-SURVEYDEPTH** — a system family placed inside a rating that does not own it, examined there for recognition, identification and system behaviour at reduced numeric demand, while its home rating examines the same family at working depth; the survey treatment is real examination, not exemption — it is a booklet with its own nota 7. **CON-THEORYCORE** — a rating whose theory is concentrated in a single core subject carrying both engine cycles (or the family's equivalent span) with construction and performance, at the bank's densest stocking, while the remaining subjects examine systems around it. Concepts referenced without redefinition: **CON-COMMONBASE** and **CON-BOOKLETPASS** (D-ANAC01), **CON-EMBEDDEDAVIONICS** (D-FAA03 — the FAA's opposite arrangement, avionics embedded in the Airframe paper), **CON-GENERALTRUNK** (D-FAA02), **CON-METRICTWIN** (D-ANAC02).

## 4. Units

<details>
<summary><strong>Unit 1 — Three ratings, three shapes</strong> — breadth, concentration, depth.</summary>

- **Célula is the breadth rating**: 14 subjects — more than any other module including the base — spanning structures, repair, fabric, painting, welding, composites, assembly, protection, three avionics-adjacent subjects, hydraulics/landing gear and cabin environment. Its 500 items are the *thinnest spread* of the three ratings (35.7 per subject, 8.6 per topic): the design intent readable from the census is coverage of the whole airframe, system by system, at survey-to-working depth.
- **Aviônicos is the depth rating**: the fewest subjects (8) and topics (38) of any module, stocked at the bank's highest per-topic density (10.5) and carrying nearly half the licence's numeric demand. Nothing in Aviônicos is a survey of somebody else's system — every subject is home territory.
- **Grupo Motopropulsor is the concentration rating**: 10 subjects at GMP's 10.4 items/topic would already read as dense; the concentration is sharper than the average — one subject (GMP.02) holds 90 items, and the module's remaining nine are system booklets of 30–60 items arranged around it (Unit 7).
- The base frames all three: Básico's 16 subjects at 5.6 items/topic are the shallowest stocking in the bank — the common base is examined *widely and lightly*, and each rating then re-examines its own territory at roughly double the per-topic density.
</details>

<details>
<summary><strong>Unit 2 — Célula: the survey of the whole airframe</strong> — CEL.01–CEL.14 (500 items).</summary>

- The airframe core is stocked as a survey of trades: Estruturas e Controle (CEL.02, 60) · Reparos em Estruturas Metálicas (CEL.05, 70 — the module's largest subject) · Compostos (CEL.07, 40) · Soldagem (CEL.06, 35) · Pintura (CEL.04, 35) · Entelagem (CEL.03, 15 — the bank's thinnest subject, F-DANAC01-3 inherited) · Montagem e Alinhamento (CEL.08, 20) · Proteção (CEL.09, 30) · Hidráulico e Trem (CEL.13, 45) · Pneumático e Cabine (CEL.14, 25), plus the module's own Inglês Técnico (CEL.01, 20).
- The Layer-1 map is the A-family, one family per trade (listing §4.1): CEL.02 → A01/A07 · CEL.05 → A02 · CEL.03 → A03 · CEL.07 → A04 · CEL.06 → A05 · CEL.04 → A06 · CEL.13 → A09/A10 · CEL.14 → A12 · CEL.09 → A13 (with the P10 fire principle). The fine chunking that makes fabric, painting, welding and composites *separate booklets* — where the FAA and TC fold them into broader airframe areas — is D-ANAC04's sheet.
- Célula's numeric demand is the lowest of the three ratings alongside GMP (5.2%): its calculation pocket is CEL.05 (10 digit-keyed of 70, 14% — the rivet/repair mathematics of A02, the owner's standing principle that the exam requires the full derivation) and CEL.12 (4 of 20, 20% on a small base). The rest of the module examines identification, behaviour and procedure.
</details>

<details>
<summary><strong>Unit 3 — The avionics inside Célula: an overview block</strong> — CEL.10 + CEL.11 + CEL.12 (105 items, 21% of the module).</summary>

- Célula does not skip the electrical/avionics systems — it examines them at **survey depth** (CON-SURVEYDEPTH): Sistemas Elétricos (CEL.10, 45) · Instrumentos (CEL.11, 40) · Comunicação e Navegação (CEL.12, 20). An airframe mechanic is examined on the systems he works around and maintains at airframe level; he is not examined on the electronics underneath them.
- The overview register is provable from the subjects' own topic lists. CEL.12's three topics are Comunicação (VHF/HF, áudio) · Navegação (VOR, ADF, GPS — **conceitos**) · Antenas e ELT: the metadata itself labels the navigation treatment *concepts*. CEL.10's five topics run sources/distribution, wiring/connectors/protection, motors/actuators, lighting/warnings and close on *Inspeção e manutenção elétrica* — the airframe mechanic's working surface, not the circuit.
- What the block omits is as exact as what it holds: **no electronics core** — no components, semiconductors, digital logic or data buses anywhere in Célula's 58 topics; **no air-data computers, EFIS or autopilot topics** in CEL.11; **no radio fundamentals, ILS, DME/transponder or radar topics** in CEL.12. Those absences are Aviônicos' subjects (Units 4–5). The block's numeric demand matches its register: 7 digit-keyed items in 105 (6.7%).
</details>

<details>
<summary><strong>Unit 4 — Aviônicos: depth as the design</strong> — AVI.01–AVI.08 (400 items).</summary>

- The module is built on an **electronics core that exists nowhere else in the licence**: Eletrônica Básica (AVI.02, 70) — passive components *with codes and associations*, semiconductors, transistors and amplifiers, power supplies and rectification, oscillators and filters, electronic measurement — and Eletrônica Digital (AVI.03, 60) — number systems and conversions, logic gates and Boolean algebra, sequential circuits, memories and microprocessors, ARINC 429 data buses, A/D and D/A conversion. Together 130 items, a third of the module, with **75 digit-keyed keys (57.7%)** — the calculation heart of the whole ANAC bank.
- Around the core, the systems subjects at working depth: Instrumentos (AVI.04, 80 — the module's largest) · Sistemas Elétricos (AVI.05, 60) · Comunicação e Navegação (AVI.06, 60) · Inspeção de Aviônicos (AVI.07, 30) · Partida, Ignição e Proteção (AVI.08, 20 — the module's bridge to the engine electrics of GMP.05/06), plus Inglês Técnico (AVI.01, 20).
- The Layer-1 map is the V-family at the depths the listing assigns it (A/A/A · L2–3, V04 at L3): AVI.02 → C10/V04 · AVI.03 → V04 · AVI.04 → V01/V03 · AVI.05 → V07 · AVI.06 → V02/V05 · AVI.07 → V06 · AVI.08 → the P05 electrics side. Where D-FAA03 found these same subjects *embedded* in the FAA's Airframe paper at 25.8% of that exam, ANAC gives them a module of their own — the two systems' opposite answers to the same distribution question.
</details>

<details>
<summary><strong>Unit 5 — The same systems, examined twice</strong> — the three paired subjects.</summary>

- **Sistemas Elétricos de Aeronaves** — the identical subject title in both ratings: CEL.10 (45 items, 5 topics) × AVI.05 (60 items, 6 topics). The topic lists differ by exactly the depth layer: both cover generation/distribution, wiring and protection; AVI.05 separates *blindagem e bonding* (shielding and bonding) into its own topic and closes on *Manutenção **e testes** elétricos*, where CEL.10 closes on *Inspeção e manutenção*. Test and bonding are the avionics depth markers.
- **Instrumentos de Aeronaves** — again the identical title: CEL.11 (40 items, 4 topics) × AVI.04 (80 items, 7 topics — exactly double the stock). CEL.11 covers flight instruments, engine instruments, compass/indication and markings/maintenance. AVI.04 adds what Célula omits: pitot-static *functioning and errors* as a dedicated topic, **air-data systems and ADC**, **EFIS/EICAS and electronic displays**, **autopilot and flight director (concepts)**, and calibration as its own topic.
- **Comunicação e Navegação**: CEL.12 (20 items, 3 topics) × AVI.06 (60 items, 6 topics — triple the stock). AVI.06 opens with **radio fundamentals (waves, frequency, modulation)** — the physics Célula never asks — and adds ILS, DME/transponder/TCAS, FMS concepts and weather radar to the VHF/HF, VOR/ADF and ELT the two share.
- Read together, the three pairs are the delta in miniature: same systems, same licence, two depths — survey in the rating that works *around* the systems, working depth in the rating that works *on* them. A candidate holding both ratings meets these subjects twice and must answer at the depth of the booklet in front of him.
</details>

<details>
<summary><strong>Unit 6 — Where the calculation lives</strong> — the numeric map of the three ratings.</summary>

- The digit-keyed census (239 items bank-wide; waves 48/54 cross-check exact): **Aviônicos 107 (26.8%)** · Básico 81 (20.2%) · **Célula 26 (5.2%)** · **GMP 25 (5.0%)**. The ratings' calculation is concentrated in one module: AVI.02 (43 of 70, 61%) and AVI.03 (32 of 60, 53%) are the only rating sections where a digit-keyed key is the *majority* register; AVI.06 follows at 33% (frequencies, codes, ranges — the numeric layer wave 48 verdicted: 8.33 kHz, Mode C 100 ft, marker 3,000 Hz).
- Célula's and GMP's pockets are specific, not spread: CEL.05 repair mathematics (14%) · CEL.12 (20% of 20) · GMP.08 Hélices (8 of 55, 15% — propeller values) · GMP.02 (9 of 90, 10%). Everywhere else in the two ratings the key is a value-free identification or behaviour — the exam asks *what* and *how*, and reserves *how much* for avionics and for the base (BAS.01 Matemática 30/30 digit-keyed; BAS.10 Eletricidade 35%; BAS.16 Regulamentação 40% — regulation numbers, Layer 4's perimeter).
- Wave 48 already verdicted this perimeter's worked layer (157 worked examples recomputed, zero arithmetic mismatches; D-ANAC02 is their sheet). This sheet's claim is only the distribution: in the MMA licence, **calculation is a place, not a spread** — and the place is Aviônicos.
</details>

<details>
<summary><strong>Unit 7 — GMP: the theory core</strong> — GMP.02 and what orbits it.</summary>

- **Teoria e Construção de Motores (GMP.02) holds 90 items — 18% of the module, the largest subject file in the entire ANAC bank** — across only 6 topics (15 items per topic, the densest stocking of any subject). Its topic list is the whole P01+P02 span in one booklet subject: cycles and principles (Otto, Brayton) · reciprocating components · reciprocating performance **and calculations** · turbine components · turbine performance, thrust and types (turbojet, turbofan, turboprop, turboshaft) · classification and configurations. This is CON-THEORYCORE: the rating's theory is not distributed across its systems — it is *concentrated*, and the systems subjects presume it.
- The regulatory companion follows the core: RBAC nº 33 (engine airworthiness) is the second reference on 60 of GMP.02's 90 items and on **all 50** of GMP.05 (ignition and engine electrics) — the engine-certification text clusters exactly on the theory core and its electrical twin, and nowhere else in the bank at this density (RBAC 33 total ×130, all inside GMP).
- The examiner's consequence: GMP.02 alone is nearly a fifth of the rating's preparation stock and the only GMP subject whose failure removes the theory underneath every other booklet. In booklet terms it is still one caderno of 20 drawn from 90 — the deepest draw in the bank (a candidate can sit it and meet a fifth of the stock).
</details>

<details>
<summary><strong>Unit 8 — GMP beyond the core: the system ring</strong> — GMP.03–GMP.10 (410 items).</summary>

- The ring is the P-family system by system: Admissão e Escapamento (GMP.03, 35 → P03) · Combustível (GMP.04, 55 → P04) · Ignição e Elétrico (GMP.05, 50 → P05) · Partida (GMP.06, 30 → P05) · Lubrificação e Refrigeração (GMP.07, 55 → P06) · Hélices (GMP.08, 55 → P08) · Remoção e Instalação (GMP.09, 50 → P09) · Inspeção e Operação (GMP.10, 60 → P09/P07 — the ring's second pole and the module's second-largest subject).
- Two distribution facts distinguish the ring from Célula's survey: its subjects are *uniformly* stocked (30–60 items, none thin — GMP has no Entelagem), and its numeric demand is the bank's lowest (25 digit-keyed in 500, 5.0%) despite the module examining the most calculation-adjacent hardware — the values layer of engine work sits in GMP.02's performance topics and in D-ANAC02's metric twins, not in the system booklets.
- The cross-rating bridge is electrical: GMP.05/06 (engine ignition and starting, 80 items) and AVI.08 (starting/ignition/protection electrics, 20 items) examine the same physical systems from opposite sides of the rating boundary — engine side in GMP, airframe-electrics side in Aviônicos — with BAS.10/11 underneath both in the base.
</details>

<details>
<summary><strong>Unit 9 — The difficulty template tells no depth story</strong> — a warning built into the data.</summary>

- It would be natural to read depth off the difficulty mix. This bank forbids it: L1 == L2 in every module (161/161 · 200/200 · 200/200 · 160/160) and L3 is 20% of Célula, GMP and Aviônicos alike — and of 46 of the 48 individual sections (the only exceptions are BAS.10 at 18% and BAS.11 at 16%, rounding on small sets). The difficulty field is a **construction template**, uniform by design (F-DANAC03-3).
- So the honest depth evidence is the three signals of §3 — density, numeric demand, topic scope — and they all point the same way, which is why this sheet can state the delta confidently *without* the difficulty field. Any future analysis that ranks ANAC subjects by their L3 share is measuring the template, not the exam.
- The same discipline applies to item counts: stock is preparation depth, not exam weight — every subject is one 20-question booklet at the pass line (CON-BOOKLETPASS, D-ANAC01). GMP.02's 90 items make it the deepest *preparation*, not the heaviest *verdict*.
</details>

<details>
<summary><strong>Unit 10 — Exam traps of the distribution</strong> — where MMA candidates misread the map.</summary>

- **Answering a Célula avionics question at Aviônicos depth** — importing circuit detail into CEL.10–12, whose topics ask identification and behaviour; and the symmetric trap, **answering an Aviônicos question at Célula depth** — naming the system where AVI.02/03 ask the value, the code, the conversion. The paired subjects (Unit 5) punish both directions.
- **Treating GMP as ten equal booklets**: GMP.02 is 18% of the module's stock and the theory under all of it; a study plan that rotates evenly through the ten subjects underweights the core by design.
- **Expecting calculation everywhere**: a candidate who drills formulas for Célula meets a 5.2% numeric exam; a candidate who skips calculation for Aviônicos meets a 26.8% one — majority-numeric in its two core subjects. The numeric map (Unit 6) is a study-allocation map.
- **Reading difficulty shares as depth**: L3 is 20% everywhere (Unit 9). The candidate who hunts "the hard subjects" by difficulty statistics finds the template; the depth is in the topic lists.
- **Assuming the base's electrics suffice**: BAS.10/11 are the foundation all three ratings presume; CEL.10 spends them as installation, AVI.02/03/05 rebuild them as electronics. The base pass does not carry the rating depth in either direction.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| Per-section census: items, topics, difficulty (L1/L2/L3), digit-keyed counts, sheetIds legs — all 48 sections | The bank files `data/anac-{basico,cel,gmp,avi}/*.json` — this wave's programmatic sweep (`~/workspace/.scratch/danac03/sweep.py`): CEL 500/14 sec/58 top · GMP 500/10/48 · AVI 400/8/38 · BAS 400/16/71 |
| Placement re-verified 1,800/1,800 (ID encodes module; examCode == module; section == file; no mixed files) | Same sweep: per-item checks, 0 problems |
| Difficulty totals L1 721 · L2 721 · L3 358; L3 = 20% in 46/48 sections (exceptions BAS.10 18%, BAS.11 16%) | Same sweep: numeric `difficulty` field per section |
| Digit-keyed census 239 (AVI 107 · BAS 81 · CEL 26 · GMP 25) and per-section values (AVI.02 43/70 · AVI.03 32/60 · AVI.06 20/60 · BAS.01 30/30 · CEL.05 10/70 · GMP.08 8/55 · GMP.02 9/90) | Same sweep: correct-option digit scan — cross-checks **exactly** against wave 48's independent sweep (239) and wave 54's per-module split |
| Paired-subject topic lists (CEL.10 × AVI.05 · CEL.11 × AVI.04 · CEL.12 × AVI.06) and GMP.02/AVI.02/AVI.03/BAS.10 topic lists | Same sweep environment: distinct `anacTopicTitle` per section, read in full for the ten sections quoted |
| Second-reference census by section (RBAC 33 ×60 in GMP.02, ×50 in GMP.05, ×130 all inside GMP; RBAC 25 concentrated in CEL/AVI) | Same sweep: references census per item |
| sheetIds state: `[D-ANAC02]` ×207 (BAS 66 · CEL 23 · GMP 23 · AVI 95); no other legs in the ANAC bank | Same sweep: sheetIds census — matches wave 48's application |
| Layer-1 family map per ANAC section (CEL → A-family + V overview; GMP → P-family; AVI → V-family) | Listing v2 §4.1 curriculum anchors (CEL.02 A01/A07 · CEL.05 A02 · CEL.10 V07 · CEL.11 V01 · AVI.04 V01/V03 · AVI.06 V02/V05 · GMP.02 P01/P02 · …) |
| Content axis inherited: wave 48 verdicted the numeric perimeter (W 157 · V 50 → CONFERE 199 · DIVERGE 1 corrected by owner decision · SEM LASTRO 7 recorded as state) | Wave-48 confrontation (`producao/confronto-anac-pt-br-terminology-metric-examples.md`) + its application (commit `86febcb`) |
| Listing mandate for this sheet | Listing v2 §4.3 (D-ANAC03 line) and §9 wave 6 |

## 6. Coverage & fidelity flags

- **F-DANAC03-1 — IS nº 141-007 and IS nº 00-003 are not in the local corpus** (inherited F-DANAC01-1): the distribution is stated from the bank's own metadata — 1,800 items whose section/topic structure mirrors the programme — not from the IS text. Subject and topic titles here are the bank's metadata titles. Importing the two IS documents remains a named-source candidate for the §9 enrichment phase.
- **F-DANAC03-2 — the per-module topic split differs from D-ANAC01 §3 by counting basis**: D-ANAC01's table prints BAS 75 · CEL 56 · GMP 48 · AVI 36 topics; this wave's item-level recount (distinct `anacTopicCode` per section, live items only) gives **BAS 71 · CEL 58 · GMP 48 · AVI 38** — the bank total is **215 under both counts**, and no architectural claim of D-ANAC01 depends on the split. Recorded as a counting-basis discrepancy for the final traceability pass; D-ANAC01 is not relitigated, and this sheet uses the item-level count throughout.
- **F-DANAC03-3 — the difficulty field is a template and carries no depth signal**: L1 == L2 in all four modules and L3 ≈ 20% in 46 of 48 sections. This sheet's depth claims therefore rest exclusively on stocking density, numeric demand and topic scope (§3). Any depth reading drawn from difficulty shares would be measuring the bank's construction template, not ANAC's exam.
- **F-DANAC03-4 — the ANAC bank's Layer-1 legs are not in the bank yet** (inherited F-DANAC01-4): only `[D-ANAC02]` ×207 exist; the family map of §3/Units 2–8 is demonstrated at section level against listing §4.1, but per-item `[C##]/[A##]/[P##]/[V##]` legs belong to the ANAC bank phase (§9). Stated, not disguised.
- **F-DANAC03-5 — CEL.03 Entelagem holds 15 live items** (inherited F-DANAC01-3): the survey rating's thinnest point, recorded again here because it is a distribution fact; the app's booklet-draw behaviour for that subject is outside this wave's verified perimeter.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DANAC03-1 — the IS texts are outside the corpus, so the distribution is stated from 1,800 bank items' own metadata; F-DANAC03-2 — the topic-split counting basis is declared where it differs from D-ANAC01; every census figure in §3 was recomputed from the bank files by this wave's sweep, and the digit-keyed and difficulty totals cross-check exactly against waves 48 and 54). *Curricular:* PASS (scope is exactly the listing's §4.3 line — rating distribution and depth; the architecture stays with D-ANAC01, the values with D-ANAC02, the Célula chunking with D-ANAC04, the English thread with R-ANAC03, the licensing frame with R-ANAC01 — nothing invaded). *Examiner:* PASS (placement unicity re-verified item by item in the companion confrontation: 1,800/1,800 items in exactly one module, one section, one topic; the paired-subject depth claims are grounded in the subjects' own topic lists, read in full; the traps of Unit 10 are the distribution's real failure modes). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a distribution; it replaces nothing. The MMA programme's authoritative text is ANAC's **IS nº 141-007** under **RBAC 65**, with **IS nº 00-003** for the exam frame. The theory behind the distribution is taught in the Layer-1 sheets — the A-family for Célula, the P-family for Grupo Motopropulsor, the V-family for Aviônicos, the C-family underneath all three — and the underlying handbooks (FAA-H-8083-30B / 31B / 32B) are in the Hangar 101 Library. The architecture and booklet rule are D-ANAC01; the PT-BR terminology and metric worked examples are D-ANAC02; the Célula subject split is D-ANAC04; the licensing regulation itself is R-ANAC01.
