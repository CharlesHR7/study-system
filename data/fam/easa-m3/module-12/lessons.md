# EASA One · Module 3 — Module 12: 3.12 DC Motor and Generator Theory

*Sub-module 3.12 builds the first machines: basic motor and generator theory, the construction and purpose of the components of a DC generator, the factors affecting a generator's output and current direction, the DC motor's output power, torque, speed and direction, series, shunt and compound windings, and starter-generator construction. One machine, two directions of energy flow — the module's neatest idea.*

---

## Lesson 12.1 — One Machine, Two Jobs: Motor and Generator Theory

The DC machine is a single device read in two directions. Feed it mechanical rotation with its field excited and it delivers electrical power — a **generator**, working by 3.11's induction: conductors cutting flux, EMF induced. Feed it electrical power and it delivers mechanical rotation — a **motor**, working by 3.10's force on a current-carrying conductor. The two effects are inseparable in operation: a motor also generates (its armature's rotation induces a **back EMF** that limits its current), and a generator also motors (its armature current produces a torque opposing the drive, which is where the generated energy comes from). Every DC machine does both at once; the name states only which effect is winning.

The elementary machine is a **loop of conductor rotating in a magnetic field**, its ends brought out to a **commutator** — a split ring whose halves swap the external connections every half-turn. In the generator, the commutator rectifies: the loop's own EMF alternates as it turns, but the brushes always collect from the side moving the same way, so the external output pulses in one direction — DC. In the motor, the same commutator reverses the armature current each half-turn so the force keeps pushing the same way round. One component, two rescues: without it, generator output would be AC and motor torque would reverse every half-turn and stall.

Around the loop stand the machine's named parts, each earning its place: the **field system** (poles and field windings, or permanent magnets) making the flux; the **armature** (the rotating winding on its laminated core) where EMF is induced or force produced; the **commutator and brushes** (carbon blocks riding the copper segments) carrying current across the rotating boundary; and the frame, bearings and end shields holding it all in alignment. The lessons that follow take generator and motor in turn.

<img src="/figures/originals/commutator-and-fig12-298-easa-m3-12-1.jpg" alt="Commutator and brushes" width="720" loading="lazy" decoding="async">

*Figure — Commutator and brushes — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-298 (U.S. Government work, public domain).*


**On the ramp:** motor or generator is a question about energy flow, not hardware: the starter-generator on the engine is both in one casing, motoring at start and generating after. When a machine misbehaves, ask first which job it was doing — the fault tree forks there.

**Key terms:** *DC machine* — A machine converting between mechanical and DC electrical energy, usable as motor or generator. *Armature* — The rotating winding of a DC machine, in which EMF is induced (generator) or force produced (motor). *Commutator* — The segmented rotating switch that reverses connections each half-turn, giving DC output (generator) or continuous torque (motor). *Brushes* — Carbon blocks riding the commutator, carrying current between the rotating armature and the external circuit. *Field system* — The poles and windings (or permanent magnets) producing the machine's magnetic flux.


---

## Lesson 12.2 — The DC Generator: Output and Direction

A generator's generated EMF obeys Faraday's levers assembled: **E ∝ Φ × N** — proportional to the flux per pole and to the speed of rotation (with the winding's turns and arrangement fixed by construction). Those are the factors affecting output the syllabus asks for, and they divide the control problem neatly: speed belongs to the engine, so **the regulator controls output by controlling flux** — weakening the field current to hold voltage down as speed rises, strengthening it to hold voltage up under load. Every generator control unit on the aircraft is, at heart, a field-current governor.

<img src="/figures/originals/operation-of-fig12-275-easa-m3-12-2.jpg" alt="Operation of a basic DC generator" width="720" loading="lazy" decoding="async">

*Figure — Operation of a basic DC generator — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-275 (U.S. Government work, public domain).*


<img src="/figures/originals/basic-dc-fig12-274-easa-m3-12-2.jpg" alt="Basic DC generator" width="720" loading="lazy" decoding="async">

*Figure — Basic DC generator — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-274 (U.S. Government work, public domain).*


The direction of the generated EMF — and so of the output current — is given by **Fleming's Right-Hand Rule** (the generator rule: thuMb Motion, First finger Field, seCond finger Current/EMF) and reverses if either the rotation or the field polarity reverses. In service, direction is protected by design and by the reverse-current relay or its electronic heir, because a generator whose voltage falls below the battery's would be motored by the battery — current flowing backwards into it — the fault the cut-out exists to prevent.

<img src="/figures/originals/generator-left-fig12-106-easa-m3-12-2.jpg" alt="An application of the generator left-hand rule" width="720" loading="lazy" decoding="async">

*Figure — An application of the generator left-hand rule — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-106 (U.S. Government work, public domain).*


<img src="/figures/originals/reverse-current-fig9-62-easa-m3-12-2.jpg" alt="Reverse-current relay" width="720" loading="lazy" decoding="async">

*Figure — Reverse-current relay — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-62 (U.S. Government work, public domain).*


Output in service is bounded by heat and by the machine's own behaviour: armature current heats windings (I²R), and the armature's own field distorts the main field (armature reaction), shifting the neutral plane where commutation is clean and provoking brush sparking if uncorrected — interpoles and compensating windings are the built-in corrections. The generator the technician meets is thus a negotiated settlement between Faraday's Law and thermodynamics: **as much flux and speed as the engine offers, as much current as the temperature allows**.

**On the ramp:** low generator output with a healthy drive is a field story until proved otherwise: flux is the regulator's lever, so check field current, regulator and connections before condemning the machine. And a generator being motored by the battery is a reverse-current fault — the cut-out's silence is the symptom.

**Key terms:** *Generated EMF* — The EMF induced in a generator's armature, proportional to flux and speed (E ∝ ΦN). *Fleming's Right-Hand Rule* — The generator rule: thuMb Motion, First finger Field, seCond finger induced Current. *Armature reaction* — The distortion of a machine's main field by the armature current's own field, disturbing commutation. *Reverse-current relay* — The device that disconnects a generator whose voltage has fallen below the battery's, preventing motoring. *Interpoles* — Small auxiliary poles between the main poles, correcting commutation against armature reaction.


---

## Lesson 12.3 — The DC Motor: Torque, Speed and Direction

The motor spends the force of 3.10: armature conductors carrying current in the field's flux are pushed, and their combined push about the shaft is **torque**. Torque is proportional to flux and to armature current — T ∝ Φ × Iₐ — which is why a stalled or starting motor, drawing enormous current, delivers its greatest torque, and why motor sizing is torque sizing. **Speed** is governed by the back EMF negotiation: the motor accelerates until its back EMF (growing with speed, E ∝ ΦN) nearly equals the applied voltage, leaving just enough difference to drive the current the load's torque demands. Add load and the motor slows a fraction, back EMF falls, current rises, torque rises to match — self-regulation with no governor at all.

<img src="/figures/originals/basic-dc-fig12-296-easa-m3-12-3.jpg" alt="Basic DC motor operation" width="720" loading="lazy" decoding="async">

*Figure — Basic DC motor operation — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-296 (U.S. Government work, public domain).*


Direction follows the force rule: reverse **either** the armature current **or** the field, and rotation reverses; reverse both and nothing changes. Aircraft practice reverses the armature connections (the field is often a permanent magnet or separately held), and the wiring diagram's swapping of two leads is this sentence in copper. **Power** out is torque × angular speed, and its ceiling is thermal: the same I²R heating as the generator's, in the same windings.

The starting problem deserves its own sentence. At standstill there is no back EMF, so the only limit on current is the armature's small resistance: a motor switched straight onto the bus would draw a destructive surge. Starters therefore limit current — by resistance steps, by controlled supply, or by the starter-generator's design — until rotation builds the back EMF that makes the motor safe. The growl-and-surge of a big DC starter is this lesson audible.

**On the ramp:** a DC motor that slows under load and draws more current is not failing — it is regulating itself exactly as designed. The failures are the extremes: no back EMF because it cannot turn (a stalled motor cooks), or no torque because flux or current is missing. Diagnose which term of T ∝ Φ × Iₐ has gone missing.

**Key terms:** *Torque* — The turning force at a motor's shaft, proportional to flux and armature current. *Back EMF (motor)* — The EMF induced in a motor's armature by its rotation, opposing the supply and limiting current. *Stall* — The state of a motor prevented from rotating, drawing maximum current with no back EMF. *Angular speed* — Rotation rate, with which back EMF and output power both scale.


---

## Lesson 12.4 — Series, Shunt and Compound Motors; the Starter Generator

How the field winding is connected gives the DC motor its character, and the syllabus names the three connections. In the **series motor**, field and armature carry the same current: flux rises with load current, so torque rises with roughly the **square** of current — enormous starting torque, the starter motor's signature — but speed falls steeply with load and, unloaded, a series motor can race itself to destruction, because with little current the flux nearly vanishes and the speed equation runs away. In the **shunt motor**, the field sits across the supply at constant voltage: flux is nearly constant, torque is proportional to current, and speed stays almost **constant** across the load range — the drive for pumps, fans and actuators that must run at a governed pace.

<img src="/figures/originals/series-motor-fig12-299-easa-m3-12-4.jpg" alt="Series motor" width="720" loading="lazy" decoding="async">

*Figure — Series motor — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-299 (U.S. Government work, public domain).*


The **compound motor** winds both fields — series and shunt aiding (cumulative) or opposing (differential) — to blend the characters: strong starting torque from the series winding, a speed ceiling from the shunt winding. Aircraft DC motors distribute themselves among the three by duty: starters in series, most accessory drives in shunt or permanent-magnet form, compounded machines where the duty is mixed. Permanent-magnet motors, the modern default for small drives, behave as shunt motors with an unchangeable field — simple, and reversed by swapping the armature leads alone.

The **starter generator** closes the sub-module by uniting its two halves: one machine on the engine, motoring as a (series-character) starter for the start, then generating for the flight, its control unit switching windings and duties between the two lives. Its construction is the DC machine of lesson 1 with a second, shunt generating winding and the contactors and regulator to manage both — the neatest possible proof that motor and generator were never two machines, only two directions of one energy flow.

<img src="/figures/originals/typical-starter-fig5-16-easa-m3-12-4.jpg" alt="Typical starter generator" width="720" loading="lazy" decoding="async">

*Figure — Typical starter generator — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-16 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig5-17-easa-m3-12-4.jpg" alt="Starter generator internal circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator internal circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-17 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig5-18-easa-m3-12-4.jpg" alt="Starter generator circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-18 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig9-55-easa-m3-12-4.jpg" alt="Starter-generator" width="720" loading="lazy" decoding="async">

*Figure — Starter-generator — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-55 (U.S. Government work, public domain).*


**Licence bridge:** this module teaches **sub-module 3.12, DC motor/generator theory**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** never run a series motor unloaded on the bench 'just to test it' — unloaded is precisely its dangerous state. And when a starter-generator misbehaves, name the life it was living: starting faults and generating faults share a casing, not a cause.

**Key terms:** *Series motor* — A DC motor whose field winding carries the armature current: very high starting torque, speed varying strongly with load. *Shunt motor* — A DC motor whose field winding is across the supply: nearly constant flux and speed. *Compound motor* — A DC motor with both series and shunt field windings, blending their characteristics. *Starter generator* — A single engine-mounted DC machine that motors for starting and generates in flight. *Runaway* — The dangerous overspeeding of an unloaded series motor as its flux collapses.


---

## Module 12 Glossary

| Term | Meaning |
|---|---|
| DC machine | A machine converting between mechanical and DC electrical energy, usable as motor or generator. |
| Armature | The rotating winding of a DC machine, in which EMF is induced (generator) or force produced (motor). |
| Commutator | The segmented rotating switch that reverses connections each half-turn, giving DC output (generator) or continuous torque (motor). |
| Brushes | Carbon blocks riding the commutator, carrying current between the rotating armature and the external circuit. |
| Field system | The poles and windings (or permanent magnets) producing the machine's magnetic flux. |
| Generated EMF | The EMF induced in a generator's armature, proportional to flux and speed (E ∝ ΦN). |
| Fleming's Right-Hand Rule | The generator rule: thuMb Motion, First finger Field, seCond finger induced Current. |
| Armature reaction | The distortion of a machine's main field by the armature current's own field, disturbing commutation. |
| Reverse-current relay | The device that disconnects a generator whose voltage has fallen below the battery's, preventing motoring. |
| Interpoles | Small auxiliary poles between the main poles, correcting commutation against armature reaction. |
| Torque | The turning force at a motor's shaft, proportional to flux and armature current. |
| Back EMF (motor) | The EMF induced in a motor's armature by its rotation, opposing the supply and limiting current. |
| Stall | The state of a motor prevented from rotating, drawing maximum current with no back EMF. |
| Angular speed | Rotation rate, with which back EMF and output power both scale. |
| Series motor | A DC motor whose field winding carries the armature current: very high starting torque, speed varying strongly with load. |
| Shunt motor | A DC motor whose field winding is across the supply: nearly constant flux and speed. |
| Compound motor | A DC motor with both series and shunt field windings, blending their characteristics. |
| Starter generator | A single engine-mounted DC machine that motors for starting and generates in flight. |
| Runaway | The dangerous overspeeding of an unloaded series motor as its flux collapses. |
