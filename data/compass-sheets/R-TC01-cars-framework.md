# R-TC01 — CARs Framework: Parts I–VII, Regulations vs Standards

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **R-TC01** (Layer 4 — regulation & agency-only sheets, TC) |
| The framework is | **The Canadian Aviation Regulations are one legal system in three levels — the Aeronautics Act, the CARs in ten Parts, and the Standards incorporated by reference beneath them — and the AME exam takes the six Parts that govern maintenance work (I, II, IV, V, VI, VII) as six topic groups, 1.0–6.0.** The regulation states **what** must be done and **who** is responsible; the standard states **how**. This sheet teaches that architecture — the levels, the numbering anatomy that lets a technician decode any CARs reference on sight, and the map from each exam group to its Part — because every other R-TC sheet, and every signature an AME makes, lives inside it |
| Source anchor | This is a regulation sheet, and its discipline is stated plainly: **the CARs text itself is not in the house corpus** (flag F-RTC01-1). The sheet is grounded in what was actually read: (1) the **house CARs guide** integrated in the Compass (`src/lib/compass.ts`, Guide 5) — house text verified in the Compass audit programme against official public sources retrieved at that time, including the correction that regulation-making power sits with the **Governor in Council** (Aeronautics Act, s. 4.9); (2) the **bank's own metadata** (`data/regs/metadata.json` + the 103 items confronted in the companion report, swept programmatically this wave); (3) the **Lista A REGS verification dossiers** (`auditoria/achados-regs-1-tecnico.md`, `batch-regs-1.md`, `estado.md`) — the programme's record of the REGS bank checked item by item against the **live CARs text** (laws-lois.justice.gc.ca, SOR/96-433) and TC standard pages, with 17 AME corrections applied 30 Nov–1 Dec 2026. No CARs provision is quoted in this sheet beyond what those verified house records carry |
| Listing v2 anchors | §4.4: R-TC01 "CARs Framework: Parts I–VII, Regulations vs Standards" · TC · **Class D** — traceable scope "REGS/CARs 1.0–6.0". **Scope disposition recorded in §3 and §6 (F-RTC01-2): Standards 7.0 (Aircraft Registration) is taken as this sheet's declared annex**, resolving flag F-DTC01-5 |
| Class / depth | Class D · the depth is the framework itself: the three levels, the regulation/standard division of labour, the numbering decoder, and the group↔Part map — stated once, exactly, with each group's framework content and its boundary against the R-TC02–R-TC04 detail sheets |
| Agency coverage (listing v2) | TC: covered — the whole sheet is the TC regulatory frame · FAA: no badge claimed (the FAA frame — Parts 43/65/91 and the ACS — is R-FAA01/R-FAA02) · ANAC: no badge claimed (the RBAC frame is R-ANAC01/R-ANAC02) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; R-EASA01 remains a blocked specification in its detail) |
| Gate verdict | **PASS WITH FLAGS** — flags F-RTC01-1 to F-RTC01-6 in §6; the companion confrontation carries five content dossiers (D-RTC01-C1…C5) and two grouped routine dossiers (D-RTC01-01…02) |

## 2. What this sheet is — and is not

Every TC regulation question in the bank presupposes a map the candidate is rarely given: where a rule lives, what kind of document states it, and whose duty it is. The REGS exam's first six groups are not six subjects — they are **one system read in its own order**: interpretation (Part I), identity and registration (Part II), personnel licensing (Part IV), airworthiness (Part V), operating rules (Part VI), commercial air services (Part VII). This sheet is that map. It teaches the three levels of the system, the difference between a regulation and a standard (the single most examined idea in the frame), the numbering anatomy that decodes references like 571.10 or 625 at sight, and what each of the six groups owns at framework level.

This sheet is **not** the detail of the system: licensing mechanics and the AMO/PRM/RCA machinery belong to **R-TC02**; maintenance control, inspection, schedules and release to **R-TC03**; records, parts, ADs, modifications, NDT and specialized maintenance to **R-TC04**; the balloon frame to **R-TC05**. It is **not** a substitute for the CARs themselves (§7), and it does not reproduce the commercial study text some bank items were drafted from — bank reference notes naming that text are provenance records, never a source here (F-RTC01-3).

