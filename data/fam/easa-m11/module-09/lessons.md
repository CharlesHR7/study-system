# EASA One · Module 11 — Module 09: 11.8 Fire Protection (ATA 26)

*Sub-module 11.8 is the module the 2025 amendment rewrote: fire and smoke detection and fire extinguishing, now at Level 3 for B1.1 and B1.2, and the portable extinguisher. Fire is the emergency with the least time in it, and this module teaches the systems that buy that time — detection in seconds, extinguishing on command, and zones that contain the fire while both happen.*

---

## Lesson 9.1 — Fire and Smoke Detection and Warning Systems

Detection is the first half of fire protection, and 11.8(a) — in its current, post-2025/111 form — gives it Level 3 weight for B1. The protected zones are those where fire can start and matter: **engines and APU, cargo compartments, lavatories, wheel wells and bleed-air ducts**. Each zone's detector technology matches its fire: engine and APU zones use **continuous-loop detectors** — the pneumatic loop that responds to overall and rapid temperature rise, and the electrical (thermistor or eutectic-salt) loop whose resistance changes with heat — run as **dual loops** so that a single loop fault degrades the system to single-loop operation with a fault indication, rather than to a false alarm or a silence. Cargo compartments and lavatories, where the first sign is smoke rather than flame, use **smoke detectors** — photoelectric or ionisation — sampling the air or watching a light beam's obscuration.

The warning side is engineered against the two ways warnings fail: crying wolf and staying silent. Detection systems are monitored for faults, tested by built-in test and by the manual's heat or smoke simulation methods, and annunciated as **fire warnings** — the highest class of warning on the flight deck, with bell, lights and, on modern types, the fire handles or switches that the next lesson arms. **False alarms** are not a joke item: a cargo fire warning in flight forces a diversion and an emergency landing, so detector contamination — dust, insects, moisture in a cargo detector — is a reliability defect with operational consequences.

<img src="/figures/originals/thermocouple-fire-fig17-2-easa-m11-9-1.jpg" alt="Thermocouple fire warning circuit" width="720" loading="lazy" decoding="async">

*Figure — Thermocouple fire warning circuit — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-2 (U.S. Government work, public domain).*


<img src="/figures/originals/thermocouple-fire-fig9-2-easa-m11-9-1.jpg" alt="Thermocouple fire warning circuit" width="720" loading="lazy" decoding="async">

*Figure — Thermocouple fire warning circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-2 (U.S. Government work, public domain).*


Servicing discipline follows: loop resistance and insulation checks, detector cleaning only by approved methods, lavatory smoke detector and waste-bin extinguisher checks, and the rule that a fire detection fault is a dispatch-critical defect, because an unmonitored zone is an unprotected one.

**On the ramp:** clean a smoke detector only the way the manual allows, and test it the way the manual directs. A detector you have blinded with good intentions protects nothing.

**Key terms:** *Continuous-loop detector* — A fire detector in the form of a sensing loop whose pneumatic or electrical properties change with heat along its length. *Dual-loop system* — A detection arrangement with two independent loops, so one loop's failure degrades rather than disables protection. *Smoke detector* — A detector sensing smoke particles or light obscuration, used in cargo compartments and lavatories. *Fire warning* — The highest class of flight-deck warning, annunciating a detected fire. *False alarm* — A fire or smoke warning without a fire, operationally serious because it forces emergency action.


---

## Lesson 9.2 — Fire-Extinguishing Systems

Detection buys seconds; the **fire-extinguishing system** spends them. In each engine and APU zone, fixed **extinguisher bottles** — pressure vessels of extinguishing agent (historically halon, with approved replacements entering service) — stand charged and monitored, their pressure gauges and low-pressure switches reporting their readiness. On the crew's command — the fire switch or handle, which first isolates the zone (fuel shut-off, bleed shut-off, generator off, hydraulic shut-off) — the bottle is fired: an electrically detonated **squib** ruptures the discharge outlet and the agent floods the zone through its distribution plumbing in a single shot. Most installations carry **two shots** per engine, because the first discharge may not hold the fire out, and the agent's concentration must be reached while the zone is sealed by its own shut-offs.

<img src="/figures/originals/engine-fire-fig9-13-easa-m11-9-2.jpg" alt="Engine fire switch operation" width="720" loading="lazy" decoding="async">

*Figure — Engine fire switch operation — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-13 (U.S. Government work, public domain).*


<img src="/figures/originals/engine-fire-fig17-17-easa-m11-9-2.jpg" alt="Engine fire switch operation" width="720" loading="lazy" decoding="async">

*Figure — Engine fire switch operation — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-17 (U.S. Government work, public domain).*


