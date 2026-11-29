# FAM One · A350 — Module 5: Hydraulics & Pneumatics

*Familiarization level. Two systems that move air and oil around the A350: hydraulics give the muscle for flight controls, landing gear, brakes, steering and cargo doors at 5,000 psi, while pneumatics distribute hot bleed air from the engines, the APU or a ground cart to the air systems that need it. This module follows the A350 Technical Training Manual ATA 29 and ATA 36 material: the Green and Yellow hydraulic systems, their pumps, reservoirs and servicing, and the pneumatic distribution, engine bleed regulation and leak protection.*

*Start-from-zero brief: a hydraulic system uses pressurized liquid to do heavy work at a distance — a pump makes pressure, pipes carry it, and an actuator turns it back into movement. A pneumatic system does the same kind of distribution job with compressed air instead of liquid: on a large aircraft the air is bled from the engine compressors or the APU, regulated for pressure and temperature, and piped to users such as the air conditioning packs. Hydraulics move surfaces and gear; pneumatics feed air systems — and on the A350 the two stay separate, each with its own sources, valves and warnings.*

---

## Lesson 5.1 — Two Systems: Green and Yellow

The A350 has **two main hydraulic systems, Green and Yellow**. They **operate at the same time**, but **each operates independently and there is no hydraulic fluid flow between them**. Both work at the same high pressure: the engine driven pumps pressurize the systems to **5,000 psi**. Splitting the aircraft's hydraulic work across two independent systems means one system's failure does not take the other's users with it, and the flight controls in particular are deliberately shared across both colours.

The **Green system** supplies, among its users, the **flap PCU, the outboard ailerons, spoilers 3, 4 and 6, the rudder middle actuator, the left elevator, main landing gear extension and retraction, and the normal and parking brakes of the Green group** — plus refill support for several electro-hydrostatic actuators and the Ram Air Turbine retraction actuator. The **Yellow system** supplies the **slat and flap PCU, the back-up power supply, the inboard and outboard ailerons, spoilers 1, 2 and 7, the electrical backup actuators of spoiler 5, the rudder upper actuator, the right elevator, nose wheel steering, nose landing gear extension and retraction, the normal and parking brakes of the Yellow group, and the forward and aft cargo door actuation system**.

Two protective devices deserve an early mention. **Hydraulic fuses close their lines if there is a large leak**, limiting what a single rupture can drain. And on Green, a **priority valve gives priority to the primary flight controls**: if pressure falls low, it **isolates the heavy load user — main gear extension and retraction** — so the flight controls keep what pressure remains. A manually operated **rudder isolation valve** can also isolate the rudder actuators as a Minimum Equipment List function.

**On the ramp:** colour is identity. A Green defect and a Yellow defect affect different user lists, different reservoirs and different ground panels — report the colour exactly as the ECAM hydraulic page shows it, because the dispatch and servicing story follows from it.

**Key terms:** *Green / Yellow* — the two independent A350 hydraulic systems, both at 5,000 psi. *Priority valve* — Green valve that protects flight controls by isolating main gear operation at low pressure. *Hydraulic fuse* — device that closes a line on a large leak.

---

## Lesson 5.2 — Pumps, Reservoirs and Accumulators

The primary pumps are the **Engine Driven Pumps (EDPs)**: **pressure-compensated, variable-displacement axial-piston pumps** driven from each engine's **accessory gearbox**, so an EDP normally runs whenever its engine runs. There are **two EDPs per engine — one for each hydraulic system**, four in total. In each suction line sits a **Fire ShutOff Valve (FSOV)**, one per EDP, which can stop the fluid supply to that engine's pump: the FSOVs close **manually from the ENG FIRE or the overhead OVHT/ISOL pushbuttons**, and **automatically from the hydraulic monitoring application in specific cases** such as an uncontained engine rotor failure detection.

