# EASA One · Module 15 — Module 16: 15.16 Turboprop Engines

*This module teaches 15.16 Turboprop Engines of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 16.1 — Free-Turbine and Gear-Coupled Turboprops

The turboprop spends its turbine's work on a propeller, and the syllabus divides the family by how the propeller is driven. In the **gas-coupled (free-turbine)** engine, the propeller's turbine is mechanically independent: the gas generator (compressor and its turbine) produces hot gas, and a separate **free power turbine**, coupled only by that gas stream, drives the propeller through its reduction gearbox. The gas generator can be started and run without turning the propeller, propeller speed can vary independently, and the arrangement dominates modern turboprops. In the **gear-coupled (fixed-shaft)** engine, one turbine system drives both compressor and propeller through the gearbox from the same shafting: simpler mechanically, but the propeller turns whenever the engine turns, starting loads include the propeller, and ground handling of the engine is the propeller's handling too.

Each architecture writes its own operating character: the free turbine's propeller can be feathered and held by a brake while the gas generator idles; the fixed-shaft engine's propeller control and its negative-torque protection carry the loads the free turbine never sees. Know which architecture stands in front of you before you apply any procedure — the manuals of the two families read differently because the machines are different.

**On the ramp:** on a free-turbine engine, a stationary propeller proves nothing about the gas generator. Check what is actually turning before you conclude an engine is shut down.

**Key terms:** *Free turbine* — A power turbine mechanically independent of the gas generator, coupled to it only by the gas stream. *Gas generator* — The compressor, combustor and their turbine of a shaft engine, producing the hot gas that drives the power turbine. *Gear-coupled turbine* — A turboprop in which one turbine system drives both the compressor and the propeller from the same shafting. *Power turbine* — The turbine that extracts work to drive the propeller or output shaft. *Propeller brake* — A brake that holds a free-turbine engine's propeller stationary while the gas generator runs.

---

## Lesson 16.2 — Reduction Gears: Bringing Turbine Speed Down to Propeller Speed

A propeller of useful diameter cannot turn at turbine speed: its tips would go supersonic and its efficiency would vanish. The **reduction gearbox** therefore stands between the power turbine and the propeller, reducing speeds of the order of ten thousand rpm to the propeller's thousand or so — ratios around 10:1 and beyond — through **epicyclic (planetary) gearing** in most modern engines: a sun gear driven by the turbine, planet gears in a carrier that drives the propeller shaft, and a fixed ring gear, all in a compact, load-sharing package. The gearbox carries the propeller's thrust into the engine mounting through its bearings, and it carries the **torquemeter** that measures the engine's output (sub-module 15.14).

Gearbox health is oil-system health: it has its own chip detectors, its own filter findings, and a debris vocabulary the engineer reads as seriously as the main sumps' — planetary gears shed characteristic particles when their teeth or bearings distress. Access is limited by design; the gearbox is proved by its monitoring, its oil and its vibration, and opened only on condition or in the shop.

**On the ramp:** a turboprop gearbox finding is never 'just the gearbox'. Its debris, its oil and its torque readings are the engine's report — record them in the engine's history where they belong.

**Key terms:** *Reduction gearbox* — The gearing that reduces turbine speed to propeller speed, typically epicyclic. *Epicyclic gearbox* — A planetary gear arrangement in which planet gears orbit between a sun gear and a ring gear. *Propeller shaft* — The shaft carrying the propeller, driven through the reduction gearbox. *Torquemeter* — A device that measures shaft torque by sensing the twist of a shaft section or the reaction of a gearbox mounting. *Planet gear* — A gear in an epicyclic system that orbits the sun gear while meshing with it and the ring gear.

---

## Lesson 16.3 — Integrated Engine and Propeller Controls

The turboprop's pilot works one lever per engine, and behind it the **integrated control** does two jobs at once: the **fuel control** schedules the gas generator, and the **propeller control (governor)** schedules blade angle to hold the demanded propeller speed — in the air, the lever demands power and the propeller governor holds rpm by varying pitch (the constant-speed principle); on the ground, the lever passes into the **beta range**, where it controls blade angle directly for taxi thrust and reverse. The two controls are coordinated mechanically or electronically so that fuel and pitch always agree: pitch without fuel is drag, fuel without pitch is overspeed.

On FADEC turboprops the integration is electronic and total — one control unit governing gas generator, propeller and protection together. Either way, the rigging and functional checks of the coordination are the sub-module's maintenance core: lever travels, governor response, beta and reverse operation, and the feathering system (manual and automatic) proved end-to-end. Propeller overspeed and underspeed behaviour is tested against the manual's numbers, not against feel.

**On the ramp:** after any control work on a turboprop, the proof is a ground run through the lever's whole travel — flight range, beta, reverse, feather — each doing exactly what the manual says, in order.

**Key terms:** *Propeller governor* — The control that varies blade angle to hold a demanded propeller speed. *Beta range* — The ground operating range in which the power lever controls blade angle directly, including reverse. *Constant-speed propeller* — A propeller whose governor holds selected rpm by varying blade angle. *Feathering* — Turning the blades to the angle of minimum drag and rotation, used after shutdown of an engine in flight. *Integrated control* — The coordination of fuel control and propeller control so power and pitch always agree.

