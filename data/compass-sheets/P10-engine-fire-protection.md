# P10 — Engine Fire Protection

**Layer 1 — Powerplant (Motopropulsor) · Class A · Depth R/R/R · L2**
**Curriculum anchors (listing §4.1): TC PP 35.0 · FAA AMP · ANAC CEL.09 (princípio)**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 9, "Engine Fire Protection Systems"** — read in full for this sheet: fire zones and where fixed systems are mandatory (14 CFR parts 23/25) · how turbine failures become fires (thermodynamic and mechanical) · the components of a complete system and the twelve features of an ideal detector · spot detection (thermal switch system; thermocouple system — junctions, leads, relays; optical/IR and UV flame detectors; pneumatic thermal detection) · continuous-loop detection (Fenwal eutectic-salt element; Kidde thermistor system; sensing-element behaviour; combination fire & overheat warning; temperature trend indication; system test; fault indication; dual-loop "AND" logic and automatic self-interrogation; support tube-mounted elements; the fire detection control unit) · the seven designated powerplant fire zones · the engine fire extinguishing system (one-shot vs two-shot requirements; Halon 1301 and carbon dioxide as agents; turbine engine ground fire protection; HRD containers; discharge valves and squibs; pressure indication; the two-way check valve; red and yellow discharge indicators; the fire switch; flight-deck warning systems) · fire detection system maintenance (the ten visual checks) and troubleshooting (the five procedures) · fire extinguisher system maintenance practices (pressure–temperature chart; cartridge service life and handling) · the Boeing 777 fire detection & extinguishing system as the chapter's worked example (dual loops, fire detection card, BITE, bottles and squibs, fire switch functions and isolation list, fire operation sequence) · APU fire detection & extinguishing (attended vs unattended operation, automatic discharge). Chapter disposition per listing §6.3: 32B Ch. 9 → P10, "Exame".
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapter is in the Library (FAA-H-8083-32B, Chapter 9) — study it there before the exam.

**Badges:** R TC · R FAA · R ANAC · Depth L2 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC anchor set for this sheet (PP-350 ×11, TC PP 35.0) is **all draft** (flashcard conversions of the owner's study decks awaiting in-app validation; same structural finding as waves 19–33). **F-2** — the listing sets this sheet's curriculum depth at **R** (recognize); the chapter nevertheless contains maintenance and troubleshooting blocks written at apply level (detector servicing, extinguisher servicing, fault isolation). The units below teach the chapter in full, per the completeness law; the R label is the curriculum's, not a claim that the workbook is shallow (precedent: A13 flag F-2). **N-1** — two bank items test course knowledge that is **not in Chapter 9** (carbon dioxide ranked as *the most effective* agent for a carburetor intake fire — the chapter never treats induction/intake fires at all: `carburetor`/`intake`/`backfire` = zero occurrences; and the megohmmeter insulation-resistance test for sensing elements — the chapter's resistance checks use an ohmmeter to locate shorts and prove loop continuity, a different test) — see the confrontation report (SEM LASTRO ×2). This sheet does not teach them (fidelity law); the gaps are flagged, not filled. **N-2** — boundary with **A13**: FAA-H-8083-31B Ch. 17 teaches the same system families at airframe level, and the listing (§6.2) assigns that chapter to A13 "(+ P10 princípio motor)". This sheet teaches the powerplant chapter; where an AF-260/AV-SP item's tested fact is also stated verbatim in Chapter 9, a [P10] append leg is proposed in the confrontation report (×10). Fire classes, cargo/lavatory protection and portable extinguishers stay with A13/C11 — Chapter 9 expressly limits itself to engine fire protection. **N-3** — indication boundary: Chapter 9's "Thermocouple Systems" carries the EGT probe-materials doctrine and the thermocouple-lead rule (PP-350-005/007 are grounded here — wave 31), but temperature *indication* depth (TIT probe averaging, EGT indicating circuits) belongs to **P07** (Ch. 10): PP-350-006 stays [P07], with no [P10] leg.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | Fire zones and where fixed fire protection is mandatory (Ch. 9, "Introduction") | R | ✅ Covered |
| 2 | How turbine failures become fires: thermodynamic and mechanical (Ch. 9, "Introduction") | R | ✅ Covered |
| 3 | A complete system = detection + extinguishing; the twelve features of an ideal detector (Ch. 9, "Components") | R | ✅ Covered |
| 4 | Spot detectors vs continuous-loop systems (Ch. 9, "Engine Fire Detection Systems") | R | ✅ Covered |
| 5 | The thermal switch system (Ch. 9, "Thermal Switch System") | R | ✅ Covered |
| 6 | The thermocouple fire warning system: rate of rise, junctions and relays (Ch. 9, "Thermocouple Systems") | R | ✅ Covered |
| 7 | Thermocouple leads: metal pairs by application — and why they may not be altered (Ch. 9, "Thermocouple Systems") | R | ✅ Covered |
| 8 | Optical fire detection: IR (4.3 micrometers) and UV flame detectors (Ch. 9, "Optical Fire Detection Systems") | R | ✅ Covered |
| 9 | Pneumatic thermal fire detection: the helium tube and the integrity switch (Ch. 9, "Pneumatic Thermal Fire Detection") | R | ✅ Covered |
| 10 | Continuous-loop systems are overheat systems — no rate-of-rise sensitivity (Ch. 9, "Continuous-Loop Detector Systems") | R | ✅ Covered |
| 11 | The Fenwal system: eutectic salt in an inconel tube (Ch. 9, "Fenwal Continuous-Loop System") | R | ✅ Covered |
| 12 | The Kidde system: thermistor core and the two resistance set points (Ch. 9, "Kidde Continuous-Loop System") | R | ✅ Covered |
| 13 | How the sensing element answers: parallel unit thermistors and the "average" (Ch. 9, "Sensing Element") | R | ✅ Covered |
| 14 | Combination fire & overheat warning; temperature trend indication (Ch. 9, idem) | R | ✅ Covered |
| 15 | Testing the loop from the flight deck (Ch. 9, "System Test") | R | ✅ Covered |
| 16 | Fault indication and the short discriminator (Ch. 9, "Fault Indication") | R | ✅ Covered |
| 17 | Dual-loop systems: "AND" logic and automatic self-interrogation (Ch. 9, "Dual-Loop Systems" / "Automatic Self-Interrogation") | R | ✅ Covered |
| 18 | Support tube-mounted sensing elements (Ch. 9, idem) | R | ✅ Covered |
| 19 | The fire detection control unit (fire detection card) (Ch. 9, idem) | R | ✅ Covered |
| 20 | The seven designated powerplant fire zones (Ch. 9, "Fire Zones") | R | ✅ Covered |
| 21 | How many discharges the rules require: one-shot vs two-shot (Ch. 9, "Engine Fire Extinguishing System") | R | ✅ Covered |
| 22 | Halon 1301: the standard engine extinguishing agent (Ch. 9, "Fire Extinguishing Agents") | R | ✅ Covered |
| 23 | Carbon dioxide as an extinguishing agent (Ch. 9, idem) | R | ✅ Covered |
| 24 | Turbine engine ground fire protection: tailpipe fires (Ch. 9, idem) | R | ✅ Covered |
| 25 | Extinguisher containers (HRD bottles) and the safety relief diaphragm (Ch. 9, "Containers") | R | ✅ Covered |
| 26 | Discharge valves: the squib and the frangible disc (Ch. 9, "Discharge Valves") | R | ✅ Covered |
| 27 | Knowing the bottle is charged: pressure indication (Ch. 9, "Pressure Indication") | R | ✅ Covered |
| 28 | The two-way check valve in a two-shot system (Ch. 9, idem) | R | ✅ Covered |
| 29 | Discharge indicators: the red disc and the yellow disc (Ch. 9, "Discharge Indicators") | R | ✅ Covered |
| 30 | The fire switch: stop, isolate, extinguish (Ch. 9, "Fire Switch") | R | ✅ Covered |
| 31 | Flight-deck warning systems (Ch. 9, "Warning Systems") | R | ✅ Covered |
| 32 | Inspecting the detection system: the ten visual checks (Ch. 9, "Fire Detection System Maintenance") | R | ✅ Covered |
| 33 | Troubleshooting the detection system: the five procedures (Ch. 9, "Fire Detection System Troubleshooting") | R | ✅ Covered |
| 34 | Servicing the extinguisher system: pressure–temperature chart and cartridge life (Ch. 9, "Fire Extinguisher System Maintenance Practices") | R | ✅ Covered |
| 35 | Worked example — B777 detection: dual loops, fire detection card, BITE (Ch. 9, "Boeing 777 Aircraft Fire Detection & Extinguishing System") | R | ✅ Covered |
| 36 | Worked example — B777 extinguishing: bottles, squibs and what the fire switch isolates (Ch. 9, idem) | R | ✅ Covered |
| 37 | Worked example — B777 fire operation, step by step (Ch. 9, "Engine Fire Operation") | R | ✅ Covered |
| 38 | APU fire protection: attended and unattended operation (Ch. 9, "APU Fire Detection & Extinguishing System") | R | ✅ Covered |

