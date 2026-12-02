# R-TC02 — TC Licensing, AMO, PRM & RCA

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **R-TC02** (Layer 4 — regulation & agency-only sheets, TC) |
| The system is | **Canadian maintenance certification runs on two different instruments that candidates constantly merge: the AME licence (CAR 403 / Standard 566) — a personal, portable privilege to certify — and the certification authorities that exist only inside an approved system: the ACA and SCA, granted by an AMO's maintenance policy manual under CAR 573 / Standard 573, supervised by the person responsible for maintenance (PRM). Outside both sits the Minister's own safety valve, the Restricted Certification Authority (CAR 571 / Standard 571), granted case by case. This sheet teaches who may sign what, where each authority comes from, and what each one is not** |
| Source anchor | This is a regulation sheet, and its discipline is stated plainly: **the CARs and Standards text is not in the house corpus** (flag F-RTC02-1, inherited from F-RTC01-1). The sheet is grounded in what was actually read: (1) the **Lista A REGS verification dossiers, regs-2 lote** (`auditoria/achados-regs-2-tecnico.md`, `achados-regs-2-editor.md`, `batch-regs-2.md`) — the programme record that examined the Standards bank against the live official text (Standards 566/571/573; Standard 573.04(1) read and quoted in the PRM detail); (2) the **bank's own metadata and the 12 items** confronted in the companion report, swept programmatically this wave; (3) the **house CARs guide** (Compass Guide 5, `src/lib/compass.ts`), verified in the Compass audit programme against retrieved official sources, for the framework statements this sheet inherits; (4) wave 57's verified positions (Standard 566 recency, the ratings of Standard 566.03(8), the RCA definition carried by REGS-310-205). No provision is quoted beyond what those verified records carry |
| Listing v2 anchors | §4.4: R-TC02 "TC Licensing, AMO, PRM & RCA" · TC · **Class D** — traceable scope "Standards 9.0, 10.0, 27.0, 28.0". The framework those sections live in is R-TC01; maintenance control and release mechanics are R-TC03 |
| Class / depth | Class D · the depth is the authority map itself: the licence's privilege and its conditions (issue, recency), the AMO as an approved system (certificate holder, MPM, QA), the PRM's qualification in full, and the three certification authorities (ACA, SCA, RCA) distinguished by source, scope and holder |
| Agency coverage (listing v2) | TC: covered — the whole sheet is the TC licensing/AMO frame · FAA: no badge claimed (the Part 65 privilege frame is R-FAA01) · ANAC: no badge claimed (RBAC 65 licensing is R-ANAC01) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA depth claimed) |
| Gate verdict | **PASS WITH FLAGS** — flags F-RTC02-1 to F-RTC02-6 in §6; the companion confrontation carries one content dossier (D-RTC02-C1) and one grouped routine dossier (D-RTC02-01) |

## 2. What this sheet is — and is not

R-TC01 drew the frame: six exam groups, one legal system, regulation says WHAT/WHO and standard says HOW. This sheet populates the frame's most personal corner — **the people and organisations allowed to certify maintenance**, in the Standards exam's own grouping: licensing (9.0), the approved maintenance organization (10.0), the person responsible for maintenance (27.0) and the restricted certification authority (28.0).

The sheet's one teaching idea is that **certification authority is always a grant with a source** — it is never just possessed. The licence is granted by the Minister under CAR 403 and carries its privilege anywhere the holder's ratings reach; the ACA and SCA are granted by an AMO, inside its MPM, and die at that AMO's door; the RCA is granted by the Minister again, but for one particular case only. A candidate who can name the source of each authority can answer every item in this perimeter; a candidate who memorized titles cannot.

This sheet is **not** the framework itself (R-TC01), not the mechanics of maintenance control, inspection and release (R-TC03), and not records, parts or directives (R-TC04). It is **not** a substitute for CAR 403/571/573 or Standards 566/571/573 (§7), and it does not reproduce the study cards some bank items were drafted from — those notes are provenance records, never a source here (F-RTC02-3).

