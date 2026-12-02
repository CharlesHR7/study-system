# D-TC02 — TC-E Electrical Depth

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-TC02** (Layer 2 — technical extension, TC) |
| Extends | **C10** (Basic Electricity, 30B Ch. 12 at SP-M depth) and **V07** (Avionics Wiring, 31B Ch. 9) — this sheet re-reads the electrical workbook at the depth the Canadian **Licence E** map (TP 14038E, Standard Practices — SP-E 1.0–23.0) demands |
| Workbook anchor | **FAA-H-8083-30B, Chapter 12 — Fundamentals of Electricity and Electronics** (read in full for this sheet, at E depth: the measuring-instrument, circuit-analysis/troubleshooting, ESD and component-handling, battery-servicing and generator/alternator spans that C10 summarised at awareness or M depth) |
| Declared co-source | **AC 43.13-1B, Chapter 11, ¶¶11-35/11-36** — the load-analysis method only (Unit 13), verified verbatim in wave 41 and labelled as AC doctrine there, exactly as in V07 Unit 7. No other co-source is used. |
| Listing v2 anchors | TC SP-E 1.0–23.0 (depth points named in the listing: number systems SPE 23.16 · load analysis SPE 23.19 · electrical safety SPE 23.1 · the verification ≠ NDT boundary) |
| Class / depth | Class B · L2–3 |
| Agency coverage (listing v2) | TC: covered for the spans demonstrated in §3 (three SP-E depth points are flagged gaps — §6) · FAA: no badge claimed (Layer-2 TC extension; the FAA badge for this theory lives on C10) · ANAC: no badge claimed · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA badge is claimed) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DTC02-1 to F-DTC02-5 in §6 |

## 2. What this sheet is — and is not

C10 teaches the electricity of Chapter 12 once, at the depth the M licence's SP-M 2.0 map demands: Ohm's law, circuits, magnetism, batteries, protection. The Canadian E licence examines the same physics **deeper and as a working discipline**: measurement as a safety act, troubleshooting as a named method, electrostatic discharge as a controlled hazard, generation and battery servicing in their failure behaviour, and two accounting disciplines — number systems and electrical load analysis — that the M map does not carry at all. This sheet is that second reading. It does not re-teach C10's theory; it takes the chapter's practice spans at full depth.

It is **not** a wiring-installation sheet (that is V07, from 31B Ch. 9), not a devices/digital sheet (V04), and not an NDT sheet: the E licence's own map keeps structural NDT in its own subject (SPE 10.0), and Unit 14 states that boundary as doctrine, because confusing electrical verification with NDT is itself an examined error.

