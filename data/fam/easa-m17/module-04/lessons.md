# EASA One · Module 17 — Module 4: 17.4 Propeller Synchronising

*This module teaches 17.4 Propeller Synchronising of the current Part-66 Module 17 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989, title row as amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 4.1 — Why Synchronise: Beats, Noise and Vibration

Put two propellers on one aeroplane and a new problem appears: if they turn at slightly different speeds, their sounds and vibrations interfere, producing a slow, throbbing **beat** — the wah-wah drone every twin pilot knows — that fatigues the crew, annoys the passengers and shakes the airframe with a wandering low frequency. **Propeller synchronising** is the cure for the speed half of the problem: a system that holds the propellers at **exactly the same rotational speed**, so the beat disappears.

Synchronising is a comfort system with a structural benefit — the beat frequency is a real vibration input, and eliminating it removes that input from the airframe and from the crew's endurance. It is not, however, a primary control: it works by trimming one governor against another over a **limited authority range**, and it is switched off for take-off, landing and single-engine flight, where the pilot needs each propeller answering its own control without argument.

**On the ramp:** a synchroniser that is asked to correct a large rpm split will sit at the end of its authority and do nothing useful — the pilot first matches the speeds closely by hand, then lets the system hold them.

**Key terms:** *Propeller synchronising* — A system that holds the propellers of a multi-engine aircraft at exactly the same rotational speed, eliminating the beat between them. *Beat* — The slow throbbing produced when two propellers turn at slightly different speeds and their sound and vibration interfere. *Master engine* — The engine whose propeller speed the synchronising system takes as its reference. *Slave engine* — An engine whose governor the synchronising system trims to match the master engine's propeller speed.

---

## Lesson 4.2 — Synchronising Equipment: How the System Works

The **synchronising equipment** the syllabus names is built from three functions. It must **sense** each propeller's speed — classically from a tachometer generator or a magnetic pickup counting pulses from the engine or propeller. It must **compare** the slave with the master and decide which is faster. And it must **trim**: an actuator adjusts the slave engine's governor — moving its speeder spring setting by a small amount — until the speeds agree. The loop runs continuously, making corrections too small and too frequent for a pilot to match by hand.

The design discipline is restraint: the trim authority is deliberately **limited to a small band** around the pilot's selected speed, so a failed synchroniser can only ever pull a propeller a few percent off its setting before it reaches its stop — an annoyance, never an emergency. Failure annunciation and the pilot's ability to switch the system off and fly the propellers manually complete the picture: synchronising is a servant with a short leash, by design.

**On the ramp:** test the synchroniser's authority limits at the ground check the manual prescribes — a system that can trim further than its band is a system whose failure has become a hazard.

**Key terms:** *Synchronising system* — The equipment — speed sensing, comparison and governor trim — that holds slave propellers to the master propeller's speed. *Tachometer generator* — An engine-driven electrical generator whose output frequency or voltage is proportional to rotational speed, used for indication and synchronising sensing. *Trim actuator* — The small actuator by which a synchronising system adjusts a slave governor's speed setting within its limited authority. *Authority limit* — The deliberately small range over which a synchronising system may trim a governor, bounding the effect of any failure.

---

## Lesson 4.3 — Synchrophasing: Matching the Blades, Not Just the Speeds

**Synchrophasing** is synchronising taken one step further. Two propellers at the same speed can still pass their blades through the air in any relative position — and the cabin noise depends on that position, because each blade's pressure pulse arrives at the fuselage in turn. A synchrophasing system holds not only the same speed but a **chosen phase angle** between the propellers: the slave propeller's blades are kept at an optimum angular offset from the master's, so the pulses combine in the least objectionable way at the cabin. On turboprops the selected phase angle can be the difference between a cabin that drones and one that does not.

The sensing must therefore know blade position, not just speed — a **pulse generator or phonic wheel** on each propeller gives the system a once-per-revolution reference mark, and the control unit trims the slave governor until the marks hold the commanded offset. Synchrophasing inherits all of synchronising's discipline — limited authority, off for take-off and landing — and adds a maintenance point of its own: the phase reference sensors and their gaps are part of the system, and a disturbed sensor is a disturbed phase.

**On the ramp:** after any work near a propeller's phase pickup, the synchrophasing check in the manual is part of the job — the system can only hold an offset its sensors can see.

**Key terms:** *Synchrophasing* — A refinement of synchronising that holds a chosen phase angle between propellers as well as equal speed, to minimise cabin noise and vibration. *Phase angle* — The angular offset between the blades of two propellers, held by a synchrophasing system at the value that minimises noise. *Phonic wheel* — A toothed wheel rotating with the propeller whose passing teeth generate the pulses by which speed and blade position are sensed. *Pulse pickup* — A magnetic or optical sensor mounted close to a phonic wheel or reference mark, generating the synchronising system's speed and phase signals.

