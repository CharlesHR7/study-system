# EASA One · Module 15 — Module 12: 15.12 Air Systems

*This module teaches 15.12 Air Systems of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 12.1 — Engine Air Distribution: Cooling, Sealing and Services

Compressor air is the engine's second working fluid, and the **air system** distributes it to three families of duty. **Internal cooling** carries it to the turbine blades, vanes and disks of sub-module 15.6. **Sealing** uses it to pressurise the labyrinth seals of the bearing chambers, holding oil in against the gas path's pressure. **External air services** export it: bleed air for the aircraft's air conditioning and pressurisation, for wing and inlet anti-icing, for crossbleed starting of other engines, and for any pneumatic consumer the type carries. Air is tapped at different compressor stages — lower-pressure tappings for services that need flow, higher-pressure tappings for hot, high-pressure duties — and the choice of tapping is a performance decision, because every bleed is compressor work thrown overboard.

<img src="/figures/originals/air-bleed-fig2-13-easa-m15-12-1.jpg" alt="Air bleed principle" width="720" loading="lazy" decoding="async">

*Figure — Air bleed principle — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-13 (U.S. Government work, public domain).*


Distribution is by ducts, manifolds and valves around the engine, much of it inside the cowling where it is hot, vibrating and inspected by schedule. The maintenance eye is for the leaks: a split duct or failed joint bleeds performance, overheats its neighbourhood, and can write its presence in scorched paint and cooked wiring long before a gauge complains.

**On the ramp:** trace bleed ducts by hand and eye at every cowl opening. Scorched lagging and soot trails at joints are leak reports written in the only ink the system has.

**Key terms:** *Bleed air* — Compressed air taken from a compressor stage of an engine or APU to power pneumatic services. *Air tapping* — A port at a compressor stage from which bleed air is extracted. *Seal pressurisation* — The use of compressor air to pressurise bearing-chamber seals and keep oil in place. *Bleed duct* — The ducting that carries bleed air from the engine to aircraft services. *Internal cooling* — The routing of compressor air inside the engine to cool turbine components and disks.


---

## Lesson 12.2 — Anti-Icing Control: Engine and Inlet Air Systems

The engine's own anti-icing is an air system: hot bleed air, controlled by **anti-ice valves**, flows to the inlet lip and inlet guide vanes (sub-module 15.3) and, on many types, to the front support and spinner. The control logic the syllabus asks for: the valve opens on selection (manual, or automatic from ice detection), the air heats the surfaces, and the system is proved by test — pressure or temperature indications, or a valve position check — because a failed-closed valve gives no cockpit drama until the ice does. Engines also protect their own sensing: the probes that feed the control (total pressure and temperature at the inlet) are heated electrically against the same ice.

<img src="/figures/originals/slat-anti-fig15-9-easa-m15-12-2.jpg" alt="Wing leading edge slat anti-ice system" width="720" loading="lazy" decoding="async">

*Figure — Wing leading edge slat anti-ice system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 15-9 (U.S. Government work, public domain).*


<img src="/figures/originals/wing-anti-fig15-10-easa-m15-12-2.jpg" alt="A wing anti-ice valve" width="720" loading="lazy" decoding="async">

*Figure — A wing anti-ice valve — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 15-10 (U.S. Government work, public domain).*


The performance connection must be understood: anti-ice bleed is spent compressor air, so EGT and fuel flow rise and available thrust falls with the system on — an expected, charted effect, and the reason a 'loss of performance with anti-ice selected' is a diagnosis only when it exceeds the chart. A valve failed *open* taxes the engine in all weathers; failed *shut*, it risks the compressor in icing cloud. Both failures are found by the scheduled functional test, not by waiting for weather.

**On the ramp:** after anti-ice valve work, the functional test includes the indication, not just the valve's motion — the crew's only knowledge of the system is what the indication tells them.

**Key terms:** *Anti-ice valve* — The valve controlling hot bleed air to the inlet anti-icing system, manually or automatically operated. *Ice detection* — The sensing of icing conditions or accretion to command automatic anti-icing. *Probe heating* — Electrical heating of engine sensing probes to keep them free of ice. *Bleed penalty* — The performance cost — higher EGT and fuel flow, lower thrust — of extracting bleed air. *Spinner* — The conical cap on the fan hub, shaped to guide airflow and shed ice.


---

## Lesson 12.3 — Customer Bleed and the Aircraft Interface

The air the aircraft takes from the engine — traditionally called **customer bleed** — is where the engine's air system meets the airframe's pneumatic system, and the interface has rules. Bleed is extracted through a **bleed valve** arrangement (often a high-stage and a low-stage valve with a regulating valve between them) that delivers air at controlled pressure to the aircraft manifold across the engine's whole speed range: low-stage air at high power, high-stage air at low power when low-stage pressure is insufficient. Check valves stop flow reversing into the engine; overtemperature and overpressure protection shut the system down before it can damage the ducts or the consumers.

<img src="/figures/originals/inline-check-fig12-38-easa-m15-12-3.jpg" alt="An inline check valve and orifice type inline check valve" width="720" loading="lazy" decoding="async">

*Figure — An inline check valve and orifice type inline check valve — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-38 (U.S. Government work, public domain).*