Three honest gaps stand at the door, and §6 flags each: the chapter contains **no number-systems doctrine** beyond naming binary digits inside its logic span; it contains **no load-analysis method** (the method is AC doctrine, Unit 13, labelled); and it contains **no lockout/tagout rule** — the de-energise half of electrical safety is grounded, the lockout half is course doctrine without a workbook home. Nothing was invented to fill any of them (owner's fidelity law).

> **Read the original.** This sheet is a study summary. The complete, authoritative text is FAA-H-8083-30B, Chapter 12, available in the Hangar 101 Library. Where this summary and the handbook differ, the handbook governs — always study the original chapter before the exam.

## 3. Chapter 12 read at E depth — the spans and their state

| SP-E depth point (TP 14038E) | Chapter 12 span | State |
|---|---|---|
| Measurement discipline (SPE 12.x) | Measuring instruments — voltmeter, ammeter, ohmmeter, Megger, oscilloscope, digital multimeter (printed pp. 12-69–12-78) | **Demonstrated** — Units 1–7 |
| Fault-finding method (SPE 12.x / 23.x) | Basic Circuit Analysis & Troubleshooting (pp. 12-78–12-85) | **Demonstrated** — Unit 8 |
| Electrical safety (SPE 23.1) | Static Electricity + Electrostatic Discharge (ESD) Considerations + component-handling precautions (p. 12-5); battery General Maintenance and Safety Precautions (p. 12-92) | **Demonstrated in part** — Units 9–10; the lockout/tagout element is a **gap** (F-DTC02-4) |
| Generation depth (SPE 23.2–23.6) | DC Generators, Voltage Regulation, Alternators, Batteries and charging (pp. 12-85–12-100 and regulation spans) | **Demonstrated** — Units 11–12 |
| Battery servicing depth (SPE 23.3) | Batteries — ratings, charging methods, NiCd servicing and safety precautions | **Demonstrated** — Unit 12 |
| Load analysis (SPE 23.19) | *No span* — "load analysis" and "loadmeter" occur **0 times** in the chapter | **Gap in the workbook** — method taught from the declared AC co-source, labelled (Unit 13; F-DTC02-3) |
| Number systems (SPE 23.16) | *No span* — "binary" occurs 3 times, inside the logic-circuits span, as vocabulary; "octal", "hexadecimal" and "number system" occur **0 times** | **Gap** — Unit 15 teaches the boundary, not the systems (F-DTC02-2) |
| Verification ≠ NDT (SPE 10.0 boundary) | The chapter's verification instruments (continuity, insulation resistance) are electrical tests; structural NDT is a different subject with a different map home (C07) | **Demonstrated as a boundary** — Unit 14 |
| Wiring practice re-assessment (SPE 1.11–1.13) | Soldering appears only as heat discipline near semiconductors (precautions, p. 12-5) and as a failure mode ("cold" solder joint, troubleshooting span) | **Partial** — no joint-appearance criteria, no wicking mechanism (F-DTC02-5) |

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-INSULATIONTEST** — insulation-resistance testing at a high ("breakdown") potential with a megohmmeter, which proves a dielectric will not leak or short under electrical stress, as distinct from a low-voltage ohmmeter reading. **CON-LOADANALYSIS** — the tabulated determination of the electrical load on a source or bus: every load listed, classified continuous or intermittent, summed, and the total judged against capacity (AC 43.13-1B ¶11-36 doctrine). **CON-RESIDUALMAGNETISM** — the magnetism that remains in a generator's field iron with no field current flowing; it is what lets a generator begin to self-excite, and its loss is a fault with a named remedy (flashing the field/exciter). Concepts referenced from C10 without redefinition: CON-OHM, CON-SERIES, CON-PARALLEL, CON-RMS, CON-CELL, CON-EMF, CON-CURRENT, CON-RESISTANCE.

## 4. Units

<details>
<summary><strong>Unit 1 — Measurement discipline: the state of the circuit is part of the measurement</strong> — the first E-depth rule: what a meter may touch depends on whether the circuit is alive.</summary>

- **Resistance and continuity are measured on a dead circuit.** The chapter's rule for the ohmmeter is stated as a disconnection: *"To check the value of a resistor, the resistor must be disconnected from the circuit. This prevents any possible damage to the ohmmeter, and it prevents the possibility of any inaccurate readings due to the circuit being in parallel with the resistor in question."* The ohmmeter supplies its own small test current from its internal battery; an external voltage in the circuit corrupts the reading and can destroy the meter.
- **Voltage is measured on a live circuit**, across the component, with the meter selected for the correct type (AC or DC) before the probes touch, and with polarity observed — red lead to the positive jack, black to the negative, red probe toward the positive side of the component.
- The two rules are one rule: **the meter's own energy and the circuit's energy must never meet on a resistance range.** Every measurement item in the SP-E bank is this rule in costume (confrontation, AV-SP-04-001/010, SP-090-014).
</details>

<details>
<summary><strong>Unit 2 — The voltmeter and the ammeter: connection is doctrine</strong> — across for voltage, in series for current, and the meter must not become part of the circuit it reads.</summary>

- A **voltmeter connects in parallel** with (across) the component; an **ammeter connects in series**, becoming part of the current path. Swapping the two is not a harmless error: an ammeter in parallel is a near-short across the component.
- A voltmeter should ideally not alter the circuit, but its internal resistance does load the circuit slightly; **voltmeter sensitivity** and multiple ranges exist to manage that loading, and the digital voltmeter's higher input resistance is precisely why it loads less (Unit 6).
- Before any reading, the meter is **selected and ranged for the quantity and type** — the chapter treats selection as part of the measurement, not a preliminary to it.
</details>

<details>
<summary><strong>Unit 3 — The ohmmeter: zeroed, disconnected, and not touched</strong> — the resistance instrument's three disciplines.</summary>

- **Zero adjustment comes first**: with the leads together the meter is adjusted to zero, because *"as the battery continues to be used, the voltage changes, thus requiring an adjustment. The meter should be 'zeroed' before each use."* On the ohmmeter scale, open leads read infinity (full left); shorted leads read zero (full right) — the scale runs backwards against intuition, and the chapter teaches it as such.
- The component under test is **disconnected** (Unit 1) so the rest of the circuit cannot sit in parallel with it and falsify the value.
- **Hands off the probes during the reading**: body contact *"can introduce another parallel path and provide misleading indications"* — the technician is a resistor, and the chapter counts him.
</details>

<details>
<summary><strong>Unit 4 — Continuity checks: near-zero or infinity, nothing between counts as proof</strong> — the verification the E technician performs daily, stated as the chapter states it.</summary>

- *"In many cases, the ohmmeter is not used for measuring the resistance of a component but to simply check the integrity of a connection from one portion of a circuit to another. If there is a good connection, then the ohmmeter reads a near zero resistance or a short. If the circuit is open or has a very poor connection at some point like an over-crimped pin in a connector, then the ohmmeter reads infinity or some very high resistance."*
- Note what the chapter names as the typical hidden defect: **an over-crimped pin in a connector** — a connection that exists mechanically and fails electrically. Continuity checking is how it is caught.
- A voltage reading at both ends of a wire does **not** prove the wire: voltage can arrive by other paths. The proof of a conductor is the power-off continuity/resistance check — near-zero for a good wire, infinity for an open one (confrontation, SP-090-015).
</details>

<details>
<summary><strong>Unit 5 — The Megger: insulation tested at breakdown potential</strong> — why a second resistance instrument exists, and what it proves that an ohmmeter cannot.</summary>

- *"The megger, or megohmmeter, is a high range ohmmeter containing a hand-operated generator. It is used to measure insulation resistance and other high-resistance values. It is also used for ground, continuity, and short-circuit testing of electrical power systems."*
- *"The chief advantage of the megger over an ohmmeter is its capacity to measure resistance with a high potential, or 'breakdown' voltage. This type of testing ensures that insulation or a dielectric material will not short or leak under potential electrical stress."* A low-voltage ohmmeter can pass insulation that fails at working voltage; the Megger tests at stress, which is the whole point (CON-INSULATIONTEST).
- The instrument is built from two elements sharing one permanent magnet: the hand-driven DC generator that supplies the test current, and the opposed-coil indicating movement whose reading is independent of cranking voltage.
</details>

<details>
<summary><strong>Unit 6 — The digital multimeter: one instrument, less loading</strong> — the modern form of Units 2–4.</summary>

- Traditionally the technician's meters were separate analog instruments, *"combined into the same instrument and called a multimeter or a VOM (volt-ohm-milliammeter)"* — the three quantities of the species are **voltage, current and resistance** (confrontation, SP-090-013).
- *"Digital multimeters (DMM) and digital voltmeters (DVM) are more common due to their ease of use. These meters are easier to read and provide greater accuracy when compared to the older analog units… Not only does the DVM offer greater accuracy and less ambiguity, but also higher input resistance, which has less of a loading effect and influence on a circuit."*
- The analog movement's limits are named honestly: many scales on one movement *"are not always easy to read accurately"*, and its internal resistance loads the circuit it measures.
</details>

<details>
<summary><strong>Unit 7 — The oscilloscope: voltage drawn against time</strong> — the one instrument that shows a signal's shape, not just its size.</summary>

- The oscilloscope displays **instantaneous voltage (vertical deflection) against time (horizontal deflection)** — a graph of the waveform, from which amplitude, shape and timing are read (confrontation, AV-SP-04-006).
- Its control families follow the picture: vertical (the signal's size), horizontal (the sweep's rate), and trigger (synchronisation that holds the trace still). Flat-panel colour displays and handheld scopes are the chapter's modern forms; the reading discipline is unchanged.
</details>

<details>
<summary><strong>Unit 8 — Troubleshooting is a named method, not a talent</strong> — the chapter's Basic Circuit Analysis & Troubleshooting span, the E licence's fault-finding core.</summary>

- The definition: *"Troubleshooting is the systematic process of recognizing the symptoms of a problem, identifying the possible cause, and locating the failed component or conductor in the circuit. To be proficient at troubleshooting, the technician must understand how the circuit operates and know how to properly use the test equipment."*
- The vocabulary is defined before the method: a **short circuit** is *"an unintentional low resistance path between two components in a circuit or between a component/conductor and ground"*, usually making high current that burns conductors or components; an **open circuit** is a path that is not complete — *"an infinitely large resistance"*; **continuity** is the unbroken state, **discontinuity** its opposite.
- **Tracing opens** is worked both ways: with the **voltmeter** on the live circuit, stepping along the path until the voltage picture changes at the break; and with the **ohmmeter** on the dead circuit, where the open reads infinity. **Tracing shorts** likewise, with the ohmmeter locating the shorted element and the voltmeter reading the live circuit's behaviour.
- Series and parallel portions behave differently under test: the series portion of a series-parallel circuit *"presents no difficulties, but in the parallel portion… misleading readings can be obtained"* — a branch can be fed through its neighbours, which is why the method isolates before it condemns.
- The chapter's named frustrating fault: *"a 'cold' solder joint cracks leaving a wire disconnected from a relay or connector"* — an open with **no visual indication**, typically after routine maintenance access, discovered only when power is reapplied. (The joint's *appearance* criteria are not stated anywhere in the chapter — flag F-DTC02-5.)
</details>

