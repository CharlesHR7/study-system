# EASA One · Module 3 — Module 17: 3.17 AC Generators

*Sub-module 3.17 builds the aircraft's main power source: the rotation of a loop in a magnetic field and the waveform produced, revolving-armature and revolving-field AC generators, single-phase, two-phase and three-phase alternators, three-phase star and delta connections and their advantages and uses, and permanent magnet generators.*

---

## Lesson 17.1 — The Rotating Loop: How an Alternator Makes Its Waveform

Return to 3.13's loop, now as a machine. A loop rotating at constant speed in a uniform field has an EMF induced in it that follows the **sine of its angle**: zero when the loop's plane lies along the field (its sides moving parallel to the flux, cutting nothing), maximum a quarter-turn later (sides cutting flux fastest), zero again at the half-turn, maximum reversed at three-quarters. One revolution, one cycle — the frequency is the rotation speed in revolutions per second multiplied by the number of pole pairs: f = (poles ÷ 2) × rev/s. A 4-pole machine at 12,000 RPM generates (2) × 200 = **400 Hz** — the aircraft standard falls out of the arithmetic of poles and speed.

The waveform produced is the sine the whole AC half of the module has assumed, and its value follows the generator levers of 3.12 translated: EMF ∝ flux × speed (and turns). Slip rings and brushes carry the loop's AC out unchanged — no commutator, because AC is wanted as AC. Scale the loop up to a wound armature of many coils in slots and the machine is an **alternator**; the principles do not change, only the copper multiplies.

Speed stability is frequency stability, and frequency is a system quantity (3.13): the aircraft's constant-speed drive exists because the engine's RPM varies with thrust while the bus demands 400 Hz within tight limits. **The alternator converts rotation into a waveform whose every property — voltage from flux, frequency from speed, shape from geometry — is separately governed**, and the control system of a real installation is three governances wearing one part number.

<img src="/figures/originals/constant-speed-fig9-78-easa-m3-17-1.jpg" alt="Constant-speed drive (top) and integrated drive generator (bottom)" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed drive (top) and integrated drive generator (bottom) — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-78 (U.S. Government work, public domain).*


**On the ramp:** frequency faults are speed faults until proved otherwise: a bus at 380 Hz is a drive or governing problem, not a generator winding problem. Read frequency first in any AC generation snag — it divides the fault tree in half.

**Key terms:** *Alternator* — An AC generator: a machine converting mechanical rotation into alternating EMF. *Slip rings* — Continuous rings carrying AC from a rotating winding to stationary brushes, without commutation. *Pole pair* — One north-south pair of field poles; frequency = pole pairs × revolutions per second. *Constant-speed drive* — The drive unit holding an aircraft alternator at constant speed despite varying engine RPM.


---

## Lesson 17.2 — Revolving Armature and Revolving Field Generators

An alternator can be built either way round, and the choice is a set-piece of the syllabus. In the **revolving-armature** machine, the output winding rotates and the field stands still; the full output power crosses the rotating boundary through **slip rings and brushes**. In the **revolving-field** machine, the field rotates — fed a modest DC through small slip rings, or excited brushlessly — and the output winding stands still in the stator, its power taken from fixed terminals with no sliding contact at all.

The advantages decide the practice. The revolving field is light (a DC field winding is far smaller than a three-phase output winding), so it spins happily at high speed; the output is generated in stationary copper that can be insulated for high voltage and cooled directly; and the only brushes carry the small field current — or, in the **brushless** development, none at all, an exciter on the same shaft generating the field's DC through rotating rectifiers. Aircraft alternators are therefore revolving-field, usually brushless: the machine that makes the aircraft's main power has no sparking contacts and nothing to wear but bearings.

<img src="/figures/originals/a-typical-fig12-324-easa-m3-17-2.jpg" alt="A typical brushless alternator" width="720" loading="lazy" decoding="async">

*Figure — A typical brushless alternator — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-324 (U.S. Government work, public domain).*


