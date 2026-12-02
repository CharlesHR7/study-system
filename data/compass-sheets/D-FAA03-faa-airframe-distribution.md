# D-FAA03 — FAA Airframe Distribution

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-FAA03** (Layer 3 — assessment delta, FAA) |
| The delta is | **How the Airframe paper distributes its subjects**: fifteen areas in one rating paper — a structures head, a mechanical-systems body, an inspection section whose workbook is a different book, and a quarter of the paper given to electrical, instrument, communication/navigation and cabin-environment systems examined *inside* Airframe, at airframe depth — and where the boundary with avionics depth falls |
| Workbook anchor | This is a placement sheet, not a theory sheet. Its anchors are: the **live AMA bank itself** (600 items in `data/faa-airframe/`, swept programmatically in this wave — placement metadata, references, difficulty, sheetIds); the **content reference every AMA item carries** (each item cites exactly one content source beside its ACS reference, and this wave verified where all 600 content citations land — §3, with one grouped exception of 55); and the listing's own chapter map (§6.2 of listing v2). One verification was run against the workbook text itself: the AMA.IV exception was confirmed against the full text of **FAA-H-8083-30B** (local corpus PDF), Chapter 2 and Chapter 10. The theory lives in the Layer-1 A/V-family sheets; the values layer is D-FAA04; the architecture is D-FAA01; the General trunk is D-FAA02. The ACS document itself is **not in the house corpus** (inherited flag F-DFAA01-1) — area and task titles here are the bank's metadata titles, not quotations of the ACS text |
| Listing v2 anchors | §4.3: D-FAA03 "FAA Airframe Distribution" · FAA · **Class D** — "electricity/instruments/comm-nav/environment assessed inside Airframe; the boundary with avionics depth". The listing's chapter map (§6.2) already names this sheet at 31B Ch. 9: "V07 (+ D-FAA03 placement)" |
| Class / depth | Class D · the depth is the placement itself, stated exactly: what the Airframe paper contains, in what proportions, grounded on which chapters — and what it never asks |
| Agency coverage (listing v2) | FAA: covered — the whole sheet is the FAA Airframe delta · TC: no badge claimed (TC examines the avionics-adjacent subjects in a separate paper, SP-E — its depth sheet is D-TC02, its placement D-TC01) · ANAC: no badge claimed (its Aviônicos is a separate module — distribution is D-ANAC03's) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DFAA03-1 to F-DFAA03-5 in §6; one grouped reference dossier (D-DFAA03-01) in the companion confrontation |

## 2. What this sheet is — and is not

D-FAA01 drew the whole map; D-FAA02 walked into the General trunk. This sheet walks into the **Airframe paper (AMA)** — the largest of the three banks (600 items, fifteen areas) and the one whose internal distribution is least obvious from its name. "Airframe" suggests structures. Structures are indeed its head — but they are a fifth of the paper. The distribution's defining fact is the **embedded systems block**: Aircraft Electrical Systems, Aircraft Instrument Systems, Communication and Navigation Systems and Environmental Systems — 155 items, over a quarter of the paper — are examined *here*, inside the Airframe rating, because the FAA mechanic certificate has **no separate avionics written test**. The same subjects that Transport Canada examines in a dedicated SP-E paper and ANAC in a dedicated Aviônicos module, the FAA folds into Airframe — at airframe depth: installation, wiring practice, system behaviour, servicing. The avionics *depth* — data buses, autoflight logic, FMS, recorders — has no area in this paper at all (§4, Unit 5).

This sheet is **not** the architecture (D-FAA01), **not** the trunk (D-FAA02), **not** theory (the A-family and V-family teach it, once, universally), **not** the values layer (D-FAA04), and **not** a substitute for FAA-S-ACS-1 (§6, F-DFAA03-1). One of its fifteen areas, Airframe Inspection (AMA.IV), is also the bank's one grouped citation defect: its items' content is grounded in a different workbook than the one they cite — stated in full in Unit 6 and in the companion confrontation, never smoothed over.

> **Read the original.** This sheet is a study summary of a placement. The authoritative source for the Airframe test's areas and tasks is the FAA's **Mechanic Airman Certification Standards (FAA-S-ACS-1)**; the theory behind every placement is in FAA-H-8083-31B (and, for AMA.IV, FAA-H-8083-30B), available in the Hangar 101 Library. Where this summary and the official ACS differ, the official ACS governs.

## 3. The distribution map — area by area

Bank census, this wave's sweep (600 items; placement re-verified 600/600 — one rating, one area, one task, ACS reference stating the same address; every item carries exactly two references, the ACS address plus one content source):

| Area | Items | Tasks | Workbook anchor (the items' own citations) | Layer-1 home | Distribution block |
|---|---|---|---|---|---|
| AMA.I Metallic Structures | 70 | 5 | 31B **Ch. 4** ×48 · **Ch. 1** ×14 · **Ch. 5** ×8 | A02 (+ A01, A05) | Structures |
| AMA.II Non-Metallic Structures | 55 | 5 | 31B **Ch. 3** ×14 · **Ch. 6** ×12 · **Ch. 7** ×23 · **Ch. 8** ×6 | A03 (+ A04, A06) | Structures |
| AMA.III Flight Controls | 45 | 5 | 31B **Ch. 2** ×39 · **Ch. 1** ×6 | A07 | Mechanical systems |
| AMA.IV Airframe Inspection | 55 | 4 | **cited:** 31B Ch. 2 ×51 · Ch. 1 ×4 — **grounded:** 30B Ch. 2 (+ Ch. 10) — see Unit 6 | C07 + C12 (method) · **Layer 4: R-FAA02** | Inspection |
| AMA.V Landing Gear Systems | 45 | 4 | 31B **Ch. 13** ×45 | A10 | Mechanical systems |
| AMA.VI Hydraulic and Pneumatic Systems | 52 | 4 | 31B **Ch. 12** ×52 | A09 | Mechanical systems |
| AMA.VII Environmental Systems | 35 | 3 | 31B **Ch. 16** ×35 | A12 | **Embedded systems** |
| AMA.VIII Aircraft Instrument Systems | 40 | 4 | 31B **Ch. 10** ×40 | V01 (+ V05, V06) | **Embedded systems** |
| AMA.IX Communication and Navigation Systems | 35 | 3 | 31B **Ch. 11** ×35 | V02 (+ V03, V04) | **Embedded systems** |
| AMA.X Aircraft Fuel Systems | 40 | 3 | 31B **Ch. 14** ×40 | A11 | Mechanical systems |
| AMA.XI Aircraft Electrical Systems | 45 | 4 | 31B **Ch. 9** ×44 · **Ch. 11** ×1 | V07 | **Embedded systems** |
| AMA.XII Ice and Rain Control Systems | 25 | 3 | 31B **Ch. 15** ×25 | A13 | Mechanical systems |
| AMA.XIII Airframe Fire Protection Systems | 25 | 3 | 31B **Ch. 17** ×25 | A13 (+ P10 principle) | Mechanical systems |
| AMA.XIV Rotorcraft Fundamentals | 25 | 3 | 31B **Ch. 2** ×17 · **Ch. 1** ×8 | A08 | Rotorcraft |
| AMA.XV Water and Waste Systems | 8 | 1 | 31B **Ch. 15** ×8 | **Layer 4: R-FAA04** | Water and waste |
| **Total** | **600** | **54** | 31B citations ×600 (one per item) | | Structures 125 · Mechanical 232 · Inspection 55 · **Embedded 155** · Rotorcraft 25 · Water/waste 8 |

The anchor discipline is nearly as exact as the trunk's: **fourteen of the fifteen areas land on their mapped chapters**, and where an area cites more than one chapter, the split follows the task line precisely (Unit 2). The one exception is structural, not random: AMA.IV's 55 items cite the Airframe handbook while their content lives in the General handbook — Unit 6 states it in full.

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-EMBEDDEDAVIONICS** — avionics-adjacent subjects embedded in a generalist paper at that paper's depth: a subject placed inside AMA is examined once, there, at installation/system depth; its deeper discipline (buses, autoflight, FMS, recorders) is not failed by the candidate — it is *not in this certificate's written system at all*, and lives in other agencies' separate papers and in the V-family sheets. Concepts referenced without redefinition: **CON-GENERALTRUNK** (D-FAA02), **CON-ACSTASKCODE** (D-FAA01), **CON-LEGACYTOPIC** (D-TC04).

## 4. Units

<details>
<summary><strong>Unit 1 — Fifteen areas, six blocks</strong> — the shape of the paper.</summary>

- The Airframe paper is a **distribution**, not a subject: 600 items across 15 areas and 54 tasks — the widest spread of the three papers (AMG: 10 areas/44 tasks in 400; AMP is the third zoom, D-FAA01's census). Read as blocks: **structures 125** (I–II), **mechanical systems 232** (III, V, VI, X, XII, XIII), **inspection 55** (IV), **embedded systems 155** (VII, VIII, IX, XI), **rotorcraft 25** (XIV), **water and waste 8** (XV).
- The two heaviest single areas are Metallic Structures (70) and Non-Metallic Structures (55, tied with Airframe Inspection) — the paper's head is structural, as its name promises. But the systems body outweighs the head: mechanical + embedded = 387 items, **64.5% of the paper**. An "Airframe" candidate is, by weight, mostly a systems candidate.
- The tail is honest about weight: Rotorcraft Fundamentals (25) and Water and Waste (8, the bank's thinnest area anywhere) close the paper. Their placement is real but light — the census states the bank's weight, not the ACS's weighting (F-DFAA01-3's caution, inherited).
</details>

<details>
<summary><strong>Unit 2 — Structures: the head, and the task-line chapter splits</strong> — areas I and II.</summary>

- **Metallic Structures (I, 70)** is the paper's largest area and its calculation home: structural basics and stresses (I.A ×14, citing **Ch. 1** — the structures chapter), sheet-metal layout and bending (I.B ×18), riveting and fastening (I.C ×18) and damage assessment and repair (I.D ×12) citing **Ch. 4** — the metal-repair chapter, 48 citations in all — and welding in airframe structures (I.E ×8) citing **Ch. 5**, the welding chapter. Three chapters, each claimed by exactly the tasks it teaches: the same reach-outside-the-primary-chapter pattern the trunk showed in AMG.IX.D, at larger scale. Layer-1 homes: A02 (repair), A01 (basics), A05 (welding).
- **Non-Metallic Structures (II, 55)** splits one chapter per task with no overlap at all: fabric covering (II.A ×14 → **Ch. 3**), wood structures (II.B ×12 → **Ch. 6**), composites construction and composite inspection/repair (II.C ×15 + II.D ×8 → **Ch. 7**, 23 citations), painting and finishing (II.E ×6 → **Ch. 8**). Homes: A03 (fabric/wood), A04 (composites), A06 (painting) — the same four subjects ANAC examines as separate matérias (the chunking delta is D-ANAC04's).
- Together the two areas are 125 items with **32 digit-keyed keys** (I ×22, II ×10) — bend allowance, layout and rivet mathematics concentrated in I: all five of the AMA bank's "calculate" stems sit in Area I (FAA-AIR-01-019/024/028/030/044). As in the trunk, the verb is rare; unlike the trunk, here it at least points at the right area.
</details>

<details>
<summary><strong>Unit 3 — The mechanical systems body</strong> — areas III, V, VI, X, XII, XIII: one chapter each.</summary>

- Six areas, 232 items, and the strictest citation discipline in the paper: **five of the six cite exactly one chapter, every item** — Landing Gear (V ×45 → **Ch. 13**), Hydraulics and Pneumatics (VI ×52 → **Ch. 12**), Fuel (X ×40 → **Ch. 14**), Ice and Rain (XII ×25 → **Ch. 15**), Fire Protection (XIII ×25 → **Ch. 17**). For these areas "read the chapter" is again a complete instruction: area, chapter and Layer-1 sheet coincide (A10, A09, A11, A13).
- **Flight Controls (III, 45)** is the body's one split: rigging-side tasks cite **Ch. 2** (×39 — aerodynamics, assembly and rigging), while the control-surfaces/aerodynamic-basics task (III.A) also draws **Ch. 1** ×6. Home A07 — whose own anchor is that same Ch. 2 span.
- The body's numeric weight is low (32 digit-keyed in 232): this is the paper's identification-and-behaviour block — what a system does, how it is inspected, what a failure looks like — not its calculation block. The calculations live in the head (Unit 2) and in the trunk behind it (D-FAA02).
</details>

<details>
<summary><strong>Unit 4 — The embedded systems block: the delta itself</strong> — areas VII, VIII, IX, XI (155 items, 25.8% of the paper).</summary>

- **Aircraft Electrical Systems (XI, 45)** — generation and distribution (XI.A ×13), wiring practices (XI.B ×14), circuit protection and switching (XI.C ×8), bonding, shielding and lighting (XI.D ×10) — all citing **31B Ch. 9**, the aircraft-electrical-system chapter, with a single reach outside it (Unit 5). Home: **V07**. This is AMG.X's fundamentals spent as installation: the trunk asked what a circuit does; this area asks how it is wired, protected and bonded in the airframe. The listing's chapter map names this sheet at exactly this junction (§6.2: Ch. 9 → "V07 (+ D-FAA03 placement)").
- **Aircraft Instrument Systems (VIII, 40)** — pitot-static (VIII.A ×12), gyroscopic (VIII.B ×10), magnetic compass and engine instruments (VIII.C ×9), electronic instruments and warning systems (VIII.D ×9) — all citing **Ch. 10**. Homes: **V01**, with V05/V06 territory touched at system level. Digit-keyed keys: exactly **1 in 40** — the paper's least numeric systems area; it examines recognition and behaviour, not computation.
- **Communication and Navigation Systems (IX, 35)** — radio fundamentals and communications (IX.A ×11), navigation systems (IX.B ×13), transponder, ADS-B and antennas (IX.C ×11) — all citing **Ch. 11**. Homes: **V02** (+ V03 surveillance, V04 integration at awareness level). Its 12 digit-keyed keys are the embedded block's densest cluster — the frequency bands and channel facts the workbook prints as values (wave 47 verdicted AIR-09 ×11 of them, all CONFERE).
- **Environmental Systems (VII, 35)** — cabin pressurization (VII.A ×11), air-cycle and vapor-cycle cooling (VII.B ×10), heating and oxygen (VII.C ×14) — all citing **Ch. 16**. Home: **A12** — the one embedded area whose Layer-1 home is an A-sheet, not a V-sheet: cabin atmosphere is airframe doctrine that happens to be a system.
- Why "embedded" is the right word: none of these four areas has a paper of its own in the FAA system. A candidate meets wiring, instruments, radios and pressurization **inside the Airframe rating or nowhere** — CON-EMBEDDEDAVIONICS. The contrast is structural, not rhetorical: TC gives the same workbook spans a separate SP-E paper (placement D-TC01, depth D-TC02); ANAC gives them a separate Aviônicos module (distribution D-ANAC03). The FAA's choice is distribution — this sheet.
</details>

<details>
<summary><strong>Unit 5 — The boundary with avionics depth</strong> — what this paper never asks.</summary>

- Read the embedded block's task list against the V-family's map and the boundary is exact. AMA asks: generation/distribution, wiring, protection, bonding; pitot-static, gyros, compass, engine instruments, electronic instruments *and warning systems*; radio fundamentals, navigation systems, transponder/ADS-B/antennas; pressurization, cooling, heating, oxygen. AMA never asks: **data buses and digital architecture** (V04), **autoflight, flight director logic, FMS and autoland** (V05), **recorders and BITE fault isolation** (V06) — no AMA area or task names them. VIII.D "Electronic Instruments and Warning Systems" is the boundary marker: displays and warnings as airframe systems, yes; the digital integration behind them, no.
- The bank's single cross-boundary citation sits exactly on the line: **FAA-AIR-11-037**, in XI.D (Bonding, Shielding and Lighting), asks about static discharger wicks — and cites **Ch. 11**, not Ch. 9: the workbook treats the wick with its antenna/static material, and the bank follows the workbook. One item in 600 — the exception that shows the rule is the workbook's organisation, not the area's.
- The depth trap is symmetric, as in the trunk (D-FAA02, Unit 3): answering an AMA systems question at avionics depth wastes the paper's marks; answering a TC SP-E or ANAC Aviônicos question at AMA depth loses that paper's. The sheets keep the depths apart so the candidate can too: V01–V07 teach the discipline; this sheet teaches where the FAA stops asking.
</details>

<details>
<summary><strong>Unit 6 — AMA.IV Airframe Inspection: the section whose workbook is another book</strong> — the wave's grouped finding, stated in full.</summary>

- Area IV (55 items) examines: required inspections and programs (IV.A ×16), inspection methods and techniques (IV.B ×13), structural inspection and damage evaluation (IV.C ×13), records, ADs and return to service (IV.D ×13). Its items cite **FAA-H-8083-31B** — Ch. 2 ×51, Ch. 1 ×4.
- The content does not live there. 31B Ch. 2 is *Aerodynamics, Aircraft Assembly, and Rigging* (its spans ground A07 and AMA.III/XIV); it contains no doctrine of annual inspections, Inspection Authorization, conformity against the TCDS, life-limited-parts status, or 14 CFR 43.11 record entries — the very subjects IV's stems ask about (samples: FAA-AIR-04-001 airworthiness's two conditions · -04-002 who may perform an annual · -04-017 conformity starting from the TCDS · -04-030 life-limited parts status · -04-043 the 43.11 entry · -04-044 the return-to-service certification statement).
- The content's real home was verified in this wave against the workbook text itself: **FAA-H-8083-30B, Chapter 2** — *Regulations, Maintenance Forms, Records, and Publications* — carries the Part 43 inspection/record doctrine (approval for return to service, maintenance records incl. the life-limited-parts status entry, disposition of life-limited parts, conformity inspections), and **30B Chapter 10** — *Inspection Concepts and Techniques* — carries the method side. That pair is exactly the anchor the listing fixes for **R-FAA02** ("30B Cap. 2 + Cap. 10, parte documental"), and IV's method content is C07/C12's. The mis-citation is systematic and explicable — the chapter *number* 2 is right; the *book* is wrong — but as cited, the reference does not support the content: **SEM LASTRO ×55, one grouped defect**, dossier **D-DFAA03-01** in the companion confrontation (proposed disposition: reattribute the content reference to FAA-H-8083-30B, content byte-identical — the standing house pattern of D-C02-01; the per-item Ch. 2 / Ch. 10 assignment is verified at application, and R-FAA02's production will confirm the fine rule set against these same references, listing §10.3).
- Study consequence, stated plainly so no student is misled meanwhile: for AMA.IV, prepare from the General handbook's records and inspection chapters and from the regulation — the Layer-4 sheet R-FAA02 is this area's home, not any Airframe chapter.
</details>

<details>
<summary><strong>Unit 7 — Rotorcraft inside the fixed-wing paper</strong> — area XIV.</summary>

- **Rotorcraft Fundamentals (XIV, 25)** — rotor systems and structures (XIV.A ×8, citing **Ch. 1**), helicopter aerodynamics (XIV.B ×9) and controls, tracking and vibration (XIV.C ×8), both citing **Ch. 2**'s rotary span (×17 in all). Home: **A08**.
- The placement is the FAA mirror of TC's (D-TC04): a fixed-wing mechanic paper carrying a helicopter section, examined at fundamentals depth — the A&P candidate is certified for a world that includes rotorcraft whether or not he ever tracks a blade. The difference is one of weight and honesty: TC's rotary sets are the owner's own exam testimony (AF-140/150); the FAA's is a single 25-item area inside Airframe, and this sheet claims no more for it than the census shows.
</details>

<details>
<summary><strong>Unit 8 — Water and Waste: the thinnest area, and the paper's only figures</strong> — area XV.</summary>

- **Water and Waste Systems (XV, 8)** — one task (XV.A Potable Water and Waste Systems ×8), the smallest area in any of the three banks (D-FAA01 already flagged it: AMA.XV ×8, AMP.XI APU ×8 are the two thin areas). It cites **Ch. 15** ×8 — the ice-and-rain chapter it shares with AMA.XII: the listing's chapter map gives Water and Waste **no chapter of its own**, and its Layer-4 home is **R-FAA04**, whose declared source is this bank area itself ("sem capítulo próprio nos manuais AMT; fonte declarada na ficha"). The citation follows the workbook's organisation; the sheet records the fact without dressing it as a chapter anchor (F-DFAA03-4).
- The bank's only figure items live here: **FAA-AIR-15-007 and FAA-AIR-15-008** carry the figure field (Figures 15-47 and 15-48 of 31B Vol. 2, Ch. 15 — the <45 °F threshold pair whose support was built in the Lista A figure work). Two items in 600: in the Airframe paper, as in the whole bank, the figure channel is a foothold, not a feature (F-DFAA01-4, inherited).
</details>

<details>
<summary><strong>Unit 9 — Depth profile: the least numeric paper</strong> — difficulty and digits inside AMA.</summary>

- Difficulty census across the 600: **L1 ×238 · L2 ×241 · L3 ×121** — the L3 share is **20.2%**, the bank-wide profile (20.4%, D-FAA01). **Every one of the fifteen areas contains all three levels** (L3 per area ranges 2–16; even the 8-item XV spans 3/3/2). The heaviest L3 ground is the structures head (I ×16) — the paper's hardest area is its first.
- Numeric density is the mirror of the trunk's: **108 digit-keyed items in 600 (18.0%)**, against AMG's 155 in 400 (38.8%). The Airframe paper examines behaviour, identification and procedure; its calculation cluster is concentrated (Area I ×22, IV's regulation numbers ×20) rather than spread. A candidate who prepares AMA as a calculation paper misreads the distribution — the calculations were the trunk's job (D-FAA02), and this paper presumes them.
- All 600 items are single-choice; the `status` field is uniformly `draft`, carrying no signal (inherited observation F-DFAA01-2, re-confirmed for AMA: 600/600).
</details>

<details>
<summary><strong>Unit 10 — Exam traps of the distribution</strong> — where Airframe marks are lost.</summary>

- **Preparing "Airframe" as structures**: structures are 125 of 600. The systems body (387) is the paper; a structures-only preparation abandons two-thirds of it before the first question.
- **Treating the embedded block as someone else's exam**: there is no FAA avionics written test to catch wiring, instruments, comm/nav or pressurization later. What is missed in VII/VIII/IX/XI is missed outright — CON-EMBEDDEDAVIONICS is CON-GENERALTRUNK's twin: examined once, here, or nowhere.
- **Importing avionics depth**: buses, FMS and autoland detail earn nothing in AMA — the paper stops at VIII.D. Depth spent past the boundary is time taken from the areas that are actually asked.
- **Studying AMA.IV from the Airframe handbook**: the area's doctrine is records, programs and return to service — General-handbook and regulation material (Unit 6). The citation in the bank points at the wrong book; the subject itself is unambiguous, and R-FAA02 will be its sheet.
- **Skipping the tail**: Rotorcraft (25) and Water and Waste (8) are small, finite and cheap to close — 33 items of defined scope at the paper's edge, against re-studying a 70-item area for the same marks.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| AMA census: 600 items, 15 areas, 54 tasks, per-area/per-task counts | The bank files `data/faa-airframe/*.json` (15 files) — this wave's programmatic sweep (`~/workspace/.scratch/dfaa03/sweep.py`, `sweep2.py`, `sweep3.py`) |
| Placement re-verified 600/600 (rating/section/topic prefix chains, topicPath, ACS topic == item topic, uniform titles per code) | Same sweeps: per-item placement checks, 0 problems |
| Every AMA item carries ACS + exactly one content source (2 references ×600, no exceptions) | Same sweeps: references census per item |
| Chapter landings per area (table in §3), incl. task-line splits in I, II, III, XIV and the single Ch. 11 citation in XI (FAA-AIR-11-037, static discharger wicks, XI.D) | Same sweeps: locator chapter extraction per area and per task |
| AMA.IV content samples (FAA-AIR-04-001/002/017/030/043/044 stems and explanations) | `data/faa-airframe/04_airframeInspection.json`, read directly in this wave |
| AMA.IV's true workbook home: 30B Ch. 2 carries the Part 43 records/RTS/life-limited/conformity doctrine; 30B Ch. 10 is Inspection Concepts and Techniques | Full text of FAA-H-8083-30B (local corpus PDF, extracted in this wave): Ch. 2 body (§43.5 approval for return to service · §43.10 disposition of life-limited parts · §43.12 maintenance records · records-content list incl. "current status of life-limited parts" · conformity-inspection passages) and Ch. 10 chapter head |
| 31B Ch. 2 is Aerodynamics, Aircraft Assembly & Rigging (the cited chapter's actual subject) | Listing v2 §6.2 chapter map; its spans were read in waves A07/C13/A08 |
| Wave-47 values confrontation covered the AMA W/V perimeter: 68 items legged `[D-FAA04]`, all CONFERE (bank-wide 284/0/1; the single SEM LASTRO is AMP's FAA-PWR-10-017); AMA distribution of the legs: I ×21 · II ×8 · III ×5 · VI ×7 · VII ×1 · IX ×11 · X ×2 · XI ×9 · XII ×2 · XIII ×1 · XV ×1 — **no AIR-04 (AMA.IV) items in the W/V perimeter** | Wave 47 confrontation (`producao/confronto-faa-handbook-values-worked-examples.md`: AIR-01 ×10W+9V · AIR-02 ×9V · AIR-03 ×5V · AIR-06 ×3W+3V · AIR-09 ×11V · AIR-10 ×2V · AIR-11 ×9V · AIR-12 ×2V · AIR-13 ×1V · AIR-15 ×1V) + this wave's sheetIds census (68/68 legs present) |
| Difficulty census L1 238 · L2 241 · L3 121; every area spans L1–L3 | Same sweep: `difficulty` field per area |
| Digit-keyed census: 108 in AMA (I 22 · IV 20 · IX 12 · XI 11 · II 10 · VI 8 · III 7 · XIII 6 · XII 4 · X 2 · XIV 2 · V 1 · VII 1 · VIII 1 · XV 1); "calculate" stems in AMA: exactly 5, all in Area I | Same sweep: correct-option text scan + stem keyword scan |
| Figure items in AMA: exactly 2 (FAA-AIR-15-007/008, Figs. 15-47/15-48) | Same sweep: `figure` field census; figure provenance from the Lista A figure-support work (31B Vol. 2, Ch. 15) |
| No AMA item carries a Layer-1 `[A##]`/`[V##]` leg yet (only `[D-FAA04]` ×68; 532 items carry no leg) | Same sweep: sheetIds census |
| Distribution map (area → chapter → Layer-1 home) | Listing v2 §6.2 (31B chapter map) + §4.1 (A/V-family anchors), confirmed against the items' own citations — with the AMA.IV exception stated |
| Listing mandate for this sheet | Listing v2 §4.3 (D-FAA03 line), §6.2 (Ch. 9 placement note) and §9 wave 6 |

## 6. Coverage & fidelity flags

- **F-DFAA03-1 — inherited: FAA-S-ACS-1 not in the local corpus** (F-DFAA01-1, carried forward): area and task titles are the bank's metadata titles, concordant with the ACS locators every item cites (600/600 topic-identical); they are not quotations of the ACS text. Importing FAA-S-ACS-1 remains a named-source candidate for the §9 enrichment phase.
- **F-DFAA03-2 — the AMA.IV citation defect (grouped dossier D-DFAA03-01)**: 55 items cite FAA-H-8083-31B (Ch. 2 ×51, Ch. 1 ×4) for content that lives in FAA-H-8083-30B Ch. 2 (+ Ch. 10 method side) — verified in this wave against the 30B full text and against IV's own stems/explanations. The content is sound (it is the standard inspection/records doctrine, and its regulation numbers confront the CFR in R-FAA02's wave, not here); the reference is false. Disposition proposed under the standing house pattern (D-C02-01 precedent): reattribute doc to FAA-H-8083-30B with the per-item chapter assignment (Ch. 2 primary; Ch. 10 method items; any IA-privilege item to Ch. 13's span via R-FAA01) verified at application — content byte-identical. Until applied, this sheet and the confrontation state the defect openly wherever IV is described.
- **F-DFAA03-3 — the Airframe paper's Layer-1 legs are not in the bank yet**: no AMA item carries an `[A##]`/`[V##]` sheetIds leg; the only legs present are wave 47's `[D-FAA04]` ×68 on the values perimeter, and 532 AMA items carry no leg at all. This sheet *demonstrates* the area→chapter→sheet grounding at area level (each area's items cite the chapter its Layer-1 home teaches — verified citation by citation, AMA.IV excepted and flagged), but the per-item legs belong to the FAA bank phase (§9). Stated, not disguised: the map is proven; the per-item linkage is scheduled, not done.
- **F-DFAA03-4 — AMA.XV's chapter is shared, not its own**: Water and Waste cites Ch. 15, the ice-and-rain chapter, because the workbook gives it no chapter of its own (listing §6.2) and its Layer-4 sheet R-FAA04 declares the bank area itself as source. The citation is the workbook's organisation, honestly recorded — but no "chapter anchor" is claimed for XV beyond that fact, and the two figure items it carries (15-007/008) remain the bank's only figure support in AMA (F-DFAA01-4, inherited).
- **F-DFAA03-5 — locator granularity**: all 600 AMA content locators are chapter-only ("FAA-H-8083-31B, Chapter N", no section or paragraph element). The citation standard's finer locators (document + chapter + section + paragraph) are therefore demonstrated for AMA only at chapter level in this wave; section-level assignment — including the AMA.IV per-item split in F-DFAA03-2 — belongs to the application/bank phase, where the workbook text is open per item. Recorded, not filled in from memory.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DFAA03-1 — ACS text outside the corpus, inherited; F-DFAA03-2 — the AMA.IV reference is false as cited, verified against the 30B full text in this wave and raised as grouped dossier D-DFAA03-01, not harmonised; F-DFAA03-5 — chapter-only locators; every census figure in §3 was recomputed from the bank files by this wave's sweeps, including the chapter-landing verification of all 600 content citations and the task-line splits; inherited tallies re-read from the wave-47 report). *Curricular:* PASS (scope is exactly the listing's §4.3 line — the Airframe distribution and the avionics boundary; the architecture stays with D-FAA01, the trunk with D-FAA02, the Powerplant zoom and the regulation content with their own sheets — nothing invaded). *Examiner:* PASS (placement unicity for the Airframe paper verified item by item in the companion confrontation: 600/600 items sit in exactly one area and one task of exactly one test, with the ACS reference stating the same address; workbook-anchor verdicts 545 CONFERE / 55 SEM LASTRO grouped as one defect; the traps of Unit 10 are the distribution's real failure modes). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a placement; it replaces nothing. The Airframe test's authoritative area and task text is the **FAA Mechanic Airman Certification Standards (FAA-S-ACS-1)**. The theory behind the distribution is **FAA-H-8083-31B** — chapters 1–17 ground fourteen of its fifteen areas — available in the Hangar 101 Library and taught in the Layer-1 A-family and V-family sheets; the fifteenth area, Airframe Inspection, is grounded in **FAA-H-8083-30B** chapters 2 and 10 and in **14 CFR Parts 43, 65 and 91**, confronted in sheet R-FAA02. The values layer is D-FAA04, the whole-exam architecture is D-FAA01, and the trunk this paper presumes is D-FAA02.