<details>
<summary><strong>Unit 9 — Electrical safety I: ESD — the discharge you cannot feel destroys the device you cannot see into</strong> — SPE 23.1's first half, verbatim doctrine from p. 12-5.</summary>

- *"One of the most frequent causes of damage to a solid-state component or integrated circuits is the electrostatic discharge (ESD) from the human body when one of these devices is handled. Careless handling of line replaceable units (LRUs), circuit cards, and discrete components can cause unnecessarily time consuming and expensive repairs."* The damage path is the mating pins: *"This damage can occur if a technician touches the mating pins for a card or box."*
- The precautions, in the chapter's order: *"Damage can be avoided by discharging the static electricity from your body by touching the chassis of the removed box, by wearing a grounding wrist strap, and exercising good professional handling of the components in the aircraft. This can include placing protective caps over open connectors and not placing an ESD-sensitive component in an environment that causes damage. Parts that are ESD sensitive are typically shipped in bags specially designed to protect components from electrostatic damage."* (Confrontation: AV-261-002's key — the wrist strap — is this passage verbatim in substance.)
- The working precautions that follow on the same page: always connect a ground between test equipment and circuit before injecting or monitoring a signal; ensure test voltages do not exceed the maximum allowable for the components and transistors; ohmmeter ranges needing more than one milliampere in the test circuit are not used for testing transistors.
</details>