> **Read the original.** This sheet is a study summary of a regulatory system. The authoritative texts are the **Canadian Aviation Regulations (SOR/96-433)** — CAR 403, CAR 571, CAR 573 — and their incorporated **Standards 566, 571 and 573** of the Airworthiness Manual, published by the Government of Canada (laws-lois.justice.gc.ca and Transport Canada) and referenced from the Hangar 101 Library. Where this summary and the regulations differ, the regulations govern.

## 3. The authority map

Bank census, this wave's sweep (placement re-verified 12/12; every anchor item read in full):

| Exam section | Items | Home | What it owns |
|---|---|---|---|
| **9.0 AME Licensing (Standards)** | 4 | **CAR 403 / Standard 566** | The licence itself: where its standards live, its primary privilege, experience for issue, recency |
| **10.0 Approved Maintenance Organizations (Standards)** | 4 | **CAR 573 / Standard 573** | The approved system: QA program, the MPM and its owner, who may sign inside it |
| **27.0 Person Responsible for Maintenance (Standards)** | 2 | **Standard 573** | The PRM: the experience floor and where the competence standards sit |
| **28.0 Restricted Certification Authority (Standards)** | 2 | **CAR 571 / Standard 571** (RCA) · **Standard 573** (SCA) | The two easily confused authorities: the Minister's case-by-case RCA, and the MPM-granted SCA |
| **The sheet's anchor set** | **12** | | |

The map's defining properties, stated once here and proven unit by unit below:

- **The licence certifies; it does not merely work.** Many people may *perform* maintenance under the CARs. What the AME licence adds — its primary privilege — is **certification**: signing the maintenance release that returns an aeronautical product to service, within the ratings held. Performing and certifying are different legal acts, and this perimeter examines the difference relentlessly.
- **Inside an AMO, the licence alone signs nothing.** Certification authority within an approved maintenance organization is granted **by the MPM**: the **ACA** (aircraft certification authority) for complete aircraft, held by an appropriately rated AME; the **SCA** (shop certification authority) for parts and components in the shop. Both live and die inside the one AMO whose manual grants them.
- **The system has an owner and a named responsible person.** The **certificate holder** establishes, maintains and authorizes the MPM; every AMO establishes a **quality assurance program**; and the **PRM** — appointed under Standard 573, with six years of *similar-scope* maintenance experience — answers for the maintenance system.
- **The RCA is none of the above.** The **Restricted Certification Authority** is the Minister authorizing a named person to certify maintenance **in a particular case, as specified in the authority** — a safety valve for situations where the normal path is unavailable, not a licence, not an AMO instrument, and never permanent or general.
- This sheet introduces **CON-CERTAUTHORITY** (§3, concepts): *certification authority is a grant with a named source, a defined scope and a boundary — licence (Minister, ratings), ACA/SCA (the AMO's MPM, that AMO only), RCA (Minister, one particular case). Ask of any signature: who granted this, for what scope, inside which boundary?* Concepts referenced without redefinition: **CON-WHATWHOHOW** (R-TC01 — each authority pair shows the division again: the CAR states who, the Standard states how).

## 4. Units

<details>
<summary><strong>Unit 1 — Two rulebooks and a safety valve</strong> — where each authority in this sheet legally lives.</summary>

- **CAR 403 / Standard 566** own the licence: issue, ratings, experience, recency — the personal instrument (section 9.0). **CAR 573 / Standard 573** own the approved organization and everything granted inside it: the MPM, the QA program, the PRM, the ACA and SCA (sections 10.0, 27.0, and the SCA half of 28.0). **CAR 571 / Standard 571** own the RCA (the other half of 28.0) — maintenance requirements, not licensing and not the AMO rule.
- The exam's grouping is itself the first lesson: the RCA sits in the Standards list next to the AMO sections because candidates confuse it with them. Its home in CAR 571 is the tell — it belongs to the *maintenance* rules, as an exception mechanism inside them.
- Every question in this perimeter is answered by first naming the home: *whose instrument is this — the Minister's licence, the AMO's manual, or the Minister's exception?*
</details>

<details>
<summary><strong>Unit 2 — Standard 566: the licensing standard</strong> — section 9.0's address, and what the address holds.</summary>

- The standards for the licensing and training of aircraft maintenance engineers are set out in **Standard 566** — the HOW beneath CAR 403's WHO (CON-WHATWHOHOW). The neighbouring addresses are the distractors, each with its own owner: Standard 571 supports CAR 571 (maintenance requirements), Standard 573 supports CAR 573 (the AMO rules), Standard 625 covers aircraft equipment and maintenance standards.
- What Standard 566 holds, at this sheet's depth: the **knowledge, experience, skill and recency** requirements behind the licence — the experience floor of Unit 4, the recency rule of Unit 4, and the ratings structure (M1, M2, E, S and Balloons — Standard 566.03(8), carried from R-TC01).
- Knowing the address is not trivia: every licensing dispute, exemption question and exam item in this family starts by opening the right standard.
</details>

<details>
<summary><strong>Unit 3 — The privilege itself: certification, not performance</strong> — what the licence actually grants.</summary>

- The primary privilege granted by an AME licence is the privilege to **sign a maintenance release certifying maintenance performed on an aeronautical product** — within the ratings held. The licence is fundamentally a *certification* privilege.
- The distractors mark the boundary precisely: performing maintenance without supervision is **not** the privilege (many may perform; few may certify) · issuing flight permits is **not** the privilege (flight authorities are issued under CAR 507 by the Minister or a delegate) · approving major modifications is **not** the privilege (design approval rests with the Minister's system — STCs and repair design approvals).
- The working consequence: an AME's signature is a legal act with a defined scope — the ratings — and everything in Units 7–10 is about the *additional* grants that scope needs inside particular systems.
</details>

<details>
<summary><strong>Unit 4 — Earning it, and keeping it current</strong> — the 48-month floor and the 6-in-24 rule.</summary>

- **Issue:** an applicant must have acquired, in total, **not less than 48 months of acceptable civil aviation maintenance experience**, including the **specialty experience** required for the rating sought (Standard 566.02 as cited by the bank). The distractors are the arithmetic of the rule: 24 is half of it, 36 the common near-miss, 60 beyond it.
- **Honesty flag, stated in the open (F-RTC02-2):** the bank's item states the 48 months as an absolute floor, and the Lista A technician left one question expressly open — how the current Standard 566.02 treats credit for **approved training (ATO)**. That nuance is a validation candidate for the §9 enrichment phase; this unit teaches the 48-month general rule, which is the standard's headline requirement and the exam's answer, and does not invent the credit's terms.
- **Recency:** the holder must not exercise the licence's privileges unless, within the preceding **24 months**, they have acquired at least **six months of aviation maintenance experience** — **or** satisfied another recency provision of the standard, such as approved training (Standard 566.05 as cited by the bank). Recency measures experience and training in a window — not continuous employment with one organization (the 24-month-employment distractor), and not twelve months (more than the standard demands).
- Validity and recency are different things (R-TC01's trap, repeated here because this is where it bites): a licence inside its validity is not thereby current.
</details>

<details>
<summary><strong>Unit 5 — The AMO: an approved system, not a workshop with a sign</strong> — section 10.0's frame.</summary>

- An **approved maintenance organization** is a certificate, a manual and a system — not merely a facility. Every AMO must establish a **quality assurance program** as part of its approved maintenance control system: the organization's own machinery for verifying that its work is done under its policies (the bank's item keys exactly this; its implausible distractors — a flight training program, an investigation board that does not exist — are recorded as form observations in the companion confrontation).
- Reliability monitoring, by contrast, is an **air operator's** maintenance-control tool — the first of several places in this perimeter where the operator's world (CAR 706) and the AMO's world (CAR 573) must not be merged.
- The system's documents and offices follow in Units 6–8: the MPM (the book), the certificate holder (the owner), the PRM (the named responsible person).
</details>

<details>
<summary><strong>Unit 6 — The MPM: the certificate holder's book</strong> — who owns the manual, and how it changes.</summary>

- The maintenance policy manual is **established, maintained, and its use authorized by the AMO certificate holder** — the organization that holds the approval. Transport Canada approves the manual but does not establish it; the PRM administers the system the manual describes; the QA function audits it. Accountability for the book sits with the holder (the same proposition the CARs deck examines as REGS-610-001, confronted in wave 57).
- The manual is a living approved document: once an amendment is approved, it must be **incorporated into the manual within 30 days after approval**, so the document in use always matches the approved policies. Seven days is too short; ninety would leave the shop working to an unapproved text; a year is not a maintenance interval at all.
- Everything granted inside the AMO — ACA scopes, SCA scopes, procedures — exists because the MPM says so. That is why Unit 7's rule holds.
</details>

<details>
<summary><strong>Unit 7 — Signing inside an AMO: the licence is necessary, not sufficient</strong> — the ACA.</summary>

- The perimeter's most practical proposition, examined as a negative: the statement *"an AME licence, by itself, automatically qualifies the holder to sign a maintenance release under an AMO's authority"* is **incorrect**. Inside an AMO, a signatory must **also** be authorized under the AMO's MPM; the MPM sets out the scope of each authorized signatory's authority, and a release must be signed by a person holding the appropriate authorization **for the work performed**.
- The aircraft-level grant is the **ACA — aircraft certification authority**: held by an appropriately rated AME, granted by the AMO in its MPM, bounded by that AMO's ratings and the MPM's stated scope. Change AMOs and the authority does not travel — the new AMO's MPM must grant it again.
- This is CON-CERTAUTHORITY at work: same hand, same licence — different grant, different boundary. Outside an AMO, the licence's own privilege (Unit 3) is the authority; inside one, the MPM's grant is.
</details>

<details>
<summary><strong>Unit 8 — The PRM: the person who answers for the system</strong> — section 27.0, taught in full.</summary>

- Every AMO appoints a **person responsible for maintenance**. The standards of competence the PRM must meet are set out in **Standard 573** — the AMO standard, not the licensing standard (566) and not the maintenance standard (571). The neighbouring trap is real: an **air operator's** PRM obligations arise under CAR 706, but the competence standard for the AMO's PRM referenced in this perimeter is Standard 573's — the bank's item carries the ambiguity in its options, and this unit removes it: *of an AMO* → Standard 573.
- The experience floor, **stated whole** (the companion confrontation carries the bank item's bare version as dossier D-RTC02-C1): the PRM must have at least **six years performing or supervising maintenance activities similar to those within the AMO's scope** (Standard 573.04(1), read in the Lista A verification), with a recent portion — and CAR 573.03(5) provides an exception path for AMOs holding none of the aircraft/avionics/instrument/engine/propeller ratings, by risk assessment. The number is six; the requirement is six years *of the AMO's kind of work*.
- The PRM administers; the certificate holder owns (Unit 6). Confusing the two is the section's second trap: the PRM does not personally establish the MPM, and the QA manager does not answer for the maintenance system.
</details>

<details>
<summary><strong>Unit 9 — ACA vs SCA: aircraft vs components</strong> — the two MPM grants side by side.</summary>

- The **SCA — shop certification authority** — is held by a person authorized **in the AMO's maintenance policy manual** to **certify maintenance performed on aeronautical parts and components in the shop**: engines, propellers, avionics and other shop products, as the MPM sets out. It is the component-level counterpart of the ACA.
- The contrast is the whole unit: **ACA** — complete aircraft, appropriately rated AME, MPM-granted · **SCA** — parts and components, MPM-authorized person, MPM-granted. Neither approves major modifications (the Minister's design-approval system) and neither issues flight permits (CAR 507).
- Both authorities share one property the exam loves: they are **the AMO's to grant and to bound** — the scope written in the MPM is the scope of the signature.
</details>

<details>
<summary><strong>Unit 10 — The RCA, and the traps of the whole map</strong> — the Minister's particular case.</summary>

- A **Restricted Certification Authority** is an authorization that allows the holder to **certify maintenance on an aircraft in a particular case, as specified in the authority**. The Minister grants it; it is tied to the case named in it; it is a safety valve for situations where the normal certification path is not available.
- What it is not, distractor by distractor: not a permanent licence amendment or an extra type on a licence · not a general release authority for any AMO employee (that is the ACA/SCA world of Units 7–9) · not the mechanism for work done outside Canada (CAR 571 has its own provision for that — a different door in the same rule).
- **The map's traps, collected:** licence = certification, not performance (Unit 3) · licence alone signs nothing inside an AMO (Unit 7) · the MPM belongs to the certificate holder, not the PRM (Unit 6) · the PRM's six years are *similar-scope* years (Unit 8) · the AMO PRM's competence standard is 573, the operator's frame is 706 (Unit 8) · SCA certifies components, ACA certifies aircraft (Unit 9) · the RCA is one particular case, granted by the Minister, living in CAR 571 — not in the AMO sections it sits beside (Units 1, 10).
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| The four sections and their homes (9.0→Std 566 · 10.0→Std 573 · 27.0→Std 573 · 28.0→CAR 571/Std 571 + Std 573) and per-section item counts (4/4/2/2) | `data/regs/metadata.json` set structure + this wave's programmatic sweep of `data/regs/Standards.json` and `data/regs/CARs.json` (placement re-verified 12/12) |
| Standard 566 holds the licensing/training standards; neighbours 571/573/625 own maintenance requirements / AMO rules / equipment standards | Bank item REGS-910-301, unflagged on substance in the Lista A regs-2 lote; house CARs guide framework (Guide 5) concordant |
| Primary privilege = signing a maintenance release; performing ≠ certifying; flight permits (CAR 507) and design approval are not licence privileges | Bank item REGS-910-302, unflagged on substance in the Lista A regs-2 lote (Editor noted only the reference note's formatting) |
| Experience for issue: 48 months total incl. specialty experience (Std 566.02 as cited) | Bank item REGS-910-303 — the value is the taught general rule; the approved-training credit nuance stands expressly open in the Lista A technical record ("validar") and is carried here as F-RTC02-2 / SEM LASTRO, not resolved |
| Recency: six months in the preceding 24, or another provision of the standard (Std 566.05 as cited) | Bank item REGS-910-304, unflagged on substance in the Lista A regs-2 lote; the same 6-in-24 rule verified in wave 57 against REGS-310-003 (Standard 566) |
| Every AMO establishes a quality assurance program | Bank item REGS-1010-201, unflagged on substance in the Lista A regs-2 lote (Editor: distractor quality only) |
| MPM established/maintained/authorized by the certificate holder; amendments incorporated within 30 days of approval | Bank items REGS-1010-302 and REGS-1010-301, unflagged on substance in the Lista A regs-2 lote; the certificate-holder proposition independently confronted in wave 57 (REGS-610-001, CAR 573) |
| Licence alone does not confer signing authority inside an AMO; MPM grants and bounds each signatory's scope (ACA) | Bank item REGS-1010-202, unflagged on substance in the Lista A regs-2 lote (Editor: negative-stem form only); house CARs guide Unit-8 frame concordant |
| PRM competence standards sit in Standard 573; the air-operator PRM frame is CAR 706 | Bank item REGS-2710-302, unflagged on substance in the Lista A regs-2 lote (Editor: ambiguity of form, resolved in the item's own explanation) |
| PRM experience in full: six years performing or supervising maintenance activities similar to those within the AMO's scope (Std 573.04(1) via CAR 573.03(1)(c)(ii)); exception path at CAR 573.03(5) | **Lista A regs-2 technical dossier on REGS-2710-301** — the standard's text read and quoted at audit time, including the SOR/2022-246 amendment synthesis; the bank item's bare "six years" is dossier D-RTC02-C1 |
| RCA: Minister's authorization to certify maintenance in a particular case, as specified (CAR 571 / Std 571) | Bank item REGS-2810-301, unflagged in the Lista A regs-2 lote; the same definition confronted in wave 57 (REGS-310-205, CARs deck) |
| SCA: MPM-authorized person certifying parts and components in the shop (Std 573) | Bank item REGS-2810-302, unflagged in the Lista A regs-2 lote |
| Listing mandate and scope line | Listing v2 §4.4 (R-TC02 line) |

## 6. Coverage & fidelity flags

- **F-RTC02-1 — the regulation text is not in the local corpus (inherited F-RTC01-1).** No copy of the CARs or of Standards 566/571/573 sits in `fontes/` or the project corpus. This sheet is grounded in the Lista A regs-2 dossiers (the record that read the live text for this lote), the house CARs guide (verified against retrieved official sources), the bank's metadata and items, and wave 57's verified positions. Nothing is quoted from the regulation beyond what those records carry. Importing the CARs/Standards text remains a named-source candidate for the §9 enrichment phase; every R-TC sheet inherits this flag.
- **F-RTC02-2 — one claim stands unverified (SEM LASTRO ×1).** REGS-910-303's absolute 48-month stem: the Lista A technician expressly left the approved-training (ATO) credit treatment in Standard 566.02 as "validar". The sheet teaches the 48-month general rule (confirmed as the taught rule) and records the open nuance — it does not state the credit's terms, because no local source does.
- **F-RTC02-3 — commercial/study provenance in bank notes.** The anchor items' reference notes reproduce study flashcards ("Cards: …") — the drafting provenance of the bank, recorded in the items themselves. Per the house copyright rule that material is never a source: verdicts rest on the Lista A verification record and the house guide, and this sheet's citations follow the house standard (document + section + paragraph, no page numbers).
- **F-RTC02-4 — form findings are recorded, not verdicted.** The Lista A editorial axis found, inside this perimeter: two extreme length cues on keyed options (910-303, 910-304 — both ALTO), a negative stem with absolutes (1010-202), stem ambiguity and non-parallel options (2710-302), locator-recall format (910-301), implausible distractors (1010-201) and minor wording (1010-302, 910-302). Form is Lista B territory; the companion confrontation records each as an observation against a content verdict, exactly as wave 57 treated form.
- **F-RTC02-5 — the anchor set is uniformly `draft`.** All 12 items carry `status: "draft"` — the house data default observed in every family, carrying no validation signal either way. The verdicts rest on the Lista A record and this wave's reading, not on the status field.
- **F-RTC02-6 — two anchor items live in the CARs file (inherited F-DTC01-4).** REGS-1010-201/202 carry Standards section codes inside `data/regs/CARs.json` (the -2xx series, against Standards.json's -3xx). Placement was verified by section code, topicPath and ID prefix, not by file; the cosmetic split is recorded so no future wave misreads file membership as a placement defect.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-RTC02-1 — the regulation text is outside the corpus, so the sheet teaches from the verified programme records and says so; F-RTC02-2 — the one unverified nuance is carried as SEM LASTRO and flagged inside Unit 4 itself, not taught as settled; every other position in §4 traces to a Lista A-verified record or an unflagged bank item in the companion confrontation, and the PRM rule is taught in its full verified form, not the bank's bare version). *Curricular:* PASS (scope is exactly the listing's §4.4 line — Standards 9.0, 10.0, 27.0, 28.0; the framework stays with R-TC01, control/release mechanics with R-TC03, records/parts with R-TC04 — nothing invaded; depth is the authority map, stated once). *Examiner:* PASS WITH FLAGS (placement unicity 12/12 in the companion confrontation; one content dossier, D-RTC02-C1, stands between this sheet and a clean perimeter, with the verified correct position recorded and taught in Unit 8; the two ALTO form cues on 910-303/910-304 are recorded for Lista B). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a regulatory system; it replaces nothing. The law itself is the **Canadian Aviation Regulations (SOR/96-433)** — CAR 403 (AME licensing), CAR 571 (maintenance requirements, the RCA's home), CAR 573 (approved maintenance organizations) — with the incorporated **Standards** of the Airworthiness Manual: **Standard 566** (licensing and training), **Standard 571** and **Standard 573**, all published by the Government of Canada and referenced from the Hangar 101 Library. The frame this sheet hangs on is **R-TC01**; the detail sheets follow in order: **R-TC03** (maintenance control, inspection, schedules, release), **R-TC04** (records, parts, ADs, modifications, NDT, specialized maintenance), **R-TC05** (the balloon frame).