---

## 2. The concepts

<details>
<summary><strong>2.1 — Fire zones and where fixed fire protection is mandatory</strong> (Ch. 9, "Introduction")</summary>

- A **fire zone** is an area of the aircraft designated by the manufacturer to require fire detection and/or fire extinguishing equipment and a high degree of inherent fire resistance.
- A **fixed** system is permanently installed — the opposite of portable equipment such as a hand-held extinguisher.
- Under 14 CFR parts 23 and 25, engine fire protection is **mandatory** on: multiengine turbine-powered aircraft; multiengine reciprocating aircraft with turbochargers; aircraft whose engine(s) are not readily visible from the flight deck; all commuter and transport category aircraft; and the APU compartment of any aircraft that has an APU.
- Many single- and twin-engine reciprocating general aviation aircraft are **not** required to have it.

</details>

<details>
<summary><strong>2.2 — How turbine failures become fires: thermodynamic and mechanical</strong> (Ch. 9, "Introduction")</summary>

- Turbine engines run with a large share of their air used to **cool** combustion temperatures down to what turbine materials can tolerate. Upset that cooling proportion and blades can melt, with sudden loss of thrust.
- **Thermodynamic** failures upset the cooling cycle — most are caused by ice (rapid buildup on inlet screens or inlet guide vanes), excess air bleed or leakage, or faulty controls that permit compressor stall or excess fuel.
- **Mechanical** failures — fractured or thrown blades — can puncture the tail cone or the turbine case, creating overheat conditions and letting flammable fluids escape: a direct fire hazard.
- Two more chapter examples: a high fuel flow through an improperly adjusted fuel nozzle can burn through the tail cone; burning fluid sometimes runs out through the exhaust pipe and causes engine fires.

</details>

<details>
<summary><strong>2.3 — A complete system = detection + extinguishing; the ideal detector</strong> (Ch. 9, "Components")</summary>

- A complete fire protection system includes **both** a fire detection system **and** a fire extinguishing system.
- Fires are detected using one or more of: **overheat detectors, rate-of-temperature-rise detectors, and flame detectors**. Smoke detectors belong to areas that burn slowly or smolder (baggage compartments, lavatories) and are **not** used to detect engine fires; carbon monoxide detectors are another non-engine type.
- Current-production systems do **not** rely on crew observation as the primary detection method.
- The chapter lists **twelve** features of an ideal detector system, among them: no false warnings under any flight or ground condition; rapid indication with accurate location; indication that the fire is out — and that it has reignited; a means of electrically testing the system from the flight deck; detectors light in weight and resistant to oil, water, vibration and extreme temperatures; a flight-deck light showing the fire's location **plus** an audible alarm; and a **separate detector system for each engine**.

</details>

<details>
<summary><strong>2.4 — Spot detectors vs continuous-loop systems</strong> (Ch. 9, "Engine Fire Detection Systems")</summary>

- **Spot detector** systems use individual sensors, each monitoring one point of a fire zone. The chapter's spot families: thermal switch, thermocouple, optical, and pneumatic-based thermal systems.
- **Continuous-loop** systems use loop-type sensors routed through the zone and give more complete coverage; they are typically installed on transport type aircraft.
- Large commercial aircraft almost exclusively use continuous thermal sensing elements for powerplant protection — superior coverage and the ruggedness to survive the turbofan engine environment.

</details>

<details>
<summary><strong>2.5 — The thermal switch system</strong> (Ch. 9, "Thermal Switch System")</summary>

