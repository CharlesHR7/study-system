# FAM One · B737 — Module 12: Hydraulic Power (ATA 29)

*Familiarization level. This module covers the Boeing 737NG the way a ramp and transit mechanic meets it: three hydraulic systems in the 3,000 psi class — main systems A and B and a standby system — their pumps, their reservoirs, and the long list of users that go quiet when the pressure does. The anchor variant of this course is the 737NG (-600/-700/-800/-900ER). It is NOT a type course and it does NOT certify you on the type.*

*Start-from-zero brief: hydraulics is how a modern airliner moves muscle-sized things — flight controls, flaps, gear, brakes, reversers — with finger-sized commands. A pump puts fluid under high pressure, the pressure does the work at an actuator, and the fluid comes home to be used again. The 737NG buys its safety with duplication: two complete main systems sharing the work, and a small standby system waiting for the day both are needed.*

---

## Lesson 12.1 — Hydraulic Architecture: Systems A, B and Standby

The 737NG hydraulic installation is **three systems in the 3,000 psi class**: **system A and system B**, the two independent main systems, and the **standby system**, a back-up that stays quiet until it is called. Each main system has its own reservoir, its own pumps and its own set of users, and the two systems share almost nothing — a leak, a failed pump or a burst line in one cannot drain the other.

The **user split is the safety case**. The primary flight controls and the other big users are divided between A and B, so that **losing one main system degrades the aircraft instead of disarming it**: half the spoilers go quiet, one autopilot and one thrust reverser are lost, some services slow down — but every primary control surface still has powered authority from the surviving system, backed by manual reversion thinking in the flight controls themselves (Module 14).

And one absence is worth stating plainly, because mechanics arriving from other types look for it: **the 737NG has no ram air turbine (RAT)**. There is no little windmill to deploy. Standby hydraulic power on this aircraft is **electric**: when the standby system is called, its own **electric motor-driven pump** pressurizes it. That is why electrical power and hydraulic power are cousins on the NG — lose the electrics and the standby hydraulics have nothing to run on.

**On the ramp:** learn the sound of normal. With both systems pressurized the aircraft is alive with small movements and pump notes; a system sitting at zero with its pumps selected on is a story that starts at the reservoir quantity sight and the pump switches, in that order.

**Key terms:** *System A / System B* — the two independent main hydraulic systems. *Standby system* — electrically pumped back-up system with a defined emergency user set. *3,000 psi class* — the nominal working pressure class of all three systems. *RAT* — Ram Air Turbine; NOT fitted on the 737NG.

---

## Lesson 12.2 — Pumps: EDP, EMDP and the PTU

Each main system is pressurized by **two pumps of different kinds**. The **engine-driven pump (EDP)** is the primary: it is mounted on its engine's accessory gearbox and turns whenever the engine turns — **the No. 1 engine drives system A's EDP, the No. 2 engine drives system B's**. Beside it, each system has an **electric motor-driven pump (EMDP)**: it **supplements the EDP when demand is high, pressurizes the system on the ground with the engine shut down, and takes over the system if the EDP output is lost**. An EDP can also be protected from a fluid-loss death: its supply can be shut off (the fire-handle logic) so a damaged pump does not pump its own system dry.

Between the two systems sits one of the elegant devices of the NG: the **power transfer unit (PTU)**. The PTU is a **hydraulic motor and a pump on one shaft, plumbed across systems A and B**. When system B's own engine-driven pressure is lost — classically, the No. 2 engine fails — **system A pressure drives the motor side, and the pump side pressurizes system B fluid** so that B's high-demand users, above all the leading edge devices, keep working. **Power crosses; fluid never does.** The two systems stay chemically and mechanically separate, which is exactly what you want when the reason B is in trouble might be contamination or a leak.

The standby system keeps the pattern simple: **one electric motor-driven pump**, armed to start automatically when it is needed (or selected manually), drawing on its own supply arrangement to feed the standby users of Lesson 12.4.

**On the ramp:** pump complaints have signatures. An EDP that is noisy at idle, an EMDP that trips its overheat after ground running, a PTU that cycles when it should be silent — each is a specific component clearing its throat. Record which pump, which system, and what the aircraft was doing; the pattern is the diagnosis's first half.

**Key terms:** *EDP* — Engine-Driven Pump; primary pump of each main system, one per engine. *EMDP* — Electric Motor-Driven Pump; supplement and back-up in each main system, and the standby system's pump type. *PTU* — Power Transfer Unit; transfers power from system A to system B fluid without transferring fluid. *EDP supply shutoff* — valve that can starve a damaged EDP to save the system's fluid.

---

## Lesson 12.3 — Reservoirs, Accumulators and Fluid Safety

