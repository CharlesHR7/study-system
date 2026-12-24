# EASA One · Module 14 — Module 8: 14.4 Starting and Ignition Systems (Level 2)

*This module teaches 14.4 Starting and Ignition Systems (Level 2) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 8.1 — Starting Systems: Electric, Air Turbine, Hydraulic, APU-Assisted

Every engine must be turned before it can run, and the **starting systems** of the syllabus divide by the energy that turns them. The **electric starter** — a motor, often combined with the generator in a starter-generator on smaller turbines and turboprops — draws heavy current from batteries or a ground source and drives the engine through its accessory gearbox. The **air turbine starter** of the large turbofan is a small, light, powerful turbine driven by bleed air — from the APU, a ground cart or a running engine — through a start valve the control system opens and closes on schedule; its own failure modes (a valve that will not open, a starter that will not cut out) are pneumatic-electrical teamwork. **Hydraulic starters**, using a hydraulic motor fed from aircraft or ground pressure, serve types whose architecture favours them.

<img src="/figures/originals/starter-generator-fig5-17-easa-m14-8-1.jpg" alt="Starter generator internal circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator internal circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-17 (U.S. Government work, public domain).*


<img src="/figures/originals/typical-starter-fig5-16-easa-m14-8-1.jpg" alt="Typical starter generator" width="720" loading="lazy" decoding="async">

*Figure — Typical starter generator — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-16 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-22-easa-m14-8-1.jpg" alt="Air turbine starter" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-22 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-21-easa-m14-8-1.jpg" alt="Cutaway view of an air turbine starter" width="720" loading="lazy" decoding="async">

*Figure — Cutaway view of an air turbine starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-21 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-20-easa-m14-8-1.jpg" alt="Air turbine starters are supplied by ground cart, APU, or another operating onboard engine" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starters are supplied by ground cart, APU, or another operating onboard engine — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-20 (U.S. Government work, public domain).*


Whatever turns it, the starter's contract is the same: engage positively, accelerate the spool against compressor load, withdraw — by clutch, sprag or control logic — at the self-sustaining point, and never, ever remain engaged at running speed. Starter duty limits (crank cycles, cooling intervals) protect it from the temptation of repeated attempts, and they are limits in the manual with thermal reasons behind them.

**On the ramp:** a starter that stays engaged destroys itself and can take the gearbox with it. The cut-out is not a detail of the start — it is half the start.

**Key terms:** *Air turbine starter* — A starter in which a small turbine, driven by bleed air through a start valve, cranks the engine's spool. *Starter-generator* — A combined unit that cranks the engine as a motor and generates electrical power once the engine runs. *Start valve* — The valve admitting bleed air to an air turbine starter under control-system command. *Sprag clutch* — A one-way clutch that transmits starter drive and freewheels when the engine overruns the starter. *Starter duty limit* — The prescribed maximum cranking time and cooling interval protecting a starter from overheating.


---

## Lesson 8.2 — Starting Circuits, Controls and the Start Sequence

The **starting system circuits and controls** are the B2's home wiring: a start selector or switch, relays and contactors handling starter current, the start valve solenoid, ignition exciters armed by the sequence, and the interlocks — fire handle normal, lever at shut-off or idle as the type requires, doors and ground safety conditions satisfied — without which the sequence will not begin. On the FADEC engine the **start sequence** is a supervised programme: the EEC engages the starter, watches rotation, introduces ignition and then fuel at the scheduled N2, monitors EGT and acceleration against its model of a healthy start, and manages starter cut-out and ignition withdrawal at light-off and stabilisation.

<img src="/figures/originals/direct-cranking-fig5-4-easa-m14-8-2.jpg" alt="Typical starting circuit using a direct cranking electric starter" width="720" loading="lazy" decoding="async">

*Figure — Typical starting circuit using a direct cranking electric starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-4 (U.S. Government work, public domain).*


<img src="/figures/originals/electric-inertia-fig5-2-easa-m14-8-2.jpg" alt="Electric inertia starting circuit" width="720" loading="lazy" decoding="async">

*Figure — Electric inertia starting circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-2 (U.S. Government work, public domain).*


<img src="/figures/originals/gas-turbine-fig5-14-easa-m14-8-2.jpg" alt="Typical gas turbine engine starting sequence" width="720" loading="lazy" decoding="async">

*Figure — Typical gas turbine engine starting sequence — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-14 (U.S. Government work, public domain).*