- A **thermal switch** is a heat-sensitive unit that **completes an electrical circuit at a certain temperature**: if the temperature rises above a set value in any section, the switch closes and the indicator light circuit is completed — a fire or overheat indication.
- The switches are connected **in parallel with each other** and **in series with the indicator lights**; any one switch can complete the circuit.
- There is no set number of switches — the manufacturer decides; one light may serve all detectors, or each light may have its own switch.
- Circuit refinements the chapter shows: push-to-test warning lights, a test relay that checks all the wiring and the bulb, and a dimming relay that puts a resistor in series with the light.

</details>

<details>
<summary><strong>2.6 — The thermocouple fire warning system: rate of rise, junctions and relays</strong> (Ch. 9, "Thermocouple Systems")</summary>

- This system works on a completely different principle from the thermal switch: a thermocouple depends on the **rate of temperature rise** — it does **not** warn when an engine slowly overheats or a short circuit develops.
- Each thermocouple has a **hot junction** (the joined metals, exposed to the heat) and a **reference junction** (enclosed in a dead air space between two insulation blocks), protected by a metal cage that does not hinder air movement to the hot junction.
- The system has three circuits — detector, alarm and test — and a relay box holding a **sensitive relay**, a **slave relay** and the thermal test unit; one box may contain from one to eight identical circuits.
- In normal operation both junctions heat at the same gradual rate, so **no voltage** results. In a fire the hot junction heats faster; the voltage difference drives a current, and any time the current is **greater than 4 milliamperes (0.004 ampere)** the sensitive relay closes, which powers the slave relay, which completes the warning-light circuit.
- The number of thermocouples in a circuit depends on the size of the fire zone and the total circuit resistance, which usually does **not exceed 5 ohms**.
- A resistor across the slave relay coil absorbs its self-induced voltage when the field collapses, protecting the fragile sensitive-relay contacts from arcing, burning or welding.

</details>

<details>
<summary><strong>2.7 — Thermocouple leads: metal pairs by application — and why they may not be altered</strong> (Ch. 9, "Thermocouple Systems")</summary>

- Lead metals are chosen for the maximum temperature they will see: **iron and constantan**, or **copper and constantan**, are common for cylinder head temperature (CHT) measurement; **chromel and alumel** are used for turbine EGT thermocouples.
- **Thermocouple leads are designed for a specific installation and may not be altered** — if they are altered, they are no longer calibrated to the specific probe and instrument combination.

</details>

<details>
<summary><strong>2.8 — Optical fire detection: IR and UV flame detectors</strong> (Ch. 9, "Optical Fire Detection Systems")</summary>

- Optical sensors — **flame detectors** — alarm when they detect the specific radiation emissions of hydrocarbon flames. The two types are **infrared (IR)** and **ultraviolet (UV)**, by the emission wavelengths they are built to detect.
- IR detectors are used primarily on light turboprop aircraft and helicopter engines — dependable and economical in those relatively benign environments.
- How the IR detector works: radiation crosses to the detector window, passes a filter that admits only a tight waveband centered around **4.3 micrometers**, and minutely heats the sensing device, generating small thermoelectric voltages.
- The processing electronics is tailored to the **time signature** of hydrocarbon flames and ignores false-alarm sources such as incandescent lights and sunlight; alarm sensitivity is controlled by a digital circuit.

</details>

<details>
<summary><strong>2.9 — Pneumatic thermal fire detection: the helium tube and the integrity switch</strong> (Ch. 9, "Pneumatic Thermal Fire Detection")</summary>

- Pneumatic detectors work on the **gas laws**: the sensing element is a closed **helium-filled tube** connected at one end to a responder assembly.
- As the element is heated, gas pressure inside the tube increases until the alarm threshold is reached; an internal switch then closes and reports the alarm to the flight deck.
- A second switch guards the system itself: the **integrity pressure switch** opens and triggers a **fault** alarm if the detector loses pressure, as in a leak — a pressure loss is a fault, not a fire warning.

</details>

<details>
<summary><strong>2.10 — Continuous-loop systems are overheat systems — no rate-of-rise sensitivity</strong> (Ch. 9, "Continuous-Loop Detector Systems")</summary>

- A continuous-loop detector permits **more complete coverage** of a fire hazard area than any spot-type detector.
- Continuous-loop systems are versions of the thermal switch system: they are **overheat systems** — heat-sensitive units that complete electrical circuits at a certain temperature.
- There is **no rate-of-heat-rise sensitivity** in a continuous-loop system — that behaviour belongs to the thermocouple system (unit 2.6). The two widely used continuous-loop types are the **Kidde** and the **Fenwal** systems.

</details>

<details>
<summary><strong>2.11 — The Fenwal system: eutectic salt in an inconel tube</strong> (Ch. 9, "Fenwal Continuous-Loop System")</summary>

- The Fenwal element is a slender **inconel tube** packed with a thermally sensitive **eutectic salt**, with a nickel wire center conductor; lengths of element are connected in series to a control unit and may differ in length and temperature setting.
- The control unit impresses a small voltage on the elements. When an overheat occurs at **any point** along the element, the resistance of the eutectic salt **drops sharply**, current flows between the outer sheath and the center conductor, and the control unit actuates the output relay.
- When the fire is out or the temperature falls, the Fenwal system **automatically returns to standby**, ready to detect a subsequent fire.
- Wired as a loop, the system still signals fire or overheat after a **single** open circuit; with multiple opens, only the section between the breaks becomes inoperative.

</details>

<details>
<summary><strong>2.12 — The Kidde system: thermistor core and the two resistance set points</strong> (Ch. 9, "Kidde Continuous-Loop System")</summary>

- In the Kidde system, two wires are embedded in an inconel tube filled with a **thermistor core** material; one conductor is grounded to the tube, the other runs to the fire detection control unit.
- As the temperature of the core increases, the **electrical resistance to ground decreases**, and the control unit monitors that resistance.
- Two thresholds, two answers: at the **overheat set point** the flight deck gets an overheat indication (a time delay of typically **10 seconds** is built in); if resistance falls further, to the **fire set point**, a fire warning occurs. When the condition clears, resistance rises back to the reset point and the indications go away.
- The **rate** of resistance change tells a short from a fire: resistance falls faster with an electrical short than with a fire. The Kidde system can also supply nacelle temperature data to the aircraft condition monitoring function (AIMS).

</details>

<details>
<summary><strong>2.13 — How the sensing element answers: parallel unit thermistors and the "average"</strong> (Ch. 9, "Sensing Element")</summary>

