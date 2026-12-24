# EASA One · Module 12 — Module 3: 12.3 Blade Tracking and Vibration Analysis (ATA 18)

*Sub-module 12.3 (ATA 18) is the helicopter's own science: whether the blades fly together (tracking), whether the mass is centred (balancing), how vibration is read as a language of faults, and the ground resonance that punishes neglected damping. It is examined at Level 1 for A3/A4 and Level 3 for B1.3/B1.4.*

---

## Lesson 3.1 — Rotor Alignment and Main-Rotor Tracking

**Tracking** asks a simple question with a demanding answer: do all the blades fly in the same tip-path plane? A blade flying high or low of its companions — *out of track* — beats the air unevenly, and the aircraft answers with a once-per-revolution vertical vibration. Before tracking comes **rotor alignment**: the static geometry of the rotating system — mast, head and controls set so that the disc the pilot commands is the disc the rotor flies, with rigging and phasing correct per the AMM. Tracking is then checked by the means the type provides: historically flag-and-pole or strobe methods on the ground, today typically electronic track-and-balance equipment and on-board HUMS data in flight.

<img src="/figures/originals/propeller-blade-fig7-34-easa-m12-3-1.jpg" alt="Propeller blade tracking" width="720" loading="lazy" decoding="async">

*Figure — Propeller blade tracking — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-34 (U.S. Government work, public domain).*


Corrections are made where the design allows: **pitch-link adjustments** change a blade's pitch (and so its flight path) in fine increments; **trim tabs** on the blades bend the blade's behaviour at speed; blade **sweep and balance** adjustments address the in-plane side. Every correction is small, recorded and re-checked — track is chased in sequence (ground track, hover, forward flight) because a rotor in track on the ground can split at speed as aerodynamic and centrifugal loads redistribute. The discipline is the lesson: measure, adjust one variable, re-measure — never guess a rotor into smoothness.

**On the ramp:** change one thing, then measure again. The technician who adjusts two pitch links and a tab between runs has not fixed a vibration; he has lost the evidence of what caused it.

**Key terms:** *Tracking* — The condition (and the task of achieving it) in which all blades fly in the same tip-path plane. *Out of track* — The state of a blade flying above or below the common tip-path plane, producing once-per-revolution vibration. *Pitch-link adjustment* — The fine length adjustment of a blade's pitch link used to bring that blade into track. *Rotor alignment* — The static setting of mast, head and control geometry to approved data before dynamic tracking and balancing. *Trim tab (blade)* — A small adjustable tab on a rotor blade used to correct its flight path at speed.


---

## Lesson 3.2 — Tail-Rotor Tracking, Static and Dynamic Balancing

The **tail rotor** is tracked and balanced on the same principles at higher frequency: its blades must share a plane and its mass must be centred, or the tail delivers a sharp vibration straight into the boom and the pedals. Because it turns several times faster than the main rotor, tail-rotor imbalance shows at its own rotational frequency — a diagnostic fingerprint the next lesson uses. **Static balancing** is the still-air discipline: a blade (or hub assembly) balanced on knife-edges or a mandrel so its mass distribution matches its master — chordwise and spanwise moments checked, balance weights or material adjusted per the AMM, so that blades of a set are interchangeable in mass even before they fly.

**Dynamic balancing** is balance in motion: the rotating system spun (on the aircraft, at operating rpm) with accelerometers measuring the vibration the imbalance creates, and correction weights or adjustments placed by the polar solution the equipment computes. Main-rotor dynamic balance addresses the in-plane (lateral) vibration that mass imbalance produces — complementary to tracking, which addresses the vertical: the experienced technician holds the two apart, because correcting a track problem with balance weights, or a balance problem with pitch links, chases the symptom around the disc.

**On the ramp:** vertical once-per-rev: think track. Lateral once-per-rev: think balance. Naming the direction of the vibration correctly is half the cure — and it is free.

**Key terms:** *Static balancing* — Balancing a blade or assembly at rest so its mass distribution matches the approved master values. *Dynamic balancing* — Balancing a rotating system in motion, using measured vibration to place correction weights or adjustments. *Once-per-revolution (1/rev)* — Vibration occurring once per rotor revolution — the frequency family of track and balance faults. *Polar solution* — The computed weight-and-angle correction derived from measured vibration amplitude and phase. *Master blade* — The reference blade or standard against which a set of blades is statically matched.

---

## Lesson 3.3 — Vibration Types and Vibration Reduction Methods

Sub-module 12.3 asks for **vibration types** read like a language. By frequency: low-frequency (once and twice per rev — track, balance, blade and damper faults), medium (tail-rotor and shaft orders), high (gear-mesh and engine orders, felt as buzz). By direction: vertical, lateral, longitudinal — each pointing at its family of causes. By behaviour: steady with rpm (rotating machinery), appearing in a flight regime (aerodynamic — blade stall, transonic tip effects), or transient (manoeuvre loads). Modern practice instruments this language: accelerometers at defined points, spectral analysis separating the orders, and **health and usage monitoring systems (HUMS)** trending the levels so a rising order is caught as a trend, not a surprise.

**Vibration reduction methods** divide into source and path. At the source: tracking, balancing, damper and bearing condition, alignment of shafts and couplings. In design and as fitted equipment: tuned absorbers and pendulum absorbers on the hub, bifilar absorbers, isolation mounts between transmission and airframe, and active vibration control systems that drive actuators in anti-phase to the measured vibration. For the mechanic the hierarchy matters: fitted absorbers mask a level of vibration; they do not repair its cause. A helicopter that suddenly needs its absorbers to cope is reporting a source fault — the reduction equipment is the messenger, not the message.

