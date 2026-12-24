# EASA One · Module 11 — Module 05: 11.4 Air Conditioning and Cabin Pressurisation (ATA 21)

*Sub-module 11.4 is the first of the great Level-3 systems for B1: the system that makes the cabin habitable at altitude. It is taught in the syllabus's own five parts — pressurisation, air supply, air conditioning, safety and warning devices, and the heating and ventilation of the piston aeroplane — and this module follows them one by one.*

---

## Lesson 5.1 — Pressurisation: Controllers, Outflow Valves and the Differential

Above roughly ten thousand feet the air is too thin to sustain an unacclimatised human for long, so the transport aeroplane carries its cabin atmosphere with it: the fuselage is sealed and air is pumped in faster than it is allowed to escape, holding the cabin at the pressure of a **cabin altitude** far below the aircraft's actual altitude. Sub-module 11.4(a) is the control of that difference. The quantity that rules everything is the **pressure differential** — cabin pressure minus ambient pressure — and every pressure vessel has a **maximum differential** beyond which structure, not comfort, is the limit.

<img src="/figures/originals/bellows-differential-fig10-12-easa-m11-5-1.jpg" alt="A bellows unit in a differential pressure gauge compares two different pressure values…" width="720" loading="lazy" decoding="async">

*Figure — A bellows unit in a differential pressure gauge compares two different pressure values… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-12 (U.S. Government work, public domain).*


<img src="/figures/originals/differential-pressure-fig5-36-easa-m11-5-1.jpg" alt="Differential pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Differential pressure gauge — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-36 (U.S. Government work, public domain).*


The system's working parts are few. Air supply (next lesson) delivers more air than the cabin needs; the **cabin pressure controller** disposes of the surplus by commanding the **outflow valve** — the large, modulating valve, usually at the rear of the pressure shell, whose opening sets the cabin's rate of climb and descent and its altitude. The controller works to a schedule: it knows the aircraft's altitude and the landing field elevation, and it flies the cabin between them at a comfortable rate, automatically, with manual control as backup. **Safety valves** (positive and negative pressure relief) stand guard outside the control loop: if the controller fails shut, the positive relief valve opens before the differential can endanger the shell; if the aircraft descends faster than air can enter, the negative relief valve prevents the outside pressure crushing the shell inward.

<img src="/figures/originals/safety-wiring-fig7-73-easa-m11-5-1.jpg" alt="Safety wiring attachment for plug connectors" width="720" loading="lazy" decoding="async">

*Figure — Safety wiring attachment for plug connectors — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 7-73 (U.S. Government work, public domain).*


<img src="/figures/originals/pneumatic-pressure-fig16-51-easa-m11-5-1.jpg" alt="A pressure controller for an all pneumatic cabin pressure control system" width="720" loading="lazy" decoding="async">

*Figure — A pressure controller for an all pneumatic cabin pressure control system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-51 (U.S. Government work, public domain).*


<img src="/figures/originals/regulator-outflow-fig16-54-easa-m11-5-1.jpg" alt="An all-pneumatic cabin pressure regulator and outflow valve" width="720" loading="lazy" decoding="async">

*Figure — An all-pneumatic cabin pressure regulator and outflow valve — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-54 (U.S. Government work, public domain).*


For the technician the system is a loop to be tested end to end: controller modes, outflow valve travel and indication, safety valve operation, and the leak rate of the shell itself — because a pressurisation fault is as often a leaking door seal or a failed check valve as it is a controller, and the manual's troubleshooting assumes you will prove which.

**On the ramp:** a cabin that will not pressurise is usually a hole, not a computer. Door seals, outflow valve sealing and check valves first — then the controller.

**Key terms:** *Cabin altitude* — The pressure altitude inside the cabin, held far below the aircraft's actual altitude by the pressurisation system. *Pressure differential* — The difference between cabin pressure and ambient pressure, limited structurally to a maximum value. *Outflow valve* — The modulating valve, commanded by the pressure controller, that controls the escape of air and so the cabin pressure. *Cabin pressure controller* — The unit that schedules cabin altitude against flight altitude and landing elevation, commanding the outflow valve. *Safety (relief) valve* — A valve that opens independently of the controller to prevent excessive positive or negative differential.


