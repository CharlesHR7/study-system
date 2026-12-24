# EASA One · Module 14 — Module 1: 14.1(a) Turbine Engines (Level 1)

*This module teaches 14.1(a) Turbine Engines (Level 1) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 1.1 — Energy, the Brayton Cycle and the Laws Behind the Jet

A gas turbine is a machine for turning the chemical energy of fuel into the kinetic energy of a fast jet — and, through a shaft, into mechanical work. Two forms of energy frame the whole subject: **potential energy**, stored by position, pressure or chemistry, and **kinetic energy**, the energy of motion. The turbine trades the first for the second in a continuous flow: air is compressed, fuel is burned in it, and the hot, expanding gas is accelerated out of the back. Newton's laws describe what comes out: the engine throws mass backwards, and the reaction — the third law — throws the aircraft forwards; the second law prices the exchange, because the thrust produced depends on how much air is accelerated and by how much.

<img src="/figures/originals/kinetic-energy-fig5-3-easa-m14-1-1.jpg" alt="Kinetic energy (Airbus A380 taking off)" width="720" loading="lazy" decoding="async">

*Figure — Kinetic energy (Airbus A380 taking off) — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-3 (U.S. Government work, public domain).*


The thermodynamic script of that exchange is the **Brayton cycle**: compression, constant-pressure heat addition, expansion, and exhaust — four processes happening continuously and simultaneously in different parts of the same engine, unlike the piston engine's four strokes taking turns in one cylinder. Bernoulli's principle and the gas laws fill in the details the examiner loves: where the duct narrows and velocity rises, static pressure falls; compress the gas and its temperature rises with its pressure, which is why compressor delivery air is hot before any fuel is burned. The performance vocabulary sits on top of this physics: **thrust**, **specific fuel consumption** — fuel burned per unit of thrust per hour — and the efficiencies that compare the energy in the fuel with the useful work that comes out.

**On the ramp:** you will never be asked to overhaul a turbine as a B2 — but when an EGT reads high or an N1 will not stabilise, this cycle is what is misbehaving. The physics is the fault-isolation map.

**Key terms:** *Brayton cycle* — The continuous thermodynamic cycle of the gas turbine: compression, constant-pressure combustion, expansion through the turbine, and exhaust. *Potential energy* — Energy stored by position, pressure or chemical state, available to be converted into work. *Kinetic energy* — The energy of motion — in the jet engine, the energy of the accelerated exhaust stream that produces thrust. *Specific fuel consumption (SFC)* — The fuel flow required to produce a unit of thrust (or power) for one hour; the standard measure of engine economy. *Thrust* — The forward force produced by accelerating air and exhaust gas rearwards, the reaction described by Newton's third law.


---

## Lesson 1.2 — The Engine Family: Turbojet, Turbofan, Turboshaft, Turboprop

All gas turbines share the same core — compressor, combustor, turbine — and differ in what the turbine's work is spent on. The **turbojet** spends almost all of it on the jet itself: simple, light, and thirsty, at its best at high speed. The **turbofan** adds a large fan at the front, driven by the core, which accelerates a much greater mass of air by a smaller amount around the outside of the core; for the same thrust it burns less fuel and makes less noise, which is why every modern airliner engine is a high-bypass turbofan. The number that classifies it is the **bypass ratio** — the mass of air passing around the core divided by the mass passing through it: ratios above about five are high bypass, the fan producing most of the thrust.

The shaft engines spend the turbine's work on a shaft instead of a jet. The **turboshaft** drives a helicopter rotor through a gearbox, its exhaust contributing little thrust. The **turboprop** drives a propeller — through a reduction gearbox, because the turbine spins far faster than any propeller can — and keeps a small jet contribution besides. For the avionics engineer the family matters because each member carries its own indication and control dialect: fan speed N1 is the thrust reference on the turbofan, torque and gas-generator speed rule the turboprop, and the turboshaft answers to its free-turbine speed and torque.

**On the ramp:** read the engine's nameplate data the way you read a wiring diagram title block: the type of engine tells you, before any manual is opened, which parameters will be primary on its instruments.

**Key terms:** *Turbojet* — A gas turbine in which the exhaust jet alone produces the thrust. *Turbofan* — A gas turbine with a ducted fan that bypasses air around the core, producing most of the thrust on modern engines. *Bypass ratio* — The ratio of the air mass flowing around the core to the air mass flowing through it. *Turboshaft* — A gas turbine whose turbine work is taken out as shaft power, typically to drive a helicopter rotor. *Turboprop* — A gas turbine driving a propeller through a reduction gearbox, with a small additional jet thrust.

