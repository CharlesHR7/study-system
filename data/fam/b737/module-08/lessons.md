# FAM One · B737 — Module 8: Powerplant I: Engine General, Fuel & Controls (CFM56-7B)

*Familiarization level. This module is a training aid for orientation on the Boeing 737NG — it is not a type course and does not qualify you to certify work on the aircraft. Always work from the current Aircraft Maintenance Manual. The anchor variant for this course is the 737NG, and its only engine is the CFM56-7B. This first powerplant module covers the engine as a machine — family, architecture, fuel system and metering, the EEC/FADEC control, and starting and ignition. Indicating, oil, air systems and the thrust reverser follow in Module 9.*

*Start-from-zero brief: a turbofan makes thrust by accelerating air — a big fan for the bypass stream, and a gas generator core (compressor, combustor, turbine) that drives the fan and produces the hot stream. The CFM56-7B packages that idea as a two-spool engine: one shaft for the fan side, one for the core, and an electronic control — the EEC — that meters fuel to hold the fan speed the crew have asked for.*

---

## Lesson 8.1 — The CFM56-7B Family and the NG Fit

**Every 737NG variant — -600, -700, -800, -900 and -900ER — is powered by the CFM56-7B**, a high-bypass turbofan. It is built by **CFM International, the joint venture between GE Aerospace and Safran**, and it is the only engine the NG was ever offered with: when you know the -7B, you know the NG's powerplant.

The family is a ladder of certified ratings. The sub-variant number is the key: **the digits after '7B' state the takeoff thrust class in thousands of pounds — the -7B27, at the top of the range, is rated in the 27,300 lbf class on the engine type certificate data sheet (FAA E20NE / EASA.IM.E.010)**. Lower numbers mark lower-rated sub-variants matched to the lighter NG models and to derate needs. Only TCDS-anchored ratings are served in this course; the remaining sub-variant figures are parked in the VALIDAR log with the TCDS named as their anchor.

The rating is a property of the individual engine, not of the airframe. **A rating plug fitted to the EEC identifies the engine's rating**, and the EEC builds its thrust limits and protection on that identity. Physically similar engines can therefore carry different certified ratings — which is why engine changes and rating questions are always answered from the engine's data and the manual, never from the aircraft's model badge alone.

**On the ramp:** read the engine, not the fuselage. The data plate and the rating configuration tell you what a given -7B is allowed to produce; the -800 badge on the airframe does not.

**Key terms:** *CFM International* — GE Aerospace / Safran joint venture building the CFM56 family. *Rating* — a sub-variant's certified takeoff thrust class. *Rating plug* — EEC plug identifying the installed engine's rating.

---

## Lesson 8.2 — Engine Architecture: Fan, Core and Accessory Drive

The engine type certificate describes the -7B's gas path stage by stage, and the description is worth learning as a sentence: **a single-stage fan, a three-stage low pressure compressor (the booster), a nine-stage high pressure compressor, an annular combustor, a single-stage high pressure turbine and a four-stage low pressure turbine**.

Those stages sit on **two independent coaxial spools**. The **N1 (low pressure) spool carries the fan and the booster at the front and is driven by the four-stage low pressure turbine at the back**. The **N2 (high pressure) spool carries the nine-stage compressor and is driven by the single-stage high pressure turbine**. The spools are not geared together and normally turn at very different speeds — N1 is the thrust-producing fan speed of Lesson 8.4, N2 is the core speed that cranking, starting and most accessory life depend on.

Accessories live on the **accessory gearbox (AGB)**, mounted under the core and **driven from the N2 spool through a radial tower shaft**. The AGB carries the engine's working machinery: **the fuel pump package and the hydromechanical unit, the oil pump, a hydraulic pump, the integrated drive generator (IDG) and the air turbine starter**. If N2 is turning, the accessories are turning — which is why a cranking engine already makes fuel pressure, oil pressure and generator drive.

**On the ramp:** fan rotation is N1 and tells you little about the core. For starting, motoring and accessory questions, think N2 — the spool you cannot see is the one doing the work.

**Key terms:** *Booster* — the three-stage low pressure compressor behind the fan. *N1 / N2* — low pressure (fan) spool speed / high pressure (core) spool speed. *AGB* — accessory gearbox, driven by N2. *Tower shaft* — the radial shaft carrying N2 power to the AGB.

