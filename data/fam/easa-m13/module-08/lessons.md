# EASA One · Module 13 — Module 8: 13.7 Flight Controls (ATA 27/67)

*Sub-module 13.7 is the second half of the B2L Autoflight rating: the flight controls the autopilot commands — primary and secondary surfaces at Level 2, their actuation and protection at Level 2, system operation (electrical, fly-by-wire) at Level 3, and rotorcraft flight controls (ATA 67) at Level 2. For the B2 the emphasis is the control path: sensing, computing, actuation and feedback.*

---

## Lesson 8.1 — Primary and Secondary Flight Controls (ATA 27)

The surfaces were named in 13.1; here they are a system. **Primary controls** — ailerons, elevators, rudder — fly the aircraft; **secondary controls** — flaps, slats, spoilers in their lift and drag roles, trims — configure it. The syllabus at Level 2 asks their arrangement and interconnection as the B2 meets them: which surfaces pair and assist (spoilers augmenting ailerons, the stabiliser trimming the elevator), which are split left/right with separate actuation so a jam or failure leaves the other side alive, and how their positions are **sensed and displayed** — because the flight deck's surface position indication, and the ECAM/EICAS flight-control pages, are this licence's windows into the mechanical world.

High-lift systems carry their own protection logic the B2 must know: flap/slat actuation by power control units with torque limiting, **asymmetry protection** that stops the system when left and right disagree, position sensing at several points, and the alternate (electrical) extension paths. Trim systems — the trimmable horizontal stabiliser with its multiple motors and brake logic, rudder and aileron trim — close the lesson: a runaway trim is a flight-control emergency, and its cut-out switches are placed where the crew's hands already are.

**On the ramp:** surface position indication is a safety system: the crew flies what the displays say the surfaces did. A position sensor lying is a control defect, even when the surface itself is honest.

**Key terms:** *Primary flight controls* — The ailerons, elevators and rudder that command roll, pitch and yaw. *Secondary flight controls* — Flaps, slats, spoilers and trims that configure the aircraft and assist the primary controls. *Asymmetry protection* — The monitoring that stops a high-lift system when left and right surfaces disagree in position. *Power control unit (PCU)* — The actuator unit driving a flight control surface or high-lift system, with its motor(s) and gearing. *Trimmable horizontal stabiliser* — The stabiliser whose incidence is adjusted in flight to trim pitch, driven by motors with brake and cut-out protection.

---

## Lesson 8.2 — Actuation and Protection: From Cables to Fly-by-Wire

Actuation is the muscle path, and the syllabus walks its generations. **Manual actuation** — cables, pulleys, pushrods, bellcranks, with cable tension rigged against temperature — still flies light aircraft and backs up larger ones. **Powered actuation** adds hydraulic or electric power control units that follow the pilot's (or computer's) demand, with **artificial feel** restoring the forces the powered surface no longer transmits — spring and **Q-feel** systems that make control force grow with speed, so the pilot's hands know what the airframe feels. **Fly-by-wire actuation** removes the mechanical path entirely: the pilot's inceptors become sensors, computers compute the demand, and actuators obey the computers — with the protections of the next paragraph built into the laws.

Protection is the syllabus's second word for a reason. **Stall protection** (stick shaker, then stick pusher where fitted), **overspeed and load protection** in the FBW laws, the **yaw damper** and **Mach trim** of 13.3 in their actuation role, the **rudder limiter** that shrinks rudder authority as speed rises, and **gust lock systems** that protect parked surfaces from wind damage — each is a system that says no to a demand, human or aerodynamic, that would hurt the aircraft. The B2 maintains the sensors and logic of every 'no'.

**On the ramp:** artificial feel is the pilot's only touch of the air through a powered system. A feel unit out of rig does not just annoy — it teaches the pilot wrong forces, at the worst moment to learn them.

**Key terms:** *Artificial feel* — The system generating control forces proportional to flight condition in a powered control system (spring/Q-feel). *Q-feel* — Artificial feel varying with dynamic pressure, so control forces grow with airspeed. *Fly-by-wire* — A control system in which pilot demands are signalled electrically to computers that command the actuators, with no direct mechanical path. *Rudder limiter* — The system restricting rudder travel as airspeed rises, protecting the structure from excessive yaw loads. *Gust lock* — A device locking the control surfaces against wind damage on the ground, with take-off protection against locked controls.

---

## Lesson 8.3 — System Operation: Electrical and Fly-by-Wire Control Laws

At Level 3 the syllabus asks how the electronic control system actually operates. A fly-by-wire architecture is a chain of redundancies: multiple **flight control computers** of dissimilar design or lanes, multiple **inceptor transducers**, **actuator control electronics** driving electro-hydrostatic or conventional servo actuators, and **position feedback** closing each loop — all cross-monitored so that failures are detected, isolated and reconfigured around, with the system's **control laws degrading gracefully**: from **normal law** (full protection: load factor, pitch attitude, high angle of attack, overspeed) through **alternate law** (reduced protection) to **direct law** (surfaces follow inceptors proportionally) as failures accumulate.

Operation includes the ground half: rigging by software (electronic rigging and calibration after actuator or sensor change), built-in test that sweeps surfaces and reads every transducer, and the data-loading of control law standards. The B2's examination depth is this chain — which box computes, which sensor feeds, which actuator obeys, which monitor votes — because fault isolation in FBW is reading the reconfiguration: the system has already told you, in its status pages, which lane it no longer trusts.

