# FAM One · A220 — Module 3: Landing Gear & Brakes

*Familiarization level. This module covers the gear you walk around on every transit: how the A220 stands on the ground, how its doors and locks work, what its wheels, tires and electric brakes do, how the nosewheel steers, and what you actually check and service on the ramp.*

---

## Lesson 3.1 — Gear Architecture From Zero

Start from zero. An airliner needs legs that do three jobs: hold the whole aircraft up on the ground, roll smoothly for taxi, takeoff and landing, and then fold away in flight so they do not create drag. Those legs are the **landing gear**.

The A220 uses a **tricycle** layout — three gear legs arranged like a tricycle:

- **Nose landing gear (NLG)** — one leg under the nose, with **two wheels**. It carries a small share of the weight and it steers.
- **Left and right main landing gears (MLG)** — one leg under each wing, each with **two wheels**. Together they carry most of the aircraft's weight.

That makes **six wheels in total**, two on every gear.

Each leg is built around a **shock strut** — in plain words, a strong telescopic leg with a built-in shock absorber. When the aircraft lands or rolls over a bump, the strut compresses and absorbs the energy instead of passing it straight into the airframe. The shiny inner part of the strut slides in and out of the outer barrel, and how much of it shows is called the **strut extension** — you will use it as a health and servicing check in Lesson 3.6.

A leg that only went up and down would fold sideways under load, so braces hold it in position:

- **Drag stays (drag braces)** — braces that resist the fore-and-aft loads, for example the drag of the wheels pulling backwards during landing and braking.
- **Side stays (side braces)** — braces that resist sideways loads and keep the leg from folding to the side.

On the A220 the main gears **retract inboard** — they fold inward, toward the center of the aircraft. The nose gear **retracts forward** — it folds forward into its bay. Retraction and normal extension are **hydraulically powered from hydraulic system No. 1**, and the system is controlled electrically through two **landing gear and steering control units (LGSCUs)**. If hydraulic power is lost, an **alternate extension** system lets the gear come down without hydraulic pressure.

Two more facts to carry with you:

- The **CS300 (A220-300) main gear is strengthened** to support the heavier aircraft, and its main tire pressures are higher.
- The **landing gear indicating system (LGIS)** uses proximity sensors to sense gear position and weight-off-wheels, and shows gear position on the **EICAS**. The same sensors feed nosewheel steering and many other systems that need to know whether the aircraft is on the ground.

**On the ramp:** three legs, two wheels each, six wheels total. Mains fold inboard, nose folds forward. If you remember the layout, every door, pin and servicing point in this module has a place to live.

**Key terms:** *NLG / MLG* — nose / main landing gear. *Shock strut* — the telescopic, shock-absorbing leg. *LGSCU* — landing gear and steering control unit. *LGIS* — landing gear indicating system. *EICAS* — engine indication and crew alerting system.

---

## Lesson 3.2 — Gear Doors and Ground Locks

**Gear doors** close the openings the gear retracts through. On the A220, all landing gear doors are **mechanically linked** to the landing gear and to the aircraft structure — in plain words, the doors are connected to the gear itself, so they move because the gear moves, not because a separate door actuator drives them.

What that looks like in practice:

- When the **nose gear is retracted, its bay is fully enclosed** by its doors.
- When the **main gears are retracted, the main wheel tires remain partially exposed** — do not report this as a defect; it is the design.
- Because the doors follow the gear mechanically, a door problem and a gear problem are often the same problem — report what you see accurately and let troubleshooting connect them.

**Ground locks — the Module 1.6 recap, applied here.** Whenever the aircraft is on its own weight or on jacks and people are working on or around the gear, **landing gear lock pins** keep the gears down and locked so they cannot retract during maintenance:

- The **nose gear pin** goes in the locking stay of the nose gear; **each main gear has its own pin** in its locking stay — three pins, one per gear.
- Every pin carries a red **REMOVE BEFORE FLIGHT** flag, so an installed pin is visible at a glance.
- When the pins are not installed, they live in the **stowage box above the observer seat** in the flight deck.
- Pins go in before jacking and before a gear swing area is prepared, and the area must be clear before any gear movement (Lesson 3.6 and the safety rules below).

**On the ramp:** doors follow the gear — no separate door motors to blame. Pins in, flags showing, before you work around a gear; pins out and stowed, flags gone, before flight. A partially exposed main tire with the gear up is normal on this aircraft.

**Key terms:** *Lock pin* — a pin installed in a gear locking stay to prevent retraction on the ground. *Locking stay* — the brace assembly the pin locks.

---

## Lesson 3.3 — Wheels and Tires

Each of the six gear positions carries a **wheel and tire assembly**. The wheels are built from **aluminum alloy hub halves** joined by high-strength steel tie bolts, with a sealing packing between the halves so the assembly is airtight with the tire fitted.