The abnormal starts of Module 14.1 return here as circuit-and-logic diagnoses: the **hung start** (rotation without acceleration — weak starter, low air pressure, or an engine that cannot), the **hot start** (EGT racing — too much fuel for the airflow turning), the **wet start** (fuel without light-off — ignition's absence written in unburned fuel at the tailpipe), and no rotation at all (the electrical chain broken somewhere between switch and starter). Each signature points at a different segment of the same circuit diagram, which is why this sub-module teaches circuits and sequence together.

**On the ramp:** read a failed start like a story with four characters — rotation, ignition, fuel, temperature. The one that never appeared, or arrived early, names the faulty system.

**Key terms:** *Start sequence* — The ordered, supervised progression of starter engagement, ignition, fuel introduction, light-off and starter cut-out. *Wet start* — A start attempt in which fuel is introduced without ignition, leaving unburned fuel in the engine. *Start interlock* — A condition that must be satisfied — lever position, fire handle, supply availability — before a start sequence can begin. *Light-off* — The ignition of the fuel–air mixture in the combustor during starting, recognised by a rising EGT. *Contactor (starter)* — The heavy-duty relay switching starter motor current in an electric starting circuit.


---

## Lesson 8.3 — Ignition Systems: High Energy, Capacitor Discharge and Igniter Plugs

Turbine ignition must light a high-velocity, high-pressure spray of fuel — and relight it in cold, thin air at altitude — so it is built for violence: **high-energy ignition**, delivering sparks of several joules, far beyond anything a car engine knows. The classic unit is the **capacitor discharge** system: an **ignition exciter** charges a capacitor from the aircraft supply and discharges it across the igniter plug's gap in a single intense spark, repeating the cycle several times a second. Two exciters and two plugs per engine are the normal redundancy, selectable singly or together — typically one system for routine starts, both for in-flight relight and adverse weather, under the control system's scheduling.

The **igniter plug** itself differs from the spark plug of the piston engine: its spark does not jump a small air gap between close electrodes, but tracks across a semiconductor surface at the plug's end, erupting into the combustor from a shrouded tip designed to sit in the spray without being quenched by it. Plugs erode in service — their firing end is consumed spark by spark — and exciters carry a stored-energy warning the syllabus underlines: the capacitor that makes the spark can hold its charge after the unit is switched off, and it does not care whether the engine is running when it discharges.

See it in the manual's own figure: spark plug gap erosion.

<img src="/figures/originals/spark-plug-fig4-57-easa-m14-8-3.jpg" alt="Spark plug gap erosion" width="720" loading="lazy" decoding="async">

*Figure — Spark plug gap erosion — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-57 (U.S. Government work, public domain).*


**On the ramp:** an exciter on the bench is a charged capacitor in a box. Discharge it by the book before handling — the spark you cannot hear coming is the one that teaches the lesson permanently.

**Key terms:** *High-energy ignition* — Ignition delivering sparks of several joules, able to ignite the fuel spray of a turbine engine in adverse conditions. *Capacitor discharge ignition* — Ignition in which a capacitor is charged and then discharged across the igniter plug to produce each spark. *Ignition exciter* — The unit that converts aircraft power into the high-energy pulses delivered to the igniter plugs. *Igniter plug* — The turbine engine's spark device, whose discharge tracks across a semiconductor surface at its firing end. *Ignition duty* — The permitted operating time and selection (single/dual, continuous) of an ignition system.

---

## Lesson 8.4 — Low and High Tension, Continuous Ignition and Maintenance Safety

Ignition systems divide by where the high voltage is made. In **low-tension systems**, low-voltage pulses travel to coils at or in each plug, where the voltage is stepped up at the point of use — the architecture of many piston-engine and older systems, kind to its cables. In **high-tension systems** — the turbine standard — the exciter generates the high-voltage pulse centrally and heavy, screened **high-tension leads** carry it to the plugs, with all the insulation, chafing and moisture discipline that kilovolts demand. The piston engine's magneto of 14.1(c) is the self-powered ancestor of both, and its high-tension distribution — harness, distributor, timed spark — is the same diagram drawn with engine-driven generation.

<img src="/figures/originals/high-tension-fig4-37-easa-m14-8-4.jpg" alt="High-tension retard breaker magneto and starting vibrator circuit" width="720" loading="lazy" decoding="async">

*Figure — High-tension retard breaker magneto and starting vibrator circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-37 (U.S. Government work, public domain).*


<img src="/figures/originals/magneto-circuit-fig4-6-easa-m14-8-4.jpg" alt="Components of a high-tension magneto circuit" width="720" loading="lazy" decoding="async">

*Figure — Components of a high-tension magneto circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-6 (U.S. Government work, public domain).*


<img src="/figures/originals/low-tension-fig4-38-easa-m14-8-4.jpg" alt="Low-tension retard breaker magneto and starting vibrator circuit" width="720" loading="lazy" decoding="async">

*Figure — Low-tension retard breaker magneto and starting vibrator circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-38 (U.S. Government work, public domain).*


**Continuous ignition** is the system's defensive mode: selected for take-off in standing water, heavy rain, icing, turbulence or volcanic ash, it fires the plugs continuously so that a flameout is relit in the same instant it occurs — insurance bought with plug life. The sub-module closes, as the syllabus does, with **maintenance safety requirements**, and they deserve the last word of the module: ignition units are lethal stored-energy devices; leads are disconnected and capacitors discharged per the manual before work; a system being tested on the ground announces itself — the clicking of a healthy exciter is audible across a hangar, and the rule is that where ignition is live, nobody's hands are in the engine.

**On the ramp:** treat every ignition test as a live-firing exercise: warn, clear, and keep hands out. The system's whole purpose is to make sparks in fuel vapour — respect it accordingly.

**Key terms:** *Low-tension ignition* — Ignition in which low-voltage pulses are distributed and stepped up to spark voltage at each plug. *High-tension ignition* — Ignition in which the high-voltage pulse is generated centrally and carried to the plugs by screened high-tension leads. *Continuous ignition* — Uninterrupted ignition operation selected in conditions risking flameout, so relight is immediate. *Flameout* — The extinction of combustion in a running engine, from fuel interruption, airflow disturbance or adverse weather. *Stored energy (ignition)* — The charge retained by an ignition exciter's capacitor after switch-off, a shock hazard requiring discharge before handling.

**Licence bridge:** sub-module **14.4 Starting and ignition systems** is examined at **Level 2** for **Category B2** (general knowledge, applicable — the level of this module of the course). The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence. This bridge closes Module 14: its four sub-modules — 14.1 Engines, 14.2 Indication, 14.3 Propeller systems, 14.4 Starting and ignition — are the whole of the propulsion knowledge the avionics licence examines.


---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Air turbine starter | A starter in which a small turbine, driven by bleed air through a start valve, cranks the engine's spool. |
| Starter-generator | A combined unit that cranks the engine as a motor and generates electrical power once the engine runs. |
| Start valve | The valve admitting bleed air to an air turbine starter under control-system command. |
| Sprag clutch | A one-way clutch that transmits starter drive and freewheels when the engine overruns the starter. |
| Starter duty limit | The prescribed maximum cranking time and cooling interval protecting a starter from overheating. |
| Start sequence | The ordered, supervised progression of starter engagement, ignition, fuel introduction, light-off and starter cut-out. |
| Wet start | A start attempt in which fuel is introduced without ignition, leaving unburned fuel in the engine. |
| Start interlock | A condition that must be satisfied — lever position, fire handle, supply availability — before a start sequence can begin. |
| Light-off | The ignition of the fuel–air mixture in the combustor during starting, recognised by a rising EGT. |
| Contactor (starter) | The heavy-duty relay switching starter motor current in an electric starting circuit. |
| High-energy ignition | Ignition delivering sparks of several joules, able to ignite the fuel spray of a turbine engine in adverse conditions. |
| Capacitor discharge ignition | Ignition in which a capacitor is charged and then discharged across the igniter plug to produce each spark. |
| Ignition exciter | The unit that converts aircraft power into the high-energy pulses delivered to the igniter plugs. |
| Igniter plug | The turbine engine's spark device, whose discharge tracks across a semiconductor surface at its firing end. |
| Ignition duty | The permitted operating time and selection (single/dual, continuous) of an ignition system. |
| Low-tension ignition | Ignition in which low-voltage pulses are distributed and stepped up to spark voltage at each plug. |
| High-tension ignition | Ignition in which the high-voltage pulse is generated centrally and carried to the plugs by screened high-tension leads. |
| Continuous ignition | Uninterrupted ignition operation selected in conditions risking flameout, so relight is immediate. |
| Flameout | The extinction of combustion in a running engine, from fuel interruption, airflow disturbance or adverse weather. |
| Stored energy (ignition) | The charge retained by an ignition exciter's capacitor after switch-off, a shock hazard requiring discharge before handling. |
