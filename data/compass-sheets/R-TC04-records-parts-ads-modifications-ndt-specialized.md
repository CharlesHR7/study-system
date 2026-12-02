# R-TC04 — TC Records, Parts, ADs, Modifications, NDT & Specialized Maintenance

**Sheet ID:** R-TC04 · **Layer:** 4 (Regulation) · **Agency:** Transport Canada (TC) · **Class:** D (regulation delta — the CARs/Standards text itself is the subject) · **Language of production:** EN (translation is a later phase)

**Anchor set:** CARs Standards sections **8.0, 11.0–15.0, 17.0, 18.0, 22.0–25.0, 29.0–33.0, 35.0** of the REGS bank — 48 live items (`data/regs/Standards.json` ×33 + `data/regs/CARs.json` ×15; placement verified by section code — the file an item sits in is cosmetic, flag F-DTC01-4). Standards 7.0 is **not** in this sheet's scope (declared annex of R-TC01, wave 57); Standards 34.0 is absent from the bank and from the house Guide-5 map, consistently (wave 49 note).

**Sources actually read for this sheet:** the 48 bank items in full (stem, options, key, explanation, references); the Lista A regs-2 verification dossiers, which read the live official text for Standards sections 7.0–35.0 — `auditoria/achados-regs-2-tecnico.md` (record-by-record check against laws-lois.justice.gc.ca and tc.canada.ca, including the full text of Schedule II to Subpart 571, Standard 625 Appendix C and CAR 605 Schedule I), `auditoria/achados-regs-2-editor.md` and the consolidated `auditoria/batch-regs-2.md`; the house CARs guide (Guide 5, verified) for the Standards map; the wave-57/58/59 records in `estado-compass.md`. The CARs/Standards text is **not** in the local corpus (flag F-RTC04-1, inherited F-RTC01-1): nothing in this sheet quotes a text that was not read in one of those verified records.

---

## 1. Identification

| | |
|---|---|
| Sheet | R-TC04 — Records, Parts, ADs, Modifications, NDT & Specialized Maintenance |
| Family | R-TC (Layer 4, TC regulation) — follows R-TC01 (framework, waves 57), R-TC02 (licensing/AMO/PRM/RCA, wave 58), R-TC03 (maintenance control, schedules, release, wave 59) |
| Sections covered | 8.0 Airworthiness Directives · 11.0 Borrowed Parts · 12.0 Defects · 13.0 Definitions · 14.0 Elementary Work · 15.0 Flight Permits / Flight Authorities · 17.0 Life Limited Parts · 18.0 Maintenance Activities · 22.0 Modification / Repair · 23.0 Non-Destructive Testing (NDT) · 24.0 Out-of-Phase Items · 25.0 Parts Identification · 29.0 Specialized Maintenance · 30.0 Technical Records · 31.0 Type / Supplemental Type Certificates · 32.0 Used Parts · 33.0 Weight and Balance · 35.0 General Knowledge on CARs/STDs |
| Bank items | 48 (all `status: draft`, the uniform state of the REGS bank) |
| House concept | **CON-09 — Proof travels with the hardware** (new in this sheet, §3) |

## 2. What this sheet is — and is not

This sheet teaches the TC rules that govern **the life of parts, changes and records** around the aircraft: how an airworthiness directive binds, how a defect is recorded, what may be borrowed, installed, modified or declared specialized, and how the technical records keep the aircraft's history unbroken. It is a **study summary of the regulation**, anchored section by section; it is not the regulation, and it does not replace it.

> **Read the original:** the full texts of the CARs and Standards cited here are in the Library (official Transport Canada / Justice Laws sources). Work from the original whenever a real aircraft, part or record is at stake — this sheet exists to help you find and understand the rule, not to stand in for it.

## 3. The map — CON-09: Proof travels with the hardware

