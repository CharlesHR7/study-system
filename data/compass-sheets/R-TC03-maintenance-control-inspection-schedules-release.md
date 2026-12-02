# R-TC03 — TC Maintenance Control, Inspection, Schedules & Release

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **R-TC03** (Layer 4 — regulation & agency-only sheets, TC) |
| The system is | **Canadian maintenance is a chain with one gate at the end: work is controlled (an operator's maintenance control system, CAR 706), scheduled (approved schedules under Standard 625), inspected on prescribed cycles (Standard 625 / Standard 571 test regimes), performed to a standard that sometimes demands a second pair of eyes (CAR 571), and nothing returns to service until a person certifies it with the maintenance release (CAR 571.10) — in the regulation's own words. This sheet teaches the control layer, the inspection cycles, the schedules and the release: who controls maintenance, when inspections fall due, what a schedule may and may not do, and what the signature at the end actually says** |
| Source anchor | This is a regulation sheet, and its discipline is stated plainly: **the CARs and Standards text is not in the house corpus** (flag F-RTC03-1, inherited from F-RTC01-1). The sheet is grounded in what was actually read: (1) the **Lista A REGS verification dossiers, regs-2 lote** (`auditoria/achados-regs-2-tecnico.md`, `achados-regs-2-editor.md`, `batch-regs-2.md`) — the programme record that examined the Standards sections 7.0–35.0 against the live official text (CAR 571.10(2) read and quoted in the release-statement detail); (2) the **house primary-source verification of Standard 625, Appendix C, item 12** (`producao/verificacao-std625-elt-2026-12-01.md`) — the current official text read directly at tc.canada.ca, which grounds the ELT unit in the primary source, not in a dossier; (3) the **bank's own metadata and the 13 items** confronted in the companion report, swept programmatically this wave; (4) the **house CARs guide** (Compass Guide 5, `src/lib/compass.ts`), verified in the Compass audit programme against retrieved official sources, and wave 57/58's verified positions (MPM × MCM, AMO PRM × operator PRM). No provision is quoted beyond what those verified records carry |
| Listing v2 anchors | §4.4: R-TC03 "TC Maintenance Control, Inspection, Schedules & Release" · TC · **Class D** — traceable scope "Standards 16.0, 19.0, 20.0, 21.0, 26.0". The frame those sections live in is R-TC01; who may sign is R-TC02; records, parts and directives are R-TC04 |
| Class / depth | Class D · the depth is the control-and-release chain itself: the operator's control system and its manual, the prescribed inspection cycles (pitot-static, the post-2019 ELT regime, abnormal-occurrence inspections), the approved-schedule architecture (Appendix B, progressive completeness, hard time), the independent inspection, and the maintenance release — universal trigger, prescribed words, one recognized condition |
| Agency coverage (listing v2) | TC: covered — the whole sheet is the TC control/inspection/schedule/release frame · FAA: no badge claimed (the FAA inspection/records/return-to-service frame is R-FAA02) · ANAC: no badge claimed (the ANAC execution/records framework is R-ANAC02) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA depth claimed) |
| Gate verdict | **PASS WITH FLAGS** — flags F-RTC03-1 to F-RTC03-7 in §6; the companion confrontation carries one content dossier (D-RTC03-C1) and one grouped routine dossier (D-RTC03-01) |

## 2. What this sheet is — and is not

R-TC01 drew the frame and R-TC02 populated its people. This sheet follows the work itself through the Standards exam's operational grouping: **inspection (16.0)**, **maintenance control systems (19.0)**, **the maintenance release (20.0)**, **maintenance schedules (21.0)** and **performance of work (26.0)**.

The sheet's one teaching idea is that **maintenance is controlled before it is performed, and certified before it counts**. An operator does not improvise how maintenance is managed — the system is written in an approved manual and owned by a named person. Inspections do not fall due when someone remembers them — the standards prescribe the cycles, and 2019 redrew one of them. A schedule does not shrink the required work — a progressive program must still deliver the whole inspection inside twelve months. And at the end of every job stands the same gate: the maintenance release, whose words the regulation itself prescribes.

This sheet is **not** the framework itself (R-TC01), not who may sign (R-TC02 — the authorities behind the signature), and not records, parts, ADs or modifications (R-TC04). The *method* of inspection and documentation as a craft lives in the Layer 1 sheets (C07, C12); this sheet is the regulatory frame those methods answer to. It is **not** a substitute for CAR 571/605/706 or Standards 571/625 (§7), and it does not reproduce the study cards some bank items were drafted from — those notes are provenance records, never a source here (F-RTC03-3).

