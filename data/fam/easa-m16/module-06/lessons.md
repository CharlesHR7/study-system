# EASA One · Module 16 — Module 6: 16.4.3 Electronic Engine Control

*This module teaches 16.4.3 Electronic Engine Control of the current Part-66 Module 16 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 6.1 — From Metering to Management: What Electronic Control Adds

Sub-module 16.4.3 asks what happens when the metering forces of the last two lessons are replaced by computation. **Electronic engine control** — in its full form, **FADEC**, Full Authority Digital Engine Control — puts a computer between the pilot's lever and the engine: the lever becomes a request, and the control schedules fuel, and on modern engines ignition timing and even propeller speed, from sensor measurements of the engine and the air. The aero diesel brought FADEC to the piston fleet first, because a common-rail diesel *needs* electronic control; single-lever power control came with it, the propeller and engine managed as one.

What the electronics buy is precision the diaphragm never had: mixture always at its scheduled best, starting automated, limits protected, faults recorded. What they cost is a new maintenance world — software, sensors, electrical power dependence and redundancy — which the rest of this module explores at the familiarisation depth the levels set: Level 1 for Category A, Level 2 for B1 and B3.

**On the ramp:** the lever no longer moves a valve; it files a request. Everything in this module follows from that sentence.

**Key terms:** *Electronic engine control* — Control of an engine's fuel metering (and often ignition and propeller) by an electronic unit acting on sensor data. *FADEC* — Full Authority Digital Engine Control: a digital system with full authority over engine operation within its protection limits. *Single-lever control* — Operation of engine and propeller by one lever, the control system scheduling both — standard on FADEC aero diesels. *Common-rail injection* — A diesel injection system holding fuel at high pressure in a shared rail, with electronically timed injector events. *Engine control unit (ECU)* — The computer at the heart of an electronic engine control system, computing metering from sensor inputs.

---

## Lesson 6.2 — FADEC Layout: Sensors, ECU and Actuators

The layout mirrors Module 14's propulsion picture at piston scale. **Sensors** report the world: manifold pressure and temperature, crankshaft position and speed, cylinder head and coolant temperatures, oil pressure and temperature, throttle lever position, fuel pressure. The **ECU** — usually dual-channel, each channel able to run the engine — computes metering and timing. **Actuators** obey: the fuel metering unit or common-rail injectors, the wastegate on turbocharged engines, the propeller governor interface, and glow or starting aids on diesels.

Electrical power is part of the layout, not an afterthought: FADEC engines carry dedicated alternators or assured battery capacity so the engine keeps running through aircraft electrical failures, and the channels cross-monitor each other, the healthy channel taking over — with the change annunciated — when one disagrees with itself. System layout and components are the syllabus's exact words for this sub-module; be able to draw the loop: sense, compute, actuate, monitor.

**On the ramp:** dual channel does not mean duplicated paperwork only — know which channel is in control and how the changeover shows itself in the cockpit.

**Key terms:** *Channel* — One of the independent computing lanes of a FADEC system, each capable of controlling the engine. *Actuator* — A device converting the ECU's electrical command into mechanical action — a metering valve, injector or wastegate motor. *Manifold pressure sensor* — The sensor reporting induction absolute pressure, a primary input for fuel scheduling. *Crankshaft position sensor* — The sensor giving the ECU engine speed and piston position for injection and ignition timing. *Cross-monitoring* — The continuous comparison by which FADEC channels check each other's health and outputs.

---

## Lesson 6.3 — FADEC Operation: Scheduling, Protection and Redundancy

In operation, the control runs **schedules**: maps of fuel and timing against speed, load and temperature, trimmed continuously by its sensors. Starting becomes a procedure the box flies itself — crank, meter, light, warm — with the pilot monitoring. Limit protection is the operational heart: the FADEC will not over-boost, over-temp or over-speed the engine to satisfy the lever; it delivers the most the limits allow and records the argument. On turbocharged diesels it also flies the wastegate, holding deck pressure through the climb as ambient pressure falls.

Redundancy is operational, not just architectural: a sensor that fails is voted out or replaced by a modelled value, a failed channel hands over, and degradations are annunciated in classes — some for information, some demanding a landing as soon as practicable, all written into the fault memory for the maintenance organisation. The pilot's engine instruments increasingly show *the FADEC's opinion*, computed and filtered — a fact to remember when an indication and the engine's behaviour disagree.

**On the ramp:** protection means the engine may refuse the lever's request — teach pilots to report it, and teach yourself to read the fault memory before condemning hardware.