<img 

<img src="/figures/originals/feathering-installation-fig7-57-easa-m15-16-3.jpg" alt="Typical feathering installation" width="720" loading="lazy" decoding="async">

*Figure — Typical feathering installation — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-57 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-25-easa-m15-16-3.jpg" alt="Constant-speed feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-25 (U.S. Government work, public domain).*
src="/figures/originals/constant-speed-fig7-24-easa-m15-16-3.jpg" alt="Constant speed non-feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant speed non-feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-24 (U.S. Government work, public domain).*


---

## Lesson 16.4 — Overspeed Safety Devices

A propeller released from its load — a failed shaft, a governor failure at fine pitch — will overspeed in seconds toward destruction, so the turboprop carries **overspeed safety devices** in layers, and the syllabus names the family. The **overspeed governor** is an independent governor that, above its set speed, drives the blades toward coarse pitch (or dumps the oil that holds them fine) regardless of the main governor's demand. **Negative torque sensing (NTS)** detects the propeller driving the engine — the failed-engine case, where windmilling drag is enormous — and drives the blades toward feather to cut the drag. **Auto-feather** systems, armed for take-off, feather a failed engine's propeller automatically when torque collapses, while the crew's hands are fullest.

Each device has a ground test, and the tests are flown on the ground exactly as the manual writes them — NTS and auto-feather checks are scheduled items whose passing is recorded, because a protection that has never been proved is a hope, not a system. The devices also explain the turboprop's accident history: the accidents happened when a layer was absent, unarmed, or untested.

**On the ramp:** never sign an overspeed-protection test you did not watch pass. The test is the only time the device speaks; believe it only when you have heard it.

**Key terms:** *Overspeed governor* — An independent governor that drives the blades toward coarse pitch if propeller speed exceeds its setting. *Negative torque sensing (NTS)* — A system that detects the propeller driving the engine and moves the blades toward feather to reduce drag. *Auto-feather* — A system that automatically feathers the propeller of an engine whose torque collapses, typically armed for take-off. *Feathering* — Turning the blades to the angle of minimum drag and rotation, used after shutdown of an engine in flight. *Windmilling* — Rotation of an engine or propeller driven by the airflow rather than by power.

**Licence bridge:** sub-module **15.16 Turboprop Engines** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

<img src="/figures/originals/constant-speed-fig7-24-easa-m15-16-4.jpg" alt="Constant speed non-feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant speed non-feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-24 (U.S. Government work, public domain).*

<img src="/figures/originals/constant-speed-fig7-25-easa-m15-16-4.jpg" alt="Constant-speed feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-25 (U.S. Government work, public domain).*

<img src="/figures/originals/feathering-installation-fig7-57-easa-m15-16-4.jpg" alt="Typical feathering installation" width="720" loading="lazy" decoding="async">

*Figure — Typical feathering installation — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-57 (U.S. Government work, public domain).*


---

## Module 16 Glossary

| Term | Meaning |
|---|---|
| Free turbine | A power turbine mechanically independent of the gas generator, coupled to it only by the gas stream. |
| Gas generator | The compressor, combustor and their turbine of a shaft engine, producing the hot gas that drives the power turbine. |
| Gear-coupled turbine | A turboprop in which one turbine system drives both the compressor and the propeller from the same shafting. |
| Power turbine | The turbine that extracts work to drive the propeller or output shaft. |
| Propeller brake | A brake that holds a free-turbine engine's propeller stationary while the gas generator runs. |
| Reduction gearbox | The gearing that reduces turbine speed to propeller speed, typically epicyclic. |
| Epicyclic gearbox | A planetary gear arrangement in which planet gears orbit between a sun gear and a ring gear. |
| Propeller shaft | The shaft carrying the propeller, driven through the reduction gearbox. |
| Torquemeter | A device that measures shaft torque by sensing the twist of a shaft section or the reaction of a gearbox mounting. |
| Planet gear | A gear in an epicyclic system that orbits the sun gear while meshing with it and the ring gear. |
| Propeller governor | The control that varies blade angle to hold a demanded propeller speed. |
| Beta range | The ground operating range in which the power lever controls blade angle directly, including reverse. |
| Constant-speed propeller | A propeller whose governor holds selected rpm by varying blade angle. |
| Feathering | Turning the blades to the angle of minimum drag and rotation, used after shutdown of an engine in flight. |
| Integrated control | The coordination of fuel control and propeller control so power and pitch always agree. |
| Overspeed governor | An independent governor that drives the blades toward coarse pitch if propeller speed exceeds its setting. |
| Negative torque sensing (NTS) | A system that detects the propeller driving the engine and moves the blades toward feather to reduce drag. |
| Auto-feather | A system that automatically feathers the propeller of an engine whose torque collapses, typically armed for take-off. |
| Windmilling | Rotation of an engine or propeller driven by the airflow rather than by power. |