Almost every rule in this sheet is the same rule wearing different clothes: **nothing flies on trust.** A part carries its proof (an authorized release certificate, a complete technical record, an evaluation when its papers are missing). A change carries its proof (approved or specified data, a report to Transport Canada). The aircraft's history carries its proof (entries made by the person who did the work, transferred on time, retained, and continued unbroken from volume to volume). When the proof is missing, the regulation does not ask you to believe harder — it gives you a process (evaluate the undocumented part), a limit (no tolerance on a life limit), or a prohibition (no flight with an outstanding AD, except on a specific purpose flight permit).

**Terms used in this sheet, defined once:**
- **Airworthiness directive (AD)** — a mandatory instruction issued to correct an unsafe condition in a type design; compliance is a condition of flight.
- **Service difficulty** — a defect, malfunction or failure of an aeronautical product that affects, or if not corrected is likely to affect, the safety of an aircraft, its occupants or anyone else.
- **Elementary work** — the listed simple tasks (Standard 625, Appendix A) that are **not** maintenance: they need no maintenance release and may be done by trained non-AME personnel under the conditions of the operator's system.
- **Specialized maintenance** — the closed list of tasks in **Schedule II to Subpart 571** of the CARs; except for owner-maintenance and amateur-built classifications, it must be performed by an appropriately rated AMO.
- **Technical records** — the continuing records of the aircraft (as distinct from the journey log, the working record carried with the aircraft).
- **Authorized release certificate** — the document (in Canada, the "Form One") that identifies a new part and certifies its conformity.

## 4. Units

<details>
<summary><strong>Unit 1 — Airworthiness directives (8.0)</strong> · anchor: CAR 101.01 (definition), CAR 521.427 (issuance), CAR 605.84 (mandatory compliance), Standard 625 Appendix H</summary>

An AD is issued to correct an **unsafe condition** found in a type design that is likely to exist or develop in other products of that design — not to punish a single aircraft: damage or wear in one aircraft caused by improper maintenance is **not** a basis for an AD. An AD issued by a foreign authority is **mandatory where that authority has jurisdiction over the type design** (Standard 625, Appendix H, §(2); the duty to comply sits in CAR 605.84(1)(c)). An outstanding AD puts the certificate of airworthiness out of force; the aircraft may still move on a **specific purpose flight permit** issued by the Minister.
</details>

<details>
<summary><strong>Unit 2 — Defects: recording and the recurring defect (12.0)</strong> · anchor: CAR 605 Schedule I; CAR 591; Standard 726.05(3)</summary>

Who writes a defect in the journey log depends on the case (CAR 605, Schedule I): a defect apparent during flight operations is entered by the **pilot-in-command** (item 9); a defect **not rectified before the next flight** is entered by **the person who discovered it** (item 10). A defect that meets the service-difficulty definition (CAR 591) must be reported. Inside an **air operator's defect control system** (CAR 706.05; Standard 726.05(3)), a **recurring defect** is the same failure mode repeated **3 times within 15 flight segments** of a previous repair for that failure mode — a definition with an operator scope, not a general one.
</details>

<details>
<summary><strong>Unit 3 — Definitions that decide cases (13.0)</strong> · anchor: CAR 101.01</summary>

**Air time** runs from the moment the aircraft leaves the surface until it next contacts the surface — distinct from flight time, which starts earlier. An **airworthiness limitation** is a life limit or a mandatory maintenance task imposed as a condition of the type certificate: it is part of the design approval, not a recommendation.
</details>

<details>
<summary><strong>Unit 4 — Elementary work (14.0)</strong> · anchor: Standard 625 Appendix A; CAR 101.01 / 571.10</summary>

The tasks themselves are listed in **Appendix A to Standard 625** (Appendix A to Standard 571 is something else — the major modification/repair classification criteria, Unit 8). Because elementary work is **not maintenance**, it requires **no maintenance release**. Before doing it **unsupervised for a commercial air service**, a person must have performed the task **at least once under the direct supervision of an AME** — a requirement that flows from the operator's training and control system (MCM; for Part VII, Standard 726.10), not from the task list itself (flag F-RTC04-3).
</details>

