# FAM One · B767 — Module 5: Hydraulics, Landing Gear & Brakes (ATA 29, 32)

*Familiarization level. Hydraulics is the 767's muscle; the landing gear is where that muscle meets the ground. Sources: the CBT hydraulics section (general, left/centre/right systems, RAT, schematics, EICAS) and the CBT landing gear material with the ATA 29/32 Ramp and Transit notes.*

*Start-from-zero brief: a hydraulic system pushes fluid under pressure to move heavy things — flight controls, flaps, gear, brakes, steering. The 767 has three independent systems (left, centre, right) so one leak cannot take everything. Each system has its own reservoir, pumps of more than one kind, and a list of users it powers.*

---

## Lesson 5.1 — Three Systems in One Picture (ATA 29)

**Left, centre and right** hydraulic systems, each fed from its **own reservoir**, each reservoir **pressurized by bleed air** so fluid reaches the pumps positively. Quantity is measured and shown on the **EICAS status display**, with a language worth learning exactly:

- **RF** appears on the status display when a reservoir **requires refilling before dispatch — quantity below 0.75**.
- The **RSVR light** and a low-quantity advisory (e.g. **C HYD QTY**) appear when quantity falls **below 0.5**.
- The RSVR light also announces **low reservoir air pressure** with its own advisory (e.g. **C HYD RSVR PRESS**).

Each reservoir has a **standpipe**: if the system leaks, the standpipe keeps a reserve of fluid — at standpipe level the quantity reads about **0.15** — for the **reserve brakes and steering** function.

**On the ramp:** hydraulic quantity is a status-display read on every transit. RF means "fill me before dispatch", below 0.5 means the aircraft is already telling you it is thirsty — both are logbook words, not opinions.

**Key terms:** *Reservoir* — fluid store for one hydraulic system. *Standpipe* — pipe preserving a reserve quantity for emergency users. *RF* — refill-required cue below 0.75 quantity.

---

## Lesson 5.2 — The Centre System and Its Pumps

The **centre system** powers: **flight controls, flaps and slats, landing gear, alternate brakes, nose wheel steering, the hydraulic driven generator, and the tailskid**. Its pump set shows the 767's layered thinking:

- **Two electric motor-driven primary pumps.** Pump faults are annunciated by PRESS and OVHT lights with matching EICAS advisories. The **C2 pump is load-shed automatically** when only one generator operates (Module 3).
- **An air-driven demand pump**, fed by bleed air. Its selector's **AUTO** position runs it when system pressure is low or when big users operate — **landing gear, flaps/slats, ground spoilers**; **ON** runs it continuously. It is both a helper and a backup for the electric pumps.
- **A RAT pump**: the ram air turbine deploys into the airflow in flight to drive a hydraulic pump when other sources are lost.

**On the ramp:** centre-system health is flight-control health. A centre quantity or pump message is never "just hydraulics" — read its user list again before you judge it.

**Key terms:** *Demand pump* — pump that runs when demand or low pressure calls for it. *RAT* — ram air turbine, air-driven emergency power source. *Primary pump* — the normal, always-available pump of a system.

---

## Lesson 5.3 — Gear Architecture (ATA 32)

The CBT's gear description is short and complete: **two main gears and a single nose gear**. The nose gear is a **conventional steerable twin-wheel unit**. Each **main gear carries four wheels in tandem pairs** — a bogie arrangement that spreads the aircraft's weight. Hydraulic power for **retraction, extension and steering comes from the centre hydraulic system**, and an **alternate extension system** is provided for the day the normal path fails. A **tailskid** protects the rear fuselage, and **truck tilt sensors** tell the aircraft whether the main gear trucks are tilted or flat — a signal other systems use (the hydraulics material notes the main gear trucks stay un-tilted during alternate extension, which is the final signal for automatic speedbrake extension).

