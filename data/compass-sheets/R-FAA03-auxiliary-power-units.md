# R-FAA03 — Auxiliary Power Units

**Sheet ID:** R-FAA03 · **Layer:** 4 (Regulation & agency-exclusive topics) · **Agency:** Federal Aviation Administration (FAA) · **Class:** D (agency-specific topic) · **Language of production:** EN (translation is a later phase)

**Anchor set:** the **8 live items** of the FAA Powerplant (AMP) bank file `data/faa-powerplant/11_apu.json` — the whole of ACS **Area XI, Auxiliary Power Units**, which in this bank carries a single task, **AMP.XI.A "APU Fuel Control & Operation"** (FAA-PWR-11-001…008), all `status: draft`; `sheetIds` absent on seven, and FAA-PWR-11-002 already carrying the `["D-FAA04"]` leg from the wave-47 values sweep. **Workbook:** FAA-H-8083-32B, *AMT Handbook — Powerplant* — **no dedicated chapter** (the listing's §4.4 declaration stands at chapter level), but the workbook carries the topic in a **dedicated section**, read in full in this wave: Chapter 2, **"FADEC for an Auxiliary Power Unit"**, with its schematic, **Figure 2-52, "APU fuel system schematic"** — the section-level anchor is this sheet's workbook source, declared on its face (the R-TC06 pattern). The APU's role framing comes from Chapter 1's turboshaft passage and the workbook's own glossary entry, both read in this wave.

**Sources actually read for this sheet:** the 8 bank items in full (stem, options, key, explanation, references); the **FAA-H-8083-32B full text** (project PDF, `editorial-content/references/`) at every passage cited in §5 — the Chapter 2 APU section transcribed in the confrontation, the Chapter 1 turboshaft passage, the glossary entry "APU", and full-text searches recorded in the confrontation (`auxiliary power unit` / `APU` across the whole book, so the boundaries in Unit 8 are enumerated, not assumed); the **Lista A faa-pp-4 dossiers** (`auditoria/achados-faa-pp-4-tecnico.md` — the record that read this exact file: the section-wide ALTO scope finding on 11-001…008 and the check-f provenance-phrase finding touching 11-001 — and `achados-faa-pp-4-editor.md` / `batch-faa-pp-4.md` for the form record: key-longest 8/8, the series-record length cue on 11-002, the 002↔005 mirror pair); the **wave-47 confrontation** (D-FAA04: FAA-PWR-11-002 verdicted CONFERE on the values axis, its 10-micron key verified against Chapter 2). The items' ACS references are programme anchors, not content attributions. **Re-verification recorded in this wave:** the Lista A ALTO on this section (one FADEC example taught as universal APU anatomy, no stem delimiting the scope) stands **closed in the live bank** — all eight stems now delimit the system on their face ("In the APU … described in FAA-H-8083-32B, Chapter 2"), which is the delimitation the técnico prescribed; the confrontation re-verifies it item by item.

---

## 1. Identification

| | |
|---|---|
| Sheet | R-FAA03 — Auxiliary Power Units |
| Family | R-FAA (Layer 4, FAA) — third of the family; follows R-FAA02 in the §9 order |
| Scope | ACS **AMP Area XI — Auxiliary Power Units**, task **AMP.XI.A "APU Fuel Control & Operation"** (the bank's only APU task); workbook FAA-H-8083-32B Ch. 2, section "FADEC for an Auxiliary Power Unit" (+ Fig. 2-52), with the role framing of Ch. 1 and the glossary |
| Bank items | 8 (all `status: draft`, the uniform state of the bank) |
| House concept | **CON-CONSTANTDROP — Hold the drop, and area is the flow** (new in this sheet, §3) |

## 2. What this sheet is — and is not

An APU is the aircraft's borrowed engine: a small turbine (the workbook's glossary also allows reciprocating) power unit installed in the aircraft to supply **electrical power, air, and hydraulic pressure when the main engines are not running** — on the ground it provides electrical power and bleed air, and in flight it is a backup generator (32B Ch. 1). The ACS examines it inside the Powerplant rating as Area XI, and this bank's whole APU stock is one task about one system: **the fuel control of the FADEC-controlled APU the workbook describes**. That is what this sheet teaches — the complete fuel path of that system, from the aircraft's tanks to the atomizer, in the order the fuel travels. What this sheet is **not**: it is not a survey of APU types (real APUs vary radically — many fuel controls are hydromechanical, with no ECU or torque motor; the filtration ratings, pump type and relief logic taught here are the data of the system described, and the APU manufacturer's manual governs each installation), and it is not the APU's fire protection (32B Ch. 9), its starting-air role (Ch. 5), or its indications (Ch. 10) — those live at their own addresses, named in Unit 8.

> **Read the original:** FAA-H-8083-32B, Chapter 2, section "FADEC for an Auxiliary Power Unit" (and Figure 2-52), stocked in the Library — and, for any real APU, that unit's manufacturer maintenance manual. This sheet exists to help you find and understand the doctrine, not to stand in for it.

## 3. The map — CON-CONSTANTDROP: Hold the drop, and area is the flow

The whole system is one pass of fuel through one control, and its metering trick is a single idea: **if the pressure drop across a metering valve is held constant, flow through it depends on the valve's area alone** — so an electronic unit can set fuel flow simply by moving the valve. Everything else in the section exists to make that trick work or to protect it. **First, the APU borrows its fuel:** it has no tank of its own — the aircraft fuel system feeds its control, through a shutoff valve tied to the fire detecting/extinguishing system. **Second, two filters guard two different enemies:** a fine filter at the inlet guards the control against the aircraft's fuel — and bypasses rather than starve the APU when it clogs; a coarser screen after the pump guards the control against the pump itself. **Third, the constant drop is manufactured:** a differential pressure valve bypasses fuel back to the pump inlet to hold the drop steady while a torque motor, driven by the ECU, positions the metering valve — FADEC in miniature. **Fourth, the relief valve signs every shutdown:** when flow stops, the differential valve cannot bypass the pump's full capacity, pressure rises, and the ultimate relief valve opens — every time, by design. **Fifth, the exit is staged:** through a solenoid shutoff valve to the atomizer, primary tip first, secondary path added by the flow divider as pressure rises. Learn the pass in that order and every item in the set is one of its five joints.

**Terms used in this sheet, defined once:**
- **APU (auxiliary power unit)** — a small turbine- or reciprocating-engine-powered generator, hydraulic pump, and air pump, installed in the aircraft to supply electrical power, air, and hydraulic pressure when the main engines are not running (workbook glossary).
- **FADEC** — full authority digital electronic control: an electronic unit computes the fuel schedule and commands the metering hardware; a true FADEC has no hydromechanical backup (workbook, FADEC passage of Ch. 2).
- **ECU (engine control unit)** — the electronic control unit that computes the APU's fuel demand and drives the fuel control's torque motor with variable current.
- **FCU (fuel control unit)** — the APU's fuel metering assembly: inlet filter, pump, screen, metering valve, differential pressure valve, ultimate relief valve and shutoff solenoid in one unit (Fig. 2-52).
- **Boost pump** — an electric pump that may supply fuel from the aircraft system to the APU fuel control under pressure.
- **Micron** — the size unit of the filtration ratings in this system: the inlet filter is rated 10-micron, the post-pump screen 70-micron; the smaller number is the finer filter.
- **Filter bypass valve** — the valve that opens on the pressure drop of a contaminated inlet filter and supplies unfiltered fuel to the APU, protecting fuel-supply continuity at the cost of filtration.
- **Positive-displacement (gear-type) pump** — a pump that moves a fixed quantity of fuel per revolution; the APU FCU's pump type.
- **Wear debris** — particles discharged from the pump element itself; the reason a screen sits immediately downstream of the pump.
- **Metering valve** — the valve whose open area sets metered fuel flow under the constant pressure drop.
- **Differential pressure valve** — the valve that maintains a constant pressure drop across the metering valve by bypassing fuel to the pump inlet.
- **Torque motor** — the electrical actuator that modulates the metering valve area, receiving variable current from the ECU.
- **Ultimate relief valve** — the last-resort pressure relief: opens to bypass excess fuel back to the pump inlet whenever system pressure exceeds a predetermined pressure.
- **Atomizer** — the discharge device that sprays metered fuel into the APU combustor; fed through a primary nozzle tip first, with a secondary path added at higher pressure.
- **Flow divider** — the device that opens at higher pressure to add the secondary flow path to the atomizer.

## 4. Units

<details>
<summary><strong>Unit 1 — The frame: the borrowed engine and its one examinable system</strong> · anchor: workbook 32B Ch. 1, turboshaft passage; glossary entry "APU"; ACS frame per D-FAA01</summary>

The workbook introduces the APU inside its turboshaft discussion: a turboshaft engine transfers horsepower to a shaft that turns a helicopter transmission **or an onboard auxiliary power unit**, and "an APU is used on turbine-powered aircraft to provide electrical power and bleed air on the ground and a backup generator in flight." The glossary widens the definition beyond turbines: "a small turbine- or reciprocating-engine-powered generator, hydraulic pump, and air pump… used to supply electrical power, air, and hydraulic pressure when the main engines are not running." In the Mechanic ACS the APU is Powerplant **Area XI**, and the bank's Area XI is a single task — **AMP.XI.A, APU Fuel Control & Operation** — over a single workbook treatment: Chapter 2's section "FADEC for an Auxiliary Power Unit." Note the delimitation every bank stem now carries — "the APU fuel control **described in FAA-H-8083-32B, Chapter 2**" — because the system taught is one described system, not every APU ever built (the Lista A record's scope finding on this section, closed by that delimitation, is re-verified in the confrontation).
</details>

<details>
<summary><strong>Unit 2 — Borrowed fuel: the aircraft system feeds the control</strong> · anchor: workbook 32B Ch. 2, "FADEC for an Auxiliary Power Unit", opening sentences · items PWR-11-001, PWR-11-004</summary>

"An APU engine **uses the aircraft fuel system** to supply fuel to the fuel control." There is no APU tank in this installation: like the propulsion engines, the APU draws on the aircraft's own fuel system. "**An electric boost pump may be used** to supply fuel under pressure to the control" — the boost pump is an aircraft-side helper, not part of the FCU's own pump (Unit 4). "The fuel **usually passes through an aircraft shutoff valve that is tied to the fire detecting/extinguishing system**" — the APU's fuel supply is inside the aircraft's fire-protection logic, so a fire signal can cut the APU's fuel at the aircraft valve, upstream of the control. "An **aircraft furnished inline fuel filter may also be used**" in the supply line — a second, aircraft-side filtration point, distinct from the FCU's own inlet filter of Unit 3.
</details>

<details>
<summary><strong>Unit 3 — The inlet: a 10-micron filter that bypasses rather than starve</strong> · anchor: workbook 32B Ch. 2, "FADEC for an Auxiliary Power Unit" · item PWR-11-002</summary>

"Fuel entering the fuel control unit **first passes through a 10-micron filter**." First — before the pump, before any metering hardware: the inlet filter is the control's front door, and 10 microns is the finest rating in the system. Its failure behaviour is the examinable point: "**If the filter becomes contaminated, the resulting pressure drop opens the filter bypass valve and unfiltered fuel then is supplied to the APU.**" The design chooses continuity over cleanliness — a clogged filter degrades filtration but never starves the unit. Do not swap this filter with Unit 4's screen: the 10-micron element is at the **inlet**, against contamination arriving from the aircraft system; the 70-micron screen is **after the pump**, against debris the pump itself generates (the bank tests the pair as a mirror — each item's distractor is the other's key value, and the stem's position in the fuel path is what decides).
</details>

<details>
<summary><strong>Unit 4 — The gear pump, its pressure plugs, and the screen that guards the control from it</strong> · anchor: workbook 32B Ch. 2, "FADEC for an Auxiliary Power Unit"; Fig. 2-52 · items PWR-11-003, PWR-11-005</summary>

"Fuel then enters a **positive displacement, gear-type pump**." Positive displacement means a fixed quantity per revolution — the pumping element whose output the metering arrangement downstream is built around. The schematic (Fig. 2-52) shows "a pump with an **inlet pressure access plug** so that a fuel pressure gauge might be installed for troubleshooting purposes," and at the discharge point "a **pump discharge pressure access plug**, another point where a fuel pressure gauge might be installed" — the control is built to be measured: inlet and discharge pressures can both be gauged without breaking the system open. "Upon discharge from the pump, the fuel passes through a **70-micron screen**. The screen is installed at this point to **filter any wear debris that might be discharged from the pump element**." The enemy here is internal — the pump's own wear — and the screen stands between the pump and everything it could harm. "From the screen, fuel **branches to the metering valve, differential pressure valve, and the ultimate relief valve**" — the three branches Units 5 and 6 take up.
</details>

<details>
<summary><strong>Unit 5 — Constant drop, area metering: the differential valve and the torque motor</strong> · anchor: workbook 32B Ch. 2, "FADEC for an Auxiliary Power Unit" · items PWR-11-006, PWR-11-007</summary>

This is the sheet's concept at work. "**The differential pressure valve maintains a constant pressure drop across the metering valve by bypassing fuel to the pump inlet so that metered flow is proportional to metering valve area.**" Pump-speed and supply variations are absorbed by the bypass; with the drop held constant, area is the single determinant of metered flow. Who moves the area? "**The metering valve area is modulated by the torque motor, which receives variable current from the engine control unit (ECU).**" That is the FADEC pattern in miniature, in the workbook's own framing of the surrounding passage: FADEC systems "are used on many types of turbine engines **from APUs to the largest propulsion engines**," and in a true FADEC there is no hydromechanical metering schedule doing this work — no flyweight governor, no pressure bellows: the ECU computes, the torque motor positions, the constant drop makes the position mean flow.
</details>

<details>
<summary><strong>Unit 6 — The ultimate relief valve: the shutdown signature</strong> · anchor: workbook 32B Ch. 2, "FADEC for an Auxiliary Power Unit" · item PWR-11-008</summary>

"**The ultimate relief valve opens to bypass excess fuel back to the pump inlet whenever system pressure exceeds a predetermined pressure.**" It is the system's last-resort ceiling, downstream of the differential valve's ordinary bypass. And it operates on a schedule the student must not mistake for a fault: "**This occurs during each shutdown since all flow is stopped by the shutoff valve and the differential pressure valve is unable to bypass full pump capacity.**" At shutdown the pump is still turning, the exit is closed, and the ordinary bypass cannot swallow the pump's whole output — so pressure climbs until the ultimate relief valve relieves it. Relief at shutdown is the design signing its name, not a malfunction to troubleshoot.
</details>

<details>
<summary><strong>Unit 7 — Out to the atomizer: solenoid shutoff, primary tip, flow divider</strong> · anchor: workbook 32B Ch. 2, "FADEC for an Auxiliary Power Unit", closing sentences; Fig. 2-52 · item PWR-11-008 (passage tail)</summary>

"Fuel flows from the metering valve **out of the fuel control unit (FCU), through the solenoid shutoff valve and on to the atomizer**." The solenoid shutoff valve is the control's own exit gate — distinct from the aircraft shutoff valve of Unit 2, which guards the supply line. Delivery at the atomizer is staged: "**Initial flow is through the primary nozzle tip only. The flow divider opens at higher pressure and adds flow through the secondary path.**" Light-off and low flow run on the primary path alone; the secondary path joins only when pressure — that is, fuel demand — has risen enough to open the divider.
</details>

<details>
<summary><strong>Unit 8 — Boundaries: what this sheet does not teach</strong> · anchor: full-text APU census of the workbook, recorded in the confrontation</summary>

The workbook mentions the APU at other addresses, and each belongs to another sheet's perimeter — named here so nothing is silently absorbed. **Fire:** Chapter 9 carries the "APU Fire Detection & Extinguishing System" and "APU Fire Warning" treatments — the fire-protection perimeter (bank AMP.XII), not this sheet; this sheet teaches only the fuel shutoff valve's tie to that system, as Chapter 2 states it. **Starting:** Chapter 5 shows the APU as one of the air sources for air turbine starters (with ground cart and cross-feed from a running engine) — the starting perimeter. **Indication:** Chapter 10's monitoring formats include APU data (APU EGT, RPM) — the engine-instruments perimeter. **Installation:** Chapter 6 notes APUs mounted in the tail cone of transport aircraft, whose exhaust tailpipe is surrounded by cooling air — an incidental installation note, not a system treatment. And the standing boundary of the whole sheet: the fuel control taught here is **the one FADEC example the workbook describes**; hydromechanical APU controls and type-specific data live in each manufacturer's manual, which governs the installation in front of the mechanic.
</details>

## 5. Source map

| Unit | Bank items | Verified grounding (as read) |
|---|---|---|
| 1 | frame (all 8) | 32B Ch. 1, turboshaft passage ("An APU is used on turbine-powered aircraft to provide electrical power and bleed air on the ground and a backup generator in flight") · glossary entry "APU" (verbatim in §3) · D-FAA01 (ACS code = item address; AMP.XI.A == each item's `faaTopicCode`, 8/8) · Lista A faa-pp-4 técnico (the section's scope finding and its prescribed stem delimitation) |
| 2 | 001, 004 | 32B Ch. 2, "FADEC for an Auxiliary Power Unit", opening ("uses the aircraft fuel system to supply fuel to the fuel control"; "An electric boost pump may be used to supply fuel under pressure to the control"; "usually passes through an aircraft shutoff valve that is tied to the fire detecting/extinguishing system"; "An aircraft furnished inline fuel filter may also be used") |
| 3 | 002 | 32B Ch. 2, APU section ("first passes through a 10-micron filter"; "the resulting pressure drop opens the filter bypass valve and unfiltered fuel then is supplied to the APU") · wave-47 (D-FAA04) verdict on 002's key, CONFERE against this passage |
| 4 | 003, 005 | 32B Ch. 2, APU section ("positive displacement, gear-type pump"; inlet and discharge "pressure access plug… a fuel pressure gauge might be installed"; "passes through a 70-micron screen… to filter any wear debris that might be discharged from the pump element"; "fuel branches to the metering valve, differential pressure valve, and the ultimate relief valve") · Fig. 2-52 (component layout) |
| 5 | 006, 007 | 32B Ch. 2, APU section ("maintains a constant pressure drop across the metering valve by bypassing fuel to the pump inlet so that metered flow is proportional to metering valve area"; "modulated by the torque motor, which receives variable current from the engine control unit (ECU)") · the passage's FADEC frame ("from APUs to the largest propulsion engines"; true FADEC = no hydromechanical backup) |
| 6 | 008 | 32B Ch. 2, APU section ("opens to bypass excess fuel back to the pump inlet whenever system pressure exceeds a predetermined pressure"; "occurs during each shutdown since all flow is stopped by the shutoff valve and the differential pressure valve is unable to bypass full pump capacity") |
| 7 | 008 (passage tail) | 32B Ch. 2, APU section, closing sentences ("through the solenoid shutoff valve and on to the atomizer"; "Initial flow is through the primary nozzle tip only. The flow divider opens at higher pressure and adds flow through the secondary path") · Fig. 2-52 (fuel shutoff solenoid; atomizer) |
| 8 | — (boundaries) | Full-text census of the workbook (searches recorded in the confrontation): Ch. 9 APU fire sections (TOC + text) · Ch. 5, Figure 5-20 (starter air sources) · Ch. 10 APU data formats · Ch. 6 tail-cone exhaust note |

## 6. Flags and three-review gate

**Flags**
- **F-RFAA03-1**: the listing (§4.4) declares "no corresponding workbook chapter — source: FAA AMP bank (APU); source declared in the sheet." Verified true at chapter level and **corrected at section level** (the R-TC06 pattern): the topic lives in a dedicated, named section of 32B Ch. 2 with its own schematic — a stronger anchor than the listing's declaration. The annotation is registered for the final traceability pass. Type literature was **not** read and no verdict rests on it.
- **F-RFAA03-2**: one content finding stops at the owner — **D-RFAA03-C1** (FAA-PWR-11-008: the `explanation.correct` text is the passage's downstream-flow sentences — source-true doctrine, taught in Unit 7 — but it does not state why the keyed relief mechanism is correct; the item's `whyOthersAreWrong` entries carry the justification). Stem, options and key are verbatim-grounded and uniquely defensible.
- **F-RFAA03-3**: form findings recorded by the Lista A Editor for this exact section (key is the strictly longest option on **8/8** items — the section is at 100%; extreme cues ≥2.5× on seven, the **series record 8.84× on 11-002**; the 002↔005 mirror pair; the técnico's check-f provenance phrase surviving in 11-001's `whyOthersAreWrong` A, "The handbook states…") belong to Lista B — recorded as OBS in the confrontation; no form finding changes a content verdict.
- **F-RFAA03-4**: `status: draft` uniform ×8 — house data default, no signal.
- **F-RFAA03-5**: `sheetIds` absent ×7; FAA-PWR-11-002 carries `["D-FAA04"]` from the wave-47 values sweep — the routine application D-RFAA03-01 appends the `[R-FAA03]` leg to all 8 (002's becomes `["D-FAA04", "R-FAA03"]`).
- **F-RFAA03-6**: declared boundaries — APU fire detection/extinguishing (32B Ch. 9) is the fire-protection perimeter (bank AMP.XII); APU bleed air for starting (Ch. 5) and APU indications (Ch. 10) sit in their own perimeters; no APU draft programme exists in the bank's drafts for this area. Type-level APU depth (manufacturer manuals) is a §9 imported-source candidate, never a grounding for this sheet.

**Three-review gate**
- **Technical-fidelity review — PASS WITH FLAGS.** Every doctrinal statement in §4 traces to the Chapter 2 APU section read in full in this wave (transcribed in the confrontation), to Chapter 1 / the glossary for the framing, or to Figure 2-52. All eight keys were re-verified against the passage sentence by sentence; the two filtration values (10 µm / 70 µm) are verbatim. Flags F-RFAA03-1/2 stand.
- **Curricular review — PASS.** The scope is the listing's §4.4 line exactly (Auxiliary Power Units; FAA AMP bank), at the depth the single ACS task states (recognition of the described system's fuel path and each component's job). The Lista A ALTO scope finding on this section stands closed in the live bank by the stem delimitation, re-verified here — the sheet teaches the system *as* a described system throughout. No other agency is sealed: AMP.XI is an FAA ACS address — **FAA badge ✓ demonstrated; no TC/ANAC/EASA badge claimed**.
- **Examiner review — PASS WITH FLAGS.** Unicity holds on all 8 items (each distractor is contradicted by a named sentence of the passage; the 002↔005 mirror resolves by the stem's fixed position in the fuel path). The one DIVERGE is explanation-level only (F-RFAA03-2). The systemic form findings (F-RFAA03-3) are Lista B's, and all 8 items are `status: draft`.

## 7. Read the original

FAA-H-8083-32B, *AMT Handbook — Powerplant*, Chapter 2, "Engine Fuel and Fuel Metering Systems" — the section "FADEC for an Auxiliary Power Unit" and Figure 2-52 — stocked in the Library; and, for any actual APU, that unit's manufacturer maintenance manual. This sheet is a study aid and an index into the manual; it does not replace reading it.
