# EASA One · Module 15 — Module 11: 15.11 Fuel Systems

*This module teaches 15.11 Fuel Systems of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 11.1 — From Tank to Nozzle: The Engine Fuel System Layout

The engine fuel system takes fuel from the airframe at the low-pressure connection and delivers it, metered to the schedule of the moment, to the nozzles in the combustor. The layout is a chain: the **low-pressure (boost) stage** of the engine-driven pump raises airframe fuel to a safe suction pressure; the **fuel heater** (fuel-cooled oil cooler or a dedicated heater) warms it against ice-crystal blockage; the **main filter** protects everything downstream; the **high-pressure pump** — usually a gear pump — raises it to the pressure the metering system needs; and the **fuel control unit** meters the flow and distributes it to the **manifold and nozzles**, with surplus high-pressure fuel spilling back to the pump inlet.

<img src="/figures/originals/fuel-pump-fig2-40-easa-m15-11-1.jpg" alt="Fuel pump" width="720" loading="lazy" decoding="async">

*Figure — Fuel pump — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-40 (U.S. Government work, public domain).*


<img src="/figures/originals/vane-pump-fig14-53-easa-m15-11-1.jpg" alt="The basic mechanism of a vane-type fuel pump" width="720" loading="lazy" decoding="async">

*Figure — The basic mechanism of a vane-type fuel pump — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-53 (U.S. Government work, public domain).*


<img src="/figures/originals/fuel-heater-fig2-61-easa-m15-11-1.jpg" alt="Fuel heater" width="720" loading="lazy" decoding="async">

*Figure — Fuel heater — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-61 (U.S. Government work, public domain).*


<img src="/figures/originals/pulsating-electric-fig14-52-easa-m15-11-1.jpg" alt="A pulsating electric auxiliary fuel pump is used on many light reciprocating engine aircraft" width="720" loading="lazy" decoding="async">

*Figure — A pulsating electric auxiliary fuel pump is used on many light reciprocating engine aircraft — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-52 (U.S. Government work, public domain).*


<img src="/figures/originals/fuel-manifold-fig2-44-easa-m15-11-1.jpg" alt="Fuel manifold valve assembly" width="720" loading="lazy" decoding="async">

*Figure — Fuel manifold valve assembly — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-44 (U.S. Government work, public domain).*


Around the chain sit its servants: the **pressurising and dump valve** that keeps the manifold pressurised for clean nozzle cut-off at shutdown and drains it to prevent after-fire and coking; **flow transmitters** that feed the cockpit fuel-flow indication; and on many engines fuel-driven actuators, using high-pressure fuel as their hydraulic medium for variable geometry and bleed valves. Every element is in the chain for a failure the designers had met before: vapor lock, filter icing, nozzle dribble, hot shutdown coking — the layout is a museum of solved problems.

**On the ramp:** trace the chain on the engine before you troubleshoot it. Fuel faults are located by asking which link's failure produces exactly these symptoms — pressure, flow, starting, or all three.

**Key terms:** *Engine-driven fuel pump* — The pump, driven from the accessory gearbox, that supplies fuel at the pressures the metering system requires. *High-pressure pump* — The gear pump stage that raises fuel to metering pressure. *Fuel heater* — A heat exchanger that warms fuel to prevent ice crystals blocking the filter. *Pressurising and dump valve* — The valve that keeps the fuel manifold pressurised in running and drains it at shutdown. *Fuel manifold* — The pipework distributing metered fuel to the combustion nozzles.


---

## Lesson 11.2 — Fuel Control: Hydromechanical Metering

The classical **fuel control unit (FCU)** is a hydromechanical computer: it must deliver, for every condition, the fuel flow that gives the demanded speed or thrust without exceeding temperature, surge or flame-out limits. It senses the pilot's lever angle, engine speeds, compressor pressures and temperatures, and computes with cams, bellows, diaphragms and servo valves — scheduling **acceleration fuel** against compressor delivery pressure so a slam acceleration cannot overfuel the engine into surge or overtemperature, and **deceleration fuel** so a chopped throttle cannot lean the flame out. Governing holds the demanded high-pressure spool speed (or fan speed) steady against disturbances.

