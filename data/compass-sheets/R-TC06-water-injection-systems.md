# R-TC06 — Water Injection Systems (Legacy TC Topic)

**Sheet ID:** R-TC06 · **Layer:** 4 (Regulation & agency-exclusive topics) · **Agency:** Transport Canada (TC) · **Class:** D (agency-specific legacy topic) · **Language of production:** EN (translation is a later phase)

**Anchor set:** the **PP-410 bank set — 16 live items** (`data/m/powerplant/41.json` ×16; TC Powerplant M topic **41.0 Water Injection**, bank topic 41.1), all `status: draft`, `sheetIds` absent on all 16 at production time. **Workbook:** FAA-H-8083-32B, *AMT Handbook — Powerplant* — **no dedicated chapter** (the listing's declaration stands at chapter level), but the workbook carries the topic in **dedicated sections**, read in full in this wave: Chapter 2, "Water Injection Systems for Reciprocating Engines" and "Water Injection System" (turbine fuel control); Chapter 2, carburetor passage (derichment valve); Chapter 10, the air-fuel mixture passage with Figure 10-46 and the Engine Ratings passage (wet rating). That section-level anchor is this sheet's workbook source, declared on its face.

**Sources actually read for this sheet:** the 16 bank items in full (stem, options, key, explanation, references); the **FAA-H-8083-32B full text** (project PDF, `editorial-content/references/`) at every passage cited in §5, with full-text searches recorded in the confrontation (`water injection` / `antidetonant` / `methanol` / `demineral*` — the last with **zero** relevant occurrences); the **house Powerplant guide** (Compass Guide, `aprofundamento-resumos.md`, "Water Injection (41.0) (map)" — verified in the Compass programme against the TP 14038E map: a legacy system, recognition depth, "worth recognizing, not a system you will meet on a modern fleet"); the **Lista A M-PP2 dossiers** (`auditoria/achados-m-pp2-tecnico.md` — PP-410-003 expressly verified and APROVADO against training literature; no technical content finding against any PP-410 item — and `achados-m-pp2-editor.md` / `batch-m-pp2.md` for the form record: length cues, the 002↔014 mirror pair, the six-item ADI mechanism cluster). The items' own reference notes ("Fact base: Charles's Powerplant Others study deck…", "Standard … teaching per FAA powerplant handbook") are study provenance, never a source (house copyright rule).

---

## 1. Identification

| | |
|---|---|
| Sheet | R-TC06 — Water Injection Systems (Legacy TC Topic) |
| Family | R-TC (Layer 4, TC) — follows R-TC01 (framework), R-TC02 (licensing/AMO/PRM/RCA), R-TC03 (maintenance control, schedules, release), R-TC04 (records, parts, ADs, specialized maintenance), R-TC05 (Balloons/BREGS frame) |
| Sections covered | TC Powerplant M **41.0 Water Injection** (bank topic 41.1) over workbook FAA-H-8083-32B Ch. 2 (two sections + carburetor passage) and Ch. 10 (mixture passage + Engine Ratings) |
| Bank items | 16 (all `status: draft`, the uniform state of the set) |
| House concept | **CON-WETDRY — The wet rating is rented from a tank** (new in this sheet, §3) |

## 2. What this sheet is — and is not

This sheet teaches the last topic on the TC Powerplant list: a **legacy augmentation system** that no modern fleet carries, kept on the syllabus as a recognition subject. Its doctrine is small and complete in the workbook: at takeoff, heat thins the air and detonation caps the piston engine; injecting a water-alcohol fluid cools the charge, restores density, and lets the engine burn its fuel for power instead of for cooling — briefly, while the fluid lasts. The sheet teaches exactly that, from the workbook sections named above, and it declares plainly what the workbook does **not** carry (§4, Unit 7): the bank tests some system detail — water purity, the methanol's roles, a component list, storage, troubleshooting — that no passage of FAA-H-8083-32B states. Those items are recorded SEM LASTRO in the confrontation; this sheet does not teach their content as workbook doctrine, and the gap is registered for the §9 enrichment phase (named type literature), not filled here.

> **Read the original:** FAA-H-8083-32B, Chapter 2 ("Water Injection Systems for Reciprocating Engines"; "Water Injection System") and Chapter 10 (air-fuel mixture; Engine Ratings), stocked in the Library. This sheet exists to help you find and understand the doctrine, not to stand in for it.

## 3. The map — CON-WETDRY: The wet rating is rented from a tank

An engine with water injection has **two takeoff ratings**. The **dry rating** is what the engine alone can do. The **wet rating** — "the maximum allowable thrust for takeoff" — is what it can do while the fluid flows: the injected water-alcohol mixture is a **better coolant than the extra fuel** a dry engine must burn for cooling, so the fuel can go back to making power, and the cooled, denser charge lets the engine move more air. The wet rating is therefore **rented, not owned**: it is restricted to takeoff, it is time-limited, it has an altitude limitation, and it ends when the tank does. Everything in this sheet is bookkeeping on that rental — why the fluid buys power (Units 2–4), the hardware that keeps the bargain (Unit 5), the rating that prices it (Unit 6), and why the rental ended (better engines, above all the high-bypass turbofan, made it unnecessary).

**Terms used in this sheet, defined once:**
- **Water injection** — spraying water, or a water-alcohol mixture, into an engine's intake/combustion path to cool the charge and augment takeoff power or thrust.
- **ADI (anti-detonant injection)** — the reciprocating-engine form: injection of the **antidetonant fluid** (the water-alcohol mixture) so the mixture can be leaned for maximum power without detonation or overheating.
- **Wet rating / dry rating** — the takeoff rating **with** injection (wet) versus the rating **without** it (dry).
- **Derichment valve and jet** — the carburetor additions on an engine equipped for water injection: in series with each other and parallel with the power enrichment jet, they lean the mixture while the fluid supplies the cooling.
- **Diffuser case** — the turbine's combustion-chamber inlet region; one of the two workbook injection points.
- **Speed reset servo** — the shuttle valve in the turbine fuel control, acted on by water pressure during injection, which raises the governor's set speed so the control does not cancel the augmentation.

## 4. Units

<details>
<summary><strong>Unit 1 — Why this topic exists</strong> · anchor: TP 14038E Powerplant M 41.0; house Powerplant guide, "Water Injection (41.0) (map)"</summary>

Topic 41.0 sits on the official TC Powerplant list as a **legacy topic**: the workbook itself opens its reciprocating section with "These systems have very limited use in modern aircraft engines" and closes its turbine passage with "Water injection is not used very much on turbine engines any more." The house guide fixes the study depth honestly: **recognition** — what the system did, and why it disappeared. There is no dedicated workbook chapter; the doctrine lives in two sections of Chapter 2 and two passages of Chapter 10, and this sheet is built from exactly those, nothing more.
</details>

<details>
<summary><strong>Unit 2 — The problem the fluid solves</strong> · anchor: workbook 32B Ch. 2 (reciprocating section, opening); Ch. 2 (turbine section, opening); Ch. 10 (Engine Ratings)</summary>

Takeoff is where both engine families are weakest. The turbine loses thrust on a warm day "because of the decrease in air density." The big piston engine is capped by its own cooling: at high power settings the carburetor "delivers more fuel to the engine than it actually needs" — a leaner mixture would produce more power, but "the additional fuel is necessary to prevent overheating and detonation." In both cases the engine is spending its margin on heat. Injection pays that heat bill with water instead — which is why the benefit is a **takeoff** benefit, and why it is greatest exactly when the day is hot and the air is thin.
</details>

<details>
<summary><strong>Unit 3 — Reciprocating ADI: the fluid replaces the extra fuel</strong> · anchor: workbook 32B Ch. 2, "Water Injection Systems for Reciprocating Engines"; Ch. 2, carburetor passage; Ch. 10, mixture passage and Figure 10-46</summary>

Water injection "was used mostly on large radial engines" and "enabled more power to be obtained from the engine at takeoff than is possible without water injection." The mechanism is a substitution: "With the injection of the antidetonant fluid, the mixture can be leaned out to that which produces maximum power, and the vaporization of the water-alcohol mixture then provides the cooling formerly supplied by the excess fuel." Chapter 10 says the same from the mixture curve (Figure 10-46, the air-fuel curve for a water-injection engine): leaning is possible "because water, rather than extra fuel, is used as a cylinder coolant"; "The water does not alter the combustion characteristics of the mixture"; and "water or, more accurately, the antidetonant (water-alcohol) mixture is a better coolant than extra fuel. Therefore, water injection permits higher manifold pressures and a still further increase in power." The carburetor hardware matches the doctrine: carburetors equipped for water injection are "modified by the addition of a derichment valve and a derichment jet," in series with each other and parallel with the power enrichment jet — the leaning is built into the metering. The consequence runs both ways: takeoff manifold pressure with ADI is safe **because** the fluid is flowing; the wet power assumes the coolant is there.
</details>

<details>
<summary><strong>Unit 4 — Turbine injection: density bought back</strong> · anchor: workbook 32B Ch. 2, "Water Injection System"</summary>

On the turbine, the workbook names the two injection points in one sentence: the density loss "can be compensated for by injecting water **at the compressor inlet or diffuser case**. This lowers the air temperature and increases air density." Compressor-inlet injection cools the charge before compression; diffuser-case injection adds fluid at the combustion inlet; a system may use one point or both, and the augmentation follows how much cooling and mass the arrangement delivers. The closing line of the section fixes the modern boundary: "Water injection systems are **not normally used on high-bypass turbofan engines**."
</details>

<details>
<summary><strong>Unit 5 — The fuel control keeps the bargain</strong> · anchor: workbook 32B Ch. 2, "Water Injection System" (servo passage)</summary>

Injection is armed by the power lever: "A microswitch in the fuel control is actuated by the control shaft when the power lever is moved toward the maximum power position." The control must then be told to let the engine run faster, or it would cancel the gain: "A water injection speed reset servo resets the speed adjustment to a higher value during water injection. Without this adjustment, the fuel control would decrease rpm so that no additional thrust would be realized during water injection." The servo "is a shuttle valve that is acted upon by water pressure during water injection"; its movement displaces a lever on the linkage to the governor's speeder spring, "increasing the set speed," so "increased thrust during water injection is ensured." And the interlock is absolute: "If the water injection system is not armed in the flight deck or if there is no water available, nothing happens when the water injection switch in the fuel control unit is actuated." No fluid, no augmentation — the wet rating exists only while the system is armed and the tank can deliver.
</details>

<details>
<summary><strong>Unit 6 — The wet rating, and why it ended</strong> · anchor: workbook 32B Ch. 10, Engine Ratings; Ch. 10, mixture passage (closing)</summary>

"Before high bypass turbofan engines, some older types of engines used water injection to increase thrust for takeoff (wet)." The wet rating "is the maximum allowable thrust for takeoff," obtained "by actuating the water-injection system and setting the computed wet thrust with the throttle, in terms of a predetermined turbine discharge pressure or engine pressure ratio for the prevailing ambient conditions." Its limits are printed with it: "The rating is **restricted to takeoff, is time-limited, and has an altitude limitation**." Chapter 10's mixture passage gives the reciprocating side its epitaph — "These types of systems are not used on modern aircraft" — and the ratings passage completes it: "Water injection is not used very much on turbine engines any more." The topic survives on the TC list as recognition knowledge: the ratings language (wet/dry) still has to be understood to read older manuals and older aircraft documentation.
</details>

<details>
<summary><strong>Unit 7 — What the workbook does not carry (declared gaps)</strong> · anchor: full-text searches recorded in the confrontation</summary>

Five bank items test detail that **no passage of FAA-H-8083-32B states**: the demineralized-water requirement and the mineral-deposit mechanism (PP-410-002, PP-410-014 — `demineral*` and deposit doctrine: zero relevant occurrences in the full text); the methanol's antifreeze and fuel-value roles (PP-410-005 — the workbook names the fluid "water-alcohol" and its glossary only defines methanol as "Alcohol made from wood"); the component anatomy list (PP-410-008); the dedicated-tank storage arrangement (PP-410-013); and, by dependence on that anatomy, the delivery-fault list inside the troubleshooting scenario (PP-410-010, whose key is nonetheless defensible from Unit 5's "nothing happens" interlock). The content of these items is standard legacy-system doctrine and drew **no technical finding in the Lista A audit** — but it is not workbook content, so this sheet does not teach it, the items are recorded SEM LASTRO, and the named-source candidates (legacy type literature for the radial/turboprop installations) are registered for the §9 enrichment phase.
</details>