> **Read the original.** This sheet is a study summary of a regulatory framework. The authoritative texts are the **Aeronautics Act** and the **Canadian Aviation Regulations (SOR/96-433)** with their incorporated **Standards** (Airworthiness Manual chapters), published by the Government of Canada (laws-lois.justice.gc.ca and Transport Canada) and referenced from the Hangar 101 Library. Where this summary and the regulations differ, the regulations govern.

## 3. The framework map

Bank census, this wave's sweep (placement re-verified 103/103; every anchor item read in full):

| Exam group | Items | CARs Part | Framework content |
|---|---|---|---|
| **1.0 General Provisions – Interpretation** | 37 | **Part I** | The definitions (CAR 101.01) and the system's anatomy: authority, numbering, precedence |
| **2.0 Aircraft Identification and Registration** | 9 | **Part II** | Marks, identification plate, the register, registration types (state/commercial/private), provisional and interim registration |
| **3.0 Personnel Licensing and Training** | 14 | **Part IV** | The AME licence: ratings, validity, currency, examinations — the privileges are legal grants |
| **4.0 Airworthiness** | 22 | **Part V** | Type design and certificates, flight authorities, airworthiness directives, service difficulty reporting |
| **5.0 General Operating and Flight Rules** | 13 | **Part VI** | The duties maintenance feels daily: equipment test intervals, journey log, technical records |
| **6.0 Commercial Air Services** | 6 | **Part VII** | The approved maintenance system: AMO, MPM, PRM, ACA |
| **Annex — 7.0 Aircraft Registration (Standards)** | 2 | **Standard 222** (mirror of Part II) | The standards-side companion of 2.0: identification and marks standards |
| **The frame's anchor set** | **103** | | |

The framework's defining properties, stated once here and proven unit by unit below:

