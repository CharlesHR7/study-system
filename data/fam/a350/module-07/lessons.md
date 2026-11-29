# FAM One · A350 — Module 7: Powerplant: Trent XWB Standard Practices & APU

*Familiarization level. This module covers the A350's powerplant from the two chapters the course source set actually contains: ATA 70 (Standard Practices-Engine) for the Rolls-Royce Trent XWB, and ATA 49 (Airborne Auxiliary Power) for the APU. It gives you the engine as the manual describes it — its construction, its nacelle, its control system and its standard maintenance practices — and the APU as a complete small powerplant of its own.*

*Start-from-zero brief: a turbofan makes thrust by accelerating a large mass of air with a big fan, while a hot core — compressor, combustor, turbine — provides the power to turn it. The APU is a much smaller gas turbine in the tail whose job is not thrust at all: it makes electrical power and compressed air so the aircraft can live on the ground, and start its engines, without ground equipment.*

*Declared scope — read this first: the source set for this module contains ATA 70 and ATA 49 only. There are NO ATA 71–80 chapters (power plant installation, engine fuel and control installation, fire protection, engine controls, indicating, air, exhaust, oil installation, starting installation) in the set. So this module teaches engine standard practices and the APU — it is NOT a full engine course, and it deliberately does not describe engine installation/removal procedures or installed engine systems beyond what the ATA 70 extract itself states.*

---

## Lesson 7.1 — The Trent XWB in One Picture

The **Rolls-Royce Trent XWB** is a **high-bypass (9:1), triple-spool turbofan**. The manual gives the maximum take-off thrust of the **Trent XWB 84K as 84,200 lb**. The engine's **data plate is on the right side of the fan case** and carries data such as the serial number and thrust rating — the first thing to read when you need to know exactly which engine is in front of you.

Triple-spool means **three rotating assemblies — LP, IP and HP** — each a compressor driven by its own turbine through its own shaft, the shafts **concentric and free to rotate independently**. The **combustion chamber sits between the HP compressor and the HP turbine**, and the **HP system drives the external gearbox** mounted on the fan case. The module counts the manual gives are worth learning: the **IP compressor is an eight-stage axial compressor** with one stage of variable inlet guide vanes and two stages of variable stator vanes; the **HP compressor is six-stage**, feeding an **annular combustor with 20 fuel spray nozzles and two igniters**, and a **single-stage HP turbine**; the **LP turbine is a six-stage axial turbine**; and the **fan has 22 titanium blades**.

Bearings live in **four main areas: the front bearing housing, the internal gearbox, the HP/IP bearing chamber and the tail bearing housing**, each receiving oil for lubrication, cooling and cleaning. **Ball (location) bearings carry radial and axial loads** — they locate the shafts and transmit thrust — while **roller bearings carry radial loads only**. For transport, the design splits: **the engine core and the fan case (with the external gearbox) can be separated**, with the fan blades and spinner as the remaining major parts. The one-piece composite **spinner** gives the intake its smooth shape, and its **rubber tip vibrates in operation to discourage ice accretion**.

**On the ramp:** start every engine encounter at the data plate — variant and serial number settle arguments before they start. And the 22-blade fan is what you are really looking at on a transit walk-around: blade condition is the most visible engine health check there is.

**Key terms:** *Triple-spool* — engine with three independent concentric shaft systems (LP, IP, HP). *Bypass ratio* — proportion of fan air bypassing the core; 9:1 on the Trent XWB. *Location bearing* — ball bearing carrying axial as well as radial load. *Data plate* — plate on the right fan case giving serial number and thrust rating.

---

## Lesson 7.2 — Nacelle and Cowls: Working Around the Engine

The **nacelle** is the aerodynamic structure around the engine, made of an **air inlet cowl, two fan cowls, two thrust reverser (T/R) cowls, and an exhaust assembly** of nozzle and center body. The inlet cowl smooths the airflow into the engine and carries a pipe connection for the nacelle anti-ice system on its bulkhead.

The **fan cowls protect the fan case**. They are **hinged at the top** and held at the bottom by **four latches**, reached through a **latch access panel that is itself held by five latches**. Each fan cowl has **two hold open rods** to keep it open and locked during maintenance. The design protects you from the classic cowl accident: **safety devices prevent the latch access panel being closed if any fan cowl latch is open**, and if a latch hook is not engaged in its keeper, a mechanism prevents the latch being locked. Details with daily value: the **left fan cowl has an access hole giving access to the starter control valve for manual operation**, and the **right fan cowl has the oil tank access door**.

The T/R cowls enclose the core and give maintenance access to it. Their latching is a system in itself — a take-up latch (L2) with an adjustable stroke pulls the two halves together so the other latches can close, hook latches do the holding, and remote latches link the two sides. The same philosophy as the fan cowls applies: **safety devices prevent a latch access panel being closed if the latches are not correctly closed**, and on the left cowl an improperly closed L1 leaves its handle interfering with the fan cowl so the fan cowl cannot be closed either — the hardware itself refuses to hide a mistake.