---

## Lesson 8.3 — Engine Fuel System and Metering

Engine fuel arrives already pressurised by the tank boost pumps of Module 6, and from there the path is a chain worth memorising in order: **engine fuel pump, low pressure stage → fuel-oil heat exchanger and fuel filter → high pressure pump stage → hydromechanical unit (HMU), which meters the fuel → fuel flow transmitter → fuel manifolds → the fuel nozzles in the combustor**.

One component in that chain does two jobs at once. In the **fuel-oil heat exchanger, hot engine oil warms the fuel while the fuel cools the oil**: cold-soaked fuel carries dissolved water that comes out as ice crystals at altitude, and **warming the fuel before the filter melts the crystals so they cannot choke the filter element**. Heat is exchanged; the two fluids never mix.

The **HMU is the EEC's hand on the engine**. It **meters the fuel that will be burned, in response to the EEC's electrical commands — and it also ports pressurised fuel as servo power to the engine's variable geometry: the variable stator vanes, the variable bleed valves and the turbine clearance control valves**, positioning each exactly as the EEC directs. A 'fuel control problem' on this engine is therefore just as likely to show up as a geometry or clearance problem as a fuel flow problem.

**On the ramp:** when tracing a fuel smell or a leak around the engine, walk the chain in order — pump, exchanger, filter, HMU, manifolds. Naming the stage you are looking at is what makes a defect report useful.

**Key terms:** *Fuel pump (LP/HP stages)* — engine-driven pump raising tank feed pressure to metering pressure. *Fuel-oil heat exchanger* — warms fuel (anti-icing), cools oil. *HMU* — hydromechanical unit: fuel metering plus fuel-servo power for variable geometry. *Fuel flow transmitter* — measures metered flow for indication.

---

## Lesson 8.4 — EEC/FADEC Logic and Power Management

Control of the -7B belongs to the **electronic engine control — the EEC — a dual-channel FADEC mounted on the engine**. **Both channels receive the engine's sensor inputs; one channel controls while the other monitors in standby, ready to take over**, and the channels can exchange roles, so a single internal failure does not strip the engine of electronic control. The HMU of Lesson 8.3 executes what the controlling channel commands.

The EEC's primary job is power management, and on this engine **the controlled thrust parameter is N1**. The EEC takes the **thrust lever angle** (from the lever resolver), corrects it for the sensed conditions and the installed rating, **computes the target fan speed, and trims fuel flow to capture and hold that N1** — while continuously protecting the limits underneath, such as N2 and EGT, that the crew never manage directly.

To do that, the EEC thinks in engine measurements: **fan inlet temperature (T12) and ambient pressure (P0)** describe the air arriving; **internal pressures and temperatures — among them PT25, PS3 and T3 — describe the gas path inside**; and **both spool speeds plus the thrust lever angle** complete the picture from which fuel, stator vanes, bleed valves and clearance control are scheduled. Sensor-by-sensor detail beyond this set is type-course depth and is not served here.

**On the ramp:** the EEC is a line-replaceable computer living on a hot, vibrating engine. Connector security, harness chafing and cooling are its transit-check world — the logic itself is checked by its own monitoring and reported as faults, not adjusted on the line.

**Key terms:** *EEC* — electronic engine control; dual-channel FADEC. *FADEC* — full authority digital engine control. *N1 control* — thrust set and held as fan speed. *T12 / P0* — fan inlet temperature / ambient pressure. *PS3 / PT25 / T3* — internal gas-path pressures and temperature sensed by the EEC.

---

## Lesson 8.5 — Starting and Ignition

A CFM56-7B ground start is pneumatic at its heart. **An air turbine starter on the accessory gearbox gears into the N2 spool**; selecting the engine start switch to GRD opens the start valve and **bleed air — from the APU, from the other engine, or from a ground air source — spins the starter and cranks the core**. There is no electric starter on the main engines: the battery-electric starter of Module 7 belongs to the APU.

Ignition is duplicated. **Each engine has two independent ignition systems, each with its own exciter and igniter plug in the combustor.** A normal ground start uses **one selected system**; **both systems are used for in-flight starting and for continuous ignition conditions** such as heavy rain or icing, when the flame needs all the help it can get.