## 5. Source map

| Unit | Bank topics | Verified grounding (as read) |
|---|---|---|
| 1 | frame | TP 14038E map line 41.0 via the house Powerplant guide (verified in the Compass programme); workbook's own legacy statements (Ch. 2 recip. opening; Ch. 10 ratings closing) |
| 2 | 41.1 | 32B Ch. 2, recip. section (excess fuel for cooling/detonation) and turbine section ("On warm days, thrust is reduced because of the decrease in air density") — verbatim |
| 3 | 41.1 | 32B Ch. 2, "Water Injection Systems for Reciprocating Engines" (verbatim core); Ch. 2 carburetor passage (derichment valve/jet); Ch. 10 mixture passage + Figure 10-46 (verbatim: "better coolant than extra fuel", "permits higher manifold pressures") |
| 4 | 41.1 | 32B Ch. 2, "Water Injection System" (verbatim: "injecting water at the compressor inlet or diffuser case. This lowers the air temperature and increases air density"; high-bypass closing) |
| 5 | 41.1 | 32B Ch. 2, servo passage (verbatim: microswitch, speed reset servo, shuttle valve, "nothing happens" interlock) |
| 6 | 41.1 | 32B Ch. 10, Engine Ratings (verbatim: wet = "maximum allowable thrust for takeoff"; "restricted to takeoff, is time-limited, and has an altitude limitation"); Ch. 10 mixture closing ("not used on modern aircraft") |
| 7 | — (gap register) | Full-text searches of the 32B in this wave (see confrontation §1); Lista A M-PP2 record (no technical finding on the set; PP-410-003 expressly APROVADO) |

