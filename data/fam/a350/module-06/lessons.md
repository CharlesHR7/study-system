# FAM One · A350 — Module 6: Fuel & Inerting

*Familiarization level. Fuel is the heaviest thing the A350 carries and the system that moves it touches almost every transit: refuelling, quantity checks, water drains and pump indications. This module follows the A350 Technical Training Manual's ATA 28 (Fuel) and ATA 47 (Inert Gas System) chapters: tanks and venting, quantity management, engine and APU feed, refuel/defuel/transfer and jettison, and the inerting system that keeps tank vapour safer.*

*Start-from-zero brief: an aircraft fuel system does four jobs — store fuel without leaking or building up pressure, measure how much is on board, push it to the engines and the APU in the right order, and let ground crews add, remove or move it safely. On the A350 most of that work is supervised by one management system, the FQMS, and a fifth job sits quietly on top: an inert gas system feeds nitrogen-rich air into the tanks to keep the oxygen level in the vapour space down.*

---

## Lesson 6.1 — Tanks, Venting and Water Drainage

The A350 stores fuel in **three tanks: the left wing tank, the center tank and the right wing tank**, and these feed the engines and the APU. The center tank is not one open space — it has **three cells: a left cell in the inner part of the left wing, a mid cell in the center wing box, and a right cell in the inner part of the right wing**. Wing fuel is deliberately the **last fuel used**, because keeping weight out in the wings relieves wing bending. At each wingtip there is also a **vent/surge tank** that collects fuel pushed outward during manoeuvres or by a refuelling overflow, so it is not lost overboard. Every tank has **manhole access panels**.

Inside each wing tank, a **collector box** keeps fuel gathered around the engine feed pump inlets during manoeuvres; **clack valves** let fuel into the box but stop it flowing back out. Tanks must also breathe: the **venting system keeps tank air pressure close to the outside pressure** so a large pressure difference cannot damage the structure. The tanks connect by vent pipes to the vent/surge tanks, and each vent/surge tank opens to the atmosphere through a **NACA intake fitted with a flame arrestor**, which stops an external flame propagating into the vent system and helps prevent ice forming. Overpressure protectors with a frangible disc give a last-resort relief path.