The normal sequence ties the two together: **the starter cranks N2 and gets air moving through the engine; at the scheduled N2, the start lever is moved to IDLE, which introduces fuel and energises the selected ignition; light-off shows as a rising EGT; the engine accelerates, the starter cuts out at its scheduled speed, ignition is switched off, and the engine settles at idle**. The exact N2 values for fuel introduction and starter cutout are manual figures, parked in this module's VALIDAR log — the order of events is what familiarization must keep.

**On the ramp:** a start is a team event with danger areas live (Lesson 8.6). Know your part in the sequence — air source ready, area clear, fire guard posted — before the start switch ever goes to GRD.

**Key terms:** *Air turbine starter* — bleed-air driven starter cranking N2 via the AGB. *Start valve* — valve admitting bleed air to the starter. *Exciter / igniter plug* — the ignition unit and its combustor plug; two independent systems per engine. *Light-off* — ignition of the fuel-air mixture, seen as rising EGT.

---

## Lesson 8.6 — Powerplant Servicing and Safety

A running turbofan has two classic danger areas and both can kill: **the inlet suction zone, ahead of and beside the intake, which can pull in people, clothing and loose objects, and the exhaust blast zone behind the engine, a cone of hot, high-velocity gas**. Both are live at ground idle — 'only at idle' is the phrase that precedes ramp injuries — and both stay live, with the addition of rotating machinery, during every start and run.

Inspection keeps the engine on the wing. Beyond the daily visual check of fan blades, cowls and for leaks, **the engine's interior is inspected through borescope ports in the compressor and turbine casings**: a borescope passed through a port lets an inspector examine compressor blades, the combustor area and turbine blades and judge what is seen against the manual's damage limits — no engine strip, no removal, for a routine internal look.

Before hands go inside cowls, the engine is made safe as the manual directs: **the thrust reverser is deactivated and isolated with its devices fitted, starting and ignition are made safe, controls are secured and the engine is cool**. A reverser sleeve that moves during maintenance, or an engine that someone else cranks, injures exactly the person doing the work — the preparation is the protection.

**On the ramp:** clear of the inlet, clear of the exhaust, cowls open only on a prepared engine. And any fan blade damage, however small it looks from the ground, is reported in the book — blade limits are manual numbers, not ramp judgements.

**Key terms:** *Danger areas* — inlet suction zone and exhaust blast cone of a running engine. *Borescope port* — casing access point for internal inspection without strip. *Reverser deactivation* — manual isolation procedure making the thrust reverser safe for maintenance.

---

## Licence bridge — Module 8

Turbine engine construction and control are core licence powerplant subjects (ATA 72–76). The CFM56-7B's two-spool architecture with its TCDS stage counts, its pump–exchanger–HMU fuel chain, dual-channel FADEC control of N1 with a defined sensor set, and pneumatic starting with dual ignition are complete worked examples of the gas turbine, fuel metering, electronic control and starting principles that licence questions test in general form.

## Module 8 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AGB | Accessory gearbox, driven from the N2 spool by a tower shaft |
| Air turbine starter | Bleed-air starter cranking N2 through the AGB |
| Booster | Three-stage low pressure compressor behind the single-stage fan |
| Borescope port | Casing opening for internal inspection without engine strip |
| EEC | Electronic engine control: the -7B's dual-channel FADEC |
| Fuel flow transmitter | Sensor measuring metered fuel flow for indication |
| Fuel-oil heat exchanger | Warms fuel with engine oil (melts ice crystals) and cools the oil |
| HMU | Hydromechanical unit: meters fuel and supplies fuel-servo power to variable geometry |
| Igniter / exciter | Combustor plug and its power unit; two independent systems per engine |
| Light-off | Ignition of the mixture during a start, seen as EGT rise |
| N1 | Low pressure spool (fan) speed — the EEC's controlled thrust parameter |
| N2 | High pressure spool (core) speed — drives the accessories, cranked at start |
| P0 / T12 | Ambient pressure / fan inlet temperature, sensed by the EEC |
| PS3 / PT25 / T3 | Internal gas-path pressures and temperature in the EEC sensor set |
| Rating plug | Plug on the EEC identifying the engine's certified thrust rating |
| -7B27 | CFM56-7B sub-variant rated in the 27,300 lbf takeoff thrust class (TCDS) |
