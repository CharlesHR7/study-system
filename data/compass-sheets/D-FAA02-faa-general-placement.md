# D-FAA02 — FAA General Placement

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-FAA02** (Layer 3 — assessment delta, FAA) |
| The delta is | **The General test as the common trunk**: what the FAA examines *before and beneath* the two ratings — the ten AMG areas, which of them live nowhere else in the system, which three are foundations the ratings spend without re-examining, and the one-to-one map from each General area to its workbook chapter and its Layer-1 home sheet |
| Workbook anchor | This is a placement sheet, not a theory sheet. Its anchors are: the **live AMG bank itself** (400 items in `data/faa-general/`, swept programmatically in this wave — placement metadata, references, difficulty, sheetIds); the **content reference every AMG item carries** (each item cites exactly one content source beside its ACS reference, and this wave verified that all 400 content citations land on their area's mapped source — §3); and the listing's own chapter map (§6.1/§6.3 of listing v2). The theory lives in the Layer-1 C-family sheets; the values layer is D-FAA04; the architecture this sheet zooms into is D-FAA01. The ACS document itself is **not in the house corpus** (inherited flag F-DFAA01-1) — area and task titles here are the bank's metadata titles, not quotations of the ACS text |
| Listing v2 anchors | §4.3: D-FAA02 "FAA General Placement" · FAA · **Class D** — "the common trunk assessed as General before the ratings" |
| Class / depth | Class D · the depth is the placement itself, stated exactly: what the trunk contains, where each part is grounded, and what is lost if it is treated as a warm-up |
| Agency coverage (listing v2) | FAA: covered — the whole sheet is the FAA General delta · TC: no badge claimed (the TC split is D-TC01's) · ANAC: no badge claimed (its common base, the Básico module, is D-ANAC01's) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DFAA02-1 to F-DFAA02-4 in §6 |

## 2. What this sheet is — and is not

D-FAA01 drew the whole map: three tests, one trade. This sheet walks into the first of them. **General (AMG) is the common trunk** — the body of knowledge the FAA examines once, in its own paper, underneath both ratings. The trunk's defining property is asymmetry: most of it is examined *only here*. Weight and balance, mathematics, drawings, corrosion, ground operations — no rating paper asks them again. A candidate who fails General has not lost a warm-up; he has lost subjects that exist nowhere else in his path, and a candidate who passes the ratings' subjects but neglects the trunk discovers that the ratings presume it without teaching it.

This sheet is **not** the architecture (D-FAA01), **not** theory (the C-family teaches it, once, universally), **not** the values layer (D-FAA04), and **not** the regulation itself: the trunk's legal head — AMG Area I — is confronted as regulation text in Layer 4 (R-FAA01, R-FAA02). It is also not a substitute for FAA-S-ACS-1 (§6, F-DFAA02-1).

> **Read the original.** This sheet is a study summary of a placement. The authoritative source for the General test's areas and tasks is the FAA's **Mechanic Airman Certification Standards (FAA-S-ACS-1)**; the theory behind every placement is in FAA-H-8083-30B, available in the Hangar 101 Library. Where this summary and the official ACS differ, the official ACS governs.

## 3. The trunk map — area by area

Bank census, this wave's sweep (400 items; placement re-verified 400/400 — one rating, one area, one task, ACS reference stating the same address; every item carries exactly two references, the ACS address plus one content source, with two known three-reference exceptions, FAA-GEN-01-006 and FAA-GEN-05-019):

| Area | Items | Tasks | Workbook anchor (the items' own citations) | Layer-1 home | Placement character |
|---|---|---|---|---|---|
| AMG.I Regulations | 50 | 7 | **No workbook chapter** — the CFR texts themselves: Part 65 ×19 · Part 43 ×16 · Part 91 ×9 · Part 39 ×2 · TCDS/AC/Part 21 ×3 | **Layer 4** — R-FAA01 / R-FAA02 | General-only area; the trunk's legal head |
| AMG.II Mathematics and Applied Physics | 50 | 5 | 30B **Ch. 3** ×34 + **Ch. 5** ×16 | C01 (+ C13) | General-only |
| AMG.III Aircraft Drawings | 36 | 4 | 30B **Ch. 4** ×36 | C02 | General-only |
| AMG.IV Aircraft Weight and Balance | 40 | 4 | 30B **Ch. 6** ×40 | C09 | General-only |
| AMG.V Aircraft Materials, Hardware and Processes | 44 | 5 | 30B **Ch. 7** ×44 | C03 + C04 | **Foundation** — applied in AMA.I/II |
| AMG.VI Fluid Lines and Fittings | 30 | 3 | 30B **Ch. 9** ×30 | C05 | General-only |
| AMG.VII Cleaning and Corrosion Control | 34 | 4 | 30B **Ch. 8** ×34 | C06 | General-only |
| AMG.VIII Ground Operations and Servicing | 34 | 4 | 30B **Ch. 1** ×34 | C11 | General-only |
| AMG.IX Inspection Concepts and Techniques | 36 | 4 | 30B **Ch. 10** ×29 + **Ch. 11** ×7 | C07 + C12 (+ C08) | **Foundation** — applied in AMA.IV / AMP.III |
| AMG.X Basic Electricity | 46 | 4 | 30B **Ch. 12** ×46 | C10 (+ V04) | **Foundation** — applied in AMA.XI / AMP.X |
| **Total** | **400** | **44** | 30B chapters cited ×350 · CFR/other ×50 | | **7 General-only · 3 foundations** |

The anchor discipline is exact: **every one of the 350 handbook citations in the AMG bank lands in its area's mapped chapter — zero off-map.** Eight areas cite a single chapter each; Mathematics cites its two (Ch. 3 for the arithmetic/geometry/conversion tasks, Ch. 5 for the matter/energy/machines tasks — the split follows the task line precisely); Inspection Concepts cites Ch. 10 for method and Ch. 11 for its precision-measuring-tools task (IX.D), which is the tools chapter — the one place the trunk reaches outside its primary chapter, and it reaches into the correct one.

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-GENERALTRUNK** — the common trunk as a *non-recoverable* exam obligation: a subject placed in General is examined once, there, at trunk depth; the ratings presume it and do not re-examine it as an area, so trunk knowledge cannot be recovered, topped up, or carried by strength in a rating paper. Concepts referenced without redefinition: **CON-ACSTASKCODE** (D-FAA01), **CON-RATINGSPLIT** (D-TC01).

## 4. Units

<details>
<summary><strong>Unit 1 — The trunk is a test, not a prerequisite quiz</strong> — the fact this whole delta hangs on.</summary>

- General is a **separate written paper** with its own pass/fail (the house exam mirror: 100 questions, 70% to pass, like each rating). Its bank here is 400 items — the smallest of the three banks, but with the **densest single-subject concentration**: Regulations (50) and Mathematics and Applied Physics (50) are jointly the heaviest areas, and together they are a quarter of the trunk.
- The listing's phrase is "the common trunk assessed as General **before the ratings**". The bank demonstrates the trunk *structurally* — General-only areas and foundation areas (§3) — while the legal frame of testing (who may test, in what order, with what eligibility) is Part 65 matter, confronted in R-FAA01, not something placement metadata can prove (F-DFAA02-3). What the placement alone already forces is the study order: trunk first, because the ratings build on it and never repeat it.
- Study consequence: General is prepared **as an exam in itself**, area by area — not skimmed as background reading for the "real" tests.
</details>

<details>
<summary><strong>Unit 2 — Seven areas live nowhere else</strong> — the non-recoverable core.</summary>

- **Regulations (I), Mathematics and Applied Physics (II), Drawings (III), Weight and Balance (IV), Fluid Lines and Fittings (VI), Corrosion Control (VII) and Ground Operations (VIII)** have no counterpart area in AMA or AMP. In the ratings these subjects survive only as *presumed knowledge inside other questions* — a structures question presumes the mathematics; a fuel question presumes the fluid-lines discipline — never as examinable areas in their own right.
- This is CON-GENERALTRUNK in its sharpest form: the *only* place the system ever asks "do you know how weight and balance works?" is AMG.IV. There is no second chance inside Airframe, although every airframe mechanic lives with the consequences of the method.
- The seven areas are 284 of the trunk's 400 items — **71% of General exists only in General**.
</details>

<details>
<summary><strong>Unit 3 — The three foundations the ratings spend</strong> — V, IX and X, from the trunk's side.</summary>

- **Materials, Hardware and Processes (V, 44)** is examined as *principles and identification* in the trunk; Airframe spends it as *structures* (AMA.I Metallic, AMA.II Non-Metallic). The trunk asks what a fastener is; the rating asks what it holds.
- **Inspection Concepts and Techniques (IX, 36)** is examined as *method* — programs, documentation, NDT methods, measuring tools; the ratings spend it scoped to their own systems (AMA.IV Airframe Inspection, AMP.III Engine Inspection). D-FAA01 counted three inspection placements; this is the one that teaches the method the other two presume.
- **Basic Electricity (X, 46)** is examined as *fundamentals* — Ohm's law and DC analysis alone are 13 of its items, the largest single calculation task cluster in the trunk after W&B's CG computations; the ratings spend it as systems (AMA.XI, AMP.X). Same physics, three depths — principle here, installation and engine application there.
- The trap is symmetric: answering a General question at rating depth (system detail when the principle is asked) wastes the trunk's marks just as answering a rating question at trunk depth loses the rating's.
</details>

<details>
<summary><strong>Unit 4 — Regulations: the trunk's legal head</strong> — AMG.I, the area whose home is Layer 4.</summary>

- Area I is the trunk's widest task spread: **7 tasks**, more than any other General area — certification (I.A eligibility, I.B privileges, I.C the Inspection Authorization), performance rules and return to service under Part 43 (I.D), records under Parts 43 and 91 (I.E), operating-rule touchpoints (I.F), and publications/ADs/approved data (I.G).
- It is the **only AMG area with no workbook chapter**: its 50 items cite the regulation texts themselves — Part 65 ×19, Part 43 ×16, Part 91 ×9, Part 39 ×2, plus one TCDS, one AC and one Part 21 citation. That is the house workbook law working as designed: regulation items confront regulation text, not a handbook paraphrase.
- Its Layer-1 home is therefore *none* — its sheets are R-FAA01 (Part 65 privileges and the ACS frame, anchored on 30B Ch. 13) and R-FAA02 (inspection, records, forms, anchored on 30B Ch. 2 + Ch. 10), produced in Layer 4. The fine rule set those sheets will summarise is confirmed against this area's references in their production (listing §10.3).
- Its numeric layer is real: **26 of its 50 items carry a digit in the key** — ages, durations, currency and record periods. Those are regulation numbers; they confront the CFR in the Layer-4 waves, not the handbook-values wave (they are the AMG share of wave 47's R block).
</details>

<details>
<summary><strong>Unit 5 — Mathematics and Applied Physics: the calculation engine</strong> — AMG.II and the verb that never appears.</summary>

- Area II carries **41 digit-keyed items in 50** — the highest numeric density of any area in any of the three banks. Its tasks run arithmetic and algebra (×12), geometry/area/volume (×12), ratios/percentages/conversions (×10), then the physics tail: matter/energy/work/power (×8) and simple machines/pressure/fluids (×8).
- Its workbook anchor splits exactly on that line: the three mathematics tasks cite **30B Ch. 3** (×34 citations), the two physics tasks cite **Ch. 5** (×16) — the listing's C01 anchor (Ch. 3 + Ch. 5) demonstrated citation by citation. The physics half leans forward into C13 (loads, stress/strain) — the one trunk area with two Layer-1 homes by design.
- And the examiner's point from D-FAA01, at maximum strength here: **not one of Area II's 50 stems uses the word "calculate"** (the whole AMG bank has exactly one such stem, and it sits in Weight and Balance, FAA-GEN-04-003). The calculation demand is carried by the givens and the code, never by the verb. A candidate scanning stems for "calculate" to find the maths will find none of it.
</details>

<details>
<summary><strong>Unit 6 — Weight and Balance: the trunk's heaviest single method</strong> — AMG.IV.</summary>

- Weight and Balance is the trunk's purest CON-GENERALTRUNK case: a complete *method* — theory and terminology (IV.A ×10), weighing procedures and documentation (IV.B ×9), CG computations (IV.C ×12), loading/shifting/ballast (IV.D ×9) — examined **only** in General (40 items, 30B Ch. 6, Layer-1 home C09), although both ratings' daily work depends on its result.
- IV.C CG Computations (×12) is, with X.B Ohm's Law (×13), one of the trunk's two big calculation tasks; the area carries 19 digit-keyed items, and its worked keys were part of wave 47's recomputation (all 127 worked keys bank-wide recomputed, zero mismatches; the AMG verdicted perimeter stands at 120 items, all CONFERE — §5 of the companion confrontation).
- The pedagogical rule of the house applies with full force here (the owner's principle): the method is taught in the sheet and the explanation; the exam item requires the full derivation from stated givens. General is where that derivation is examined — there is no rating paper to catch it later.
</details>

<details>
<summary><strong>Unit 7 — The workshop trunk</strong> — areas V–VIII and the one-chapter discipline.</summary>

- Four areas form the trunk's workshop core, each anchored on exactly one 30B chapter, cited by every one of its items: **Materials, Hardware and Processes** (V, Ch. 7 — homes C03 + C04, the listing's own split of that chapter), **Fluid Lines and Fittings** (VI, Ch. 9 — C05; the trunk's smallest area, 30 items, 3 tasks), **Cleaning and Corrosion Control** (VII, Ch. 8 — C06), **Ground Operations and Servicing** (VIII, Ch. 1 — C11).
- The discipline matters for study: for these areas, "read the chapter" is a complete instruction — chapter, area and Layer-1 sheet coincide. Where a student's prep material for a trunk subject points outside its chapter, it is pointing at application depth (a rating concern), not trunk depth.
- Area VIII carries the trunk's safety surface — fire protection and hazardous materials (VIII.A ×10), towing and **jacking** (VIII.B ×9), starting/moving/parking (VIII.C), fueling and servicing (VIII.D). (The jacking doctrine here is ground-operations doctrine from Ch. 1; the C11 wave's separate flag — *jack* absent from the AME anchor set's Ch. 1 reading — is an AME-bank matter, not an AMG one: this area's 9 items are present and cited.)
</details>

<details>
<summary><strong>Unit 8 — Method and fundamentals</strong> — areas IX and X.</summary>

- **Inspection Concepts (IX)** is the trunk's method area: programs and requirements (IX.A ×10), publications and inspection documentation (IX.B ×7), NDT methods (IX.C ×12 — the area's heaviest task), precision measuring tools (IX.D ×7). Its citations split Ch. 10 ×29 / Ch. 11 ×7 along exactly that task line — the measuring-tools task cites the tools chapter, which is why this area, alone with Mathematics, has two workbook anchors.
- **Basic Electricity (X)** is the trunk's largest single-chapter anchor: all 46 items cite **30B Ch. 12**, the fundamentals-of-electricity chapter that also feeds V04's digital part. Its task weights ascend toward application: fundamentals (×9), Ohm's law and DC analysis (×13), components (×10), sources/batteries/protection (×14).
- Together IX and X are the trunk's bridge into the systems world: method (how inspection is thought) and fundamentals (how electricity behaves) — the two things every rating system question silently assumes.
</details>

<details>
<summary><strong>Unit 9 — Depth profile: the trunk is not softer</strong> — difficulty inside AMG.</summary>

- Difficulty census across the 400: **L1 ×156 · L2 ×160 · L3 ×84** — the L3 share is **21%**, statistically the bank-wide profile (L3 = 20.4% of 1,500, D-FAA01). The trunk is weighted like the ratings, not diluted below them.
- The spread is even: **every one of the ten areas contains all three difficulty levels** (L3 per area ranges 6–11; no area is carried by recall alone, and none is a pure top-band outlier). Regulations and Mathematics hold the joint-heaviest L3 counts (×11 and ×10) — the trunk's hardest ground is its legal head and its calculation engine, which is Unit 4 and Unit 5 read from the difficulty side.
- All 400 items are single-choice; the `status` field is uniformly `draft`, carrying no signal (inherited observation F-DFAA01-2, re-confirmed for AMG: 400/400).
</details>

<details>
<summary><strong>Unit 10 — Exam traps of the trunk</strong> — where General marks are lost.</summary>

- **Treating General as a warm-up**: it is a weighted, separately-passed paper whose two heaviest areas (Regulations, Mathematics) total 100 bank items — and 71% of it exists nowhere else.
- **Assuming a missed trunk subject reappears in a rating**: weight and balance, drawings, corrosion and ground operations never return as areas. What returns is their *presumed use* inside rating questions — the worst place to discover a trunk gap.
- **Hunting the verb "calculate"**: Area II hides 41 numeric keys behind zero "calculate" stems; the demand is in the givens. The same holds across the trunk (155 digit-keyed items, one "calculate" stem).
- **Answering at the wrong depth**: trunk questions ask principle, identification and method (V, IX, X); their rating counterparts ask installation and system behaviour. Importing rating depth into General — or trunk depth into a rating — is the architecture's own trap, from both directions.
- **Skipping the legal head as "just rules"**: Area I is the widest task spread in the trunk (7 tasks, three CFR parts plus ADs and data) and its numbers — eligibility ages, currency windows, record periods — are examined as regulation, where the handbook will not save you; only the text will (Layer 4's sheets).
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| AMG census: 400 items, 10 areas, 44 tasks, per-area/per-task counts | The bank files `data/faa-general/*.json` (10 files) — this wave's programmatic sweep (`~/workspace/.scratch/dfaa02/sweep.py`) |
| Placement re-verified 400/400 (rating/section/topic prefix chains, topicPath, ACS topic == item topic) | Same sweep: per-item placement checks, 0 problems |
| Every AMG item carries ACS + exactly one content source (exceptions FAA-GEN-01-006, FAA-GEN-05-019 with 3 references) | Same sweep: references census per item |
| All 350 30B citations land in their area's mapped chapter (per-area chapter table in §3) | Same sweep: locator chapter extraction per area (both "Chapter N" and "Ch. N" locator formats) |
| AMG.I cites no workbook chapter; Parts 65/43/91/39 + TCDS/AC/21 census | Same sweep: per-area document census for AMG.I |
| AMG.II anchor split Ch. 3 ×34 / Ch. 5 ×16, following the task line | Same sweep: chapter extraction within AMG.II |
| Difficulty census L1 156 · L2 160 · L3 84; every area spans L1–L3 | Same sweep: `difficulty` field per area |
| Digit-keyed census: 155 in AMG (II 41 · I 26 · X 23 · IV 19 · IX 13 · VI 12 · V 11 · VIII 5 · III 4 · VII 1); "calculate" stems in AMG: exactly 1 (FAA-GEN-04-003), 0 in Area II | Same sweep: correct-option text scan + stem keyword scan |
| Wave-47 values confrontation covered the AMG W/V perimeter: 120 items legged `[D-FAA04]`, all CONFERE (bank-wide 284/0/1; the single SEM LASTRO is AMP's FAA-PWR-10-017) | Wave 47 confrontation (`producao/confronto-faa-handbook-values-worked-examples.md`) + this wave's sheetIds census (120/120 legs present, all `[D-FAA04]`, distributed II 41 · X 23 · IV 19 · VI 12 · V 11 · IX 7 · III 4 · VIII 3) |
| No AMG item carries a Layer-1 `[C##]` leg yet | Same sweep: sheetIds census (legs by sheet: only `D-FAA04` ×120; 280 items carry no leg) |
| Trunk map (area → chapter → Layer-1 home) | Listing v2 §6.1 (30B chapter map) + §4.1 (C-family anchors), confirmed against the items' own citations |
| Listing mandate for this sheet | Listing v2 §4.3 (D-FAA02 line) and §9 wave 6 |

## 6. Coverage & fidelity flags

- **F-DFAA02-1 — inherited: FAA-S-ACS-1 not in the local corpus** (F-DFAA01-1, carried forward): area and task titles are the bank's metadata titles, concordant with the ACS locators every item cites (400/400 topic-identical); they are not quotations of the ACS text. Importing FAA-S-ACS-1 remains a named-source candidate for the §9 enrichment phase.
- **F-DFAA02-2 — the trunk's Layer-1 legs are not in the bank yet**: no AMG item carries a `[C##]` sheetIds leg; the only legs present are wave 47's `[D-FAA04]` ×120 on the values perimeter, and 280 AMG items carry no leg at all. This sheet *demonstrates* the trunk→sheet grounding at area level (each area's items cite exactly the chapter its Layer-1 home teaches — verified citation by citation), but the per-item `[C##]` legs belong to the FAA bank phase (§9), alongside the 1,120 non-digit items bank-wide that D-FAA01 already recorded as awaiting their phase. Stated, not disguised: the map is proven; the per-item linkage is scheduled, not done.
- **F-DFAA02-3 — "before the ratings" is the listing's frame, structurally supported, legally unproven here**: the placement data proves the trunk's *structure* (7 General-only areas, 3 foundation areas, ratings presuming both). The *legal* sequence — eligibility, test order, certificate issue — is Part 65 text, outside this wave's sources; it is confronted in R-FAA01. This sheet teaches the structural fact and names the boundary.
- **F-DFAA02-4 — AMG.I's fine rule set awaits its own waves**: Area I cites no 30B chapter by design (regulation confronts regulation text). The listing fixes R-FAA01's anchor as 30B Ch. 13 and R-FAA02's as Ch. 2 + Ch. 10 (documentary part), with the fine set of rules to be confirmed against the bank's references in those productions (listing §10.3, [VERIFY] carried) — this sheet registers Area I's reference census (Parts 65/43/91/39 + TCDS/AC/21) as the evidence those waves will confirm against, and claims nothing further.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DFAA02-1 — ACS text outside the corpus, inherited; every census figure in §3 was recomputed from the bank files by this wave's sweep, including the chapter-landing verification of all 350 handbook citations; inherited tallies re-read from the wave-47 report). *Curricular:* PASS (scope is exactly the listing's §4.3 line — the General trunk's placement; the Airframe zoom stays with D-FAA03, the architecture with D-FAA01, the regulation content with R-FAA01/R-FAA02). *Examiner:* PASS (placement unicity for the trunk verified item by item in the companion confrontation: 400/400 items sit in exactly one area and one task of exactly one test, with the ACS reference stating the same address; the traps of Unit 10 are the trunk's real failure modes). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a placement; it replaces nothing. The General test's authoritative area and task text is the **FAA Mechanic Airman Certification Standards (FAA-S-ACS-1)**. The theory behind the trunk is **FAA-H-8083-30B** — chapters 1, 3, 4, 5, 6, 7, 8, 9, 10, 11 and 12 ground nine of its ten areas — available in the Hangar 101 Library and taught in the Layer-1 C-family sheets; the values layer is D-FAA04 and the whole-exam architecture is D-FAA01. The trunk's legal head is the regulation itself — **14 CFR Parts 65, 43, 91 and 39** — confronted in sheets R-FAA01 and R-FAA02.
