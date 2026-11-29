# FAM One · A330 — Module 3: CFDS, BITE and System Tests

*Start from zero: before the A330's CMS, Airbus aircraft used the CFDS — the Centralized Fault Display System. The names differ (CFDIU instead of CMC) but the philosophy is identical, and the CFDS training text states it cleanly. This module teaches that shared philosophy and then the practical BITE/test tasks from the exercise set. Where a detail belongs to the A320-family CFDS text, the lesson says so — the working method transfers; always confirm the procedure in the A330 AMM.*

*Sources: CFDS.pdf (A320-family TTM, ATA 31) and the CFDS Exercises folder (short AMM BITE/test task PDFs).*

---

## Lesson 3.1 — CFDS Architecture and Modes

The CFDS is the BITEs of the aircraft systems **plus** one central unit, the **CFDIU** (Centralized Fault Display Interface Unit). Each BITE monitors its system permanently; when it detects a failure it stores it in its own memory and transmits it to the CFDIU. The CFDIU centralizes all failure information, and reading or printing is done **in the cockpit**, through the MCDUs. The Flight Warning Computers send the ECAM messages to the CFDIU by ARINC 429 buses, and the CFDIU memorizes them to build the ECAM report.

Two modes:

- **Normal mode** — in flight the CFDS **always** operates in normal mode: the CFDIU scans the connected system outputs and memorizes failure messages.
- **Menu mode** — the CFDIU talks to **one computer at a time** to read its BITE memory and initiate tests. Menu mode can be selected **on ground only**, and selecting it **interrupts** normal mode.

Memorization also changes with the phase: the full BITE functions and memorization operate in flight; on the ground, memorization is done **only in the BITEs**. Most BITEs memorize the reports of the **64 previous legs**.

**On the ramp:** menu mode is a ground tool by design. If a test will not start in flight conditions, that is the system protecting normal-mode recording, not a defect.

**Key terms:** *CFDIU* — the CFDS central unit (the CMS equivalent is the CMC). *Leg* — one flight. *Menu mode* — one-to-one dialogue with a single system computer for BITE reading and tests.

---

## Lesson 3.2 — CFDS Reports: From Current Leg to Post Flight Report

Reports exist so the mechanic can **correlate** messages — each report entry carries the message text with its **time, flight phase and ATA reference**.

- **Current Leg Report / Last Leg Report** — a Current Leg Report is built up during the flight; after the flight its title becomes **Last Leg Report**. It presents the failure messages of all systems for that flight, and it **correlates** each "SOURCE" failure message with the resulting messages: SOURCE is the system affected by the failure; IDENTIFIER is a system affected by an **external** failure correlated with that source. The CFDIU memorizes up to **40 lines** of failure messages.
- **Current / Last Leg ECAM Report** — the same idea for warnings: the warning messages shown on the upper ECAM display during the flight, each with ATA reference, flight phase and time. Repeated identical consecutive warnings are memorized **once**, with an occurrence counter in brackets at the end of the message, counting to a maximum of **8**. Capacity is also **40 lines**.
- **Post Flight Report (PFR)** — simply the **sum of the Last Leg Report and the Last Leg ECAM Report**. It can only be **printed on ground**.

Recording boundaries matter when you interpret a report: PFR recording **begins** at first engine start + 3 minutes if the flight number was inserted before first engine start (otherwise, when aircraft speed exceeds 80 knots), and **ends** when speed drops below 80 knots + 30 seconds.

**On the ramp:** a fault that appears "missing" from a report is often a timing question — did it occur inside the recording window, and was it the ninth identical warning where only the counter moved?

**Key terms:** *Correlation* — linking a source failure to the identifier messages it caused. *Occurrence counter* — the bracketed count of repeated identical warnings.

---

## Lesson 3.3 — CFDS System Types and Failure Gravity

The CFDS text classifies connected systems the same way the CMS does, with concrete examples:

- **Type 1** — most systems. They memorize failures from the **last 64 flight legs** and connect to the CFDIU by ARINC 429 input **and** output buses. Configurations include a **single computer** (example: a VHF transceiver), a **multi-computer** system where one computer concentrates the others' maintenance data (example: the FMGC/FAC group), and a **duplicated system** — two subsystems inside one unit (example: an ADIRU containing ADR and IR subsystems).
- **Type 2** — memorizes **only the last flight leg**; a discrete signal initiates its test (example in the text: the avionics ventilation computer, AEVC — the subject of Module 4).
- **Type 3** — linked by **only two discrete signals**; it **cannot memorize** failure messages. One discrete is the test/reset input, the other is the output that says whether the system is OK (example: a transformer rectifier unit).

Failure **gravity** in CFDS terms (note: this is the CFDS document's wording — compare with the CMS classes in Module 2 before applying it to an A330 task):

- **Class 1** — most serious; immediate maintenance action, subject to the MEL.
- **Class 2** — may have consequences **if a second failure occurs**; must be repaired **within 10 days**.
- **Class 3** — can be left uncorrected until the **next scheduled maintenance check**.

Internal/external logic is identical to the CMS: the system where the failure truly is reports an **internal** failure; systems affected by it report **external** failures. The text's example: an angle-of-attack sensor failure is internal to the air data system, while the other systems using that data report it as external.

**On the ramp:** know which type you are interrogating before you promise anyone a history printout — a type 3 system has no history to give.

**Key terms:** *ADIRU* — Air Data Inertial Reference Unit (ADR + IR in one unit). *FMGC / FAC* — flight management and guidance / flight augmentation computers. *AEVC* — avionics equipment ventilation computer.

---

## Lesson 3.4 — BITE and System Tests: The Exercise Set

The exercise folder is a set of short, real AMM test tasks — the ground-level skill behind menu/interactive mode. Their pattern is constant: access the **SYSTEM REPORT/TEST** menu, select the system, run the named test, and read the BITE result. Tasks in the set include, among others:

- **System test / interface test / ground scanning of the ADR**, and **system test of the inertial reference (IR)** — air data and inertial reference checks.
- **Self-test of the ECB** (electronic control box).
- **Operational tests via CFDS** — of the battery charge limiter, of the emergency generator control unit (GCU), of engine fire/overheat detection, and of power interlocks and status monitoring.
- **BITE test of the BMC** (bleed monitoring computer) and an operational test of the engine bleed system's current status.
- **Operational check of the EVMU** (engine vibration monitoring unit) through CFDS.
- **Status Report (BITE)** tasks — for example the fuel quantity/status report task, whose job set-up shows the standard discipline: safety barriers and warnings first, ground safety locks on the landing gear, and the aircraft electrically energized by the referenced procedure (external power, APU or engine) before any test is run.

The lesson in the set is procedural, not memorization: every test starts from the AMM task — referenced energizing procedure, safety devices in position — and ends with a BITE result you record, not an impression you remember.

**On the ramp:** a BITE test result is evidence for the troubleshooting record. Run the task as written, write down what the BITE actually said, and let the TSM — not optimism — decide the next step.

**Licence bridge:** BITE testing is the practical core of the licence troubleshooting skill set: isolate by test, confirm by result, and record — the same sequence examiners look for in practical assessments, whatever the aircraft type.

## Module 3 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ADR / IR | Air data reference / inertial reference (the two halves of an ADIRU) |
| AEVC | Avionics equipment ventilation computer |
| BCL | Battery charge limiter |
| BMC | Bleed monitoring computer |
| CFDIU | Centralized Fault Display Interface Unit |
| ECB | Electronic control box |
| EVMU | Engine vibration monitoring unit |
| GCU | Generator control unit |
| Ground scanning | A CFDS test mode that interrogates a system on the ground |
