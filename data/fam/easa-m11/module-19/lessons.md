# EASA One · Module 11 — Module 19: 11.18 On-Board Maintenance Systems (ATA 45)

*Sub-module 11.18 introduces the aircraft that maintains itself on paper: the central maintenance computer that collects every system's fault reports, the data loading that keeps its software current, the electronic library that replaces the paper manuals on board, and the structure monitoring that watches damage tolerance work. A turbine B1.1 subject, at Level 2.*

---

## Lesson 19.1 — Central Maintenance Computers

The **central maintenance computer (CMC)** is the aircraft's own logbook-keeper of faults. Every major system in this module — hydraulics, fuel, electrics, flight controls — runs its built-in tests and reports its failures, in flight and on the ground, to the CMC, which **correlates** them (a single root failure may light up six systems' complaints; the CMC's correlation is the first step from symptoms to cause), stores them by flight leg, and presents them to the technician through the multipurpose control and display unit or a maintenance laptop: fault messages with their codes, the **fault identification** data that points into the fault isolation manual, and the ground tests each system offers to prove itself after repair.

The CMC changes the technician's craft without replacing it: the fault message is a witness statement, not a verdict — sensors lie, wiring fails between the system and the computer, and a message's absence proves only that no monitor saw a fault. The manual's discipline stands: confirm the fault, isolate by test, repair, then use the CMC's own tests to prove the repair and clear the history — leaving the aircraft with a clean memory and a written record that agree.

For the examination, hold the architecture: member systems with BITE, a central collector and correlator, a presentation interface, and the ground-test menu — that is the on-board maintenance system in one sentence.

**On the ramp:** a fault message is a witness, not a verdict. Witnesses are mistaken, coached by wiring faults and dead sensors — cross-examine with a test before you change the box.

**Key terms:** *Central maintenance computer* — The computer collecting, correlating and presenting fault reports from the aircraft's systems. *BITE* — Built-in test equipment within a system, detecting and reporting its faults. *Fault isolation manual* — The manual mapping fault messages and symptoms to isolation procedures. *Correlation (CMC)* — The CMC's grouping of related fault messages to a probable root cause. *Ground test* — A system test initiated from the maintenance system to prove function after repair.

---

## Lesson 19.2 — Data Loading and the Electronic Library

Two of 11.18's named systems serve the aircraft's information rather than its faults. The **data loading system** is the controlled path by which software and databases enter the aircraft: navigation databases on their 28-day cycle, system software loads, and configuration data — loaded through data loaders (historically disk, now network and portable devices) under configuration control, with part numbers, versions and post-load checks recorded, because an aircraft's software state is part of its type design and a wrong load is a modification nobody approved.

The **electronic library system** is the on-board library: the flight crew's and technician's manuals — operations manuals, checklists, performance data — held electronically, kept current by the same loading discipline, and increasingly integrated with the **electronic flight bag**. Its airworthiness point is currency: an out-of-date database or manual is a defect with a date on it, and the loading records are its proof.

Both systems teach the same lesson: on a modern aircraft, **data is a part**. It has a part number, a version, an installation procedure and a record — and it is maintained with a part's discipline.

**On the ramp:** a database load is a part change. Part number, version, post-load check, record — skip one and the aircraft's configuration is a rumour.

**Key terms:** *Data loading system* — The controlled system for loading software and databases into aircraft computers. *Navigation database* — The cyclically updated database of navigation data used by the flight management system. *Electronic library system* — The on-board electronic storage of manuals and operational information. *Configuration control* — The discipline ensuring the aircraft's hardware and software state matches its approved configuration. *Electronic flight bag* — The crew's electronic device hosting manuals, charts and performance applications.

---

## Lesson 19.3 — Printing and Structure Monitoring

The remaining named functions of 11.18 look in two directions. **Printing** is the flight deck's hard-copy output — the printer that produces the fault reports, the ACARS messages, the load sheets and the weather printouts the crew works with on paper. It is a small system with a large operational footprint (a crew without a printer works around it all day) and its servicing is consumables, paper paths and the interface tests of the systems that print through it.

**Structure monitoring — damage tolerance monitoring** — is the on-board system's longest view: the recording of the loads and cycles the structure actually lives — flight cycles, hours, hard-landing and overweight events, gust and manoeuvre spectra on monitored types — feeding the damage-tolerance programme of Module 11.2 with the aircraft's real history. Where health and usage monitoring is fitted, the structure's remaining life is computed from what the aircraft did, not from what the schedule assumed. For the technician, the system's output is a task generator: an exceedance recorded is an inspection raised, and the inspection is not optional because the recorder, not a witness, reported it.