---

## Lesson 1.3 — Constructional Arrangement: Intake, Compressor, Combustor, Turbine, Exhaust

Walk the engine from front to back, as the air does. The **intake** slows and straightens the incoming air and delivers it to the compressor at a pressure and uniformity the compressor can accept. The **compressor** — **axial**, a drum of many blade rows each adding a small pressure rise, or **centrifugal**, an impeller slinging air outward into a diffuser, or a combination — raises the air's pressure many times over. In the **combustion section** fuel is sprayed into that high-pressure air and burned continuously; only part of the air takes part in combustion, the rest cooling the liner and diluting the gas to a temperature the turbine can survive.

<img src="/figures/originals/centrifugal-compressor-fig1-46-easa-m14-1-3.jpg" alt="(A) Components of a centrifugal-flow compressor. (B) Air outlet elbow with turning vanes for reducing air pressure losses. (C) Components of a double-entry centrifugal-flow compressor" width="720" loading="lazy" decoding="async">

*Figure — (A) Components of a centrifugal-flow compressor. (B) Air outlet elbow with turning vanes for reducing air pressure losses. (C) Components of a double-entry centrifugal-flow compressor — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-46 (U.S. Government work, public domain).*


<img src="/figures/originals/axial-compressor-fig1-48-easa-m14-1-3.jpg" alt="Rotor and stator elements of a typical axial-flow compressor" width="720" loading="lazy" decoding="async">

*Figure — Rotor and stator elements of a typical axial-flow compressor — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-48 (U.S. Government work, public domain).*


The **turbine section** extracts work from the hot gas through nozzle guide vanes and rotating blade rows: first to drive the compressor on the same shaft — a spool — and, on multi-spool engines, through further shafts to the fan or the output. What remains leaves through the **exhaust section**, which shapes the jet; a **thrust reverser** can be fitted to redirect fan or exhaust flow forwards for landing braking. Around this gas path sits the machinery the syllabus names with it: the **accessory gearbox**, driven from a spool, carrying the fuel pump, oil pumps, generator and starter; and the **bearings and seals** that support the spools and keep oil and gas each in its own place.

<img src="/figures/originals/thrust-reverser-fig3-49-easa-m14-1-3.jpg" alt="Components of a thrust reverser system" width="720" loading="lazy" decoding="async">

*Figure — Components of a thrust reverser system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 3-49 (U.S. Government work, public domain).*


**On the ramp:** most engine sensors you will ever touch live on this walk: EGT probes in the exhaust or turbine, speed probes at the spools, pressure tappings at compressor delivery. Learn the arrangement and the sensor map explains itself.

**Key terms:** *Axial compressor* — A compressor of successive rows of rotating and stationary blades, each stage adding a modest pressure rise along the axis. *Centrifugal compressor* — A compressor in which an impeller accelerates air outward and a diffuser converts velocity into pressure. *Combustion section* — The part of the engine where fuel is burned continuously in compressed air, raising the gas temperature before the turbine. *Accessory gearbox* — The gearbox, driven from an engine spool, that drives the fuel and oil pumps, generator, starter and other accessories. *Thrust reverser* — A device that redirects fan or exhaust flow forwards to provide braking force after landing.


---

## Lesson 1.4 — Engine Systems at Level 1: Lubrication, Fuel, Bearings and Seals

Two fluid systems keep the turbine alive, and the syllabus asks for them at familiarisation level. The **lubrication system** delivers oil to the bearings and gearbox, scavenges it back through filters, cools it — often in a fuel-cooled oil cooler, so the two systems help each other — and breathes its tanks and bearing chambers so seals can work. Its health signals are exactly the ones Module 14.2 will teach you to read: oil pressure, oil temperature and quantity, and the debris warnings of chip detectors watching for bearing metal in the scavenge oil.

<img src="/figures/originals/chip-detector-fig6-44-easa-m14-1-4.jpg" alt="Chip detector" width="720" loading="lazy" decoding="async">

*Figure — Chip detector — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-44 (U.S. Government work, public domain).*