<img src="/figures/originals/fuel-control-fig2-49-easa-m15-11-2.jpg" alt="Fuel control assembly schematic — hydromechanical/electronic" width="720" loading="lazy" decoding="async">

*Figure — Fuel control assembly schematic — hydromechanical/electronic — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-49 (U.S. Government work, public domain).*


Starting has its own schedule inside the unit: enrichment for light-up, then a controlled rise that brings the engine to idle without a hot or hung start. **Limiting** functions guard the edges — maximum speed, maximum turbine temperature (through fuel trimming), minimum flow. The hydromechanical unit's maintenance is specialised: rigging of linkages and stops, trimming within authority, and replacement as a unit when its internal computation drifts — its insides belong to the overhaul shop, its adjustments to the line engineer following the manual exactly.

**On the ramp:** never adjust a fuel control beyond the trims the manual authorises on the line. The unit is a computer whose program is its hardware; out-of-authority adjustment is reprogramming by guesswork.

**Key terms:** *Fuel control unit (FCU)* — The unit that meters fuel flow to the combustors in response to the power lever and engine conditions — hydromechanical, or a metering stage under FADEC control. *Acceleration schedule* — The fuel-flow limit during acceleration, set against compressor pressure to prevent surge and overtemperature. *Governor* — The part of the control that holds a demanded spool speed steady against disturbances. *Trimming* — The authorised adjustment of a fuel control's settings within stated limits. *Flame-out limit* — The minimum fuel scheduling that keeps combustion alight during deceleration.


---

## Lesson 11.3 — FADEC: Electronic Engine Control

The **FADEC — full authority digital engine control** — replaces the hydromechanical computation with a dual-channel electronic control unit (the **EEC**) that has full authority over the engine within its protection logic. It senses far more — spool speeds, temperatures, pressures, lever position, aircraft data — computes in software, and drives the fuel metering valve and the engine's variable geometry, bleed and starting systems through electro-hydraulic servo valves, with high-pressure fuel as the muscle. It schedules starts, accelerations and limits precisely, protects against overtemperature and overspeed by its own logic, records faults and exceedances, and runs the engine at its most efficient point for the thrust demanded.

Architecture is the syllabus point: **two channels**, one active and one in hot standby, cross-monitoring and changing over on fault; dedicated engine-driven **alternator power** so the control survives aircraft electrical failure; input signal voting and reasonableness checks; and a defined **fallback** — on total FADEC failure the engine cannot be controlled and shuts down, which is why the channels, their power and their connectors are maintained as flight-critical. **Electronic power augmentation** — the syllabus's new phrase — names the growth of this authority: the same electronic control now also manages electric machines that add power to, or take power from, the engine's shafts in hybrid installations (sub-module 15.15).

**On the ramp:** FADEC fault-finding starts with the fault history the EEC has stored — interrogate before you disconnect anything. The system has already run its own diagnosis; your first job is to read it.

**Key terms:** *FADEC* — Full Authority Digital Engine Control: the digital system that controls the engine across its whole operating range. *Electronic engine control (EEC)* — The dual-channel electronic unit at the heart of a FADEC system. *Fuel metering valve* — The valve, positioned by the EEC through a servo, that sets the fuel flow to the engine. *Dedicated alternator* — The engine-driven power source that supplies the FADEC independently of aircraft power. *Electronic power augmentation* — The management by the electronic control of electric machines that add or extract shaft power in hybrid installations.

---

## Lesson 11.4 — Fuel System Faults: Starting, Running and Indication

