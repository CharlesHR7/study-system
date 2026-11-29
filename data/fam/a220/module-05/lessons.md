# FAM One · A220 — Module 5: Hydraulics & Pneumatics

*Familiarization level. Two invisible systems run much of what moves and breathes on this aircraft: hydraulics, which turn fluid pressure into muscle, and pneumatics, which turn hot engine air into air conditioning, anti-icing and engine starting. This module gives you the map of both — where the pumps, reservoirs and service panels live, what the air is used for, and how to stay safe around pressure and hot air on the ramp.*

---

## Lesson 5.1 — Hydraulics From Zero: Three Systems in One Picture

Start from zero. A hydraulic system is a way of moving force with liquid. Liquid cannot be squeezed smaller, so when a pump pushes on the liquid in a pipe, that push arrives at the other end almost undiminished — and it can move something heavy: a flight control surface, a landing gear, a thrust reverser. One pump, one set of pipes, many users. That is the whole idea; everything else is detail.

On the A220 there is not one hydraulic system — there are **three independent systems**, numbered **No. 1, No. 2 and No. 3**. Each one has its own reservoir, its own pumps, its own pipes and its own users. If one system fails completely, the other two keep working.

**Why three?** Because the flight controls cannot be allowed to fail. The users are shared out between the three systems on purpose, so that losing any single system still leaves the aircraft controllable. The flight controls are split across all three systems in such a way that **one system alone can still control all three axes** — pitch, roll and yaw. Redundancy is not an extra on this aircraft; it is the design.

**Who uses hydraulic power?** At familiarization level, remember this short list:

- **Flight controls** — primary and secondary surfaces (elevator, rudder, ailerons, spoilers, flaps and slats)
- **Landing gear** — extension and retraction
- **Nosewheel steering**
- **Thrust reversers** — left reverser on one system, right reverser on another
- **Ram air turbine (RAT) stow actuator**

**Two protective ideas to meet now** (you will see them again):

- **Priority valve** — each system has one. When pressure drops during heavy demand, the priority valve limits flow to non-critical users so the flight controls get served first.
- **Filters** — each system filters its fluid, because clean fluid is what keeps pumps and valves alive.

The systems are monitored for **pressure, temperature and quantity**, and the normal working pressure you will see on the synoptic page is **3,000 psi**.

**On the ramp:** three systems, three separate worlds. A leak, a low quantity or a snag always belongs to *one* numbered system — your first job in any hydraulic report is to say which one.

**Key terms:** *Hydraulics* — power transmitted by pressurized liquid. *User* — any component that consumes hydraulic power. *Priority valve* — valve that protects flight-control supply when pressure is low. *RAT* — ram air turbine, the emergency air-driven power source.

---

## Lesson 5.2 — Pumps, Reservoirs and Accumulators

Every system needs the same three supporting actors: somewhere to store the fluid, something to pressurize it, and something to smooth out the shocks. Here is how the A220 provides each one.

**Reservoirs.** Each system has its own **bootstrap reservoir**. "Bootstrap" means the reservoir uses system pressure to keep itself slightly pressurized, which gives the pumps a positive inlet pressure — a pump that is fed under pressure does not suck air or cavitate. The reservoir also absorbs the volume changes that happen as actuators move and fluid heats and cools.

**Pumps — primary and backup.** Each system has a primary pump and a backup pump:

- **Systems No. 1 and No. 2** get their primary pressure from **engine-driven pumps (EDPs)** — pump **1A** on the left engine, pump **2A** on the right engine. No engine running, no EDP pressure.
- **System No. 1 backup** comes from two sources: a **power transfer unit (PTU)** and — in system No. 2's world — electric help. The PTU is clever: a hydraulic motor in system No. 2 mechanically drives a pump in system No. 1, so system No. 2's pressure can hold system No. 1 up *without any fluid passing between the systems*. Power crosses; fluid does not.
- **System No. 2 backup** is an **AC motor pump (ACMP 2B)** — an electrically driven pump.
- **System No. 3** has no engine-driven pump at all. Both its primary and backup pressure come from two AC motor pumps, **ACMP 3A and ACMP 3B**.

