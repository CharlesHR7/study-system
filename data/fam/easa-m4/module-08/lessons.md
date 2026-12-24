# EASA One · Module 4 — Module 08: 4.3 Servomechanisms (a) — Principles

*Part (a) of 4.3 states the principles of servomechanisms at level 1 for B1/B3 and level 2 for B2: open and closed loops, feedback, follow-up, analogue transducers, and the synchro systems that carry position around the aircraft. Construction, operation and use in depth are part (b), the final module.*

---

## Lesson 8.1 — Open Loop and Closed Loop: The Servo Idea

An **open-loop** system gives an order and hopes: a simple heater control sets a power level and trusts the result; nothing reports back. A **closed-loop** system — a **servomechanism** — measures its own result and corrects it: the demanded position (the **input**) is compared with the actual position (the **output**) reported by a sensor, and the difference — the **error signal** — drives the output until the error is zero. The loop, not the motor, is the invention: demand, measure, compare, correct, forever.

<img src="/figures/originals/analog-autopilot-fig10-111-easa-m4-8-1.jpg" alt="Basic function of an analog autopilot system including follow-up or feedback signal" width="720" loading="lazy" decoding="async">

*Figure — Basic function of an analog autopilot system including follow-up or feedback signal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-111 (U.S. Government work, public domain).*


The vocabulary is the syllabus's own: **feedback** is the return path carrying the output's measurement back to the comparison; the system is **closed-loop** because that path closes the circle. Every closed loop inherits the same character: it corrects disturbances it was never told about (a gust on a control surface, a load on a shaft), it can be made accurate beyond the accuracy of its parts — and it can **oscillate** if its corrections arrive too late or too strong, a failure mode open loops never suffer because they never correct anything.

Aircraft are full of both. A landing-light switch is open loop. An autopilot holding a heading, a fuel valve servo holding a scheduled position, a cabin-temperature control holding a sensed temperature — closed loops all, each with a sensor, a comparison and a drive. Naming the loop in a system is the first act of understanding it: where is the demand, where is the measurement, where do they meet?

**On the ramp:** for any servo fault, draw the loop before touching the hardware: demand, sensor, comparison, drive, feedback. A fault is a break or a lie somewhere on that circle, and the drawing tells you the five places it can live.

**Key terms:** *Servomechanism* — A closed-loop control system that drives an output to a demanded value using feedback of the output's actual state. *Open-loop system* — A control system with no feedback: the output is not measured or corrected. *Error signal* — The difference between the demanded value and the measured actual value, which drives a servo's correction. *Feedback* — The return of a measurement of the output to the input comparison point of a control system.


---

## Lesson 8.2 — Feedback, Follow-Up and the Analogue Transducer

**Feedback** in the servo sense is measurement returned: the output's position, speed or state converted into a signal and carried back to the summing point. Its sign is negative by design — the returned signal **opposes** the demand, so the loop settles where the two cancel. (This is the same negative-feedback idea as the amplifier's, grown up into machinery: stability bought with surplus drive.) A loop whose feedback arrives inverted by fault is a loop that runs away to its stops — the sign of the feedback is the first thing a runaway servo asks about.

A **follow-up** is the feedback element's mechanical form in classic servos: as the output moves, the follow-up moves the sensor (or the valve, or the reference) with it, so the error shrinks as the output approaches the demand — the output literally follows up its own order until the order is fulfilled. In the old autopilot servos the follow-up was a cable and pulley re-centring the valve; in modern ones it is the position transducer's signal. The word survives because the idea is identical.

<img src="/figures/originals/analog-autopilot-fig10-111-easa-m4-8-2.jpg" alt="Basic function of an analog autopilot system including follow-up or feedback signal" width="720" loading="lazy" decoding="async">

*Figure — Basic function of an analog autopilot system including follow-up or feedback signal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-111 (U.S. Government work, public domain).*


The **analogue transducer** is the translator between the physical world and the loop: a device converting position, pressure or temperature into a proportional electrical signal — analogue, continuous, every value meaningful. The synchro and the LVDT of the next lessons are position transducers; the tachogenerator of the final module transduces speed. A servo is only as honest as its transducer: the loop will drive the output faithfully to wherever the transducer **says** it is, true or false.

**On the ramp:** a servo driving hard against a stop with zero indicated error is usually believing a lying transducer. The loop is innocent; it achieved exactly the position it was told it had. Test the witness before the muscle.

**Key terms:** *Negative feedback (servo)* — Feedback that opposes the demand, so the loop settles when measurement cancels demand. *Follow-up* — The feedback arrangement by which the output's movement reduces the error signal as the demand is approached. *Analogue transducer* — A device converting a physical quantity (position, pressure, temperature) into a proportional continuous electrical signal. *Summing point* — The point in a control loop where demand and feedback are compared to produce the error signal.


---

## Lesson 8.3 — Synchro Systems: Components and Principles

The **synchro** is the analogue age's position network: a **transmitter** and a **receiver** (indicator), each a small machine with a single-phase **rotor** winding and a three-phase **stator** whose windings sit 120 degrees apart. Excite the transmitter's rotor with AC and turn it: the stator voltages encode the rotor's angle exactly. Carry those three voltages by wire to the receiver, whose stator recreates the same field pattern; the receiver's energised rotor aligns itself with it. Turn one shaft in the engine bay and a pointer turns in the cockpit — position transmitted electrically, with no electronics at all.

