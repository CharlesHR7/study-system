# EASA One · Module 4 — Module 09: 4.3 Servomechanisms (b) — Construction, Operation and Use

*Part (b) of 4.3 is B2 level 2 alone: the construction, operation and use of the servo components — synchros in their many forms, resolvers, differential and E/I transmitters, LVDT and RVDT, tachogenerators and servo motors — and the complete loops they build, from autopilot to air conditioning. This module closes the course.*

---

## Lesson 9.1 — Position Transducers: Synchros, Resolvers, LVDT and RVDT

The loop's eyes, in their construction. The synchro family completes itself: the **induction transmitter and receiver**, the **torque differential** (adding or subtracting an angle mechanically in the stator lines), the **control transmitter and control transformer** pair of the servo loop, the **E and I transformer** — a synchro variant whose rotor, moving in and out or rocking, varies its output with linear or limited motion — and the **synchronous transmitter** systems of older instruments. All share the construction of lesson 8.3: AC excitation, shaped fields, angle as voltages.

The **resolver** resolves an angle into components: two stator windings at 90 degrees and two rotor windings likewise; feed one pair and read sine and cosine of the angle from the other — the format resolvers-to-digital converters turn into numbers, and the feedback device inside countless modern actuators. The **LVDT (linear variable differential transformer)** does the same office for straight-line motion: a primary coil, two opposed secondary coils and a sliding ferromagnetic core; centred, the secondaries cancel; displaced, their difference is a voltage proportional to displacement, with the phase giving direction. The **RVDT** is the LVDT bent into rotation — limited-angle, frictionless, and the standard feedback sensor inside modern flight-control actuators.

Why these devices endure in flight controls: no brushes, no contact, nothing to wear but bearings — the core floats in the coils, and the signal is ratiometric, indifferent to modest supply variation. Their failure modes are correspondingly electrical and subtle: a shorted turn, an open secondary, a demodulator fault in the electronics that read them — each producing the lying-transducer scenario of module 8, which is why critical actuators carry them in duplicate and triplicate, voting.

**On the ramp:** an LVDT or RVDT reading is a difference, not an absolute — which is why its zero is set mechanically at rigging and why a shifted mounting reads as a shifted world. After any actuator change, the rigging of the feedback is part of the installation, not an afterthought.

**Key terms:** *LVDT* — Linear variable differential transformer: a contactless linear-position transducer whose opposed secondaries give a voltage proportional to core displacement. *RVDT* — Rotary variable differential transformer: the rotary (limited-angle) form of the LVDT, used as actuator feedback. *Differential synchro* — A synchro inserted in the stator lines between transmitter and receiver to add or subtract an angle. *E/I transformer* — A synchro-type transducer whose output varies with the linear (E) or rocking (I) movement of its core/rotor, used for small displacements.

---

## Lesson 9.2 — Tachogenerators and Servo Motors

Position is only half of a loop's knowledge; many loops also need **speed**. The **tachogenerator** is a small generator — AC or DC — coupled to the motor or output shaft, producing a voltage proportional to rotational speed. Fed back as **rate feedback**, it tells the loop how fast the output is moving, and the loop uses it as a brake: as the output approaches the demand at speed, rate feedback subtracts drive early, and the servo arrives without overshooting — the cure, designed-in, for the hunting of module 8. An autopilot servo without rate feedback is a pendulum; with it, a hand.

The **servo motor** is built for the loop's peculiar life: not continuous running but constant starting, stopping and reversing, often stalled against a load while holding. AC servo motors are typically **two-phase induction** machines — one phase fed constantly, the control phase fed by the amplifier with the error signal, its phase deciding direction; torque is roughly proportional to control voltage, and the rotor is made light and often drag-cup, for minimal inertia. DC servo motors use permanent magnets and low-inertia armatures to the same end. Both are judged by response, not by horsepower: a servo motor's specification is a promise about obedience.

