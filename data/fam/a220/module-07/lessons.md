# FAM One · A220 — Module 7: Powerplant: PW1500G & APU

*Familiarization level. This module is about the two Pratt & Whitney PW1500G geared turbofans under the wings and the Honeywell APU in the tail: what each part does, what the indications mean, what you service on a transit — and how to stay safe around all of it.*

---

## Lesson 7.1 — The Geared Turbofan From Zero

Start with the plain picture. A turbofan is a jet engine with a very large fan at the front. The fan does most of the pushing: on the PW1500G, about **12 parts of air go around the core for every 1 part that goes through it** (a bypass ratio of 12:1). The air that goes around — the bypass air — is pushed straight back by the fan and produces most of the thrust, quietly and efficiently. The smaller stream that goes through the core is squeezed, mixed with fuel, burned, and drives the turbines that keep everything turning.

Inside the core there are two independent rotating assemblies, called **spools**:

- **Low-pressure spool (N1 system):** the low-pressure compressor (LPC) at the front and the low-pressure turbine (LPT) at the back, joined by a shaft. It turns at the lower speed.
- **High-pressure spool (N2 system):** the high-pressure compressor (HPC) and the high-pressure turbine (HPT), joined by a second shaft that runs inside the first one. It turns much faster.

Now the "geared" part — the idea this engine is famous for. On a classic turbofan, the fan is fixed to the low-pressure spool, so the fan and the LPT must compromise on one speed: too slow for the turbine, too fast for a big fan. The PW1500G breaks that compromise with a **fan drive gear system (FDGS)** — a reduction gearbox between the low-pressure spool and the fan. The gearbox slows the fan to about **one third of the low-pressure spool speed** (a ratio of approximately 3:1).

Why that saves fuel and noise:

- A **big, slow fan** moves more air with each turn and wastes less energy — the 73 in (1.85 m) fan can be larger because it never has to spin at core speed.
- The **turbines and compressors can spin fast**, where they work best, without dragging the fan with them.
- A slow fan tip is a **quiet** fan tip — a large part of the engine's smaller noise footprint comes from this.

The headline numbers at familiarization level: overall pressure ratio about 44.5:1, thrust ratings of 19,000–23,300 lb depending on the variant fitted, and **N1 is the primary thrust-setting parameter** — when the crew "set power", they set N1.

**On the ramp:** when you look into the intake you see the fan only — one stage of wide aluminum blades (each with a titanium strip on its leading edge). Everything you learned in Module 1 about intake danger areas applies in full: that fan is turned by a gearbox, not directly by the core, but the suction is just as unforgiving.

**Key terms:** *Bypass ratio* — air going around the core divided by air going through it (12:1 here). *Spool* — a compressor, its turbine, and the shaft joining them. *FDGS* — fan drive gear system, the reduction gearbox that slows the fan. *N1 / N2* — the speeds of the low- and high-pressure spools, shown in percent.

---

## Lesson 7.2 — Engine Modules and Nacelle

For maintenance, the engine is built as a chain of **modules** joined at flanges, so a damaged section can be changed without scrapping the whole engine. From front to back:

- **Fan module:** the 73 in fan rotor inside a one-piece composite fan case. The fan case also carries a titanium mount ring that helps support the engine.
- **Fan drive gear system (FDGS):** the star-gear reduction gearbox of Lesson 7.1, just behind the fan.
- **Low-pressure compressor (LPC):** 3 stages, turning with the LPT. Variable inlet guide vanes at its inlet keep the airflow stable.
- **High-pressure compressor (HPC):** 8 stages, turning with the HPT. Its inlet guide vanes and first stator stages are variable.
- **Combustor:** compressed air meets fuel from a nozzle manifold and burns continuously; a dual ignition system lights it at start.
- **High-pressure turbine (HPT):** 2 stages, extracting energy to drive the HPC.
- **Low-pressure turbine (LPT):** 3 stages, extracting the remaining energy to drive the LPC — and, through the gearbox, the fan.
- **Turbine exhaust case and nozzle:** guide the core gas out the back.

Driven off the core is the **main gearbox**, turned at N2 speed through an **angle gearbox** and shaft. The accessories you will meet on the engine — pumps, the starter, the generator — are mounted on the front and rear faces of the main gearbox, inside the core cowls.

**The nacelle** is the aerodynamic shell around all of this. Its jobs are to cut drag and noise, guide the airflow, and provide reverse thrust. From front to back you will handle:

- **Inlet cowl** — the smooth lip around the intake (composite — Module 1 rules apply)
- **Fan cowls** — the large side cowls over the fan case and accessories
- **Thrust reverser doors / translating sleeves** — the aft cowl sections that slide back for reverse thrust (Lesson 7.6); a self-contained **power door operating system (PDOS)** opens the reverser doors for maintenance access
- **Core cowls and exhaust nozzle** — around the hot core and the tailpipe

**The pylon** is the structure that hangs the engine under the wing. Engine mounts on the fan case and the turbine exhaust case attach the engine to the pylon, and the pylon passes all flight and thrust loads into the wing. Inside it run the fuel, air, electrical and hydraulic lines between aircraft and engine; critical areas are fireproofed, and the installation is arranged for a **quick engine change (QEC)**.

**On the ramp:** most of your engine work starts with a cowl. Inlet, fan and reverser cowls are composite — handle them like the wing: no stepping, no resting tools on them, and report every impact. Use the PDOS for the reverser doors rather than forcing anything by hand.

**Key terms:** *Module* — a major engine section that can be removed and replaced as a unit. *PDOS* — power door operating system, opens the thrust reverser doors for access. *QEC* — quick engine change, an installation designed so an engine swap is fast. *Pylon* — the structure between engine and wing.

---

## Lesson 7.3 — Fuel and Control: FADEC at Fam Level

**The fuel path, in one walk.** Fuel arrives from the aircraft's engine feed system and enters the **integrated fuel pump and control (IFPC)** — one unit that does the pumping, filtering and metering. Inside the path, fuel is:

1. Raised in pressure by a boost pump
2. Warmed in a **fuel/oil heat exchanger** — hot engine oil warms the fuel so it stays above freezing at the filter (the oil is cooled at the same time — remember this in Lesson 7.4)
3. **Filtered**, then raised to high pressure
4. **Metered** — the exact amount the engine needs, no more, no less
5. Sent through a fuel flow meter to the primary and secondary manifolds, and on to the **16 fuel nozzles** in the combustor

Some high-pressure fuel also works for a living: it powers the engine's actuators (bleed valve, variable stator vanes, clearance-control valves) that keep the engine stable and efficient.

**FADEC runs all of it.** FADEC — full authority digital engine control — is the engine's own computer system. Its heart is the **electronic engine control (EEC)**, a dual-channel unit: either channel alone can control the engine. FADEC automatically manages:

- **Engine starting** — sequencing starter, ignition and fuel (Lesson 7.7)
- **Thrust** — it schedules fuel flow from the **thrust lever angle** and sensor data, and also works with flight management system inputs
- **Idle settings** — the correct idle for the conditions, without the crew trimming anything
- **Limit protection** — it protects the maximum limits for N1, N2 and burner pressure at all times, and the EGT limit during starting
- **Stability systems** — the 2.5 bleed valve, variable stator vanes and turbine active clearance control

**The key familiarization point:** there is **no mechanical linkage** between the flight deck and the engine. The thrust levers on the throttle quadrant assembly (TQA) are electrical input devices — they send a lever-angle signal, and the EEC decides the fuel flow. The L(R) ENG switches on the quadrant command start (switch to ON/RUN) and shutdown (switch to OFF). The EEC is powered by a **permanent magnet alternator generator (PMAG)** driven by the engine itself, with aircraft electrical power as backup — so the engine control keeps its own power supply once the engine turns. A small **data storage unit (DSU)** plugged into the fan case travels with the engine and holds its identity, configuration, ratings and history.

**On the ramp:** because control is electronic, an engine that "does not respond" is a data and power question first — EEC power, signals and faults — not a rigging question. There are no cables to adjust between the levers and the engine.

**Key terms:** *FADEC* — full authority digital engine control. *EEC* — electronic engine control, the FADEC computer (dual channel). *IFPC* — integrated fuel pump and control. *TQA* — throttle quadrant assembly. *PMAG* — permanent magnet alternator generator, the EEC's own power source. *DSU* — data storage unit, the engine's travelling data memory.

---

## Lesson 7.4 — Oil System and Servicing

**What the oil does.** Engine oil on the PW1500G has four jobs: it **lubricates** the bearings, gears and accessory drives; it **cools** those parts by carrying heat away; it **cleans** by carrying debris to the filter and the debris monitor; and it **warms the fuel** in the fuel/oil heat exchanger you met in Lesson 7.3.