> **Read the original.** This sheet is a study summary of a regulatory system. The authoritative texts are the **Canadian Aviation Regulations (SOR/96-433)** — CAR 571, CAR 605, CAR 706 — and their incorporated **Standards 571 and 625** of the Airworthiness Manual, published by the Government of Canada (laws-lois.justice.gc.ca and Transport Canada) and referenced from the Hangar 101 Library. Where this summary and the regulations differ, the regulations govern.

## 3. The control-and-release map

Bank census, this wave's sweep (placement re-verified 13/13; every anchor item read in full):

| Exam section | Items | Home | What it owns |
|---|---|---|---|
| **16.0 Inspection (Standards)** | 3 | **Standard 625 / Standard 571** | The prescribed test and inspection cycles: pitot-static, ELTs, abnormal occurrences |
| **19.0 Maintenance Control Systems (Standards)** | 2 | **CAR 706** | The air operator's control system: its manual (MCM) and its owner (the operator's PRM) |
| **20.0 Maintenance Release (Standards)** | 3 | **CAR 571.10** | The gate itself: when a release is required, what it must say, when it may be conditional |
| **21.0 Maintenance Schedules (Standards)** | 3 | **Standard 625 App. B / App. C** | The approved schedules: the small-aircraft schedule, progressive completeness, hard time |
| **26.0 Performance of Work (Standards)** | 2 | **CAR 571 / Standard 571** | How work is performed and checked: the independent inspection, the test-flight judgment |
| **The sheet's anchor set** | **13** | | |

The map's defining properties, stated once here and proven unit by unit below:

- **Control precedes work.** For an air operator, maintenance is managed inside a **maintenance control system** described in the **MCM** and approved under CAR 706 — a different book from the AMO's MPM (R-TC02), owned by a different PRM.
- **Cycles are prescribed, not remembered.** Pitot-static systems run on a **24-month** cycle; the ELT regime was **split in 2019** by test type and frequency band; abnormal occurrences trigger their own inspections from **Appendix G** of Standard 625, before further flight.
- **A schedule redistributes work; it never deletes it.** The approved schedule for small piston-powered aircraft is **Appendix B, Part 1**; a progressive program must still complete the whole inspection **within each 12 months**.
- **The release is the gate, and its words are prescribed.** Every maintenance task — minor or major, private or commercial, AMO or independent — ends in a maintenance release before return to service; the statement it carries is the regulation's own sentence; and the release may be made conditional in exactly one recognized way.
- **Some work demands a second pair of eyes.** Work affecting engine or flight controls requires an **independent inspection by at least two persons, both signing** — a performance-of-work rule, not a courtesy.
- This sheet introduces **CON-RELEASEGATE** (§3, concepts): *the maintenance release is the single gate between work and flight — universal in trigger (any maintenance), prescribed in wording (conformity with the applicable airworthiness requirements), and conditionable in one recognized way only (a satisfactory test flight, judged by the person who signs).* Concepts referenced without redefinition: **CON-WHATWHOHOW** (R-TC01) and **CON-CERTAUTHORITY** (R-TC02 — this sheet presumes the signer holds the authority; it teaches what the signature must do).

## 4. Units

<details>
<summary><strong>Unit 1 — Two layers: control and work</strong> — where each section of this sheet legally lives.</summary>

- **CAR 706** owns the operator's control layer (section 19.0): the system inside which a commercial operator's maintenance is planned, defect-controlled and recorded. **CAR 571 / Standard 571** own the work layer's rules of performance and certification (sections 20.0 and 26.0). **Standard 625** owns the equipment and maintenance standards the work answers to: the inspection cycles of section 16.0 and the schedules of section 21.0.
- The exam's grouping is the first lesson: control (19.0) sits between inspection (16.0) and release (20.0) because that is the order of a real job — the system controls it, the standards time it, the release closes it.
- Every question in this perimeter is answered by first naming the layer: *is this about the operator's system, the prescribed cycle, the schedule, the performance rule, or the gate?*
</details>

<details>
<summary><strong>Unit 2 — The 24-month rhythm: pitot-static and altimeter systems</strong> — section 16.0's first cycle.</summary>