Fuel-system faults present through the engine's behaviour. **No fuel at start** — a shut-off valve, a failed boost supply, an air-locked or failed pump — gives rotation without light-up. **Overfuelling** gives hot starts and torching; **underfuelling**, hung starts. In running, a metering fault shows as an engine that will not hold its demanded speed, that surges on acceleration (schedule too rich for the compressor's state) or flames out on deceleration (schedule too lean), or whose EGT and fuel flow disagree with its stablemates — the cross-engine comparison being the line engineer's oldest instrument.

<img src="/figures/originals/fuel-discharge-fig2-45-easa-m15-11-4.jpg" alt="Fuel discharge nozzles" width="720" loading="lazy" decoding="async">

*Figure — Fuel discharge nozzles — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-45 (U.S. Government work, public domain).*


The method is the chain again: verify the supply (airframe side: quantity, boost pressure, valve positions), then the engine side by pressures and flows against the manual's test values, then the control (hydromechanical rigging and trims, or the FADEC's recorded faults and channel state). Fuel-wetted work carries its own discipline: defuel and drain as the manual directs, bond against static, cap every opened line instantly, and pressure-test after closure — a fuel leak in a hot engine bay is a fire that has not happened yet.

**On the ramp:** after any fuel-system opening, the leak check at the pressures the manual specifies is part of the job, not a favour to the next shift. Sign for the check you actually did.

**Key terms:** *Hung start* — A start in which the engine stagnates below self-sustaining speed and fails to accelerate normally. *Hot start* — A start in which exhaust gas temperature exceeds its limit, requiring shutdown. *Air lock* — Air trapped in the fuel system preventing the pump from delivering fuel. *Cross-engine comparison* — The comparison of one engine's parameters with its stablemates' to identify the odd one out. *Fuel shut-off valve* — The valve that cuts fuel to the engine, operated from the cockpit and at the engine.

**Licence bridge:** sub-module **15.11 Fuel Systems** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 11 Glossary

| Term | Meaning |
|---|---|
| Engine-driven fuel pump | The pump, driven from the accessory gearbox, that supplies fuel at the pressures the metering system requires. |
| High-pressure pump | The gear pump stage that raises fuel to metering pressure. |
| Fuel heater | A heat exchanger that warms fuel to prevent ice crystals blocking the filter. |
| Pressurising and dump valve | The valve that keeps the fuel manifold pressurised in running and drains it at shutdown. |
| Fuel manifold | The pipework distributing metered fuel to the combustion nozzles. |
| Fuel control unit (FCU) | The unit that meters fuel flow to the combustors in response to the power lever and engine conditions — hydromechanical, or a metering stage under FADEC control. |
| Acceleration schedule | The fuel-flow limit during acceleration, set against compressor pressure to prevent surge and overtemperature. |
| Governor | The part of the control that holds a demanded spool speed steady against disturbances. |
| Trimming | The authorised adjustment of a fuel control's settings within stated limits. |
| Flame-out limit | The minimum fuel scheduling that keeps combustion alight during deceleration. |
| FADEC | Full Authority Digital Engine Control: the digital system that controls the engine across its whole operating range. |
| Electronic engine control (EEC) | The dual-channel electronic unit at the heart of a FADEC system. |
| Fuel metering valve | The valve, positioned by the EEC through a servo, that sets the fuel flow to the engine. |
| Dedicated alternator | The engine-driven power source that supplies the FADEC independently of aircraft power. |
| Electronic power augmentation | The management by the electronic control of electric machines that add or extract shaft power in hybrid installations. |
| Hung start | A start in which the engine stagnates below self-sustaining speed and fails to accelerate normally. |
| Hot start | A start in which exhaust gas temperature exceeds its limit, requiring shutdown. |
| Air lock | Air trapped in the fuel system preventing the pump from delivering fuel. |
| Cross-engine comparison | The comparison of one engine's parameters with its stablemates' to identify the odd one out. |
| Fuel shut-off valve | The valve that cuts fuel to the engine, operated from the cockpit and at the engine. |