The ground source is the pair of **Electric Motor Pumps (EMPs), one per system**, installed in the main landing gear bay and driven by **230 VAC, 400 Hz** motors. EMPs work **on the ground only, with the engines not in operation**: for **cargo door operation (Yellow only)**, for **brake accumulator refill (Green and Yellow)** through an alternate refill valve, and for **maintenance operations**. A **ground service cart of 5,000 psi capacity** can also pressurize either system through its ground connectors, and a hand-driven **hydraulic auxiliary pump on the Yellow ground service panel** can power cargo door operation.

Each system has its own **reservoir** — same type, **different capacities**; Green sits in the rear belly fairing and Yellow in the main gear bay. The reservoirs are **self-pressurized, bootstrap type, to 70 psi**, which **prevents pump cavitation**, optimizes the fluid supply to the pumps and keeps air from entering through seals. Each system also has **one power accumulator: a metal-bellow type, pre-charged with helium and servicing-free**, which works as a **power source, absorbs pump delivery pulsations and pressure surges, and compensates for pump response time at high flow demand**; together with a pressure maintaining valve it also **keeps the reservoir pressurized at 15 psi for 24 hours after a shutdown**. Fluid temperature is managed by **hydraulic heat exchangers installed in the fuel wing tanks, using fuel as the cooling agent** on the case drain flow.

**On the ramp:** engines off does not mean hydraulics dead — an EMP or a 5,000 psi cart can make the system fully live on the ground. Treat any pressurized A350 hydraulic system, however it was pressurized, as a working system: surfaces, gear doors and cargo doors can all move.

**Key terms:** *EDP* — Engine Driven Pump, variable-displacement pump on the engine accessory gearbox. *EMP* — Electric Motor Pump, the ground hydraulic source, one per system. *FSOV* — Fire ShutOff Valve in an EDP suction line. *Bootstrap reservoir* — self-pressurized reservoir, held at 70 psi.

---

## Lesson 5.3 — Servicing, Ground Panels and Protection

Hydraulic servicing is centred on the two **Ground Service Panels (GSPs)** in the belly fairing, Green and Yellow. The **Green GSP** carries the reservoir filling installation for **both** reservoirs: a **filling selector valve** to choose the reservoir, a **filling level gage**, a **self-sealing ground coupling**, a **filling hand pump** and a **filling filter**. A reservoir can therefore be filled **from a hydraulic ground cart through the coupling, or from a fluid container with the hand pump**. The Green GSP gage shows the selected reservoir's level with its pointer in the centre when the volume is correct; the quantity is also shown on the **ECAM hydraulic page**, corrected for temperature and gear and door position, while the **sight indicator on the reservoir itself is not temperature-corrected**.

Reservoirs can be **depressurized from the GSP switch**, which energizes the reservoir's electrical depressurization valve, or **manually with the rotating knob on the valve itself** — depressurize before opening the system. **Low reservoir pressure is warned below 22 psi**: the warning display asks for the EDPs and/or EMPs to be switched off, and the manual warns that **starting an engine with a low-pressure reservoir can lead to pump cavitation**, so on the ground the **EMP is started first to repressurize** before engine start. Trapped air is handled by an **automatic bleed device** on each bootstrap reservoir, with a manual bleed also possible, and a manual drain valve allows the reservoir to be emptied.

Protection and housekeeping complete the picture. The **hydraulic fuses** described in Lesson 5.1 **cannot be reset in flight**: a fuse resets itself on the ground once the system is depressurized and the **pressure difference across it falls below 30 psi**. Return fluid is **filtered before it re-enters the reservoir**, with a **bypass-type return filter** for a fully clogged element, while the high-pressure and case drain filters are **non-bypass** types with electrical clogging indication. Small seal leakages are collected by gravity into **transparent seal drain tanks** — and the manual cautions that spilled fluid left uncleaned can cause corrosion over time.