- Pitot and static pressure systems — and the altimeter systems tested with them — are inspected and tested at intervals **not exceeding 24 months**, in accordance with the test requirements of **Appendix B to Standard 571**. It is the system's basic biennial rhythm.
- The distractors are the neighbouring cycles, each with its own owner: **12 months** is the ELT operational-test interval (Unit 3) · **5 years** is the Appendix C interval for fixed-pitch propellers (and the water-activated ELT) · 36 months belongs to nothing in this family.
- Learn the cycles as a set, not as isolated numbers: this perimeter — and the Standards exam generally — prices the confusion between them.
</details>

<details>
<summary><strong>Unit 3 — The ELT regime after 2019: test type × frequency band</strong> — the split, taught from the primary text.</summary>

- Since **2019/08/01**, **Standard 625, Appendix C, item 12** separates ELT maintenance by transmitter band and by test type (this unit is grounded in the official text itself, read in the house primary-source verification — not in a secondary summary):
  - **406/121.5 MHz ELT, non-water-activated battery:** **operational test every 12 months** and **performance test every 24 months**, both in accordance with Appendix G to Standard 571.
  - **121.5 MHz-only ELT, non-water-activated battery:** maintenance at intervals not exceeding **12 months** (the performance-test requirements in Standard 571).
  - **Water-activated battery ELTs** (either band): intervals not exceeding **5 years**.
- The pre-2019 flat rule — "an ELT is inspected and tested every 12 months" — is dead for the 406 MHz equipment that is now the standard fit. A question that does not name the test type and the band is asking about a rule that no longer exists in that form; the bank item in this perimeter is written in the corrected form, and this unit teaches why.
- Transport Canada's own Advisory Circular **AC 571-025** confirms the change and its date — the amendment "distinguished between 121.5 MHz capable ELTs and 406 MHz capable ELTs."
</details>

<details>
<summary><strong>Unit 4 — After abnormal occurrences: Appendix G</strong> — the conditional inspections.</summary>

- Lightning strike, heavy or overweight landing, flight through severe turbulence: these events suspend the normal schedule logic. The inspection procedures to be followed after them are set out in **Appendix G to Standard 625 — Inspection after Abnormal Occurrences** — conditional inspections that must be completed before the aircraft flies again.
- The appendix map of Standard 625 is itself examinable, and the distractors are its real neighbours: **Appendix B** holds the maintenance schedules (Unit 9) · **Appendix C** holds out-of-phase tasks and equipment requirements (Units 3 and 9) · **Appendix F to Standard 571** — the other book — covers ATC transponder performance tests.
- The principle beneath the address: an abnormal occurrence creates a *suspect* aircraft, and the standard, not the operator's optimism, defines what restores it.
</details>

<details>
<summary><strong>Unit 5 — The operator's book: the MCM</strong> — section 19.0's manual, and the MPM boundary.</summary>

- An air operator sets out its **maintenance control system** — how maintenance is controlled, defects are managed and records are kept — in the **maintenance control manual (MCM)**, which must be **approved by the Minister** (CAR 706.01, as cited by the bank).
- The boundary with R-TC02 is the section's first trap: the **MPM** belongs to an **AMO** and describes the maintenance organization's own policies; the **MCM** belongs to an **air operator** and describes its control system. Same shelf, different owners, different rules (CAR 573 × CAR 706). The journey log is a record the system produces, not the manual that describes the system; the operations manual governs flight operations, not maintenance control.
- When a question says "air operator," reach for the MCM before anything else.
</details>

<details>
<summary><strong>Unit 6 — The operator's PRM: responsibility inside the control system</strong> — the second PRM.</summary>

- Within the operator's maintenance control system, **overall responsibility for the control of maintenance rests with the person responsible for maintenance appointed by the operator** — defect control, airworthiness directive compliance and the use of appropriately rated AMOs all answer to that office.
- This is the *second* PRM of the R-TC family, and the two must not be merged (R-TC02, Unit 8): the **AMO's PRM** is qualified under **Standard 573** and answers for an approved organization's maintenance; the **operator's PRM** carries the **control system** under **CAR 706**. The QA manager runs the audit program — audits verify the system, they do not own it; the chief pilot owns flight operations; the Transport Canada inspector oversees from outside and owns nothing inside the system.
- Same title, different grant, different boundary — CON-CERTAUTHORITY applied to responsibility rather than signature.
</details>