The backup pumps (the PTU, ACMP 2B and ACMP 3B) are normally **off**. They start **automatically** if a primary pump fails or if demand is high, and they can also be switched on manually at any time.

**The emergency layer.** If things go really wrong in flight, a **RAT hydraulic pump** can supply system No. 3. Between the failure and the RAT coming online, **two accumulators** feed system No. 3 so the flight controls never see a gap. In normal life the same accumulators do a quieter job: they absorb pressure spikes (transients) created by the users.

**Where it all lives:**

- **System No. 1** components and the PTU: aft **left** side of the wing-to-body fairing (WTBF); EDP 1A on the left engine
- **System No. 2** components and ACMP 2B: aft **right** side of the WTBF; EDP 2A on the right engine
- **System No. 3** components and ACMP 3A/3B: the **aft equipment bay**
- **RAT hydraulic pump:** lower mid belly of the aircraft

One more safety component: a **firewall shutoff valve (FWSOV)** sits in each EDP suction line. In an engine fire or a fluid overheat, it stops fluid flowing to the engine-driven pump — it starves the fire side and protects the reservoir's fluid.

**On the ramp:** left system, left fairing; right system, right fairing; system 3, aft bay. If an engine is shut down, its EDP is dead — pressure on that side, if any, is coming from an electric pump or the PTU.

**Key terms:** *EDP* — engine-driven pump. *ACMP* — AC motor pump, electrically driven. *PTU* — power transfer unit. *Bootstrap reservoir* — self-pressurizing reservoir that feeds the pumps. *Accumulator* — pressure vessel that stores fluid energy and absorbs spikes. *FWSOV* — firewall shutoff valve. *WTBF* — wing-to-body fairing.

---

## Lesson 5.3 — Hydraulic Servicing

Hydraulic servicing on the A220 is done **one system at a time**, through that system's own ground service panel. There is no single "hydraulic panel" for the whole aircraft.

**The three service panels:**

- **System No. 1:** left mid fuselage fairing
- **System No. 2:** right mid fuselage fairing
- **System No. 3:** inside the aft equipment bay

**What is on a panel.** Each panel carries three quick-disconnect (QD) fittings:

- **Fill QD** — used to top up the reservoir
- **Pressure QD** and **suction QD** — used to connect a **hydraulic ground cart**, so the systems can be powered on the ground without running engines or electric pumps

System No. 3's panel area also has **two accumulator charging assemblies**, used to service the accumulators with **nitrogen**. Accumulators are charged with gas, never with air or oxygen — and charging is a manual-controlled task, not a transit habit.

**Checking quantity.** You do not dip anything. Quantity lives on the **hydraulic synoptic page**, which shows each reservoir's **fluid quantity (in percent) and temperature**, each system's **pressure**, and the status of the user systems. The system is controlled from the **HYDRAULIC panel**, on the left inboard side of the flight deck overhead panel. A transit quantity check is: synoptic page, three quantities, note anything low against the dispatch requirements in the manual.

**Fluid discipline.** Hydraulic fluid is not interchangeable between aircraft types, and fluids must never be mixed. Use **only the fluid specified for this aircraft** in the maintenance documentation and on the servicing placards, from a sealed, correctly labelled container, through clean servicing equipment. If a container's identity is in any doubt, it does not go in the aircraft. (The familiarization source for this module does not name the fluid specification — always confirm it in the current manual before servicing.)

**Leak awareness on the ramp.** Hydraulics announce their problems as fluid where it should not be:

- Wet patches or drips under the **wing-to-body fairings**, the **aft equipment bay** and the **belly** deserve a second look and a report — note which side, which is your best clue to which system
- A quantity that drops between checks is a leak until proven otherwise, even if you cannot see fluid
- Hydraulic fluid is aggressive to skin and eyes and makes walking surfaces slippery — treat every puddle as both a defect report and a hazard

**The one absolute safety rule** from the manual for this system: before pressurizing any hydraulic system, make sure the moving parts it powers — **flight controls and landing gear** above all — are **clear of people, stands and obstructions**. A surface that moves under 3,000 psi does not negotiate.

**On the ramp:** service one system at its own panel, check quantity on the synoptic, and never pressurize until the area around the controls and gear is called clear.

