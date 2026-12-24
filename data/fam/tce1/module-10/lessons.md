# AME One · Licence E — Module 10: Avionics V: Autopilot and Integrated Systems
*Module 10 of the Licence E course. This module covers its ground in four lessons, in the house pattern: each lesson ends with an On the ramp paragraph and its Key terms, the last lesson carries the Licence bridge, and the module closes with its glossary. The writing is original Hangar 101 teaching, organized on TP 14038 for the AV side of the E examinations; it is not approved training and it never replaces approved data.*

---

## Lesson 10.1 — Autopilot Fundamentals: Loops, Servos and Modes
An autopilot is a closed loop: sense the error, command the servo, move the surface, sense again. Its modes — from wing leveller to full approach — are promises the loop must keep, and its disconnection is designed to be instant and unmistakable.
The first idea to fix is **Closed loop**: a control arrangement in which the result is sensed and fed back to correct the command, continuously reducing error. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Servo**: the actuator that converts autopilot commands into control-surface or throttle movement, with force and rate limiting for safety. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Flight director**: the system computing and displaying steering commands for the pilot to follow manually — the autopilot's brain shown without its hands. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.

<img src="/figures/originals/analog-autopilot-fig10-111-tce1-10-1.jpg" alt="Basic function of an analog autopilot system including follow-up or feedback signal" width="720" loading="lazy" decoding="async">

*Figure — Basic function of an analog autopilot system including follow-up or feedback signal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-111 (U.S. Government work, public domain).*

**On the ramp:** an autopilot that hunts is a loop telling you about its gains, its sensors or its backlash: watch the whole loop work before replacing any part of it.
**Key terms:** *Closed loop* — a control arrangement in which the result is sensed and fed back to correct the command, continuously reducing error. *Servo* — the actuator that converts autopilot commands into control-surface or throttle movement, with force and rate limiting for safety. *Flight director* — the system computing and displaying steering commands for the pilot to follow manually — the autopilot's brain shown without its hands. *Avionics V in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.


---

## Lesson 10.2 — Autoflight Safety: Engagement, Trim and Failure Behaviour
Autopilot safety is engineered behaviour: engage conditions, trim monitoring, force limits and failure annunciation that never leave the aircraft in an unannounced state. Rigging and cable tension are autopilot items as much as control items.
The first idea to fix is **Trim runaway**: the uncommanded continuous operation of a trim system, countered by cutout switches and procedure — a trained, time-critical failure. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Engage interlocks**: the conditions a system requires before engagement — valid sensors, aligned references, tests passed — that prevent an autopilot engaging on bad data. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Failure annunciation**: the designed alerting of a system failure to the crew, at a level matched to the urgency the failure creates. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** a trim runaway drill exists because the failure is fast: know your aircraft's cutout switches by touch, not by diagram.
**Key terms:** *Trim runaway* — the uncommanded continuous operation of a trim system, countered by cutout switches and procedure — a trained, time-critical failure. *Engage interlocks* — the conditions a system requires before engagement — valid sensors, aligned references, tests passed — that prevent an autopilot engaging on bad data. *Failure annunciation* — the designed alerting of a system failure to the crew, at a level matched to the urgency the failure creates. *Avionics V in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.

---

## Lesson 10.3 — Data Buses and Integrated Modular Avionics
Modern avionics speaks on buses: ARINC standards define the words, labels and wires, and integrated architectures share computing across functions. Troubleshooting becomes data reasoning — source, bus, subscriber — as much as voltage reasoning.
The first idea to fix is **ARINC 429**: the widely used avionics data bus standard: a unidirectional broadcast of labelled data words from one transmitter to many receivers. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Data label**: the coded identifier at the head of an avionics data word that states what parameter the word carries. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Integrated modular avionics**: the architecture in which multiple avionics functions share common computing resources, partitioned so one function's fault cannot take the others. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** when one parameter is wrong on every display, follow the label, not the screens: the publisher of that word is where the fault lives.
**Key terms:** *ARINC 429* — the widely used avionics data bus standard: a unidirectional broadcast of labelled data words from one transmitter to many receivers. *Data label* — the coded identifier at the head of an avionics data word that states what parameter the word carries. *Integrated modular avionics* — the architecture in which multiple avionics functions share common computing resources, partitioned so one function's fault cannot take the others. *Avionics V in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.

