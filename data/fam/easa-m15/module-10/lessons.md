# EASA One · Module 15 — Module 10: 15.10 Lubrication Systems

*This module teaches 15.10 Lubrication Systems of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 10.1 — System Layout: Pressure, Scavenge and Breather

A turbine engine's oil system is a **dry-sump** system in three subsystems. The **pressure subsystem** draws oil from the tank through the pressure pump and delivers it through the main filter to jets in each bearing chamber and the gearbox. The **scavenge subsystem** — a set of pumps, usually one per sump, sized larger than the pressure supply — pulls the oil (now mixed with air) out of the chambers, through chip detectors and the scavenge filter, and returns it through the **oil cooler** to the tank, where a de-aerator separates the air. The **breather subsystem** vents the tank and chambers to a controlled pressure, exhausting through a centrifugal breather that throws back oil droplets and lets air escape — the system breathes without losing its oil.

<img src="/figures/originals/dry-sump-fig6-46-easa-m15-10-1.jpg" alt="Typical turbine dry-sump variable pressure lubrication system" width="720" loading="lazy" decoding="async">

*Figure — Typical turbine dry-sump variable pressure lubrication system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-46 (U.S. Government work, public domain).*


<img src="/figures/originals/dry-sump-fig6-45-easa-m15-10-1.jpg" alt="Typical turbine dry-sump pressure regulated lubrication system" width="720" loading="lazy" decoding="async">

*Figure — Typical turbine dry-sump pressure regulated lubrication system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-45 (U.S. Government work, public domain).*


Layout follows from the physics: oil must reach bearings within seconds of rotation, must be removed faster than it arrives so chambers never flood, and must be cooled — in the **fuel-cooled oil cooler (FCOC)** on most engines, where the cold fuel takes the oil's heat (and is itself warmed against icing, a neat exchange), sometimes supplemented by an air-cooled cooler. The tank holds the system's reserve with its quantity transmitter, its filler and its own venting. Every component the syllabus lists — pumps, filters, valves, coolers, detectors — has a named place in this loop.

**On the ramp:** learn the loop on the diagram before you open the cowling: pressure, scavenge, breather. Almost every oil fault is one of the three subsystems failing at its one job.

**Key terms:** *Dry-sump system* — A lubrication system in which oil is stored in a separate tank and scavenged from the sumps rather than held in them. *Pressure pump* — The pump that delivers oil from the tank to the bearings and gears. *Scavenge pump* — A pump, larger than the pressure supply, that returns oil from a sump to the tank. *Fuel-cooled oil cooler (FCOC)* — A heat exchanger that cools the oil with the engine's fuel flow, warming the fuel in exchange. *Breather* — The venting subsystem that controls sump and tank pressure and exhausts air while retaining oil.


---

## Lesson 10.2 — Components: Pumps, Filters, Valves and Coolers

The components reward close reading. **Pumps** are usually gear or gerotor elements stacked on one drive — one pressure element and several scavenge elements in a single housing. **Filters** protect at two points (pressure delivery and scavenge return), with **bypass valves** that open if the element clogs — unfiltered oil being better than no oil — and **impending-bypass indicators** (the pop-out button or electrical signal) that warn before the bypass opens; a popped indicator is a maintenance action, not a reset-and-forget. **Pressure-regulating and relief valves** hold delivery pressure in range across temperature and speed.

<img src="/figures/originals/gerotor-pump-fig12-24-easa-m15-10-2.jpg" alt="Gerotor pump" width="720" loading="lazy" decoding="async">

*Figure — Gerotor pump — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-24 (U.S. Government work, public domain).*


<img src="/figures/originals/thermostatic-bypass-fig6-41-easa-m15-10-2.jpg" alt="Typical thermostatic bypass valve" width="720" loading="lazy" decoding="async">

*Figure — Typical thermostatic bypass valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-41 (U.S. Government work, public domain).*


<img src="/figures/originals/filter-bypass-fig12-18-easa-m15-10-2.jpg" alt="Filter bypass valve" width="720" loading="lazy" decoding="async">

*Figure — Filter bypass valve — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-18 (U.S. Government work, public domain).*


<img src="/figures/originals/pressure-regulating-fig5-24-easa-m15-10-2.jpg" alt="Pressure-regulating and shutoff valve in on position" width="720" loading="lazy" decoding="async">

*Figure — Pressure-regulating and shutoff valve in on position — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-24 (U.S. Government work, public domain).*


<img src="/figures/originals/pressure-regulating-fig6-37-easa-m15-10-2.jpg" alt="Pressure regulating valve" width="720" loading="lazy" decoding="async">

*Figure — Pressure regulating valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-37 (U.S. Government work, public domain).*


**Chip detectors** — magnetic plugs that can be pulled and read, and on modern engines electrical detectors that signal the cockpit or the monitoring system — sit in the scavenge lines as the bearing-health sensors of sub-module 15.8. The **oil tank** carries quantity indication and a servicing regime of its own. Coolers carry bypasses against cold, thick oil. Each component's failure mode is written into the indication the crew and the engineer will see — low pressure, high temperature, a chip light, a falling quantity — which is why indication (15.14) and this system are studied as one subject in practice.

**On the ramp:** a filter bypass indication means the engine has been running on unfiltered oil. The task is the filter, the debris assessment and the manual's follow-up — in that order, before the next flight.

**Key terms:** *Bypass valve* — A valve that opens to let oil pass around a clogged filter, preferring unfiltered oil to no oil. *Impending-bypass indicator* — A visual or electrical warning that a filter is approaching bypass. *Gerotor pump* — A rotary pump of intermeshing rotors used for pressure and scavenge oil elements. *Pressure-regulating valve* — The valve that holds oil delivery pressure within limits across speed and temperature. *De-aerator* — A device in the tank that separates air from the returning scavenge oil.