- **Three levels, one law.** The **Aeronautics Act** (statute, Parliament) gives the **Governor in Council** the power to make regulations; the Minister of Transport administers and enforces the system, and regulations are made on the Minister's recommendation — but the regulation-making power itself sits with the Governor in Council. Beneath the Act sit the **CARs**, in **ten Parts**; the AME exam takes the six that govern maintenance work. Beneath the Parts sit the **Standards**, incorporated by reference into the regulations. Below all three sits a fourth kind of document — advisory/guidance material — which explains and recommends but is **not law**.
- **Regulation says WHAT and WHO; standard says HOW.** A standard named in a regulation is mandatory with the same force as the regulation itself — "standards are guidance" is the frame's classic trap. Where the two seem to conflict, the regulation governs; an incorporated standard is never an optional extra. This division of labour is **CON-WHATWHOHOW** (§3, concepts).
- **The numbering is a decoder.** First digit = the Part; digits before the decimal = the subpart; digits after it = the section. The **second digit names the kind of material**: **0 = regulation, 2 = standard, 4 = advisory** (403.05 is a regulation; 423.05 its standard; 443.05 advisory). Rule and method mirror each other in number — Subpart 571 ↔ Standard 571; CAR 605 ↔ Standard 625 — so finding the rule usually puts its method one mirrored number away.
- **Standards 7.0 belongs to this sheet — by declared disposition.** The listing's R-TC scope lines assigned every Standards section except 7.0 (flag F-DTC01-5, wave 49). Section 7.0 is the standards mirror of CARs 2.0 — Standard 222, identification and registration marks — an identity/framework subject, not a maintenance-records subject. **R-TC01 therefore takes 7.0 as its annex** (its 2 items are confronted in the companion report), and R-TC04's scope line stands without it. The disposition is recorded here and in the programme state file — claimed openly, never absorbed in silence.

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-WHATWHOHOW** — the CARs division of labour in which the regulation states what must be done and who is responsible, and the incorporated standard states how compliance is achieved; the two are one obligation at two levels of detail, and neither half is optional. Concepts referenced without redefinition: **CON-LEGACYTOPIC** (D-TC04 — the pre-2009 material the confrontation finds still living in this bank), **CON-ACSTASKCODE** (D-FAA01 — the FAA's addressing system, the contrast to the CARs numbering anatomy taught here).

## 4. Units

<details>
<summary><strong>Unit 1 — Three levels, one law</strong> — Act, CARs, Standards, and the advisory floor beneath them.</summary>

- The system's precedence runs **Aeronautics Act → CARs → Standards (Airworthiness Manual)** — the order the bank itself examines (REGS-120-204). The Act is the statute; everything below it derives its force from it (REGS-110-026, REGS-120-201 — the same proposition examined twice, recorded as a duplicate pair in the companion confrontation).
- The regulation-making power sits with the **Governor in Council**; the Minister of Transport administers and enforces. "The Minister makes the regulations" is the classic wrong answer the house guide exists to correct — the Minister recommends; the Governor in Council makes.
- The CARs have **ten Parts**, not six: six are *examined* here because they govern maintenance work. A fourth document kind — advisory material (second digit 4) — explains and recommends without force of law; confusing guidance with an incorporated standard is the beginner's error this unit exists to prevent.
</details>

<details>
<summary><strong>Unit 2 — Regulation vs standard: WHAT/WHO vs HOW</strong> — the frame's most examined idea.</summary>

- A regulation states **what** must be done and **who** bears the duty; its incorporated standard states **how** compliance is achieved (CON-WHATWHOHOW). Incorporated by reference, the standard is law with the same force — not advice, not a suggestion that may be dropped in a moment of doubt.
- The mirror in numbering makes the pair findable: rule 571 (maintenance requirements) ↔ Standard 571; rule 605 (aircraft equipment and maintenance) ↔ Standard 625. The bank drills the convention directly (REGS-110-027: 403.05 decodes as a regulation; REGS-120-202/203: the anatomy of 571.10 and 605.94).
- When regulation and standard seem to conflict, the regulation governs — but the standard is itself part of the legal obligation. The working skill is the three-step walk of Unit 11: **rule → method → authority**.
</details>

<details>
<summary><strong>Unit 3 — Group 1.0: interpretation and the definitions (Part I)</strong> — 37 items, the frame's largest group.</summary>

- The definitions in **CAR 101.01** are the starting point for the whole CARs: a word like *airworthy* or *maintenance* carries its regulated meaning into every Part. But Parts and Subparts can add their own definitions for their own sections — **where they do, the local definition governs there**. Part I definitions are the starting point, not an absolute.
- The bank's 1.0 family is a definition drill: *maintenance* excludes elementary work (and servicing, and the manufacturer's own work) · *airworthy* = fit and safe for flight **and** in conformity with the type design (the two-condition test; *serviceable* is only the first) · *small aircraft* carries **two** limits — aeroplane 5 700 kg, helicopter 2 730 kg (the family's historically weakest point: two items once keyed 5 700 kg for helicopters, corrected in the Lista A application and verified in the companion confrontation) · *major repair / major modification* turn on deviation from the type design with other-than-negligible effect · *air time* vs *flight time* are surface-to-surface vs first-movement-to-rest · MEL is the operator's document, MMEL the Minister's master for the type.
- *Primary structure* also sits in CAR 101.01, and the core sheets lean on the term (A01 teaches the working concept): **"primary structure means a structure that carries flight, ground or pressure loads"** (CAR 101.01, SOR/96-433 — wording verified verbatim against the official CARs text). Read it narrowly: the legal definition carries no "significant" and no failure clause — the workbook concept in A01 adds both, and A01 now says so on its face. Where the term does legal work — the major repair / major modification classification — is R-TC04 territory (CAR 101.01 with Standard 571, Appendix A).
- Two definition items still teach superseded or substitute tests in their stems — the pre-2009 *major repair* formula and an acceptance test in place of the *commercial part* definition. Their keys coincide with the right terms; the confrontation carries them as content dossiers (D-RTC01-C1/C2), and this unit states the current definitions only.
</details>

<details>
<summary><strong>Unit 4 — Group 2.0: identification and registration (Part II)</strong> — 9 items, plus the 7.0 annex.</summary>

- Identity comes first: every record and release attaches to an identified aircraft. The group covers the **identification plate** (manufacturer's name, model designation, serial number, type certificate number — *not* the registration marks, which are displayed on the airframe), its removal only for maintenance with **immediate re-attachment**, the **Canadian Civil Aircraft Register** (CAR 202.69), and the three registration types — **state, commercial, private**.
- Registration has its own instruments: **provisional** registration serves importation; **interim** registration follows a change of legal custody and control to a qualified new owner. Marks have regulated sizes by location (30 cm on the fuselage sides; 50 cm under the wing — Standard 222 territory).
- The **annex (Standards 7.0)** is this group's mirror: **Standard 222** holds the identification and marks standards — the rule in CAR 202, the method in the '22x' standard, CON-WHATWHOHOW in miniature. Its two items are confronted with this sheet's set (§3 disposition).
</details>

<details>
<summary><strong>Unit 5 — Group 3.0: personnel licensing (Part IV)</strong> — 14 items; your licence lives here.</summary>

- The licence is a legal grant, not an employer permission: categories, ratings and the privilege to certify are written in Part IV and Standard 566. The ratings are **M1, M2, E, S — and Balloons**, a rating of its own (Standard 566.03(8)(a)); the M2 privilege is defined by exclusion — all aircraft not in M1, **excluding balloons** (the bank's corrected REGS-310-204 states it exactly; one uncorrected item still keys a four-rating list without Balloons — dossier D-RTC01-C3).
- The frame's numbers: licence **validity 10 years**; **currency** is separate from validity — six months of maintenance activity (performing, supervising or instructing) in the preceding 24 months, or a CARs examination restores it; address changes are notified in **7 days**; examination rewrites wait **30 days** after a first failure, **6 months** after a second; experience credit is capped at **150 hours/month, 1 800 hours/year**.
- The detail of licensing — application mechanics, the ACA/RCA instruments in operation — belongs to R-TC02; this unit fixes only where the licence lives and what kind of thing it is.
</details>

<details>
<summary><strong>Unit 6 — Group 4.0: airworthiness (Part V)</strong> — 22 items; the design and its continuing state.</summary>

- Part V owns the product's legal identity in the air: the **type certificate** attests that a type design meets the applicable standards; a change to that design is approved by a **supplemental type certificate**. (One item's key extends type certificates to *appliances* — a claim no local source supports; it stands as SEM LASTRO in the confrontation, a validation candidate, §6 F-RTC01-4.)
- The **flight authority** family: certificate of airworthiness (in force indefinitely unless suspended, surrendered or cancelled), special certificate of airworthiness (provisional, restricted, amateur-built, limited categories), and flight permits — the **specific purpose flight permit** is the authority for the aircraft that no longer conforms but can fly safely to repair. An export airworthiness certificate is **not** a flight authority.
- **Airworthiness directives** bind from the two authorities with jurisdiction — Transport Canada, or the foreign authority holding the type design — and the **owner** carries the duty of compliance. **Service difficulty reports** are due within **3 working days**, and a recurrence must be reported again. Six items in this group still cite the **revoked Subparts 591/593** (replaced in 2009 by CAR 521 and CAR 605.84): their substance is right, their addresses are dead — a grouped reference dossier (D-RTC01-02), not a content defect.
</details>

<details>
<summary><strong>Unit 7 — Group 5.0: operating rules the hangar feels (Part VI)</strong> — 13 items.</summary>

- Part VI states duties that land directly on maintenance: **journey log** entries before further flight; transfer of maintenance particulars to the **technical records as soon as practicable, not more than 30 days**; retention of maintenance records for at least **2 years**; a life-limited part is installed only with its **complete technical record** available.
- The equipment test cycle lives here at framework level: transponder and altimetry/pitot-static checks at **24 months**; ELT test transmissions only in the **first five minutes of any hour**. The ELT *test-interval* items carry a dated defect: stated without the 2019 split (406 MHz ELTs — operational test 12 months, **performance test 24 months**, Standard 625, Appendix C, item 12), two items key the pre-2019 single interval — dossier D-RTC01-C5, the same defect the Lista A found in the Standards perimeter.
- Where manufacturer recommendations conflict, the **aircraft manufacturer's** prevail — the complete product's instructions for continued airworthiness govern what is installed on it.
</details>

<details>
<summary><strong>Unit 8 — Group 6.0: commercial air services (Part VII)</strong> — 6 items; maintenance as an approved system.</summary>

- In commercial service, maintenance is not a collection of individual acts: all maintenance on air-operator aircraft is performed and certified **pursuant to the MPM of an appropriately rated AMO** (CAR 706 frame). The organisation holds the system; the AME works inside it.
- The frame's offices: the **certificate holder** establishes and authorizes the MPM; every AMO appoints a **person responsible for maintenance (PRM)** — six years of maintenance experience at framework level (the standard's qualifiers are R-TC02 detail); signing inside an AMO takes both an appropriately rated licence **and** an **aircraft certification authority (ACA)**; the **quality assurance program** is the AMO's own system of internal audits and control of critical tasks.
</details>

<details>
<summary><strong>Unit 9 — The walk: rule → method → authority</strong> — the frame used once, end to end.</summary>

- A part is offered, borrowed from another operator's aircraft. Start with the group that owns the question — **airworthiness (Part V)**: may the part go on, and who is responsible? Then follow the mirrored number to the **standard** for that rule: how must the borrowed part's identity, history and installation be proven and recorded? Then sign only what **personnel licensing (Part IV)** lets you certify.
- The walk is the skill the frame exists to teach: a technician who knows the structure finds the rule for a new situation; a technician who memorized answers cannot. Every R-TC detail sheet hangs on this skeleton — R-TC02 (who may sign), R-TC03 (control and release), R-TC04 (records, parts, directives).
</details>

<details>
<summary><strong>Unit 10 — Exam traps of the frame</strong> — where CARs candidates lose the framework marks.</summary>

- **"The Minister makes the regulations"**: the Governor in Council makes them, on the Minister's recommendation; the Minister administers and enforces.
- **"Standards are guidance"**: incorporated by reference, a standard is mandatory with the force of the regulation itself. Guidance is the *advisory* kind (second digit 4) — a different document, a different digit.
- **"The CARs have six Parts"**: ten Parts; six are examined. The same compression error as keying one weight limit for two aircraft kinds (5 700 kg is the *aeroplane* line; the helicopter line is 2 730 kg).
- **One definition everywhere**: Part I definitions are the starting point; a local definition in the Part or Subpart you are in governs there.
- **Validity vs currency**: a licence inside its 10-year validity is not thereby current — currency is activity (or examination) inside 24 months.
- **Dead addresses**: Subparts 591/593 no longer exist (SDR and AD law now live in CAR 521 and CAR 605.84). An answer can be substantively right and citationally dead — the exam's frame questions test the living structure.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| Three levels; Governor in Council holds the regulation-making power (Aeronautics Act s. 4.9); Minister administers/enforces; ten Parts, six examined; advisory material is not law | House CARs guide (Compass Guide 5, `src/lib/compass.ts`) — verified in the Compass audit programme against retrieved official sources; the Governor-in-Council point is the audit's confirmed CRÍTICO correction |
| Regulation = WHAT/WHO, standard = HOW; incorporated standard is mandatory; regulation governs on conflict; mirrored numbering (571↔571, 605↔625) | House CARs guide, same verification lineage; bank items REGS-110-027, REGS-120-202/203/204 concordant |
| Six groups ↔ Parts map (1.0↔I · 2.0↔II · 3.0↔IV · 4.0↔V · 5.0↔VI · 6.0↔VII) and per-group item counts (37/9/14/22/13/6) | `data/regs/metadata.json` set structure + this wave's programmatic sweep of `data/regs/CARs.json` (placement re-verified 103/103 with the annex) |
| Definition family of CAR 101.01 (maintenance exclusions; airworthy two-condition test; small-aircraft two limits 5 700/2 730 kg; major repair/modification type-design test; air time vs flight time; MEL/MMEL; primary structure — flight, ground or pressure loads) | Lista A REGS dossiers (`auditoria/achados-regs-1-tecnico.md`) — verified against the live CAR 101.01 text (SOR/96-433) at audit time; the two helicopter-limit corrections applied to REGS-110-002/110-010 in the Lista A application and re-verified in this wave's confrontation; the *primary structure* wording re-verified verbatim against the official CARs XML (SOR/96-433) held in `fontes/` on 4 Dec 2026 (A01-1 closure, owner decision) |
| Ratings M1/M2/E/S/Balloons; M2 excludes balloons — Standard 566.03(8)(a)(ii) and (v) | Lista A dossier + errata record (`auditoria/estado.md`): citation corrected 566.03(4)→(8) against the official TC Chapter 566 page; REGS-310-204 as applied carries the corrected text and locator |
| Licensing frame numbers (validity 10 years; recency 6-in-24; 7-day address notice; rewrite waits 30 days/6 months; experience caps 150 h/month, 1 800 h/year) | Bank items REGS-310-001…009/202, unflagged in the Lista A technical audit (verified against Standard 566/CAR 403 sources at audit time) |
| Flight-authority family; C of A indefinite force; specific purpose flight permit; export certificate is not a flight authority | Bank items REGS-410-006…010, REGS-430-201…204, unflagged on substance in the Lista A audit (CAR 507/Standard 507 sources) |
| AD jurisdiction (TC or the type-design authority); owner bears compliance; SDR within 3 working days (CAR 521.402(1)); recurrence reportable | Lista A dossiers for REGS-410-002/007 and REGS-420-201…206 — merits verified; the same dossiers record the Subpart 591/593 revocations (→ CAR 521.401–403, CAR 605.84) that ground dossier D-RTC01-02 |
| Records frame (journey log before further flight; transfer ≤30 days; retention ≥2 years; life-limited part needs its complete record) | Bank items REGS-510-001…003/006, unflagged in the Lista A audit (CAR 605.94/605.96 Schedule II values confirmed in the audit's closing note) |
| ELT test regime split of 2019 (406: operational 12 mo / performance 24 mo; 121.5-only: 12 mo; water-activated: 5 years) — Standard 625, Appendix C, item 12 | Lista A REGS-2 dossier detail for REGS-1610-302 (`auditoria/achados-regs-2-tecnico.md`) — the rule read in full at audit time (amendment 2019/08/01; AC 571-025 Issue 02) |
| AMO frame (MPM is the certificate holder's; PRM appointed, 6 years; release = rated AME + ACA; QA = internal audits) | Bank items REGS-610-001…005/201, unflagged on substance in the Lista A audit (CAR 573/706, Standard 573.04(1) sources) |
| Standards 7.0 annex: Standard 222 holds identification/marks standards; plate content | Bank items REGS-710-301/302 (Standards.json), examined in the Lista A regs-1 lote (sections 1.0–7.0) and unflagged on substance; house guide's 7.0 summary ("the standards-side companion to CARs Part II") |
| Listing mandate and the F-DTC01-5 scope gap | Listing v2 §4.4 (R-TC01 line) + wave 49 state entry (F-DTC01-5) |

## 6. Coverage & fidelity flags

- **F-RTC01-1 — the CARs text is not in the local corpus.** No copy of the CARs, the Aeronautics Act or the Airworthiness Manual standards sits in `fontes/` or the project corpus. This sheet is grounded in the house CARs guide (itself verified against retrieved official sources in the Compass audit), the bank's metadata and items, and the Lista A REGS dossiers — the one programme record that *did* read the live regulation text item by item. Nothing is quoted from the regulation beyond what those records carry. Importing the CARs Parts I/II/IV/V/VI/VII text (or the Justice Laws consolidation) is a named-source candidate for the §9 enrichment phase; until then, every R-TC sheet inherits this flag.
- **F-RTC01-2 — Standards 7.0 disposition (F-DTC01-5 resolved by disposition, not by silence).** The listing's R-TC scope lines claimed every Standards section except 7.0. This sheet claims 7.0 as its annex, on the stated ground (Standard 222 is the mirror of this sheet's own 2.0 group; registration identity is framework, not maintenance records), confronts its 2 items, and records the claim here and in the state file so the listing's map and the bank's traceability agree. R-TC04's scope stands without 7.0.
- **F-RTC01-3 — commercial-source provenance in bank notes.** Many anchor items' reference notes cite a commercial study text ("CARs For The AME", with page numbers) — the drafting provenance of the bank, recorded in the items themselves. Per the house copyright rule that text is never a source: the confrontation grounded every verdict in the Lista A verification record and the house guide, and this sheet's citations follow the house standard (document + section + paragraph, no page numbers).
- **F-RTC01-4 — two claims stand unverified (SEM LASTRO ×2).** REGS-410-001's key extends type certificates to *appliances* (the Lista A auditor doubted it against Subpart 521's aircraft/engine/propeller scope and CAN-TSO design approval, at low confidence, unresolved); REGS-310-201 states the 12-month licensing-completion rule in a direction the auditor found imprecise against Standard 566.03, also unresolved. Neither is confirmed nor contradicted by a local source this wave; both are validation candidates for the CARs-text import (F-RTC01-1), recorded — not harmonised, not rewritten here.
- **F-RTC01-5 — form findings are recorded, not verdicted.** The Lista A's editorial axis found length cues (REGS-110-015/022, REGS-710-302), non-parallel options, absolutes in distractors, and **eight duplicate pairs** inside this perimeter (110-001/013, 110-015/016, 110-026/120-201, 410-004/410-202, 410-002/420-204, 410-008/430-203, 510-005/510-201, 510-004/510-203). Form is Lista B territory; the companion confrontation records each as an observation against a content verdict, exactly as prior waves treated form.
- **F-RTC01-6 — the anchor set is uniformly `draft`.** All 103 items carry `status: "draft"` — the house data default observed in every family (F-DFAA01-2 pattern), carrying no validation signal either way. The verdicts in the companion confrontation rest on the Lista A record and this wave's reading, not on the status field.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-RTC01-1 — the regulation text is outside the corpus, so the sheet teaches the framework from the verified house records and says so; F-RTC01-4 — the two unverified claims are carried as SEM LASTRO, not taught; every number in §4 was traced to a Lista A-verified record or an unflagged bank item in the companion confrontation). *Curricular:* PASS (scope is exactly the listing's §4.4 line — REGS/CARs 1.0–6.0 — plus the declared 7.0 annex resolving F-DTC01-5; licensing detail stays with R-TC02, control/release with R-TC03, records/parts/ADs with R-TC04 — nothing invaded; the framework is stated at framework depth). *Examiner:* PASS WITH FLAGS (placement unicity 103/103 in the companion confrontation; five content dossiers stand between this sheet and a clean perimeter — C1–C5 — each with the verified correct position recorded; the sheet teaches only the corrected positions). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a regulatory framework; it replaces nothing. The law itself is the **Aeronautics Act** and the **Canadian Aviation Regulations (SOR/96-433)**, with the **Standards** of the Airworthiness Manual incorporated by reference — CAR 101.01 (definitions), CAR 202 and Standard 222 (registration and identification), CAR 403 and Standard 566 (licensing), CAR 507/521/571/573/605/706 and Standards 507/571/573/625 (airworthiness, maintenance and operations), all published by the Government of Canada and referenced from the Hangar 101 Library. The detail sheets hang on this frame in order: **R-TC02** (licensing, AMO, PRM, RCA), **R-TC03** (maintenance control, inspection, schedules, release), **R-TC04** (records, parts, ADs, modifications, NDT, specialized maintenance), **R-TC05** (the balloon frame).
