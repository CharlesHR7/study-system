# EASA One · Module 13 — Module 13: 13.12 Fire Protection (ATA 26)

*Sub-module 13.12 covers fire protection for the avionics licence: detection and extinguishing at Level 3 — the loops, detectors and control circuits that are the B2's own work — and the portable extinguisher at Level 1. Fire is the emergency with the shortest clock in aviation; this sub-module is about the seconds bought by systems.*

---

## Lesson 13.1 — Fire and Smoke Detection: Loops, Detectors and Zones

Detection is zoned by the fires it hunts. **Engine and APU fire detection** uses continuous sensing elements — **resistance/pneumatic loops** and their modern electronic equivalents — run around the fire zone in dual loops whose logic (both loops must agree, or one loop with the other failed) balances the two sins: a missed fire and a false warning that shuts down a healthy engine. **Smoke detection** guards the volumes fire reaches as smoke first: cargo compartments (photoelectric/optical detectors sampling the air), lavatories (their own detectors, with the waste-bin extinguisher of the next lesson), and avionics bays on equipped types. **Overheat detection** — bleed ducts, wheel wells — warns of the fire that has not yet lit.

<img src="/figures/originals/engine-fire-fig9-20-easa-m13-13-1.jpg" alt="Engine fire detection system" width="720" loading="lazy" decoding="async">

*Figure — Engine fire detection system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-20 (U.S. Government work, public domain).*


<img src="/figures/originals/optical-fire-fig9-3-easa-m13-13-1.jpg" alt="Optical fire detection system circuit" width="720" loading="lazy" decoding="async">

*Figure — Optical fire detection system circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-3 (U.S. Government work, public domain).*


<img src="/figures/originals/fire-detection-fig9-21-easa-m13-13-1.jpg" alt="Engine fire detection system functional description" width="720" loading="lazy" decoding="async">

*Figure — Engine fire detection system functional description — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-21 (U.S. Government work, public domain).*


<img src="/figures/originals/continuous-loop-fig17-5-easa-m13-13-1.jpg" alt="Continuous loop fire detection system test circuit" width="720" loading="lazy" decoding="async">

*Figure — Continuous loop fire detection system test circuit — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-5 (U.S. Government work, public domain).*


<img src="/figures/originals/continuous-loop-fig9-6-easa-m13-13-1.jpg" alt="Continuous-loop fire detection system test circuit" width="720" loading="lazy" decoding="async">

*Figure — Continuous-loop fire detection system test circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-6 (U.S. Government work, public domain).*


The control philosophy is the B2's examination ground: detector loops are supervised (a broken loop announces itself as a fault, never silently), warnings are red and latched with the fire handle or switch that arms the extinguishing, and every detector is **testable from the flight deck** — the fire test exercises loops, warnings, bells and lights together. A detection system that cannot be tested cannot be trusted, and a false-warning history is investigated, not endured: the crew that has silenced three false cargo smoke warnings will hesitate at the fourth, real one.

**On the ramp:** false fire warnings are defects with a body count in waiting. The loop that cries wolf is repaired, not placarded into the crew's disbelief.

**Key terms:** *Fire detection loop* — A continuous sensing element around a fire zone detecting overheat/fire along its whole length. *Dual-loop logic* — The voting of two detection loops to distinguish a real fire from a single-loop fault. *Smoke detector (optical)* — A detector sensing smoke particles by light scatter/absorption in a sampling chamber. *Fire zone* — A region of the aircraft designated for fire detection and extinguishing provision (engine, APU, cargo). *Supervised circuit* — A circuit whose own failure (open/short) is detected and annunciated as a fault.


---

## Lesson 13.2 — Fire Extinguishing: Bottles, Handles and Squibs

Extinguishing answers detection. Fixed systems store agent (historically halon, with replacements entering service) in **high-rate discharge bottles** in the engine nacelles, APU bay and cargo holds, fired electrically by **squib** cartridges when the crew pulls the **fire handle/switch** — an action that does more than fire the bottle: it shuts the engine down in its fire configuration (fuel, hydraulics, bleed, electrics isolated), arms the extinguishing, and silences nothing that should keep shouting. Cargo systems meter their agent — a fast knock-down discharge followed by a **metered** long-duration flow that holds the concentration for the diversion ahead. **Lavatory waste-bin extinguishers** fire themselves by heat (a fusible element), asking nothing of anyone.

<img src="/figures/originals/discharge-indicators-fig17-15-easa-m13-13-2.jpg" alt="Discharge indicators" width="720" loading="lazy" decoding="async">

*Figure — Discharge indicators — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-15 (U.S. Government work, public domain).*


<img src="/figures/originals/discharge-indicators-fig9-11-easa-m13-13-2.jpg" alt="Discharge indicators" width="720" loading="lazy" decoding="async">