Cargo compartments use a different strategy: a first bottle **knocks the fire down** with a high-rate discharge, and a second, metered discharge **maintains the inerting concentration** for the diversion time the certification assumes — hours, on an extended-range twin. Lavatory waste bins have their own tiny automatic extinguisher, discharging into the bin on temperature alone. **System tests** — the third element of 11.8(a)'s title — prove the chain: bottle pressure and squib circuit continuity, discharge indication, and the isolation functions of the fire switch, tested by the manual's methods without firing the bottle.

The technician's hazards are the system's own: a charged bottle is a pressure vessel with a pyrotechnic valve, handled, stored and shipped as such; squib connectors are disconnected before work and their circuits treated as live ordnance until proved safe.

**On the ramp:** treat every extinguisher bottle as loaded — because it is. Squib disconnected and the circuit safe before your hands go in, and the bottle's pressure and date checked like a life, not a line item.

**Key terms:** *Extinguisher bottle* — The charged pressure vessel of extinguishing agent serving a fire zone. *Squib* — The electrically fired explosive charge that opens an extinguisher bottle's discharge. *Fire switch (handle)* — The crew control that isolates a fire zone and arms/fires its extinguishing. *Two-shot system* — An extinguishing installation providing two discharges for a zone. *Knock-down discharge* — The initial high-rate cargo discharge that suppresses the fire, followed by a metered discharge that maintains concentration.


---

## Lesson 9.3 — System Tests and the Servicing of Fire Protection

The third element of 11.8(a)'s title — **system tests** — is where the B1 technician earns the Level 3. Fire protection is tested as a chain, link by link: the detection loops by resistance measurement, by test switches that simulate the fire condition electrically, and on some types by applying heat or test gas at the detector; the warning by its annunciation and bell; the extinguishing by continuity of the firing circuits and the pressure state of the bottles, with discharge proved only by indication test — the bottle is never fired for a test. **BITE and monitoring** report loop faults and bottle low pressure to the maintenance system, and the dispatch rules treat those reports with the seriousness of the zones they protect.

The servicing world adds its own items: bottle **hydrostatic test dates and life limits**, squib life limits, discharge cartridge replacement after any firing or at life expiry, detector loop chafing where it passes through the hot zone it watches, and the sealing of the fire zone itself — the firewall and its seals from Module 11.3.5 are part of this system, because agent concentration assumes a zone that holds the agent in.

Close the lesson with the philosophy the amendment's Level 3 implies: the B1 technician is expected to hold detection, extinguishing, isolation and testing as **one system** — to fault-find across its boundaries and to know which defect leaves which zone unprotected.

**On the ramp:** after any work in a fire zone, the test is not complete until detection, warning and firing continuity have all been proved. A zone that can detect but not extinguish is a bell, not a protection.

**Key terms:** *System test (fire protection)* — The scheduled proving of detection, warning and firing circuits by the manual's methods, without discharging a bottle. *Hydrostatic test* — The pressure test of an extinguisher bottle at its overhaul interval. *Firing circuit continuity* — The electrical integrity of the squib circuit, checked to prove the bottle would fire on command. *BITE* — Built-in test equipment: the self-monitoring and fault reporting built into a system. *Fire zone sealing* — The integrity of the zone's boundaries, on which extinguishing agent concentration depends.

---

## Lesson 9.4 — Portable Fire Extinguishers

Sub-module 11.8(b) is small and universal — Level 1 for every subcategory, B3 included: the **portable fire extinguisher**. The cabin and flight deck carry hand extinguishers of types matched to the fires expected: **water** extinguishers for Class A materials (seats, paper, furnishings), **halon/clean-agent** extinguishers for the mixed risks of the cabin and for electrical fires, and on the flight deck an extinguisher suited to the avionics and lithium-battery era, with the **containment and cooling procedures** for a battery fire that the clean agent alone cannot finish. The candidate must know the matching: the wrong agent on an electrical fire is a conductor applied to a fault; on a metal or battery fire, some agents are useless or worse.

<img src="/figures/originals/portable-fire-fig17-11-easa-m11-9-4.jpg" alt="Portable fire extinguisher" width="720" loading="lazy" decoding="async">

*Figure — Portable fire extinguisher — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-11 (U.S. Government work, public domain).*


<img src="/figures/originals/hrd-containers-fig17-12-easa-m11-9-4.jpg" alt="Built-in non-portable fire extinguisher containers (HRD bottles) on an airliner" width="720" loading="lazy" decoding="async">

*Figure — Built-in non-portable fire extinguisher containers (HRD bottles) on an airliner — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 17-12 (U.S. Government work, public domain).*