**On the ramp:** the classic transit tasks live here — check the quantity on the ECAM page or the Green panel, top up by cart or hand pump through the filter, and never start an engine against a low-pressure reservoir warning. If a fuse has closed after a leak, expect a depressurized system and a leak investigation, not a quick reset.

**Key terms:** *GSP* — Ground Service Panel (Green and Yellow) for hydraulic servicing. *Reservoir filling selector valve* — Green panel valve choosing which reservoir is filled or checked. *Seal drain* — gravity collection of seal leakage into transparent tanks.

---

## Lesson 5.4 — Pneumatic Sources and Distribution

The **Pneumatic Air Distribution System (PADS)** has one job: to **supply air pressure from the pneumatic sources to the user systems through a duct routing**. The **primary bleed air sources are the engines and the APU**. On the ground, an **external high-pressure ground cart** can also supply compressed air through **two High Pressure Ground Connectors (HPGCs)**. The primary PADS components are short to list: the **air distribution ducts** (insulated), an **APU check valve**, a **cross bleed valve** and the **two HPGCs**.

The **cross bleed valve** connects or isolates the **left-hand and right-hand bleed ducts**. It is installed in the **belly fairing**, driven by **two electrical motors that operate independently**, and it can also be **operated manually without electrical power, using a manual override lever**, with a **visual indicator showing the flap position**. The **two HPGCs** connect to the ducting on the left-hand side of the cross bleed valve and are reached through a **dedicated access panel in the belly fairing**; each has its own **non-return valve**. The **APU check valve prevents reverse flow to the APU** while engine bleed or a ground cart is pressurizing the ducts.

Control is layered. Each of two CPIOMs hosts a **Bleed Air System (BAS) application** — **only one is in control at a time**, the other in standby, with changeover after each flight or on failure — while two stand-alone **Bleed and Overheat Monitoring Units (BOMUs)** host the monitoring application used for manual control, independent of the network. With the **XBLEED selector in AUTO**, the valve is controlled automatically to suit the source configuration: broadly, it **closes when both engine bleed systems are operating normally without APU bleed, and opens when air comes from the APU or a ground cart, when no bleed air is available, or when one engine bleed system has failed**. Manual OPEN or CLOSED selections override the automatic logic. On the ECAM BLEED page, the ground supply symbol — **white GND with a green triangle** — appears only when the aircraft is **on the ground, with no APU or engine bleed supplying, and duct pressure above 20 psi**.

**On the ramp:** a connected ground cart makes the pneumatic ducts live without any engine or APU running. Confirm the cart is disconnected, the HPGC panel is closed, and the cross bleed configuration is as expected before departure — the BLEED page tells the story if you read it.

**Key terms:** *PADS* — Pneumatic Air Distribution System, the duct network from sources to users. *HPGC* — High Pressure Ground Connector for an external air cart (two fitted). *Cross bleed valve* — valve connecting or isolating the left and right bleed ducts. *BAS / BOMU* — Bleed Air System application in the CPIOMs / Bleed and Overheat Monitoring Unit.

---

## Lesson 5.5 — Engine Bleed, Regulation and Leak Protection

Each engine has its own **Engine Bleed Air System (EBAS)**, which does three things: **regulates bleed air pressure (including transfer between the intermediate pressure and high pressure ports), regulates bleed air temperature, and monitors and protects the system**. Regulation normally runs in an **electronic mode** through the BAS application; a **pneumatic backup mode** takes over on failures such as loss of the control application — in that mode the valves regulate pneumatically and the temperature valve drives fully open.