Every drop in the system lives, between jobs, in a **reservoir** — one for each main system, with the quantity shown to the crew and visible on the line. The reservoirs are **pressurized with air from the pneumatic system**, and the reason is the pumps: **a positive head of fluid at the pump inlet prevents starvation, cavitation and foaming** at altitude and at high demand. A reservoir is therefore not just a tank; it is part of the pressure system, and it is serviced — quantity, cap, pressurization — with that respect.

Stored energy lives in the **accumulators**: bottles divided between hydraulic fluid and a compressed-gas precharge. The one you will meet first is the **brake accumulator**, which **stores hydraulic pressure so the brakes — including the parking brake — can be applied even with no pump running**. Other accumulators smooth pump pulsations in the systems. Two rules follow: an accumulator's useful output is finite (count the brake applications in your head when no system is live), and its gas precharge is only ever checked with the hydraulic side properly depressurized, per the current approved data.

The fluid itself demands manners. The NG uses a **fire-resistant phosphate-ester hydraulic fluid** — the purple fluid of the type's servicing bays. It is an **irritant to skin and eyes** and it **attacks paint, some plastics and some electrical insulation**, so gloves and eye protection are not ceremony, spilled fluid is wiped up before it eats a finish, and a fluid-soaked component is reported, not hidden. It is also utterly intolerant of substitutes: phosphate-ester fluid and mineral oil destroy each other's seal populations, which is the servicing story of Lesson 12.6.

**On the ramp:** quantity is a trend, not a number. Read it, compare it with the last sector if you can, and treat any unexplained drop as tomorrow's empty system announcing itself today (Lesson 12.5 develops this).

**Key terms:** *Reservoir pressurization* — air pressure keeping a positive fluid head at the pump inlets. *Accumulator* — gas-precharged bottle storing hydraulic pressure energy. *Brake accumulator* — provides brake/parking-brake pressure with no pump running. *Phosphate-ester fluid* — fire-resistant hydraulic fluid; skin/eye irritant, attacks paint and some materials. *Cavitation* — pump damage and noise from a starved, aerated inlet.

---

## Lesson 12.4 — Hydraulic Users and Priorities

The user list is where the architecture earns its keep. Read it as a map of what still works after failures, not as a catalogue.

**Shared by both main systems:** the **primary flight controls** — ailerons, elevator and rudder each draw on both A and B — and the **flight spoilers**, divided between the systems so a failure takes out only its share of panels. Beyond that, the split gives each system its own territory. **System A** classically carries, among others, the **ground spoilers, the landing gear, nose wheel steering, alternate brakes and the No. 1 thrust reverser**. **System B** carries the **leading edge flaps and slats, the trailing edge flap hydraulic drive, the normal yaw damper, the normal brakes and autobrake, and the No. 2 thrust reverser**. The **trailing edge flaps** show the house style: **normally driven hydraulically by system B, with an electric alternate extension** if the hydraulic drive is lost.

The **standby system** covers a short, deliberate emergency list: **the thrust reversers, the leading edge flaps and slats, and the standby rudder — with its standby yaw damper function**. That set is not random: it is the minimum that lets a crew configure, slow down, stop the engines' thrust asymmetry story and land with directional control after a bad hydraulic day. Note what is **not** on the standby list: the landing gear (which has its own free-fall alternate extension, Module 13), the normal brakes and the steering stay with the main systems.

**On the ramp:** when a user misbehaves, ask "whose user is it?" before reaching for tools. A dead No. 2 reverser with system B at zero is one hydraulic story; the same reverser dead with full B pressure is a reverser story. The user map turns a symptom into a system.

**Key terms:** *User* — any actuator or system powered by a hydraulic system. *Standby rudder* — standby-powered rudder function (with standby yaw damper) for the loss of both main systems. *Alternate extension* — electric back-up drive for the trailing edge flaps. *Leading edge devices* — leading edge flaps and slats, powered by system B and by standby.

---

## Lesson 12.5 — Indications and Abnormal Logic

The flight deck keeps the hydraulics honest with a small, complete set of indications: **quantity for each main system, pressure for systems A and B, a low-pressure light for each pump, and overheat warning for the electric pumps**. The standby system adds its own **low quantity and low pressure** lights. None of this is decoration — each light maps to a decision: switch the pump off, expect the PTU, configure with standby, or land and write it up.

Learn the abnormal patterns as patterns. **A pump low-pressure light with normal quantity** points at the pump or its drive, not at the fluid. **An EMDP overheat** typically follows running the electric pump with no cooling flow — the pump cooks in its own case — and the correct instinct is to switch it off and let the EDP carry the system. **A falling quantity, sector after sector, is a leak until proven otherwise**: hydraulic fluid is not consumed, systems do not "use" fluid, and a quantity trend is the earliest, cheapest leak detector the aircraft owns. The leak's location logic matters too — which pump's line is leaking decides how much fluid the system can keep, because reservoir standpipes protect a reserve for the surviving pump — but at familiarization depth the rule is simpler: find it before it finds you, in flight, at zero.

