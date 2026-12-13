# FAM One · ATR 72 — Module 8: Landing Gear & Brakes (ATA 32)

*Familiarization level. This module teaches the ATR 72-202 the way a ramp and transit mechanic meets it: what it is, where things are, what you check, what you service, and what you never touch without the current data. It is NOT a type course and it does NOT certify you on the type. The anchor variant is the ATR 72-202.*

*Start-from-zero brief: the ATR's gear is its visual signature — a high-wing aircraft cannot hang long legs from its wing, so the whole tricycle gear lives in the fuselage. Everything in this module follows from that one decision: fuselage stowage, Green hydraulics for movement, Blue hydraulics for steering and emergency braking, gravity for the emergency extension, and a tail that needs propping while passengers use the rear door.*

---

## Lesson 8.1 — Gear Architecture and Doors

The ATR 72-202 landing gear is a **retractable tricycle gear housed in the fuselage, electrically controlled and hydraulically actuated**. The **main gears** are lever-type legs, each with **two wheels and an oleo-pneumatic shock absorber**, stowed **partly below the passenger cabin floor and partly in a dedicated fuselage fairing (sponson)** on each side — the bulges you see along the lower fuselage. The gears are **not** stowed in the engine nacelles; that is the Dash 8's solution, and confusing the two is the classic ATR recognition error. The **nose gear retracts forward** into a bay in the nose, and likewise carries **two wheels and an oleo-pneumatic shock absorber**. Gear doors are operated by the gear itself as it travels.

Two smaller members complete the picture. A **non-retractable tail bumper** at the rear fuselage protects the structure if take-off or landing attitude exceeds about **8°**; it has a skid shoe and a **red indicator** that shows whether it has struck the ground. And because the passenger door is at the rear, a **tail prop (tail stand)** is part of the gear story — Lesson 8.5 covers it.

**On the ramp:** the low fuselage stance is normal for this type — the aircraft sits close to the ground by design. What is not normal is a visibly uneven stance: compare oleo extensions left and right before you accept "it always sits like that."

**Key terms:** *Tricycle gear* — two main gears plus a nose gear. *Sponson/fairing* — the fuselage side bulge housing each main gear. *Oleo-pneumatic* — oil-and-gas shock absorber. *Tail bumper* — rear fuselage strike protection with a red contact indicator.

---

## Lesson 8.2 — Extension/Retraction and Free-Fall

Normal gear movement is **Green-system hydraulics**. The **two-position gear lever on the central instrument panel (4VU)** commands, **through the MFCs**, an **electrically controlled selector valve** (mounted at the front of the left main gear area) that ports Green pressure to the **uplock boxes, the unlocking actuators and the gear actuators**. Selecting UP also **brakes the main wheels automatically**, so they stop spinning before entering their bays. On the ground, an **anti-retraction logic** protects the aircraft: with all three shock absorbers compressed, the MFCs keep the lever's latch solenoid de-energised and the **lever is mechanically locked** — the gear cannot be selected up on the ground.

Position detection and indication are **doubled**: a **primary system run by MFC module 1A** shows gear position on the **main instrument panel**, and a **secondary system run by MFC module 2A** shows it on the **overhead panel**. Each system has its own proximity sensors (downlock and weight-on-wheels) and uplock limit switches, and each commands extension/retraction monitoring, the anti-retraction function and the **LDG GEAR NOT DOWN warning**. The rule the crew lives by: **the gear is considered down only when three green lights are shown**, one per leg; a **red UNLK light** (also repeated in the lever grip) means a leg is not locked in the selected position. Below **500 ft** on approach with the gear not down, flaps at 30° and power low, the warning becomes a **continuous repetitive chime with Master Warning** that the Master Warning pushbutton cannot cancel — only the EMER AUDIO CANCEL can silence it.

If hydraulics or electrics fail, the gear **free-falls**. A **push/pull handle at the rear of the pedestal** mechanically unlocks the gears through gearboxes and the uplock boxes; the gears then extend **by gravity and aerodynamic force**, helped by **free-fall assisters — a mechanical assister for the nose gear and pneumatic assisters for the main gears** — and lock down. The emergency selector-valve spool simultaneously dumps both gear lines to return and cuts off the pressure inlet, so no trapped pressure can fight the fall.

**On the ramp:** after any gear transit snag, the two questions are "which system is showing it — primary or secondary?" and "do both agree?" A disagreement between the two independent systems is itself the defect report; if the two disagree, the source treats the **nose gear downlock position as the reference**.