<details>
<summary><strong>Unit 5 — Flight authorities and flight permits (15.0)</strong> · anchor: CAR 507; Standard 507.04(1)</summary>

The flight authorities are the certificate of airworthiness, the special certificate of airworthiness and the flight permit — an **export certificate of airworthiness is not a flight authority**; it certifies the product for export. An aircraft that no longer conforms to its type design but is capable of safe flight (damage, an outstanding AD) flies on a **specific purpose flight permit**; research-and-development flying uses a **flight permit — experimental**. A flight permit is valid for the period specified in it, **12 months or less** (Standard 507.04(1)).
</details>

<details>
<summary><strong>Unit 6 — Parts: borrowed, life-limited, new and used (11.0 · 17.0 · 25.0 · 32.0)</strong> · anchor: Standard 625.87(2); Standard 571 Appendices H and J</summary>

A part borrowed under a pooling agreement in an approved maintenance control manual may be kept for **100 hours air time or 90 days, whichever is the greater** (Standard 625.87(2)) — "greater" compares the two limits, hours against days. A **life-limited part** has **no allowable tolerance** on its life limit, and it may be installed only when a **complete technical record** for the part is available. A **new part** is identified and accompanied by an **authorized release certificate** (Standard 571, Appendix J — the Form One system). A **used part** needs no new maintenance release only in the narrow case where an airworthy part is removed from one aircraft and installed on another **with no intervening storage**; once stored, its status must be re-established. A part whose provenance cannot be established is not automatically scrap: **Appendix H to Standard 571** sets out the process to evaluate undocumented aircraft parts.
</details>

<details>
<summary><strong>Unit 7 — Who may do the work, and who may sign (18.0)</strong> · anchor: CAR 573 / 706; CAR 571.11(2)(a)</summary>

Maintenance for operations under CAR Part IV or Part VII must be performed and certified **under an appropriately rated AMO**. A maintenance release may be signed by a person who is not a Canadian AME where the maintenance was performed **outside Canada** and the signer is authorized under the law of a state that has an applicable agreement with Canada — and the rule has a second branch: where no applicable agreement exists, a person holding qualifications the Minister determines to be equivalent may also sign (CAR 571.11(2)(a)(i)–(ii)).
</details>

<details>
<summary><strong>Unit 8 — Modifications and repairs (22.0)</strong> · anchor: CAR 101.01; Standard 571 Appendix A; CAR 571.12 / Appendix L</summary>

A **major modification** is an alteration that has **other than a negligible effect** on weight and balance, structural strength, performance, powerplant operation or flight characteristics (CAR 101.01); whether a given change is major or minor is judged against the criteria in **Appendix A to Standard 571**. Major work must be done to **approved data or specified data**. After a major repair or major modification, a **Major Repair or Major Modification Report** in the format of **Standard 571, Appendix L** goes to Transport Canada **within 30 days after the return to service** — Transport Canada no longer provides an official form for this report.
</details>

<details>
<summary><strong>Unit 9 — NDT and out-of-phase tasks (23.0 · 24.0)</strong> · anchor: Standard 571 Appendix K; Standard 625 Appendix C</summary>

NDT task training and authorization follow **Appendix K to Standard 571**; an AMO without an NDT rating may still have a specific NDT task performed under Appendix K by a person trained and authorized for that task. Tasks that do not align with the approved inspection schedule — **out-of-phase tasks** — are listed in **Appendix C to Standard 625**: among them, a fixed-pitch or ground-adjustable propeller must, at intervals not exceeding **5 years**, be **removed**, inspected for corrosion or other defects over its whole surface (including hub faces and mounting hole bores) and dimensionally checked (Appendix C, item 6(b)).
</details>

<details>
<summary><strong>Unit 10 — Specialized maintenance (29.0)</strong> · anchor: CAR 571.04; Schedule II to Subpart 571</summary>