<img src="/figures/originals/extinguisher-pressure-fig9-18-easa-m11-9-4.jpg" alt="Fire extinguisher container pressure-temperature chart" width="720" loading="lazy" decoding="async">

*Figure — Fire extinguisher container pressure-temperature chart — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-18 (U.S. Government work, public domain).*


<img src="/figures/originals/fire-extinguisher-fig9-9-easa-m11-9-4.jpg" alt="Fire extinguisher containers (HRD bottles)" width="720" loading="lazy" decoding="async">

*Figure — Fire extinguisher containers (HRD bottles) — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-9 (U.S. Government work, public domain).*


<img src="/figures/originals/components-of-fig9-19-easa-m11-9-4.jpg" alt="Components of fire extinguisher container" width="720" loading="lazy" decoding="async">

*Figure — Components of fire extinguisher container — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-19 (U.S. Government work, public domain).*


The portable extinguisher is also a piece of **emergency equipment** under Module 11.7(a): it lives in a marked, accessible stowage, secured against crash loads, and its airworthiness is its **inspection state** — pressure gauge in the green where fitted, weight check against its stamped weight (the true measure of its charge), seal and pin intact, hose and nozzle clear, and its overhaul and hydrostatic dates in life. A discharged or expired extinguisher in its bracket is a placard without a system behind it.

Use is a crew skill, but the technician's part is the same as everywhere in this module: the equipment works on the worst day only if the ordinary days kept it ready.

**On the ramp:** weigh the extinguisher; don't just glance at it. The gauge can lie about a slow leak's history — the stamped weight and the scale cannot.

**Key terms:** *Portable fire extinguisher* — A hand-held extinguisher carried in the cabin and flight deck for fires accessible to the crew. *Class A fire* — A fire in ordinary combustible materials such as furnishings and paper, suited to water extinguishing. *Clean agent* — A gaseous extinguishing agent (halon or its replacements) suitable for electrical and mixed cabin fires. *Weight check* — The verification of an extinguisher's charge by comparing its weight with the stamped full weight. *Stowage (extinguisher)* — The marked, accessible and crash-secured bracket from which the extinguisher is taken in an emergency.

**Licence bridge:** — **Sub-module 11.8, Fire protection (ATA 26), in the wording of Regulation (EU) 2025/111** — (a) Fire and smoke detection and warning systems, fire-extinguishing systems and system tests at **Level 3 for B1.1, B1.2 and B1.E** (raised from Level 1 by Regulation (EU) 2025/111), **Level 1 for A1 and A2, and not required for B3**; (b) Portable fire extinguisher at **Level 1 for every subcategory**. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.


---

## Module 9 Glossary

| Term | Meaning |
|---|---|
| Continuous-loop detector | A fire detector in the form of a sensing loop whose pneumatic or electrical properties change with heat along its length |
| Dual-loop system | A detection arrangement with two independent loops, so one loop's failure degrades rather than disables protection |
| Smoke detector | A detector sensing smoke particles or light obscuration, used in cargo compartments and lavatories |
| Fire warning | The highest class of flight-deck warning, annunciating a detected fire |
| False alarm | A fire or smoke warning without a fire, operationally serious because it forces emergency action |
| Extinguisher bottle | The charged pressure vessel of extinguishing agent serving a fire zone |
| Squib | The electrically fired explosive charge that opens an extinguisher bottle's discharge |
| Fire switch (handle) | The crew control that isolates a fire zone and arms/fires its extinguishing |
| Two-shot system | An extinguishing installation providing two discharges for a zone |
| Knock-down discharge | The initial high-rate cargo discharge that suppresses the fire, followed by a metered discharge that maintains concentration |
| System test (fire protection) | The scheduled proving of detection, warning and firing circuits by the manual's methods, without discharging a bottle |
| Hydrostatic test | The pressure test of an extinguisher bottle at its overhaul interval |
| Firing circuit continuity | The electrical integrity of the squib circuit, checked to prove the bottle would fire on command |
| BITE | Built-in test equipment: the self-monitoring and fault reporting built into a system |
| Fire zone sealing | The integrity of the zone's boundaries, on which extinguishing agent concentration depends |
| Portable fire extinguisher | A hand-held extinguisher carried in the cabin and flight deck for fires accessible to the crew |
| Class A fire | A fire in ordinary combustible materials such as furnishings and paper, suited to water extinguishing |
| Clean agent | A gaseous extinguishing agent (halon or its replacements) suitable for electrical and mixed cabin fires |
| Weight check | The verification of an extinguisher's charge by comparing its weight with the stamped full weight |
| Stowage (extinguisher) | The marked, accessible and crash-secured bracket from which the extinguisher is taken in an emergency |