<img src="/figures/originals/regulating-and-fig5-23-easa-m15-12-3.jpg" alt="Regulating and shutoff bleed valve" width="720" loading="lazy" decoding="async">

*Figure — Regulating and shutoff bleed valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-23 (U.S. Government work, public domain).*


For the engine engineer, the interface faults are the common ones: a bleed valve stuck gives low pneumatic pressure at idle or excessive pressure at power; a leaking duct in the pylon overheats structure; a failed check valve lets one engine pressurise another's compressor backwards at crossbleed start. The ground test is procedural: run the engine, select the services, read the aircraft's pneumatic indications against the chart — the system is proved end-to-end or not at all.

**On the ramp:** bleed complaints belong to two licences' territories at once. Test with the airframe side, share the numbers, and write one agreed finding — pneumatic faults breed duplicate work when each side tests alone.

**Key terms:** *Customer bleed* — The bleed air supplied by the engine to the aircraft's pneumatic services. *High-stage valve* — The valve that extracts bleed air from a high compressor stage at low engine speeds. *Bleed regulating valve* — The valve that controls bleed delivery pressure to the aircraft manifold. *Check valve* — A valve that permits flow in one direction only, preventing reverse flow into the engine. *Crossbleed start* — Starting an engine using bleed air from another engine or source through the aircraft manifold.


---

## Lesson 12.4 — Air System Faults: Leaks, Valves and Cooling Failures

Air-system faults divide by duty. **Cooling failures** — blocked passages, failed ducts — present downstream as hot-section distress (15.6). **Sealing failures** present as oil where it should not be (15.8). **Service failures** present at the aircraft interface: weak pneumatics, failed anti-ice, starting problems. The common thread is that air faults are *distribution* faults: the compressor almost always makes the air; the system loses, misdirects or mis-times it. The fault-finding method is therefore a walk of the distribution — ducts, joints, valves, actuators, controls — with the engine running where the manual allows, listening and feeling for the leak the gauges average away.

Two disciplines protect the system. First, **duct and clamp integrity**: hot ducts are supported, clamped to torque and inspected for the fretting and cracking that vibration writes. Second, **valve proving**: bleed, anti-ice and cooling valves are exercised and their indications verified at the scheduled checks, because a valve that has not moved in a year of service may not move on the one day it is needed.

<img src="/figures/originals/fretting-corrosion-fig8-17-easa-m15-12-4.jpg" alt="Fretting corrosion" width="720" loading="lazy" decoding="async">

*Figure — Fretting corrosion — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 8-17 (U.S. Government work, public domain).*


**On the ramp:** a hissing cowling at ground idle is a defect, not a characteristic. Shut down, find it, and record it — hot bleed air cooks whatever it touches, wiring included.

**Key terms:** *Duct leak* — The escape of bleed air from a split duct or failed joint, wasting performance and overheating its surroundings. *Fretting* — Surface damage from small repeated relative movement, typical at duct clamps and supports. *Valve proving* — The scheduled exercise and indication check of a valve to confirm it operates when demanded. *Cooling failure* — The loss of cooling air to a hot-section part, causing local overheating. *Pneumatic manifold* — The aircraft duct system distributing bleed air to its consumers.

**Licence bridge:** sub-module **15.12 Air Systems** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 12 Glossary

| Term | Meaning |
|---|---|
| Bleed air | Compressed air taken from a compressor stage of an engine or APU to power pneumatic services. |
| Air tapping | A port at a compressor stage from which bleed air is extracted. |
| Seal pressurisation | The use of compressor air to pressurise bearing-chamber seals and keep oil in place. |
| Bleed duct | The ducting that carries bleed air from the engine to aircraft services. |
| Internal cooling | The routing of compressor air inside the engine to cool turbine components and disks. |
| Anti-ice valve | The valve controlling hot bleed air to the inlet anti-icing system, manually or automatically operated. |
| Ice detection | The sensing of icing conditions or accretion to command automatic anti-icing. |
| Probe heating | Electrical heating of engine sensing probes to keep them free of ice. |
| Bleed penalty | The performance cost — higher EGT and fuel flow, lower thrust — of extracting bleed air. |
| Spinner | The conical cap on the fan hub, shaped to guide airflow and shed ice. |
| Customer bleed | The bleed air supplied by the engine to the aircraft's pneumatic services. |
| High-stage valve | The valve that extracts bleed air from a high compressor stage at low engine speeds. |
| Bleed regulating valve | The valve that controls bleed delivery pressure to the aircraft manifold. |
| Check valve | A valve that permits flow in one direction only, preventing reverse flow into the engine. |
| Crossbleed start | Starting an engine using bleed air from another engine or source through the aircraft manifold. |
| Duct leak | The escape of bleed air from a split duct or failed joint, wasting performance and overheating its surroundings. |
| Fretting | Surface damage from small repeated relative movement, typical at duct clamps and supports. |
| Valve proving | The scheduled exercise and indication check of a valve to confirm it operates when demanded. |
| Cooling failure | The loss of cooling air to a hot-section part, causing local overheating. |
| Pneumatic manifold | The aircraft duct system distributing bleed air to its consumers. |
