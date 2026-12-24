# EASA One · Module 17 — Module 3: 17.3 Propeller Pitch Control

*This module teaches 17.3 Propeller Pitch Control of the current Part-66 Module 17 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989, title row as amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 3.1 — Speed Control and Pitch-Change Methods: Mechanical and Hydraulic

Pitch control exists to break the fixed-pitch compromise: fine angle for take-off, coarse for cruise, and the engine held at the speed where it makes its power. The **pitch-change methods** the syllabus names begin with the mechanical: blade angle moved directly by linkage, by counterweights, or by the pilot's control working against springs and the blades' own centrifugal twisting moment. The classic **counterweight propeller** makes the physics do the work — masses on the blade roots fly outward with speed and twist the blades toward coarse pitch, while oil pressure driven into the hub works the other way, toward fine.

<img src="/figures/originals/pitch-change-fig7-49-easa-m17-3-1.jpg" alt="Pitch change mechanism" width="720" loading="lazy" decoding="async">

*Figure — Pitch change mechanism — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-49 (U.S. Government work, public domain).*


Hydraulic actuation is the mature form: engine oil, boosted by the governor's pump, is admitted to a **piston in the hub** whose travel, through cams or linkages, twists every blade together. In a **single-acting** system oil drives one way and springs, counterweights or the twisting moment drive back; in a **double-acting** system oil drives both ways. Either way the design question is the same, and it is a safety question: **when the oil fails, which way do the blades go?** The answer — toward fine on most single-engine installations, toward feather on many twins — is a design decision the mechanic must know for the propeller in front of him, not a detail.

**On the ramp:** before you work on any pitch-change mechanism, learn its failure direction from the manual: the propeller's behaviour with no oil pressure is part of its type design, and it decides what a loss of oil means in flight.

**Key terms:** *Pitch-change mechanism* — The mechanism in the hub that twists all blades together through their angle range, driven mechanically, hydraulically or electrically. *Counterweight propeller* — A propeller in which masses on the blade roots use centrifugal force to drive the blades toward coarse pitch, opposed by oil pressure toward fine. *Single-acting propeller* — A propeller in which oil pressure moves the blades in one direction and springs, counterweights or twisting moment move them in the other. *Double-acting propeller* — A propeller in which oil pressure moves the blades in both directions.


---

## Lesson 3.2 — The Governor and the Constant-Speed Unit; Electrical and Electronic Control

The brain of the constant-speed propeller is the **governor** — the constant-speed unit. It is a small engine-driven pump and valve with a speed sensor built in: **flyweights**, spun by the engine, fly outward against a **speeder spring** whose compression the pilot's propeller control sets. On speed, flyweights and spring balance and the valve holds the oil where it is. Overspeed, and the flyweights lift the valve to send oil the way that coarsens the pitch and loads the engine back down; underspeed, and the valve moves the other way. The pilot selects rpm; the governor spends the whole flight making tiny corrections to keep it — the **constant-speed principle** in one sentence.

<img src="/figures/originals/flyweights-engage-fig4-35-easa-m17-3-2.jpg" alt="Flyweights engage stop pins" width="720" loading="lazy" decoding="async">

*Figure — Flyweights engage stop pins — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-35 (U.S. Government work, public domain).*


<img src="/figures/originals/governador-fig7-16-easa-m17-3-2.jpg" alt="The propeller governor in its three states: overspeed, underspeed and on speed — flyweights, speeder spring and pilot valve in balance or out of it" width="720" loading="lazy" decoding="async">

*Figure — The propeller governor in its three states: overspeed, underspeed and on speed — flyweights, speeder spring and pilot valve in balance or out of it — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-16 (U.S. Government work, public domain).*

<img src="/figures/originals/governador-underspeed-fig7-17-easa-m17-3-2.jpg" alt="Inside the governor head: pilot control, speeder spring, flyweights and pilot valve" width="720" loading="lazy" decoding="async">

*Figure — Inside the governor head: pilot control, speeder spring, flyweights and pilot valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-17 (U.S. Government work, public domain).*

<img src="/figures/originals/governador-overspeed-fig7-18-easa-m17-3-2.jpg" alt="The governor head in three conditions: on speed balanced, underspeed at low RPM, overspeed at high RPM" width="720" loading="lazy" decoding="async">

*Figure — The governor head in three conditions: on speed balanced, underspeed at low RPM, overspeed at high RPM — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-18 (U.S. Government work, public domain).*

