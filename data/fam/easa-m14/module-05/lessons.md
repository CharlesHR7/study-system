# EASA One · Module 14 — Module 5: 14.1(e) Engine Control (Level 2)

*This module teaches 14.1(e) Engine Control (Level 2) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 5.1 — FADEC, EEC and ESC: The Digital Chain of Command

Modern engine control is digital and authoritative. **FADEC — Full Authority Digital Engine Control** — means what it says: the system has full authority over the engine across the whole flight envelope; there is no mechanical path by which the pilot's lever reaches the fuel metering directly. The lever sends a *demand* — an electrical signal — and the FADEC schedules fuel, variable geometry and bleeds to deliver it while respecting every limit: speeds, temperatures, pressures, surge margin, acceleration and deceleration rates. The computing heart is the **EEC, the Electronic Engine Controller** (the term varies by manufacturer — ECU, DEC): a dual-channel computer mounted on the engine, each channel able to control alone, cross-monitoring each other and exchanging authority so a single failure never interrupts control.

Around the EEC sits a hierarchy the syllabus names. A **supervisory controller (ESC)** or supervisory function watches without the full authority of FADEC — the older architecture in which electronics trimmed a hydromechanical control that remained fundamentally in charge. Knowing which architecture an engine uses matters on the ramp: on a supervisory engine the hydromechanical unit's adjustments are real engine adjustments; on a FADEC engine the only adjustments are data, software and the health of sensors and actuators.

**On the ramp:** a FADEC engine's rigging is mostly electrical: lever resolvers, sensor harnesses, actuator feedbacks. When a 'rigging' fault appears, reach for the wiring diagram before the spanners.

**Key terms:** *FADEC* — Full Authority Digital Engine Control: digital control with authority over the engine throughout its operating range, with no direct mechanical link from lever to metering. *Electronic Engine Controller (EEC)* — The dual-channel engine-mounted computer at the heart of a FADEC system. *Engine Supervisory Controller (ESC)* — A supervisory electronic controller that monitors and trims a hydromechanical control without full authority. *Channel* — One of the duplicated computing lanes of an EEC, each capable of controlling the engine alone, cross-monitoring the other. *Power lever demand* — The electrical signal by which the flight deck requests thrust from a FADEC system.

---

## Lesson 5.2 — Hydromechanical Control and Fuel Metering

Before electronics — and still inside every FADEC system as its hands — lies **hydromechanical fuel control**: the art of metering fuel with cams, bellows, governors and servo pressures. The classic **fuel control unit** schedules fuel flow as a function of lever position, compressor delivery pressure, temperatures and speed, using a flyweight governor for speed control and pressure signals for acceleration limiting. Its failure modes are mechanical — wear, contamination, drift — and its adjustments are physical. The FADEC engine keeps the metering but changes the master: the **fuel metering unit** becomes an actuator — a metering valve positioned by a torque motor under EEC command, with fuel pressure doing the work and electronics doing the thinking.

<img src="/figures/originals/fuel-metering-fig2-34-easa-m14-5-2.jpg" alt="Fuel metering section of the injector" width="720" loading="lazy" decoding="async">

*Figure — Fuel metering section of the injector — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-34 (U.S. Government work, public domain).*


<img src="/figures/originals/fuel-control-fig2-49-easa-m14-5-2.jpg" alt="Fuel control assembly schematic — hydromechanical/electronic" width="720" loading="lazy" decoding="async">

*Figure — Fuel control assembly schematic — hydromechanical/electronic — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-49 (U.S. Government work, public domain).*


**Fuel metering and scheduling** is the function both architectures share: deliver exactly the fuel flow the moment requires — enough to light and accelerate without over-temperature or surge, no more in cruise than economy allows, cut instantly on shutdown or fire handle. Around the metering sit the supporting actuators the control system commands: variable stator vanes, bleed valves, cooling and clearance controls — the engine's variable geometry, all scheduled by the same logic that schedules fuel.

**On the ramp:** fuel is the one engine input that can destroy the engine in seconds if mis-metered. Every layer of the control system — schedule, limit, overshoot protection — exists because of that fact.

**Key terms:** *Hydromechanical fuel control* — Fuel scheduling by mechanical and pneumatic/hydraulic means — cams, bellows, governors and servo pressures. *Fuel metering unit* — The unit whose metering valve, positioned under control-system command, sets the fuel flow delivered to the combustors. *Fuel scheduling* — The determination of fuel flow as a function of demand and engine conditions across starting, acceleration, steady running and deceleration. *Variable stator vanes* — Compressor stator rows whose angle is scheduled by the control system to preserve surge margin at part speed. *Surge margin* — The distance between the compressor's operating line and its surge line, protected by control scheduling and bleed valves.


---

## Lesson 5.3 — Inputs, Outputs, Modes and the Cockpit Interface

A control system is only as good as its information. The EEC's **inputs** are the engine's senses, shared with the indicating systems of 14.2: spool speeds, EGT, pressures at intake and compressor delivery, temperatures, fuel flow, lever position, and aircraft data — altitude, Mach, total air temperature — arriving over the data buses from the air data system. Its **outputs** are the commands: metering valve position, ignition on or off, starter control, bleed and vane actuators, reverser interlocks, and the data it publishes back — faults, limits approached, the N1 or EPR target the indication system displays.