**On the ramp:** trend beats threshold: a vibration level still 'within limits' that has doubled in twenty hours is a defect in progress. HUMS data is read for direction, not just for numbers.

**Key terms:** *Vibration spectrum* — The breakdown of measured vibration into its frequency orders, identifying which rotating source produces which level. *HUMS* — Health and usage monitoring system: the on-board system that records vibration and usage data for trending and diagnosis (also met in 12.7.1). *Pendulum (bifilar) absorber* — A hub-mounted tuned mass device that absorbs vibration at a selected per-rev order. *Active vibration control* — A system that senses vibration and drives actuators in anti-phase to cancel it at the airframe. *Isolation mount* — A resilient mounting between transmission and airframe that attenuates transmitted vibration.

---

## Lesson 3.4 — Ground Resonance

**Ground resonance** is the sub-module's named catastrophe, and it is a mechanical, not aerodynamic, instability. On the ground, with the rotor turning, the blades' lead-lag movements can couple with the natural frequency of the airframe rocking on its landing gear. If the frequencies coincide and damping is insufficient, the oscillation feeds itself: the helicopter begins to rock, the rocking displaces the blades further, and within seconds the amplitude can destroy the aircraft. The ingredients are always the same family — a lead-lag freedom, an airframe free to rock on compliant gear (oleos, tyres), and a failure or deficiency of damping: a deflated oleo, soft tyre, or a defective blade damper changes the equation fatally.

Prevention is therefore maintenance-shaped: oleo pressures and extensions correct, tyres at pressure, wheel/gear damping as designed, and **blade dampers serviceable** — the same dampers of Lesson 2.3, here revealed as a stability device, not a comfort item. The pilot's escape, if trained and if rpm allows, is to lift off immediately (removing the gear from the equation) or to shut down and brake the rotor; the mechanic's escape is earlier and quieter: never present an aircraft for ground run with its ground-resonance defences degraded. It is the clearest case in the syllabus of a small servicing item carrying a whole-aircraft consequence.

**On the ramp:** oleo pressure, tyre pressure, damper condition: on a helicopter these are not 'servicing details' — together they are the ground-resonance protection system. Sign for them accordingly.

**Key terms:** *Ground resonance* — A self-excited mechanical oscillation on the ground in which blade lead-lag motion couples with the airframe rocking on its gear, capable of destroying the helicopter. *Lead-lag motion* — The fore-and-aft swinging of blades in the plane of rotation (hunting), central to ground resonance. *Oleo* — The pneumatic/hydraulic shock-absorbing strut of the landing gear, whose pressure and extension set gear stiffness and damping. *Natural frequency* — The frequency at which a structure or system oscillates freely; resonance occurs when an exciting frequency coincides with it. *Self-excited oscillation* — An oscillation that feeds on its own energy source (here, the turning rotor) and grows without external forcing.

**Licence bridge:** Appendix I assigns **sub-module 12.3, Blade tracking and vibration analysis (ATA 18), Level 1 for A3/A4 and Level 3 for B1.3/B1.4**. The Module 12 examination, under Appendix II to Part-66, is: **A3 and A4 — 100 multiple-choice questions in 125 minutes; B1.3 and B1.4 — 128 in 160 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 12 does not exist in the Category B2 or B3 tracks.

---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Tracking | The condition (and the task of achieving it) in which all blades fly in the same tip-path plane. |
| Out of track | The state of a blade flying above or below the common tip-path plane, producing once-per-revolution vibration. |
| Pitch-link adjustment | The fine length adjustment of a blade's pitch link used to bring that blade into track. |
| Rotor alignment | The static setting of mast, head and control geometry to approved data before dynamic tracking and balancing. |
| Trim tab (blade) | A small adjustable tab on a rotor blade used to correct its flight path at speed. |
| Static balancing | Balancing a blade or assembly at rest so its mass distribution matches the approved master values. |
| Dynamic balancing | Balancing a rotating system in motion, using measured vibration to place correction weights or adjustments. |
| Once-per-revolution (1/rev) | Vibration occurring once per rotor revolution — the frequency family of track and balance faults. |
| Polar solution | The computed weight-and-angle correction derived from measured vibration amplitude and phase. |
| Master blade | The reference blade or standard against which a set of blades is statically matched. |
| Vibration spectrum | The breakdown of measured vibration into its frequency orders, identifying which rotating source produces which level. |
| HUMS | Health and usage monitoring system: the on-board system that records vibration and usage data for trending and diagnosis (also met in 12.7.1). |
| Pendulum (bifilar) absorber | A hub-mounted tuned mass device that absorbs vibration at a selected per-rev order. |
| Active vibration control | A system that senses vibration and drives actuators in anti-phase to cancel it at the airframe. |
| Isolation mount | A resilient mounting between transmission and airframe that attenuates transmitted vibration. |
| Ground resonance | A self-excited mechanical oscillation on the ground in which blade lead-lag motion couples with the airframe rocking on its gear, capable of destroying the helicopter. |
| Lead-lag motion | The fore-and-aft swinging of blades in the plane of rotation (hunting), central to ground resonance. |
| Oleo | The pneumatic/hydraulic shock-absorbing strut of the landing gear, whose pressure and extension set gear stiffness and damping. |
| Natural frequency | The frequency at which a structure or system oscillates freely; resonance occurs when an exciting frequency coincides with it. |
| Self-excited oscillation | An oscillation that feeds on its own energy source (here, the turning rotor) and grows without external forcing. |