<img src="/figures/originals/governador-onspeed-fig7-19-easa-m17-3-2.jpg" alt="The governor head assembly: pilot control, speeder spring, flyweights and pilot valve" width="720" loading="lazy" decoding="async">

*Figure — The governor head assembly: pilot control, speeder spring, flyweights and pilot valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-19 (U.S. Government work, public domain).*


The syllabus pairs the governor with its modern relatives: **electrical and electronic pitch control**, in which an electric motor or actuator in the hub changes the angle and an electronic control unit schedules speed and angle — the arrangement of most modern composite propellers on light aircraft, and of the electronic propeller control integrated with FADEC on turboprops. The sensing changes, the actuator changes; the governing idea — hold the selected speed by trading blade angle against load — does not.

<img src="/figures/originals/propeller-control-fig7-48-easa-m17-3-2.jpg" alt="Propeller control system schematic" width="720" loading="lazy" decoding="async">

*Figure — Propeller control system schematic — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-48 (U.S. Government work, public domain).*


**On the ramp:** a hunting or surging propeller is usually a governing fault, not an engine fault: check the governor, its drive, its oil supply and its control rigging before condemning the engine.

**Key terms:** *Propeller governor* — The engine-driven constant-speed unit whose flyweights sense rotational speed and whose valve meters oil to the pitch-change mechanism to hold the speed the pilot selected. *Flyweights* — The rotating masses in a governor that fly outward with speed, moving the pilot valve against the speeder spring. *Speeder spring* — The spring in a governor, compressed by the pilot's propeller control, whose force the flyweights must match for the propeller to be on speed. *Electronic propeller control* — Pitch and speed control in which an electronic unit schedules blade angle and an electrical actuator moves the blades, as in FADEC-controlled turboprops.


---

## Lesson 3.3 — Feathering and Reverse Pitch

At the ends of the angle range live the two emergency-and-ground settings. **Feathering** drives the blades to about ninety degrees — chord line aligned with the flight direction — so a dead engine's propeller stops windmilling and stops dragging. On a twin, a feathered propeller is the difference between an aeroplane that flies on one engine and one that may not; feathering is selected deliberately, is often assisted by springs, accumulators or the twisting moment's opposite, and on many turboprops can be commanded automatically by an **auto-feather** system when torque collapses after take-off.

<img src="/figures/originals/feathering-installation-fig7-57-easa-m17-3-3.jpg" alt="Typical feathering installation" width="720" loading="lazy" decoding="async">

*Figure — Typical feathering installation — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-57 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-25-easa-m17-3-3.jpg" alt="Constant-speed feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-25 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-24-easa-m17-3-3.jpg" alt="Constant speed non-feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant speed non-feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-24 (U.S. Government work, public domain).*


**Reverse pitch** drives the blades through fine pitch to a negative angle, so the propeller pulls the aircraft backwards — used as a brake after touchdown and for manoeuvring on the ground and water. Between flight fine pitch and reverse lies the **beta range**, in which the pilot controls blade angle directly rather than through the governor — the turboprop's ground-handling regime. Stops, locks and interlocks guard both ends of the travel: the **flight fine pitch stop** keeps the blades from going dangerously fine in flight, and reverse is locked out until the aircraft is firmly on the ground.

**On the ramp:** never select reverse in flight and never let a ground run creep toward the beta range unbriefed — the stops and interlocks are there because the aerodynamic consequences at the ends of the range are unforgiving.

**Key terms:** *Feathering* — Driving the blades to an angle of about ninety degrees, aligned with the airflow, to stop a failed engine's propeller windmilling and minimise drag. *Reverse pitch* — A negative blade angle, beyond fine pitch, at which the propeller produces forward thrust used for braking after landing and for ground manoeuvring. *Beta range* — The range of blade angles, from flight fine pitch down through ground fine to reverse, in which blade angle is controlled directly rather than by the governor. *Auto-feather* — A system that feathers a turboprop propeller automatically when engine torque falls sharply, as after a failure during take-off. *Flight fine pitch stop* — A stop or lock that prevents the blade angle reducing below a safe minimum in flight.


---

## Lesson 3.4 — Overspeed Protection

A propeller that loses its load — a shaft failure, a governor failure, a sudden unloading — can run away in seconds, and centrifugal force grows with the **square** of speed: a modest overspeed is a structural event, not a number on a gauge. **Overspeed protection** is therefore layered. The first layer is the governor itself and its correct rigging. Behind it, many installations add an independent **overspeed governor**, set a few percent above the normal governing range, which overrides the main governor and drives the pitch coarse if speed climbs past its setting. Turboprops add further layers — pitch locks that freeze the blades if oil pressure is lost, and fuel-scheduling protection that cuts the engine's power if the propeller still runs away.