<details>
<summary><strong>Unit 7 — The gate: a release for all maintenance</strong> — section 20.0's universal rule.</summary>

- A **maintenance release is required for all maintenance carried out on an aircraft, before the aircraft is returned to service** (CAR 571.10). The trigger is maintenance itself — not its classification, not its setting.
- The distractors mark the universality by trying to shrink it: not only after a **major** repair or modification (minor maintenance equally requires a release) · not only for **commercially** operated aircraft (private aircraft are released under the same rule) · not only for work performed **inside an AMO** (the independent AME signs releases too — that is the licence's primary privilege, R-TC02 Unit 3).
- This is CON-RELEASEGATE's first property: there is no maintenance so small that it returns an aircraft to service uncertified.
</details>

<details>
<summary><strong>Unit 8 — The words of the release</strong> — the prescribed statement, quoted exactly.</summary>

- A maintenance release must include the prescribed statement, or words to a similar effect. The regulation's own sentence (**CAR 571.10(2)**, read in the Lista A verification) is: **"The described maintenance has been performed in accordance with the applicable airworthiness requirements."**
- The examinable word is the last one: **requirements**, not "standards." In a regulations exam, the exact wording is the object — a certification that quotes the regulation must quote it as written. (The companion confrontation carries the bank item's "standards" wording as content dossier **D-RTC03-C1**; this unit teaches the verified text.)
- What the statement is not: not a claim about the manufacturer's instructions (those may govern *how* work is done; the release certifies conformity with the airworthiness requirements) · not a condition report ("serviceable and fit for flight" describes a state, not a certification of work performed) · not a credential claim (the signatory's licence and authority are established by the signature itself, under R-TC02's map).
</details>

<details>
<summary><strong>Unit 9 — Schedules: Appendix B, progressive completeness, hard time</strong> — section 21.0's architecture.</summary>

- The **approved inspection schedule for small, piston-powered aircraft** is **Appendix B, Part 1, to Standard 625**. Its neighbours are the distractors: Appendix A lists elementary work tasks · Appendix C holds out-of-phase tasks and equipment requirements · Appendix D addresses operators' approved maintenance schedules.
- A **progressive inspection program** spreads the inspection into segments across the year — but the total cannot shrink: it must **provide for a complete inspection, to at least the extent of Appendix B, within each 12-month period**. The 100-hour figure belongs to certain commercial cycles, not to the progressive anchor; no inspector supervises on site; and the pilot never replaces the authorized inspector.
- **Hard time** is a maintenance process under which a part is **removed from service or overhauled at fixed intervals defined in operating hours, operating cycles, or calendar time** — regardless of apparent condition. Its two real neighbours complete the taxonomy the exam prices: **on-condition** (inspect at intervals, replace only if defective) and **condition monitoring** (trend in service, remove when performance falls below a standard). Run-to-failure is not a process in this family at all — it is the absence of one.
</details>

<details>
<summary><strong>Unit 10 — Performance of work: the second pair of eyes, the test-flight judgment — and the map's traps</strong> — section 26.0.</summary>

- When maintenance affects an aircraft's **engine or flight controls**, the standards require an **independent inspection**: the affected system must be inspected for **correct assembly, locking and sense of operation by at least two persons**, and the technical record must contain **the signatures of both**. The pilot's pre-flight check does not discharge it; a test flight is not a universal substitute for it; and it is not framed as a personal PRM re-inspection — it is a two-person rule with two signatures.
- The **test-flight judgment** belongs to the same section's logic: where satisfactory operation cannot be confirmed on the ground, the release is made **conditional on a satisfactory test flight** (Unit 7's one recognized condition) — and **the person who determines whether a test flight is required is the AME who signs the maintenance release**. The pilot flies and reports it; the PRM owns the system, not each release; the inspector oversees, and decides nothing routine.
- **The map's traps, collected:** MCM (operator, CAR 706) ≠ MPM (AMO, CAR 573) (Unit 5) · operator PRM ≠ AMO PRM (Unit 6) · operational test 12 ≠ performance test 24, and only for the 406 band (Unit 3) · Appendix B (schedules) ≠ Appendix C (out-of-phase) ≠ Appendix G (abnormal occurrences) — all of Standard 625 (Units 4, 9) · the release certifies conformity with airworthiness **requirements** (Unit 8) · a progressive program redistributes, never reduces (Unit 9) · hard time ≠ on-condition ≠ condition monitoring (Unit 9) · the independent inspection is two persons and two signatures — not the pilot, not the PRM alone, not a test flight (Unit 10).
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| The five sections and their homes (16.0→Std 625/571 · 19.0→CAR 706 · 20.0→CAR 571.10 · 21.0→Std 625 App. B/C · 26.0→CAR 571/Std 571) and per-section item counts (3/2/3/3/2) | `data/regs/metadata.json` set structure + this wave's programmatic sweep of `data/regs/Standards.json` and `data/regs/CARs.json` (placement re-verified 13/13) |
| Pitot-static/altimeter inspection and test cycle: 24 months (Std 571 App. B test requirements) | Bank item REGS-1610-301, unflagged on substance in the Lista A regs-2 lote; interval family confirmed in the lote technician's closing note |
| ELT regime since 2019/08/01: 406/121.5 — operational 12 months, performance 24 months (App. G to Std 571); 121.5-only — 12 months; water-activated — 5 years | **Primary source**: Standard 625, Appendix C, item 12(a)–(b), read verbatim at tc.canada.ca in `producao/verificacao-std625-elt-2026-12-01.md` (last amendment 2019/08/01) + AC 571-025 Issue 02; bank item REGS-1610-302 in its corrected form conforms word for word |
| Inspection after abnormal occurrences: Appendix G to Standard 625; App. B = schedules, App. C = out-of-phase, App. F to Std 571 = transponder tests | Bank item REGS-1610-303, unflagged on substance in the Lista A regs-2 lote (Editor: locator-recall form only) |
| The operator's maintenance control system is set out in the MCM, approved by the Minister (CAR 706.01); the MPM is the AMO's manual | Bank item REGS-1910-301, unflagged in the Lista A regs-2 lote; MPM side verified in wave 58 (R-TC02 Unit 6) |
| Overall responsibility for the operator's maintenance control rests with the operator's PRM (CAR 706) | Bank item REGS-1910-302, unflagged on substance in the Lista A regs-2 lote (Editor: length cue only); the AMO-PRM contrast verified in wave 58 (Std 573.04(1)) |
| A maintenance release is required for all maintenance before return to service (CAR 571.10) | Bank item REGS-2010-301, unflagged on substance in the Lista A regs-2 lote (Editor: structural cue only) |
| The prescribed release statement, verbatim: "…in accordance with the applicable airworthiness **requirements**" (CAR 571.10(2)) | **Lista A regs-2 technical dossier on REGS-2010-201** — CAR 571.10(2) read in the official text at audit time; the bank item's "standards" wording is dossier D-RTC03-C1 |
| A release may be made conditional on completion of a satisfactory test flight; the signer determines whether one is required | Bank items REGS-2010-202 and REGS-2610-301, unflagged on substance in the Lista A regs-2 lote (Editor on 2010-202: absolute distractor only) |
| Approved schedule for small piston-powered aircraft: Appendix B, Part 1, to Standard 625; App. A = elementary work, App. C = out-of-phase, App. D = operator schedules | Bank item REGS-2110-201, unflagged on substance in the Lista A regs-2 lote (Editor: locator-recall form only) |
| Progressive program: complete inspection to at least the Appendix B extent within each 12-month period | Bank item REGS-2110-301, unflagged in the Lista A regs-2 lote; Appendix B frame as above |
| Hard time: removal/overhaul at fixed intervals in hours, cycles or calendar time (Std 625 App. C family); on-condition and condition monitoring distinguished | Bank item REGS-2110-202, unflagged in the Lista A regs-2 lote |
| Work affecting engine or flight controls: independent inspection by at least two persons (assembly, locking, sense of operation), both signing the technical record | Bank item REGS-2610-201, unflagged on substance in the Lista A regs-2 lote (Editor: length cue ALTO — form) |
| Listing mandate and scope line | Listing v2 §4.4 (R-TC03 line) |

## 6. Coverage & fidelity flags

- **F-RTC03-1 — the regulation text is not in the local corpus (inherited F-RTC01-1).** No copy of the CARs or of Standards 571/625 sits in `fontes/` or the project corpus. This sheet is grounded in the Lista A regs-2 dossiers (the record that read the live text for this lote), the house's primary-source verification of Std 625 App. C item 12, the house CARs guide (verified against retrieved official sources), the bank's metadata and items, and waves 57/58's verified positions. Nothing is quoted from the regulation beyond what those records carry. Importing the CARs/Standards text remains a named-source candidate for the §9 enrichment phase; every R-TC sheet inherits this flag.
- **F-RTC03-2 — one item diverges, and the sheet teaches the verified text (D-RTC03-C1).** REGS-2010-201 keys and explains the release statement with "airworthiness **standards**"; CAR 571.10(2) prescribes "airworthiness **requirements**" (Lista A regs-2, ALTO, high confidence, text read at audit). Unit 8 teaches the regulation's wording; the item itself stands as a content dossier for the owner — this wave proposes no rewrite of its own.
- **F-RTC03-3 — commercial/study provenance in bank notes.** Several anchor items' reference notes reproduce study flashcards ("Card: …") — the drafting provenance of the bank, recorded in the items themselves. Per the house copyright rule that material is never a source: verdicts rest on the Lista A verification record, the primary-source verification and the house guide, and this sheet's citations follow the house standard (document + section + paragraph, no page numbers).
- **F-RTC03-4 — form findings are recorded, not verdicted.** The Lista A editorial axis found, inside this perimeter: an explanation leaking sibling keys (1610-301, MÉDIO), two locator-recall items without scenario (1610-303, 2110-201, MÉDIO), a structural "only"-distractor cue (2010-301, MÉDIO), an absolute throwaway distractor (2010-202, BAIXO), a length cue with an implausible distractor (1910-302, BAIXO) and an ALTO length cue on the independent-inspection item (2610-201, ≈3×, key the only composite option). Form is Lista B territory; the companion confrontation records each as an observation against a content verdict, exactly as waves 57/58 treated form.
- **F-RTC03-5 — the anchor set is uniformly `draft`.** All 13 items carry `status: "draft"` — the house data default observed in every family, carrying no validation signal either way. The verdicts rest on the Lista A record, the primary verification and this wave's reading, not on the status field.
- **F-RTC03-6 — five anchor items live in the CARs file (inherited F-DTC01-4).** REGS-2010-201/202, 2110-201/202 and 2610-201 carry Standards section codes inside `data/regs/CARs.json` (the -2xx series, against Standards.json's -3xx). Placement was verified by section code, topicPath and ID prefix, not by file; the cosmetic split is recorded so no future wave misreads file membership as a placement defect.
- **F-RTC03-7 — sixteen draft items registered without verdicts.** The draft programme holds four further items in each of 16.0, 20.0, 21.0 and 26.0 (the -5xx series in `data/regs/drafts/REGS-Standards-batch.json`); 19.0 has no draft set. They are registered as a perimeter, exactly as waves 57/58 registered drafts — no verdict is claimed for any of them.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-RTC03-1 — the regulation text is outside the corpus, so the sheet teaches from the verified programme records and says so; the one unit that could be grounded in the primary source — the ELT regime, Unit 3 — is, verbatim; F-RTC03-2 — the single divergent item is carried as a dossier and the sheet teaches the verified wording, not the bank's). *Curricular:* PASS (scope is exactly the listing's §4.4 line — Standards 16.0, 19.0, 20.0, 21.0, 26.0; the frame stays with R-TC01, the signers with R-TC02, records/parts/directives with R-TC04 — nothing invaded; depth is the control-and-release chain, stated once). *Examiner:* PASS WITH FLAGS (placement unicity 13/13 in the companion confrontation; one content dossier, D-RTC03-C1, stands between this sheet and a clean perimeter, with the verified correct position recorded and taught in Unit 8; the ALTO/MÉDIO form cues are recorded for Lista B). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a regulatory system; it replaces nothing. The law itself is the **Canadian Aviation Regulations (SOR/96-433)** — CAR 571 (maintenance requirements and the release), CAR 605 (aircraft requirements, the regulation Standard 625 serves) and CAR 706 (air operator maintenance control) — with the incorporated **Standards** of the Airworthiness Manual: **Standard 571** (including Appendix B test requirements and Appendix G ELT requirements) and **Standard 625** (including Appendix B schedules, Appendix C out-of-phase tasks and Appendix G abnormal-occurrence inspections), all published by the Government of Canada and referenced from the Hangar 101 Library. The frame this sheet hangs on is **R-TC01**; the signers are **R-TC02**; the detail sheets follow in order: **R-TC04** (records, parts, ADs, modifications, NDT, specialized maintenance), **R-TC05** (the balloon frame), **R-TC06** (water injection, a legacy TC topic).
