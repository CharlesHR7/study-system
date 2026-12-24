# EASA One · Module 15 — Module 1: 15.1 Fundamentals

*This module teaches 15.1 Fundamentals of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 1.1 — Energy, Newton's Laws and the Brayton Cycle

A gas turbine is a machine for converting the chemical energy of fuel first into the energy of a hot, high-pressure gas and then into useful work. Two forms of energy frame the subject: **potential energy**, stored by position, pressure or chemistry, and **kinetic energy**, the energy of motion. **Newton's laws** describe the exchange: the engine accelerates a mass of air and gas rearwards, and the reaction — the third law — drives the aircraft forwards; the second law prices it, because thrust depends on the mass flow and on how much its velocity is increased. Force, work, power, energy, velocity and acceleration are one family of ideas, and the examiner expects you to move between them without hesitation.

<img src="/figures/originals/kinetic-energy-fig5-3-easa-m15-1-1.jpg" alt="Kinetic energy (Airbus A380 taking off)" width="720" loading="lazy" decoding="async">

*Figure — Kinetic energy (Airbus A380 taking off) — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-3 (U.S. Government work, public domain).*


The thermodynamic script is the **Brayton cycle**: compression, heat addition at (nearly) constant pressure, expansion, and exhaust. Unlike the piston engine, whose four processes take turns in one cylinder, the gas turbine performs all four **continuously and simultaneously**, each in its own part of the engine — which is why it is sometimes called the continuous combustion engine. Compressing the air raises its pressure and temperature before any fuel is burned; burning fuel at constant pressure raises temperature and volume enormously; expansion through the turbine and the exhaust nozzle converts that energy into shaft work and jet velocity.

**On the ramp:** every engine defect you will ever chase is this cycle misbehaving somewhere — a pressure too low, a temperature too high, a flow disturbed. Learn the cycle as a map of where things can go wrong.

**Key terms:** *Brayton cycle* — The continuous thermodynamic cycle of the gas turbine: compression, constant-pressure combustion, expansion through the turbine, and exhaust. *Potential energy* — Energy stored by position, pressure or chemical state, available to be converted into work. *Kinetic energy* — The energy of motion — in the jet engine, the energy of the accelerated exhaust stream that produces thrust. *Newton's third law* — For every action there is an equal and opposite reaction — the principle by which accelerating gas rearwards produces forward thrust. *Thrust* — The forward force produced by accelerating air and exhaust gas rearwards.


---

## Lesson 1.2 — The Engine Family: Turbojet, Turbofan, Turboshaft, Turboprop

All gas turbines share the same core — compressor, combustor, turbine — and differ in what the turbine's work is spent on. The **turbojet** spends almost all of it on the jet itself: simple and light, at its best at high speed, and thirsty at low speed. The **turbofan** adds a large fan at the front, driven by the core, which accelerates a much greater mass of air by a smaller amount around the outside of the core; the **bypass ratio** — bypass mass flow divided by core mass flow — classifies it, and high-bypass fans produce most of their thrust from the fan stream, burning less fuel and making less noise.

The shaft engines spend the turbine's work on a shaft. The **turboshaft** drives a helicopter rotor through a gearbox, its exhaust contributing little thrust. The **turboprop** drives a propeller through a reduction gearbox, because the turbine spins far faster than any propeller can. The newest family member in the syllabus is the **geared turbofan**, which puts a reduction gearbox between the fan and its turbine so each can run at its own best speed — the construction that sub-module 15.15 studies in depth. Know each member's arrangement and operation: what drives what, and where the power comes out.

**On the ramp:** read the engine's data plate the way you read a wiring diagram title block: the type of engine tells you, before any manual is opened, which parameters will be primary on its instruments — N1 for the fan engine, torque for the shaft engines.

**Key terms:** *Turbojet* — A gas turbine in which the exhaust jet alone produces the thrust. *Turbofan* — A gas turbine with a ducted fan that bypasses air around the core, producing most of the thrust on modern engines. *Bypass ratio* — The ratio of the air mass flowing around the core to the air mass flowing through it. *Turboshaft* — A gas turbine whose turbine work is taken out as shaft power, typically to drive a helicopter rotor. *Geared turbofan* — A turbofan whose fan is driven through a reduction gearbox, letting the fan and its turbine each run at their optimum speed.

---

## Lesson 1.3 — Constructional Arrangement: The Gas Path Walk

Walk the engine from front to back, as the air does. The **inlet** delivers air to the **compressor** — axial, centrifugal, or a combination — which raises its pressure many times over, stage by stage. In the **combustion section**, fuel is sprayed into that high-pressure air and burned continuously; only part of the air takes part in combustion, the rest cooling the liner and diluting the gas to a temperature the turbine can survive. The **turbine** extracts work from the hot gas: first to drive the compressor on the same shaft — a **spool** — and, on multi-spool engines, through further concentric shafts to the fan or the output shaft.

<img src="/figures/originals/dual-rotor-fig1-71-easa-m15-1-3.jpg" alt="Dual-rotor turbine for split-spool compressor" width="720" loading="lazy" decoding="async">

