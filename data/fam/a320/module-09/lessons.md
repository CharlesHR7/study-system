# FAM One · A320 — Module 9: Maintenance Systems: CFDS Deep Dive, BITE and Troubleshooting

*Familiarization level — ramp & transit refreshment. This module is part of the A320 Familiarization course: orientation and refreshment only, NOT a type course and NOT certification training. Always work to the AMM, TSM and MEL.*

## Lesson 9.1 — CFDS Modes: Normal Scanning Versus Menu Dialogue

The CFDS works in two modes. In normal mode - the only mode in flight - the CFDIU continuously scans the connected systems, collects their failure messages, and builds the current leg reports. In menu mode, available only on the ground, the CFDIU talks to one system computer at a time so maintenance can read that computer's BITE memory and run its tests; selecting menu mode interrupts normal mode operation. Memorisation also changes with phase: in flight the full BITE functions and memorisation run; on the ground, memorisation happens only inside the BITEs, which keep separate flight and ground memory zones.

**On the ramp:** Menu mode is a ground tool by design. If a test 'cannot be selected' in flight, that is the architecture protecting the flight, not a fault.

**Key terms:** Normal mode - automatic scanning and report building. Menu mode - ground-only, one system at a time, for BITE reading and tests.

## Lesson 9.2 — The Reports: Last Leg, ECAM Report and the PFR

Three reports organise CFDS information. The Last/Current Leg Report lists the failure messages from all systems for the flight in progress (current) or just completed (last), each with its ATA reference, flight phase and time; it also correlates a SOURCE failure with the resulting failures it caused, the affected systems being named as IDENTIFIERS. The Last/Current Leg ECAM Report lists the warning messages that appeared on the upper ECAM, again with ATA, phase and time, storing up to about 40 lines and counting repeated identical warnings (the count, up to 8, appears in brackets). The Post Flight Report (PFR) is simply the sum of the two reports, and it can only be printed on the ground. PFR recording starts at first engine start plus 3 minutes if the flight number was inserted before start (otherwise at 80 knots) and ends at 80 knots plus 30 seconds after landing.

**On the ramp:** Read the PFR as two documents stapled together: what the systems reported (leg report) and what the crew actually saw (ECAM report). A message in one but not the other is itself diagnostic information.

**Key terms:** SOURCE - the system where a failure originated. IDENTIFIER - a system affected by an external (resulting) failure. PFR - Post Flight Report = leg report + ECAM report.

## Lesson 9.3 — Internal, External and the Three System Types

Each BITE distinguishes internal failures (detected inside its own system - for example an angle-of-attack sensor failure detected by the air data system) from external failures (the same event reported by systems A, B and C that were affected by it). Only the source system reports internal; everyone downstream reports external - which is how the CFDIU correlation works. Systems come in three types: type 1 systems, the majority, memorise failures from the last 64 flight legs and connect to the CFDIU over ARINC 429 input and output buses; type 3 systems in the detailed manual are the simple monitored type, using a discrete input to start a test or reset and a discrete output to show whether the system is OK (the transformer rectifier unit is the manual's example). Failure gravity in the detailed manual matches the refreshment classes: class 1 needs immediate maintenance action subject to the MEL, class 2 must be repaired within 10 days, and class 3 may wait until the next scheduled check.

**On the ramp:** One internal failure with three external followers is one snag, not four. The transit mechanic who reports the SOURCE saves three unnecessary component changes.

**Key terms:** ARINC 429 - the data bus standard linking systems to the CFDIU. Discrete - a simple on/off signal, not a data bus.

## Lesson 9.4 — BITE and Operational Tests You Will Actually Run

The CFDS exercises source is a list of real AMM test tasks run through the CFDS, and it shows the shape of line troubleshooting: BITE tests (TCAS, VOR/marker, weather radar, EIS system test, ADR system test), operational tests (reading the current status of the engine bleed air system, the ECB self-test for the APU, avionics smoke detection, the battery charge limiter test through the CFDS, ignition system test, engine fire and overheat detection test with the CFDS) and ground scanning of the central warning system and of the ADR. The pattern is constant: select the system in the CFDS menu mode on the ground, run the AMM-referenced test, and let the BITE report internal or external results.

**On the ramp:** A test without its AMM task number is folklore. The exercises list exists so every CFDS test you run traces to a task - quote the task in the write-up.

**Key terms:** Ground scanning - a CFDS function that interrogates a system's current state. ECB self-test - the APU control box's own BITE run.

## Lesson 9.5 — TSM Philosophy and No-Fault-Found Discipline

Two supporting sources shape how you finish a transit snag. The Troubleshooting Manual exists to take you from a CFDS/ECAM symptom to the faulty item by a structured path - use its philosophy: confirm the symptom, read all correlated messages, test before you replace. The No Fault Found (NFF) material for the A320/A330 addresses the other end of the job: components removed and later found serviceable. NFF discipline means reproducing the fault where possible, checking the external-failure correlation before condemning a box, and recording exactly what was tested - because a 'no fault found' removal that was never actually faulty costs a shop visit and teaches the system nothing.

**On the ramp:** Swapping a box to see if the message moves is the most expensive troubleshooting method ever invented. The CFDS correlation, the TSM path and one honest BITE test beat it every day.

**Key terms:** TSM - Troubleshooting Manual. NFF - No Fault Found, a removed unit that tests serviceable.

## Licence bridge — Module 9

Central maintenance systems are ATA 45 in the wider syllabus and a growing E-licence topic. The source/identifier correlation here is the same fault-isolation logic the TSM - and licence troubleshooting questions - are built on.

## Module 9 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ARINC 429 | Data bus linking system BITEs to the CFDIU |
| IDENTIFIER | System affected by a resulting (external) failure |
| Menu mode | Ground-only CFDS dialogue with one system at a time |
| NFF | No Fault Found |
| Normal mode | Automatic in-flight CFDS scanning mode |
| PFR | Post Flight Report (leg report + ECAM report) |
| SOURCE | System where a failure originated |