<details>
<summary><strong>Unit 10 — Electrical safety II: power removed, stored energy respected</strong> — SPE 23.1's second half: what the chapter grounds, and the one element it does not.</summary>

- The component-handling precautions continue (p. 12-5): *"The heat applied to a diode or transistor, when soldering is required, should be kept to a minimum by using low-wattage soldering irons and heat sinks"*; *"Do not pry components of a circuit board"*; **"Power must be removed from a circuit before replacing a component"**; and probe discipline — where test points are close, keep the exposed portion of the leads small to prevent shorting.
- **Stored energy survives the switch**: before a capacitor is tested it is discharged — *"short the two leads of the capacitor to ensure that it is entirely discharged"* — because a charged capacitor holds its charge after the circuit dies. The same respect applies to batteries, whose servicing precautions close the battery span (Unit 12).
- **The gap, stated plainly**: the chapter nowhere states a **lockout/tagout** rule — no tagging, locking or "protected against accidental re-energising" procedure occurs in its text (0 occurrences). That element of AV-261-001's key is sound course doctrine, and it stays flagged as without workbook ground (F-DTC02-4); this sheet teaches the two grounded elements (power removed; capacitors discharged) and names the third as a gap rather than filling it.
</details>

<details>
<summary><strong>Unit 11 — Generation depth I: the DC generator is governed through its field</strong> — SPE 23.2/23.5: regulation, residual magnetism, and the two field-fault behaviours.</summary>

- A DC generator's output is controlled **through its field**: terminal voltage is governed by field strength, so the regulator varies field current to hold output against changing speed and load (confrontation, AV-SP-06-006). The chapter works the generator family in construction order — armature reaction, series/shunt/compound windings, generator maintenance — and the shunt machine's terminal voltage *"can be controlled"* through its field circuit.
- **Residual magnetism** (CON-RESIDUALMAGNETISM) is the small magnetism left in the field iron with no current flowing. It is *"of great importance"*: a self-exciting generator begins from it, and the alternator/exciter span gives the fault and remedy — an exciter that *"may have lost its residual magnetism"* has it *"restored… by flashing the"* field.
- The two field faults follow from the doctrine, and the bank tests both: **field circuit switched off** → only residual magnetism remains, so output falls to the small residual voltage (AV-SP-06-009); **field lead shorted to the armature lead** → the regulator is bypassed, the field receives full unregulated excitation, and voltage rises high (AV-SP-06-008, recorded in the confrontation as an application of the regulation doctrine, not a printed scenario).
</details>