**Key terms:** *Selector valve* — electrically controlled valve porting Green pressure to the gear. *Uplock box* — the lock that holds a gear up. *UNLK* — red unlocked indication. *Free-fall assister* — device helping gravity extend a gear in the emergency system. *WOW* — weight-on-wheels sensing (WOW 1 and WOW 2, one per MFC channel).

---

## Lesson 8.3 — Brakes and Anti-Skid

Braking is on the **four main wheels only** (the nose wheels are unbraked). Each brake is a **multi-disc carbon brake worked by a set of five hydraulic pistons**, fitted with an **automatic wear adjuster, a wear indicator pin and an overheat detector**. The wheels carry **tubeless tyres** and **fusible plugs** (Lesson 8.6).

Two independent braking modes are provided. **Normal braking** is controlled by the **pilots' brake pedals** and supplied by the **Green system**: pedal master cylinders generate a command pressure that a metering valve converts into Green brake pressure, which the **anti-skid module** then meters wheel by wheel. **Emergency and parking braking** is controlled by the **combined emergency/parking brake handle** and supplied by the **Blue system** through its own accumulator: the handle's **EMER position applies a metered pressure (500 psi in the course source)**, the **PARKING position applies full pressure (3,000 psi)**, and with Blue pressure lost the **accumulator still provides at least six full-pressure applications**, its pressure shown on a triple indicator. Hydraulic fuses in the brake lines protect either system against a burst line draining it.

The **anti-skid system** is active **as soon as the gear is down and locked and while aircraft speed is above 10 knots**. **Four wheel-speed transducers** (one per main wheel) feed a control box, which drives the electro-hydraulic anti-skid module to hold each wheel at the edge of skid — maximising stopping power while minimising tyre and brake wear. It also provides **touchdown protection** (brake application is inhibited until the wheel has spun up — the source describes inhibition until about **35 knots / 5 seconds** after touchdown), **locked-wheel (cross) protection** against a tyre bursting, and **low-speed cut-out**. With anti-skid OFF, skid protection is lost and the crew must modulate the pedals themselves. **Brake temperature** is monitored: an overheat (the source gives **above 160 °C**) lights the **amber HOT light on the BRK TEMP panel, the WHEEL caption on the CAP, a caution and a single chime**, and stores a fault code in the MFC.

**On the ramp:** the parking brake state is a safety state, not a detail. Before any ground work around the wheels, confirm what is holding the aircraft — parking brake, chocks, or both — and remember the accumulator means the brakes can still bite with every system shut down.

**Key terms:** *Carbon multi-disc brake* — the main-wheel brake unit. *Anti-skid* — wheel-by-wheel brake metering against skidding. *Touchdown protection* — inhibition of braking until wheel spin-up. *Wear pin* — brake wear indicator. *Accumulator* — Blue-system stored pressure for emergency/parking braking.

---

## Lesson 8.4 — Nose Wheel Steering

Nose wheel steering is **manually controlled, hydraulically actuated and electrically disabled in flight**: the captain turns a **handwheel on his left lateral console**, the command reaches a control valve **mechanically**, and the **Blue hydraulic system** provides the force through a steering actuator, with a feedback device that stops the movement exactly where the handwheel put it. A **guarded switch beside the handwheel** can depressurise the system. Two conditions must be met for steering to work: the **nose gear must be down** (a selector valve connects the control valve to Blue pressure and return only then) and the **solenoid valve must be energised on the ground** (all three shock absorbers compressed) — which is why no steering movement is possible in flight, where the system sits connected to return with pressure in standby.

The travel limits are the numbers every ATR ramp agent should know: **±60° under power**, and **up to 91° during towing with no hydraulic pressure in the system**. In flight a centring mechanism returns the wheel to centre. If the **Blue system is lost**, the aircraft is steered on the ground by **differential braking and differential engine power** — slower and wider, but a recognised, workable fallback.

**On the ramp:** steering angle is a towing limit before it is a taxi number. The 91° figure exists only with the system depressurised; forcing a pressurised wheel anywhere near it fights the actuator with the towbar — a contest the gear always loses.

**Key terms:** *Handwheel* — the captain's steering control. *Follow-up servo* — the feedback that makes the wheel stop where commanded. *Differential braking* — steering by braking one side more than the other.

---

## Lesson 8.5 — Gear Pins, Safety and Towing

Ground safety on a retractable gear starts with **ground locking (downlock) pins/sleeves**: mechanical devices that lock the gear down while people work on or under the aircraft. Their golden rule is absolute — **they are removed before flight, and the removal is verified**, streamers accounted for, because a pinned gear cannot retract.