*Figure — Discharge indicators — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-11 (U.S. Government work, public domain).*


Maintenance is weight, pressure and continuity: bottles are weighed and pressure-checked against temperature (their contents are the system's muscle, verified on the scale, not the gauge's optimism), squib circuits are tested at safe current (the squib test discipline — test sets that cannot fire the cartridge — is absolute), and discharge indicators (the red/yellow discs) tell the ramp at a glance whether a bottle has fired or been blown overboard by thermal relief. The fire handle's micro-switches and the bottle's plumbing are inspected as one system: detection, decision and discharge are a single weapon.

**On the ramp:** squib circuits are tested with current-limited test equipment only. The cartridge does not know the difference between a test and a fire — the test set must.

**Key terms:** *High-rate discharge (HRD) bottle* — A fire extinguisher bottle discharging its agent in seconds for engine/APU fire knock-down. *Squib* — The electrically fired explosive cartridge that ruptures the bottle's seal to discharge the agent. *Fire handle/switch* — The crew control that isolates the engine's services and arms/fires the extinguishing system. *Metered discharge* — The slow, sustained agent flow maintaining extinguishing concentration in a cargo hold during diversion. *Discharge indicator* — The external disc showing whether a bottle has been discharged (or thermally relieved).


---

## Lesson 13.3 — System Tests and the Fire Test Discipline

The syllabus names **system tests** as part of the sub-module, and they deserve their own lesson. The flight-deck **fire test** exercises the whole chain short of discharge: detection loops simulated, warnings and bells sounded, fire lights lit, detector fault logic proven — a test the crew runs and the mechanic verifies after any work in the system. Detector loop resistance/integrity tests, bottle pressure/weight records, squib circuit continuity at safe current, and the cargo smoke detector's test (with test smoke or electronic simulation per the manual) complete the ground discipline.

<img src="/figures/originals/continuous-loop-fig17-5-easa-m13-13-3.jpg" alt="Continuous loop fire detection system test circuit" width="720" loading="lazy" decoding="async">

*Figure — Continuous loop fire detection system test circuit — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-5 (U.S. Government work, public domain).*


<img src="/figures/originals/continuous-loop-fig9-6-easa-m13-13-3.jpg" alt="Continuous-loop fire detection system test circuit" width="720" loading="lazy" decoding="async">

*Figure — Continuous-loop fire detection system test circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-6 (U.S. Government work, public domain).*


Two rules govern all of it. First, **a test that cannot fail is not a test**: every fire test is watched for the warning that should appear — a test passed with a dead bell is a failure recorded as a pass. Second, the system's state after test is part of the test: loops back in service, handles in, guards replaced, the aircraft returned to a configuration where the next real fire meets a live system. The accident record's fire chapters are full of systems that were tested, inhibited or isolated — and never restored.

**On the ramp:** after any fire-system work, the restoration is the signature: system live, test passed, guards on. An inhibited detector left inhibited is a fire waiting for its aeroplane.

**Key terms:** *Fire test* — The built-in test exercising detection, warning and indication circuits of the fire protection system. *Squib circuit test* — Continuity testing of firing circuits with current-limited equipment that cannot fire the cartridge. *Detector integrity test* — The check of a detection loop's electrical integrity against its specified values. *Restoration* — The return of a system to its fully operative state after test or maintenance, verified and recorded. *Inhibited detector* — A detector taken out of service (e.g. for maintenance), whose state must be controlled and restored.


---

## Lesson 13.4 — Portable Fire Extinguishers (Level 1)

At Level 1, the hand-held line of defence. Portable extinguishers are placed by rule — flight deck, cabin, accessible cargo areas — in types matched to the fires they may meet: **water** (Class A solids; never on electrical or liquid fires), **CO₂** (electrical and liquid fires, with its asphyxiation and cold-burn cautions), **dry chemical** (broad-spectrum, messy and corrosive to avionics), and the **halon/clean-agent** cabin standard that fights all three common classes without destroying the cabin it saves. The syllabus asks recognition: the right extinguisher for the fire class, in its bracket, sealed, weighed/dated and within its inspection state.

<img src="/figures/originals/extinguisher-pressure-fig9-18-easa-m13-13-4.jpg" alt="Fire extinguisher container pressure-temperature chart" width="720" loading="lazy" decoding="async">

*Figure — Fire extinguisher container pressure-temperature chart — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-18 (U.S. Government work, public domain).*


<img src="/figures/originals/fire-extinguisher-fig9-9-easa-m13-13-4.jpg" alt="Fire extinguisher containers (HRD bottles)" width="720" loading="lazy" decoding="async">