<details>
<summary><strong>Unit 12 — Generation depth II: alternators, excitation, and battery servicing</strong> — SPE 23.3/23.4/23.6.</summary>

- **Alternator frequency is a counting relation**: f = (P × N) ÷ 120 — poles times speed over 120. For 400 Hz from an 8-pole machine: N = 400 × 120 ÷ 8 = **6,000 RPM** (confrontation, AV-SP-06-004, recomputed). The chapter's RMS doctrine prices the output: effective value = 0.707 × peak, so a ≈163 V peak sine wave is ≈**115 V** effective — the aircraft AC standard (AV-SP-06-003).
- **Excitation is variable DC under the regulator's hand**: the rotor of the typical aircraft AC alternator is excited by a variable direct current supplied to the rotor windings and controlled by the voltage regulator — directly, or through the brushless exciter whose residual magnetism Unit 11 names (AV-SP-06-005).
- **Electromagnet strength is ampere-turns**: *"increasing the current through the coil or increasing the number of turns of the coil"* strengthens the electromagnet, and the soft-iron core concentrates the field (AV-SP-06-011).
- **Battery charging in an aircraft system is constant-voltage**: the generating system holds bus voltage regulated, and *"the charge current varying according to the battery's state of charge"* — high into a discharged battery, tapering as it fills (AV-SP-06-007). The chapter's charging span sets constant-current and constant-voltage methods side by side (Fig. 12-196); the aircraft installation uses the second.
- **NiCd servicing depth**: hydrate cells to replace water lost in overcharging; maintain inter-cell connectors at proper torque; keep cell tops clean and dry, because *"electrolyte spillage can form grounding paths"*. Cells are matched — as many as twenty — because an unmatched cell can reverse at end of discharge, and *"when a Ni-Cad does reverse, very high pressure and heat can result… pressure seal rupture, and in the worst case, a cell explosion."* The standby trap is named and corrected: **voltage depression**, *"commonly but erroneously called 'memory effect'"* — a battery that appears fully charged and is not, detectable only on a full discharge.
- **Hydrometer care** (lead-acid): the chapter directs extreme care in the hydrometer test — the electrolyte is the hazard and the reading is the state of charge (C10 carries the bands; this sheet carries the discipline).
</details>

<details>
<summary><strong>Unit 13 — Load analysis (AC 43.13-1B doctrine)</strong> — FLAGGED: this method is not in the workbook chapter; it is taught here from the declared co-source, AC 43.13-1B ¶¶11-35/11-36, verified verbatim in wave 41. See flag F-DTC02-3.</summary>

- **Monitoring is not analysis.** ¶11-35: on aircraft with a generating system of limited capacity, *"the electrical load should be monitored to ensure the load does not exceed the rated generating capacity"* — typically with the loadmeter. *"As a general rule of thumb, a continuous load should not exceed 80% of the rated capacity, but this should not be confused with an electrical load analysis."*
- **The determination itself** (¶11-36): every connected load is **tabulated** from the equipment list or the wiring diagram, each load is **classified as continuous or intermittent**, the currents are **summed**, and the total is checked against the capacity of the source and the distribution (CON-LOADANALYSIS).
- **The SP-E scope point (TP 14038E SPE 23.19)**: the analysis is judged in **normal and degraded configurations** — an installation that fits only with every generator running does not fit, because the essential loads must still be powered with a generator failed. This requirement is the curricular anchor of the topic; the method above is the AC's. The battery's emergency rate (V07 Unit 3: the essential load carried for 30 minutes) is this same accounting seen from the battery's side.
</details>

<details>
<summary><strong>Unit 14 — Verification is not NDT</strong> — the boundary the listing names, stated as doctrine.</summary>