**On the ramp:** gear inspection is wheel-by-wheel and strut-by-strut: eight main wheels, two nose wheels, doors, locks, the tailskid, and no leak left unreported. Gear pins and their flags are part of the departure ritual — installed for ground safety, removed and counted for flight, exactly as your operator's procedure states.

**Key terms:** *Bogie/tandem pairs* — main gear wheels arranged as front-and-rear pairs on a truck. *Truck tilt* — the angle state of the main gear truck, sensed for system logic. *Alternate extension* — backup method of lowering the gear.

---

## Lesson 5.4 — Brakes, Antiskid and Steering

Normal brakes, alternate brakes and **reserve brakes and steering** form a layered stack, and the hydraulics schematics spell out the relationships: the centre system is the **primary source for alternate brakes**; **autobrake needs a full antiskid system**, while on alternate brakes antiskid remains available **only to laterally paired wheels** — a limitation with a stated operational consequence (the material notes a 20-knot crosswind limit in that degraded case). **Nose wheel steering** is centre-system powered, with the reserve system as its backup path — hence "reserve brakes **and steering**" sharing the standpipe reserve from Lesson 5.1.

**On the ramp:** brake and steering findings are system findings. A centre-system defect can be a brake defect and a steering defect at the same time — write up what the aircraft displays, and let the book connect the systems.

**Key terms:** *Alternate brakes* — backup brake source, centre-system fed. *Reserve brakes and steering* — last-resort function fed from the reservoir standpipe reserve. *Laterally paired* — left/right wheel pairs sharing antiskid in degraded mode.

---

## Lesson 5.5 — Hydraulic Servicing on the Transit

Servicing at fam level is reading and reporting done well: status-display quantities for all three systems, RF cues actioned before dispatch, reservoir pressure advisories recognized as pneumatic-side stories (Module 2), leaks traced to a system by location and quantity trend, and no reservoir ever filled with anything but the specified fluid by the book procedure. The CBT never names a fluid specification in the extracted hydraulics text used for this course — so this course does not either: the rule taught is **only the fluid the AMM specifies, never a substitute, never a mix**.

**On the ramp:** a falling quantity between transits is a leak with a schedule. Report the numbers you read, both times, exactly.

**Key terms:** *Servicing* — replenishment and checks that keep a system at dispatch state. *Quantity trend* — change in quantity between readings; the leak detector you carry in the logbook.

---

## Lesson 5.6 — Gear and Hydraulics: The Degraded Picture

The CBT schematics teach one more fam-level skill: reading what still works. Lose centre hydraulics and the inoperative list is long — normal gear operation, normal nose wheel steering, flaps and slats hydraulically — with **alternate** paths named for each: alternate gear extension, alternate flap selector, reserve brakes and steering. Lose the right and centre systems together and even **normal brakes** join the list, leaving the alternate brake path primary. Knowing the degraded map is what turns a message list into a dispatch conversation.

**On the ramp:** never summarize a hydraulic defect as "hydraulics U/S". Name the system, name the users affected, quote the messages. Precision is the mechanic's courtesy to everyone downstream.

**Key terms:** *Degraded mode* — operation with a system lost and alternates in use. *U/S* — unserviceable (avoid as a complete report; always specify).

---

## Licence bridge — Module 5

ATA 29 and 32 are heavyweight M-licence subjects. The 767's three-system architecture, standpipe reserve philosophy and alternate/reserve layering are exactly the redundancy patterns licence examinations test — this module gives you a real aircraft to hang those patterns on.

## Module 5 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Alternate extension | Backup method of lowering the landing gear |
| Demand pump | Air-driven pump running on demand or continuously |
| RAT | Ram air turbine — emergency air-driven power source |
| Reserve brakes & steering | Last-resort braking/steering fed from standpipe reserve |
| RF | Status-display cue: reservoir refill required (qty < 0.75) |
| RSVR light | Reservoir low-quantity or low-pressure warning light |
| Standpipe | Reservoir pipe preserving reserve fluid (~0.15 at its level) |
| Truck tilt | Sensed angle state of the main gear truck |