*Figure — Fire extinguisher containers (HRD bottles) — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-9 (U.S. Government work, public domain).*


<img src="/figures/originals/components-of-fig9-19-easa-m13-13-4.jpg" alt="Components of fire extinguisher container" width="720" loading="lazy" decoding="async">

*Figure — Components of fire extinguisher container — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-19 (U.S. Government work, public domain).*


<img src="/figures/originals/portable-fire-fig17-11-easa-m13-13-4.jpg" alt="Portable fire extinguisher" width="720" loading="lazy" decoding="async">

*Figure — Portable fire extinguisher — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-11 (U.S. Government work, public domain).*


<img src="/figures/originals/hrd-containers-fig17-12-easa-m13-13-4.jpg" alt="Built-in non-portable fire extinguisher containers (HRD bottles) on an airliner" width="720" loading="lazy" decoding="async">

*Figure — Built-in non-portable fire extinguisher containers (HRD bottles) on an airliner — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-12 (U.S. Government work, public domain).*


For the avionics licence the portable's sharpest point is the lithium battery fire — the cabin emergency of this generation: the procedure is agent to knock down flame (halon), then **water to cool the device** and keep cooling, because thermal runaway re-ignites what flame-extinguishing alone leaves hot. The extinguisher lesson ends where the cabin crew's training begins — the mechanic's duty is that the equipment is present, correct, serviceable and findable in the dark.

**On the ramp:** a portable extinguisher is checked like survival equipment: present, right type, sealed, in date. The time to discover a missing flight-deck extinguisher is the inspection, not the smoke.

**Key terms:** *Portable fire extinguisher* — A hand-held extinguisher placed in the aircraft for crew use against incipient fires. *Fire classes* — The classification of fires by fuel (A solids, B liquids, C gases/electrical context, D metals) matching agent to fire. *Clean agent* — An extinguishing agent (e.g. halon and its replacements) leaving no corrosive residue, suited to cabins and avionics. *Thermal runaway (battery fire)* — The self-sustaining overheating of a lithium cell, fought by flame knock-down followed by sustained cooling with water. *Extinguisher inspection state* — The seal, weight/pressure and date checks proving a portable extinguisher is serviceable.

**Licence bridge:** Appendix I assigns **sub-module 13.12, Fire protection (ATA 26): (a) fire and smoke detection and fire-extinguishing systems at Level 3, and (b) portable fire extinguisher at Level 1 — for Category B2, and at the same levels in the B2L Airframe Systems rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Airframe Systems paper (sub-modules 13.11 to 13.19) is **52 questions in 65 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.


---

## Module 13 Glossary

| Term | Meaning |
|---|---|
| Fire detection loop | A continuous sensing element around a fire zone detecting overheat/fire along its whole length. |
| Dual-loop logic | The voting of two detection loops to distinguish a real fire from a single-loop fault. |
| Smoke detector (optical) | A detector sensing smoke particles by light scatter/absorption in a sampling chamber. |
| Fire zone | A region of the aircraft designated for fire detection and extinguishing provision (engine, APU, cargo). |
| Supervised circuit | A circuit whose own failure (open/short) is detected and annunciated as a fault. |
| High-rate discharge (HRD) bottle | A fire extinguisher bottle discharging its agent in seconds for engine/APU fire knock-down. |
| Squib | The electrically fired explosive cartridge that ruptures the bottle's seal to discharge the agent. |
| Fire handle/switch | The crew control that isolates the engine's services and arms/fires the extinguishing system. |
| Metered discharge | The slow, sustained agent flow maintaining extinguishing concentration in a cargo hold during diversion. |
| Discharge indicator | The external disc showing whether a bottle has been discharged (or thermally relieved). |
| Fire test | The built-in test exercising detection, warning and indication circuits of the fire protection system. |
| Squib circuit test | Continuity testing of firing circuits with current-limited equipment that cannot fire the cartridge. |
| Detector integrity test | The check of a detection loop's electrical integrity against its specified values. |
| Restoration | The return of a system to its fully operative state after test or maintenance, verified and recorded. |
| Inhibited detector | A detector taken out of service (e.g. for maintenance), whose state must be controlled and restored. |
| Portable fire extinguisher | A hand-held extinguisher placed in the aircraft for crew use against incipient fires. |
| Fire classes | The classification of fires by fuel (A solids, B liquids, C gases/electrical context, D metals) matching agent to fire. |
| Clean agent | An extinguishing agent (e.g. halon and its replacements) leaving no corrosive residue, suited to cabins and avionics. |
| Thermal runaway (battery fire) | The self-sustaining overheating of a lithium cell, fought by flame knock-down followed by sustained cooling with water. |
| Extinguisher inspection state | The seal, weight/pressure and date checks proving a portable extinguisher is serviceable. |
