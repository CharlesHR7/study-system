# EASA One · Module 3 — Module 18: 3.18 AC Motors

*Sub-module 3.18 closes Module 3 with the machines that spend AC power: the construction, principles of operation and characteristics of synchronous and induction motors, single-phase and polyphase; methods of speed control and direction of rotation; and the methods of producing a rotating field — capacitor, inductor, shaded or split pole.*

---

## Lesson 18.1 — The Rotating Field: How Polyphase Motors Turn

Feed a three-phase winding with three-phase current and the combined field does something no single coil can: it **rotates**, at a steady speed and constant strength, sweeping around the stator like a magnet on a turntable. The rotation is pure geometry — each phase's field pulsates in its own direction, and the three pulsations, 120 degrees apart in space and time, sum to a vector of constant size travelling in a circle. Its speed is the **synchronous speed**: n_s = 120f ÷ P revolutions per minute — at 400 Hz with 4 poles, 12,000 RPM; the field's speed is set by frequency and poles alone, before any rotor exists.

<img src="/figures/originals/alternator-with-fig12-318-easa-m3-18-1.jpg" alt="Alternator with stationary armature and rotating field" width="720" loading="lazy" decoding="async">

*Figure — Alternator with stationary armature and rotating field — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-318 (U.S. Government work, public domain).*


Reverse any two supply phases and the field rotates the other way — 3.13's phase-sequence lesson returning as a direction control. A single-phase supply alone makes only a pulsating field, which is why single-phase motors need the artificial second phase of lesson 3. Every AC motor in this sub-module is a rotor chasing this rotating field, by one of two kinds of loyalty: locked to it exactly (synchronous) or following it closely but always slightly behind (induction).

The rotating field is the AC counterpart of the DC machine's commutator: both exist to keep the force on the rotor pointing the productive way as the rotor turns. The commutator did it by switching; the polyphase field does it by rotation, with nothing to wear. **That is the deep reason AC motors dominate the aircraft**: the cleverness is in the supply's geometry, and the machine itself can be made nearly indestructible.

**On the ramp:** direction of a three-phase motor is decided at the terminals: swap any two lines and it runs backwards. After any motor or wiring replacement, the first functional check is rotation — pumps, fans and actuators all have a right way round, and the motor cannot know it.

**Key terms:** *Rotating field* — The constant-strength magnetic field produced by polyphase windings, rotating at synchronous speed. *Synchronous speed* — The speed of the rotating field: n_s = 120f/P RPM. *Stator* — The stationary part of an AC machine carrying the supply windings. *Rotor* — The rotating part of a machine, which the field drives.


---

## Lesson 18.2 — The Induction Motor: The Aircraft's Workhorse

The **induction motor** puts a short-circuited rotor — the **squirrel cage** of bars and end rings, or a wound rotor — inside the rotating field. The field sweeping past the rotor bars induces currents in them (Faraday again), and those currents, in the field, produce force (Fleming again): the rotor is dragged after the field. It can never catch it — at synchronous speed there would be no relative motion, no induction, no force — so it runs with **slip**: a few percent behind the field, the slip growing with load exactly as the DC motor's speed dipped: more load, more slip, more induced current, more torque. Self-regulating, brushless, and with nothing to wear but bearings.

<img src="/figures/originals/squirrel-cage-fig12-308-easa-m3-18-2.jpg" alt="Squirrel cage rotor for an AC induction motor" width="720" loading="lazy" decoding="async">

*Figure — Squirrel cage rotor for an AC induction motor — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-308 (U.S. Government work, public domain).*


Its characteristics follow. Starting torque is modest and starting current large (the stationary rotor is a short-circuited transformer secondary), so big motors start gently — reduced-voltage methods, of which 3.15's auto transformer starter is one. Running torque is strong and the speed nearly constant. The **polyphase** induction motor is the aircraft's default drive — fuel pumps, hydraulic pumps, fans, actuators — while **single-phase** versions, needing help to start, serve smaller duties.

Faults wear the theory's face: an open rotor bar raises slip and vibration; a lost phase (single-phasing) leaves a running motor growling on two phases, overheating at reduced torque, and a stationary one unable to start at all. **Induction motor diagnosis is slip accounting**: speed against synchronous tells you the load's truth, and current against nameplate tells you the rest.

**On the ramp:** a three-phase motor that hums but will not start has usually lost a phase; one that runs hot and slow has lost a phase, a rotor bar, or its load has grown teeth. Check supply phases first — single-phasing kills more motors than any internal fault.

**Key terms:** *Induction motor* — An AC motor whose rotor currents are induced by the rotating field; it runs with slip below synchronous speed. *Squirrel cage* — A rotor of conducting bars shorted by end rings, forming a cage with no external connections. *Slip* — The difference between synchronous speed and rotor speed, as a fraction of synchronous speed. *Single-phasing* — The loss of one phase of a three-phase supply, leaving a motor unable to start or overheating as it runs.


---

## Lesson 18.3 — The Synchronous Motor and Single-Phase Motors

The **synchronous motor** refuses slip: its rotor carries a DC-excited field (or permanent magnets, or a reluctance shape) that **locks** to the rotating field and turns at exactly synchronous speed, load or no load, until the load exceeds the pull-out torque and it falls out of step entirely. Its gifts are exact speed — a slave to frequency — and a field whose excitation can be adjusted to make the motor draw leading current, correcting a system's power factor as it works. Its price is complexity: it is not self-starting by its synchronous nature (it needs a starting cage, a pony drive or a variable-frequency ramp), and its excitation is one more system to maintain. Aircraft uses are selective: gyroscopes and instruments where speed must be exact, and large drives where its power-factor talent pays.