- The sensing element is, in effect, an **infinite number of unit thermistors electrically in parallel** along its length; its resistance is a function of the **length heated** as well as the temperature.
- Heating less than the full length requires that portion to reach a **higher** temperature to achieve the same total resistance change — so the system responds not to a fixed alarm temperature but to a non-arithmetic **"average"** of the parallel resistances.
- Practical consequence: the element may be routed close to harmless hot spots that normally run **above** the overall alarm temperature without causing a false alarm, so the alarm point can be set close to the maximum general ambient temperature — more sensitivity to a general overheat, without false alarms from localized hot spots.

</details>

<details>
<summary><strong>2.14 — Combination fire & overheat warning; temperature trend indication</strong> (Ch. 9, idem)</summary>

- Because the thermistor signal is analog, one sensing loop can give a **two-level response**: first an **overheat warning** below the fire level — a general compartment temperature rise, which could be hot bleed air or combustion gas leaking into the compartment, and an early warning of fire — then the **fire warning** at the higher level, above anything leaking hot gas can reach.
- The same analog signal converts to meter or display indications of engine bay temperature: a **temperature trend** picture of how far the bay has risen from normal.
- Comparing the readings of the two loop systems also **checks the detection system itself**, because the two loops should normally read alike.

</details>

<details>
<summary><strong>2.15 — Testing the loop from the flight deck</strong> (Ch. 9, "System Test")</summary>

- A test switch in the flight deck switches one end of the sensing element loop from its control circuit to a **test circuit** built into the control unit, which **simulates the sensing element resistance change due to fire**.
- If the loop is unbroken, the control circuit "sees" the simulated fire resistance and signals the alarm.
- A successful test therefore proves three things: continuity of the sensing element loop, integrity of the alarm indicator circuit, and proper functioning of the control circuits.
- The element's thermistor properties do not change with heating — no chemical or physical change takes place — so the element works properly for its whole life as long as it stays electrically connected.

</details>

<details>
<summary><strong>2.16 — Fault indication and the short discriminator</strong> (Ch. 9, "Fault Indication")</summary>

- The control unit can send a **fault signal** whenever the **short discriminator** circuit detects a short in the sensing element loop.
- This matters because a short **disables** the fire detection system — which is why fault indication is a 14 CFR **requirement** for transport category aircraft, and an option on other types.

</details>

<details>
<summary><strong>2.17 — Dual-loop systems: "AND" logic and automatic self-interrogation</strong> (Ch. 9, "Dual-Loop Systems" / "Automatic Self-Interrogation")</summary>

- A dual-loop system is two complete detection systems whose outputs are combined so that **both must signal** to produce a fire warning — **"AND" logic** — which greatly increases reliability against false fire warnings from any cause.
- If one loop is found inoperative at the preflight integrity test, a flight-deck selector disconnects it and the other loop alone can activate the warning: the aircraft can be **safely dispatched** and maintenance deferred, because a single operative loop meets all detector requirements.
- If a loop fails **in flight** and a fire then occurs, the signalling loop raises a flight-deck **fault** signal, alerting the crew to select single-loop operation to confirm the possible fire.
- **Automatic self-interrogation** does that switching and deciding itself: when one loop signals "fire", it tests the other loop — if the other loop is operative, the fire signal is **suppressed** (a real fire would have signalled there too); if it is inoperative, a fire signal is output. The whole interrogation takes **milliseconds**, so a real fire is not delayed.

</details>

<details>
<summary><strong>2.18 — Support tube-mounted sensing elements</strong> (Ch. 9, idem)</summary>

- Mounting the element on a **prebent stainless steel support tube** — attached by closely spaced clamps and bushings — supports it against vibration damage and protects it from pinching and excessive bending.
- Because the tube is prebent to the designed configuration, the assembly installs **precisely** in its designed location, with the clearance that keeps the element from chafing against engine or aircraft structure.
- Maintainability is the point: few attachment points, quick removal and reinstallation for engine maintenance, a damaged element easily replaced in the assembly, and shop repair done off the aircraft. Assemblies come with single or dual sensing elements.

</details>

<details>
<summary><strong>2.19 — The fire detection control unit (fire detection card)</strong> (Ch. 9, idem)</summary>

- The simplest control unit holds the resistance-monitoring and alarm-output circuits in a **hermetically sealed aluminum case** with a mounting bracket and a circular electrical connector.
- More sophisticated systems use control modules with **removable cards** carrying the circuitry for individual hazard areas or unique functions.
- In the most advanced applications, the detection circuitry controls **all** aircraft fire protection functions — detection and extinguishing for engines, APUs, cargo bays and bleed air systems.

</details>

<details>
<summary><strong>2.20 — The seven designated powerplant fire zones</strong> (Ch. 9, "Fire Zones")</summary>

- The powerplant installation has these designated fire zones: **(1)** the engine power section; **(2)** the engine accessory section; **(3)** — except for reciprocating engines — any complete powerplant compartment with no isolation between the power and accessory sections; **(4)** any APU compartment; **(5)** any fuel-burning heater and other combustion equipment installation; **(6)** the compressor and accessory sections of turbine engines; **(7)** combustor, turbine and tailpipe sections of turbine installations that contain lines or components carrying flammable fluids or gases.
- Other areas of multiengine aircraft (baggage compartments, lavatories, combustion heaters) also have protection systems, but this chapter expressly limits itself to **engine** fire protection.

</details>

<details>
<summary><strong>2.21 — How many discharges the rules require: one-shot vs two-shot</strong> (Ch. 9, "Engine Fire Extinguishing System")</summary>

- Commuter aircraft certificated under 14 CFR **part 23** must have, at minimum, a **one-shot** fire extinguishing system.
- All transport category aircraft under 14 CFR **part 25** must have **two discharges**, each producing adequate agent concentration.
- An individual one-shot system may serve APUs, fuel-burning heaters and other combustion equipment; every other designated fire zone needs the two-shot provision.

</details>

<details>
<summary><strong>2.22 — Halon 1301: the standard engine extinguishing agent</strong> (Ch. 9, "Fire Extinguishing Agents")</summary>

- Fixed extinguisher systems work by **diluting the atmosphere with an inert agent that does not support combustion**, distributed through perforated tubing or discharge nozzles; **high rate of discharge (HRD)** systems use open-end tubes to deliver the agent quantity in **1 to 2 seconds**.
- The **most common extinguishing agent still used today is Halon 1301** — effective, and of relatively low toxicity. It is **noncorrosive**, does not affect the material it contacts, and requires **no clean-up** when discharged.
- Because Halon 1301 depletes the ozone layer, only **recycled** Halon 1301 is currently available, and it remains in use until a suitable replacement is developed; some military aircraft use HCL-125, which the FAA is testing for commercial use.