**On the ramp:** cowls are where familiarization becomes physical. Open on the hold open rods, never on trust; and if a latch access panel will not close, believe it — the safety device is telling you a latch is open, and forcing the panel defeats the one witness you had.

**Key terms:** *Nacelle* — aerodynamic structure surrounding the engine. *Fan cowl* — hinged cowl protecting the fan case, latched at the bottom. *Hold open rod* — rod keeping an open cowl locked in the open position. *T/R cowl* — thrust reverser cowl enclosing the engine core. *Take-up latch* — long-stroke latch (L2) that draws the T/R halves together for closing.

---

## Lesson 7.3 — Engine Control: PCS, EEC, EIF, EMU and ETRAC

The **Propulsion Control System (PCS)** controls and monitors the engine. Per engine it has **one Engine Electronic Controller (EEC) on the engine, one Engine Monitoring Unit (EMU) on the engine, an Engine Interface Function (EIF) hosted as two applications in two CPIOMs, and one Engine Thrust Reverser Actuation Controller (ETRAC) on the airframe**. The **FADEC is part of the PCS and consists primarily of the EEC and the EMU**. The PCS as a whole manages engine start and shutdown, thrust control, electrical power supply to the system, indicating and failure reporting, health-monitoring data, thrust reverser control, and the interface with the aircraft systems.

The **EEC and EIF work as a team** and share the primary functions: the EIF receives the cockpit selections and sends data to the EEC for starting and shutdown; it passes throttle-lever position and air data to the EEC, which controls and manages thrust; and the EIF is the primary interface between the EEC and the aircraft systems, consolidating data in both directions. The **EEC itself is a dual-channel computer on the left side of the fan case**: **only one channel controls at a time**, the other stands by, there is an **automatic change-over at each start** when there is no failure, and a monitoring function in each channel will shut the engine down on a major failure.

The other two boxes have sharply different jobs. The **EMU has no control over engine operation at all** — it computes **vibration and fan trim balance** from a dual accelerometer and shaft-speed inputs, and performs **engine health monitoring** from dedicated pressure ports and EEC data, producing diagnostic information. The **ETRAC**, installed in the **aft part of the forward cargo compartment**, is the central computer of the thrust reverser system, controlling the **left and right translating sleeves independently** from stow/deploy commands sent by the EIF. Inside the PCS, the **AFDX network is the primary communication path**, with a **back-up CAN bus** linking one EIF application to EEC channel A if the AFDX network fails.

**On the ramp:** know which box does what before you believe a message. A vibration or health-monitoring finding points at the EMU's world; a thrust or start control finding belongs to the EEC/EIF team; a reverser sleeve finding belongs to the ETRAC — three different conversations.

**Key terms:** *PCS* — Propulsion Control System, controlling and monitoring the engine. *EEC* — Engine Electronic Controller, dual-channel, on the left fan case. *EIF* — Engine Interface Function, the EEC's interface to the aircraft, hosted in CPIOMs. *EMU* — Engine Monitoring Unit: vibration, trim balance and health monitoring, no control function. *ETRAC* — Engine Thrust Reverser Actuation Controller. *FADEC* — Full Authority Digital Engine Control, within the PCS principally the EEC and EMU.

---

## Lesson 7.4 — Standard Practices on the Line: Fasteners, Tooling and Cranking

ATA 70 is the engine's standard-practices chapter, and its maintenance section is a catalogue of the special features and tooling the Trent XWB expects you to know exist. Fasteners first: the engine uses **MORTORQ® spiral-drive screws** in different areas — the spiral drive gives **better contact between screw and driver, for higher torque capability and less damage to the screw**, with a low-profile head. Borescope access is also designed in: some borescope ports use **lockwireless borescope plugs**, which **self-lock during installation and use standard tools** for removal and installation.

