# V01 — Instruments, Pitot-Static, Compass & Air Data

**Layer 1 — Avionics (Aviônica) · Class B · Depth A/A/A · L2–3**
**Curriculum anchors (listing §4.1): TC Airframe 28.0 / Avionics E · FAA AMA · ANAC CEL.11/AVI.04**

> **Fonte workbook:** FAA-H-8083-31B, *Aviation Maintenance Technician Handbook — Airframe*, **Chapter 10, "Aircraft Systems"** (the instrument-systems chapter) — read in full for this sheet, in the blocks that belong to V01 by the listing (§6.2: Ch. 10 → V01 + V05 + V06): instrument classification · pressure-measuring instruments and sensing mechanisms · pitot-static systems · the pitot-static flight instruments (altimeter, VSI, airspeed, Machmeter) · air data computers · magnetic compass family (direct, vertical, remote-indicating, flux-gate slaved gyro, solid-state magnetometers) · gyroscopic instruments and their power sources (vacuum, pressure, electric) · attitude / direction / turn instruments · instrument housings, panels, mounting and range markings · the maintenance blocks (altimeter tests, pitot-static maintenance & leak tests, magnetic compass maintenance & compensation, vacuum system maintenance). **Declared support (listing §4.1):** PHAK Ch. 8 (flight instruments) and FAA-H-8083-6 Ch. 7/8 (air data / magnetic heading, in `fontes-avionics/`) — the 8083-6 chapter PDFs are scanned images without a text layer and the PHAK is not in the local PDF corpus, so **no statement in this sheet rests on them** (flag F-2); they are named as the listing's support only. The chapter's autopilot / flight-director / EFIS-EICAS blocks belong to **V05/V04**, its recorder content to **V06**, and its tachometer/temperature depth to **P07** (flag N-2).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapter is in the Library (FAA-H-8083-31B) — study it there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2–3 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC anchor set AF-280 (Airframe 28.0) is **all draft** (same structural finding as waves 19–34). **F-2** — declared support sources not readable locally (above); the sheet rests on Ch. 10 alone. **N-1** — one bank item tests standard knowledge the chapter states only in part (the standby attitude indicator's own independent power supply, AV-280-009) → SEM LASTRO ×1 in the confrontation (D-V01-01); the sheet teaches what the chapter teaches (electric gyros can run from the battery) and flags the rest. **N-2** — chapter boundaries: autopilot/flight director → V05 · displays/EFIS/EICAS/FMS → V04 · recorders/ELT/BITE → V06 · radio altimeter → V03 (Ch. 11) · tachometer and temperature indicating depth → P07 (this sheet keeps only the flight-instrument slice). **N-3** — the chapter teaches static **position error** and the ADC's one-time compensation calculations; the bank's named term "static source error correction (SSEC)" is the same doctrine under its modern name — the sheet teaches the chapter's wording and records the equivalence, it does not invent an SSEC section the chapter does not have.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | Classifying instruments: flight / engine / navigation; direct vs remote sensing (Ch. 10, "Classifying Instruments") | A | ✅ Covered |
| 2 | Pressure-sensing mechanisms: Bourdon tube, diaphragm, bellows, aneroid, solid-state sensors (Ch. 10, "Pressure Measuring Instruments") | A | ✅ Covered |
| 3 | Types of pressure: absolute, gauge, differential (Ch. 10, "Types of Pressure") | A | ✅ Covered |
| 4 | The pitot-static system: pitot tubes, static vents, drains, heat, alternate sources (Ch. 10, "Pitot-Static Systems") | A | ✅ Covered |
| 5 | Altimeters & altitude: aneroid barometer, altitude kinds, the Kollsman window (Ch. 10, "Altimeters & Altitude") | A | ✅ Covered |
| 6 | Altimeter errors: position, scale, hysteresis; temperature and setting discipline (Ch. 10, idem) | A | ✅ Covered |
| 7 | Vertical speed indicator: the calibrated leak; lag; the instantaneous (accelerometer) VSI (Ch. 10, "Vertical Speed Indicator") | A | ✅ Covered |
| 8 | Airspeed indicator: a differential gauge; indicated vs true airspeed (Ch. 10, "Airspeed Indicators") | A | ✅ Covered |
| 9 | Machmeter: ram/static diaphragms plus an altitude-sensing diaphragm (Ch. 10, idem) | A | ✅ Covered |
| 10 | Air data computers (ADC/DADC): inputs, compensation, outputs, alternate source (Ch. 10, "Air Data Computers (ADC) & Digital Air Data Computers (DADC)") | A | ✅ Covered |
| 11 | Magnetic compass: construction, liquid, card; variation and deviation (Ch. 10, "Magnetic Compass") | A | ✅ Covered |
| 12 | Compass errors: dip, turning and acceleration error (Ch. 10, idem) | A | ✅ Covered |
| 13 | Vertical magnetic compass; remote-indicating compass (Ch. 10, idem) | A | ✅ Covered |
| 14 | Slaved gyro compass: the flux valve/flux gate (Ch. 10, "Remote Indicating Slaved Gyro Compass (Flux Gate Compass)") | A | ✅ Covered |
| 15 | Solid-state magnetometers (Ch. 10, "Solid State Magnetometers") | A | ✅ Covered |
| 16 | Gyro principles: rigidity in space and precession (Ch. 10, "Mechanical Gyros") | A | ✅ Covered |
| 17 | Gyro power sources: venturi, engine-driven vacuum pump, pressure systems, electric (Ch. 10, "Sources of Power for Gyroscopic Instruments") | A | ✅ Covered |
| 18 | Attitude indicators: vacuum-driven and electric; erection; limits (Ch. 10, idem) | A | ✅ Covered |
| 19 | Directional gyro / heading indicator: drift, compensation, caging (Ch. 10, idem) | A | ✅ Covered |
| 20 | Turn coordinator (gyro canted 30°) and turn-and-slip indicator (the ball) (Ch. 10, idem) | A | ✅ Covered |
| 21 | Instrument housings, handling, panels, shock mounting, range markings (Ch. 10, idem) | A | ✅ Covered |
| 22 | Altimeter tests; pitot-static maintenance & the leak test (Ch. 10, "Instrument Maintenance" blocks) | A | ✅ Covered |
| 23 | Compass maintenance & compensation: swinging the compass (Ch. 10, "Magnetic Compass Maintenance & Compensation"; AC 43.13-1B ¶12-37 as the bank's cited co-source) | A | ✅ Covered |
| 24 | Vacuum system maintenance (Ch. 10, "Vacuum System Maintenance") | A | ✅ Covered |

**Boundaries (not taught here):** autopilot & flight director → **V05** · EFIS/EADI/EHSI/EICAS displays and data buses → **V04** · recorders, ELT, BITE → **V06** · radio altimeter → **V03** · tachometer/temperature indicating systems in depth → **P07** · synchro remote-indicating theory in depth → **V04/V07** (this sheet keeps the flux-gate compass, which is built on it).

---

## 2. The concepts

<details>
<summary><strong>2.1 — Classifying instruments</strong> (Ch. 10, "Classifying Instruments")</summary>

- Instruments are classified **by the information they give**: **flight instruments** (attitude, airspeed, altitude, heading…), **engine instruments** (pressures, temperatures, rpm, fuel…), and **navigation instruments** (compasses and the radio-navigation displays of Ch. 11).
- They are also classified **by sensing**: a **direct-sensing** instrument senses and indicates in one unit; a **remote-sensing** system has a sensor somewhere on the aircraft and a separate indicator on the panel.
- Every instrument system has two parts: a **sensing part** and an **indicating part**. The technician's job is to understand both — most faults live in one or the other.

</details>

<details>
<summary><strong>2.2 — Pressure-sensing mechanisms</strong> (Ch. 10, "Pressure Measuring Instruments")</summary>

- Three fundamental mechanisms sense pressure mechanically. The **Bourdon tube** — a flattened tube coiled in an arc that straightens as pressure rises — measures **relatively high pressures** (oil, hydraulic, oxygen).
- The **diaphragm** — a flexible disc or capsule that flexes with pressure — and the **bellows** sense **lower pressures and differentials**; linkage against the moving face drives the pointer.
- An **aneroid** is an **evacuated, sealed diaphragm capsule**: it expands and contracts with the pressure *around* it, which is why it can measure **absolute** pressure — it is the heart of the altimeter.
- Stacked diaphragm chambers multiply movement. **Solid-state (microtechnology) pressure sensors** convert pressure to an electrical signal directly and feed digital systems and transducers.

</details>

<details>
<summary><strong>2.3 — Types of pressure</strong> (Ch. 10, "Types of Pressure")</summary>

- **Absolute pressure** is measured from a perfect vacuum (zero). **Gauge pressure** is measured from the surrounding atmospheric pressure — and unless otherwise stated, a pressure value in aviation is gauge pressure.
- **Differential pressure** is the difference between two pressures. The airspeed indicator is a differential gauge; a vacuum (suction) gauge is also a differential indication.

</details>

<details>
<summary><strong>2.4 — The pitot-static system</strong> (Ch. 10, "Pitot-Static Systems")</summary>

- The **pitot tube** faces into the airstream and captures **total (ram) pressure**; **static vents/ports** sense the still-air **static pressure** of the air around the aircraft. Some heads combine both in one pitot-static tube.
- Below the baffle inside the pitot tube there is a **drain hole** so moisture can escape. Many pitot heads have **heating elements** against ice — caution: a heated pitot tube can burn, and the heater must not stay on and drain the battery on the ground.
- Static ports must sit **flush** with the skin: a fitting raised above or depressed below the surface disturbs the airflow and makes the sensed pressure wrong (**position error**) — the cause of erroneous airspeed and altitude indications.
- Systems have **drains at the low points**, may have an **alternate static source**, and on complex aircraft feed **air data computers** instead of (or alongside) individual instruments (unit 2.10).

</details>

<details>
<summary><strong>2.5 — Altimeters & altitude</strong> (Ch. 10, "Altimeters & Altitude")</summary>

- The pressure altimeter is an **aneroid barometer**: the sealed aneroid expands as static pressure falls with altitude, and linkage turns that movement into pointer (and digital drum) movement.
- The **barometric (Kollsman) window** lets the crew set the current altimeter setting, moving the instrument's reference so it indicates altitude above sea level under today's pressure; with **29.92 inHg** set, it indicates **pressure altitude**.
- The chapter distinguishes the altitude family — indicated, pressure, density, true and absolute — and teaches that **density altitude** is pressure altitude corrected for non-standard temperature: the altitude the aircraft *performs* as if it were at.

</details>

<details>
<summary><strong>2.6 — Altimeter errors</strong> (Ch. 10, idem)</summary>

- **Position (installation) error**: the static port senses a pressure slightly different from free-stream because of airflow around the airframe; ports are located to minimise it, and the ADC compensates it (unit 2.10).
- **Scale error** is mechanical — the scale itself does not match the pressure change exactly. **Hysteresis** is the lag of the aneroid metal after large pressure changes.
- **Static system leaks** corrupt every instrument fed by static pressure — which is why leak testing is mandatory maintenance (unit 2.22). Temperature also changes air density and so affects what a pressure altimeter truly means.

</details>

<details>
<summary><strong>2.7 — Vertical speed indicator</strong> (Ch. 10, "Vertical Speed Indicator")</summary>

- The VSI (rate-of-climb indicator) is a **differential** instrument: static pressure enters a diaphragm freely, and enters the case around it through a **calibrated leak (restricted orifice)**.
- In a climb, case pressure lags diaphragm pressure; the difference moves the pointer. In level flight the leak equalises the two and the pointer returns to zero. A **zeroing screw** on the face sets the pointer to zero on the ground.
- The plain mechanism **lags** the actual climb by a few seconds; the **instantaneous VSI** adds a small accelerometer-driven pump that puts air in or out to cancel the lag.

</details>

<details>
<summary><strong>2.8 — Airspeed indicator</strong> (Ch. 10, "Airspeed Indicators")</summary>

- The ASI is a **differential pressure gauge**: pitot (ram) pressure goes **inside the diaphragm**, static pressure goes **into the case around it**; the expansion of the diaphragm against static pressure is the indication.
- It shows **indicated airspeed (IAS)**. Indicated speed does **not** correct for temperature and pressure (density) or for installation position error — **true airspeed (TAS)** is higher than IAS at altitude because the air is thinner; compensation is built into some instruments, and digital systems have the **ADC** do the calculation.

</details>

<details>
<summary><strong>2.9 — Machmeter</strong> (Ch. 10, idem)</summary>

- The Machmeter is essentially an **airspeed instrument calibrated in Mach number** — Mach is a function of the **ratio of pitot (impact) pressure to static pressure**.
- Besides the ram/static diaphragm arrangement it contains an **altitude-sensing diaphragm** that adjusts the indication, because the speed of sound changes with altitude (temperature). High-performance aircraft carry it to monitor **Mcrit**.

</details>

<details>
<summary><strong>2.10 — Air data computers</strong> (Ch. 10, "Air Data Computers (ADC) & Digital Air Data Computers (DADC)")</summary>

- On high-performance aircraft, airflow around the fuselage makes consistent static pick-up difficult and temperature/density corrections grow — so an **ADC** does the compensating once, centrally, instead of building compensating devices into every instrument.
- **Inputs:** essentially **all pressures and temperatures captured by the sensors** — pitot pressure, static pressure and the temperature probe (total air temperature). Where a sensor has no digital output, an **analog-to-digital converter** digitises it — inside the computer **or in a separate conversion unit** close to the source (the arrangement the bank calls air data modules).
- **Outputs** are electrical: corrected **pressure altitude, calibrated and true airspeed, Mach number, vertical speed and corrected temperature** for flight-deck displays, pressurization, flight control — and pressure altitude for the **transponder's altitude reporting (Mode C)**.
- The ADC runs **plausibility checks** on its data and can **switch to an alternate data source automatically**, so a failed channel is replaced and accurate indications continue (reversionary switching).
- Benefits the chapter names: simpler, lighter pitot-static plumbing with fewer leak-prone connections; one-time compensation calculations inside the computer; solid-state reliability.

</details>

<details>
<summary><strong>2.11 — Magnetic compass</strong> (Ch. 10, "Magnetic Compass")</summary>

- A permanent magnet free to align itself points along the Earth's magnetic field. In the compass, magnets are attached to a **card** graduated in degrees, floating in a sealed case **filled with liquid** that damps movement and supports the card's weight.
- The heading is read against the **lubber line** on the glass face. The liquid expands and contracts with temperature, so the case has provision for that volume change.
- **Variation** is the angle between true north and magnetic north at that place on Earth. **Deviation** is the error caused by **magnetic fields inside the aircraft itself** — electrical equipment, ferrous structure, wiring — different on every heading, recorded on the compass **correction (deviation) card** after swinging (unit 2.23).

</details>

<details>
<summary><strong>2.12 — Compass errors: dip, turning, acceleration</strong> (Ch. 10, idem)</summary>

- The Earth's field **exits the poles vertically** and arches over the surface: away from the equator it has a strong **vertical component (dip)** that tries to tilt the compass card.
- Dip causes the classic errors: **turning error** (the compass lags or leads in turns through north/south headings) and **acceleration error** (on east/west headings, accelerating makes the compass show a turn toward north, decelerating toward south — in the northern hemisphere).
- These are physics of the simple compass, not faults: they are why the compass is a standby reference and why slaved gyro systems (unit 2.14) exist.

</details>

<details>
<summary><strong>2.13 — Vertical and remote-indicating compasses</strong> (Ch. 10, idem)</summary>

- The **vertical magnetic compass** puts the card on edge, like a drum, read through a window — solving several shortcomings of the floating-card design.
- A **remote-indicating compass** moves the magnetic sensing away from the panel's magnetic disturbances and drives a panel indicator electrically — the bridge to the slaved system of unit 2.14.

</details>

<details>
<summary><strong>2.14 — Slaved gyro compass: the flux valve</strong> (Ch. 10, "Remote Indicating Slaved Gyro Compass (Flux Gate Compass)")</summary>

- The system combines a **directional gyro** (stable, but drifts) with a **remote magnetic sensor** (absolute, but disturbed in manoeuvres): the gyro is **slaved** — continuously corrected — to the magnetic reference.
- The sensor is the **flux valve (flux gate)**: a highly permeable segmented core (the *spider*) with pickup coils on legs **120° apart** and an AC-excited centre coil. The AC alternately lets the Earth's field flow through the core and gates it off; each pickup coil gets a **unique induced voltage for every aircraft orientation**.
- Those voltages drive an autosyn-type transmitter/amplifier that **augments (corrects) the position of the directional gyro** and transmits heading to the indicator. The flux valve sits in a magnetically clean place, away from cockpit disturbances.

</details>

<details>
<summary><strong>2.15 — Solid-state magnetometers</strong> (Ch. 10, "Solid State Magnetometers")</summary>

- Tiny layered structures react to magnetism at molecular level and sense the Earth's field with **no moving parts** — the modern, solid-state way of obtaining the magnetic heading reference that feeds digital heading systems.

</details>

<details>
<summary><strong>2.16 — Gyro principles</strong> (Ch. 10, "Mechanical Gyros")</summary>

- A spinning rotor has **rigidity in space**: it resists changes to the direction of its spin axis, so the axis stays pointed in a fixed direction while the aircraft moves around it — the reference behind the attitude and heading indicators.
- **Precession**: when a force is applied to a spinning gyro, the resulting movement takes effect **90° ahead of the point of application, in the direction of rotation**. Instrument design — sensing and erection forces — is built around this offset.
- Rigidity grows with rotor mass, radius and speed. A gyro that is not spinning has no special properties at all: power is part of the instrument (unit 2.17).

</details>

<details>
<summary><strong>2.17 — Gyro power sources</strong> (Ch. 10, "Sources of Power for Gyroscopic Instruments")</summary>

- **Vacuum (suction)** drives air-driven gyros: air is drawn past the rotor to spin it. Sources: the **venturi tube** (simple, but slow to spin up and useless without airflow) and the **engine-driven vane-type vacuum pump** — the most common — whose consistent output is its advantage; multiengine aircraft have independent systems per side.
- The **vacuum/suction gauge** is a differential indication showing the suction available to the gyros; low suction = slow rotors = unreliable attitude and heading.
- **Pressure-driven** systems suit high altitude. **Electric gyros** run from the aircraft supply — with the advantage of being powered by the **battery** if engine-driven sources fail — and they avoid ingesting contaminated air.

</details>

<details>
<summary><strong>2.18 — Attitude indicators</strong> (Ch. 10, idem)</summary>

- The attitude gyro's rotor spins with its axis **vertical**; by rigidity in space the horizon bar stays aligned with the real horizon while the aircraft pitches and rolls around it, against the fixed miniature aeroplane on the case.
- **Vacuum-driven** units ingest air (contamination potential, erection-mechanism ports); early units had pitch/bank limits beyond which they could tumble. **Electric** units remove the contamination problem and can be **caged**; both can suffer precession errors that the erection mechanism continuously corrects.

</details>

<details>
<summary><strong>2.19 — Directional gyro (heading indicator)</strong> (Ch. 10, idem)</summary>

- The DG's rotor axis is horizontal; rigidity in space holds the heading card steady while the aircraft yaws around it. It has **no north-seeking ability of its own** — it must be set to the compass, and reset as **precession (drift)** accumulates; built-in compensation and a **caging mechanism** are provided. In a slaved system (unit 2.14) the flux valve does the resetting continuously.

</details>

<details>
<summary><strong>2.20 — Turn coordinator and turn-and-slip</strong> (Ch. 10, idem)</summary>

- In the **turn coordinator**, the gyro rotor is **canted upward 30°**, so the instrument senses **rate of roll as well as rate of turn** — it reacts as the turn is entered, not only once established.
- The older **turn-and-slip indicator** is two devices: a rate gyro showing turn rate with a pointer, and the **slip indicator** — a ball in a liquid-filled curved tube that shows whether the turn is coordinated (ball centred) or slipping/skidding.
- A standard-rate turn is the calibration reference for these instruments.

</details>

<details>
<summary><strong>2.21 — Housings, panels, mounting, markings</strong> (Ch. 10, idem)</summary>

- Instrument cases protect the mechanism; **electric instruments usually have a steel or iron alloy case** that also shields magnetically. Instruments are handled and stored as precision devices.
- Panels are sheet aluminium on **shock mounts** that absorb vertical and horizontal vibration; the panel must be free to move on its mounts. **Range markings** — coloured arcs and lines on the dial — show operating limits at a glance; a slippage mark shows if the glass has moved.

</details>

<details>
<summary><strong>2.22 — Altimeter tests & pitot-static maintenance</strong> (Ch. 10, idem)</summary>

- Aircraft flown under IFR need an **altimeter test** under **14 CFR Part 43, Appendix E** (the chapter's regulatory anchor), and pitot-static systems must be **leak-tested after any component installation or suspected malfunction**, and every **24 months** on IFR aircraft.
- **Water** trapped in the system causes inaccurate or intermittent indications (and can freeze): drain at the low points, or blow **dry compressed air or nitrogen** through — **instruments disconnected first, blowing from the instrument end toward the ports** — followed by a leak check.
- The static leak test: reduce pressure to indicate **1,000 ft** on the altimeter, seal and observe **1 minute** — a loss of more than **100 ft** is not permissible; most leaks are at fittings.
- **In all cases, pressure and suction must be applied and released slowly** to avoid damage to the instruments — above all the thin airspeed-indicator diaphragm. After the test, return the system to flight configuration and remove every blanking plug and piece of tape.

</details>

<details>
<summary><strong>2.23 — Compass maintenance & compensation (swinging)</strong> (Ch. 10, "Magnetic Compass Maintenance & Compensation"; AC 43.13-1B ¶12-37)</summary>

- **Deviation** is measured and compensated by **swinging the compass**: the aircraft is placed on known magnetic headings on a **compass rose**, readings are compared, and the compensator screws (N-S and E-W) are adjusted; what cannot be adjusted out is written on the **deviation card**. Readings are taken every **30°**.
- A swing is required (AC ¶12-37a): when accuracy is suspected · after cockpit modification or major ferrous replacement · **whenever the compass has been subjected to a shock — e.g., after a hard landing or severe turbulence** · after a lightning strike or severe electrical storm · after electrical-system changes · when operations move to a very different magnetic region.
- Precautions (AC ¶12-37b): a location **free of steel structures** and magnetic fields · personnel **remove all magnetic or ferrous material from their possession** · **use only nonmagnetic tools** · aircraft at least 100 yards from metal objects · equipment with magnetic effect secured in its normal flight position; two checks (minimum electrics / all electrics) when the electrical system can influence the compass.

</details>

<details>
<summary><strong>2.24 — Vacuum system maintenance</strong> (Ch. 10, "Vacuum System Maintenance")</summary>

- Errors in vacuum gyro indications trace back to the system: filters, lines, regulators and the pump. The technician prevents contamination and checks suction against the specified range — a gyro starved of suction lies slowly, not suddenly.

</details>

---

## 3. Formulas & fundamental relations

| Relation | Statement (as the workbook supports it) | Trap |
|---|---|---|
| ASI differential | Indication ∝ pitot pressure − static pressure (diaphragm vs case) | ASI is *differential*, not absolute |
| Altimeter reference | Setting in the Kollsman window moves the zero reference; 29.92 inHg → pressure altitude | Altitude shown is only as good as the setting |
| VSI differential | Pointer ∝ (instant static) − (leak-delayed static) | The leak is the instrument — block it and the VSI dies |
| Mach | Mach is a function of the ratio pitot/static pressure, adjusted for altitude (speed of sound) | A Machmeter is a pressure instrument, not a speedometer |
| Gyro precession | Resultant motion appears 90° ahead of the applied force, in the direction of rotation | Not *at* the point of application |
| Static leak test | 1,000 ft indicated, sealed 1 min, ≤100 ft loss | Pressure/suction always applied and released **slowly** |
| Compass swing interval | Readings every 30° around the rose | Residual deviation goes on the card — it is not "fixed" |

---

## 4. Summary (one fact per line)

- Instruments divide by information (flight/engine/navigation) and by sensing (direct/remote).
- Bourdon tube = high pressure · diaphragm/bellows = low pressure and differentials · aneroid = absolute.
- Gauge pressure is the default meaning of a pressure value; the ASI and the suction gauge are differential devices.
- Pitot = total pressure · static = ambient pressure · the drain hole and the heater live in the pitot head · static ports must be flush.
- The altimeter is an aneroid barometer with an adjustable reference (Kollsman window).
- Position error is born at the static port; the ADC compensates it centrally.
- The VSI works because one side of it leaks on purpose.
- IAS ignores density; TAS comes from correcting it — by mechanism or by ADC.
- The flux valve gates the Earth's field through a spider core and slaves the DG.
- Deviation is the aircraft's own magnetism; variation is geography's.
- Rigidity in space gives the reference; precession (90° ahead) gives the behaviour.
- A vacuum failure kills attitude and heading together; a canted (30°) gyro feels roll rate too.
- Pitot-static work ends with a leak test and slow pressure — always.

---

## 5. Application & exam traps

- **Blocked static port in flight:** altimeter **freezes** at the blockage altitude, VSI reads **zero**, ASI keeps working but reads wrong with altitude change (its static reference is trapped).
- **Pitot inlet + drain hole both blocked:** pitot pressure is trapped; as the aircraft climbs and static falls, the ASI differential grows — **the ASI behaves like an altimeter**.
- **Vacuum pump failure** on a vacuum attitude/heading + electric turn-coordinator aircraft: attitude and heading become unreliable, **the turn coordinator keeps working** — different power source.
- **Deviation ≠ variation:** deviation is corrected by swinging and written on a card; variation is looked up on a chart.
- **Turn coordinator ≠ turn-and-bank:** the 30° cant adds roll-rate sensing; the ball (inclinometer) is the slip indicator in both families.
- **Kollsman discipline:** below 18,000 ft the local setting is used; 29.92 gives pressure altitude, not "true" altitude.
- **Leak-test violence:** fast pressure application is how a tester breaks the ASI diaphragm the test was meant to protect.
- **Flux valve location:** it must live away from the aircraft's magnetic disturbances — that remoteness is the point of the slaved system.
- **SSEC wording:** the workbook says *position error* + ADC compensation; the exam term *static source error correction* is the same correction — do not let the vocabulary split one doctrine into two.

---

## 6. Complements by agency

- **TC:** anchor set AF-280 (Airframe 28.0) + the E-rating avionics sets AV-280/281 (Avionics E) — depth A.
- **FAA:** AMA instrument content; altimeter/pitot-static test anchors are regulatory in flavour (14 CFR Part 43 App. E as cited by the chapter) — the regulation itself lives in Layer 4 (R-FAA02).
- **ANAC:** CEL.11/AVI.04 anchors per the listing; PT-BR terminology is D-ANAC02's work, not this sheet's.
- **EASA:** no badge — [VERIFY] until the Part-66 Appendix I is imported.

---

## 7. References & traceability

- **Fonte workbook:** FAA-H-8083-31B, Chapter 10, "Aircraft Systems" (instrument-systems blocks listed in the header) — read in full from the project's official full-text extraction of the handbook.
- **Co-source verified for the confrontation:** AC 43.13-1B, Chapter 12 — ¶12-37 (compass swing occasions and precautions, quoted verbatim in the confrontation) and ¶12-51–12-60 (pitot-static) — the references the AF-280 items themselves cite.
- **Declared support, not read (flag F-2):** PHAK Ch. 8; FAA-H-8083-6 Ch. 7/8 (scanned, no text layer locally).
- **Citation standard (owner, Dec 1, 2026):** document + chapter + section + paragraph — never page numbers.
- **Three-review gate:** fidelity **PASS WITH FLAGS (F-1, F-2, N-1, N-2, N-3)** · curricular **PASS** (scope/depth/badges = listing §4.1) · examiner **PASS** (traps = the real patterns of the confronted items: blockage signatures, power-source splits, deviation vs variation, canted gyro, ADC input/output sets, slow-pressure discipline) → **approved for the batch integration** (not published — owner's decision).
- **Bank traceability:** confrontation report `confronto-instruments-pitot-static-compass-air-data.md` — 33 items with verdicts (CONFERE 32 · DIVERGE 0 · SEM LASTRO 1) + 1 assessed and routed to V03; proposed `sheetIds [V01]` ×33.