Specialized maintenance is a **closed list**: Schedule II to Subpart 571 names the tasks by category — Airframe (§1), Engine (§2), Propeller (§3), Avionics (§4), Instrument (§5), Component (§6), Welding (§7) and NDT (§8). If a task is not on the list, it is not specialized maintenance — **heat treatment, for example, does not appear in Schedule II**. The airframe list names specific parts (a member of a truss-type beam, a side or horizontal truss, a bulkhead member, a spar, a longeron), regardless of whether the work is classified major or minor. Some structural work is expressly **excluded**: swaging a repair splice or cable fitting (§1(2)(c)(i)), and repairs to pressurized skin where the damage is **6 inches or less in any direction**. Except for aircraft in the **owner-maintenance or amateur-built** classifications, specialized maintenance must be performed by an **appropriately rated AMO** (CAR 571.04).
</details>

<details>
<summary><strong>Unit 11 — Technical records (30.0)</strong> · anchor: CAR 571.03; CAR 605.96; CAR 605 Schedule I item 11</summary>

A maintenance entry is made **as soon as practicable, and at least before the next flight**. Entries in the technical records (other than the journey log) are made by **the person who performed the maintenance** — with one exception: where particulars are transcribed from the journey log, the **aircraft owner** makes the entry. Journey-log maintenance particulars must be transferred to the technical records within **30 days** of the maintenance being performed, and journey log entries themselves are **preserved for 1 year**. When a new volume of a technical record is opened, the person opening it makes the entries needed to link it to the preceding volume, so the chronological record stays unbroken.
</details>

<details>
<summary><strong>Unit 12 — Type design approvals (31.0)</strong> · anchor: CAR Part V, Subpart 21</summary>

A change to an approved type design is approved by a **Supplemental Type Certificate (STC)** — the Minister's document recording approval of the change (with the limited STC and the repair design certificate covering narrower cases). Type certificates are issued in **categories** — normal, utility, aerobatic, commuter and transport, with restricted and limited classifications for special cases. "Turbine" is a powerplant type, not a certificate category.
</details>

<details>
<summary><strong>Unit 13 — Weight and balance control (33.0)</strong> · anchor: Standard 625 Appendix C; Standard 571 Appendix C</summary>

A **large aircraft must be reweighed at intervals not exceeding 5 years** — unless it is covered by an approved fleet weight and balance program (Standard 625, Appendix C). Separately, the **weight and balance report is amended following any change** to the empty weight or the centre of gravity, and the amendment is certified by the **signing of a maintenance release** by an appropriately rated AME (Standard 571, Appendix C).
</details>

<details>
<summary><strong>Unit 14 — Reading the CARs' own numbering (35.0)</strong> · anchor: the CARs numbering convention</summary>

In a three-digit subpart number, the second digit tells you the kind of document: **0 = regulation, 2 = standard, 4 = advisory material** — so 571 is the regulation and 625 is a standard. A standard carries the number of its subject area: the detailed rules under CAR 571 sit in **Standard 571 itself**, and the equipment and maintenance standards under CAR 605 sit in **Standard 625**. Part V, Subpart 73 — **CAR 573** — is the approved maintenance organization (AMO) subpart.
</details>

## 5. Source map