- The E technician's proof of a harness is **electrical verification**: visual examination, continuity checks (Unit 4) and insulation-resistance testing (Unit 5). These interrogate a **circuit** — is it continuous, is its insulation sound?
- **Non-destructive testing interrogates material** — penetrant, eddy current, ultrasound and the rest ask whether the *substance* is cracked or delaminated. In the TC map it is its own subject (SPE 10.0), and in this Compass its home sheet is **C07**; the AV-SP-09 bank set carries C07's leg, not this sheet's, for exactly that reason.
- The exam trap is classification: a question that files a continuity check under "NDT" has mixed the two disciplines, and the disciplined answer keeps them apart.
</details>

<details>
<summary><strong>Unit 15 — Number systems: the flagged gap</strong> — SPE 23.16 presumes a doctrine the workbook does not carry; this unit teaches the boundary and nothing beyond it.</summary>

- What Chapter 12 actually contains: inside its logic-circuits span, **binary digits** appear as vocabulary — a binary digit takes two states, and logic works with two values (true and false) represented by those digits. That is the whole of it: *"binary"* occurs **3 times** in the chapter, all in that span.
- What it does not contain: no number-systems section, no octal, no hexadecimal, no conversion method — *"octal"*, *"hexadecimal"* and *"number system"* occur **0 times** (full-text verified for this sheet). The SP-E map (SPE 23.16) and its bank items presume conversion fluency — binary groupings written compactly as octal and hexadecimal — that this workbook never teaches.
- Per the fidelity law, this sheet does **not** reconstruct the conversions from memory. The gap is registered (F-DTC02-2) as a candidate for a named imported source in the enrichment phase, alongside the GPWS modes and the AV-27× recorder family. The one bank item already verdicted on this ground (AV-SP-07-005, hexadecimal half) stays SEM LASTRO from wave 38; nothing in this wave changes it.
</details>

<details>
<summary><strong>Unit 16 — Exam traps</strong> — the confusions this depth's bank items are built on, each settled by the units above.</summary>

- **Resistance on a live circuit** is the standing first trap: it falsifies the reading and can kill the meter (Units 1, 3). Power off, component disconnected, meter zeroed — in that order.
- **Voltmeter in series / ammeter in parallel** swaps the two connections and makes the ammeter a short (Unit 2).
- **Voltage at both ends proves nothing** about a wire; continuity with power off is the proof (Unit 4).
- **An ohmmeter cannot prove insulation**; only the Megger's breakdown potential tests it under stress (Unit 5).
- **80% is not an analysis** — it is ¶11-35's monitoring rule of thumb; the analysis is ¶11-36's tabulation (Unit 13).
- **Continuity is not NDT** (Unit 14) — classification is the question.
- **Field off ≠ field shorted**: off leaves residual voltage only; shorted to the armature lead bypasses the regulator and drives voltage high (Unit 11).
- **"Memory effect" is the wrong name**: the chapter calls it voltage depression, *"commonly but erroneously"* named (Unit 12).
- **A wrist strap protects the equipment from you**, not you from the equipment (Unit 9).
</details>

## 5. Source map

| Unit | Source (FAA-H-8083-30B, Chapter 12 unless noted) |
|---|---|
| 1 | Measuring instruments — The Ohmmeter; Basic Circuit Analysis & Troubleshooting, "Checking Resistance in a Circuit" |
| 2 | The Voltmeter (sensitivity, multiple ranges, circuit connections, influence in the circuit); ammeter connection doctrine in the measuring span |
| 3 | The Ohmmeter (zero adjustment, ohmmeter scale, multirange ohmmeter); Continuity Checks (contact warning) |
| 4 | Basic Circuit Analysis & Troubleshooting — Continuity Checks |
| 5 | Megger (Megohmmeter) |
| 6 | Digital Multimeter |
| 7 | Frequency Measurement/Oscilloscope (deflection, control features); flat-panel and handheld forms |
| 8 | Basic Circuit Analysis & Troubleshooting (definitions; Tracing Opens with the Voltmeter / with the Ohmmeter; Tracing Shorts with the Ohmmeter / with the Voltmeter; series-parallel warning; "cold" solder joint passage) |
| 9 | Static Electricity — Electrostatic Field; Electrostatic Discharge (ESD) Considerations and its precautions list (printed p. 12-5) |
| 10 | Component-handling precautions (p. 12-5, items 4–7); Capacitance Measurement (discharge before test) |
| 11 | DC Generators (construction, armature reaction, winding types, maintenance); Voltage Regulation spans; residual magnetism passages (generator and exciter spans) |
| 12 | Alternators and Voltage Regulation of Alternators; Batteries (ratings, charging methods Fig. 12-196, nickel-cadmium servicing, General Maintenance and Safety Precautions); Electromagnetism |
| 13 | **AC 43.13-1B ¶11-35, ¶11-36** (co-source — no Ch. 12 source exists; flag F-DTC02-3); degraded-configuration requirement: TP 14038E SPE 23.19 (curricular anchor) |
| 14 | Boundary stated from the TP 14038E map structure (SPE 10.0) and the chapter's verification instruments (Units 4–5); NDT doctrine itself: C07's sources (30B Ch. 10 + AC Ch. 5) |
| 15 | Logic Circuits span (binary-digit passages) — and the verified absences recorded in §6 |
| 16 | Drawn from the confrontation report for this sheet (producao/confronto-tc-e-electrical-depth.md) |

