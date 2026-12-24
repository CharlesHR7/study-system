# EASA One · Module 13 — Module 9: 13.8 Instruments (ATA 31)

*Sub-module 13.8 is the B2L Instruments rating's own sub-module, at Level 3: the complete instrument syllabus — pitot-static and air data, gyroscopes and compasses, engine and systems indication, the electronic flight instrument system, warning systems, recorders and the integrated displays. If one sub-module is the B2's home ground, it is this one.*

---

## Lesson 9.1 — Pitot-Static Systems and Air Data

The pressure instruments begin with their supply. The **pitot tube** delivers total pressure, **static ports** deliver the pressure of the undisturbed air, and from those two pressures the classical trio is built: the **airspeed indicator** (pitot minus static, displayed through indicated → calibrated → equivalent → true airspeed, and as Mach), the **altimeter** (static pressure against the subscale — QNH, QFE or standard — with encoding output for the transponder), and the **vertical speed indicator** (static pressure against its own delayed reference). The **Machmeter** reads the pressure ratio that altitude makes king. Every element is testable and perishable: capsules, leaks, blocked drains, iced ports.

The **air data computer (ADC)** — today the air data module of an **ADIRU** — digitises the same physics: it samples the pressures (and total air temperature), corrects them for position error, and publishes altitude, airspeed, Mach, vertical speed and temperature on the data buses to displays, autoflight, transponders and recorders. Redundancy is architectural: multiple ADCs, cross-compared, with **standby instruments** (a combined standby indicator with its own pressure connections and internal power) surviving the electrical worst case. The pitot-static test — leak rates, applied pressures at controlled rates — is this licence's signature ground test, done with the manual's numbers because the capsules it protects are the flight's own senses.

**On the ramp:** a pitot-static test at the wrong rate is an instrument-destroying event performed as a check. The test set is a pressure source aimed at the most delicate sensors on the aircraft — rates and limits first, always.

**Key terms:** *Pitot pressure* — Total pressure: static pressure plus the dynamic pressure of motion, sensed by the pitot tube. *Static port* — A flush skin opening sensing the undisturbed atmospheric pressure. *Air data computer (ADC)* — The computer converting pitot, static and temperature inputs into digital air data for the aircraft's systems. *Encoding altimeter* — An altimeter reporting the aircraft's pressure altitude digitally (to the transponder and systems). *Position error* — The error in sensed pressures caused by the airflow disturbance around the ports, corrected by calibration data.

---

## Lesson 9.2 — Gyroscopic Instruments and Compass Systems

The gyroscope's two properties — **rigidity** in space and **precession** under applied force — build the attitude family: the **attitude indicator** (the artificial horizon, gyro-held, against which pitch and roll are read), the **heading indicator** (a free gyro slaved to the compass), the **turn and slip indicators / turn coordinator** (rate gyro and inclinometer showing the turn's rate and quality). Drive is pneumatic on light aircraft (vacuum or pressure, from the systems of 13.18) or electrical on the line — and the syllabus keeps them because standby and light-aircraft instruments still fly on gyros, and because the IRS of 13.4 is their electronic heir, obeying the same physics with lasers instead of wheels.

<img src="/figures/originals/vertical-magnetic-fig10-81-easa-m13-9-2.jpg" alt="A vertical magnetic direction indicator provides a realistic reference of headings" width="720" loading="lazy" decoding="async">

*Figure — A vertical magnetic direction indicator provides a realistic reference of headings — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-81 (U.S. Government work, public domain).*