**How it circulates.** Oil lives in an **engine-mounted oil tank**. A pump draws oil from the tank and sends it to the **oil control module (OCM)**, where it is filtered and distributed — part of it through the cooling path, then on to the bearing compartments, the FDGS, and the main and angle gearboxes. After use, scavenge pumps collect the oil and return it to the tank, where it is de-aerated and used again. It is a closed, recirculating system: oil is consumed only in very small amounts.

**Checking and servicing — the transit task.** The tank is the servicing point:

- A **filler cap on top of the tank** is where oil is added.
- A **sight gauge on the side of the tank** lets you check the level visually.
- You reach both through an **access panel on the right side of the core cowl**.
- A quantity sensor in the tank reports **OIL QTY (in litres)** on the STATUS synoptic page, alongside oil temperature and pressure — so you can check the quantity from the flight deck before you open anything.

**On the ramp:** oil servicing is one of the few engine tasks on almost every transit. Check the quantity (STATUS page, confirmed at the sight gauge when you open the panel), top up only with the **approved engine oil** for this engine, through the filler cap, and record what you added and the final quantity. A quantity dropping faster than normal, oil where it should not be, or debris warnings are report-and-investigate items — not "top up and forget" items.

**Key terms:** *OCM* — oil control module, where oil is filtered and distributed. *Scavenge* — the return side of the oil system, collecting used oil back to the tank. *Sight gauge* — the visual level window on the oil tank.

---

## Lesson 7.5 — Engine Indications

Everything the engine wants to tell you appears on the **EICAS** page. Learn the layout once and you can read any A220 engine at a glance.

**Primary indications** (always in front of the crew):

- **N1 (%)** — the speed of the low-pressure spool system. This is the thrust reference: power is set and judged by N1.
- **EGT (°C)** — exhaust gas temperature, the temperature of the gas leaving the turbines. EGT is the engine's health thermometer: a rising trend over time, or a high EGT at start, is the classic early warning of a tiring engine.

**Secondary indications:**

- **N2 (%)** — the speed of the high-pressure spool, the fast core shaft. N2 is the number you watch during starting (Lesson 7.7).
- **FF** — fuel flow, the rate the engine is burning fuel.
- **OIL TEMP / OIL PRESS** — oil temperature and pressure, repeated from Lesson 7.4.
- **FAN VIB** — fan vibration. Unusually for an indication, it is **not displayed all the time**: the fan vibration value appears on EICAS only when excessive vibration is detected. No FAN VIB readout is the normal, healthy state.

Sensors feed the EEC, which builds the display: an N1 speed sensor (with the fan speed sensor as backup and for vibration monitoring), the PMAG signal for N2, EGT probes, and forward and aft vibration sensors whose data is processed with the health monitoring unit.

**What the line mechanic does with this:** you do not diagnose from EICAS at familiarization level — you **read, compare and report**. Compare left against right (two healthy engines at the same power read almost the same). Report exact values, not impressions: "right EGT 40 degrees higher than left at the same N1" starts a real investigation; "right engine seems hot" does not. During starts and ground runs, your eyes on N2 rise, EGT behaviour and any vibration flag are the safety net.

**On the ramp:** if a FAN VIB value is showing, or the two engines disagree at the same N1, that is a snag to write up with numbers before departure — never a "watch it next leg" item you keep to yourself.

**Key terms:** *EICAS* — engine indication and crew alerting system. *EGT* — exhaust gas temperature. *FF* — fuel flow.

---

## Lesson 7.6 — Thrust Reverser

The reverser works on the **bypass air only** — the big, cool fan stream from Lesson 7.1. That is the stream worth reversing: it carries most of the thrust.

**Type:** a **cascade-type** reverser with **blocker doors**. Each engine has two reverser doors, and each door carries a **translating sleeve**. Stowed, the sleeves form the smooth aft nacelle and fan air flows straight back for forward thrust. When the crew selects reverse after touchdown:

1. The **translating sleeves slide aft**
2. **Blocker doors**, pulled by drag links, swing into the fan duct and block it
3. The fan air now has only one way out: through the exposed **cascades** — vaned grilles that turn the air outward and forward, producing reverse thrust that helps slow the aircraft on the landing rollout