**On the ramp:** the transit walkaround is a leak hunt with a checklist attached. Wet actuator, fluid in a bay, a drip under a wing root at 3,000 psi residual — all get reported with the system identified. And check the quantity yourself rather than trusting "it was fine at departure": trends are only visible to people who look twice.

**Key terms:** *Low-pressure light* — per-pump warning of lost pump output. *Overheat warning* — EMDP protection indication; switch the pump off and let it cool. *Quantity trend* — sector-by-sector quantity comparison; a falling trend means a leak. *Standpipe* — reservoir outlet arrangement preserving a fluid reserve for the surviving pump.

---

## Lesson 12.6 — Hydraulic Servicing and Safety

Hydraulic safety is dominated by one number: **3,000 psi is enough to drive fluid through human skin**. A pinhole leak does not spray like a garden hose; it leaves as a nearly invisible jet that **injects fluid deep into tissue on contact — a surgical emergency, not a cut**. So the rule has no exceptions: **never search for a leak with your hand**. Hold a piece of card or paper near the suspect line and let the jet mark it. The mechanic who "just felt along the pipe" is the cautionary tale of every hydraulic safety course ever given.

The second discipline is **stored energy**. Systems hold pressure after shutdown in lines and, above all, in **accumulators, whose trapped hydraulic and gas pressure survives until it is deliberately discharged**. Before any line is opened: depressurize the system, discharge the accumulator as the approved data directs, and verify zero — do not trust the absence of pump noise as proof of absence of pressure.

The third is **fluid discipline**, introduced in Lesson 12.3 and enforced here: reservoirs are serviced **only with the specified phosphate-ester fluid, through clean, dedicated servicing equipment** — never engine oil, never "the same colour" fluid, never an open can of unknown history. A wrong or dirty fill does not fail politely; it distributes itself through every seal and actuator in the system. Add the ordinary courtesies of the bay — gear pins and safety awareness before moving surfaces (Modules 13–14), chocks and clear communication before pressurizing a system on jacks or stands, and a second person who knows a system is about to go live — and you have the whole of hydraulic ramp craft: pressure respected, energy discharged, fluid pure.

**On the ramp:** pressurizing a hydraulic system is a controlled event, not a switch flick. Announce it, clear the surfaces and the gear area, and depressurize with the same ceremony. Most hydraulic injuries happen in the thirty seconds when someone assumed the system was dead.

**Key terms:** *Injection injury* — high-pressure fluid forced through skin; a surgical emergency. *Depressurization* — deliberate removal of system and accumulator pressure before opening lines. *Dedicated servicing equipment* — filler equipment reserved for the specified fluid, kept clean and sealed. *Stored energy* — pressure trapped in accumulators and lines after shutdown.

---

## Licence bridge — Module 12

Hydraulic power is a core licence airframe subject (ATA 29). The 737NG's two independent 3,000 psi main systems with engine-driven and electric pumps, its power transfer unit that moves power without moving fluid, its pressurized reservoirs and accumulators, and its electrically pumped standby system with a defined emergency user set are worked examples of the hydraulic architecture, redundancy and safety principles that licence questions test in general form (see FAA-H-8083-31A, hydraulic and pneumatic power systems).

## Module 12 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Accumulator | Gas-precharged bottle storing hydraulic pressure energy |
| Brake accumulator | Accumulator providing brake and parking-brake pressure with no pump running |
| Cavitation | Pump damage/noise caused by a starved, aerated fluid inlet |
| EDP | Engine-Driven Pump — primary pump of each main system |
| EMDP | Electric Motor-Driven Pump — supplement/back-up pump; also the standby pump type |
| Injection injury | High-pressure fluid injected through skin; surgical emergency |
| Phosphate-ester fluid | Fire-resistant hydraulic fluid of the NG; skin/eye irritant |
| PTU | Power Transfer Unit — system A power pressurizes system B fluid; no fluid crosses |
| RAT | Ram Air Turbine — NOT fitted on the 737NG |
| Reservoir pressurization | Air pressure giving pumps a positive fluid supply head |
| Standby rudder | Standby-powered rudder (and yaw damper) function |
| Standby system | Electrically pumped back-up system with a defined emergency user set |
| Standpipe | Reservoir outlet preserving a fluid reserve for the surviving pump |
| System A / System B | The two independent main hydraulic systems, 3,000 psi class |