**On the ramp:** in fly-by-wire, the aircraft's own distrust is data. The first diagnostic step is always: what law are we in, and which lane did the system vote out — before a single connector is disturbed.

**Key terms:** *Normal law* — The fly-by-wire control law with full envelope protections available. *Alternate law* — A degraded fly-by-wire law with reduced protections, entered after certain failures. *Direct law* — The most basic fly-by-wire law: surface deflection proportional to inceptor input, without protections. *Electro-hydrostatic actuator (EHA)* — An actuator with its own electric motor and hydraulic pump, needing only electrical power and signal. *Reconfiguration* — The automatic restructuring of the control system around a detected failure, degrading laws as redundancy is consumed.

---

## Lesson 8.4 — Rotorcraft Flight Controls (ATA 67)

The helicopter's controls, promised in 13.1(b), return at Level 2. The pilot's **cyclic and collective** and the pedals deliver their demands through pushrods (or, increasingly, electrical signalling) to the **swashplate**: a non-rotating star taking the inputs and a rotating star passing them to the blades through pitch links, tilting for cyclic, rising bodily for collective. A **mixing unit** sums the channels mechanically so collective does not disturb cyclic and vice versa, and **hydraulic servo units** (often dual, on separate systems) give the forces the pilot's arms cannot — with the helicopter's version of artificial feel and trim (force trim, magnetic brakes) holding the controls where the pilot leaves them.

The tail path completes the system: pedals drive the tail rotor's pitch (or the fenestron's, or the NOTAR jet), with yaw stability augmentation frequently woven in. For the B2, the electrical layer is the point: servo control valves and their monitoring, trim actuators, SAS/AFCS series actuators of 13.3, position sensors feeding the indicating and warning systems, and fly-by-wire rotorcraft at the generation's edge. A helicopter's flight controls are never rigged by eye: the rigging pins, the neutral settings and the full-and-free checks with boost on and off are the manual's choreography, followed exactly.

**On the ramp:** on a helicopter, 'full and free' is checked with hydraulics on and off because the servos can mask a restriction the pilot's arms would meet at the worst moment. The check is the diagnosis.

**Key terms:** *Swashplate* — The two-star assembly (non-rotating and rotating) transmitting cyclic and collective demands to the rotor blades. *Mixing unit* — The mechanical summing linkage combining cyclic, collective and yaw demands so each reaches the rotor correctly. *Force trim* — The helicopter system holding the cyclic/collective in the pilot's released position by magnetic brake and spring feel. *Pitch link* — The rod transmitting swashplate movement to each blade's pitch horn. *Boosted controls* — Rotorcraft controls assisted by hydraulic servos between the pilot and the swashplate.

**Licence bridge:** Appendix I assigns **sub-module 13.7, Flight controls: (a) primary and secondary flight controls (ATA 27) at Level 2, (b) actuation and protection at Level 2, (c) system operation at Level 3, and (d) rotorcraft flight controls (ATA 67) at Level 2 — for Category B2, and at the same levels in the B2L Autoflight rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Autoflight paper (sub-modules 13.3 and 13.7) is **28 questions in 35 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Primary flight controls | The ailerons, elevators and rudder that command roll, pitch and yaw. |
| Secondary flight controls | Flaps, slats, spoilers and trims that configure the aircraft and assist the primary controls. |
| Asymmetry protection | The monitoring that stops a high-lift system when left and right surfaces disagree in position. |
| Power control unit (PCU) | The actuator unit driving a flight control surface or high-lift system, with its motor(s) and gearing. |
| Trimmable horizontal stabiliser | The stabiliser whose incidence is adjusted in flight to trim pitch, driven by motors with brake and cut-out protection. |
| Artificial feel | The system generating control forces proportional to flight condition in a powered control system (spring/Q-feel). |
| Q-feel | Artificial feel varying with dynamic pressure, so control forces grow with airspeed. |
| Fly-by-wire | A control system in which pilot demands are signalled electrically to computers that command the actuators, with no direct mechanical path. |
| Rudder limiter | The system restricting rudder travel as airspeed rises, protecting the structure from excessive yaw loads. |
| Gust lock | A device locking the control surfaces against wind damage on the ground, with take-off protection against locked controls. |
| Normal law | The fly-by-wire control law with full envelope protections available. |
| Alternate law | A degraded fly-by-wire law with reduced protections, entered after certain failures. |
| Direct law | The most basic fly-by-wire law: surface deflection proportional to inceptor input, without protections. |
| Electro-hydrostatic actuator (EHA) | An actuator with its own electric motor and hydraulic pump, needing only electrical power and signal. |
| Reconfiguration | The automatic restructuring of the control system around a detected failure, degrading laws as redundancy is consumed. |
| Swashplate | The two-star assembly (non-rotating and rotating) transmitting cyclic and collective demands to the rotor blades. |
| Mixing unit | The mechanical summing linkage combining cyclic, collective and yaw demands so each reaches the rotor correctly. |
| Force trim | The helicopter system holding the cyclic/collective in the pilot's released position by magnetic brake and spring feel. |
| Pitch link | The rod transmitting swashplate movement to each blade's pitch horn. |
| Boosted controls | Rotorcraft controls assisted by hydraulic servos between the pilot and the swashplate. |