**Control and actuation:** the system is **electrically controlled and hydraulically actuated**. The sleeves are driven by hydraulic actuators, synchronized by a flexible drive shaft so both sides of a door move together. **Track lock units** lock the sleeves in the stowed position, and the EEC uses **weight-on-wheels logic** — reverse can only deploy with the aircraft on the ground. Interlocks in the thrust levers do the rest: the lever cannot be pulled past REV until the reversers deploy, and cannot go back to forward thrust until they are fully stowed. On EICAS, a **REV icon** in the N1 gauge tells the story: **green** = fully deployed, **white** = in transition, **yellow** = a reverser fault.

**On the ramp:** a reverser is a moving cowl with hydraulic muscle behind it. Before any reverser operation — test, maintenance cycling, PDOS opening — the area around the nacelle must be **clear**, and nobody reaches into the fan duct or stands in the sleeve's path. Treat an aircraft with reverser maintenance in progress as live equipment: sleeves can move, and the blocker doors close off the duct you might be looking into.

**Key terms:** *Cascade* — the vaned grille that directs reversed fan air forward. *Blocker door* — the door that closes the fan duct during reverse. *Translating sleeve* — the cowl section that slides aft to deploy the reverser. *Track lock* — the lock that keeps a stowed sleeve from moving. *WOW* — weight on wheels.

---

## Lesson 7.7 — Ignition and Starting

**The starter.** The PW1500G is started by air. An **air turbine starter (ATS)**, mounted on the main gearbox, is fed bleed air through a **starter air valve (SAV)**. The starter spins the **high-pressure spool (N2)** through the main and angle gearboxes until the engine can keep itself going. If the SAV fails, it has a manual override reachable through an access hole in the left thrust reverser door.

**Ignition.** A dual ignition system — two igniter plugs, **system A and system B**, fed by an exciter under EEC command — provides the spark. Ignition is used for starting, and also to maintain combustion in conditions such as bad weather. During a start, an **IGN icon** shows on EICAS while the igniters fire, and a **START icon** appears above the N1 gauge while the engine is in start mode.

**The automatic start — the normal case.** The crew moves the L(R) ENG switch to ON, and the EEC runs the whole sequence:

1. **Motor first:** every start begins with a short **dry crank (motoring)** period. This turns the engine slowly to even out a "bowed" rotor — a shaft left slightly bent by uneven cooling after the last shutdown — before a real start is attempted.
2. The EEC opens the starter air valve and the starter accelerates N2.
3. At the right speed, the EEC energizes the ignition and commands the IFPC to introduce fuel.
4. The engine lights, EGT rises, and the engine accelerates itself; the starter cuts out and the engine settles at idle — with the EEC protecting the EGT limit throughout.

**Manual start and cranking.** Selecting the **CONT IGNITION** pushbutton on the ENGINE panel puts the start in manual mode, and the ENGINE panel START switch (L ENG CRANK / R ENG CRANK) cranks the engine. This mode allows **dry cranking** (turning the engine with the starter, no fuel — used for motoring checks and clearing fuel) and **wet cranking** (fuel introduced without ignition, used in specific maintenance procedures). The trade-off to remember: in manual mode the EEC's automatic start-abort protection is **disabled** — the person running the start must watch N2, EGT and time limits personally.

**On the ramp:** starter duty limits are real limits — observe the air turbine starter time limits and cooling periods in the manual; a starter is a small turbine that overheats like any other. And during any crank or start, the Module 1 hazard areas apply: intake suction at the front, exhaust behind, entry corridor only.

**Key terms:** *ATS* — air turbine starter. *SAV* — starter air valve. *Dry crank / motoring* — turning the engine with the starter, no fuel introduced. *Wet crank* — cranking with fuel but no ignition. *Bowed rotor* — a shaft slightly bent by uneven cooling, straightened by motoring before start.

---

## Lesson 7.8 — The APU

**What it is.** In the tailcone sits a **Honeywell 131-9C** auxiliary power unit — a small single-shaft gas turbine, about 167 kg, mounted on support rods inside a **titanium fireproof compartment** with its own fire detection and extinguishing. It exists so the aircraft can look after itself on the ground with the main engines shut down — and help out in flight.

**What it gives the aircraft:**

- **Bleed air** for the environmental control system (air conditioning on the ground) and for **main engine starting**, on the ground or in flight up to 23,000 ft
- **Electrical power** — its generator is a backup source for the aircraft up to 41,000 ft (Module 8)