The family's working members: the **torque transmitter and receiver** pair just described, moving light loads like pointers directly; **control** synchros, whose receiver (the control transformer) outputs an error voltage instead of moving a load, feeding a servo amplifier — the synchro as transducer in a closed loop; **differential** synchros, inserted in the stator lines to add or subtract an angle; and the **resolver**, a cousin with two stator and two rotor windings at 90 degrees, producing sine and cosine signals — the form modern systems digitise.

Synchros persist because they are rugged, absolute (the angle is encoded continuously, not counted) and honest at temperature extremes that trouble electronics. Their faults are mechanical-electrical: open or shorted stator lines corrupt the field and the receiver sits at a wrong or flapping angle; a de-energised rotor leaves the receiver free or frozen. The three stator voltages, measured against the manual's table for a set angle, are the system's confession.

**On the ramp:** a synchro indicator reading a fixed wrong angle with the transmitter known good is telling you about its three wires: one open stator line distorts the field into a plausible, wrong answer. Measure all three legs before condemning either machine.

**Key terms:** *Synchro* — An electromagnetic position-transmission system using AC-excited rotors and three-phase stators to reproduce a shaft angle at a distance. *Synchro transmitter* — The synchro whose rotor is turned by the measured quantity, encoding its angle in the stator voltages. *Control transformer* — A synchro receiver used in control systems, outputting a rotor voltage proportional to the angle error. *Resolver* — A rotary transducer with windings at 90 degrees producing sine and cosine signals of shaft angle.

---

## Lesson 8.4 — Servo Defects: Hunting, Deadband and Their Consequences

The closed loop's honesty creates its characteristic defects. **Hunting** is oscillation about the demand: the loop overshoots, corrects, overshoots the other way, and the output swings or buzzes around the target instead of settling. Its causes are the loop's own parameters — too much gain, too much lag (a slow amplifier, a worn gearbox's backlash), feedback delayed or weakened — and its consequence is wear: a hunting actuator works itself and its structure to death while appearing, on average, to hold position.

**Deadband** is the opposite vice: a band of error too small to produce any response — from friction the drive cannot overcome, backlash the sensor cannot see, or deliberate design (a dead zone so the loop ignores trivia). Within the deadband the output is simply wrong by that amount, uncorrected. A loop specified with deadband trades a little accuracy for peace; a loop that grows deadband in service — friction rising, gears wearing — trades it without being asked.

The consequences scale with the job. A hunting cabin-temperature servo is a comfort complaint; a hunting flight-control servo is a structural and handling emergency, and its signature — a buzzing, warm actuator, a surface that will not sit still — is a grounding finding, not a snag to monitor. Part (a) asks the principle: the loop's defects are not component failures but **behaviour** failures, diagnosed by watching the loop behave, with the demand fixed and the output observed. A servo that cannot sit still is telling the truth about itself.

**Licence bridge:** this module teaches **sub-module 4.3(a), Servomechanisms — principles**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — level 1; Category B3 — level 1; Category B2 and B2L — level 2**. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** test a suspect servo by watching it hold, not by watching it move. Movement hides the vices; the hold exposes them — the tremor, the drift, the slow wander inside a deadband grown too wide.

**Key terms:** *Hunting* — Sustained oscillation of a servo's output about the demanded value, caused by excessive gain or lag in the loop. *Deadband* — A range of error signal too small to produce a response, arising from friction, backlash or design. *Backlash* — Lost motion in a mechanical drive (e.g. gear play) that the loop cannot sense or correct within its travel. *Loop gain* — The total amplification around a control loop, determining the vigour — and stability — of its corrections.

---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Servomechanism | A closed-loop control system that drives an output to a demanded value using feedback of the output's actual state. |
| Open-loop system | A control system with no feedback: the output is not measured or corrected. |
| Error signal | The difference between the demanded value and the measured actual value, which drives a servo's correction. |
| Feedback | The return of a measurement of the output to the input comparison point of a control system. |
| Negative feedback (servo) | Feedback that opposes the demand, so the loop settles when measurement cancels demand. |
| Follow-up | The feedback arrangement by which the output's movement reduces the error signal as the demand is approached. |
| Analogue transducer | A device converting a physical quantity (position, pressure, temperature) into a proportional continuous electrical signal. |
| Summing point | The point in a control loop where demand and feedback are compared to produce the error signal. |
| Synchro | An electromagnetic position-transmission system using AC-excited rotors and three-phase stators to reproduce a shaft angle at a distance. |
| Synchro transmitter | The synchro whose rotor is turned by the measured quantity, encoding its angle in the stator voltages. |
| Control transformer | A synchro receiver used in control systems, outputting a rotor voltage proportional to the angle error. |
| Resolver | A rotary transducer with windings at 90 degrees producing sine and cosine signals of shaft angle. |
| Hunting | Sustained oscillation of a servo's output about the demanded value, caused by excessive gain or lag in the loop. |
| Deadband | A range of error signal too small to produce a response, arising from friction, backlash or design. |
| Backlash | Lost motion in a mechanical drive (e.g. gear play) that the loop cannot sense or correct within its travel. |
| Loop gain | The total amplification around a control loop, determining the vigour — and stability — of its corrections. |