---

## Lesson 5.2 — Air Supply: Engine Bleed, APU and Ground Cart

Pressurisation begins with a supply of compressed air, and 11.4(b) — a turbine-only row, Level 3 for B1.1 — names its sources: **engine bleed air, the APU, and the ground cart**. On a turbine aeroplane the engines are flying compressors: air tapped from a compressor stage — **bleed air** — is hot and at high pressure, and it feeds not only air conditioning and pressurisation but wing anti-icing, engine starting and hydraulic reservoir pressurisation (the pneumatic system of Module 11.16 is this same air, organised). Bleed is regulated before use: pressure-regulating and shut-off valves control each engine's bleed, a **precooler** with fan air holds its temperature within limits, and check valves and crossbleed valves let one engine's air serve the whole aircraft when another's is shut down.

<img src="/figures/originals/air-bleed-fig2-13-easa-m11-5-2.jpg" alt="Air bleed principle" width="720" loading="lazy" decoding="async">

*Figure — Air bleed principle — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-13 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-20-easa-m11-5-2.jpg" alt="Air turbine starters are supplied by ground cart, APU, or another operating onboard engine" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starters are supplied by ground cart, APU, or another operating onboard engine — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-20 (U.S. Government work, public domain).*


The **APU** provides the same supply on the ground and, on many types, in flight up to a certified altitude — which is why the APU bleed is what air-conditions the cabin at the gate and starts the first engine. The third source never flies: the **ground cart (ground air supply)** connects at a ground air connector to supply conditioned or low-pressure air for ventilation and, with a high-pressure ground source, for engine starting. The three sources meet in a manifold philosophy the technician must hold in one picture, because a bleed fault is diagnosed by substituting sources: packs fed from the APU but not from an engine point at that engine's bleed regulation, not at the packs.

Bleed air's dangers are part of the lesson: ducts at several hundred degrees run through the wing and fuselage, so **overheat and leak detection** loops guard the duct runs, and a bleed leak is a fire and structural threat, not a nuisance. Duct insulation, clamp condition and detection-loop testing belong to this sub-module's maintenance world.

**On the ramp:** bleed ducts carry air hot enough to damage structure. A discoloured duct blanket or a warped clamp is a leak that has been announcing itself — read it that way.

**Key terms:** *Bleed air* — Hot, high-pressure air tapped from an engine compressor stage to power air systems. *Precooler* — A heat exchanger that uses fan air to hold bleed air temperature within limits. *Crossbleed valve* — A valve allowing one engine's bleed air to supply systems normally fed by another. *APU bleed* — Bleed air supplied by the auxiliary power unit, on the ground and within its certified flight envelope. *Bleed leak detection* — The sensing loops along bleed ducts that detect hot-air leaks and overheat.


---

## Lesson 5.3 — Air Conditioning: Air Cycle and Vapour Cycle Machines

Bleed air arrives hot; the cabin wants it cool, dry and at the right temperature zone by zone. Sub-module 11.4(c) covers the machines that do this. The transport aeroplane's standard is the **air cycle machine (ACM)** — the 'pack'. Bleed air is compressed, cooled in heat exchangers by ram air, and then expanded through a turbine; the expansion drops its temperature dramatically — below freezing if unchecked — and the turbine's work drives the compressor and fan on the same shaft. Water is extracted before the turbine so the pack does not ice itself solid, and a **pack flow control valve** meters how much air each pack delivers. Two or more packs give the redundancy the pressurisation schedule assumes.

<img src="/figures/originals/air-cycle-fig16-69-easa-m11-5-3.jpg" alt="The air cycle air conditioning system of a DC-10 transport category aircraft uses only one heat exchanger per ACM" width="720" loading="lazy" decoding="async">

*Figure — The air cycle air conditioning system of a DC-10 transport category aircraft uses only one heat exchanger per ACM — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-69 (U.S. Government work, public domain).*