<img src="/figures/originals/synchrophasing-system-fig7-31-easa-m17-4-3.jpg" alt="Synchrophasing system" width="720" loading="lazy" decoding="async">

*Figure — Synchrophasing system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-31 (U.S. Government work, public domain).*


---

## Lesson 4.4 — Synchronising in Service: Checks and Fault Finding

In maintenance, synchronising faults present as symptoms the crew reports in plain language: the beat will not go away, the system pulls one propeller off its setting, the slave hunts. The fault-finding order follows the system's three functions — **sense, compare, trim**. Sensing first: tachometer generators, pickups and their wiring are checked against the indication the cockpit sees; a system sensing a wrong speed will trim faithfully toward the wrong answer. Comparison second: the control unit and its power and grounds. Trim last: the actuator, its travel against its stops, and the governor rigging it works against — a synchroniser blamed for a badly rigged governor is a common hangar story.

Two disciplines govern the work. The system's authority is verified, not assumed: with the synchroniser on, the slave must follow the master **only within its band**, and must stop at the band's edge. And the manual's rule for the whole installation applies with force — synchronising is never a reason to accept an engine that will not govern properly on its own. Each propeller must be right alone before the system is asked to make them agree.

**On the ramp:** prove each engine governs correctly with the synchroniser off before fault-finding the synchroniser itself — the system trims governors; it does not repair them.

**Key terms:** *Hunting* — A continuous oscillation of rotational speed around the selected value, indicating a governing or synchronising fault. *Rigging* — The adjustment of controls, governors and stops to the positions and travels specified in the maintenance manual. *Authority check* — The ground check verifying that a synchronising system trims only within its limited band and stops at its limits. *Tachometer indication* — The cockpit display of rotational speed against which synchronising sensing and crew reports are cross-checked.

**Licence bridge:** this module teaches sub-module **17.4 Propeller Synchronising** of Appendix I to Part-66, at **Level not required for Category A (A1/A2)**, **Level 2 for Category B1 (B1.1/B1.2)** and **Level 2 for Category B3** — a Category A candidate does not sit this sub-module at all. The Module 17 examinations, under Appendix II to Part-66, are **Category A — 20 multiple-choice questions in 25 minutes, Category B1 — 32 multiple-choice questions in 40 minutes and Category B3 — 32 multiple-choice questions in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 17 exists only in the Category A, Category B1 and Category B3 tracks (aeroplane subcategories A1/A2 and B1.1/B1.2). There is no Module 17 question bank on this site yet — the course questions above are the course's own; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

<img src="/figures/originals/cable-rigging-fig2-89-easa-m17-4-4.jpg" alt="Typical cable rigging chart" width="720" loading="lazy" decoding="async">

*Figure — Typical cable rigging chart — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-89 (U.S. Government work, public domain).*


---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Propeller synchronising | A system that holds the propellers of a multi-engine aircraft at exactly the same rotational speed, eliminating the beat between them. |
| Beat | The slow throbbing produced when two propellers turn at slightly different speeds and their sound and vibration interfere. |
| Master engine | The engine whose propeller speed the synchronising system takes as its reference. |
| Slave engine | An engine whose governor the synchronising system trims to match the master engine's propeller speed. |
| Synchronising system | The equipment — speed sensing, comparison and governor trim — that holds slave propellers to the master propeller's speed. |
| Tachometer generator | An engine-driven electrical generator whose output frequency or voltage is proportional to rotational speed, used for indication and synchronising sensing. |
| Trim actuator | The small actuator by which a synchronising system adjusts a slave governor's speed setting within its limited authority. |
| Authority limit | The deliberately small range over which a synchronising system may trim a governor, bounding the effect of any failure. |
| Synchrophasing | A refinement of synchronising that holds a chosen phase angle between propellers as well as equal speed, to minimise cabin noise and vibration. |
| Phase angle | The angular offset between the blades of two propellers, held by a synchrophasing system at the value that minimises noise. |
| Phonic wheel | A toothed wheel rotating with the propeller whose passing teeth generate the pulses by which speed and blade position are sensed. |
| Pulse pickup | A magnetic or optical sensor mounted close to a phonic wheel or reference mark, generating the synchronising system's speed and phase signals. |
| Hunting | A continuous oscillation of rotational speed around the selected value, indicating a governing or synchronising fault. |
| Rigging | The adjustment of controls, governors and stops to the positions and travels specified in the maintenance manual. |
| Authority check | The ground check verifying that a synchronising system trims only within its limited band and stops at its limits. |
| Tachometer indication | The cockpit display of rotational speed against which synchronising sensing and crew reports are cross-checked. |