The pressure side is built around the **Manifold Pressure Valve (MPV)** and the **HP Bleed Valve (HPV)**, both pressure regulating and shut-off valves on the engine core, worked through a **remote servo**. The MPV regulates when air comes from the intermediate pressure port, the HPV contributes to port selection and regulates when air comes from the high pressure port, and an **Intermediate Pressure Check Valve (IPCV)** stops reverse flow between the ports. If MPV regulation fails, an **overpressure shut-off valve** in the pylon limits downstream pressure to a **maximum of 90 psi**. The temperature side uses a **Fan Air Valve (FAV)** that modulates fan air through the **Precooler Exchanger (PCE)** — an air-to-air heat exchanger that cools the bleed air, with the spent fan air vented overboard. At low engine power the **HPV opens and regulates while the IPCV stays closed**; at higher power the **HPV closes and air is bled from the intermediate pressure port through the IPCV**. Controls sit on the **AIR panel** on the overhead panel — one **ENG BLEED pushbutton per engine** and the **APU BLEED pushbutton** — with parameters on the **ECAM BLEED page**. **APU bleed always has priority over engine bleed**: selecting APU bleed ON automatically closes the engine bleed valves to isolate both engine systems.

Hot air near ducts is dangerous, so the **OverHeat Detection System (OHDS)** watches for leaks. Sensing elements run in **two independent loops, A and B, in each zone** — the **fuselage, the wings and the two engine pylons** — with **loop A monitored by BOMU 1 and loop B by BOMU 2**. The system's functions are **leak detection, leak isolation and leak location**: it can attempt isolation **up to two times** with different valves before requesting **manual crew isolation**, and it provides **leak location data through the CMS** so maintenance can go to the right zone and access panel. A detected wing or APU duct leak drives the affected bleed valves — and, in AUTO, the cross bleed valve — to close, with the corresponding warnings and FAULT lights.

**On the ramp:** bleed work is hot, pressurized work. Valves such as the MPV, HPV and FAV can be **locked out with manual locking devices with visual position indicators** for maintenance — a locked valve must be visibly locked and visibly restored. If a leak has been detected, use the CMS location data rather than hunting duct by duct.

**Key terms:** *EBAS* — Engine Bleed Air System, one per engine. *MPV / HPV* — Manifold Pressure Valve / HP Bleed Valve, the regulating and shut-off valves. *FAV / PCE* — Fan Air Valve / Precooler Exchanger, the temperature regulation pair. *OHDS* — OverHeat Detection System, the dual-loop hot air leak detection and isolation system.

---

## Licence bridge — Module 5

Hydraulic power and pneumatics are core M-licence airframe subjects (ATA 29 and ATA 36). The A350's two independent 5,000 psi systems with engine driven and electric pumps, bootstrap reservoirs and leak fuses, and its regulated engine bleed with cross bleed distribution and dual-loop overheat detection, are worked examples of the pump, reservoir, bleed regulation and protection principles that licence questions test in general form.

## Module 5 Glossary (entry layer)

| Term | Meaning |
|---|---|
| BAS | Bleed Air System application, hosted in the CPIOMs |
| BOMU | Bleed and Overheat Monitoring Unit (two fitted) |
| CDAS | Cargo Door Actuation System (Yellow hydraulic user) |
| CPIOM | Core Processing Input/Output Module |
| EBAS | Engine Bleed Air System, one per engine |
| EDP | Engine Driven Pump (two per engine, one per system) |
| EMP | Electric Motor Pump, ground hydraulic source (one per system) |
| FAV | Fan Air Valve, modulating fan air to the precooler |
| FSOV | Fire ShutOff Valve in an EDP suction line |
| GSP | Ground Service Panel (Green and Yellow) |
| HHX | Hydraulic Heat Exchanger, fuel-cooled, in a wing tank |
| HPGC | High Pressure Ground Connector (two fitted) |
| HPV | HP Bleed Valve of the engine bleed system |
| IPCV | Intermediate Pressure Check Valve |
| MPV | Manifold Pressure Valve of the engine bleed system |
| NWS | Nose Wheel Steering (Yellow hydraulic user) |
| OHDS | OverHeat Detection System for bleed air leaks |
| OPSOV | Overpressure shut-off valve (limits to 90 psi) |
| PADS | Pneumatic Air Distribution System |
| PCE | Precooler Exchanger, air-to-air bleed cooler |