Water is the uninvited guest. It arrives by condensation and in the uploaded fuel itself, and collected water can make quantity probes read incorrectly and contaminate the system, so **each tank has one or more water drain valves** and draining is a scheduled, periodic task. The manual describes three types: **direct** valves (used on the vent/surge tanks), **remote direct** valves (used on the center tank, worked through a remote inlet because of their extension tubes), and **indirect** valves (which draw water from the wing collector box through a pipe from the tank's lowest point).

**On the ramp:** water draining is a transit habit, not a formality — the drain valve type tells you which tank you are under. And treat the vent/surge area with respect: fuel found where only vapour should be is a finding, not a wipe-and-go.

**Key terms:** *Collector box* — part of the wing tank that keeps fuel around the feed pump inlets. *Clack valve* — one-way valve that lets fuel into the collector box and stops it leaving. *Vent/surge tank* — wingtip tank that catches fuel from manoeuvres or overflow. *Flame arrestor* — device in the NACA intake that stops flame entering the vent system.

---

## Lesson 6.2 — Fuel Quantity and Management: the FQMS

The **Fuel Quantity Management System (FQMS)** is the brain of ATA 28. It supplies the aircraft with **fuel quantity data, pump and valve commands, and monitoring — including control of refuelling, defuelling, transfers and jettison, plus BITE**. Its hardware is in-tank equipment, **three Tank Wall Data Concentrators (TWDCs) — one per tank**, an **Integrated Refuel Panel (IRP)**, and FQMS software hosted in **four CPIOMs**.

In the tanks, **capacitance probes measure the height of fuel** at their locations, and the fuel applications turn those heights into tank volumes — using attitude data from the ADIRS. **Probe Dual Temperature (PDT) units** measure fuel temperature where they are immersed and fuel height where they are not fully immersed; the temperatures let the system work out fuel **density and permittivity** in each tank, which is how a height becomes a mass. **Fuel Properties Measurement Units (FPMUs)** on the refuel gallery measure the density, permittivity and temperature of fuel **as it is uploaded**. Separate **point level sensors** detect the presence or absence of fuel at a set level, independently of the CPIOM software — they guard overflow and validate critical levels such as low level and the minimum needed for an ETOPS diversion.

Each TWDC energizes and reads its tank's probes, PDTs, FPMUs and level sensors, and passes digital data to the CPIOM applications and to the IRP. As a maintenance back-up, each TWDC can also calculate its tank quantity on its own; that function is the **Ground Fuel Level Indication (GFLI)**, shown only on the IRP, with **lower accuracy** than the CPIOM calculation, and used for dispatch under MMEL provisions. The **IRP itself sits on the lower side of the aft belly fairing**, is energized and lit when its access door is open, and shows each tank quantity and the total fuel on board.

**On the ramp:** the IRP is your window during fuelling — but know which number you are looking at. A GFLI quantity is a back-up with lower accuracy, not the same quality of figure as the normal CPIOM one.

**Key terms:** *FQMS* — Fuel Quantity Management System, the fuel system's managing computer function. *TWDC* — Tank Wall Data Concentrator, one per tank, reading the in-tank sensors. *PDT* — Probe Dual Temperature unit, sensing fuel temperature and height. *GFLI* — Ground Fuel Level Indication, the TWDC back-up quantity shown on the IRP. *IRP* — Integrated Refuel Panel on the aft belly fairing.

---

## Lesson 6.3 — Engine Feed and APU Feed

The engine feed system takes fuel from the collector boxes to the engines. It has an **engine feed gallery, two center-tank pumps, two wing-tank main pumps and two wing-tank standby pumps (one of each per wing), two low-pressure shut-off valves and two crossfeed valves**. Pumps pressurize the fuel and send it through the low-pressure shut-off valves; the **crossfeed lets any left or right pump feed either engine**. Each pump has its own **pressure switch** for monitoring. **Water-scavenge jet pumps**, driven by motive flow from the related feed pump, pick up water from the tank bottoms and send the fuel/water mixture to the engine feed pump inlet, so water does not collect.

Control is a mix of manual and automatic, and the differences matter. The **center-tank pumps are normally controlled by the FQMS** (with a manual override), and they deliver **more pressure than the wing pumps, so center fuel is used first** — one center pump can hold enough pressure and flow for both engines when the crossfeed is open. During take-off and landing the FQMS **stops the center pumps automatically**, so that in those critical phases the engines are fed from the wing tanks and any center-tank contamination cannot reach both engines at once. The wing **main pumps are manual only** — there is no automatic control. The wing **standby pumps** run when their pushbutton is on and the related main pump is off or sensed at low pressure; they also run **automatically for a five-minute test** in the pre-flight/taxi-out phases to prove the pump, its pressure switch and its control circuit, and to clear collected water. The **low-pressure shut-off valve** isolates each engine at shutdown or in an emergency such as fire: it opens with the engine master switch on, closes with it off, the FIRE pushbutton overrides it closed — and, a classic exam trap, **with the aircraft electrically de-energized the valve goes to its open fail-safe position**.

The APU drinks from the same gallery. The APU feed system has a **shrouded feed pipe, an APU fuel pump, an isolation valve, a low-pressure valve and a drain and vent valve**. Normally fuel comes from the **left side of the engine feed gallery**; the **DC APU pump** — the pump that also makes a battery start of the APU possible — provides the pressure, topped up by the engine feed pumps if needed. Two wires run alongside the feed line: if a wire is broken, the system assumes the line is damaged, **closes both APU valves and stops the pump**. A drain from the pipe shroud to the drain mast lets maintenance check for leaks.

**On the ramp:** pump logic is where the A350 fuel system rewards attention — center first, wings last, standby pumps that test themselves before flight. A standby pump running on the ground for a few minutes in the pre-flight phase is the system working as designed, not a defect.

**Key terms:** *Crossfeed valve* — valve letting either side's pumps feed either engine. *Low-pressure shut-off valve* — valve isolating an engine from the feed supply. *Water-scavenge jet pump* — jet pump clearing water from tank bottoms using feed-pump motive flow. *Standby pump* — wing pump that takes over if the main pump is off or low pressure.

---

## Lesson 6.4 — Refuel, Defuel, Transfer and Jettison

With a pressure refuel source connected, the A350 can be refuelled **automatically under full FQMS control, or manually by an operator with FQMS protections still active**. In automatic refuelling the FQMS drives the inlet valves and closes them when the required quantity is reached, and it protects the operation against **high level, vent/surge tank overflow and lateral imbalance**. Defuelling is manual, in two flavours: **pressure defuel**, using the aircraft's own pumps to push fuel out, and **suction defuel**, using an external device to draw it out. Manual transfers between tanks are also possible — including, in flight, a **gravity transfer from the wing tanks to the center tank** through the refuel/defuel gallery.

The hardware is concentrated where the bowser connects. In the normal configuration there is **one refuel/defuel coupling on the right wing leading edge**, behind a hinged access panel, with an **optional second coupling on the left wing**. Each coupling has a **refuel isolation valve** that separates the aircraft system from external fuel pressure; the valve is **operated by fuel pressure and controlled by a solenoid**, and it has a **manual override button** — but even on override, fuel pressure is still needed to open it. From the gallery, **inlet valves** admit fuel to each tank; surge relief valves beside them keep closure surge pressures within limits. A single **right-hand defuel valve** in the basic configuration connects the engine feed gallery to the refuel gallery for pressure defuel and ground transfers. Two ground details to remember: during defuelling the **high-level protection is inhibited**, so an over-filled tank can be emptied — and **pressure defuel is not available on battery power only**.

The **jettison system is optional**. Its job is to discharge fuel overboard in flight to bring the aircraft below maximum landing weight. Defuel/jettison valves connect the wing pumps to the refuel gallery, center-tank jettison valves do the same for the center pumps, and two **jettison valves** discharge fuel from the gallery through pipes positioned so the fuel does not strike the structure, each pipe ending in an **anti-corona nozzle** that prevents static sparking from igniting the fumes. Jettison is started manually from the Integrated Control Panel with the **ARM and ACTIVE pushbuttons**, stopped by releasing either one, and the **FQMS stops it automatically** when fuel on board reaches a minimum value or the target final gross weight.

**On the ramp:** refuelling is the one fuel task you will do every day — know which mode you are in. In manual refuel the FQMS protections still watch over you; in defuel, one of those protections is deliberately switched off, which is exactly why the operator's attention replaces it.

**Key terms:** *Refuel isolation valve* — fuel-pressure-operated, solenoid-controlled valve at each refuel coupling. *Pressure defuel* — defuelling using the aircraft's pumps as motive power. *Suction defuel* — defuelling by an external suction device. *Jettison* — optional in-flight discharge of fuel to reduce landing weight. *Anti-corona device* — nozzle preventing static-discharge ignition at the jettison pipe outlet.

---

## Lesson 6.5 — Inerting: the Inert Gas System (ATA 47)

Fuel tank explosions need fuel vapour, oxygen and an ignition source. ATA 28 attacks the ignition source; ATA 47 attacks the oxygen. The **Inert Gas System (IGS)** exists to **decrease the oxygen concentration in the fuel tanks** for safety. It has two halves: the **Inert Gas Generation System (IGGS)**, which makes the inert gas, and the **Inert Gas Distribution System (IGDS)**, which delivers it to **all three fuel tanks**.

The IGGS is fed with bleed air from the **Conditioned Service Air System (CSAS)** and is split into left and right sides, each with a **Temperature Isolation Valve (TIV)**, a filter assembly, inlet temperature and pressure sensors, an assembly of **Air Separation Modules (ASMs) — two per side, four in total** — an oxygen sensor, a **Dual Flow and Shut-Off Valve (DFSOV)** and an external check valve. Inside an ASM, pressurized air passes through thousands of hollow fibres: **oxygen-enriched air (OEA) passes radially through the fibre membranes and is released overboard**, while **nitrogen-enriched air (NEA) continues axially** and leaves the module as the product gas. The filter keeps only clean, dry air reaching the ASM inlet; the inlet pressure and temperature sensors give over-pressure and over-temperature protection that shuts the system down; the TIV isolates the IGGS from the CSAS and closes on over-temperature or over-pressure commands; and the downstream **oxygen sensor measures the oxygen concentration of the NEA for health monitoring**. The DFSOV shuts the flow off and meters it for the flight phase, using altitude data from the ADIRS and flight-phase data from the Flight Warning System.

The IGDS is mostly check valves, jet flow nozzles and pipes. Check valves in the center tank and at the surge tanks act as **reverse-flow barriers so fuel cannot get back into the IGGS** — the external check valve on the generation side does the same job, and its upstream pipe is shrouded over a hot bleed duct with a drain that lets ground personnel check for fuel leakage. **Jet flow nozzles recirculate the NEA inside the center tank** so the oxygen concentration stays even, and the distribution pipes are laid with a **continuous slope** so any fuel that enters them drains back to the tanks by gravity in all ground attitudes. One operational fact defines the system on the line: **the IGGS only operates in flight — on the ground it is in standby**, and it may be run on the ground, for example for test, for **60 seconds maximum**. Control is automatic, by an IGGS application hosted in a CPIOM, fed through CRDCs and the AFDX network; the system cannot operate without CSAS data.

*Honest scope note: the ATA 47 extract available for this course is a single short description chapter (about 18 KB of text), so this lesson deliberately stays at description level — component purpose, gas path and the ground/flight operating rule — and does not go into removal, test or servicing procedures, which the extract does not cover.*

**On the ramp:** inerting is a flight system, not a ground one — on a transit it should be sitting in standby. What you can meet on the ground is its evidence: the shrouded pipe and drain by the check valve exist so that a fuel leak check can be done, and that check belongs to the system's safety story.

**Key terms:** *IGS* — Inert Gas System, lowering oxygen concentration in the fuel tanks. *ASM* — Air Separation Module, the fibre unit that separates NEA from OEA. *NEA* — Nitrogen Enriched Air, the inert product gas sent to the tanks. *OEA* — Oxygen Enriched Air, released overboard. *TIV* — Temperature Isolation Valve, isolating the IGGS from the CSAS. *DFSOV* — Dual Flow and Shut-Off Valve, metering and shutting off NEA flow.

---

## Licence bridge — Module 6

Fuel storage, feed, quantity indicating and refuelling are core M-licence airframe subjects (ATA 28), and fuel-tank safety — ignition-source prevention and inerting — is examined in its own right in modern syllabi. The A350's FQMS architecture, center-first feed logic and fibre-membrane inerting are concrete, current examples of the principles licence questions test in general form.

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ADIRS | Air Data/Inertial Reference System, supplying attitude and air data |
| ASM | Air Separation Module of the inert gas generation system |
| CPIOM | Core Processing Input/Output Module hosting FQMS and IGGS applications |
| CRDC | Common Remote Data Concentrator, converting signals to AFDX messages |
| CSAS | Conditioned Service Air System, supplying bleed air to the IGGS |
| DFSOV | Dual Flow and Shut-Off Valve of the IGGS |
| FPMU | Fuel Properties Measurement Unit, measuring uploaded fuel properties |
| FQMS | Fuel Quantity Management System |
| GFLI | Ground Fuel Level Indication, TWDC back-up quantity on the IRP |
| ICP | Integrated Control Panel, the cockpit fuel control panel |
| IGDS | Inert Gas Distribution System |
| IGGS | Inert Gas Generation System |
| IGS | Inert Gas System (ATA 47) |
| IRP | Integrated Refuel Panel on the aft belly fairing |
| NEA | Nitrogen Enriched Air |
| OEA | Oxygen Enriched Air |
| PDT | Probe Dual Temperature unit in the fuel tanks |
| SSPC | Solid State Power Controller |
| TIV | Temperature Isolation Valve of the IGGS |
| TWDC | Tank Wall Data Concentrator, one per fuel tank |