## 6. Flags and three-review gate

**Flags**
- **F-RTC06-1**: the listing (§4.4) declares "no corresponding FAA workbook chapter — source: TC map + type literature." Verified at chapter level and **corrected at section level in this wave**: the 32B carries the topic in dedicated sections (Ch. 2 ×2 + carburetor passage; Ch. 10 ×2). No type literature was read in this wave; nothing in this sheet rests on it. The listing line should be annotated at the final traceability pass.
- **F-RTC06-2**: five items (002, 005, 008, 013, 014) test doctrine absent from the workbook — SEM LASTRO ×5, grouped routine dossier D-RTC06-01 (standing SEM LASTRO pattern); §9 imported-source candidates (legacy type literature).
- **F-RTC06-3**: study provenance sits inside bank reference notes ("Fact base: Charles's Powerplant Others study deck, card N", "Standard … teaching per FAA powerplant handbook") — never a source; the "per FAA powerplant handbook" notes on the five SEM LASTRO items overstate the grounding and are part of what D-RTC06-01 corrects.
- **F-RTC06-4**: form findings recorded by the Lista A Editor for this set (extreme length cues on 004/006/007, cues on 002/003/005/008, the 002↔014 mirror pair, the six-item mechanism cluster 001/006/007/009/015/016) belong to Lista B — recorded as OBS in the confrontation; no form finding changes a content verdict.
- **F-RTC06-5**: `status: draft` uniform ×16 and `tcSectionCode` flat "PP" on the set — house data defaults, no signal (the D-TC01 normalisation candidate covers the code).
- **F-RTC06-6**: `sheetIds` absent on all 16 — the routine application D-RTC06-01 appends the `[R-TC06]` leg.