</details>

<details>
<summary><strong>2.23 — Carbon dioxide as an extinguishing agent</strong> (Ch. 9, idem)</summary>

- **Carbon dioxide (CO2)** is an effective extinguishing agent, most often used in the extinguishers available **on the ramp** to fight fires on the **exterior** of the aircraft, such as engine or APU fires; it has been used for many years against flammable fluid fires and fires involving electrical equipment.
- CO2 is noncombustible, does not react with most substances, and provides **its own pressure** for discharge — except in extremely cold climates, where a nitrogen booster charge winterizes the system.
- Stored liquefied under compression, CO2 leaves the container as mostly gas; the heat absorbed in vaporizing **cools the remaining liquid to –110 °F**, and it becomes a finely divided white solid — **dry ice snow**.

</details>

<details>
<summary><strong>2.24 — Turbine engine ground fire protection: tailpipe fires</strong> (Ch. 9, "Turbine Engine Ground Fire Protection")</summary>

- Many aircraft provide rapid access to the compressor, tailpipe or burner compartments through spring-loaded or pop-out access doors in the compartment skin.
- An internal tailpipe fire during engine shutdown or a false start can be **blown out by motoring the engine with the starter**; a running engine can be accelerated to rated speed for the same result.
- If the fire persists, extinguishing agent can be directed into the tailpipe — with a caution: **excessive use of CO2 or other cooling agents can shrink the turbine housing onto the turbine and cause the engine to disintegrate**.

</details>

<details>
<summary><strong>2.25 — Extinguisher containers (HRD bottles) and the safety relief diaphragm</strong> (Ch. 9, "Containers")</summary>

- Fire extinguisher containers store a **liquid halogenated agent** plus a pressurizing gas (typically **nitrogen**); they are normally stainless steel (titanium is an alternate), built to Department of Transportation specifications, in a wide range of capacities.
- Most aircraft containers are **spherical** — the shape that gives the lightest weight; cylindrical shapes exist where space is limited.
- Every container has a **temperature/pressure sensitive safety relief diaphragm** that keeps container pressure from exceeding the container test pressure if the bottle is exposed to excessive temperature.

</details>

<details>
<summary><strong>2.26 — Discharge valves: the squib and the frangible disc</strong> (Ch. 9, "Discharge Valves")</summary>

- A **cartridge (squib)** and **frangible disc** type valve is installed in the outlet of the discharge valve assembly; solenoid-operated and manually operated seat-type valves also exist.
- Two release techniques: the **standard release** drives a slug with explosive energy to rupture a segmented closure disc; for high-temperature or hermetically sealed units, a **direct explosive impact** cartridge applies fragmentation impact to rupture a prestressed corrosion-resistant steel diaphragm.
- Most containers use conventional metallic gasket seals, which make refurbishment after a discharge practical.

</details>

<details>
<summary><strong>2.27 — Knowing the bottle is charged: pressure indication</strong> (Ch. 9, "Pressure Indication")</summary>

- The simplest diagnostic is a **visual gauge** — typically a vibration-resistant helical Bourdon-type indicator on the container.
- A **combination gauge switch** shows the actual pressure **and** sends an electrical signal if pressure is lost — which removes the need for discharge indicators.
- Hermetically sealed containers use a ground-checkable diaphragm-type low-pressure switch; the Kidde system offers a **temperature-compensated** pressure switch that tracks pressure variation with temperature against a sealed reference chamber.

</details>

<details>
<summary><strong>2.28 — The two-way check valve in a two-shot system</strong> (Ch. 9, idem)</summary>

- A **two-way check valve** (lightweight aluminum or steel) is required in a two-shot system for one reason: to **prevent the agent of a reserve container from backing up into the previously emptied main container**.

</details>

<details>
<summary><strong>2.29 — Discharge indicators: the red disc and the yellow disc</strong> (Ch. 9, "Discharge Indicators")</summary>

- Discharge indicators give immediate **visual evidence** of a container discharge; there are two kinds, thermal and discharge, both made for aircraft skin mounting.
- The **thermal discharge indicator** is connected to the container relief fitting and ejects a **red disc** when the container contents have **dumped overboard due to excessive heat** — the agent leaves through the opening the disc leaves behind. Red disc gone = the bottle emptied itself thermally and must be replaced before the next flight.
- The **yellow disc** is ejected when the **flight crew activates** the system. Yellow disc gone = the crew discharged the bottle, and it must be replaced before the next flight.

</details>

<details>
<summary><strong>2.30 — The fire switch: stop, isolate, extinguish</strong> (Ch. 9, "Fire Switch")</summary>

- Fire switches sit on the center overhead panel or center console. Activating one does three things at once: the **engine stops** (the fuel control shuts off), the engine is **isolated** from the aircraft systems, and the **fire extinguishing system is activated**.
- Switch styles vary: pull-and-turn, or guarded push-type.
- To prevent accidental activation, a **lock** releases the fire switch only when a fire has been detected; the crew can release the lock **manually** if the detection system malfunctions.

</details>

<details>
<summary><strong>2.31 — Flight-deck warning systems</strong> (Ch. 9, "Warning Systems")</summary>

- Visible **and** audible warnings are installed: a **horn** sounds and one or several **warning lights** illuminate to tell the crew an engine fire has been detected.
- These indications **stop when the fire is extinguished**.

</details>

<details>
<summary><strong>2.32 — Inspecting the detection system: the ten visual checks</strong> (Ch. 9, "Fire Detection System Maintenance")</summary>

- Sensing elements live in high-activity areas around engines and are small — so they are easily damaged during maintenance. The chapter's inspection programme is a list of **ten** visual checks (examples, never a substitute for the manufacturer's instructions), covering:
- **(1)** cracked or broken sections from crushing or squeezing between inspection plates, cowl panels or engine components; **(2)** abrasion from rubbing on cowling, accessories or structure; **(3)** pieces of safety wire or metal particles that could short spot-detector terminals; **(4)** rubber grommets in mounting clamps, softened by oil or hardened by heat; **(5)** dents and kinks — within manufacturer limits, and **never straighten** an acceptable dent or kink, because the stresses set up could cause tubing failure;
- **(6)** end nuts tight and safety-wired, retorqued to the manufacturer's value, with copper crush gaskets **replaced any time a connection is separated**; **(7)** shielded flexible leads inspected for fraying of the outer braid; **(8)** routing and clamping — clamp spacing on straight runs is usually about **8–10 inches**, the first clamp about **4–6 inches** from the end connector, a straight run of **one inch** from connectors before any bend, and an optimum bend radius of **three inches**; **(9)** interference between a cowl brace and the element, which can rub through and short it; **(10)** grommets centered on their clamps, snug, with the split end facing the outside of the nearest bend.

