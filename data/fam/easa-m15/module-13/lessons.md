# EASA One · Module 15 — Module 13: 15.13 Starting and Ignition Systems

*This module teaches 15.13 Starting and Ignition Systems of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 13.1 — Start Systems: Air Turbine, Electric and Other Starters

A gas turbine cannot start itself from rest: the compressor must be rotated fast enough for the engine to breathe before fuel and ignition can do their work. The **air turbine starter** is the transport-aircraft standard — a small turbine, fed with bleed air from the APU, a ground cart or a running engine, geared to the accessory gearbox through a **starter clutch** that disengages as the engine accelerates past it. It is light, powerful and simple, and its air supply valve and ducting are part of the starting system. **Electric starters** — increasingly starter-generators that crank the engine and then generate — serve smaller engines and the newest architectures, drawing heavy current through dedicated contactors and control.

<img src="/figures/originals/starter-generator-fig5-17-easa-m15-13-1.jpg" alt="Starter generator internal circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator internal circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-17 (U.S. Government work, public domain).*


<img src="/figures/originals/typical-starter-fig5-16-easa-m15-13-1.jpg" alt="Typical starter generator" width="720" loading="lazy" decoding="async">

*Figure — Typical starter generator — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-16 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-22-easa-m15-13-1.jpg" alt="Air turbine starter" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-22 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-21-easa-m15-13-1.jpg" alt="Cutaway view of an air turbine starter" width="720" loading="lazy" decoding="async">

*Figure — Cutaway view of an air turbine starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-21 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-20-easa-m15-13-1.jpg" alt="Air turbine starters are supplied by ground cart, APU, or another operating onboard engine" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starters are supplied by ground cart, APU, or another operating onboard engine — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-20 (U.S. Government work, public domain).*


Other types complete the picture: **hydraulic starters** where a hydraulic supply is convenient, **cartridge and combustion starters** in older and military practice, and direct hand or inertia starting only in history. Whatever the energy, the duties are the same: rotate the correct spool (always the high-pressure spool, whose compressor must breathe first), at the required rate, for a duty cycle the starter can survive — starters are rated for limited cranking time and cooling intervals, and abusing the duty cycle burns them out in a smell every propulsion engineer knows.

**On the ramp:** respect the starter duty cycle as a hard limit, and record every start attempt. A starter that has been cranked past its duty is a defect you created, not one you found.

**Key terms:** *Air turbine starter* — A starter in which a small air-driven turbine, geared to the accessory gearbox, rotates the engine for starting. *Starter clutch* — The clutch that engages the starter drive for cranking and disengages as the engine accelerates. *Starter-generator* — An electrical machine that cranks the engine for starting and then operates as a generator. *Duty cycle* — The permitted pattern of cranking time and cooling intervals for a starter. *Self-sustaining speed* — The rotational speed at which a turbine can continue accelerating without starter assistance.


---

## Lesson 13.2 — The Start Sequence: From Selection to Idle

A normal start is a choreographed sequence, automated by the FADEC on modern engines and flown by the crew's hands and eyes on older ones. **Crank**: the starter turns the HP spool; the control confirms rotation and oil pressure rising. At the prescribed speed — typically around 20–25 percent HP speed — **fuel and ignition are introduced**: the start valve opens, the igniters fire, and the fuel schedule begins its metered rise. **Light-up** shows as EGT beginning to climb; from there the engine must accelerate steadily — starter still assisting — to **starter cut-out**, and on to a stabilised **idle**, where the sequence completes and the engine is self-sustaining.

The crew and the ground engineer watch the same parameters with different hands: rotation, oil pressure, EGT behaviour, fuel flow, and time. The abnormal starts are the syllabus's old friends — **hot** (EGT racing to its limit: shut down), **hung** (acceleration stagnating below idle: shut down), **wet** (fuel without light-up: shut down, then dry-crank to purge) and **no light-up** (ignition or fuel absent). Every one of them has the same first action — **stop the start** — because a turbine forgives an aborted start far more readily than a continued bad one.

**On the ramp:** during any start you attend, your hand stays on the means to stop it and your eyes stay on the EGT. The seconds in which a hot start is saved are the first ones.

**Key terms:** *Light-up* — The ignition of fuel in the combustor during starting, shown by rising EGT. *Starter cut-out* — The speed at which the starter disengages, its assistance no longer needed. *Idle* — The lowest self-sustaining operating condition of the engine, at which the start sequence completes. *Wet start* — A start attempt in which fuel is introduced but does not ignite. *Dry crank (motoring)* — Rotating the engine with the starter without fuel or ignition, to purge fuel or check rotation.

---

## Lesson 13.3 — Ignition Systems: Exciters, Leads and Igniter Plugs

Turbine ignition is a **high-energy** system built to light a fire in a cold, fast wind — and to relight it in flight. The **ignition exciter** takes aircraft or FADEC-controlled power and stores energy (classically in a capacitor, discharged at a controlled rate) to deliver a fat, hot spark of several joules at the **igniter plug** — a spark that would be dangerous nonsense in a piston engine and is exactly what a turbine's dilute, high-velocity mixture demands. Two independent systems (A and B) with separate exciters, leads and plugs are fitted, selected alternately for starts and together for the duties that demand both: take-off in heavy rain, continuous ignition selections, and relight.

See it in the manual's own figure: hot and cold spark plugs.

<img src="/figures/originals/hot-cold-fig4-41-easa-m15-13-3.jpg" alt="Hot and cold spark plugs" width="720" loading="lazy" decoding="async">