<img src="/figures/originals/air-cycle-fig16-67-easa-m11-5-3.jpg" alt="A cutaway diagram of an air cycle machine. The main housing supports the single shaft to which the compressor and turbine are attached. Oil lubricates and cools the shaft bearings" width="720" loading="lazy" decoding="async">

*Figure — A cutaway diagram of an air cycle machine. The main housing supports the single shaft to which the compressor and turbine are attached. Oil lubricates and cools the shaft bearings — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-67 (U.S. Government work, public domain).*


The alternative machine is the **vapour cycle system** — a true refrigerator with compressor, condenser, expansion valve and evaporator, familiar from ground air conditioning. It equips aircraft without bleed air to spare — many piston and smaller types, and as supplementary cooling on some larger ones — and it carries its own maintenance world of refrigerant, compressor drives and charge limits. The syllabus places both machines in one row because the candidate must know which principle a given aircraft uses and what its failure looks like: an air cycle pack fails warm and dry; a vapour cycle system fails with the symptoms of any refrigeration plant.

<img src="/figures/originals/air-cycle-fig16-63-easa-m11-5-3.jpg" alt="The air cycle air conditioning system on a Boeing 737" width="720" loading="lazy" decoding="async">

*Figure — The air cycle air conditioning system on a Boeing 737 — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-63 (U.S. Government work, public domain).*


Downstream of the machines, the **distribution system** takes over: air enters a mix manifold, is trimmed hot or cold per zone by **temperature control** valves and zone controllers, and is delivered through ducts, risers and gaspers, while **recirculation fans** and filters return cabin air to the mix to reduce the bleed demand. **Humidity control** — mostly the management of too little moisture at altitude, and of condensation in the crown of the fuselage — completes the row's scope.

<img src="/figures/originals/temperature-control-fig16-71-easa-m11-5-3.jpg" alt="The temperature control system of a Boeing 777 combines the use of zone and duct temperature sensors with trim air modulating valves for each zone…" width="720" loading="lazy" decoding="async">

*Figure — The temperature control system of a Boeing 777 combines the use of zone and duct temperature sensors with trim air modulating valves for each zone… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-71 (U.S. Government work, public domain).*


**On the ramp:** condensation is the air conditioning system's signature on the structure. Chronic moisture in the crown means insulation holding water against frames — report the pattern, not just the drip.

**Key terms:** *Air cycle machine (pack)* — The unit that cools bleed air by compression, heat exchange and expansion through a turbine. *Vapour cycle system* — A refrigeration system using a compressor, condenser, expansion valve and evaporator to cool cabin air. *Water extractor* — The device that removes moisture from pack air before the turbine so the machine does not ice. *Temperature control* — The zone-by-zone regulation of delivered air temperature by trim valves and controllers. *Recirculation fan* — A fan returning filtered cabin air to the distribution system, reducing bleed air demand.


---

## Lesson 5.4 — Safety and Warning Devices; Heating and Ventilation on Piston Aeroplanes

Sub-module 11.4(d) collects the **protection and warning devices** of the pressurisation and air conditioning system: the guards that act when control fails. The pressure side has its safety valves (Lesson 5.1) and adds warning: a **cabin altitude warning** — horn and light — that sounds when the cabin climbs beyond its safe limit, telling the crew to don oxygen and descend; it is the last line between a slow pressurisation failure and hypoxia, and its test is a scheduled item, not a formality. The air conditioning side protects itself with **pack and duct overheat protection**, turbine overspeed and temperature limits, and the smoke and contamination procedures that treat the packs as a possible source of fumes in the cabin.

Then the syllabus turns to the other aeroplane. Sub-module 11.4(e) — **heating and ventilation on piston aeroplanes** — is required of A2, B1.2 and B3 and not of the turbine categories, because the light aeroplane has no bleed air and no pressure cabin. Its heat comes from where heat is available: the **exhaust heat exchanger**, in which cabin air is warmed passing over a shroud around the exhaust muff — a device whose failure mode is the lesson, since a cracked muff can feed **carbon monoxide** into the cabin, which is why exhaust shrouds are inspected and CO detectors carried. Alternatives are the **combustion heater** (a small petrol-fired furnace with its own fuel, ignition and overheat protection) and simple **ventilation** — ram-air inlets, vents and demisting — sized to keep the windscreen clear and the crew functional rather than comfortable.