Together the two functions close 11.18's portrait: the on-board maintenance system remembers everything — faults, loads, cycles, software — and the modern technician's first diagnostic act is to ask the aircraft what it remembers.

**On the ramp:** when the aircraft records an exceedance, the inspection it raises is the system working, not the system complaining. Do the inspection the recorder bought with its evidence.

**Key terms:** *Structure monitoring* — The recording of structural loads, cycles and events to support the damage-tolerance programme. *Exceedance* — A recorded event beyond a limit — hard landing, overweight, overspeed — raising an inspection. *Health and usage monitoring* — Systems tracking component and structural usage to compute remaining life from actual history. *Flight deck printer* — The printer producing fault reports and operational documents on the flight deck. *Damage tolerance monitoring* — The use of recorded usage data to manage structural inspection by actual rather than assumed history.

---

## Lesson 19.4 — Working With the On-Board Maintenance System

The module closes with the craft of using the system well. The workflow it teaches: **read before you reset** — interrogate the CMC and record the fault history before power cycles and box changes scatter the evidence; **test before you change** — use the member system's own ground tests to confirm the message's story; **change on evidence** — and when a unit is changed, the CMC's post-repair test is part of the change, not an optional epilogue; **clear and record** — clear the fault history by the manual's procedure and write the technical log entry that the next shift, and the next station, will read as the aircraft's memory of the event.

The system's limits deserve the same respect as its powers: intermittent faults hide from ground tests (the CMC's in-flight snapshots and the crew's reports are then the evidence), no-fault-found is a result with its own procedures, and a maintenance system can only report what its member systems can sense — the unmonitored failure is found by the older instruments: eyes, ears, hands and the walkaround.

That balance — trust the memory, verify with the senses — is the B1.1 technician's working method on every system in this course, and the fitting close to the on-board maintenance module.

**On the ramp:** interrogate before you reset. A power cycle is the shredder of fault history — read the aircraft's memory first, write yours second.

**Key terms:** *No fault found* — The result when a reported fault cannot be reproduced or isolated, managed by its own procedures. *Intermittent fault* — A fault occurring irregularly, often absent during ground tests. *Technical log* — The aircraft's official record of defects, actions and releases. *Post-repair test* — The ground test proving a system after repair, run through the maintenance system. *Fault history* — The CMC's stored record of fault messages by flight leg.

**Licence bridge:** — **Sub-module 11.18, On-board maintenance systems (ATA 45)** is examined at **Level 1 for A1 and Level 2 for B1.1 only** — it is not required for A2, B1.2, B1.E or B3. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.

---

## Module 19 Glossary

| Term | Meaning |
|---|---|
| Central maintenance computer | The computer collecting, correlating and presenting fault reports from the aircraft's systems |
| BITE | Built-in test equipment within a system, detecting and reporting its faults |
| Fault isolation manual | The manual mapping fault messages and symptoms to isolation procedures |
| Correlation (CMC) | The CMC's grouping of related fault messages to a probable root cause |
| Ground test | A system test initiated from the maintenance system to prove function after repair |
| Data loading system | The controlled system for loading software and databases into aircraft computers |
| Navigation database | The cyclically updated database of navigation data used by the flight management system |
| Electronic library system | The on-board electronic storage of manuals and operational information |
| Configuration control | The discipline ensuring the aircraft's hardware and software state matches its approved configuration |
| Electronic flight bag | The crew's electronic device hosting manuals, charts and performance applications |
| Structure monitoring | The recording of structural loads, cycles and events to support the damage-tolerance programme |
| Exceedance | A recorded event beyond a limit — hard landing, overweight, overspeed — raising an inspection |
| Health and usage monitoring | Systems tracking component and structural usage to compute remaining life from actual history |
| Flight deck printer | The printer producing fault reports and operational documents on the flight deck |
| Damage tolerance monitoring | The use of recorded usage data to manage structural inspection by actual rather than assumed history |
| No fault found | The result when a reported fault cannot be reproduced or isolated, managed by its own procedures |
| Intermittent fault | A fault occurring irregularly, often absent during ground tests |
| Technical log | The aircraft's official record of defects, actions and releases |
| Post-repair test | The ground test proving a system after repair, run through the maintenance system |
| Fault history | The CMC's stored record of fault messages by flight leg |
