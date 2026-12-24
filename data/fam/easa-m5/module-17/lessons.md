# EASA One · Module 5 — Module 17: 5.15 Typical Electronic/Digital Aircraft Systems

*Sub-module 5.15 is the capstone: the typical electronic and digital systems of the aircraft — EFIS, ECAM and EICAS, the FMS, fly-by-wire, GPS and IRS, TCAS, integrated modular avionics, ACARS, cabin and information systems — assembled from everything the module has taught.*

---

## Lesson 17.1 — The Flight Deck Systems: EFIS, ECAM/EICAS and the FMS

The capstone sub-module assembles everything. **EFIS** — the electronic flight instrument system — is 5.1's arrangement wearing its working name: air data and inertial sources, symbol generators, PFD and ND (5.11). **ECAM** (Airbus) and **EICAS** (Boeing) are the centralised alerting philosophy made glass: engine parameters primary, system synoptics on demand, and warnings computed by flight warning computers that watch hundreds of parameters and present the crew not raw failures but **procedures** — the fault, its consequences, and the actions in order. The **FMS** — flight management system — is the aircraft's navigator-clerk: position from its sensors, the route from its database (5.13), guidance for the autopilot, predictions of time and fuel — the system that turned navigation from an art of fixes into the management of a plan.

<img src="/figures/originals/eicas-schematic-fig4-29-easa-m5-17-1.jpg" alt="Schematic of an engine indicating and crew alerting system (EICAS)" width="720" loading="lazy" decoding="async">

*Figure — Schematic of an engine indicating and crew alerting system (EICAS) — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-29 (U.S. Government work, public domain).*


For the maintainer, these are not three systems but one ecology: they share sensors (an ADC fault is an EFIS, ECAM and FMS event simultaneously), share buses, and cross-feed their BITE through the central maintenance system. Troubleshooting at this level is ecology work: find the shared ancestor of the symptoms — source, bus or power — before treating any of the descendants.

**On the ramp:** three systems complaining together are one system complaining: their common ancestor — sensor, bus, power — is the fault. Treat ancestors, not descendants.

**Key terms:** *EFIS* — Electronic flight instrument system: the sensors, symbol generators and displays presenting PFD and ND formats. *Flight warning computer* — The computer that monitors aircraft systems and generates ECAM/EICAS warnings, cautions and procedures. *FMS (flight management system)* — The system that computes position, holds the route and database, and provides guidance and predictions for the flight.


---

## Lesson 17.2 — Guidance and Protection: Fly-by-Wire, GPS and IRS

**Fly-by-wire (FBW)** replaces the cable runs of Module 11 with the full chain of this module: pilot inputs sensed (5.3), computed by flight control computers applying **control laws** (5.5–5.8), transmitted on buses (5.4), driving actuators — with envelope protection computed in the same breath: the aircraft that will not let itself be stalled or overstressed by demand, because the computers stand between the sidestick and the surface. Its maintenance signature is the control law's **reversion**: degraded modes (alternate, direct law) that announce a loss of protections and must be understood as designed behaviours, not failures. **GPS** brings position from orbit: satellite ranging by signal travel time, needing four satellites for a three-dimensional fix with time, its integrity monitored (RAIM) because the whole navigation ecology leans on it.

The **IRS** — inertial reference system — is GPS's opposite temperament: entirely self-contained, gyros and accelerometers integrating motion from a known start, owing nothing to any signal outside the aircraft — and drifting, slowly, as integrators must. Modern navigation marries the two (GPS/IRS hybridisation): the inertial's smoothness and independence correcting the satellite's jumps, the satellite's absoluteness bounding the inertial's drift. Two philosophies, each covering the other's weakness — the module's redundancy lesson written at system scale.

**On the ramp:** know your law reversions cold. A crew reporting 'the aircraft feels different' after a degradation may be describing direct law exactly as designed — the maintainer who cannot name the mode cannot judge the report.

**Key terms:** *Fly-by-wire (FBW)* — A flight control system in which pilot demands are sensed, computed into control laws by computers, and transmitted electrically to actuators. *Control law* — The software-defined relationship between pilot demand and surface movement, including envelope protections; degraded laws (alternate, direct) apply after failures. *IRS (inertial reference system)* — A self-contained navigation system using gyroscopes and accelerometers to derive position, velocity and attitude by integration. *GPS* — The global positioning system: position derived from the travel time of signals from a constellation of satellites; four satellites give a 3D fix with time.

---

## Lesson 17.3 — Safety Nets and the Integrated Cabin: TCAS, IMA, ACARS and Information Systems

The last systems are the aircraft's outward senses and its memory. **TCAS** — the traffic alert and collision avoidance system — interrogates other aircraft's transponders, computes collision geometry, and commands resolution advisories: a safety net that talks to its counterpart in the other aircraft so the two manoeuvres agree. **Integrated modular avionics (IMA)** is an architectural idea as much as a system: instead of one box per function, shared computing cabinets host many functions as software applications on common processors and networks (AFDX, 5.4) — the stored-program principle at aircraft scale, with 5.13's control as its constitution. **ACARS** is the aircraft's telegraph: data link messages to and from the airline — OOOI times, reports, weather, maintenance snapshots snapped automatically at the interesting moments and sent ahead of the aircraft.