Inside, one shaft carries the power section (compressor, reverse-flow combustor, two-stage turbine) and a **load compressor** that supplies the bleed air, with variable inlet guide vanes matching air supply to demand. An accessory gearbox drives the fuel control unit, the lube pump and the generator — and doubles as the oil reservoir (oil quantity 7.32 L). An **electronic control unit (ECU)**, located in the mid equipment bay, runs the APU with full authority: on the ground it even varies its speed (between about 91% and 100%) to save fuel and emissions; in flight it runs at 100%.

**Starting and stopping.** The APU is operated from the **APU panel on the flight deck overhead panel**: OFF / RUN / START. Selecting START tells the ECU to open the APU feed shutoff valve — the APU drinks from the **left engine fuel feed line** — and to run the start: an electric starter on the gearbox (powered by TRU 3 when AC power is available, otherwise by battery 2) accelerates the unit, a single igniter lights it, and the ECU brings it to speed. Air enters through an **inlet door at the upper right of the tailcone**, which opens automatically; exhaust leaves through the tailcone via a muffler. The STATUS page shows APU RPM, EGT, door position and oil temperature, pressure and quantity.

**Fire protection link.** If the fire detection and extinguishing (FIDEX) unit detects an APU fire, it **shuts the APU down immediately** and discharges the APU fire extinguisher **after 10 seconds**. Pressing the **APU FIRE** pushbutton on the engine and APU fire panel does the shutdown manually — it closes the APU feed shutoff valve and commands the ECU to stop the APU. And you do not need the flight deck to kill the APU: there are two **external APU SHUTOFF switches**, one in the APU compartment and one on the **electrical/towing service panel** at the nose (Module 8).

**On the ramp:** the APU is a running jet engine in miniature. Respect its intake and its hot exhaust at the tail, expect noise, and never open the compartment doors on a running APU without the procedure — fire fighting equipment must be in place when the APU is operated with the access doors open. If anything goes wrong at the tail during a turnaround, the service panel APU SHUTOFF is your fastest stop.

**Key terms:** *APU* — auxiliary power unit. *ECU* — electronic control unit, the APU's control computer (not the engine's EEC). *Load compressor* — the APU compressor section that supplies bleed air. *FIDEX* — fire detection and extinguishing system. *MES* — main engine start, using APU bleed air.

---

## Licence bridge

Powerplant is the heart of the **M licence** syllabus: gas turbine theory, FADEC control, oil and fuel systems, starting and indicating are all examined in depth at licence level, and the APU sits in the same ATA family. The **E licence** meets this module where the EEC, sensors and indicating meet the avionics. What familiarization gives you first is the map — module names, the fuel and oil paths, which indication lives where — so that licence theory later lands on an engine you can already picture.

## Module 7 Glossary (entry layer)

| Term | Meaning |
|---|---|
| APU | Auxiliary power unit — the small tail turbine supplying air and electrical power |
| ATS | Air turbine starter — bleed-air-driven starter motor on the main gearbox |
| DSU | Data storage unit — memory plug that travels with the engine, holding its identity and history |
| ECU | Electronic control unit — the APU's control computer |
| EEC | Electronic engine control — the FADEC computer for one engine, dual channel |
| EGT | Exhaust gas temperature — the engine health thermometer on EICAS |
| FADEC | Full authority digital engine control — the complete electronic engine control system |
| FDGS | Fan drive gear system — reduction gearbox slowing the fan to ~1/3 spool speed |
| FIDEX | Fire detection and extinguishing system |
| HPC / HPT | High-pressure compressor / high-pressure turbine (the N2 spool) |
| IFPC | Integrated fuel pump and control — pumps, filters and meters engine fuel |
| LPC / LPT | Low-pressure compressor / low-pressure turbine (the N1 spool) |
| N1 / N2 | Low- / high-pressure spool speeds, shown in percent on EICAS; N1 sets thrust |
| OCM | Oil control module — filters and distributes engine oil |
| PDOS | Power door operating system — opens the thrust reverser doors for access |
| PMAG | Permanent magnet alternator generator — engine-driven power source for the EEC |
| QEC | Quick engine change — installation designed for a fast engine swap |
| SAV | Starter air valve — admits bleed air to the air turbine starter |
| TQA | Throttle quadrant assembly — thrust levers and engine switches on the pedestal |
| WOW | Weight on wheels — the ground/flight signal used by reverser and other logic |