<img src="/figures/originals/autopilot-servo-fig10-109-easa-m4-9-2.jpg" alt="A reversible motor with capstan and bridle cable (left), and a single-direction constant motor with clutches that drive the output shafts and control cable in opposite directions (right)" width="720" loading="lazy" decoding="async">

*Figure — A reversible motor with capstan and bridle cable (left), and a single-direction constant motor with clutches that drive the output shafts and control cable in opposite directions (right) — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-109 (U.S. Government work, public domain).*


Construction details carry the maintenance story: tachogenerators whose brushes (DC type) wear and whose output ripples with age, servo motors whose bearings carry the loop's every tremor, gearboxes whose backlash the loop cannot see. A servo that has grown sluggish or oscillatory in service is often mechanically old before it is electrically faulty — the loop reports the sum of its parts.

**On the ramp:** rate feedback is why a healthy servo decelerates into its target instead of crashing through it. A servo that suddenly overshoots after years of manners may have lost nothing but its tachogenerator's honest report.

**Key terms:** *Tachogenerator* — A small generator coupled to a shaft, producing a voltage proportional to rotational speed, used for rate feedback. *Rate feedback* — Feedback of the output's speed, used to damp a servo's approach and prevent overshoot and hunting. *Servo motor* — A motor designed for servo duty — rapid starting, stopping and reversing with fast response and low inertia. *Two-phase induction motor* — An AC servo motor with a reference phase and a control phase; the control phase's magnitude and phase set torque and direction.


---

## Lesson 9.3 — The Servo Loop Assembled: Error, Amplification and Drive

Assemble the course's last machine. A demand arrives — a shaft angle from a control synchro transmitter, a selected temperature, a flight director's command. The **control transformer** (or RVDT, or sensor) reports the output's actual state. Their difference is the **error signal**: small, weak, and alternating in phase according to its sign. The **servo amplifier** raises it — often with demodulation to DC, shaping, and re-modulation — and drives the **servo motor**, whose direction the error's phase commands and whose torque its magnitude sets. The motor moves the load; the **follow-up** transducer moves with it; the error shrinks; the amplifier's output dies away; the loop rests at null, holding against disturbances with whatever drive the disturbance reawakens.

Every element of the earlier modules is on this page: the transistor amplifier and its bias (the servo amplifier), the op-amp as error amplifier and comparator, the synchro as transducer, the tachogenerator damping the arrival. Module 4 is one subject because an aircraft servo **is** one subject: semiconductors in service of a loop.

Fault-finding the assembled loop is systematic, and the loop rewards system: break it mentally at the summing point. Inject or simulate a demand — does error appear? Follow the error — is it amplified? Follow the drive — does the motor respond? Follow the follow-up — does the reported position change? Four questions, in order, divide every servo fault into its quarter. The technician who swaps the amplifier, motor and transducer in turn has asked none of them.

**On the ramp:** the four-question walk — error? amplified? drive? follow-up? — is the servo equivalent of the diode test: ten disciplined minutes that replace an afternoon of parts. Loops are honest; they fail in one place at a time.

**Key terms:** *Servo amplifier* — The amplifier that raises the loop's error signal to the power needed to drive the servo motor. *Demodulator* — A circuit that converts an AC error signal into a DC voltage whose polarity carries the error's direction. *Null* — The state of zero error, at which the loop rests with the output at the demanded value. *Loop (assembled)* — The complete servomechanism: demand, transducer, comparison, amplifier, motor, load and follow-up.

---

## Lesson 9.4 — Servomechanisms in Use: Autopilot, Air Conditioning and Flight Controls

The **autopilot** is the servo's public face: flight director or pilot demand, attitude and position transducers, servo amplifiers, and actuators on the control runs — each axis a loop, pitch, roll and yaw, holding attitudes and capturing modes with the manners rate feedback gives. The **air-conditioning** system is the same architecture in a quieter key: a selected temperature is the demand, a duct sensor the transducer, a servo-driven valve or actuator the muscle, mixing hot and cold air until the sensed temperature nulls the error. **Flight controls** in their powered and fly-by-wire forms close the pattern: surface position demanded electrically, RVDTs reporting, actuators driving, loops nested inside loops — the inner loop holding actuator position, the outer holding the aircraft's path.