*Figure — Hot and cold spark plugs — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-41 (U.S. Government work, public domain).*


The **igniter plug** differs from the spark plug: its spark dances across the surface of a semiconductor or shunted tip, it sits retracted from the flame's full fury, and it erodes measurably in service — plug condition and gap are inspection items, and a plug's clicking at the exciter's rate is the ground test's music. **High-tension leads** are cooled, shielded and routed with care; their failure modes are chafing, moisture and heat. The system is only live when selected — but 'selected' includes automatic FADEC starts, which is the bridge to the safety lesson that follows.

See it in the manual's own figure: spark plug gap erosion.

<img src="/figures/originals/spark-plug-fig4-57-easa-m15-13-3.jpg" alt="Spark plug gap erosion" width="720" loading="lazy" decoding="async">

*Figure — Spark plug gap erosion — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-57 (U.S. Government work, public domain).*


**On the ramp:** an ignition system that is 'off' at the switch can still be armed by an automatic start sequence. The exciter's stored energy does not care what you intended — treat every igniter circuit as live until you have isolated it by the manual.

**Key terms:** *Ignition exciter* — The unit that stores electrical energy and discharges it as high-energy pulses to the igniter plugs. *Igniter plug* — The turbine ignition plug whose high-energy surface-discharge spark ignites the fuel spray. *High-energy ignition* — An ignition system delivering sparks of several joules, required to light a turbine's dilute high-velocity mixture. *Continuous ignition* — Ignition selected on continuously for conditions such as heavy rain, turbulence or icing, guarding against flame-out. *Dual ignition* — The provision of two independent ignition systems, A and B, for redundancy and relight capability.

---

## Lesson 13.4 — Maintenance Safety Requirements for Starting and Ignition

The syllabus names **maintenance safety requirements** as a topic in its own right, and they are written in accident reports. For ignition: **isolate before handling** — disconnect and earth the exciter output, observe the discharge wait time the manual states (capacitors hold their charge after switch-off), and never hold an igniter plug connected to a live lead while testing: the spark energy can stop a heart, and the plug fires in your hand exactly as it fires in the combustor. Testing is done with the plug installed or with approved test equipment, from a safe position, with the area warned.

For starting: the dangers are the intake, the exhaust and rotation itself. No one stands in the **intake danger zone** of a running or cranking engine — the suction of even an idling fan has killed; the exhaust zone burns and blasts; loose articles become FOD or projectiles. Ground runs follow the authorised procedure: qualified crew in communication, chocks, fire cover as required, a briefed abort. And the golden rule that joins both halves of this sub-module: **an engine that can crank can start** — with fuel and ignition isolated and placarded before hands go inside, by the manual's lockout steps, every time.

**On the ramp:** lock out, tag, and prove dead. The engineer who treats every engine as able to start is the engineer who retires with all their fingers.

**Key terms:** *Lockout* — The isolation and securing of engine systems (fuel, ignition, starter) before maintenance, proved safe. *Discharge wait time* — The period after switching off an ignition exciter during which its capacitor remains charged and dangerous. *Intake danger zone* — The area ahead of and beside a running engine's inlet within which suction can pull in a person. *Dry crank (motoring)* — Rotating the engine with the starter without fuel or ignition, to purge fuel or check rotation. *Ground run procedure* — The authorised procedure for running an engine on the ground, with qualified crew, communication and safety cover.

**Licence bridge:** sub-module **15.13 Starting and Ignition Systems** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 13 Glossary

| Term | Meaning |
|---|---|
| Air turbine starter | A starter in which a small air-driven turbine, geared to the accessory gearbox, rotates the engine for starting. |
| Starter clutch | The clutch that engages the starter drive for cranking and disengages as the engine accelerates. |
| Starter-generator | An electrical machine that cranks the engine for starting and then operates as a generator. |
| Duty cycle | The permitted pattern of cranking time and cooling intervals for a starter. |
| Self-sustaining speed | The rotational speed at which a turbine can continue accelerating without starter assistance. |
| Light-up | The ignition of fuel in the combustor during starting, shown by rising EGT. |
| Starter cut-out | The speed at which the starter disengages, its assistance no longer needed. |
| Idle | The lowest self-sustaining operating condition of the engine, at which the start sequence completes. |
| Wet start | A start attempt in which fuel is introduced but does not ignite. |
| Dry crank (motoring) | Rotating the engine with the starter without fuel or ignition, to purge fuel or check rotation. |
| Ignition exciter | The unit that stores electrical energy and discharges it as high-energy pulses to the igniter plugs. |
| Igniter plug | The turbine ignition plug whose high-energy surface-discharge spark ignites the fuel spray. |
| High-energy ignition | An ignition system delivering sparks of several joules, required to light a turbine's dilute high-velocity mixture. |
| Continuous ignition | Ignition selected on continuously for conditions such as heavy rain, turbulence or icing, guarding against flame-out. |
| Dual ignition | The provision of two independent ignition systems, A and B, for redundancy and relight capability. |
| Lockout | The isolation and securing of engine systems (fuel, ignition, starter) before maintenance, proved safe. |
| Discharge wait time | The period after switching off an ignition exciter during which its capacitor remains charged and dangerous. |
| Intake danger zone | The area ahead of and beside a running engine's inlet within which suction can pull in a person. |
| Ground run procedure | The authorised procedure for running an engine on the ground, with qualified crew, communication and safety cover. |