---

## Lesson 10.4 — Warning, Monitoring and the Alerting Philosophy
Warning systems gather the aircraft's complaints and present them by urgency: warnings demand now, cautions soon, advisories when convenient. Ground proximity, traffic collision and stall warning systems guard the edges of flight itself.
The first idea to fix is **Alerting philosophy**: the designed hierarchy of warnings, cautions and advisories, matched in colour, sound and persistence to the urgency of crew action. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **GPWS and TAWS**: ground proximity warning systems that alert the crew to dangerous terrain closure, using radio altitude and — in enhanced systems — terrain databases and position. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **TCAS**: the traffic alert and collision avoidance system that interrogates transponders, displays traffic and issues coordinated resolution advisories to climb or descend. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.

<img src="/figures/originals/tcas-advisory-fig11-131-tce1-10-4.jpg" alt="Traffic collision and avoidance system (TCAS) uses an aircraft's transponder to interrogate and receive replies from other aircraft in close proximity…" width="720" loading="lazy" decoding="async">

*Figure — Traffic collision and avoidance system (TCAS) uses an aircraft's transponder to interrogate and receive replies from other aircraft in close proximity… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 11-131 (U.S. Government work, public domain).*

**On the ramp:** a nuisance warning is still a system output: silence it by procedure, then fix its cause — an alert the crew learns to ignore is a guard who has stopped guarding.
**Key terms:** *Alerting philosophy* — the designed hierarchy of warnings, cautions and advisories, matched in colour, sound and persistence to the urgency of crew action. *GPWS and TAWS* — ground proximity warning systems that alert the crew to dangerous terrain closure, using radio altitude and — in enhanced systems — terrain databases and position. *TCAS* — the traffic alert and collision avoidance system that interrogates transponders, displays traffic and issues coordinated resolution advisories to climb or descend. *Avionics V in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.
**Licence bridge:** this module belongs to the **Avionics (AV)** examination of the Transport Canada AME **Licence E**, under **TP 14038** and the licensing framework of **Standard 566**, each written examination to a pass mark of **70 percent**. The course covers the subject as an E engineer should know it; the examination tests the syllabus TP 14038 fixes, and nothing in these lessons is the examination or replaces its references. On the hangar floor, neither governs the work: **approved data governs** — the manufacturer's manuals, wiring diagrams and approved engineering data for the aircraft in front of you.


---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Closed loop | A control arrangement in which the result is sensed and fed back to correct the command, continuously reducing error |
| Servo | The actuator that converts autopilot commands into control-surface or throttle movement, with force and rate limiting for safety |
| Flight director | The system computing and displaying steering commands for the pilot to follow manually — the autopilot's brain shown without its hands |
| Trim runaway | The uncommanded continuous operation of a trim system, countered by cutout switches and procedure — a trained, time-critical failure |
| Engage interlocks | The conditions a system requires before engagement — valid sensors, aligned references, tests passed — that prevent an autopilot engaging on bad data |
| Failure annunciation | The designed alerting of a system failure to the crew, at a level matched to the urgency the failure creates |
| ARINC 429 | The widely used avionics data bus standard: a unidirectional broadcast of labelled data words from one transmitter to many receivers |
| Data label | The coded identifier at the head of an avionics data word that states what parameter the word carries |
| Integrated modular avionics | The architecture in which multiple avionics functions share common computing resources, partitioned so one function's fault cannot take the others |
| Alerting philosophy | The designed hierarchy of warnings, cautions and advisories, matched in colour, sound and persistence to the urgency of crew action |
| GPWS and TAWS | Ground proximity warning systems that alert the crew to dangerous terrain closure, using radio altitude and — in enhanced systems — terrain databases and position |
| TCAS | The traffic alert and collision avoidance system that interrogates transponders, displays traffic and issues coordinated resolution advisories to climb or descend |