**Compass systems** answer heading absolutely. The **direct-reading compass** — magnetised needles in a fluid bowl — is self-contained and heir to deviation (the aircraft's own magnetism, corrected by the compass swing and recorded on the deviation card) and to dip errors in turns and acceleration. **Remote-reading systems** put the sensor (flux valve) in a quiet wingtip and slave the gyro, giving the flight deck a stable, corrected heading; today's magnetic heading is one output of the ADIRU's magnetometer-fed computation, but the swing — and the card — survive as the verification ritual.

<img src="/figures/originals/flux-gate-fig10-84-easa-m13-9-2.jpg" alt="A simplified schematic of a flux gate, or slaved gyro, compass system" width="720" loading="lazy" decoding="async">

*Figure — A simplified schematic of a flux gate, or slaved gyro, compass system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-84 (U.S. Government work, public domain).*


<img src="/figures/originals/magnetic-compass-fig10-79-easa-m13-9-2.jpg" alt="The parts of a typical magnetic compass" width="720" loading="lazy" decoding="async">

*Figure — The parts of a typical magnetic compass — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-79 (U.S. Government work, public domain).*


**On the ramp:** a compass swing is done engines-running in the flight electrical state, on a surveyed base — because deviation is the aircraft's magnetism as flown, not as parked in the hangar's steel shadow.

**Key terms:** *Rigidity (gyroscopic)* — The property of a spinning rotor to hold its axis direction in space. *Precession* — The movement of a gyro's axis at right angles to an applied force. *Attitude indicator* — The instrument displaying pitch and roll against a gyro-stabilised horizon reference. *Flux valve* — The remote magnetic sensor detecting the Earth's field direction for a slaved compass system. *Deviation* — Compass error from the aircraft's own magnetism, corrected by swinging and recorded on the deviation card.


---

## Lesson 9.3 — Engine Indication, Systems Indication and Direct-Reading Instruments

The powerplant speaks in numbers the B2 maintains: **torque, RPM (N1/N2/Np/Nr), temperatures (EGT/TGT/ITT, oil, CHT on pistons), pressures (oil, fuel, manifold), fuel flow and vibration** — sensed by tachometer generators and probes, thermocouples and pressure transducers, and presented today on the engine indicating system (EICAS/ECAM engine pages) with exceedance monitoring that records the moment a limit is crossed. The syllabus pairs them with the aircraft's other indicating systems — **fuel quantity** (capacitance probes measuring by dielectric, compensated for density and attitude — the full system lives in 13.13(c), the indicating principle lives here), hydraulic, pneumatic and gear indications, and the **direct-reading gauges** (bourdon tubes, capsules, bimetal strips) that still serve standby and light-aircraft roles.

Temperature indicating systems deserve their physics: a **thermocouple** generates millivolts from a junction of dissimilar metals — the measuring junction at the heat, the reference junction compensated in the instrument or transmitter — while **resistance thermometers** read temperature as a changing resistance. Both are loop systems: a break, a chafed lead or a wrong harness resistance is an indication error with the engine innocent. Vibration measurement (accelerometers, tracking and the HUMS of the next lesson) closes the set: indication is the aircraft's testimony, and the B2 is its sworn interpreter.

**On the ramp:** an EGT that reads low with a broken thermocouple harness is not a cool engine — it is a blind one. Indication faults flatter and frighten by turns; prove the loop before you judge the engine.

**Key terms:** *Thermocouple* — A temperature sensor of two dissimilar-metal junctions generating a voltage proportional to the temperature difference. *Capacitance fuel gauge* — A quantity system measuring fuel by the dielectric change in tank probes as fuel level varies. *Exceedance monitoring* — The automatic detection and recording of engine/system parameters beyond their limits. *Tachometer system* — The RPM indicating system, classically a generator driven by the engine feeding its indicator, now digital sensing. *Direct-reading gauge* — An instrument measuring at the point of sensing without remote transmission (e.g. bourdon tube pressure gauge).

---

## Lesson 9.4 — EFIS, Warning Systems, Recorders and Integrated Displays

The electronic flight instrument system gathers the module's threads onto screens: **PFD** (attitude, speed, altitude, heading — the air data and inertial lessons, drawn), **navigation displays** (the 13.4 world, mapped), **engine/system displays** (the previous lesson, systematised), all fed by symbol generators/display management computers from the buses, with **reversionary modes** that recompose essential data on surviving screens. Around them stands the **instrument warning system**: the master warning/caution architecture — red warnings demanding immediate action, amber cautions, advisories — with aural alerts prioritised so the flight deck speaks one message at a time.

**Flight data recording** closes the syllabus's instrument list: the **FDR** writing its mandatory parameters to crash-protected memory, the **CVR** of 13.4, their underwater locator beacons, and the readout/download discipline that makes them maintenance tools as well as evidence. **Vibration measurement and HUMS** (health and usage monitoring) watch the rotating machinery continuously — the helicopter world's system that aeroplanes increasingly share. And the **fundamental display principles** — colour codes (red/amber/green/white/cyan by meaning), declutter, failure flags and the integrity monitoring that annunciates a display's own doubt — are the grammar every screen in this module is written in.

**On the ramp:** a failure flag is the display's honesty made visible. An instrument that fails silently is worse than one that fails loudly — the flag is the feature, and it is tested like one.

**Key terms:** *EFIS* — The electronic flight instrument system presenting flight and navigation data on electronic displays. *Master warning system* — The centralised alerting architecture classifying failures by urgency with visual and aural annunciation. *Flight data recorder (FDR)* — The crash-protected recorder of mandatory flight parameters, fitted with an underwater locator beacon. *HUMS* — Health and usage monitoring system: continuous monitoring of rotating machinery condition and component usage. *Reversionary mode* — The automatic recomposition of essential displays on surviving screens after a display failure.

**Licence bridge:** Appendix I assigns **sub-module 13.8, Instruments (ATA 31), Level 3 for Category B2 and Level 3 in the B2L Instruments rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Instruments paper (sub-module 13.8) is **20 questions in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 9 Glossary

| Term | Meaning |
|---|---|
| Pitot pressure | Total pressure: static pressure plus the dynamic pressure of motion, sensed by the pitot tube. |
| Static port | A flush skin opening sensing the undisturbed atmospheric pressure. |
| Air data computer (ADC) | The computer converting pitot, static and temperature inputs into digital air data for the aircraft's systems. |
| Encoding altimeter | An altimeter reporting the aircraft's pressure altitude digitally (to the transponder and systems). |
| Position error | The error in sensed pressures caused by the airflow disturbance around the ports, corrected by calibration data. |
| Rigidity (gyroscopic) | The property of a spinning rotor to hold its axis direction in space. |
| Precession | The movement of a gyro's axis at right angles to an applied force. |
| Attitude indicator | The instrument displaying pitch and roll against a gyro-stabilised horizon reference. |
| Flux valve | The remote magnetic sensor detecting the Earth's field direction for a slaved compass system. |
| Deviation | Compass error from the aircraft's own magnetism, corrected by swinging and recorded on the deviation card. |
| Thermocouple | A temperature sensor of two dissimilar-metal junctions generating a voltage proportional to the temperature difference. |
| Capacitance fuel gauge | A quantity system measuring fuel by the dielectric change in tank probes as fuel level varies. |
| Exceedance monitoring | The automatic detection and recording of engine/system parameters beyond their limits. |
| Tachometer system | The RPM indicating system, classically a generator driven by the engine feeding its indicator, now digital sensing. |
| Direct-reading gauge | An instrument measuring at the point of sensing without remote transmission (e.g. bourdon tube pressure gauge). |
| EFIS | The electronic flight instrument system presenting flight and navigation data on electronic displays. |
| Master warning system | The centralised alerting architecture classifying failures by urgency with visual and aural annunciation. |
| Flight data recorder (FDR) | The crash-protected recorder of mandatory flight parameters, fitted with an underwater locator beacon. |
| HUMS | Health and usage monitoring system: continuous monitoring of rotating machinery condition and component usage. |
| Reversionary mode | The automatic recomposition of essential displays on surviving screens after a display failure. |