The revolving-armature design survives in small and older machines and in instruments — tachometer generators among them — where outputs are tiny and simplicity wins. The examination's contrast is the maintenance contrast: **whatever crosses a sliding contact is a wear item and a failure candidate; designs that keep the big power stationary keep the big faults away**.

**On the ramp:** brushless revolving-field machines have no brushgear to inspect — but their rotating rectifiers and exciter are the new wear items, hidden inside. A brushless alternator with falling output is an exciter or diode story until the main windings are proved guilty.

**Key terms:** *Revolving armature* — An alternator construction with the output winding rotating and power taken out through slip rings. *Revolving field* — An alternator construction with the field rotating and the output winding stationary — the aircraft standard. *Brushless alternator* — A revolving-field machine whose field is supplied by a shaft-mounted exciter and rotating rectifiers, needing no brushes. *Exciter* — A small generator on the main shaft supplying the main field's DC.


---

## Lesson 17.3 — Single, Two and Three Phase Alternators; Star and Delta

Alternators are wound for the system they feed. **Single-phase** machines serve small loads and light aircraft: one winding, one sine, simple and pulsating in power. **Two-phase** machines — two windings 90 degrees apart — are the syllabus's historical middle step, surviving in instruments and servo systems (and inside the synchros of 3.18's world). **Three-phase** machines, three windings 120 degrees apart, are the aircraft standard for the reasons of 3.13: constant total power, efficient copper use, and the rotating field for motors.

<img src="/figures/originals/rotating-magnetic-fig12-307-easa-m3-17-3.jpg" alt="Rotating magnetic field developed by application of three-phase voltages" width="720" loading="lazy" decoding="async">

*Figure — Rotating magnetic field developed by application of three-phase voltages — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-307 (U.S. Government work, public domain).*


The three windings meet in **star** or **delta**, and the advantages divide cleanly. **Star (Y)** provides a **neutral** point — hence two voltages (115 phase / 200 line on the standard system), a home for single-phase loads, and a reference for protection; its line voltage is √3 × phase. **Delta (Δ)** has no neutral, its line voltage equals its phase voltage, it circulates third-harmonic currents inside itself (keeping them out of the lines), and it can limp on with one winding open at reduced capacity. Aircraft main alternators are star-connected: the neutral and the dual voltage are worth more, in an airframe, than delta's graces.

**Uses** follow the connections: star for generation and distribution with mixed single- and three-phase loads; delta more often inside motors and particular transformer secondaries. The technician's working knowledge is the connection arithmetic of 3.15 plus one maintenance fact — the neutral of a star alternator is a real conductor with real current when loads unbalance, and its integrity is a protection issue, not a formality.

<img src="/figures/originals/tabs-table-fig1-69-easa-m3-17-3.jpg" alt="Various tabs and their uses" width="720" loading="lazy" decoding="async">

*Figure — Various tabs and their uses — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 1-69 (U.S. Government work, public domain).*


<img src="/figures/originals/truss-type-fig1-15-easa-m3-17-3.jpg" alt="A truss-type fuselage. A Warren truss uses mostly diagonal bracing" width="720" loading="lazy" decoding="async">

*Figure — A truss-type fuselage. A Warren truss uses mostly diagonal bracing — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 1-15 (U.S. Government work, public domain).*


**On the ramp:** know which connection you are measuring before interpreting a voltage: 115 where 200 was expected is often a phase-to-neutral reading on a healthy star system, not a fault. Diagram first, meter second.

**Key terms:** *Star connection* — Three windings joined at a neutral point, giving phase and line voltages in the ratio 1:√3. *Delta connection* — Three windings joined in a closed triangle; line voltage equals phase voltage, no neutral. *Neutral point* — The star point of a three-phase system, reference for phase voltages and path for unbalanced current. *Two-phase* — A system of two voltages 90° apart, used in instruments and servos.


---

## Lesson 17.4 — Permanent Magnet Generators and the Constant-Frequency Problem