The tooling list tells you how the engine is handled when it does come off — stated here as the manual states it, as tooling description, not as an installation procedure (which is outside this module's declared scope). There are **two stands: a whole-engine stand for transporting the full engine, and a split-engine stand for splitting and transporting the fan case assembly and the core separately**. **Bootstrap assemblies lift or lower the engine between stand and pylon**, and unlike the previous programme the Trent XWB is lifted **without a cradle — a direct lift** — with the forward hoists connected to the fan case, the rear hoists to a **yoke around the turbine**, and a **laser positioning kit** on the rear bootstrap to set the stand correctly. A **hold open strut** holds the T/R cowls fully open during engine removal and installation; **specific torque equipment** — a torque multiplier on the forward mount and a rear mount torque assembly — torques the pylon bolts; thrust link protections guard the thrust links, and mount support tools limit mount movement during transport.

The standard practice you are most likely to meet on a transit is cranking. The starting system lets the crew start the engine or **crank it on the ground**, and there are two cranking methods: a **dry crank, where the engine is motored with no fuel injected, and a wet crank, where the fuel system supplies fuel**. For a wet crank, the manual's caution is explicit: **fuel supply should be limited to the minimum, and a wet crank should be followed by a dry crank to clear fuel from the combustion system**. Starts themselves can be **automatic — the PCS runs the sequence with automatic protections and aborts on a problem — or manual, where the PCS is only partially in charge and there are no automatic protections**. The starter is **pneumatic**, turning air from the pneumatic system into cranking torque through a starter control valve and starter on the fan case; the valve can also be opened manually by a ground operator through the access in the left fan cowl you met in Lesson 7.2.

**On the ramp:** standard practices are the difference between knowing an engine and knowing *this* engine: the right drive system for its screws, plugs that lock themselves, and a cranking discipline — wet followed by dry — that is written down because fuel left in a combustor is a hazard, not a detail.

**Key terms:** *MORTORQ®* — spiral-drive screw system used on the engine for higher torque with less damage. *Lockwireless borescope plug* — self-locking borescope port plug using standard tools. *Bootstrap* — hoist assembly lifting the engine between stand and pylon. *Dry crank* — motoring the engine with no fuel injected. *Wet crank* — cranking with fuel supplied; must be followed by a dry crank.

---

## Lesson 7.5 — The APU: HGT1700, Installation and Its Own Systems

The APU lives in the **tailcone, in a fireproof compartment** with **two manually operated maintenance doors**, hinged at the top and latched at the bottom, each with a hold open rod. The right-hand door carries an **overpressure door** that opens if compartment pressure rises — and that same small door gives **direct access to the oil tank for servicing**, and must be opened first to release the doors' internal locking device. The APU hangs on **eight struts** attached to the fuselage and to **four vibration isolators** on four APU brackets, the isolators reducing the vibration and shock passed to the structure. Intake air arrives through **two separate ducts — an engine air intake duct and a compartment cooling duct** — behind an **intake flap that is flush with the skin when closed and opens to 45° on the ground and 20° in flight**. Exhaust leaves through an insulated **exhaust muffler** that also reduces noise, and a drain system — engine drain masts, compartment drain masts and the muffler drain port — discharges leaked fuel, oil or water overboard.

The engine itself is a **Honeywell HGT1700: a single-shaft design running at constant speed**, built to **provide electrical power from the ground up to the maximum aircraft ceiling, pneumatic power for the ECS up to 22,500 ft and for main engine start up to 25,000 ft**. Its power section combines a **two-stage centrifugal compressor, a reverse-flow annular combustion chamber and a three-stage turbine** on the single shaft. Beside it, a **single-stage centrifugal load compressor** — with **inlet guide vanes** modulating its airflow — supplies the bleed air, and an **accessory gearbox** carries the **starter-generator, the fuel control unit, the lubrication unit, the oil tank and the air/oil separator**, transferring power from the starter-generator during start and driving the accessories in operation; it even has a **manual crank pad** so the shaft can be turned by hand for borescope inspections.

Its own systems mirror a big engine in miniature. The **fuel system** delivers metered fuel to **14 nozzles — seven on a primary manifold and seven on a secondary** — through the FCU, and also provides **fuel muscle pressure** that works the bleed air actuators. The **oil system is purely mechanical** — a gearbox-driven pump unit, **no ECB control** — sending pressurized, filtered oil through a cooler to the gearbox, starter-generator and bearing sumps, watched by chip detectors, clogging switches and pressure, temperature and level sensors reported to the ECB. The **air system** feeds the aircraft pneumatic system through a **bleed valve (on/off), a surge control valve and the IGVs**, all scheduled by the ECB, with the surge valve releasing excess air to the exhaust to protect the load compressor.

**On the ramp:** the APU compartment is a complete powerplant in a tailcone: doors, drains, a flap with two personalities (45° ground, 20° flight) and an oil tank you reach through the overpressure door. Fluid under the tail belongs to a drain mast story — find which one before you call it a leak.

**Key terms:** *HGT1700* — the Honeywell APU engine model, single-shaft, constant speed. *Load compressor* — the APU's bleed-air compressor, modulated by inlet guide vanes. *Starter-generator* — machine that starts the APU and then generates its electrical power. *Fuel muscle pressure* — fuel pressure used to actuate the APU bleed air components. *Intake flap* — APU air intake door, 45° on ground and 20° in flight.

---

## Lesson 7.6 — APU Operation: Start, Control, Shutdown and Indications

The APU is governed by the **Electronic Control Box (ECB), a full-authority digital controller** installed in the compartment rearward of the aft cargo bulkhead. The ECB governs **all APU operations including the start and shutdown sequences**, and it is **permanently energized on the ground whenever the aircraft is energized, even with the MASTER SW off**. It also keeps the APU's memory honest: a **Data Memory Module (DMM)** stores the APU's health and life data — serial number, operating hours, start cycles, fault history — and hands it to a new ECB if one is fitted, which is why the manual warns **never to replace the DMM and the ECB at the same time**.

The start sequence is a good story to learn whole. **MASTER SW to ON** energizes the ECB and **opens the intake flap** — 45° on the ground, 20° in flight, from ground/flight data. **START to ON** then triggers ignition and powers the starter-generator. At **7% speed the ECB signals the FCU to supply fuel**; at **70% speed ignition stops and starter-generator power is cut**; the sequence finishes at **100%, nominal speed**, and the cockpit sees it: above about 95% the START pushbutton's ON light goes out and the **AVAIL** light comes on. The starter-generator is dual-purpose — it cranks the APU, then generates — controlled by the **SGCU**, and for a start on batteries a **Start Power Unit converts the batteries' 28 V DC into 270 V DC** for the SGCU; the SGCU prefers an AC network source when one is available, to spare the batteries. Discipline item: **a maximum of three consecutive start attempts is allowed, then one hour of cooling** for the starter-generator. And if both engines flame out in flight, the APU **autostarts without crew action** on a Total Engine Flame Out signal, retrying up to a second and third attempt by itself.

Shutdown has two tempos. A **normal shutdown** runs a **cooldown of approximately 90 seconds, slowing the APU from 100% to 70%**, before the fuel is cut. An **emergency or protective shutdown is immediate, with no cooldown** — and in flight the protective shutdowns are inhibited except for major failures such as overspeed or a major ECB failure. Emergency shutdown can be commanded from **three places: the cockpit FIRE pushbutton, the APU SHUT OFF switch on the nose landing gear panel, and the EMERGENCY SHUTDOWN pushbutton on the Integrated Refuel Panel**. What the crew watches is the APU system page: **shaft speed N, EGT (from three thermocouples), fuel used, flap messages, generator parameters and bleed valve position and pressure**, with advisories such as the amber **FUEL PRESS LO** and the pulsing green **OIL LVL LO** — the oil level being checked by the ECB on the ground with the APU not running, against **ADD+60** (60 hours of normal consumption remain) and **ADD** marks that also appear on the tank sight glass.

**On the ramp:** two APU facts earn their keep on the line — the external emergency shutdown switches exist precisely for the person standing outside, one of them on the refuel panel where the fueller works; and a normal shutdown is not instant: if the APU is still turning down through its 90-second cooldown, that is the ECB finishing the job properly.

**Key terms:** *ECB* — Electronic Control Box, the APU's full-authority controller. *DMM* — Data Memory Module holding APU life and health data. *SGCU* — Start Generator Control Unit, controlling the starter-generator. *SPU* — Start Power Unit, converting 28 V DC battery power to 270 V DC for battery starts. *AVAIL* — cockpit indication that the APU is running and available. *Cooldown* — approx. 90-second slow-down to 70% before a normal shutdown cuts the fuel.

---

## Licence bridge — Module 7

Gas turbine construction, engine control (FADEC) and standard practices are core M-licence powerplant subjects (ATA 70–80 family), and the APU is examined as an auxiliary power system in its own right. The Trent XWB's triple-spool architecture and the HGT1700's ECB-controlled operation are concrete examples of the principles — spool arrangements, digital engine control, starting and protection logic — that licence questions test in general form. Note the module's declared scope: installed-engine systems under ATA 71–80 are covered by the licence syllabus in full, but are not part of this familiarization module's source set.

## Module 7 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AFDX | Avionics Full Duplex Switched Ethernet, the aircraft data network |
| APU | Auxiliary Power Unit |
| CAN | Controller Area Network, back-up bus within the PCS |
| CPIOM | Core Processing Input/Output Module hosting the EIF applications |
| DMM | Data Memory Module storing APU health and life data |
| ECB | Electronic Control Box, the APU controller |
| ECS | Environmental Control System, an APU pneumatic user |
| EEC | Engine Electronic Controller |
| EGT | Exhaust Gas Temperature |
| EIF | Engine Interface Function |
| EMU | Engine Monitoring Unit |
| ETRAC | Engine Thrust Reverser Actuation Controller |
| FADEC | Full Authority Digital Engine Control |
| FCU | Fuel Control Unit (of the APU) |
| HGT1700 | Honeywell APU engine model fitted to the A350 |
| IGV | Inlet Guide Vanes (of the APU load compressor) |
| MES | Main Engine Start, an APU pneumatic function |
| PCS | Propulsion Control System |
| SGCU | Start Generator Control Unit |
| SPU | Start Power Unit for APU battery starts |
| T/R | Thrust Reverser |