<img src="/figures/originals/governador-overspeed-fig7-18-easa-m17-3-4.jpg" alt="The governor head in three conditions: on speed balanced, underspeed at low RPM, overspeed at high RPM" width="720" loading="lazy" decoding="async">

*Figure — The governor head in three conditions: on speed balanced, underspeed at low RPM, overspeed at high RPM — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-18 (U.S. Government work, public domain).*


For the mechanic, overspeed protection is inspection knowledge: the protections are tested and rigged to the manual, their settings are not field-adjustable by opinion, and **an actual overspeed is a maintenance event** — the propeller and engine are inspected to the manufacturer's overspeed limits before further flight, however well the aircraft seems to run. The tachometer's red line is the visible edge of a structural calculation.

**On the ramp:** record any overspeed, with the peak rpm and its duration if known, and ground the aircraft for the manual's inspection — 'it seems fine' is not an inspection.

**Key terms:** *Overspeed* — Propeller rotational speed above the maximum permitted, in which centrifugal loads grow with the square of the speed. *Overspeed governor* — An independent governor set above the normal governing range which overrides the main governor and drives the pitch coarse to limit speed. *Pitch lock* — A device that locks the blades at their existing angle if oil pressure is lost, preventing an unwanted run toward fine pitch. *Red line* — The maximum permitted rotational speed marked on the tachometer, beyond which operation is prohibited.

**Licence bridge:** this module teaches sub-module **17.3 Propeller Pitch Control** of Appendix I to Part-66, at **Level 1 for Category A (A1/A2)**, **Level 2 for Category B1 (B1.1/B1.2)** and **Level 2 for Category B3**. The Module 17 examinations, under Appendix II to Part-66, are **Category A — 20 multiple-choice questions in 25 minutes, Category B1 — 32 multiple-choice questions in 40 minutes and Category B3 — 32 multiple-choice questions in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 17 exists only in the Category A, Category B1 and Category B3 tracks (aeroplane subcategories A1/A2 and B1.1/B1.2). There is no Module 17 question bank on this site yet — the course questions above are the course's own; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Pitch-change mechanism | The mechanism in the hub that twists all blades together through their angle range, driven mechanically, hydraulically or electrically. |
| Counterweight propeller | A propeller in which masses on the blade roots use centrifugal force to drive the blades toward coarse pitch, opposed by oil pressure toward fine. |
| Single-acting propeller | A propeller in which oil pressure moves the blades in one direction and springs, counterweights or twisting moment move them in the other. |
| Double-acting propeller | A propeller in which oil pressure moves the blades in both directions. |
| Propeller governor | The engine-driven constant-speed unit whose flyweights sense rotational speed and whose valve meters oil to the pitch-change mechanism to hold the speed the pilot selected. |
| Flyweights | The rotating masses in a governor that fly outward with speed, moving the pilot valve against the speeder spring. |
| Speeder spring | The spring in a governor, compressed by the pilot's propeller control, whose force the flyweights must match for the propeller to be on speed. |
| Electronic propeller control | Pitch and speed control in which an electronic unit schedules blade angle and an electrical actuator moves the blades, as in FADEC-controlled turboprops. |
| Feathering | Driving the blades to an angle of about ninety degrees, aligned with the airflow, to stop a failed engine's propeller windmilling and minimise drag. |
| Reverse pitch | A negative blade angle, beyond fine pitch, at which the propeller produces forward thrust used for braking after landing and for ground manoeuvring. |
| Beta range | The range of blade angles, from flight fine pitch down through ground fine to reverse, in which blade angle is controlled directly rather than by the governor. |
| Auto-feather | A system that feathers a turboprop propeller automatically when engine torque falls sharply, as after a failure during take-off. |
| Flight fine pitch stop | A stop or lock that prevents the blade angle reducing below a safe minimum in flight. |
| Overspeed | Propeller rotational speed above the maximum permitted, in which centrifugal loads grow with the square of the speed. |
| Overspeed governor | An independent governor set above the normal governing range which overrides the main governor and drives the pitch coarse to limit speed. |
| Pitch lock | A device that locks the blades at their existing angle if oil pressure is lost, preventing an unwanted run toward fine pitch. |
| Red line | The maximum permitted rotational speed marked on the tachometer, beyond which operation is prohibited. |
