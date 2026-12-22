# EASA One · Module 12 — Module 16: 12.17 Integrated Modular Avionics (ATA 42) — and the Reserved 12.16

*This module teaches sub-module 12.17 (ATA 42), integrated modular avionics — overall description and theory, the core system and network, and typical layouts, at Level 1 for A3/A4 and Level 2 for B1.3/B1.4 — and it begins by recording an absence: sub-module 12.16 is (Reserved) in Appendix I, with no topics and no levels, and this course teaches that fact rather than inventing a subject to fill the number.*

---

## Lesson 16.1 — The Reserved 12.16: Reading a Syllabus Honestly

This module begins with an absence, deliberately. In Appendix I as it stands, the numbering of Module 12 runs 12.15 (Lights) and then **12.17** — because **12.16 is marked '(Reserved)'**: the legislator holds the number for a future subject, and today it has no topics, no levels and no examinable content. Older syllabi — and some other jurisdictions' versions of Part-66 — used 12.16 for pneumatic/vacuum systems; in the current EU text that is not a Module 12 line, and a course built on the official text must say so rather than quietly teaching a ghost sub-module. Reading a syllabus honestly means teaching its silences as facts.

The practical consequence for the candidate is small and liberating: there is no 12.16 to learn. The professional consequence is larger: regulatory texts are living documents, numbers get reserved, moved and reused, and the mechanic who checks the current text — rather than a remembered one — is the mechanic whose knowledge matches the licence. This course's syllabus audit records the reservation expressly, and the module now proceeds to what does exist: 12.17, integrated modular avionics.

**On the ramp:** when a number is missing from a syllabus, a manual or a parts list, ask what the gap means before filling it from memory. Reserved, deleted and never-existed are three different answers.

**Key terms:** *Reserved (syllabus)* — A sub-module number held by the legislator for future use, with no current topics or knowledge levels. *Appendix I* — The Part-66 appendix of basic knowledge requirements whose current text defines what is examinable. *Syllabus audit* — The recorded check of a course's coverage against the current official syllabus text. *Knowledge level* — The depth (1, 2 or 3) Appendix I assigns to a sub-module for a category. *Ghost content* — Material taught from superseded syllabus versions that the current text no longer contains.

---

## Lesson 16.2 — IMA: Overall System Description and Theory

Sub-module 12.17(a) asks for the **overall system description and theory** of **integrated modular avionics**: instead of one box per function, computing functions are hosted as software applications on shared modular hardware — line-replaceable modules in a cabinet, sharing processing, memory, power and network — with strict **partitioning** so that functions of different criticality share the cabinet without sharing each other's faults. The syllabus lists the functions that may typically be integrated: **bleed management, air pressure control, air ventilation and control, avionics and cockpit ventilation control, temperature control, air traffic communication, avionics communication router, electrical load management, circuit breaker monitoring, electrical system BITE, fuel management, steering control, landing gear extension and retraction, tyre pressure indication, oleo pressure indication, brake temperature monitoring**, and more of the same kind.

The theory's core ideas are the ones Module 5 teaches in depth and Module 12 needs at Level 2: shared resources with guaranteed partitioning; applications loaded as **software parts** with configuration control as strict as hardware part numbers; a **core system** (the cabinet, its operating system and network) that is type-certified as the platform the applications run on. For the helicopter B1, IMA arrives as the architecture behind the panel of larger modern types: the 'boxes' are increasingly functions, and the maintenance actions are increasingly configuration and loading actions.

**On the ramp:** on an IMA aircraft, ask of every function: where does it live, what does it share, and what is its software part number? The cabinet replaced the box; configuration replaced the spanner for half the diagnosis.

**Key terms:** *IMA* — Integrated modular avionics: avionics functions hosted as software applications on shared modular computing hardware. *Partitioning* — The guaranteed separation of hosted applications so a fault in one cannot corrupt another sharing the same hardware. *Core system* — The IMA platform — cabinet, modules, operating system and network — on which applications are hosted. *Software part* — A loadable application or data item controlled by part number like hardware. *Line-replaceable module* — A module of the IMA cabinet removable on the line, hosting one or more applications.

---

## Lesson 16.3 — The Core System and Network Components

The **core system** is IMA's platform: processing modules, input/output modules that speak to the aircraft's sensors and actuators, power supplies, and the cabinet itself — all running a real-time operating system that schedules the hosted applications in their partitions. The **network components** bind it: the aircraft's deterministic data network (the AFDX/ARINC 664 family on larger types, with switches and end systems) carrying the functions' traffic with guaranteed bandwidth and latency, replacing the loom of point-to-point wiring that federated systems grew. Redundancy is architectural: duplicated networks, modules and supplies, so that the platform survives the failures its BITE reports.