---

## Lesson 10.3 — Oil Servicing, Quantity and Consumption

Servicing the oil system is a discipline of exact quantities and exact timing. Quantity is checked **within the window the manual specifies after shutdown** — because oil drains back and hides in the system as it cools, a tank read too late reads low and invites overfilling, and an overfilled tank vents its surplus overboard through the breather, painting the airframe and mimicking a leak. Servicing uses only the specified oil (sub-module 15.9), from sealed containers, recorded by quantity and brand — the record is what makes a later consumption calculation possible.

**Oil consumption** — litres per hour, computed from the servicing record — is one of the engine's vital signs: a step change points at seals, a breather fault or an internal leak, and every engine type has a maximum consumption limit beyond which the engine is not serviceable however well it runs. The engineer also services the system's consumables: filters at their intervals, chip detectors at theirs, and the magnetic plugs' findings recorded in the engine's history, not wiped into a rag.

**On the ramp:** write the uplift down, every time, to the half-litre. Consumption trends are built from those numbers — an unrecorded top-up is a hole in the engine's medical chart.

**Key terms:** *Oil quantity check window* — The period after shutdown within which the manual requires the oil quantity to be read for a true value. *Overfilling* — Adding oil beyond the tank's capacity, causing venting losses and false leak indications. *Oil consumption limit* — The maximum permitted rate of oil use, beyond which the engine is unserviceable. *Magnetic plug* — A removable plug with a magnet that collects ferrous debris for inspection. *Engine history record* — The accumulated record of an engine's servicing, findings and life, following it between aircraft.

---

## Lesson 10.4 — Oil System Faults and Their Indications

The fault vocabulary of the oil system is short and each word has a differential. **Low oil pressure**: failing pump, blocked suction, a regulating valve stuck, a major leak — or a genuinely empty tank; the response is shutdown and diagnosis, never a wait-and-see at power. **High oil temperature**: a cooler bypassing or blocked, low quantity, a failing bearing generating heat, or a scavenge problem flooding a chamber. **Falling quantity with normal pressures**: consumption through seals or breather, or an external leak — the cowling inspection usually answers it. **Chip light**: debris beyond the detector's threshold — the plug comes out and is read before anything else flies.

<img src="/figures/originals/analog-oil-fig10-13-easa-m15-10-4.jpg" alt="An analog oil pressure gauge is driven by a Bourdon tube…" width="720" loading="lazy" decoding="async">

*Figure — An analog oil pressure gauge is driven by a Bourdon tube… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-13 (U.S. Government work, public domain).*


Behind the vocabulary sits the principle that the oil system is both a servant and a witness: it keeps the bearings alive and reports their condition. The engineer who reads its indications as a system — pressure, temperature, quantity, debris together — localises faults to a subsystem and a component; the one who treats each gauge as a separate surprise replaces parts until the surprise stops, at the engine's expense.

**On the ramp:** on any oil-system defect, preserve the evidence first — filter, plug debris, oil sample — then troubleshoot. The system cleans up after itself quickly, and the evidence goes with it.

**Key terms:** *Low oil pressure* — An indication of pump failure, blockage, valve fault or oil loss, requiring shutdown and diagnosis. *Oil analysis* — The laboratory examination of an oil sample for wear metals and contamination, used in trend monitoring. *Scavenge failure* — Failure to remove oil from a sump, causing flooding, heat and smoke. *Oil temperature limit* — The maximum permitted oil temperature, protecting oil properties and bearing life. *Fault isolation* — The systematic narrowing of a defect to a subsystem and component from its indications.

**Licence bridge:** sub-module **15.10 Lubrication Systems** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Dry-sump system | A lubrication system in which oil is stored in a separate tank and scavenged from the sumps rather than held in them. |
| Pressure pump | The pump that delivers oil from the tank to the bearings and gears. |
| Scavenge pump | A pump, larger than the pressure supply, that returns oil from a sump to the tank. |
| Fuel-cooled oil cooler (FCOC) | A heat exchanger that cools the oil with the engine's fuel flow, warming the fuel in exchange. |
| Breather | The venting subsystem that controls sump and tank pressure and exhausts air while retaining oil. |
| Bypass valve | A valve that opens to let oil pass around a clogged filter, preferring unfiltered oil to no oil. |
| Impending-bypass indicator | A visual or electrical warning that a filter is approaching bypass. |
| Gerotor pump | A rotary pump of intermeshing rotors used for pressure and scavenge oil elements. |
| Pressure-regulating valve | The valve that holds oil delivery pressure within limits across speed and temperature. |
| De-aerator | A device in the tank that separates air from the returning scavenge oil. |
| Oil quantity check window | The period after shutdown within which the manual requires the oil quantity to be read for a true value. |
| Overfilling | Adding oil beyond the tank's capacity, causing venting losses and false leak indications. |
| Oil consumption limit | The maximum permitted rate of oil use, beyond which the engine is unserviceable. |
| Magnetic plug | A removable plug with a magnet that collects ferrous debris for inspection. |
| Engine history record | The accumulated record of an engine's servicing, findings and life, following it between aircraft. |
| Low oil pressure | An indication of pump failure, blockage, valve fault or oil loss, requiring shutdown and diagnosis. |
| Oil analysis | The laboratory examination of an oil sample for wear metals and contamination, used in trend monitoring. |
| Scavenge failure | Failure to remove oil from a sump, causing flooding, heat and smoke. |
| Oil temperature limit | The maximum permitted oil temperature, protecting oil properties and bearing life. |
| Fault isolation | The systematic narrowing of a defect to a subsystem and component from its indications. |