The **modes of operation** organise this traffic: automatic modes in which the FADEC governs to the lever's demand and the autothrottle's, and **manual modes** — reversionary schedules the system adopts when data is lost, holding the engine controllable on reduced information, usually with a crew indication that a mode has changed. The **interface with cockpit controls** is deliberately thin: lever, start selector, ignition selection, fire handle. Behind each switch, though, the logic is the control system's — a start selector commands a sequence of starter, ignition and fuel scheduling that the EEC executes and supervises, aborting it on the hung or hot start signatures Module 14.1(b) described for the APU.

**On the ramp:** when an engine misbehaves, ask first what the EEC knows: a sensor lying upstream will make an honest computer schedule honestly wrong fuel. Fault isolation starts at the inputs.

**Key terms:** *Reversionary mode* — A degraded control mode adopted when input data is lost, keeping the engine controllable on reduced information. *Autothrottle interface* — The connection by which the autoflight system moves the thrust demand within the engine control's authority and limits. *Data bus (engine)* — The digital link carrying aircraft and air data to the EEC and engine data back to the aircraft systems. *Start sequence (FADEC)* — The supervised automatic sequence of starter engagement, ignition and fuel scheduling executed by the control system. *Actuator feedback* — The position signal returned from a control actuator by which the EEC verifies its commands were obeyed.

---

## Lesson 5.4 — Redundancy, Fault Detection and Trend Monitoring

Engine control is built on the assumption that parts of it will fail. **Redundancy** is layered: dual EEC channels, dual windings on critical sensors, dual torque motors, and power supplies drawn from both aircraft buses and an engine-driven alternator dedicated to the EEC, so that the loss of aircraft electrical power does not cost engine control. **Fault detection** is continuous — the EEC cross-checks its channels, range-checks and reasonableness-checks its inputs, and on detecting a failure switches channel, reconfigures, or reverts mode, recording everything in its **fault memory** for the engineer. The maintenance consequence defines the B2's working day: engine control faults are interrogated, not guessed — the fault codes, read with the aircraft's maintenance system, name the LRU or the harness segment the built-in test suspects.

Finally, the control system is the engine's memory for **engine trend monitoring**: the snapshots of EGT, speeds, fuel flow and margins it records in cruise are downloaded and trended ashore, so deterioration is scheduled for attention at a planned shop visit rather than discovered at a limit. Between fault detection in real time and trending over months, the modern engine reports on itself more completely than any other system on the aircraft — the B2 who reads those reports fluently is doing the core work of this sub-module.

**On the ramp:** never clear a fault memory before recording it. The EEC's stored codes and the trend downloads are evidence the system collected precisely so the fault can be found on the ground instead of in the air.

**Key terms:** *Dedicated alternator (EEC)* — An engine-driven power source supplying the EEC independently of aircraft electrical power. *Fault memory* — The EEC's stored record of detected faults, exceedances and channel events, interrogated during maintenance. *Built-in test (BITE)* — Self-test and fault-isolation functions built into an electronic unit, reporting suspect LRUs or wiring. *Trend monitoring (engine)* — The recording and shore-side comparison of cruise engine parameters to detect deterioration in margin over time. *Cross-channel monitoring* — The continuous comparison of the EEC's two channels, each checking the other's outputs and data.

**Licence bridge:** sub-module **14.1(e) Engine control** is examined at **Level 2** for **Category B2** (general knowledge, applicable — the level of this module of the course). The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| FADEC | Full Authority Digital Engine Control: digital control with authority over the engine throughout its operating range, with no direct mechanical link from lever to metering. |
| Electronic Engine Controller (EEC) | The dual-channel engine-mounted computer at the heart of a FADEC system. |
| Engine Supervisory Controller (ESC) | A supervisory electronic controller that monitors and trims a hydromechanical control without full authority. |
| Channel | One of the duplicated computing lanes of an EEC, each capable of controlling the engine alone, cross-monitoring the other. |
| Power lever demand | The electrical signal by which the flight deck requests thrust from a FADEC system. |
| Hydromechanical fuel control | Fuel scheduling by mechanical and pneumatic/hydraulic means — cams, bellows, governors and servo pressures. |
| Fuel metering unit | The unit whose metering valve, positioned under control-system command, sets the fuel flow delivered to the combustors. |
| Fuel scheduling | The determination of fuel flow as a function of demand and engine conditions across starting, acceleration, steady running and deceleration. |
| Variable stator vanes | Compressor stator rows whose angle is scheduled by the control system to preserve surge margin at part speed. |
| Surge margin | The distance between the compressor's operating line and its surge line, protected by control scheduling and bleed valves. |
| Reversionary mode | A degraded control mode adopted when input data is lost, keeping the engine controllable on reduced information. |
| Autothrottle interface | The connection by which the autoflight system moves the thrust demand within the engine control's authority and limits. |
| Data bus (engine) | The digital link carrying aircraft and air data to the EEC and engine data back to the aircraft systems. |
| Start sequence (FADEC) | The supervised automatic sequence of starter engagement, ignition and fuel scheduling executed by the control system. |
| Actuator feedback | The position signal returned from a control actuator by which the EEC verifies its commands were obeyed. |
| Dedicated alternator (EEC) | An engine-driven power source supplying the EEC independently of aircraft electrical power. |
| Fault memory | The EEC's stored record of detected faults, exceedances and channel events, interrogated during maintenance. |
| Built-in test (BITE) | Self-test and fault-isolation functions built into an electronic unit, reporting suspect LRUs or wiring. |
| Trend monitoring (engine) | The recording and shore-side comparison of cruise engine parameters to detect deterioration in margin over time. |
| Cross-channel monitoring | The continuous comparison of the EEC's two channels, each checking the other's outputs and data. |