<img src="/figures/originals/tcas-advisory-fig11-131-easa-m5-17-3.jpg" alt="Traffic collision and avoidance system (TCAS) uses an aircraft's transponder to interrogate and receive replies from other aircraft in close proximity…" width="720" loading="lazy" decoding="async">

*Figure — Traffic collision and avoidance system (TCAS) uses an aircraft's transponder to interrogate and receive replies from other aircraft in close proximity… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 11-131 (U.S. Government work, public domain).*


**Cabin systems** and **information systems** complete the AMC1 list: the cabin intercommunication and entertainment networks, and the electronic flight bag and connectivity world — lower criticality, enormous data, and a maintenance frontier where the avionics and IT disciplines meet under the same configuration law. The central maintenance system watches over all of it, gathering BITE from every LRU into one interrogation point — the capstone's own tool, and the maintainer's front door to the whole module.

**On the ramp:** the central maintenance system is the module's confession booth: every system in this lesson reports there. Learn its menus before you learn any single system's — it is the index to the whole book.

**Key terms:** *TCAS* — Traffic alert and collision avoidance system: interrogates transponders, computes collision risk and issues coordinated resolution advisories. *Integrated modular avionics (IMA)* — An architecture hosting many avionics functions as software applications on shared computing and network resources. *ACARS* — The aircraft communications addressing and reporting system: data link messaging between aircraft and airline operations. *Central maintenance system* — The system that collects BITE and fault data from the aircraft's systems into a single interrogation point for maintenance.


---

## Lesson 17.4 — The Whole Machine: Thinking in Systems

Close the module by walking one flight through it. Before departure, the FMS is loaded with the verified database (5.13); the IRSs align on sensed motionlessness while GPS fixes the gate's coordinates (5.15); sensors wake and are converted (5.3), published on buses (5.4), voted and compared (5.1, 5.5), displayed on glass (5.11) that was handled, at its last removal, under ESD discipline (5.12). In flight, the FBW computers run their laws on microprocessors (5.7) built of the integrated circuits of 5.8, multiplexed data flowing (5.9), some of it on fibre (5.10), all of it inside an electromagnetic environment (5.14) the installation is bonded against. ACARS reports the departure; TCAS watches the climb; the central maintenance system takes notes on everything.

That is Module 5's real syllabus: not fifteen topics but one aircraft, seen whole. The examination will ask it in pieces — a label here, a gate there, a level in a bridge — but the maintainer who holds the whole can reason about the pieces they have never seen, which is the difference between a licence and an education. The bank is next door when you want the examination's own pressure; the aircraft, with these fifteen sub-modules in hand, is yours to read.

**Licence bridge:** this module teaches **sub-module 5.15, Typical Electronic/Digital Aircraft Systems**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 1; Category B2 and B2L — level 1**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** you now own the map of the digital aircraft. Every future type course is a walk through territory this module surveyed — the systems will differ, the architecture will not.

**Key terms:** *System integration* — The property by which aircraft systems share sensors, data, power and computing, so that their behaviour — and their faults — are interdependent. *Central maintenance concept* — The design philosophy of gathering all systems' fault reporting into one access point for the maintainer.

---

## Module 17 Glossary

| Term | Meaning |
|---|---|
| EFIS | Electronic flight instrument system: the sensors, symbol generators and displays presenting PFD and ND formats. |
| Flight warning computer | The computer that monitors aircraft systems and generates ECAM/EICAS warnings, cautions and procedures. |
| FMS (flight management system) | The system that computes position, holds the route and database, and provides guidance and predictions for the flight. |
| Fly-by-wire (FBW) | A flight control system in which pilot demands are sensed, computed into control laws by computers, and transmitted electrically to actuators. |
| Control law | The software-defined relationship between pilot demand and surface movement, including envelope protections; degraded laws (alternate, direct) apply after failures. |
| IRS (inertial reference system) | A self-contained navigation system using gyroscopes and accelerometers to derive position, velocity and attitude by integration. |
| GPS | The global positioning system: position derived from the travel time of signals from a constellation of satellites; four satellites give a 3D fix with time. |
| TCAS | Traffic alert and collision avoidance system: interrogates transponders, computes collision risk and issues coordinated resolution advisories. |
| Integrated modular avionics (IMA) | An architecture hosting many avionics functions as software applications on shared computing and network resources. |
| ACARS | The aircraft communications addressing and reporting system: data link messaging between aircraft and airline operations. |
| Central maintenance system | The system that collects BITE and fault data from the aircraft's systems into a single interrogation point for maintenance. |
| System integration | The property by which aircraft systems share sensors, data, power and computing, so that their behaviour — and their faults — are interdependent. |
| Central maintenance concept | The design philosophy of gathering all systems' fault reporting into one access point for the maintainer. |