**Key terms:** *Schedule (control law)* — The programmed relation by which the ECU sets fuel and timing from measured engine and air conditions. *Limit protection* — The FADEC function refusing or trimming commands that would exceed engine limits of boost, temperature or speed. *Fault memory* — The ECU's recorded store of detected faults and exceedances, read by maintenance with the diagnostic tool. *Limp-home mode* — A degraded control mode using substitute values after sensor failure, keeping the engine running at reduced capability. *Deck pressure* — The induction pressure maintained at the turbocharger outlet by wastegate control, held as altitude changes.

---

## Lesson 6.4 — Working With FADEC: Maintenance and Fault Finding

Maintaining a FADEC engine is a change of craft as much as of content. Scheduled work adds software status checks, connector and harness integrity, sensor calibration checks and fault-memory downloads to the traditional inspection. Fault finding runs **from the recorded data outward**: the ECU's memory names the suspect circuit, built-in test isolates it, and line-replaceable units — sensors, actuators, the ECU itself — are exchanged rather than repaired on the line. The discipline that does not change is airworthiness control: software versions are configuration, and loading the wrong one is a modification, not an update.

Two cautions close the module. First, electrical dependence cuts both ways: battery and alternator health are engine-critical items on a FADEC installation, and they are inspected as such. Second, the traditional senses still work — a FADEC engine with a split induction hose or a fouled plug is mechanically sick, and the computer will faithfully schedule fuel for the engine it *thinks* it has. Diagnose the engine, then the electronics, in the order the evidence dictates.

**On the ramp:** download before you disconnect: the fault memory is evidence, and powering down carelessly can be the last thing it ever tells you.

**Key terms:** *Built-in test (BIT)* — Self-test routines by which the control checks its own channels, sensors and actuators and reports failures. *Line-replaceable unit (LRU)* — A unit designed for removal and replacement on the line without repair at that level — sensors, actuators and ECUs in a FADEC system. *Software configuration* — The controlled identity of the software loaded in an ECU; changing it is controlled maintenance, recorded like a part change. *Diagnostic tool* — The approved laptop or device used to read fault memory, run tests and load software on an electronic engine control. *Annunciation* — The cockpit presentation of a system state or fault class, telling the crew what the control has detected or done.

**Licence bridge:** this module teaches sub-module **16.4.3 Electronic Engine Control** of Appendix I to Part-66, at **Level 1 for Category A (A2/A4)**, **Level 2 for Category B1 (B1.2/B1.4)** and **Level 2 for Category B3**. The Module 16 examinations, under Appendix II to Part-66, are **Category A — 52 multiple-choice questions in 65 minutes, Category B1 — 76 multiple-choice questions in 95 minutes and Category B3 — 76 multiple-choice questions in 95 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 16 exists only in the Category A, Category B1 and Category B3 tracks (piston subcategories). The Module 16 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Electronic engine control | Control of an engine's fuel metering (and often ignition and propeller) by an electronic unit acting on sensor data. |
| FADEC | Full Authority Digital Engine Control: a digital system with full authority over engine operation within its protection limits. |
| Single-lever control | Operation of engine and propeller by one lever, the control system scheduling both — standard on FADEC aero diesels. |
| Common-rail injection | A diesel injection system holding fuel at high pressure in a shared rail, with electronically timed injector events. |
| Engine control unit (ECU) | The computer at the heart of an electronic engine control system, computing metering from sensor inputs. |
| Channel | One of the independent computing lanes of a FADEC system, each capable of controlling the engine. |
| Actuator | A device converting the ECU's electrical command into mechanical action — a metering valve, injector or wastegate motor. |
| Manifold pressure sensor | The sensor reporting induction absolute pressure, a primary input for fuel scheduling. |
| Crankshaft position sensor | The sensor giving the ECU engine speed and piston position for injection and ignition timing. |
| Cross-monitoring | The continuous comparison by which FADEC channels check each other's health and outputs. |
| Schedule (control law) | The programmed relation by which the ECU sets fuel and timing from measured engine and air conditions. |
| Limit protection | The FADEC function refusing or trimming commands that would exceed engine limits of boost, temperature or speed. |
| Fault memory | The ECU's recorded store of detected faults and exceedances, read by maintenance with the diagnostic tool. |
| Limp-home mode | A degraded control mode using substitute values after sensor failure, keeping the engine running at reduced capability. |
| Deck pressure | The induction pressure maintained at the turbocharger outlet by wastegate control, held as altitude changes. |
| Built-in test (BIT) | Self-test routines by which the control checks its own channels, sensors and actuators and reports failures. |
| Line-replaceable unit (LRU) | A unit designed for removal and replacement on the line without repair at that level — sensors, actuators and ECUs in a FADEC system. |
| Software configuration | The controlled identity of the software loaded in an ECU; changing it is controlled maintenance, recorded like a part change. |
| Diagnostic tool | The approved laptop or device used to read fault memory, run tests and load software on an electronic engine control. |
| Annunciation | The cockpit presentation of a system state or fault class, telling the crew what the control has detected or done. |