The **fuel system** on the engine meters what the combustor receives: from the airframe's boost pumps through the engine-driven pump, filters and the fuel control unit — hydromechanical on older engines, a FADEC's metering valve on modern ones — to the fuel nozzles that atomise it into the combustor. Engine **fuels** are kerosene-type turbine fuels, chosen for energy content, low-temperature behaviour and cleanliness. Bearings — ball and roller types in the spool supports — and **seals**, labyrinth and carbon among them, close the arrangement: they carry the rotating assembly and police the boundary between the oil system and the gas path, and their slow failure is written in oil consumption and vibration long before it is written in anything louder.

<img src="/figures/originals/fuel-control-fig2-49-easa-m14-1-4.jpg" alt="Fuel control assembly schematic — hydromechanical/electronic" width="720" loading="lazy" decoding="async">

*Figure — Fuel control assembly schematic — hydromechanical/electronic — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-49 (U.S. Government work, public domain).*


<img src="/figures/originals/turbine-main-fig1-76-easa-m14-1-4.jpg" alt="Types of main bearings used for gas turbine rotor support" width="720" loading="lazy" decoding="async">

*Figure — Types of main bearings used for gas turbine rotor support — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-76 (U.S. Government work, public domain).*


**On the ramp:** a chip-detector warning or a creeping oil consumption trend is the lubrication system reporting in the only language it has. The B2 who can read those reports is doing propulsion work, whatever the privilege chart says.

**Key terms:** *Lubrication system* — The engine system that delivers oil to bearings and gears, scavenges, filters and cools it, and vents the bearing chambers. *Chip detector* — A magnetic plug or sensor in the oil system that collects ferrous debris and signals bearing or gear wear. *Fuel control unit* — The unit that meters fuel flow to the combustors in response to the power lever and engine conditions — hydromechanical, or a metering stage under FADEC control. *Labyrinth seal* — A non-contact seal of successive restrictions that limits leakage along a rotating shaft. *Turbine fuel* — Kerosene-type fuel used by gas turbine engines, specified for energy content, freezing point and cleanliness.

**Licence bridge:** sub-module **14.1(a) Turbine engines** is examined at **Level 1** for **Category B2** (familiarisation — the level of this module of the course). The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 1 Glossary

| Term | Meaning |
|---|---|
| Brayton cycle | The continuous thermodynamic cycle of the gas turbine: compression, constant-pressure combustion, expansion through the turbine, and exhaust. |
| Potential energy | Energy stored by position, pressure or chemical state, available to be converted into work. |
| Kinetic energy | The energy of motion — in the jet engine, the energy of the accelerated exhaust stream that produces thrust. |
| Specific fuel consumption (SFC) | The fuel flow required to produce a unit of thrust (or power) for one hour; the standard measure of engine economy. |
| Thrust | The forward force produced by accelerating air and exhaust gas rearwards, the reaction described by Newton's third law. |
| Turbojet | A gas turbine in which the exhaust jet alone produces the thrust. |
| Turbofan | A gas turbine with a ducted fan that bypasses air around the core, producing most of the thrust on modern engines. |
| Bypass ratio | The ratio of the air mass flowing around the core to the air mass flowing through it. |
| Turboshaft | A gas turbine whose turbine work is taken out as shaft power, typically to drive a helicopter rotor. |
| Turboprop | A gas turbine driving a propeller through a reduction gearbox, with a small additional jet thrust. |
| Axial compressor | A compressor of successive rows of rotating and stationary blades, each stage adding a modest pressure rise along the axis. |
| Centrifugal compressor | A compressor in which an impeller accelerates air outward and a diffuser converts velocity into pressure. |
| Combustion section | The part of the engine where fuel is burned continuously in compressed air, raising the gas temperature before the turbine. |
| Accessory gearbox | The gearbox, driven from an engine spool, that drives the fuel and oil pumps, generator, starter and other accessories. |
| Thrust reverser | A device that redirects fan or exhaust flow forwards to provide braking force after landing. |
| Lubrication system | The engine system that delivers oil to bearings and gears, scavenges, filters and cools it, and vents the bearing chambers. |
| Chip detector | A magnetic plug or sensor in the oil system that collects ferrous debris and signals bearing or gear wear. |
| Fuel control unit | The unit that meters fuel flow to the combustors in response to the power lever and engine conditions — hydromechanical, or a metering stage under FADEC control. |
| Labyrinth seal | A non-contact seal of successive restrictions that limits leakage along a rotating shaft. |
| Turbine fuel | Kerosene-type fuel used by gas turbine engines, specified for energy content, freezing point and cleanliness. |
