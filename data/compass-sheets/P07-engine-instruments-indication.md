# P07 — Engine Instruments, Indication, Recording & Trend Monitoring

**Layer 1 — Powerplant (Motopropulsor) · Class B · Depth A/A/A · L2–3**
**Curriculum anchors (listing §4.1): TC PP 36.0/40.0 · FAA AMP · ANAC GMP.10**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 10, "Engine Maintenance & Operation"** — the indication blocks only (read in full for this sheet: "Engine Instruments" under *Installation & Testing* — the ten basic instruments, instrument markings, CAT / fuel pressure / oil pressure / oil temperature / fuel-flow / manifold pressure / tachometer / cylinder head temperature indicators, torquemeter, warning systems · "Engine Instruments" under *Reciprocating Engine Operation* — the nine operating limits, ground check and power check with its records doctrine · "Engine Ratings" · "Turbine Engine Instruments" — engine pressure ratio, torquemeter (turboprop), tachometer, exhaust gas temperature, fuel-flow, oil pressure and oil temperature indicators · "Engine Checks", "Checking Takeoff Thrust", "Ambient Conditions" · "Turbine Engine Calibration & Testing" — the turbine engine (jetcal) analyzer and its uses, analyzer safety precautions, continuity / functional / indicator / resistance & insulation checks, tachometer check, troubleshooting the EGT system and the aircraft tachometer system · the instrument rows of the turbojet and turboprop troubleshooting tables) **plus Chapter 4, "Engine Ignition & Electrical Systems", electrical part in its engine-indication slice** ("Types of DC Generators", "Generator Ratings", "DC Generator Maintenance" — the engine-driven electrical source · "FADEC System Description" with the ECU sensor set · "Engine Indicating & Crew Alerting System (EICAS)"). The rest of Chapter 10 (overhaul, removal/installation operation, compression tests) is **P09**'s portion of the same chapter (listing §6.3); the rest of Chapter 4's electrical part (wiring practices) belongs to **C10/V07** (flag N-3).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapters are in the Library (FAA-H-8083-32B) — study them there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2–3 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC bank set for this sheet (PP-400 ×19, TC PP 40.0) is **all draft** (flashcard conversions of the owner's study decks awaiting in-app validation; same structural finding as waves 19–30). **N-1** — one bank item tests standard course knowledge that is **not in Chapters 10 or 4** (the purpose of engine vibration monitoring, PP-400-011) — see the confrontation report (SEM LASTRO ×1). This sheet does not teach it (fidelity law); the gap is flagged, not filled. **N-2** — **trend-monitoring boundary (listing title × workbook placement):** the listing's title for this sheet includes "Trend Monitoring", but the workbook's trend doctrine — *trend analysis performance monitoring* — is written in **Chapter 8** ("Turbine Engine Condition Monitoring Programs"), the chapter the listing assigns to **P09** (§6.3: Cap. 8 → P09). Chapters 10 and 4 carry the *recording* legs only (EICAS failure-event recording, unit 2.29; the records-and-comparison doctrine of the power check, unit 2.17). This sheet flags the boundary and points to P09; it does not import Chapter 8 content. **N-3** — Chapter 4 boundary: the chapter's second electrical half, "Powerplant Electrical Systems" (wire sizing, bundles, splicing, bonding, connectors), is wiring-practice doctrine whose home is **C10/V07**; this sheet takes only the engine-indication slice (generators as the instruments' power source, FADEC monitoring, EICAS). **N-4** — Chapter 10 boundary: indication depth for oil pressure/temperature *components* was introduced in **P06** (Chapter 6); this sheet teaches the indicating systems at flight-deck and test depth, and the two sheets cross-refer.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | What engine instruments are; the ten basic instruments (Ch. 10, "Engine Instruments") | A | ✅ Covered |
| 2 | Instrument markings: red, yellow, green; the slippage mark (Ch. 10, idem) | A | ✅ Covered |
| 3 | Calibration discipline: periodic inspection and calibration (Ch. 10, idem) | A | ✅ Covered |
| 4 | Carburetor air temperature (CAT) indicator (Ch. 10, "Carburetor Air Temperature (CAT) Indicator") | A | ✅ Covered |
| 5 | Fuel pressure indicator (Ch. 10, "Fuel Pressure Indicator") | A | ✅ Covered |
| 6 | Oil pressure indicator — reciprocating (Ch. 10, "Oil Pressure Indicator") | A | ✅ Covered |
| 7 | Oil temperature indicator — reciprocating (Ch. 10, "Oil Temperature Indicator") | A | ✅ Covered |
| 8 | Fuel-flow meter: three measuring methods; gallons vs pounds per hour (Ch. 10, "Fuel-Flow Meter") | A | ✅ Covered |
| 9 | Manifold pressure indicator: absolute pressure (Ch. 10, "Manifold Pressure Indicator") | A | ✅ Covered |
| 10 | Tachometer — reciprocating: hundreds, arcs, overspeed (Ch. 10, "Tachometer Indicator") | A | ✅ Covered |
| 11 | CHT indicator: thermocouple, hottest cylinder, the arcs (Ch. 10, "Cylinder Head Temperature Indicator") | A | ✅ Covered |
| 12 | Torquemeter: helical gear, oil pressure, transducer (Ch. 10, "Torquemeter") | A | ✅ Covered |
| 13 | Warning systems: the low-pressure lights (Ch. 10, "Warning Systems") | A | ✅ Covered |
| 14 | Reading the instruments in operation: the nine limits (Ch. 10, "Engine Instruments" — operation) | A | ✅ Covered |
| 15 | The ground check: input measured against output (Ch. 10, "Ground Check") | A | ✅ Covered |
| 16 | The power check and records: performance compared with a standard (Ch. 10, "Power Check") | A | ✅ Covered |
| 17 | Engine ratings; why exhaust temperature tracks turbine inlet temperature (Ch. 10, "Engine Ratings") | A | ✅ Covered |
| 18 | EPR — engine pressure ratio: Pt7 over Pt2 (Ch. 10, "Engine Pressure Ratio Indicator") | A | ✅ Covered |
| 19 | Torquemeter on turboprops: why EPR is not used; calibration duty (Ch. 10, "Torquemeter (Turboprop Engines)") | A | ✅ Covered |
| 20 | Turbine tachometers: percent rpm, N1 and N2 (Ch. 10, "Tachometer") | A | ✅ Covered |
| 21 | The EGT family: EGT, TIT, TGT, ITT, TOT — one relative temperature (Ch. 10, "Exhaust Gas Temperature Indicator (EGT)") | A | ✅ Covered |
| 22 | Turbine fuel-flow indicator: pounds per hour (Ch. 10, "Fuel-Flow Indicator") | A | ✅ Covered |
| 23 | Turbine oil pressure & oil temperature indicators (Ch. 10, idem) | A | ✅ Covered |
| 24 | Engine checks: observed values against known-correct values (Ch. 10, "Engine Checks") | A | ✅ Covered |
| 25 | Checking takeoff thrust: the predicted EPR (Ch. 10, "Checking Takeoff Thrust") | A | ✅ Covered |
| 26 | Ambient conditions: field pressure, TAT, humidity (Ch. 10, "Ambient Conditions") | A | ✅ Covered |
| 27 | FADEC: monitored conditions, self-diagnostics, deck checking (Ch. 4, "FADEC System Description"; Ch. 10, "Checking Takeoff Thrust") | A | ✅ Covered |
| 28 | EICAS: two monitors, two computers, primary vs secondary (Ch. 4, "Engine Indicating & Crew Alerting System (EICAS)") | A | ✅ Covered |
| 29 | EICAS recording: failure events recorded for maintenance (Ch. 4, idem) | A | ✅ Covered |
| 30 | BITE and the maintenance panel (Ch. 4, idem) | A | ✅ Covered |
| 31 | The turbine engine analyzer (jetcal): what it is, what it checks (Ch. 10, "Turbine Engine Calibration & Testing" / "Turbine Engine Analyzer Uses") | A | ✅ Covered |
| 32 | Analyzer safety precautions (Ch. 10, "Analyzer Safety Precautions") | A | ✅ Covered |
| 33 | Continuity check of the EGT circuit: the hot probe test (Ch. 10, "Continuity Check of Aircraft EGT Circuit") | A | ✅ Covered |
| 34 | Functional check and EGT indicator check: the tolerance rule (Ch. 10, idem) | A | ✅ Covered |
| 35 | Resistance & insulation checks: why harness resistance is held tight (Ch. 10, "Resistance & Insulation Check") | A | ✅ Covered |
| 36 | Tachometer check: ±0.1 percent; the magnetic pickup (Ch. 10, "Tachometer Check") | A | ✅ Covered |
| 37 | Troubleshooting the EGT system: the six troubles (Ch. 10, "Troubleshooting EGT System") | A | ✅ Covered |
| 38 | Troubleshooting the tachometer system: two readings compared (Ch. 10, "Troubleshooting Aircraft Tachometer System") | A | ✅ Covered |
| 39 | Troubleshooting tables: the instrument signatures (Ch. 10, Figures 10-75 and 10-76) | A | ✅ Covered |
| 40 | DC generators: three windings, three regulation behaviours (Ch. 4, "Types of DC Generators") | A | ✅ Covered |
| 41 | Generator ratings, drive and coming-in speed; maintenance outline (Ch. 4, "Generator Ratings" / "DC Generator Maintenance") | A | ✅ Covered |
| 42 | Trend monitoring — **gap flagged**: the workbook's trend doctrine lives in Chapter 8 → P09 (Ch. 8, "Turbine Engine Condition Monitoring Programs" — pointer only, flag N-2) | — | ⚠️ Boundary — not taught here (fidelity law) |

---

## 2. The concepts

<details>
<summary><strong>2.1 — What engine instruments are; the ten basic instruments</strong> (Ch. 10, "Engine Instruments")</summary>

- **Engine instruments** measure and indicate the functioning of the powerplant. In the test cell, the control room holds the controls and the instruments used to measure **temperatures and pressures, fuel flow, and other factors** — they provide an accurate check and an evaluation of the operating engine.
- The **same basic engine instruments** are used in engine run-in as when the engine is installed in the aircraft, plus some additional connections and some indicating and measuring devices that cannot practically be installed in the aircraft.
- Instruments work by **different methods**: some mechanically, some electrically, and some by sensing the direct pressure of air or liquid.
- The chapter's basic list of ten: **(1)** carburetor air temperature gauge · **(2)** fuel pressure gauge · **(3)** fuel-flow meter · **(4)** manifold pressure gauge · **(5)** oil temperature gauge · **(6)** oil pressure gauge · **(7)** tachometer · **(8)** exhaust gas temperature gauge · **(9)** cylinder head temperature gauge · **(10)** torquemeter.
- On the aircraft panel, the engine instruments are installed so all of them can be **observed at one time** — coordinating control movements with instrument readings is what protects against exceeding operating limits (unit 2.14).

</details>

<details>
<summary><strong>2.2 — Instrument markings: red, yellow, green; the slippage mark</strong> (Ch. 10, "Engine Instruments")</summary>

- Instrument markings, ranges of operation, and minimum and maximum limits are **general to all the instruments**. The marking system uses three colors: **red, yellow, and green**.
- A **red line (mark)** indicates a point beyond which a **dangerous operating condition** exists. A **red arc** indicates a dangerous operating **range** — generally an engine/propeller vibration range; this arc **can be passed through, but the engine cannot be operated in it**. Of the two, the red mark is used more commonly, located radially on the cover glass or dial face.
- The **yellow arc** covers a range of operation that is an indication of **caution**, generally on the outer circumference of the cover glass or dial face. The **green arc** shows a **normal and safe** range of operation.
- When the markings are on the cover glass, a **white line** is used as an index mark — the **slippage mark**. It shows any movement between the cover glass and the case, a condition that would misplace all the other range and limit markings.

</details>

<details>
<summary><strong>2.3 — Calibration discipline: periodic inspection and calibration</strong> (Ch. 10, "Engine Instruments")</summary>

- Instruments used in testing procedures are **inspected and calibrated periodically — as are the instruments installed in the aircraft**. That is how accurate information about engine operation is ensured.
- This duty recurs through the chapter: the turboprop **torquemeter must be calibrated at intervals** to assure its accuracy (unit 2.19), and the EGT indicating system is only trusted because it can be **checked against an analyzer** to a specified tolerance (units 2.31–2.37).

</details>

<details>
<summary><strong>2.4 — Carburetor air temperature (CAT) indicator</strong> (Ch. 10, "Carburetor Air Temperature (CAT) Indicator")</summary>

- **CAT** is the temperature of the air **before it enters the carburetor**, measured at the carburetor entrance, sensed by a bulb or electric sensor (in the test cell, in the air intake passage; in an aircraft, in the ram-air intake duct). The gauge is calibrated in the **centigrade** scale, and on multi-engine aircraft it is often a **dual gauge** — two gauges, separate pointers and scales, in one case.
- CAT is regarded by many as an indication of **induction system ice formation**, but it gives more: the temperature of the induction air affects charge density and fuel vaporization.
- **Note the CAT before starting and just after shutdown.** Before starting, it is the best indication of the temperature of the fuel in the carburetor body — it tells whether vaporization is sufficient for the initial firing or whether the mixture must be augmented by **priming**. After shutdown, a **high CAT** warns that fuel trapped in the carburetor will expand and build internal pressure — open the fuel line and manifold valves so the pressure can be relieved back to the tank.
- CAT also checks induction system condition: **backfiring** shows as a momentary rise on the gauge; a sustained induction fire shows a **continuous increase**.
- The example gauge's markings: **yellow arc −10 °C to +15 °C** (the icing danger range), **green +15 °C to +40 °C** (normal), **red line at 40 °C** — operation above it places the engine in danger of **detonation**.

</details>

<details>
<summary><strong>2.5 — Fuel pressure indicator</strong> (Ch. 10, "Fuel Pressure Indicator")</summary>

- The fuel pressure gauge is calibrated in **pounds per square inch (psi)**. In the test cell it measures fuel pressure at the **carburetor inlet**, the feed valve discharge nozzle, and the main fuel supply line; gauges sit in the control room, connected by flexible lines to the points being read.
- In aircraft installations, fuel pressure is sensed at the **carburetor or fuel injection unit inlet** of each engine and shown on individual panel gauges.
- The chapter's example dial: numbered 0 to 10 psi — **red line at 2 psi** (minimum fuel pressure allowed during flight), **green arc 2 to 9 psi** (desired range), **red line at 9 psi** (maximum allowable).
- Fuel pressures vary with the installation and engine size. With **fuel injection systems** the range is much higher: minimum approximately **10 psi**, maximum generally **25 psi**.

</details>

<details>
<summary><strong>2.6 — Oil pressure indicator — reciprocating</strong> (Ch. 10, "Oil Pressure Indicator")</summary>

- The main oil pressure reading is taken at the **pressure side of the oil pump**. Generally there is **one oil pressure gauge per engine**. The gauge shows the pressure at which oil is being supplied to the engine's moving parts.
- The gauge dial does **not** show the limits for all installations — the actual markings for a specific aircraft are in the aircraft specifications or Type Certificate Data Sheets. The chapter's example: **lower red line at 25 psi** (minimum permissible in flight), **green arc 60 to 85 psi** (desired operating range), **red line at 100 psi** (maximum permissible).
- Two readings that demand action: if the gauge **fails to register pressure** with the engine operating, **shut the engine down immediately**; **excessive oscillation** of the pointer indicates **air in the lines** leading to the gauge, or some unit of the oil system functioning improperly.

</details>

<details>
<summary><strong>2.7 — Oil temperature indicator — reciprocating</strong> (Ch. 10, "Oil Temperature Indicator")</summary>

- In the test cell, oil temperature is read at the **oil inlet and the oil outlet**; from the two readings it can be determined whether the heat transferred to the oil is low, normal, or excessive — information of extreme importance during the break-in of large reciprocating engines. In the aircraft, the gauge line is connected at the **oil inlet** to the engine.
- The chapter's example markings: the **green arc** shows the minimum oil temperature permissible for ground operational checks or flight; the green mark **between 25 °F and below 245 °F** shows the desired temperature for continuous operation; the **red mark at 245 °F** is the maximum permissible oil temperature.

</details>

<details>
<summary><strong>2.8 — Fuel-flow meter: three measuring methods; gallons vs pounds per hour</strong> (Ch. 10, "Fuel-Flow Meter")</summary>

- The fuel-flow meter measures the **amount of fuel delivered to the engine** — a rate, not a quantity remaining. During testing, fuel-flow can be measured three ways: a **direct flow meter**, a **pressure-based flow meter**, or a **turbine sensor-based flow meter**.
- The direct reading meter uses a series of **calibrated tubes** in the control room; each tube contains a **float** that rises or falls with the flow. From these indications the operator can tell whether the engine is running at the correct air-fuel mixture for a given power setting.
- Reciprocating engines on light aircraft usually use a **fuel pressure gauge that doubles as the flow meter**, because in that system fuel-flow is **proportional to fuel pressure**. Reciprocating fuel-flow is normally measured in **gallons per hour**.
- In turbine installations, the system is a **transmitter and an indicator for each engine**. The transmitter is mounted in the engine's accessory section and measures the flow **between the engine-driven fuel pump and the fuel control**; it is an electrical device containing a **turbine that turns faster as flow increases**, increasing the electrical signal to the indicator. The turbine indicator is calibrated in **pounds of fuel per hour** (unit 2.22).

</details>

<details>
<summary><strong>2.9 — Manifold pressure indicator: absolute pressure</strong> (Ch. 10, "Manifold Pressure Indicator")</summary>

- The preferred instrument for measuring manifold pressure on reciprocating engines records the pressure as an **absolute pressure** reading — atmospheric pressure **plus** the pressure in the intake manifold — in **inches of mercury ("Hg)**.
- Before starting, observe the manifold pressure gauge: with the engine not running it should read approximately **atmospheric (barometric) pressure** — about **30 "Hg at sea level**, less at higher fields (from "Engine Starting").
- The chapter's example dial: **green arc from 35 "Hg to 44 "Hg**; the **red line at 49 "Hg** shows the manifold pressure recommended for takeoff — this pressure **should not be exceeded**.
- Manifold pressure is one of the two relative measures of the power check: power **input** is measured by manifold pressure, power **output** by rpm or torque (units 2.15–2.16).

</details>

<details>
<summary><strong>2.10 — Tachometer — reciprocating: hundreds, arcs, overspeed</strong> (Ch. 10, "Tachometer Indicator")</summary>

- The tachometer for reciprocating engines shows **engine crankshaft rpm**. The system used for testing the engine is the same as the system in the aircraft installation.
- It is calibrated **in hundreds**, with graduations at every 100-rpm interval; the chapter's example dial starts at 0 and goes to 35 — that is, **3,500 rpm**. The **green arc** shows the permissible operating rpm range; the **red line** shows the maximum rpm permissible during takeoff — any rpm beyond it is an **overspeed** condition.
- Turbine engines use **percent rpm** indicators instead (unit 2.20), because of the high rpm at which they operate.

</details>

<details>
<summary><strong>2.11 — CHT indicator: thermocouple, hottest cylinder, the arcs</strong> (Ch. 10, "Cylinder Head Temperature Indicator")</summary>

- During test procedures, the cylinder head temperatures of **various cylinders** are tested: thermocouples are connected to several cylinders and, by a **selector switch**, any cylinder head temperature can be shown on the indicator.
- Installed in the aircraft, there is sometimes only **one thermocouple lead and indicator per engine**. The gauge is connected to a thermocouple attached to the cylinder that tests show to be the **hottest** on that engine in that installation — placed in a special **gasket under a rear spark plug**, or in a special **well** in the top or rear of the cylinder head.
- The recorded temperature is only a **reference or control temperature**: kept within its limits, the temperatures inside the cylinder dome, exhaust valve, and piston are within a satisfactory range. But the single thermocouple gives evidence of **general** engine temperature only — a condition such as **detonation is not indicated unless it occurs in the cylinder that carries the thermocouple**.
- The CHT gauge is a **dual gauge** (two separate temperature scales in one case), calibrated in increments of **10°**, with numerals at 0°, 100°, 200°, and 300°. The chapter's example markings: the **blue arc** is the range where operation is permitted in **auto-lean** — bottom **100 °C** (minimum desired for efficient flight operation), top **230 °C** (move the mixture to **auto-rich**); the **green arc** is the auto-rich range, its top **248 °C** being **maximum continuous power** — operation above it is **time-limited (usually 5 to 15 minutes)**; the **red line** is the maximum permissible temperature, **260 °C**.
- How the thermocouple itself works — two dissimilar metals producing a voltage — is Chapter 6's passage (P06, unit 2.48); this chapter uses the instrument, Chapter 6 explains the sensor.

</details>

<details>
<summary><strong>2.12 — Torquemeter: helical gear, oil pressure, transducer</strong> (Ch. 10, "Torquemeter")</summary>

- The torquemeter indicates the **amount of torque being produced at the propeller shaft** — actual engine power output at various power settings.
- The mechanism: a **helical gear moves back and forth as the torque on the propeller shaft varies**. The gear acts on a **piston**, which positions a **valve that meters oil pressure proportionally to the torque being produced**. The pressure change is converted by a **transducer** into an electrical signal and transmitted to the flight deck.
- Readouts: **foot-pounds of torque, percent of horsepower, or horsepower**. Earlier systems read out in **psi**, and the flight engineer converted that to the correct power setting. Some systems use **strain gauges** attached to the ring gear to provide an electrical signal directly to the readout.

</details>

<details>
<summary><strong>2.13 — Warning systems: the low-pressure lights</strong> (Ch. 10, "Warning Systems")</summary>

- Many miscellaneous gauges and devices indicate only that a system is **functioning or has failed to function**. On some aircraft, a **warning light illuminates when the fuel pressure or the oil pressure is low**.
- The warning channel is a **separate, simple device** from the indicating gauge — which is why a gauge and a warning light can disagree, and why the troubleshooting tables treat a **transmitter or indicator giving a false indication** as a defect of the indicating channel, to be checked and repaired or replaced (units 2.39 and 5).

</details>

<details>
<summary><strong>2.14 — Reading the instruments in operation: the nine limits</strong> (Ch. 10, "Engine Instruments" — Reciprocating Engine Operation)</summary>

- The term **engine instruments** usually includes all instruments required to measure and indicate the functioning of the powerplant, installed on the panel so all can be observed at one time. **Manifold pressure, rpm, engine temperature, oil temperature, CAT, and the air-fuel ratio** can be controlled by manipulating the flight deck controls — coordinating the controls with the readings protects against exceeding operating limits.
- Engine operation is usually limited by specified operating ranges of: **(1)** crankshaft speed (rpm) · **(2)** manifold pressure · **(3)** cylinder head temperature · **(4)** CAT · **(5)** oil temperature · **(6)** oil pressure · **(7)** fuel pressure · **(8)** fuel-flow meter · **(9)** air-fuel mixture setting.
- Two instrument rules from warm-up: oil pressure should be indicated **within 30 seconds** after the start; if it is not up to or above normal **within 1 minute**, **shut the engine down**. Cylinder head or coolant temperatures are observed continually against their maximum allowable limit.
- The chapter's standing caution: the procedures, pressures, temperatures, and rpm it shows are **for illustration** — for a specific engine model, consult the applicable instructions.

</details>

<details>
<summary><strong>2.15 — The ground check: input measured against output</strong> (Ch. 10, "Ground Check")</summary>

- The ground check evaluates the functioning of the engine by **comparing power input, as measured by manifold pressure, with power output, as measured by rpm or torque**.
- Why it exists: an engine may be capable of producing a prescribed power — even rated takeoff — and **still not be functioning properly**. Only by comparing the manifold pressure required during the check against a **known standard** is an unsuitable condition disclosed. The magneto check alone can also fail to show shortcomings.
- The check is made after the engine is thoroughly warm, by ear, by visual inspection, and by **proper interpretation of instrument readings**, control movements, and switch reactions.

</details>

<details>
<summary><strong>2.16 — The power check and records: performance compared with a standard</strong> (Ch. 10, "Power Check" / engine-troubleshooting introduction)</summary>

- Having relative measures of power input and power output, engine condition is determined by **comparing the manifold pressure required to produce a given rpm** with the manifold pressure required to produce the same rpm when the engine (or an identical powerplant) was known to be in top operating condition.
- The chapter's worked example: with the propeller control set for takeoff rpm, an engine requires **32 inches** of manifold pressure to turn **2,200 rpm** at the ignition check; on previous checks it required only **30 inches** at the same station and under similar atmospheric conditions. More input for the same output means something is wrong — a good chance one cylinder has a malfunction.
- There are several standards for comparison: an engine's performance can be compared with **its own past performance, provided adequate records are kept**; or with other engines on the same aircraft, or aircraft with identical installations.
- The same records doctrine appears in compression testing: **records of previous compression checks help in determining progressive wear conditions** and in establishing the necessary maintenance actions.
- This is the workbook's *comparison* doctrine — the ancestor of trend monitoring. The formal condition-monitoring programme itself is written in **Chapter 8** and belongs to **P09** (flag N-2, unit 2.42).

</details>

<details>
<summary><strong>2.17 — Engine ratings; why exhaust temperature tracks turbine inlet temperature</strong> (Ch. 10, "Engine Ratings")</summary>

- The **flat rating** of a turbine engine is the thrust performance **guaranteed by the manufacturer for a new engine** under specific operating conditions — takeoff, maximum continuous, climb, and cruise power settings.
- The physics that makes EGT the master temperature: **turbine inlet temperature is proportional to the energy available to turn the turbine** — the hotter the gases entering the turbine section, the more power is available to turn the turbine wheel. **Exhaust temperature is proportional to turbine inlet temperature**, wherever on the engine the exhaust temperature is taken for the flight deck reading.
- So a higher EGT corresponds to more energy to the turbine to turn the compressor faster — which works only until the temperature reaches the point where the **turbine inlet guide vanes start to be damaged**. EGT must be held or lowered to give a prolonged hot section life while still providing the thrust to meet certification requirements.
- Older engines used **water injection** to increase takeoff thrust ("wet" thrust — the maximum allowable for takeoff): the rating was set with the throttle in terms of a predetermined turbine discharge pressure or **engine pressure ratio** for the prevailing ambient conditions; restricted to takeoff, time-limited, with an altitude limitation (the water-injection system itself is R-TC06's topic; the *setting by EPR* is this unit's point).

</details>

<details>
<summary><strong>2.18 — EPR — engine pressure ratio: Pt7 over Pt2</strong> (Ch. 10, "Engine Pressure Ratio Indicator")</summary>

- **Engine pressure ratio (EPR)** is an **indication of the thrust being developed by a turbofan engine**, used to **set power for takeoff** on many types of aircraft.
- It is instrumented by **total pressure pickups in the engine inlet (Pt2)** and **in the turbine exhaust (Pt7)**. The reading is displayed on the flight deck by the **EPR gauge**, which is used in making engine power settings. As the thrust-setting curve's axis states it: **EPR = Pt7 / Pt2** — turbine discharge total pressure divided by inlet total pressure.
- EPR is also the reference against which other readings are judged in the troubleshooting tables: an EPR **indication error** (leaking pressure line, misaligned or cracked discharge probe, carbon in the line or restrictor orifices, inaccurate transmitter or indicator) shows up as rpm, EGT, and fuel flow **all wrong together** for the EPR set (unit 2.39).

</details>

<details>
<summary><strong>2.19 — Torquemeter on turboprops: why EPR is not used; calibration duty</strong> (Ch. 10, "Torquemeter (Turboprop Engines)" / "Turboprop Operation")</summary>

- Only **10 to 15 percent** of a turboprop's thrust comes from the jet thrust exiting the exhaust — so **engine pressure ratio is not used** as an indicator of the power produced by a turboprop engine.
- Turboprops are fitted with a **torquemeter** that measures the torque applied to a shaft turned by the gas generator and power turbines — the same oil-pressure mechanism as unit 2.12: engine oil pressure metered through a valve controlled by a **helical ring gear** that moves in response to the applied torque, with a **transducer** converting the oil pressure into an electrical signal for the flight deck instrument. The readout is normally in **lb/ft of torque, or percent horsepower**.
- The torquemeter is **very important because it is used to set power settings** — and for that reason it **must be calibrated at intervals** to assure its accuracy.
- In turboprop operation, torquemeters indicate **only the power being supplied to the propeller — not the equivalent shaft horsepower**; but torquemeter pressure is approximately proportional to total power output, so it is used as a measure of engine performance. The torquemeter pressure reading during the takeoff engine check is an important value, computed (like the turbojet's) against the ambient air temperature and barometric pressure prevailing at the time.

</details>

<details>
<summary><strong>2.20 — Turbine tachometers: percent rpm, N1 and N2</strong> (Ch. 10, "Tachometer")</summary>

- Gas turbine engine speeds are the rpm of the **compressor/turbine combination of each rotating spool**. Most turbofan engines have **two or more spools** — compressor and turbine sections that turn **independently at different speeds**.
- Tachometers are usually calibrated in **percent rpm**, so various types of engines can be operated on the same basis of comparison — and because turbine speeds are very high, the large rpm numbers would be confusing. The **100 percent** position is the highest rpm at which the engine can operate.
- Turbofan engines with two spools, high-pressure and low-pressure, are generally referred to as **N1 (low-pressure spool)** and **N2 (high-pressure spool)**, **each with its own indicator**. The main purpose of the tachometer is to **monitor rpm under normal conditions, during an engine start, and to indicate an overspeed condition** if one occurs.
- Related, from the reciprocating section: **rotorcraft use two synchronous tachometers** (engine and rotor).

</details>

<details>
<summary><strong>2.21 — The EGT family: EGT, TIT, TGT, ITT, TOT — one relative temperature</strong> (Ch. 10, "Exhaust Gas Temperature Indicator (EGT)")</summary>

- **Exhaust gas temperature (EGT), turbine inlet temperature (TIT), turbine gas temperature (TGT), interstage turbine temperature (ITT), and turbine outlet temperature (TOT)** are all **relative temperatures** used to monitor the temperature of the exhaust gases entering the **first stage turbine inlet guide vanes**. They are taken at **different locations** on the engine (each engine has one location), but all are relative to the temperature of the gases entering those vanes.
- **Temperature is an engine operating limit.** It monitors the **mechanical integrity of the turbines** and checks engine operating conditions. The temperature of the gases entering the first stage inlet guide vanes is **the most critical of all the engine variables** — but it is **impractical to measure turbine inlet temperature** in most engines, especially large ones.
- So thermocouples are inserted at the **turbine discharge**, where the temperature — much lower than at the inlet — provides a **relative indication** of the inlet temperature and **surveillance over the engine's internal operating conditions**.
- **Several thermocouples** are used, spaced at intervals **around the perimeter of the engine exhaust duct** near the turbine exit, connected in a **parallel harness**; the EGT indicator on the flight deck shows the **average temperature** measured by the individual thermocouples.

</details>

<details>
<summary><strong>2.22 — Turbine fuel-flow indicator: pounds per hour</strong> (Ch. 10, "Fuel-Flow Indicator")</summary>

- Fuel-flow instruments indicate the fuel flow in **pounds per hour (lb/hr)** from the engine fuel control. Turbine aircraft measure fuel flow in **pounds instead of gallons because fuel weight is a major factor** in the aerodynamics of large turbine aircraft.
- Fuel flow is of interest in **monitoring fuel consumption** and **checking engine performance** — it is one of the parameters read together in the engine checks (unit 2.24) and one of the signatures in the troubleshooting tables (unit 2.39).

</details>

<details>
<summary><strong>2.23 — Turbine oil pressure & oil temperature indicators</strong> (Ch. 10, "Engine Oil Pressure Indicator" / "Engine Oil Temperature Indicator")</summary>

- **Oil pressure:** to guard against engine failure from inadequate lubrication and cooling, the oil supply to critical areas must be monitored. The oil pressure indicator usually shows the **engine oil pump discharge pressure**.
- **Oil temperature:** the ability of the oil to lubricate and cool depends on its temperature as well as the amount supplied. An **oil inlet temperature indicator** is frequently provided, showing the temperature of the oil **as it enters the oil pressure pump**; oil inlet temperature is also an indication of the **proper operation of the engine oil cooler**.

</details>

<details>
<summary><strong>2.24 — Engine checks: observed values against known-correct values</strong> (Ch. 10, "Engine Checks")</summary>

- Checking turbofan engines for proper operation consists primarily of **reading the engine instruments and comparing the observed values with those known to be correct** for any given engine operating condition.
- After start, once idle rpm is attained and the readings have stabilized, check the engine at idling speed: the **oil pressure indicator, tachometer, and exhaust gas temperature** readings are compared with the **allowable ranges**.
- During the start itself, monitor the **tachometer, the oil pressure, and the exhaust gas temperature**; a successful start is noted first by a **rise in exhaust gas temperature**. (The start procedures themselves are P05's; the *instrument watch* is this sheet's.)

</details>

<details>
<summary><strong>2.25 — Checking takeoff thrust: the predicted EPR</strong> (Ch. 10, "Checking Takeoff Thrust")</summary>

- Takeoff thrust is checked by **adjusting the throttle to obtain a single, predicted reading on the engine pressure ratio indicator**. The EPR value that represents takeoff thrust **for the prevailing ambient atmospheric conditions** is calculated from a **takeoff thrust setting curve** — or, on newer aircraft, is a function of the **onboard computer**.
- The curve was computed for **static conditions**: for all precise thrust checking, the aircraft should be **stationary** with stable engine operation established. If thrust must be calculated during an engine **trim check**, turbine discharge pressure (Pt7) is also shown on these curves (trimming procedure itself is covered in Chapter 2 — P04).
- If the engine develops the predicted thrust **and all the other engine instruments read within their proper ranges**, engine operation is considered satisfactory. **FADEC**-equipped engines also have means of checking the engine with the results displayed on the flight deck (unit 2.27).

</details>

<details>
<summary><strong>2.26 — Ambient conditions: field pressure, TAT, humidity</strong> (Ch. 10, "Ambient Conditions")</summary>

- Gas turbine engines are sensitive to compressor inlet air temperature and pressure, so care is needed to obtain the **correct values for the prevailing ambient conditions** when computing takeoff thrust.
- **(1)** The engine senses the air temperature and pressure **at the compressor inlet** — the actual air temperature just above the runway surface. When the aircraft is stationary, the pressure at the inlet is the **static field (true barometric) pressure — not** the barometric pressure corrected to sea level that towers report as the altimeter setting. On FADEC engines, the computer reads this information and sends it to the engine controls.
- **(2)** The temperature sensed is the **total air temperature (TAT)**, used by several onboard computers; the engine controls set the engine computers according to the TAT.
- **(3)** **Relative humidity**, which affects reciprocating engine power appreciably, has a **negligible effect** on turbine engine thrust, fuel flow, and rpm — it is not usually considered when computing thrust for takeoff or determining fuel flow and rpm for routine operation.

</details>

<details>
<summary><strong>2.27 — FADEC: monitored conditions, self-diagnostics, deck checking</strong> (Ch. 4, "FADEC System Description"; Ch. 10, "Checking Takeoff Thrust")</summary>

- A **FADEC** (here, the PowerLink system for reciprocating engines) is a solid-state digital electronic ignition and sequential port fuel injection system. It **continuously monitors and controls** ignition, timing, and fuel mixture/delivery/injection as an integrated control system — engines equipped with it require **neither magnetos nor manual mixture control**.
- What it monitors to do that: **crankshaft speed, top dead center position, induction manifold pressure, and induction air temperature**; it then automatically adjusts the fuel-to-air ratio and ignition timing for any given power setting. The control channels receive, across the low-voltage harness: **speed sensor** (engine speed and crank position), **fuel pressure sensors**, **manifold pressure sensors**, **manifold air temperature (MAT) sensors**, **CHT sensors**, and **EGT sensors** — all critical sensors **dually redundant**, with synthetic software default values if both of a pair fail.
- **EGT is measured after the burn to verify that the fuel-to-air ratio calculations were correct** for that combustion event; the computers can also vary fuel **per cylinder** to control both CHT and EGT.
- As a control device, the system performs **self-diagnostics** to determine overall system status and conveys this to the pilot by indicators on the **health status annunciator (HSA) panel**. On loss of primary aircraft-supplied power, the engine controls continue on a **secondary power source (SPS)**.
- On turbine aircraft, the same checking idea appears on the flight deck: **FADEC (computer) controls have means of checking the engine with the results displayed on the flight deck** (Chapter 10), and the FADEC computer reads inlet temperature and pressure and sends them to the engine controls (unit 2.26).

</details>

<details>
<summary><strong>2.28 — EICAS: two monitors, two computers, primary vs secondary</strong> (Ch. 4, "Engine Indicating & Crew Alerting System (EICAS)")</summary>

- An **engine indicating and crew alerting system (EICAS)** monitors the aircraft systems for the pilot. **All EICAS display engine, as well as airframe, parameters.** Traditional gauges are not used — other than a **standby combination engine gauge** in case of total system failure.
- Architecture: a **two-monitor, two-computer** system with a **display select panel**. Both monitors receive information from the same computer; the **second computer serves as a standby**. Digital and analog inputs from the engine and airframe systems are **continuously monitored**; caution and warning lights, as well as aural tones, are incorporated.
- **Top (primary) monitor:** full-time **primary engine parameters (EPR, N1, EGT)**, plus advisories and warnings. **Bottom monitor:** **secondary engine parameters** and non-engine system status — and, on the ground, **maintenance diagnosis**. Color coding is used, as well as message prioritizing.
- The display select panel lets the pilot choose which computer is actively supplying information, and controls the display of secondary information on the lower monitor. The EICAS schematic (Figure 4-29) shows the engine sensor set feeding it: **N1, N2, N3, EPR, EGT, fuel flow (FF), oil pressure, oil quantity, oil temperature, vibration**, alongside airframe system sensors.

</details>

<details>
<summary><strong>2.29 — EICAS recording: failure events recorded for maintenance</strong> (Ch. 4, idem)</summary>

- EICAS has a unique feature: it **automatically records the parameters of a failure event**, to be regarded afterwards by **maintenance personnel**.
- A pilot who suspects a problem during flight can press the **event record button** on the display select panel; this also records the parameters for that flight period, to be studied later by maintenance.
- Hydraulic, electrical, environmental, performance, and APU data are examples of what may be recorded.
- This automatic event recording — together with the power check's records doctrine (unit 2.16) — is the *recording* leg of this sheet inside its listed workbook. (Continuous parameter *trend* programmes are Chapter 8 → P09; flag N-2.)

</details>

<details>
<summary><strong>2.30 — BITE and the maintenance panel</strong> (Ch. 4, idem)</summary>

- **EICAS uses BITE for systems and components.** The book's glossary expands it: **BITE — built-in test equipment: a troubleshooting system installed in many modern electronic equipment.** The EICAS figure set shows a **BITE test switch for a self-test routine** on the maintenance display.
- A **maintenance panel** is included for technicians: from this panel, **when the aircraft is on the ground**, push-button switches display information pertinent to various systems **for analysis**. The lower monitor serves the same purpose (unit 2.28).
- Chapter 9 shows the same pattern in another system — BITE performs a test of the engine fire detection system when the system first gets power, after a power interrupt, and every 5 minutes of operation (that system belongs to P10; the *pattern* — built-in test running automatically and on demand — is the shared doctrine).

</details>

<details>
<summary><strong>2.31 — The turbine engine analyzer (jetcal): what it is, what it checks</strong> (Ch. 10, "Turbine Engine Calibration & Testing" / "Turbine Engine Analyzer Uses")</summary>

- Why calibration matters, in the chapter's own framing: some of the most important factors affecting turbine engine life are **EGT, engine cycles (a cycle is generally a takeoff and a landing), and engine speed**. **Excess EGT of a few degrees reduces turbine component life**; low EGT materially reduces efficiency and thrust. Since the EGT temperature is *set by the EGT temperature gauge*, **it is imperative that the gauge is accurate**. Excessive engine speed can cause premature wear and, if extreme, engine failure.
- The **jetcal analyzer** is one older type of calibration test unit: a **portable** instrument whose major components are the **thermocouple, rpm, EGT indicator, resistance, and insulation check circuits**, plus the potentiometer, temperature regulators, meters, switches, and the cables, probes, and adapters for all tests. Many analyzer types exist — including **onboard systems that use computers** to test aircraft systems.
- Most analyzers may be used to: **(1)** functionally check the aircraft EGT system for error, **without running the engine or disconnecting the wiring** · **(2)** check **individual thermocouples** before placement in a parallel harness · **(3)** check each engine thermocouple in a parallel harness for **continuity** · **(4)** check the thermocouples and parallel harness for **accuracy** · **(5)** check the **resistance** of the EGT circuit · **(6)** check the **insulation** of the EGT circuit for shorts to ground or shorts between leads · **(7)** check **EGT indicators**, in or out of the aircraft, for error · **(8)** determine **engine rpm accuracy** during engine testing — which includes checking and troubleshooting the aircraft tachometer system · **(9)** establish the proper **relationship between EGT and engine rpm** during engine run-up.

</details>

<details>
<summary><strong>2.32 — Analyzer safety precautions</strong> (Ch. 10, "Analyzer Safety Precautions")</summary>

- **Never use a voltammeter to check the potentiometer for continuity** — it damages the galvanometer and the standard battery cell.
- **Check the thermocouple harness before engine run-up**: the circuit must be correct before the thermocouples can be used for true EGT pickup.
- **Ground the jetcal analyzer when using an AC power supply**: wire-wound coil equipment on AC power carries an induced voltage on its case that can shock the operator (not apparent in dry weather; on damp days it discharges) — ground it with the pigtail lead in the power inlet cable.
- **Use heater probes designed for the engine being tested**: temperature gradients are critical in heater probe design, and each type of aircraft thermocouple has its own specially designed probe. **Never modify** heater probes to test other types.
- **Do not leave heater probe assemblies in the exhaust nozzle during engine run-up.**
- **Never allow the heater probes to go over 900 °C (1,652 °F)** — exceeding it damages the analyzer and the probe assemblies.

</details>

<details>
<summary><strong>2.33 — Continuity check of the EGT circuit: the hot probe test</strong> (Ch. 10, "Continuity Check of Aircraft EGT Circuit")</summary>

- Purpose: to eliminate any error caused by **one or more inoperative aircraft thermocouples**.
- Method: heat one heater probe to **between 500 and 700 °C** and place the hot probe over **each of the aircraft thermocouples, one at a time**. The EGT indicator **must show a temperature rise** as each thermocouple is checked.
- The parallel-circuit catch: when large numbers (**eight or more**) of thermocouples are used in the harness, a rise is difficult to see on the aircraft instrument because of the electrical characteristics of a parallel circuit. Then the indication of the aircraft thermocouples is read on the **potentiometer of the analyzer**, using the check cable and the necessary adapter.

</details>

<details>
<summary><strong>2.34 — Functional check and EGT indicator check: the tolerance rule</strong> (Ch. 10, "Functional Check of Aircraft EGT Circuit" / "EGT Indicator Check")</summary>

- **Functional check:** the engine thermocouples are heated **in the exhaust nozzle or turbine section** to the **engine test temperature** — the analyzer has a specific degree of accuracy at the test temperature, which is usually the **maximum operating temperature** of the turbine engine (each engine's maximum is in its technical instructions). The heat is supplied by heater probes; the aircraft thermocouples register on the **aircraft EGT indicator**, while the thermocouples embedded in the heater probes — completely isolated from the aircraft system — register the same temperature on the **analyzer**.
- **The tolerance rule (both checks):** the temperature registered on the aircraft EGT indicator should be **within the specified tolerance** of the aircraft system and the analyzer reading. **When the temperature difference exceeds the allowable tolerance, troubleshoot the aircraft system.**
- **Indicator check:** the EGT indicator is tested **removed from the panel** and disconnected from the aircraft circuit leads, connected to the analyzer by the instrument cable and adapter leads, in its normal operating position. **No correction for ambient temperature is required** — both the EGT indicator and the analyzer are **temperature compensated**.

</details>

<details>
<summary><strong>2.35 — Resistance & insulation checks: why harness resistance is held tight</strong> (Ch. 10, "Resistance & Insulation Check")</summary>

- The thermocouple harness **continuity** is checked while the EGT system is being checked functionally. The **resistance of the thermocouple harness is held to very close tolerances**, because **a change in resistance changes the amount of current flow in the circuit — and a change of resistance gives erroneous temperature readings**.
- The dangerous direction (from "Resistance of Circuit Out of Tolerance"): a **high-resistance condition gives a LOW indication** on the aircraft EGT indicator — the engine is operating with **excess temperature while the indicator reads low**. It is important to check and correct this condition.
- **Insulation** errors — shorts to ground and shorts between leads — are found with the insulation check using an ohmmeter; resistance values from **zero to 550,000 ohms** can be read by selecting the proper range.
- A grounded thermocouple in the parallel harness is the hidden version of the same fault: the current from the grounded thermocouple **can leak off and never be shown on the indicator** — found by the insulation resistance check (unit 2.37).

</details>

<details>
<summary><strong>2.36 — Tachometer check: ±0.1 percent; the magnetic pickup</strong> (Ch. 10, "Tachometer Check")</summary>

- To read engine speed with an accuracy of **±0.1 percent** during an engine run, the **frequency of the tachometer-generator** (older style) is measured by the rpm check analyzer. The rpm check circuit's scale is calibrated in **percent rpm**, to correspond with the aircraft tachometer indicator, which also reads in percent rpm; the two are connected **in parallel** and both indicate during run-up, so their readings can be compared.
- Many newer engines use a **magnetic pickup that counts passing gear teeth edges**, seen electrically as **pulses** of electrical power; counting the pulses gives the rpm of the shaft. This type of system requires little maintenance, other than **setting the clearance between the gear teeth and the magnetic pickup**.

</details>

<details>
<summary><strong>2.37 — Troubleshooting the EGT system: the six troubles</strong> (Ch. 10, "Troubleshooting EGT System")</summary>

- An appropriate analyzer is used to test and troubleshoot the aircraft thermocouple system **at the first indication of trouble, or during periodic maintenance checks**. The analyzer's test circuits isolate these troubles:
- **(1) One or more inoperative thermocouples in the engine parallel harness** — a broken lead wire in the harness, or a short to ground (whose current leaks off and is never shown; found by the insulation resistance check).
- **(2) Engine thermocouples out of calibration** — thermocouples subjected for a period of time to **oxidizing atmospheres** (as in turbine engines) **drift appreciably from their original calibration**. On parallel harnesses where individual thermocouples can be removed, they can be bench-checked with one heater probe against the manufacturer's tolerances.
- **(3) EGT circuit error** — found by comparing the aircraft EGT indicator reading with the analyzer temperature reading.
- **(4) Resistance of circuit out of tolerance** — the high-resistance → low-indication trap of unit 2.35.
- **(5) Shorts to ground** and **(6) shorts between leads** — found by the insulation check (unit 2.35).

</details>

<details>
<summary><strong>2.38 — Troubleshooting the tachometer system: two readings compared</strong> (Ch. 10, "Troubleshooting Aircraft Tachometer System")</summary>

- A function of the rpm check is **troubleshooting the aircraft tachometer system**: the analyzer's rpm check circuit reads engine speed during run-up with an accuracy of **±0.1 percent**, connected to the aircraft tachometer circuit so the two circuits are classed as one **parallel circuit** and both systems can be read **simultaneously**.
- If the difference between the aircraft tachometer indicator and the analyzer rpm check circuit **exceeds the tolerance** prescribed in the applicable technical instructions, **the engine must be stopped and the trouble located and corrected**.

</details>

<details>
<summary><strong>2.39 — Troubleshooting tables: the instrument signatures</strong> (Ch. 10, Figures 10-75 and 10-76)</summary>

- The troubleshooting introduction names the fault families to isolate — and **instrumentation is one of the five**: ignition · fuel-metering · induction · power section · **instrumentation**.
- **EPR indication has a HIGH reading error** → engine has **low rpm, low EGT, and low fuel flow** when set to the expected EPR. Causes: inlet pressure line leaking. Action: check the line from probe to transmitter for leaks; check the EPR transmitter and indicator for accuracy.
- **EPR indication has a LOW reading error** → engine has **high rpm, high EGT, and high fuel flow** at the expected EPR. Causes: misaligned or cracked turbine discharge probe · leak in the turbine discharge pressure line · inaccurate EPR transmitter or indicator · **carbon particles collected in the turbine discharge pressure line or restrictor orifices**.
- **High EGT, low rpm, high fuel flow at ALL EPR settings** → possible turbine damage and/or loss of turbine efficiency (confirm by coast-down time and noise, and visual inspection of the turbine area). But: **if only EGT is high and the other parameters are normal, the problem may be thermocouple leads or instrument** — re-calibrate the EGT instrumentation.
- **Higher-than-normal EGT in takeoff, climb, and cruise, with rpm and fuel flow also higher** → bleed-air valve malfunction, or the **turbine discharge pressure probe or line to the transmitter leaking**.
- **High EGT at target EPR for takeoff** → engine **out of trim**: check the engine with the **jetcal**; re-trim as required.
- **No change in power setting parameters, but oil temperature high** → engine main bearings: check scavenge oil filters and magnetic plugs.
- **Vibration at high rpm and fuel flow, compared at constant EPR** → damage in the compressor section. **Vibration throughout the rpm range**, worse at cruise or idle → an engine-mounted accessory (constant-speed drive, generator, hydraulic pump).
- Turboprop table: **"Vibration indication high"** → vibration pickup or vibration meter malfunction: **calibrate the vibration meter**, run the engine and increase power gradually, observe the indicator — if the pickup proves at fault, replace it; if high vibration remains, remove the power unit for overhaul. And: **oil pressure drops off severely** can be the **oil pressure transmitter or indicator giving a false indication** — check the transmitter or indicator and repair or replace if necessary.

</details>

<details>
<summary><strong>2.40 — DC generators: three windings, three regulation behaviours</strong> (Ch. 4, "Types of DC Generators")</summary>

- Engine-driven **DC generators** charge the aircraft battery and supply power to all electrical equipment in use — the source behind the aircraft's electrical instruments. There are **three types**, named by how the field winding connects to the armature and the external circuit: **series wound**, **parallel (shunt) wound**, and **series-parallel (compound) wound**.
- **Series wound:** the field winding is in series with the external circuit. Voltage regulation under changing load is **very poor** — more load current means more induced EMF and higher output voltage; less load, lower voltage. Because of this poor regulation, the series generator is **never employed as an airplane generator**.
- **Shunt (parallel) wound:** the field winding is in parallel with the external circuit. Any **increase in load causes a decrease in output voltage**; a decrease in load raises it — because all the external current passes only through the armature winding, not the field. Output is controlled by a **rheostat in series with the field windings** (in the aircraft, replaced by an automatic voltage regulator): more field resistance → less field current → less generated voltage.
- **Compound wound:** two field windings, one in series and one in parallel — it takes advantage of both characteristics, and its output is **relatively constant even with changes in load**.

</details>

<details>
<summary><strong>2.41 — Generator ratings, drive and coming-in speed; maintenance outline</strong> (Ch. 4, "Generator Ratings" / "DC Generator Maintenance")</summary>

- A DC generator is rated for **voltage and power output**. Aircraft generators are designed for approximately **14 or 28 volts** — the aircraft system runs at one of these two values, set by the battery (12 or 24 volts fully charged), and the generator's output must be **slightly higher than the battery voltage**. The power rating is the **maximum number of amperes the generator can safely supply**; rating and performance data are stamped on the **nameplate** — when replacing a generator, choose one of the proper ratings.
- **Rotation** is clockwise or counterclockwise **as viewed from the driven end**, and may be stamped on the data plate: a generator with the wrong rotation reverses the polarity of the output voltage. The drive is usually geared to turn the generator between **1⅛ and 1½ times the engine crankshaft speed**; the speed at which the generator begins to produce its normal voltage — the **"coming in" speed** — is usually about **1,500 rpm**.
- Maintenance outline (familiarization; the manufacturer's instructions govern): security of mounting · condition of electrical connections · dirt and oil in the generator (oil present → check engine oil seals; blow dirt out with compressed air) · condition of brushes · generator operation · voltage regulator operation. Brush sparking quickly reduces the effective brush area on the commutator; brushes are seated with **extra-fine 000 sandpaper** pulled in the direction of rotation — **never emery cloth**, whose conductive material causes arcing — and brush spring pressure is checked with a spring scale graduated in ounces. (The electrical *system* depth behind this outline is C10/V07 territory — flag N-3.)

</details>

<details>
<summary><strong>2.42 — Trend monitoring — gap flagged, not taught here</strong> (boundary note; flag N-2)</summary>

- The listing's title for this sheet includes **"Trend Monitoring"**, and the workbook does teach the doctrine — but **not in this sheet's chapters**. The passage is in **Chapter 8, "Engine Removal & Replacement"**, under **"Turbine Engine Condition Monitoring Programs"**: turbine engines monitored by a condition programme — also called **trend analysis performance monitoring** — in which certain engine parameters are monitored daily and watched for trend shifts that warn of serious internal deterioration.
- Chapter 8 is assigned by the listing (§6.3) to **P09** (Engine Inspection, Removal, Installation & Operation), so the trend doctrine will be taught **there**, with its own confrontation. This sheet records the boundary and teaches only what Chapters 10 and 4 actually carry: **recording** (EICAS failure-event recording, unit 2.29; BITE and fault data, unit 2.30) and **comparison against records and standards** (units 2.15, 2.16, 2.24) — the practices trend monitoring is built from, without the programme itself.
- Two bank items in this wave's perimeter test the trend doctrine directly (PP-400-014, PP-400-016); the confrontation report grounds them in Chapter 8 and proposes **cross-wave [P09] legs** for them — no [P07] leg, because the traceability follows the chapter that grounds the fact (precedents: PP-330-008/009, wave 29; PP-350-005, this wave).

</details>

---

## 3. Formulas & worked numbers — every value from Chapters 10 and 4

| Quantity / rule | Value (workbook) | Where it applies |
|---|---|---|
| EPR definition | **EPR = Pt7 / Pt2** (turbine discharge total pressure ÷ inlet total pressure) | Turbofan thrust setting (Fig. 10-74 axis; "Engine Pressure Ratio Indicator") |
| CAT example markings | yellow **−10 to +15 °C** (icing) · green **+15 to +40 °C** · red line **40 °C** | CAT gauge (Fig. 10-35) |
| Fuel pressure, example dial | red line **2 psi** min · green **2–9 psi** · red line **9 psi** max | Carburetor-inlet fuel pressure (Fig. 10-36) |
| Fuel pressure, fuel injection systems | min ≈ **10 psi** · max generally **25 psi** | Injection installations |
| Oil pressure, example dial | lower red **25 psi** · green **60–85 psi** · red **100 psi** | Reciprocating oil pressure (Fig. 10-36) |
| Oil pressure after start | indicated within **30 s**; normal within **1 min** or shut down | Warm-up instrument watch |
| Oil temperature, example markings | green from **25 °F** · desired below **245 °F** · red **245 °F** max | Reciprocating oil temperature |
| Manifold pressure, engine off | ≈ **30 "Hg** at sea level (barometric) | Pre-start gauge check |
| Manifold pressure, example dial | green **35–44 "Hg** · red line **49 "Hg** (takeoff) | MAP gauge (Fig. 10-37) |
| Tachometer, reciprocating example | 0–35 × 100 = **3,500 rpm** full scale | Tachometer (Fig. 10-38) |
| CHT gauge calibration | increments of **10°**; numerals at **0/100/200/300** | CHT gauge (Fig. 10-39) |
| CHT example arcs | blue (auto-lean) **100–230 °C** · green top **248 °C** max continuous · red line **260 °C**; above 248 °C limited to **5–15 min** | CHT limits |
| Power check worked example | **32 "Hg** now vs **30 "Hg** previously for **2,200 rpm** → deterioration suspected | Power check comparison |
| Turboprop jet thrust share | only **10–15%** of total thrust | Why EPR is not used on turboprops |
| EGT analyzer continuity probe | heated to **500–700 °C** | Continuity check |
| Parallel harness reading difficulty | **8 or more** thermocouples → read on the analyzer potentiometer | Continuity check |
| Heater probe absolute limit | never over **900 °C (1,652 °F)** | Analyzer safety |
| Tachometer check accuracy | **±0.1 percent** | Rpm check circuit |
| Insulation check ohmmeter range | **0 to 550,000 ohms** | Insulation check |
| EGT life sensitivity | excess EGT of **a few degrees** reduces turbine component life | Calibration doctrine |
| Generator system voltages | **14 or 28 V** (battery 12 or 24 V; generator slightly higher) | DC generator ratings |
| Generator drive gearing | **1⅛ to 1½ ×** engine crankshaft speed | Generator drive |
| Generator coming-in speed | ≈ **1,500 rpm** | Generator ratings |

---

## 4. One-screen summary

- **Engine instruments** measure and indicate the powerplant's functioning — the chapter's basic ten: CAT, fuel pressure, fuel-flow, manifold pressure, oil temperature, oil pressure, tachometer, EGT, CHT, torquemeter. Markings are one language for all: **red line** = dangerous point, **red arc** = dangerous range (pass through, never operate in), **yellow** = caution, **green** = normal/safe, **white slippage mark** = the glass has moved and every marking is suspect. Instruments are **inspected and calibrated periodically** — installed ones included.
- **Reciprocating set:** CAT (centigrade, dual; yellow −10/+15 °C is the icing band; read it before start and after shutdown) · fuel pressure in psi at the carburetor/injection inlet (injection ≈10–25 psi) · oil pressure at the pump's pressure side (no pressure = shut down now; oscillation = air in the lines) · oil temperature at inlet/outlet in the cell, inlet in the aircraft · fuel-flow by direct, pressure-based, or turbine-sensor meters (reciprocating in **gallons/hour**; light aircraft read flow off the pressure gauge) · manifold pressure as **absolute** pressure in "Hg (≈30 engine-off at sea level) · tachometer in **hundreds of rpm** · CHT from the **hottest cylinder's** thermocouple (blue auto-lean 100–230 °C, 248 °C max continuous, red 260 °C; one thermocouple cannot see detonation in another cylinder) · torquemeter = helical gear → piston → valve → **oil pressure proportional to torque** → transducer → ft-lb / % hp / hp.
- **Operation is reading:** nine limits (rpm, MAP, CHT, CAT, oil temp, oil pressure, fuel pressure, fuel-flow, mixture). The **ground check** compares input (MAP) with output (rpm/torque); the **power check** compares today's MAP-for-rpm with the engine's own recorded past — **adequate records** are what make the comparison possible.
- **Turbine set:** **EPR = Pt7/Pt2** sets turbofan takeoff power — checked by adjusting the throttle to a **single predicted EPR** from the thrust setting curve (static conditions, stationary aircraft) or the onboard computer, using **field barometric pressure** (not the altimeter setting) and TAT; humidity is negligible for turbines. Turboprops don't use EPR (jet thrust is only 10–15%) — they set power by **torquemeter**, which must be **calibrated at intervals** and reads propeller power only, not ESHP. Speeds are **percent rpm**: **N1 = low-pressure spool, N2 = high-pressure spool**, each with its own indicator.
- **Temperature is the master limit:** EGT/TIT/TGT/ITT/TOT are **relative** readings of the gas temperature at the first-stage inlet guide vanes — the most critical variable, impractical to measure directly, so **several thermocouples at the turbine discharge**, wired in parallel, feed an indicator that shows the **average**. Excess EGT of a few degrees cuts turbine life — so the indicating system itself must be provably accurate.
- **Recording & fault data (this sheet's chapters):** **EICAS** — two monitors, two computers, standby combination gauge — shows primary parameters (EPR, N1, EGT) full-time on top, secondary/status below, and **automatically records failure-event parameters** for maintenance (plus a pilot event-record button); **BITE** (built-in test equipment) self-tests systems and components, and the **maintenance panel** displays system information on the ground. **FADEC** monitors speed, TDC, manifold pressure and temperature, fuel pressure, CHT and EGT, verifies its fuel-to-air calculations with the measured EGT, and reports its health on the HSA panel.
- **Calibration & testing (the jetcal doctrine):** the analyzer functionally checks the EGT system **without running the engine**, checks thermocouples individually and in the harness, checks circuit **resistance** and **insulation**, checks indicators in or out of the aircraft, verifies **rpm accuracy**, and relates EGT to rpm on run-up. Safety: never a voltammeter on the potentiometer; ground the analyzer on AC power; probes are type-specific, never modified, never left in the exhaust, never over **900 °C**. Continuity: hot probe at **500–700 °C** over each thermocouple — the indicator must rise (8+ thermocouples: read the analyzer's potentiometer). The tolerance rule governs everything: **aircraft reading within the specified tolerance of the analyzer — if the difference exceeds it, troubleshoot the system.** Harness resistance is held to **very close tolerances** because resistance change = reading error, and the dangerous direction is **high resistance → low indication** (the engine runs hot while the gauge reads cool). Tachometer check: **±0.1%**, two systems in parallel read simultaneously; magnetic pickups count gear-teeth pulses — maintain the pickup clearance.
- **Troubleshooting signatures:** EPR error high → rpm/EGT/fuel flow all low at the set EPR (and vice versa); **only EGT high** with everything else normal → suspect **thermocouple leads or instrument** before the engine; high EGT at target EPR → out of trim (jetcal check, re-trim); vibration indication high → calibrate the meter and prove the pickup before removing the power unit. **Instrumentation is itself one of the five fault families.**
- **The electrical source (Chapter 4 slice):** DC generators — **series** (never used in aircraft: regulation too poor), **shunt** (voltage falls as load rises; field rheostat/regulator controls it), **compound** (relatively constant output) — rated **14/28 V**, amps on the nameplate, driven at **1⅛–1½×** crankshaft speed, coming in at ≈**1,500 rpm**. **Trend monitoring proper lives in Chapter 8 → P09 (flag N-2).**

---

## 5. Application & exam traps

*Built from the confronted bank's distractor patterns (PP-400 ×19 and the routed items) — every trap below is a wrong option the bank actually offers, answered from Chapters 10 and 4.*

1. **"What sends speed to the tachometer indicator?"** — A **tachometer-generator driven by the engine** (PP-400-001). The traps: a DC generator on the propeller, a Bourdon tube (pressure), a thermocouple (temperature). Chapter 10's tachometer check measures the **frequency of the tachometer-generator** — frequency, not voltage, is the speed signal (PP-400-002's trap is the voltmeter movement; and pulse counting is the *magnetic pickup* system of unit 2.36, not the classic generator system).
2. **"N1 and N2?"** — **N1 = low-pressure spool, N2 = high-pressure spool**, in percent of a reference rpm (PP-400-003). Oil pressure/temperature, fuel flow/EGT, torque/prop rpm are the traps — each has its own indication.
3. **"How does an EGT thermocouple produce its signal?"** — **Two dissimilar metals joined at the hot junction generate a small voltage proportional to temperature, with no external power** (PP-400-004). Resistance bulbs (powered) and gas-filled Bourdon tubes are other systems' principles; the infrared pyrometer is the exotic trap. (The alloy pair for turbine EGT is chromel/alumel — Chapter 9's sentence, see the confrontation report.)
4. **"Manifold pressure measures…?"** — The **absolute** pressure of the air/mixture in the intake manifold, in "Hg (PP-400-005). Not fuel pressure, not a differential, not turbocharger oil pressure. Engine off, it reads barometric — ≈30 "Hg at sea level.
5. **"Why remote oil pressure indication?"** — To keep the **hot, high-pressure oil line out of the cockpit** (PP-400-006): the direct gauge is plumbed to the panel (Chapter 10's test cell connects gauges by flexible lines, and the Bourdon gauge reads against cabin pressure); the chapter's direction — stated in Chapter 6 — is electrical transmitters and indicators replacing long fluid lines. "Bourdon tubes can't measure oil pressure" and "electric is always more accurate" are the traps.
6. **"Fuel flow indicator shows…?"** — The **rate of consumption** (lb/hr or gph) (PP-400-007). Quantity remaining is the quantity gauges' job; pressure is a different gauge; a totalizer is not the basic flow indication.
7. **"Gauge normal, warning light ON — first move?"** — The two are **separate channels**: check the warning light's **pressure switch and wiring**, and **verify actual pressure with a known-good gauge** before condemning the engine (PP-400-008). "The light is always right" / "warnings can be ignored" / "remove the engine first" are the traps — instrumentation is a fault family of its own (unit 2.39).
8. **"Torquemeter principle?"** — Torque at the shaft drives the sensing: in the chapter's system a **helical gear moves with the torque** and meters **oil pressure proportional to it** (PP-400-009's key states the underlying proportionality — shaft/gear deflection under load). Gearbox temperature, tooth counting (that's rpm), and fuel-flow conversion are the traps.
9. **"EPR is the ratio of…?"** — **Turbine discharge total pressure (Pt7) to inlet total pressure (Pt2)** (PP-400-010; PP-360-012). The inverted ratio (option A in both items) is the standing trap — it would read below 1 in normal operation.
10. **"BITE stands for…?"** — **Built-In Test Equipment** — the system tests itself (PP-400-012): EICAS uses BITE for systems and components, with a BITE test switch for the self-test routine. Backup power, injection timing, and thrust setting are the traps.
11. **"What does a central fault system give the mechanic?"** — **Recorded fault data and maintenance pages/panel displays that point at the suspect system** (PP-400-013, on Chapter 4's EICAS: failure-event recording + maintenance panel + lower maintenance display). It does not repair anything, and it does not stop faults from occurring.
12. **"N1 reads zero on a running engine?"** — The **indicating channel** has failed (generator, drive, wiring, or indicator) (PP-400-015): the LP spool cannot sit at zero on a running engine, and no other system switches the tachometer off. When indications and reality disagree, the chapter's troubleshooting method compares the aircraft system against a known standard (units 2.36–2.38).
13. **"Why are EGT/TIT limits so critical?"** — Exceeding turbine temperature limits, **even briefly, damages blades and vanes and shortens engine life** (PP-400-017): excess EGT of a few degrees reduces turbine component life, and the inlet guide vane temperature is the most critical variable of all. Thermocouple wear and gauge readability are the traps.
14. **"Torque fluctuating, everything else steady?"** — Suspect the **torque indicating channel** (sensor/pickup/wiring) (PP-400-018): real torque swings would move rpm, EGT, fuel flow, and aircraft performance together. The chapter's tables treat false indications as channel defects to be checked, not engine defects to be shut down over.
15. **"BITE says no fault, but the history shows exceedance flags?"** — The **flags are recorded data of real events** (PP-400-019): EICAS automatically records failure-event parameters for maintenance to review afterwards — recorded history is investigated (EGT sensing circuit: thermocouples, harness, leads), never deleted because a ground test passed.
16. **"TIT/EGT probes in parallel — why?"** — So the indicator receives **one averaged indication** that survives a partial malfunction (PP-350-006). Voltages adding up would be a *series* connection — the standing trap.
17. **"Before trimming, the mechanic must know…?"** — **Ambient temperature and field barometric pressure** (PP-380-025) — the two axes of the thrust setting curve (Figure 10-74). Humidity is the trap: negligible for turbine thrust, fuel flow, and rpm (unit 2.26).

---

## 6. Agency complements

- **TC (PP 36.0/40.0):** the 40.0 set (Powerplant Instrumentation, PP-400 ×19) is the sheet's spine and is **all draft** (flag F-1); the 36.0 anchor contributes the EPR and torquemeter duplicates (PP-360-012/013), confronted here as routed legs. The confrontation found the set's content overwhelmingly chapter-true (CONFERE 18 of 19 with verdict; see the confrontation report).
- **FAA (AMP):** the FAA bank carries its own powerplant-instrument items, which belong to the **FAA bank confrontation phase** (§9 of the listing), not to this wave's AME confrontation. The chapters are shared; the verdicts will be recorded there.
- **ANAC (GMP.10):** the ANAC GMP.10 set (engine instruments, in PT) exists in the bank and belongs to the **ANAC confrontation phase**. No ANAC verdict is recorded in this wave.
- **Cross-sheet boundaries:** thermocouple *sensor* doctrine (dissimilar metals, lead resistance, CHT construction) → **P06** (Chapter 6, units 2.13/2.14/2.48 there). **Trend monitoring programmes → P09** (Chapter 8; flag N-2). Engine fire detection indicating (thermocouple fire systems, their BITE) → **P10** (Chapter 9). Wiring practices and electrical system depth → **C10/V07** (flag N-3). Air-data and flight instruments (pitot-static, ADC, FMS, CVR) → **V01/V05/V06** (31B Chapters 10–11) — not engine instruments. FADEC *fuel scheduling* depth → **P04** (Chapter 2); this sheet takes FADEC as a monitoring/checking system only.

---

## 7. References & traceability

- **Primary sources:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant* (2023), **Chapter 10, "Engine Maintenance & Operation"** (indication blocks as listed in the Fonte workbook field) and **Chapter 4, "Engine Ignition & Electrical Systems"** (electrical part, engine-indication slice) — the project's official full PDF, read for this sheet. All citations are by document + chapter + section + paragraph (owner's citation standard, Dec 1, 2026) — never page numbers.
- **Bank confrontation:** `confronto-engine-instruments-indication.md` (this wave) — 25 items with verdict: **CONFERE 24 · DIVERGE 0 · SEM LASTRO 1**. Dossier candidates: **D-P07-01** (routine — SEM LASTRO ×1: PP-400-011) and **D-P07-02** (routine — reference reattribution/re-grounding ×6: PP-360-012, PP-360-013, PP-350-005, PP-350-006, PP-400-014, PP-400-016). **Zero CONTENT dossiers.** sheetIds **[P07]** proposed: new ×18 (PP-400 ×16 — all but 005/014/016; PP-350-006; PP-310-049) + append legs ×4 (PP-400-005 [P01→+P07], PP-360-012 and PP-360-013 [P02→+P07], PP-380-025 [P04→+P07]) + cross-wave legs **[P09]** ×2 proposed (PP-400-014, PP-400-016 — Chapter 8 ground) and **[P10]** ×1 proposed (PP-350-005 — Chapter 9 ground).
- **Routed in from earlier waves:** wave 25 (P01) sent PP-310-049 and PP-400-001/002; wave 26 (P02) sent PP-400-003/009/010/015/017/018 and registered the **PP-360-012 EPR re-grounding note** for this wave (executed in the confrontation: EPR is verbatim Chapter 10 doctrine — see D-P07-02); wave 27 (P03) sent PP-350-005 and PP-400-001; wave 28 (P04) sent PP-400-007/012/015; wave 30 (P06) sent PP-400-006/008. All are confronted here as P07's home wave.
- **Reverse coverage:** chapter blocks with **no AME-bank items** — CAT doctrine in full, the marking values of every example dial, warning-system detail, the analyzer safety precautions as questions, resistance/insulation check values, the tachometer-check tolerance, ambient-condition rules as questions, EICAS architecture detail, generator doctrine (no PP-400 item touches Chapter 4's generators). The sheet teaches them anyway (completeness law); the bank simply does not test them yet.
- **Three-review gate:**
  - *Technical fidelity* — every statement above traces to Chapter 10 or to Chapter 4's electrical part as read from the project's official PDF; the one topic the bank tests but these chapters do not carry is flagged (N-1), not taught; the trend boundary is flagged (N-2), not crossed; the wiring-practice half of Chapter 4 is flagged (N-3), not imported.
  - *Curricular* — scope, depth A/A/A · L2–3 and anchors match listing §4.1 exactly (TC PP 36.0/40.0 · FAA AMP · ANAC GMP.10; workbook FAA-H-8083-32B Ch. 10 + Ch. 4 electrical part per §4.1/§6.3); EASA withheld per §2.3.
  - *Examiner* — §5's traps are the bank's real distractor patterns (inverted EPR ratio, series-vs-parallel thermocouples, quantity-vs-flow, gauge-vs-warning channel logic, humidity as a turbine input, ESHP vs shaft power), each answered from the chapters.
  - **Gate verdict: PASS with flags F-1, N-1, N-2, N-3, N-4 carried.**