**Single-phase induction motors** face the starting problem in its purest form: one phase makes a pulsating field — resolvable into two counter-rotating fields that cancel at standstill — so the motor has no starting torque until something breaks the symmetry. Once spun, it runs (the forward field dominates), which is why a single-phase motor with a failed starting aid hums, sits still, and can be persuaded by a flick — a diagnostic party trick that is also a burn-out in progress if left humming.

The symmetry-breakers are the next lesson; the characteristics belong here: single-phase motors are smaller, less efficient and weaker-starting than their polyphase cousins, and they fill the aircraft's small duties — fans, small pumps, actuators — wherever only a single-phase supply is at hand or the load is too small to justify three phases. **Polyphase where power matters, single-phase where simplicity matters, synchronous where exactness matters** — the motor shelf in three labels.

**On the ramp:** a humming, stationary single-phase motor is cooking itself on locked-rotor current: switch off first, then investigate the starting aid. The hum is not effort; it is a fault with a soundtrack.

**Key terms:** *Synchronous motor* — An AC motor whose rotor locks to the rotating field and runs at exactly synchronous speed. *Pull-out torque* — The maximum torque at which a synchronous motor stays in step; beyond it, it stalls out of synchronism. *Pulsating field* — The field of a single-phase winding, equivalent to two counter-rotating fields. *Locked-rotor current* — The current drawn by a stationary motor at switch-on; sustained, it overheats the windings.

---

## Lesson 18.4 — Producing a Rotating Field from One Phase; Speed Control

The syllabus's final topic is the single-phase motor's rescue: making a second, phase-shifted field from one supply. The **capacitor method** puts a capacitor in series with an auxiliary winding — its current leads, the main winding's lags (or is resistive), and the two windings, set at an angle in space, imitate two-phase supply: a rotating (elliptical) field, and starting torque. Leave the capacitor in circuit (capacitor-run) for better running, or switch it out after starting (capacitor-start) for cheaper strength. The **inductor method** splits the phases by winding resistance and inductance differences — the **split-phase** motor, whose auxiliary winding is high-resistance, low-inductance, giving a modest phase split and modest starting torque. The **shaded pole** is the simplest of all: a copper ring shading part of each pole delays that part's flux, and the field sweeps across the pole face — enough to start small fans, at poor efficiency, in the direction fixed by the shading's position.

**Speed control** of AC motors is control of the field's speed or of slip: change the **frequency** and synchronous speed follows (the modern electronic drive's whole art); switch **poles** (winding reconnections giving 2/4/8-pole fields) for stepped speeds; vary voltage to vary slip and torque on small fan motors, crudely and with heat; and for wound-rotor induction machines, add rotor resistance to move the torque curve. **Direction** is phase sequence for polyphase, and for single-phase machines it is set by which winding leads — swap the auxiliary winding's connections, or move the shading ring, and the motor reverses: a construction decision, not a terminal swap, on shaded-pole types.

Module 3 ends where it began — with fields and forces — having travelled from the electron in its atom to the governed three-phase system of a modern aircraft. The technician who holds the chain — charge, circuits, components, phase, machines — holds the electrical fundamentals the licence promises. The rest of the licence builds on it: electronics next, then the systems that spend it.

**Licence bridge:** this module teaches **sub-module 3.18, AC motors**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a capacitor-start motor that hums is usually a capacitor or a centrifugal switch, not a winding: the starting aid is the weak link by design population. And a shaded-pole motor's direction was decided at its manufacture — no reconnection at the terminals will reverse it.

**Key terms:** *Capacitor-start motor* — A single-phase motor using a capacitor in an auxiliary winding to create a phase split for starting. *Split-phase motor* — A single-phase motor whose auxiliary winding's different resistance/inductance gives a phase split for starting. *Shaded pole* — A pole partly ringed by a shorted copper turn, delaying its flux to produce a sweeping field for starting small motors. *Pole changing* — Reconnecting a winding to alter the pole number and so the synchronous speed, in steps. *Variable-frequency drive* — Electronic speed control by varying the supply frequency, moving synchronous speed itself.

---

## Module 18 Glossary

| Term | Meaning |
|---|---|
| Rotating field | The constant-strength magnetic field produced by polyphase windings, rotating at synchronous speed. |
| Synchronous speed | The speed of the rotating field: n_s = 120f/P RPM. |
| Stator | The stationary part of an AC machine carrying the supply windings. |
| Rotor | The rotating part of a machine, which the field drives. |
| Induction motor | An AC motor whose rotor currents are induced by the rotating field; it runs with slip below synchronous speed. |
| Squirrel cage | A rotor of conducting bars shorted by end rings, forming a cage with no external connections. |
| Slip | The difference between synchronous speed and rotor speed, as a fraction of synchronous speed. |
| Single-phasing | The loss of one phase of a three-phase supply, leaving a motor unable to start or overheating as it runs. |
| Synchronous motor | An AC motor whose rotor locks to the rotating field and runs at exactly synchronous speed. |
| Pull-out torque | The maximum torque at which a synchronous motor stays in step; beyond it, it stalls out of synchronism. |
| Pulsating field | The field of a single-phase winding, equivalent to two counter-rotating fields. |
| Locked-rotor current | The current drawn by a stationary motor at switch-on; sustained, it overheats the windings. |
| Capacitor-start motor | A single-phase motor using a capacitor in an auxiliary winding to create a phase split for starting. |
| Split-phase motor | A single-phase motor whose auxiliary winding's different resistance/inductance gives a phase split for starting. |
| Shaded pole | A pole partly ringed by a shorted copper turn, delaying its flux to produce a sweeping field for starting small motors. |
| Pole changing | Reconnecting a winding to alter the pole number and so the synchronous speed, in steps. |
| Variable-frequency drive | Electronic speed control by varying the supply frequency, moving synchronous speed itself. |