</details>

<details>
<summary><strong>2.33 — Troubleshooting the detection system: the five procedures</strong> (Ch. 9, "Fire Detection System Troubleshooting")</summary>

- **(1) Intermittent alarms** are most often an intermittent short in the detector wiring — a loose wire touching a terminal, a frayed wire brushing structure, an element rubbing structure until the insulation wears through. Moving the wires to re-create the short often locates it.
- **(2) False alarms** (warning with no fire): disconnect the engine sensing loop from the control unit — if the alarm stops, the fault is in that loop; examine it for sections bent into contact with hot engine parts, then isolate connecting elements one by one around the loop to find the shorted section.
- **(3) Kinks and sharp bends** can short the internal wire to the outer tubing intermittently: check the element with an **ohm meter** while tapping the element in the suspected areas to produce the short.
- **(4) Moisture** seldom causes a false alarm; when it does, the warning **persists** until the contamination is removed or boils away and loop resistance returns to normal.
- **(5) No alarm on test** points to a defective test switch or control unit, no electrical power, an inoperative indicator light, or an open in the element or wiring. Loop continuity can be proven by opening the loop and **measuring its resistance**; in a single-wire continuous-loop system, the center conductor should be grounded.

</details>

<details>
<summary><strong>2.34 — Servicing the extinguisher system: pressure–temperature chart and cartridge life</strong> (Ch. 9, "Fire Extinguisher System Maintenance Practices")</summary>

- Routine maintenance covers: inspecting and servicing the bottles, removing and reinstalling cartridges and discharge valves, testing discharge tubing for leakage, and electrical wiring continuity tests.
- A container's pressure must sit **between the prescribed minimum and maximum** — and its change with ambient temperature must also fall within limits. The chapter's **pressure–temperature chart** gives the maximum and minimum gauge readings for the temperature; a bottle outside the graph limits is **replaced**.
- Cartridge service life is calculated from the **manufacturer's date stamp** on the face of the cartridge and is usually expressed in years; cartridges are available with a service life of **5 years or more**.
- Cartridge handling has a trap of its own: a cartridge removed from a discharge valve **must not be used in another discharge valve assembly** — the contact-point protrusion varies between units, and a plug indented by a long contact point may lose continuity in a valve with a shorter one.
- The chapter closes the maintenance discussion with its standing rule: this material is general — when actually performing maintenance, always refer to the applicable maintenance manuals for the particular aircraft.

</details>

<details>
<summary><strong>2.35 — Worked example — B777 detection: dual loops, fire detection card, BITE</strong> (Ch. 9, "Boeing 777 Aircraft Fire Detection & Extinguishing System")</summary>

- Included **for familiarization only**. Each engine has **two fire detection loops** (loop 1 and loop 2), monitored by a **fire detection card** in the system card file — one card per engine — which watches for fires, overheat conditions and faults.
- **Overheat:** the card signals the AIMS and the warning electronics unit — master caution lights, the caution aural, and an engine overheat caution message. **Fire:** master warning lights, the fire warning aural, an engine fire warning message, the engine fire warning light, and the fuel control switch fire warning light.
- The card also measures the **average temperature** of the loops and sends it through the ARINC 629 buses to the aircraft condition monitoring function — nacelle temperature recording, the trend idea of unit 2.14 in service.
- **Continuous fault monitoring:** in normal dual-loop operation both loops must see the condition before the flight deck is alerted. If one loop fails, a status message shows and the system changes to **single-loop operation**, where one defective loop plus a fire/overheat on the other gives the indication. If **both** loops fail, advisory and status messages show and the system does not operate.
- **Built-in test equipment (BITE)** tests the system when it first gets power, after a power interrupt, and **every 5 minutes** of operation.

</details>

<details>
<summary><strong>2.36 — Worked example — B777 extinguishing: bottles, squibs and what the fire switch isolates</strong> (Ch. 9, idem)</summary>

- The B777 has **two fire extinguishing bottles** of Halon pressurized with nitrogen, behind the right sidewall lining of the forward cargo compartment, aft of the cargo door. Halon from **each bottle can be discharged to either engine** (right or left).
- Each bottle is identical and carries: a safety relief and fill port (opens if pressure gets too high, so the bottle does not explode), a removal handle, a **pressure switch** (normally open; it closes an indicating circuit when pressure falls because of a leak or a discharge — EICAS messages, status messages and lights then show the low pressure), **two discharge assemblies**, an identification plate, and four mounting lugs.
- Each discharge assembly has an explosive **squib**: when the fire extinguishing circuit fires it, the squib drives a slug through the breakable disc and the bottle's nitrogen pressure pushes the Halon out of the discharge port. A bottle has **two squibs — one for each engine**.
- The engine fire switch has **four functions**: indicate an engine fire; stop the engine; isolate the engine from the aircraft systems; and control the extinguishing system. A **solenoid locks** the switch against accidental pulling; a fire warning energizes the solenoid and releases it. If the solenoid does not energize, the **fire override switch** releases the switch manually.
- Pulling the switch isolates the engine: it closes the fuel spar valve, de-energizes the FMU cutoff solenoid, closes and depressurizes the engine hydraulic pump shutoff side, closes the pressure regulator and shutoff valve, removes power from the thrust reverser isolation valve, and trips the generator field and the backup generator field.

</details>

<details>
<summary><strong>2.37 — Worked example — B777 fire operation, step by step</strong> (Ch. 9, "Engine Fire Operation")</summary>

- The detection system gives the fire warning; the engine fire warning lights identify **which** fire switch to use. The switch solenoid energizes and releases the switch (if not, push the fire override switch).
- Pulling the switch **stops the engine** and **isolates** it from the aircraft systems.
- If the fire warnings do not go away, rotate the switch to **DISCH 1 or DISCH 2** and **hold it against the stop for one second**: this fires the squib and releases the agent into the nacelle. Confirm the **engine bottle discharge light** comes on.
- If the first bottle does not extinguish the fire, place the switch to the **other** DISCH position — the second bottle's squib fires.