*Figure — Dual-rotor turbine for split-spool compressor — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-71 (U.S. Government work, public domain).*


What remains of the gas leaves through the **exhaust**, which shapes the jet. Around this gas path sits the machinery that serves it: the **accessory gearbox**, driven from a spool, carrying the fuel and oil pumps, the generator and the starter; the bearings that support the spools; and the cases and ducts that contain the whole. Two-spool and three-spool arrangements exist because the fan, the intermediate compressor and the high-pressure compressor each have a different optimum speed — separate spools let each run near its own.

**On the ramp:** most of your engine work lives on this walk: probes in the gas path, pumps on the gearbox, harnesses across the cases. Learn the arrangement once and every engine type you meet afterwards is a variation, not a stranger.

**Key terms:** *Spool* — A compressor and the turbine that drives it, joined by a shaft, rotating as one assembly. *Compressor* — The engine section that raises the pressure of the incoming air before combustion. *Combustion section* — The part of the engine where fuel is burned continuously in compressed air, raising the gas temperature before the turbine. *Turbine* — The engine section that extracts work from the hot gas to drive the compressor and the accessories or output shaft. *Accessory gearbox* — The gearbox, driven from an engine spool, that drives the fuel and oil pumps, generator, starter and other accessories.


---

## Lesson 1.4 — Force, Work, Power: The Quantities Behind the Cycle

The syllabus names the family explicitly: **force, work, power, energy, velocity and acceleration**, and their relationships. Work is force multiplied by the distance through which it acts; power is the rate of doing work — work divided by time; energy is the capacity to do work, and it changes form but is never created or destroyed. In the engine these become concrete: the turbine does work on the compressor; the fan does work on the bypass air; the jet carries kinetic energy away, and only the part of that energy that appears as thrust acting through the aircraft's speed is useful propulsive work.

Acceleration ties the family to Newton's second law — force equals mass multiplied by acceleration — which is why the thrust equation is written in terms of mass flow and velocity change. A candidate who can move fluently between these quantities can follow every performance idea in sub-module 15.2 — thrust horsepower, specific fuel consumption, efficiencies — because all of them are this same family wearing working clothes.

**On the ramp:** when a manual quotes a limit, it quotes one of these quantities — a torque, a power, a temperature that stands for energy. Knowing what the number *is* tells you what exceeding it would *do*.

**Key terms:** *Work* — Force multiplied by the distance through which it acts. *Power* — The rate of doing work — work divided by the time taken. *Energy* — The capacity to do work, existing as potential, kinetic, thermal and chemical forms that convert into one another. *Acceleration* — The rate of change of velocity, linked to force by Newton's second law: force equals mass multiplied by acceleration. *Mass flow* — The mass of air (or gas) passing a point in the engine per unit time, the quantity at the heart of the thrust equation.

**Licence bridge:** sub-module **15.1 Fundamentals** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 1 Glossary

| Term | Meaning |
|---|---|
| Brayton cycle | The continuous thermodynamic cycle of the gas turbine: compression, constant-pressure combustion, expansion through the turbine, and exhaust. |
| Potential energy | Energy stored by position, pressure or chemical state, available to be converted into work. |
| Kinetic energy | The energy of motion — in the jet engine, the energy of the accelerated exhaust stream that produces thrust. |
| Newton's third law | For every action there is an equal and opposite reaction — the principle by which accelerating gas rearwards produces forward thrust. |
| Thrust | The forward force produced by accelerating air and exhaust gas rearwards. |
| Turbojet | A gas turbine in which the exhaust jet alone produces the thrust. |
| Turbofan | A gas turbine with a ducted fan that bypasses air around the core, producing most of the thrust on modern engines. |
| Bypass ratio | The ratio of the air mass flowing around the core to the air mass flowing through it. |
| Turboshaft | A gas turbine whose turbine work is taken out as shaft power, typically to drive a helicopter rotor. |
| Geared turbofan | A turbofan whose fan is driven through a reduction gearbox, letting the fan and its turbine each run at their optimum speed. |
| Spool | A compressor and the turbine that drives it, joined by a shaft, rotating as one assembly. |
| Compressor | The engine section that raises the pressure of the incoming air before combustion. |
| Combustion section | The part of the engine where fuel is burned continuously in compressed air, raising the gas temperature before the turbine. |
| Turbine | The engine section that extracts work from the hot gas to drive the compressor and the accessories or output shaft. |
| Accessory gearbox | The gearbox, driven from an engine spool, that drives the fuel and oil pumps, generator, starter and other accessories. |
| Work | Force multiplied by the distance through which it acts. |
| Power | The rate of doing work — work divided by the time taken. |
| Energy | The capacity to do work, existing as potential, kinetic, thermal and chemical forms that convert into one another. |
| Acceleration | The rate of change of velocity, linked to force by Newton's second law: force equals mass multiplied by acceleration. |
| Mass flow | The mass of air (or gas) passing a point in the engine per unit time, the quantity at the heart of the thrust equation. |