The ATR adds one type-specific device to the standard set: the **tail prop**. It **must be placed before passenger boarding and deplaning**: the course source warns that **as few as seven people gathered at the rear of an otherwise empty aircraft can tip it onto its tail**, because everyone boards and leaves through the rear door. When not in use, the prop is **stowed in the aft unpressurised area, behind the rear pressure bulkhead**. The **tail bumper** of Lesson 8.1 is checked at the same time: **inspect it on every walkaround, and read the red indicator** — no sign of scraping, the aircraft can go; signs of scraping, maintenance action is required before dispatch.

Towing pulls the lessons together. **If the aircraft is to be towed with the steering system pressurised, the steering must be selected OFF** at the guarded switch by the handwheel, so the towbar — not the servo — controls the nose wheel. Depressurised, the wheel may be deflected up to the **91° towing limit** of Lesson 8.4. Chocks, the parking brake state (Lesson 8.3's accumulator warning applies in full), a qualified person on brakes, and communication with the flight deck complete the standard towing picture.

**On the ramp:** pins, prop and chocks are one system of habits: what goes on to protect the aircraft on the ground must provably come off — or stay on, in the prop's case, until loading is finished — before the aircraft moves or flies. Count them out, count them in.

**Key terms:** *Ground locking pin/sleeve* — mechanical downlock safety device for ground work. *Tail prop* — support preventing tail tipping during rear-door loading. *Remove before flight* — the streamer marking any device that must not fly.

---

## Lesson 8.6 — Wheels, Tyres and Ramp Inspection

The wheels are fitted with **tubeless tyres** — the tyre seals directly against the rim, with no inner tube. Tubeless does not mean maintenance-free: **pressures are checked against the aircraft's placarded/approved (AMM) values and serviced with dry nitrogen**, and a tyre that has run flat is changed and inspected, never just re-inflated. (This course deliberately does not quiz the -202's exact tyre pressure figures: they are an AMM/placard item that must be read off the aircraft's current data, not memorised from a familiarization course.)

Heat protection is built into the wheel: **fusible plugs** in the main wheels **melt at about 177 °C** of wheel temperature and **deflate the tyre in a controlled way before brake heat can burst it** — the same figure public hot-brake guidance gives for fusible plugs generally. That number explains the ramp rule for hot brakes: **never approach a hot wheel from the side, in line with the axle**; debris from a burst travels sideways. Approach, if you must, from **fore or aft**, and let the brake cool on its own.

The transit **walkaround** of the gear reads, leg by leg: **tyre condition, tread and any cuts or flat spots; brake wear indicator pins; oleo extension sensible and even; hydraulic leaks; downlock and safety-device state; and the tail bumper's red indicator** (Lesson 8.5). Brake overheat history shows on the BRK TEMP panel (Lesson 8.3) — a HOT event is an inspection, not just a light to reset.

**On the ramp:** the gear tells you how the last sector went — tyre wear, brake pins, a struck tail bumper, a hot brake. The walkaround is where you read it, before the next sector writes another chapter.

**Key terms:** *Tubeless tyre* — tyre sealing on the rim without an inner tube. *Fusible plug* — wheel plug that melts (≈177 °C) to deflate a hot tyre safely. *Nitrogen servicing* — dry nitrogen used for tyre inflation. *Wear indicator pin* — pin showing remaining brake life.

---

## Licence bridge — Module 8

ATA 32 is one of the most heavily examined licence chapters: gear actuation and emergency extension, anti-skid logic, steering limits, brake energy and wheel thermal protection are all standard syllabus ground. This module has given you those ideas on one real, slightly unusual type — fuselage-mounted gear, colour-split hydraulics, a tail prop — which is exactly the kind of concrete anchor that makes the generic licence theory stick.

## Module 8 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Anti-skid | Wheel-by-wheel brake metering; active with gear downlocked above 10 kt |
| Downlock | The locked-down state of a gear leg (three green lights = all down) |
| Free-fall | Emergency extension by gravity/aerodynamic force after mechanical unlocking |
| Fusible plug | Wheel plug melting at ≈177 °C to deflate a hot tyre safely |
| Green / Blue | Hydraulic systems: Green = gear + normal brakes; Blue = steering + emergency/parking brakes |
| Oleo-pneumatic | Oil-and-gas shock absorber strut |
| Sponson | Fuselage side fairing housing a main gear |
| Tail bumper | Rear strike protection; red indicator shows ground contact |
| Tail prop | Ground support preventing tail tipping during rear-door loading |
| UNLK | Red indication that a gear leg is not locked as selected |
| Uplock box | Lock holding a gear in the retracted position |
| WOW | Weight-on-wheels sensing, duplicated as WOW 1 / WOW 2 |