The **permanent magnet generator (PMG)** replaces the wound field with permanent magnets: no field supply, no exciter, no brushes — a rotor of magnets sweeping a stator winding, generating whenever it turns. Its output voltage follows speed and nothing else (the flux is fixed by the magnets), so it cannot be regulated by field control; what it offers instead is utter simplicity and independence. That buys it two classic aircraft jobs: the **dedicated PMG** on an engine or APU that powers the generator control and protection even when everything else has failed — the referee must not depend on the players — and small instrument generators, tachometers among them, whose frequency or voltage reports a shaft speed.

The PMG also teaches the sub-module's closing problem honestly. A wound-field alternator driven at variable speed varies both voltage and frequency; the aircraft tolerates neither. The classical answer is mechanical: the **constant-speed drive (CSD)** or integrated drive generator (IDG), gearing and governing the alternator to one speed from the engine's varying one. The modern answer is electrical: variable-frequency generation with power electronics, or a wound field regulated for voltage while frequency is left to vary within a 'wild frequency' band that modern loads accept. Either way, **the alternator itself is the easy part; governing its input or conditioning its output is the engineering**.

<img src="/figures/originals/constant-speed-fig9-78-easa-m3-17-4.jpg" alt="Constant-speed drive (top) and integrated drive generator (bottom)" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed drive (top) and integrated drive generator (bottom) — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-78 (U.S. Government work, public domain).*


So the generation story of Module 3 completes its arc: from a loop in a field to a brushless, governed, three-phase machine feeding a regulated bus — with the humble PMG standing by to keep the protection honest. The next and final sub-module turns the same machine around and spends the power as rotation.

**Licence bridge:** this module teaches **sub-module 3.17, AC generators**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a PMG's independence is its purpose: it powers the protection that judges the main machine. When generation faults confuse, check whether the PMG supply to the control unit is alive — a dead referee stops the match as surely as a dead player.

**Key terms:** *Permanent magnet generator* — A generator whose field is provided by permanent magnets; output follows speed, with no field control possible. *Wild frequency* — Variable-frequency generation accepted by loads designed for it, avoiding a constant-speed drive. *Integrated drive generator* — A combined constant-speed drive and alternator in one unit (IDG). *Dedicated PMG* — A PMG supplying a control/protection unit independently of the main electrical system.


---

## Module 17 Glossary

| Term | Meaning |
|---|---|
| Alternator | An AC generator: a machine converting mechanical rotation into alternating EMF. |
| Slip rings | Continuous rings carrying AC from a rotating winding to stationary brushes, without commutation. |
| Pole pair | One north-south pair of field poles; frequency = pole pairs × revolutions per second. |
| Constant-speed drive | The drive unit holding an aircraft alternator at constant speed despite varying engine RPM. |
| Revolving armature | An alternator construction with the output winding rotating and power taken out through slip rings. |
| Revolving field | An alternator construction with the field rotating and the output winding stationary — the aircraft standard. |
| Brushless alternator | A revolving-field machine whose field is supplied by a shaft-mounted exciter and rotating rectifiers, needing no brushes. |
| Exciter | A small generator on the main shaft supplying the main field's DC. |
| Star connection | Three windings joined at a neutral point, giving phase and line voltages in the ratio 1:√3. |
| Delta connection | Three windings joined in a closed triangle; line voltage equals phase voltage, no neutral. |
| Neutral point | The star point of a three-phase system, reference for phase voltages and path for unbalanced current. |
| Two-phase | A system of two voltages 90° apart, used in instruments and servos. |
| Permanent magnet generator | A generator whose field is provided by permanent magnets; output follows speed, with no field control possible. |
| Wild frequency | Variable-frequency generation accepted by loads designed for it, avoiding a constant-speed drive. |
| Integrated drive generator | A combined constant-speed drive and alternator in one unit (IDG). |
| Dedicated PMG | A PMG supplying a control/protection unit independently of the main electrical system. |