</details>

<details>
<summary><strong>2.38 — APU fire protection: attended and unattended operation</strong> (Ch. 9, "APU Fire Detection & Extinguishing System")</summary>

- The APU system is similar in design to the engine systems, with one structural difference: the APU often runs with **nobody in the flight deck**, so it has an **unattended mode** (on the ground, engines not running) in which the extinguisher **discharges automatically** if there is an APU fire.
- In the **attended mode** — at least one engine running — the crew discharges the bottle **manually**.
- An APU fire warning also **automatically stops the APU**; the warning light identifies the correct fire switch, whose solenoid releases it for pulling; pulling the switch stops the APU (if running) and isolates it.
- Fire switches for the APU are found on the cargo fire/engine control panel **and** on the service and APU shutdown panel outside the aircraft, on the nose landing gear. If the warnings persist with the switch out, the DISCH position — held against the stop for **one second** — fires the bottle squib into the APU compartment; verify the APU bottle discharge light.

</details>

---

## 3. Formulas & worked numbers — every value from Chapter 9

| Quantity / rule | Value | Conditions / source |
|---|---|---|
| Thermocouple fire circuit trip point | Current **> 4 milliamperes (0.004 A)** closes the sensitive relay | Ch. 9, "Thermocouple Systems" |
| Thermocouple detector circuit resistance | Total usually **≤ 5 ohms** | Ch. 9, idem |
| Relay box capacity | **1 to 8** identical circuits per box | Ch. 9, idem |
| IR optical filter waveband | Tight band centered ≈ **4.3 micrometers** | Ch. 9, "Infrared Optical Fire Protection" |
| Kidde overheat time delay | Typically **10 seconds** built into the overheat indication | Ch. 9, "Kidde Continuous-Loop System" |
| HRD delivery time | Agent quantity delivered in **1–2 seconds** | Ch. 9, "Fire Extinguishing Agents" |
| CO2 discharge cooling | Remaining liquid cooled to **–110 °F** → dry ice snow | Ch. 9, idem |
| Extinguishing provision | Part 23 commuter: **one-shot** minimum · Part 25 transport: **two discharges**, each of adequate concentration | Ch. 9, "Engine Fire Extinguishing System" |
| Sensing-element clamp spacing | ≈ **8–10 in** on straight runs; first clamp ≈ **4–6 in** from the end connector | Ch. 9, "Fire Detection System Maintenance" |
| Bend practice at connectors | **1 in** straight run before a bend; optimum bend radius **3 in** | Ch. 9, idem |
| Cartridge service life | **5 years or more**, counted from the manufacturer's date stamp | Ch. 9, "Fire Extinguisher System Maintenance Practices" |
| B777 BITE test cycle | At power-up, after a power interrupt, and **every 5 minutes** of operation | Ch. 9, "Boeing 777…" — System Test |
| Fire switch discharge hold (B777) | Hold against the DISCH stop for **1 second** | Ch. 9, "Engine Fire Operation" |

---

## 4. One-screen summary

- Fire is one of the most dangerous threats to an aircraft; a **fire zone** is a manufacturer-designated area requiring detection and/or extinguishing and inherent fire resistance — and a complete protection system is **detection + extinguishing**, never one alone.
- Turbine fires are born from upset cooling (thermodynamic: ice, bleed leaks, stall/excess fuel) or from thrown metal (mechanical: blades puncturing cases and fluid lines).
- Spot detectors watch **points**; continuous loops watch **lengths**. The thermal switch closes a circuit at a set temperature; the thermocouple system answers the **rate of rise** (> 4 mA trips the sensitive relay); optical detectors answer flame **radiation** (IR ≈ 4.3 µm, UV); pneumatic detectors answer **gas pressure** in a helium tube, with an integrity switch that calls a pressure loss a **fault**.
- Continuous-loop systems are **overheat** systems with **no** rate-of-rise sensitivity: Fenwal's eutectic salt resistance **drops sharply** when heated; Kidde's thermistor resistance to ground **decreases** through an overheat set point (≈ 10 s delay) to a fire set point.
- Thermocouple leads are chosen by temperature (iron/copper–constantan for CHT; **chromel–alumel for turbine EGT**) and **may not be altered** — alteration destroys the calibration of the probe-and-instrument combination.
- Dual loops vote with **AND** logic against false warnings; self-interrogation arbitrates in milliseconds; one good loop still dispatches the aircraft.
- Extinguishing: part 23 commuter = **one-shot** minimum; part 25 transport = **two discharges**. The standard agent is **Halon 1301** (recycled only); HRD bottles deliver in **1–2 seconds** through a squib-ruptured disc; CO2 is the ramp agent for exterior engine/APU fires — and too much of it can shrink a turbine housing onto the turbine.
- The bottle tells on itself: pressure gauges and gauge-switches show the charge; a **red disc** ejected means a thermal dump overboard, a **yellow disc** means the crew discharged it.
- The fire switch **stops, isolates and extinguishes** in one control, locked until a fire is detected (manual override if the lock fails).
- Maintenance keeps the system honest: ten visual checks on the elements (never straighten a kink), five troubleshooting procedures, bottle pressure read against the **pressure–temperature chart**, cartridge life counted from its **date stamp** — and a removed cartridge never migrates to another valve.

---

## 5. Application & exam traps