**Key terms:** *QD fitting* — quick-disconnect coupling for ground servicing equipment. *Hydraulic cart* — ground unit that supplies hydraulic pressure on the ground. *Synoptic page* — system diagram display showing live values.

---

## Lesson 5.4 — Pneumatics From Zero: Bleed Air Sources

Start from zero again. "Pneumatics" on a jet airliner almost always means **bleed air**: hot, high-pressure air tapped ("bled") from inside the jet engines. It sounds wasteful to steal air from an engine, but that air is a free power supply — no extra generator, no heavy motors — and it can heat, cool, pressurize, de-ice and even start engines. On the A220, the bleed air system (BAS) takes air from its sources, regulates its pressure and temperature, and delivers it through **high-pressure titanium ducting** to the users. Titanium, because this air is hot.

**The three sources:**

- **The engines (normal source in flight).** Air is taken from the **high-pressure compressor**, at the **4th stage** in normal operation. When 4th-stage supply is too low or demand is high, a **high-pressure valve (HPV)** opens and **8th-stage** air — hotter and stronger — joins in. A check valve stops that 8th-stage air from flowing backwards into the 4th stage.
- **The APU (normal source on the ground).** The APU bleeds air from its own compressor through an APU bleed valve, with a check valve to prevent reverse flow into the APU. On the ground, the APU is the default source: it runs the air conditioning and it starts the engines. In flight, the changeover from APU bleed to engine bleed happens **automatically**.
- **External air (ground cart).** A **high-pressure ground connection (HPGC)** on the **right side of the wing-to-body fairing** lets a ground air cart feed the system — useful when neither engines nor APU are available.

**Regulation, in one breath.** Engine bleed passes a **pressure-regulating shutoff valve (PRSOV)**, which sets the pressure delivered to the system and can shut the supply off completely. Then the still-very-hot air runs through a **precooler**, where engine fan air cools it; a **fan air valve (FAV)** adjusts that cooling using a temperature sensor downstream. What arrives at the users is hot air, but *controlled* hot air.

**Who is in charge?** The **integrated air management system (IAMS)**. Two **integrated air system controllers (IASCs)** centrally control and monitor the bleed air system, the leak detection system, wing anti-ice and the environmental control system, and they report to EICAS, the AIR synoptic page and the maintenance system. One important rule the IASCs enforce: **APU bleed air is never used for wing anti-icing**.

**Left and right stay separate.** Normally the left and right bleed systems are isolated from each other. A **cross-bleed valve (CBV)** can join them when needed, so a source on one side can feed users on the other.

**On the ramp:** no engine and no APU means no bleed air — unless the cart is connected at the HPGC on the right fairing. And if the APU is supplying the aircraft, remember its air is spoken for: packs and engine starts, never wing anti-ice.

**Key terms:** *Bleed air* — hot compressed air tapped from an engine or the APU. *BAS* — bleed air system. *HPV* — high-pressure valve (8th-stage supply). *PRSOV* — pressure-regulating shutoff valve. *HPGC* — high-pressure ground connection. *CBV* — cross-bleed valve. *IAMS / IASC* — integrated air management system / its controllers.

---

## Lesson 5.5 — Pneumatic Users and Ramp Cautions

Bleed air earns its keep in four places. Learn the user list and you understand most ground activity around a live aircraft.

**The users:**

- **Environmental control system (ECS)** — the air conditioning packs and pressurization. This is the bleed air you "feel" as a passenger, and the reason the APU or a cart runs on a hot turnaround.
- **Wing anti-ice system (WAIS)** — hot bleed air heats the wing leading edges in icing conditions (engine bleed only — never APU air, as you saw last lesson).
- **Fuel tank inerting system (FTIS)** — bleed air is the raw material from which nitrogen-enriched air is made. You will meet this system properly in Module 6.
- **Engine starting** — bleed air spins the **air turbine starter** on each engine. This is why an engine start needs the APU (or a cart, or the other engine through the cross-bleed valve): no air, no rotation, no start.