For maintenance, the core system changes the meaning of a 'box swap': the replaceable item is a module whose personality is its loaded software and configuration; the network is a system to be tested (switches, ports, data loads) rather than a cable to be rung out; and the fault history lives in the platform's own maintenance functions (Lesson 12.18's territory). The B1 at Level 2 needs the architecture fluently — what the core provides, what the network guarantees, where redundancy sits — because troubleshooting an IMA function starts by locating it in that architecture.

**On the ramp:** troubleshoot IMA in layers: application, module, network, aircraft interface. A function fault is an address in that stack — find the layer before changing the part.

**Key terms:** *Real-time operating system* — The IMA platform software scheduling hosted applications within their partitions and time guarantees. *AFDX / ARINC 664* — The deterministic switched Ethernet aircraft data network family used by IMA installations. *End system* — The network interface embedding a hosted function into the aircraft data network. *Input/output module* — The IMA module interfacing the platform to the aircraft's sensors, actuators and discrete signals. *Data load* — The controlled transfer of software parts and configuration into the platform.

---

## Lesson 16.4 — Typical System Layouts of IMA

Sub-module 12.17(b) closes with **typical system layouts**: how the theory is arranged on real aircraft — cabinets (often duplicated, in the avionics bay), their module populations, the network's duplicated switches and paths, the remote data concentrators that gather local signals near their sources and speak network to the core, and the displays and controls through which the hosted functions meet the crew. Layouts vary by manufacturer philosophy, but the grammar is constant: concentrate locally, compute centrally (and redundantly), distribute by network, display integrated.

The maintenance reading of a layout is the skill examined: given the layout, predict the failure's face — a concentrator's loss takes its local signals, a network leg's loss is invisible until its duplicate follows, a core module's loss moves its functions to their redundant host or annunciates them lost. The layout diagram is therefore kept with the system's other maps (hydraulic, electrical, fuel) as a working document: on the modern helicopter, the avionics architecture *is* one of the aircraft's systems, and it is maintained — loaded, configured, tested — as one.

**On the ramp:** keep the IMA layout with the aircraft's other system maps. When a function fails, the first question is architectural: what does it share, and with what has it failed in company?

**Key terms:** *Remote data concentrator* — A unit gathering local sensor/actuator signals and interfacing them to the IMA network near their source. *Avionics bay* — The compartment housing the IMA cabinets and avionics units, with its cooling and installation provisions. *Redundant host* — The duplicate module/platform element that takes over a function on failure of its primary. *System layout* — The arrangement diagram of a system's components, paths and redundancies. *Failure face* — The observable pattern of lost functions and warnings produced by a given element's failure.

**Licence bridge:** Appendix I assigns **sub-module 12.17, Integrated modular avionics (ATA 42): (a) overall system description and theory, and (b) typical system layouts, each at Level 1 for A3/A4 and Level 2 for B1.3/B1.4**; **sub-module 12.16 is (Reserved) in Appendix I and carries no topics or levels**. The Module 12 examination, under Appendix II to Part-66, is: **A3 and A4 — 100 multiple-choice questions in 125 minutes; B1.3 and B1.4 — 128 in 160 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 12 does not exist in the Category B2 or B3 tracks.

---

## Module 16 Glossary

| Term | Meaning |
|---|---|
| Reserved (syllabus) | A sub-module number held by the legislator for future use, with no current topics or knowledge levels. |
| Appendix I | The Part-66 appendix of basic knowledge requirements whose current text defines what is examinable. |
| Syllabus audit | The recorded check of a course's coverage against the current official syllabus text. |
| Knowledge level | The depth (1, 2 or 3) Appendix I assigns to a sub-module for a category. |
| Ghost content | Material taught from superseded syllabus versions that the current text no longer contains. |
| IMA | Integrated modular avionics: avionics functions hosted as software applications on shared modular computing hardware. |
| Partitioning | The guaranteed separation of hosted applications so a fault in one cannot corrupt another sharing the same hardware. |
| Core system | The IMA platform — cabinet, modules, operating system and network — on which applications are hosted. |
| Software part | A loadable application or data item controlled by part number like hardware. |
| Line-replaceable module | A module of the IMA cabinet removable on the line, hosting one or more applications. |
| Real-time operating system | The IMA platform software scheduling hosted applications within their partitions and time guarantees. |
| AFDX / ARINC 664 | The deterministic switched Ethernet aircraft data network family used by IMA installations. |
| End system | The network interface embedding a hosted function into the aircraft data network. |
| Input/output module | The IMA module interfacing the platform to the aircraft's sensors, actuators and discrete signals. |
| Data load | The controlled transfer of software parts and configuration into the platform. |
| Remote data concentrator | A unit gathering local sensor/actuator signals and interfacing them to the IMA network near their source. |
| Avionics bay | The compartment housing the IMA cabinets and avionics units, with its cooling and installation provisions. |
| Redundant host | The duplicate module/platform element that takes over a function on failure of its primary. |
| System layout | The arrangement diagram of a system's components, paths and redundancies. |
| Failure face | The observable pattern of lost functions and warnings produced by a given element's failure. |