The pairing of (d) and (e) in one lesson is deliberate: the examination expects the candidate to hold both worlds — the pressurised turbine cabin with its warnings, and the unpressurised piston cabin with its exhaust heat and its carbon monoxide — and not to import the systems of one into the other.

**On the ramp:** on a piston aeroplane, treat every exhaust shroud crack as a cabin-air defect, not an exhaust defect. Carbon monoxide is odourless; the inspection is the only warning the crew will get.

**Key terms:** *Cabin altitude warning* — The horn and warning that alert the crew when cabin altitude exceeds its safe limit. *Exhaust heat exchanger* — A shroud around the exhaust muff over which cabin air passes to be heated on piston aeroplanes. *Carbon monoxide* — The odourless, toxic gas that a cracked exhaust heater can admit to the cabin. *Combustion heater* — A fuel-fired cabin heater with its own ignition and overheat protection, used on some piston aeroplanes. *Demisting* — The direction of warm air over the inside of the windscreen to keep it clear of condensation.

**Licence bridge:** — **Sub-module 11.4, Air conditioning and cabin pressurisation (ATA 21)** — (a) Pressurisation at **Level 1 for A1 and A2, Level 3 for B1.1, B1.2 and B1.E, not required for B3**; (b) Air supply at **Level 1 for A1 and Level 3 for B1.1 only**; (c) Air conditioning at **Level 1 for A1 and Level 3 for B1.1 only**; (d) Safety and warning devices at **Level 1 for A1 and A2, Level 3 for B1.1, B1.2 and B1.E, not required for B3**; (e) Heating and ventilation system at **Level 1 for A2 and B3, Level 3 for B1.2 and B1.E, not required for A1 and B1.1**. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Cabin altitude | The pressure altitude inside the cabin, held far below the aircraft's actual altitude by the pressurisation system |
| Pressure differential | The difference between cabin pressure and ambient pressure, limited structurally to a maximum value |
| Outflow valve | The modulating valve, commanded by the pressure controller, that controls the escape of air and so the cabin pressure |
| Cabin pressure controller | The unit that schedules cabin altitude against flight altitude and landing elevation, commanding the outflow valve |
| Safety (relief) valve | A valve that opens independently of the controller to prevent excessive positive or negative differential |
| Bleed air | Hot, high-pressure air tapped from an engine compressor stage to power air systems |
| Precooler | A heat exchanger that uses fan air to hold bleed air temperature within limits |
| Crossbleed valve | A valve allowing one engine's bleed air to supply systems normally fed by another |
| APU bleed | Bleed air supplied by the auxiliary power unit, on the ground and within its certified flight envelope |
| Bleed leak detection | The sensing loops along bleed ducts that detect hot-air leaks and overheat |
| Air cycle machine (pack) | The unit that cools bleed air by compression, heat exchange and expansion through a turbine |
| Vapour cycle system | A refrigeration system using a compressor, condenser, expansion valve and evaporator to cool cabin air |
| Water extractor | The device that removes moisture from pack air before the turbine so the machine does not ice |
| Temperature control | The zone-by-zone regulation of delivered air temperature by trim valves and controllers |
| Recirculation fan | A fan returning filtered cabin air to the distribution system, reducing bleed air demand |
| Cabin altitude warning | The horn and warning that alert the crew when cabin altitude exceeds its safe limit |
| Exhaust heat exchanger | A shroud around the exhaust muff over which cabin air passes to be heated on piston aeroplanes |
| Carbon monoxide | The odourless, toxic gas that a cracked exhaust heater can admit to the cabin |
| Combustion heater | A fuel-fired cabin heater with its own ignition and overheat protection, used on some piston aeroplanes |
| Demisting | The direction of warm air over the inside of the windscreen to keep it clear of condensation |