- **Main wheels:** tubeless **26-ply radial** tires, serviced with **nitrogen**. Inside the hub are **brake drive keys**, which connect the wheel to the brake unit so braking torque can do its work. Each main hub has **three thermal fuse plugs**: if brake heat becomes extreme, the plugs melt and release tire pressure in a controlled way, instead of letting the tire burst.
- **Nose wheels:** tubeless **16-ply radial** tires, also serviced with **nitrogen**. Nose wheels have no brakes — braking happens only at the main wheels (Lesson 3.4).
- **CS300 difference:** a heavier main wheel hub and higher main tire pressure, for the heavier aircraft. The main tires themselves are the same; the hub and the pressure are not.

**Tire pressure indicating system (TPIS).** The A220 does not leave tire pressure to guesswork. Every wheel has a **tire pressure sensor**, and the pressure for all six wheels is shown to the crew in **psi on the STATUS synoptic page**, through tire pressure modules (in the wheel hubcap area), axle interface modules and a tire pressure monitoring unit. Each wheel also has an inflation/deflation valve and an overpressure plug.

**Ramp inspection points** — what your eyes do on a transit:

- **Pressure:** compare the TPIS reading with the required value for the variant; a low tire is a defect to report, not a "watch it" item.
- **Wear and damage:** look for cuts, flat spots, bulges, exposed cord and foreign objects in the tread.
- **General condition:** check the wheel for cracks or damage, and look for signs of overheating around the hub after a heavy braking arrival.

**On the ramp:** nitrogen only, pressure checked against the book value for the variant — and remember the CS300 mains run higher pressure. If TPIS and what you see disagree, report both.

**Key terms:** *TPIS* — tire pressure indicating system. *Thermal fuse plug* — a plug that melts at extreme temperature to release tire pressure safely. *Ply rating* — a strength rating of the tire construction.

---

## Lesson 3.4 — Electric Brakes

On most airliners you have met before, brakes are hydraulic: fluid pressure squeezes the brake discs. The A220 is different — it has an **all-electric brake system**, one of this aircraft's signature features (you first met it in Lesson 1.1).

How it works, at familiarization level:

- The pilot presses the **brake pedals** — the upper part of the rudder pedals.
- Two redundant **brake data concentrator units (BDCUs)** control the system and send the braking commands onward.
- **Electric motor control units (EMCUs)** drive **electric motor actuators (EMAs)** at each brake — **four EMAs per brake assembly** — and the motors apply the clamping force to **carbon brake discs**, which absorb high-energy stops well.
- A wheel speed transducer in each main wheel axle feeds wheel speed back for **antiskid protection**, which is active during normal braking and during autobrake.

The functions you need to name:

- **Normal braking** — pedal braking, with antiskid.
- **Autobrake** — the aircraft brakes automatically on landing at the level selected on the AUTOBRAKE rotary switch on the landing gear panel, without pedal input; antiskid stays active.
- **Alternate braking** — selected with the ALTN BRAKE pushbutton on the landing gear panel. Braking works the same way, but there is **no antiskid protection** — the key difference to remember.
- **Parking brake** — set by the PARK BRAKE switch on the center pedestal. When set, the brakes are **mechanically locked and stay locked with electrical power off**. There is also an external PARK BRK switch on the electrical/towing service panel, used with TOW PWR for towing work (Module 1.6).

**Brake wear and temperature indication.** Sensors inside each brake assembly send **brake temperature** to the STATUS synoptic page, and the BDCUs calculate **brake wear**, also shown on the STATUS page. Wear is therefore an indication you read, not a guess you make from outside.

**On the ramp:** no brake hydraulic lines or hydraulic brake units at the wheels — do not look for them, and do not report them missing. Hot brakes after a rejected takeoff or a heavy landing are a real hazard: respect brake temperature indications and cooling times, and remember the parking brake stays on even with the aircraft powered down.

**Key terms:** *BDCU* — brake data concentrator unit. *EMCU / EMAC / EMA* — electric motor control unit / actuator controller / electric motor actuator. *Antiskid* — protection that prevents the wheels locking and skidding under braking.

---

## Lesson 3.5 — Steering

The nosewheel steering system (NWS) is **steer-by-wire**: it is controlled electronically and powered hydraulically. The pilot's input becomes an electrical command; the **LGSCUs** send it to a **steering control valve**, which sends hydraulic pressure to a **steering motor** — two hydraulic actuators working a rack-and-pinion on the nose gear — and the nosewheels turn.

There are two ways the crew steers, and they do very different amounts:

- **Steering tiller (handwheel)** — the main taxi control, on the **pilot (captain) side console**; a copilot tiller is optional. The tiller commands up to **80° either side of center**. That large angle is for taxiing under the aircraft's own power — slow, tight turns.
- **Rudder pedals** — the interconnected pedal sets also give a small steering input, up to **9° either side of center**, for straight taxi and gentle corrections at speed.

In both cases, the available steering angle **decreases automatically as aircraft speed increases** — a big tiller angle at speed would be dangerous, so the system takes it away progressively.