<img src="/figures/originals/autopilot-servo-fig10-109-easa-m4-9-4.jpg" alt="A reversible motor with capstan and bridle cable (left), and a single-direction constant motor with clutches that drive the output shafts and control cable in opposite directions (right)" width="720" loading="lazy" decoding="async">

*Figure — A reversible motor with capstan and bridle cable (left), and a single-direction constant motor with clutches that drive the output shafts and control cable in opposite directions (right) — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-109 (U.S. Government work, public domain).*


The use-lesson the syllabus intends is recognition across costumes. Valve, surface or trim motor — the questions never change: what is demanded, what is measured, where compared, what drives, what follows up, what damps. A technician who can ask them of an unfamiliar system owns that system already; the manual then merely supplies values.

And so Module 4 closes where it began: inside the boxes. Diodes rectified and protected, transistors amplified and switched, integrated circuits decided and compared, boards carried it all, and servomechanisms turned the results into movement the aircraft could feel. The examination ahead samples exactly this arc — twenty questions for B1 and B3, forty for B2 — and the bank on this site rehearses it under the clock. The course's work is done; the loop, as always, now waits for your demand.

**Licence bridge:** this module teaches **sub-module 4.3(b), Servomechanisms — construction, operation and use**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — not required (—); Category B3 — not required (—); Category B2 and B2L — level 2**. B1 and B3 candidates meet this material only as background; the B2 paper examines it. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** carry the five questions to every new system you meet in service — demand, measurement, comparison, drive, follow-up. They are the whole of servo literacy, and they work on systems that have not been invented yet.

**Key terms:** *Autopilot servo* — The closed-loop actuator chain that moves flight controls to hold the attitudes and modes the autopilot demands. *Inner loop* — The actuator-position loop nested inside a larger (outer) control loop, e.g. surface position inside a flight-path loop. *Outer loop* — The loop that commands a variable (flight path, temperature) by setting the demand of an inner loop. *Fly-by-wire* — A control system in which surface demands are transmitted electrically and executed by servo actuators with position feedback.


---

## Module 9 Glossary

| Term | Meaning |
|---|---|
| LVDT | Linear variable differential transformer: a contactless linear-position transducer whose opposed secondaries give a voltage proportional to core displacement. |
| RVDT | Rotary variable differential transformer: the rotary (limited-angle) form of the LVDT, used as actuator feedback. |
| Differential synchro | A synchro inserted in the stator lines between transmitter and receiver to add or subtract an angle. |
| E/I transformer | A synchro-type transducer whose output varies with the linear (E) or rocking (I) movement of its core/rotor, used for small displacements. |
| Tachogenerator | A small generator coupled to a shaft, producing a voltage proportional to rotational speed, used for rate feedback. |
| Rate feedback | Feedback of the output's speed, used to damp a servo's approach and prevent overshoot and hunting. |
| Servo motor | A motor designed for servo duty — rapid starting, stopping and reversing with fast response and low inertia. |
| Two-phase induction motor | An AC servo motor with a reference phase and a control phase; the control phase's magnitude and phase set torque and direction. |
| Servo amplifier | The amplifier that raises the loop's error signal to the power needed to drive the servo motor. |
| Demodulator | A circuit that converts an AC error signal into a DC voltage whose polarity carries the error's direction. |
| Null | The state of zero error, at which the loop rests with the output at the demanded value. |
| Loop (assembled) | The complete servomechanism: demand, transducer, comparison, amplifier, motor, load and follow-up. |
| Autopilot servo | The closed-loop actuator chain that moves flight controls to hold the attitudes and modes the autopilot demands. |
| Inner loop | The actuator-position loop nested inside a larger (outer) control loop, e.g. surface position inside a flight-path loop. |
| Outer loop | The loop that commands a variable (flight path, temperature) by setting the demand of an inner loop. |
| Fly-by-wire | A control system in which surface demands are transmitted electrically and executed by servo actuators with position feedback. |