**Leaks are the system's own emergency.** A bleed duct carries very hot air; if it leaks, it can cook structure and nearby components. So the aircraft watches itself with the **bleed air leak and overheat detection system (BALODS)**: detection loops run along the bleed ducts, divided into **eight zones**, each with independent paired loops. When a loop detects an overheat, the IASCs automatically **isolate the affected area** — closing the valves that feed it, blocking cross-bleed from it, shutting down wing anti-ice on both sides, isolating the affected air conditioning pack, and preventing APU bleed from feeding the leak. The crew sees EICAS messages and the AIR synoptic; the maintenance system (OMS) can even point to the leak's location for troubleshooting. Control on the flight deck is from the **AIR panel** on the overhead panel — L BLEED, R BLEED and APU BLEED pushbuttons, plus the XBLEED rotary switch for the cross-bleed valve (AUTO, or manually closed/open).

**Ramp cautions — the part that keeps you safe:**

- **Hot ducts, hot air.** Bleed ducting and the areas around precoolers and packs stay hot during and after operation. Air that escapes a failed duct is invisible, very hot and under high pressure — treat any suspected bleed leak area as a no-touch, keep-clear zone and report it.
- **Pressure is stored energy.** The manual's rule for pneumatic work: **relieve pneumatic pressure before doing maintenance**, and **make sure no parts have been removed before operating the pneumatic system**. Pressurizing a system with an open duct or a missing component turns air into a projectile hazard.
- **Starts move air — and engines.** During an engine start, bleed air is doing heavy work. Stay clear of intakes and exhausts (Module 1 hazard areas still apply) and expect duct temperatures and pressures to change suddenly.
- **Listen and look on the walkaround.** Hissing near duct runs, discolored or scorched panels, and EICAS bleed messages after arrival are all reportable — BALODS may already have isolated the problem, but isolation is a defect to be fixed, not a fix.

**On the ramp:** bleed air is silent, invisible and hot. If the aircraft is pneumatically live — APU running, cart connected, engines turning — assume the ducts are pressurized until you have positive proof they are not.

**Key terms:** *ECS* — environmental control system (air conditioning and pressurization). *WAIS* — wing anti-ice system. *BALODS* — bleed air leak and overheat detection system. *EICAS* — engine indication and crew alerting system. *OMS* — onboard maintenance system.

---

## Licence bridge

Hydraulics and pneumatics sit at the heart of the licence syllabus (ATA 29 and ATA 36 in the M, E and S categories alike): pump types and failure logic, reservoir and accumulator servicing, priority valves, bleed sources and regulation, and leak detection are all examined in depth at licence level. What you have here — the three-system architecture, who feeds whom, where the panels are, and the safety rules — is the picture those licence studies will hang their detail on. If you can already say which system, which pump and which panel, you are ahead of where most licence candidates start.

---

## Module 5 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACMP | AC motor pump — electrically driven hydraulic pump |
| Accumulator | Gas-charged vessel that stores hydraulic energy and absorbs pressure spikes |
| BALODS | Bleed air leak and overheat detection system |
| BAS | Bleed air system — the pneumatic supply system |
| Bleed air | Hot, high-pressure air tapped from an engine compressor or the APU |
| Bootstrap reservoir | Self-pressurizing hydraulic reservoir that feeds the pumps under positive pressure |
| CBV | Cross-bleed valve — joins the left and right bleed systems when open |
| ECS | Environmental control system — air conditioning and pressurization |
| EDP | Engine-driven pump — hydraulic pump driven by an engine gearbox |
| FWSOV | Firewall shutoff valve — stops hydraulic fluid reaching an engine pump in fire/overheat |
| HPGC | High-pressure ground connection — external air cart connection on the right WTBF |
| HPV | High-pressure valve — admits 8th-stage engine bleed when demand is high |
| IAMS / IASC | Integrated air management system / integrated air system controller |
| PRSOV | Pressure-regulating shutoff valve — regulates and can shut off engine bleed supply |
| PTU | Power transfer unit — transfers hydraulic power between systems without transferring fluid |
| QD fitting | Quick-disconnect coupling used by ground servicing equipment |
| RAT | Ram air turbine — emergency air-driven power source |
| WAIS | Wing anti-ice system |
| WTBF | Wing-to-body fairing |