| Unit | Bank sections | Verified grounding (as read) |
|---|---|---|
| 1 | 8.0 | Lista A técnico vs. Std 625 App. H §(2), CAR 605.84(1)(c), CAR 521.427 |
| 2 | 12.0 | Lista A técnico vs. CAR 605 Sch. I items 9–11; Std 726.05(3) |
| 3 | 13.0 | Lista A técnico/editor — unflagged; CAR 101.01 definitions |
| 4 | 14.0 | Lista A técnico vs. Std 625 App. A (list) + operator system (MCM/Std 726.10 — exact locator to validate, F-RTC04-3) |
| 5 | 15.0 | Lista A closing verification: Std 507.04(1) (permit ≤ 12 months) |
| 6 | 11.0 · 17.0 · 25.0 · 32.0 | Lista A closing verification: Std 625.87(2) (100 h / 90 days); Std 571 Apps. H, J |
| 7 | 18.0 | Lista A técnico vs. CAR 571.11(2)(a)(i)–(ii) |
| 8 | 22.0 | Lista A técnico vs. CAR 571.12 + Std 571 App. L; TC Aviation Safety Letter 4/2021 (no official form) |
| 9 | 23.0 · 24.0 | Lista A técnico vs. Std 571 App. K; Std 625 App. C item 6(b) |
| 10 | 29.0 | Lista A técnico vs. Schedule II to Subpart 571, full text (laws-lois.justice.gc.ca, SOR/96-433) |
| 11 | 30.0 | Lista A técnico vs. CAR 605 Sch. I item 11; CAR 571.03 / 605.96 regime |
| 12 | 31.0 | Lista A — unflagged (editor form note only) |
| 13 | 33.0 | Lista A técnico vs. Std 625 App. C (reweigh + fleet exception); Std 571 App. C |
| 14 | 35.0 | Lista A técnico + editor convergence on the explanation defect (dossier D-RTC04-C7) |

## 6. Flags and three-review gate

**Flags**
- **F-RTC04-1** (inherited F-RTC01-1): the CARs/Standards text is not in the local corpus. Verdicts rest on the Lista A regs dossiers (which read the live official text), the house CARs guide (Guide 5, verified) and bank metadata/items. No unread text is quoted.
- **F-RTC04-2**: the wave-57 application record marks REGS-810-301's locator as updated under D-RTC01-02, but the live reference **still cites "CARs 593 / Standard 593"** with the raw source-card note. Recorded here from direct re-reading of the live field; the correction is re-proposed in this wave's routine application.
- **F-RTC04-3**: REGS-1410-201's cited locator (Std 625 App. A) does not ground the supervision rule it is attached to; the técnico's position is that the requirement flows from the operator's training/control system (MCM; Std 726.10) and the exact source must be validated before any reference change. SEM LASTRO at locator level; no change proposed in this wave.
- **F-RTC04-4**: REGS-2910-002 and REGS-2910-202 cross-contradict on the Schedule II list; the pair must be decided together (dossiers D-RTC04-C4/C5).
- **F-RTC04-5**: form findings are numerous in this perimeter (length cues, locator-recall format, cross-item answer leakage, raw "Card: …" provenance in reference notes) — Lista B territory, recorded as OBS in the confrontation only.
- **F-RTC04-6**: 24 draft items sit in this sheet's sections in `data/regs/drafts/REGS-Standards-batch.json` (8.0 ×4 · 12.0 ×4 · 14.0 ×4 · 22.0 ×4 · 29.0 ×4 · 30.0 ×4) — registered without verdicts, per the standing rule.

**Three-review gate**
- **Technical-fidelity review — PASS WITH FLAGS.** 41 of 48 items CONFERE on content against the Lista A verified record; no numeric key diverges (11 numeric keys re-verified). Seven content divergences are dossiered (D-RTC04-C1…C7), two of them CRÍTICO in the specialized-maintenance pair.
- **Curricular review — PASS.** The 18 sections map 1:1 onto the house Guide-5 Standards map; Standards 34.0's absence is consistent across bank and map; CON-09 gives the sheet one traceability thread (parts, changes, records) without importing anything from outside the verified sources.
- **Examiner review — PASS WITH FLAGS.** Unicity fails outright on REGS-2910-002 (two defensible keys) and is at risk on REGS-1210-201 and REGS-2910-202 until their dossiers are decided. All 48 items are `status: draft`, so nothing in this perimeter is served as final; the dossiers should be settled before the REGS bank is promoted.

## 7. Read the original

This sheet summarizes the Canadian Aviation Regulations and Standards as verified in the programme records listed in §5. For any real maintenance decision, open the original text — CARs and Standards, Transport Canada / Justice Laws — in the Library, and work from it. The summary points you to the rule; the rule itself is the original.