**Three-review gate**
- **Technical-fidelity review — PASS WITH FLAGS.** Every statement in §4 traces to a passage of the 32B read in this wave (six verbatim groundings across Ch. 2 and Ch. 10) or to the verified house-guide map line; Unit 7 teaches nothing — it registers the gaps. Flags F-RTC06-1/2 stand.
- **Curricular review — PASS.** The scope is the listing's §4.4 line exactly (TC PP 41.0), at the depth the house guide fixes for it (recognition). CON-WETDRY threads the units without importing anything from outside the verified sources; no other agency is sealed (the topic is a TC list legacy; no FAA/ANAC/EASA badge is claimed).
- **Examiner review — PASS WITH FLAGS.** Unicity holds on all 16 items (no second defensible key was constructible; the Lista A técnico approved the set's content, PP-410-003 expressly). The systemic form findings (F-RTC06-4) are Lista B's, and all 16 items are `status: draft` — the SEM LASTRO disposition should be settled before the set is promoted.

## 7. Read the original

This sheet summarizes the water-injection doctrine as verified in the records listed in §5. Open the original: **FAA-H-8083-32B, Chapter 2** — "Water Injection Systems for Reciprocating Engines" and "Water Injection System" — and **Chapter 10** — the air-fuel mixture passage (Figure 10-46) and Engine Ratings — stocked in the Library. The summary points you to the doctrine; the handbook itself is the original.