Two controls and one protection to know:

- **NOSE STEER pushbutton** on the landing gear panel — selects nosewheel steering OFF. Steering must be off for towing and before hydraulic power is applied with a towbar connected.
- **Rudder pedal disconnect pushbutton**, in the steering tiller — momentarily disconnects the pedals from steering so flight control checks can be done without the nosewheel moving.
- **Towing is a different case from taxiing:** the towing angle limit is **130° either side of center** (Module 1.6) — wider than the 80° powered-taxi limit, because the tug turns the gear with steering off. The towing indication box and the service panel tell you the state: **green TOWING = steering off and parking brake off, safe to tow; red NO TOWING = do not move the aircraft.**

**On the ramp:** tiller = big angles at low speed, pedals = small angles. If you are towing, steering OFF, brake OFF, green light showing — and never use the 80° taxi figure as your towing limit, or the 130° towing figure while taxiing.

**Key terms:** *NWS* — nosewheel steering system. *Tiller* — the steering handwheel on the pilot side console. *Steer-by-wire* — steering commanded electrically, powered hydraulically.

---

## Lesson 3.6 — Gear Servicing and Ramp Checks

This lesson pulls the module together into the transit routine — what you check, what you service, and the safety rules that wrap around all of it.

**Strut extension.** The visible extension of each shock strut tells you the strut is serviced and carrying its load sensibly. You met the hard numbers in Module 1.6: for **towing**, the nose gear strut extension must be between **5.7 cm (2.25 in) and 38.1 cm (15 in)** — outside that range, towing can damage strut seals and centering cams. A strut that sits unusually low or fully compressed on a transit is a finding to report, not to "service and see".

**Servicing points you will meet at fam level:**

- **Tires** — nitrogen servicing through the wheel inflation valve; pressures per variant (Lesson 3.3), cross-checked with TPIS.
- **Grounding points** — on the struts of all three gears (Module 1.8): ground the aircraft before servicing such as refueling.
- **External park brake and towing panel** — the electrical/towing service panel lets the ground crew set or release the parking brake and confirm tow status without entering the flight deck.
- **Lock pins** — installed for maintenance and jacking, stowed above the observer seat when removed (Lesson 3.2).

**The transit walk-around for the gear, in order:**

1. **Struts** — extension sensible on all three gears; no leaks, no damage.
2. **Wheels and tires** — pressure (TPIS), wear, cuts, bulges, foreign objects; hub condition.
3. **Brakes** — brake wear indication on the STATUS page where available; respect hot-brake indications.
4. **Doors and bays** — doors secure and undamaged; nothing loose or leaking in the bays you can see.
5. **Pins and protection** — lock pins as required for the work in progress, flags visible; chocks and grounding as parked.
6. **Steering and towing state** — steering and parking brake set correctly for what happens next: departure, tow, or stay.

**Safety rules for gear work (from the manual, in plain words):**

- Deactivate **probe heating before jacking** the aircraft.
- Switch **nosewheel steering OFF before applying hydraulic power**, especially with a towbar connected.
- Make sure the **area is clear before a gear swing** — nobody inside the gear travel or door travel area when the gear moves.

**On the ramp:** a good transit gear check is boring on purpose — struts, tires, brakes, doors, pins, state. Anything outside the normal picture gets written up with what you saw, where, and what the indications said.

---

## Licence bridge

Landing gear is **ATA 32** in every syllabus, and this module is the familiarization layer of the licence subject you will study in depth later: gear construction and shock absorption, extension and retraction, indication and warning, wheels, tires and braking, and steering. The M/E/S licence study adds the theory underneath what you saw here — loads, servicing fluids and pressures, brake control and antiskid theory, and the full maintenance procedures. What you learned on the ramp — layout, TPIS, electric brakes, steering angles, lock pins and the transit check — is the picture that theory will hang on.

## Module 3 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ATA 32 | The ATA chapter for landing gear |
| BDCU | Brake data concentrator unit — controls the electric brake system |
| Drag stay / side stay | Braces that hold a gear leg against fore-and-aft / sideways loads |
| EICAS | Engine indication and crew alerting system — main crew display and alerting |
| EMA | Electric motor actuator — the motor that applies an A220 brake |
| EMCU | Electric motor control unit — drives the brake EMAs |
| LGIS | Landing gear indicating system — proximity-sensor position and weight sensing |
| LGSCU | Landing gear and steering control unit |
| Lock pin | Pin in a gear locking stay that prevents retraction on the ground |
| MLG / NLG | Main landing gear / nose landing gear |
| NWS | Nosewheel steering system |
| Shock strut | The telescopic, shock-absorbing gear leg |
| STATUS page | Synoptic page showing tire pressure, brake temperature and brake wear |
| Thermal fuse plug | Hub plug that melts at extreme heat to release tire pressure safely |
| Tiller | The nosewheel steering handwheel on the pilot side console |
| TPIS | Tire pressure indicating system |