## 6. Coverage & fidelity flags

- **F-DTC02-1 — TC anchor sets are all draft.** The AV-SP sets confronted for this sheet and the SP-090 trio are 100% draft status, like every E/SP set before them; verdicts rest on the workbook text, and the sets await the owner's editorial pass. Programme-wide flag, carried.
- **F-DTC02-2 — The number-systems gap (SPE 23.16).** Chapter 12 carries no number-systems doctrine: full-text counts — *binary* 3 (logic span only), *octal* 0, *hexadecimal* 0, *number system* 0. The SP-E map presumes conversion fluency the workbook never teaches. Unit 15 teaches the boundary only. Registered as a candidate for a named imported source in the §9 enrichment phase — the sixth registered point where the TC map presumes course doctrine absent from the FAA workbooks (after AV-241 mechanisms, GPWS modes, hexadecimal, the AV-25× autoflight register, the AV-27× recorder family).
- **F-DTC02-3 — Load analysis has no workbook home in Ch. 12 either.** *"Load analysis"* and *"loadmeter"* occur 0 times in the chapter — the same finding as 31B Ch. 9 (F-V07-2), now confirmed for the C10 workbook. Unit 13 is taught from the declared co-source AC 43.13-1B ¶¶11-35/11-36, verified verbatim in wave 41, and labelled as AC doctrine inside the unit. Nothing was invented to fill the title.
- **F-DTC02-4 — The lockout element of electrical safety is ungrounded.** Chapter 12 grounds power removal before component replacement and capacitor discharge before testing, but states no lockout/tagout or anti-re-energising procedure (*lockout*, *tagout* = 0 occurrences). AV-261-001 therefore stays SEM LASTRO in the confrontation — its grounded elements strengthened, its lockout element still course doctrine without a workbook home.
- **F-DTC02-5 — Soldering depth boundary.** Chapter 12 states heat discipline for soldering near semiconductors (low-wattage irons, heat sinks — precautions, p. 12-5) and names the cracked "cold" solder joint as a failure mode, but states **no solder-joint appearance criteria** and **no solder-wicking mechanism** (*wick* = 0). AV-SP-02-004 and AV-SP-02-007 therefore stay SEM LASTRO against this workbook as they were against 31B Ch. 9; AV-SP-02-005, whose two tested propositions (heat control, ESD) *are* stated in the chapter, closes its SEM LASTRO state in this wave (see the confrontation report).
- **N-DTC02-1 — Boundaries.** Theory at M depth stays in C10 (this sheet does not re-derive it); wiring installation practice stays in V07; device and digital depth stays in V04 (the AV-SP-07 set's [V04] legs are untouched, except the synchro item routed here); the synchro system's natural workbook home is 31B Ch. 10 (V01's source) — registered for the final traceability pass; pitot-static content stays in V01 (AV-SP-05-001/002/010 assessed and routed in the confrontation, no verdict here); the AV-SP-01 general-physics block stays with C01/C13 by content (assessed and routed in the confrontation).

## 7. Read the original

This sheet is a study summary of **FAA-H-8083-30B, Chapter 12 — Fundamentals of Electricity and Electronics**, read at the depth of the Transport Canada SP-E map, with the load-analysis unit drawn from **AC 43.13-1B, Chapter 11** as labelled. It does not replace the handbook. Read the original chapter in the Hangar 101 Library before the exam — the summary points you there; the knowledge is there.