- **Loop vs thermocouple swap (the chapter's favourite confusion):** the continuous loop is an **overheat** device with no rate-of-rise sensitivity; the **thermocouple** system is the rate-of-rise device that stays silent in a slow overheat. Keys that swap the two are wrong.
- **Spot vs loop coverage:** a spot detector protects the point where it sits; the loop senses along its **entire length** — "more complete coverage than any spot-type detector" is the chapter's own comparison.
- **Direction of resistance change:** Fenwal salt and Kidde thermistor both fall in resistance when heated — Fenwal **sharply at a point**, Kidde **gradually to ground** through two set points. A key that has either resistance *increasing* with heat is inverted.
- **Red vs yellow disc swap:** **red = thermal** (the bottle dumped itself overboard from excessive heat, through the relief fitting); **yellow = crew discharge**. The discs answer different questions: *why is the bottle empty?*
- **What the squib does:** it does not "open a valve" gently — explosive energy drives a slug (or fragmentation impact) that **ruptures a disc/diaphragm**, and the bottle's own gas pressure expels the agent in 1–2 seconds.
- **The two-way check valve's one job:** stopping reserve agent from **backing up into the emptied main container** in a two-shot system — not regulating pressure, not metering flow.
- **CO2 is not "the universal best agent":** the chapter places CO2 in **ramp extinguishers for exterior** engine/APU and flammable-fluid/electrical fires, and warns that excessive CO2 on a turbine can shrink the housing and disintegrate the engine. (The deck's ranking of CO2 for an internal carburetor intake fire is course knowledge the chapter does not carry — flag N-1.)
- **Leads are calibration:** "just trim the excess thermocouple lead" destroys the calibrated probe-and-instrument combination — the chapter's prohibition is absolute, in either direction.
- **A pressure loss is a fault, not a fire:** the pneumatic integrity switch and the loop short discriminator both exist to say *"the system is broken"* in a voice different from *"there is a fire"* — confusing the two signals is the trap.
- **One loop down ≠ grounded:** with AND logic, a single operative loop still meets all detector requirements and the aircraft dispatches; **both** loops down is the no-go (B777 worked example).
- **Never straighten a kink:** an acceptable dent or kink is left alone — straightening sets up stresses that can fail the tubing later.
- **The test switch proves three things,** not one: loop continuity, alarm-circuit integrity, and control-circuit function — because the test circuit simulates the fire resistance change itself.

---

## 6. Agency complements

- **TC (PP 35.0):** the TC anchor is the owner's Fire Protection study deck behind the PP-350 set — all draft (flag F-1). The set's two course-knowledge items (PP-350-009/011) carry the SEM LASTRO disposition in the confrontation report (D-P10-01).
- **FAA (AMP):** the FAA Powerplant bank's fire-protection items (FAA-PWR-12 family) are confronted in the §9 FAA phase; this sheet's Chapter 9 ground is the same handbook the FAA bank is built from.
- **ANAC (CEL.09 — princípio):** the listing anchors ANAC at **principle** level only, shared with A13 (CEL.09 serves both sheets): the ANAC Célula fire items are confronted in the §9 ANAC phase against 31B Ch. 17 (A13) and this chapter's engine principle; terminology twins belong to D-ANAC02 (Layer 2).
- **EASA:** no badge — Part-66 Appendix I not yet imported (listing §2.3/§10.1).
- **Sibling sheets:** A13 owns the airframe treatment of the same system families (31B Ch. 17) — this sheet is its engine-side twin, and ten of its items gain [P10] append legs in this wave's confrontation. P07 owns temperature *indication* depth (Ch. 10), including PP-350-006 (TIT parallel averaging); P09 owns Chapter 10's operation side, where tailpipe-fire motoring meets starting procedure; C11 owns fire classes and ground fire safety (30B Ch. 1), including the SP-080 fire items triaged there from this wave's keyword net.

---

## 7. References & traceability

- **Primary source:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant* (2023), **Chapter 9, "Engine Fire Protection Systems"** — the project's official full PDF (`editorial-content/references/FAA-H-8083-32B_AMT-Powerplant_2023.pdf`), read in full for this sheet (extraction `~/workspace/.scratch/p10/ch09.txt`, printed pp. 9-1–9-19). All citations are by document + chapter + section + paragraph (owner's citation standard, Dec 1, 2026) — never page numbers.
- **Bank confrontation:** `confronto-engine-fire-protection.md` (this wave) — perimeter: PP-350 ×11 item by item (9 with verdict: **CONFERE 7 · DIVERGE 0 · SEM LASTRO 2**; 2 assessed without a P10 verdict) + AF-260 ×15 and AV-SP-05-006 assessed for [P10] legs (10 legs proposed, 6 assessed without a leg). Dossier: **D-P10-01 (routine — SEM LASTRO pattern ×2: PP-350-009, PP-350-011)**. **Zero CONTENT dossiers.** sheetIds **[P10]** proposed: new ×8 (PP-350-001/002/003/004/007/008/009/011) + append legs ×10 (AF-260-002/003/004/007/008/009/010/011/015, AV-SP-05-006); PP-350-005 already carries [P10] (wave 31).
- **Routed in from earlier waves:** wave 26 (P02) named the PP-350 set as P10's home · wave 27 (P03) routed PP-350-005 to P07's evaluation and PP-350-010 toward "P04/P10" · wave 28 (P04) took PP-350-010's doctrine to Ch. 2 (D-P04-03, applied) and routed PP-350-009 here · wave 31 (P07) grounded PP-350-005 **verbatim in this chapter** ("Thermocouple Systems") and applied its [P10] leg + reference reattribution (D-P07-02), grounded PP-350-006 in Ch. 10 ([P07]), and routed PP-350-011 here · wave 33 (P09) routed PP-350-007 here — grounded verbatim in this chapter (unit 2.7). **Routing closure registered this wave:** PP-350-010 receives **no** [P10] leg — Chapter 9 contains no induction/backfire content (`carburetor`/`intake`/`backfire` = zero occurrences); the wave-27 "P04/P10" routing resolves to **P04 only**, the chapter that grounds the tested fact.
- **Reverse coverage:** chapter blocks with **no AME-bank items** — the thermodynamic/mechanical failure taxonomy, the twelve ideal-detector features in detail, the IR detector's internal signal chain, sensing-element "average" theory, temperature trend indication, self-interrogation logic, support-tube mounting, the fire switch lock, the ten visual checks and five troubleshooting procedures as sets, cartridge handling rules, and the whole B777/APU worked example. The sheet teaches them anyway (completeness law); the bank simply does not test them yet.
- **Three-review gate:**
  - *Technical fidelity* — every statement above traces to Chapter 9 as read from the project's official PDF; the two topics the bank tests but the chapter does not carry are flagged (N-1), not taught; no key is contradicted by the chapter (zero CONTENT dossiers).
  - *Curricular* — scope, depth R/R/R · L2 and anchors match listing §4.1 exactly (TC PP 35.0 · FAA AMP · ANAC CEL.09 princípio; workbook FAA-H-8083-32B Ch. 9 per §4.1/§6.3); the Class A equivalence is the listing's; EASA withheld per §2.3.
  - *Examiner* — §5's traps are the bank's real distractor patterns (loop × thermocouple principle swap, spot × loop coverage, resistance-change direction, red × yellow disc swap, check-valve purpose, lead-alteration prohibition, fault × fire signal confusion), each answered from the chapter.
  - **Gate verdict: PASS with flags F-1, F-2, N-1, N-2, N-3 carried.**
