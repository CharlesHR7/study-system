# FAM One · B737 — Module 14: Flight Controls

*Familiarization level. The anchor variant of this course is the Boeing 737NG (-600/-700/-800/-900ER). This module orients you to the flight controls of the NG at line/ramp depth. It is NOT a type course, does NOT certify you on the type, and never replaces the aircraft's current approved data.*

*Start-from-zero brief: the 737NG is a cable-and-hydraulics airplane in a fly-by-wire world — and that older architecture is exactly what makes its failure behaviour so forgiving. Read this module as one story: cables carry the pilots' intent, hydraulic units supply the muscle, and if the muscle fails, the cables can still do the job on two of the three axes.*

---

## Lesson 14.1 — Primary Controls Overview

The primary controls are conventional: **ailerons for roll, elevator for pitch, rudder for yaw**, worked by wheels, columns and pedals. The pilots' inputs travel by **mechanical cables** to **hydraulic power control units (PCUs)** at each surface, and the PCUs move the surfaces with hydraulic force. The NG is not fly-by-wire — there are no surface computers, and the cable runs are real steel runs you can see, rig and inspect.

Each primary surface is fed by **two hydraulic systems (A and B, Module 12)**, so a single hydraulic failure degrades control power but never removes it. That pairing — redundant power, mechanical signalling — is the design decision the rest of this module unpacks: spoilers share the roll task, feel units fake the feedback hydraulics would otherwise hide, and manual reversion waits behind the hydraulics if both systems fail.

**On the ramp:** cable runs, quadrants and PCUs are inspectable hardware. Frayed cables, chafed runs and leaking units are found by looking — flight controls reward the mechanic who traces the whole run, not just the surface.

**Key terms:** *PCU* — power control unit, the hydraulic actuator that moves a surface. *Cable run* — the mechanical signal path from cockpit to PCU. *Primary controls* — ailerons, elevator, rudder.

---

## Lesson 14.2 — Ailerons, Spoilers and Roll Control

Roll is a partnership. The **ailerons** deflect differentially — up on one wing, down on the other — and the **flight spoilers** assist: on the descending wing, spoiler panels rise to spoil lift and add drag, strengthening and coordinating the roll. The mix shifts with speed: at high speed, large aileron deflections can **twist the flexible wing** and lose effectiveness, so the system leans more on the spoilers, which spoil lift directly and keep their authority.

The spoiler family splits by phase of flight. **Flight spoilers** work in the air (roll assist and, via the **speedbrake lever**, in-flight speedbrake). **Ground spoilers** are locked out in flight by the air/ground logic and deploy **only on the ground**, where the speedbrake function uses **every panel** to dump lift, settle the aircraft onto its wheels and make the brakes effective.

**On the ramp:** a roll complaint is not automatically an aileron complaint — check the spoiler side of the partnership too, and remember that a panel's rest position at the gate is rigging appearance, not a verdict.

**Key terms:** *Flight spoiler* — panel working in flight for roll/speedbrake. *Ground spoiler* — panel deploying only on the ground for lift dump. *Speedbrake* — in-flight use of the flight spoilers to add drag.

---

## Lesson 14.3 — Elevator, Rudder and Trims (incl. the dorsal-fin note)

Pitch is controlled by the **elevator** and trimmed by the **whole horizontal stabilizer**, driven electrically by the pilots' trim switches or the autopilot and manually by the **trim wheels** beside the pedestal — wheels you will see spinning in flight, which is normal. Yaw is controlled by the **rudder**, assisted by the **yaw damper**, which makes small automatic rudder inputs to damp the swept wing's **Dutch roll** tendency without noticeably moving the pedals. Rudder and aileron trim complete the set.

*Difference note (Classic heritage, tagged — not an NG design claim):* the NG's vertical fin carries a long **dorsal fin extension** running forward along the fuselage. The extension adds vertical-tail effectiveness at high angles of attack and in sideslip. Its story starts with the Classic generation: higher-thrust CFM56 engines and longer fuselages demanded more directional authority than the original short fin gave, and the dorsal extension grew the fin's effective area without raising its height; for the NG the fin was made taller as well, with the dorsal extension retained. The detailed numbers of that heritage story are parked in this module's VALIDAR log — the shape and its purpose are what familiarization needs.

**On the ramp:** stabilizer position is read against the trim indication before you judge an elevator complaint — half of "elevator" reports are trim-state reports wearing the wrong name.

**Key terms:** *Stabilizer trim* — pitch trim by moving the whole tailplane. *Yaw damper* — automatic Dutch-roll damping via small rudder inputs. *Dorsal fin* — the fin's forward leading-edge extension. *Dutch roll* — coupled yaw-roll oscillation of swept-wing aircraft.

---

## Lesson 14.4 — Flaps, Slats and High-Lift

The cruise wing is too small and too clean to fly slowly, so the NG reshapes it for the airport. **Trailing-edge flaps** increase area and camber for take-off and landing lift. The leading edge is shared between two devices: **Krueger flaps inboard** and **slats outboard**, extending together with the trailing-edge flaps as one scheduled high-lift system driven from the flap lever.

The slats work in **two stages**: an **extended** position for take-off and a **full-extend** position for landing that opens the slot further for maximum low-speed performance. High-lift position is safety-critical information, so the leading-edge devices have their own **annunciator panel** (Lesson 14.6): a device out of position is shown, not assumed.

**On the ramp:** walk the leading edge with your eyes open — slat and Krueger condition, tracks and actuator leaks are transit-check items, and a device that sits differently from its mirror on the other wing is a finding, not a curiosity.

**Key terms:** *High-lift system* — flaps + leading-edge devices as one system. *Slat* — movable outboard leading-edge device. *Krueger flap* — inboard leading-edge panel rotating out from the lower surface. *Camber* — wing curvature, increased by flap extension.

---

## Lesson 14.5 — Feel, Centering and Manual Reversion

Powered controls would feel the same at every speed, so the NG fakes the feedback honestly: **artificial feel and centering units** give the pilots forces that grow with deflection and speed, returning the controls toward centre when released. At high Mach, **Mach trim** quietly adjusts pitch trim to counter the swept wing's nose-down **Mach tuck** tendency, so the crew does not have to trim against it by hand.

The architecture's finest hour is its worst case. With **both hydraulic systems lost**, the ailerons and elevator enter **manual reversion**: the cables move the surfaces directly, with aerodynamic tabs helping the pilots' forces — heavy, honest, flyable control. The **rudder has no manual reversion** — its air loads are too high for muscle power — so it is protected instead by a **third power source, the standby hydraulic system**, driving its own standby rudder PCU.

**On the ramp:** manual reversion is why cable condition is flight-critical, not cosmetic. A cable run you would not trust with the whole airplane is a cable run that gets written up — because one day it may carry the whole airplane.

**Key terms:** *Artificial feel* — generated control forces proportional to speed/deflection. *Centering* — spring return of controls toward neutral. *Mach trim* — automatic pitch-trim compensation for Mach tuck. *Manual reversion* — direct cable control of a surface without hydraulics. *Standby rudder PCU* — rudder unit powered by the standby system.

---

## Lesson 14.6 — Indications and Ramp Checks

Flight-control state is annunciated where the crew can use it: flap and slat position indication, and the **leading-edge annunciator panel**, where **amber means a device is in transit or not in its commanded position** and **green means extended (EXT / FULL EXT as commanded)** — EXT and FULL EXT are distinct green indications per device, not one merged light. Control checks before departure prove the other half of the promise: every surface moving **freely through its full travel**, in the correct sense, with no restriction or stiffness.

On the ground, powered checks are machinery work. Spoiler and speedbrake checks can deploy **every panel, including the ground spoilers**, at full hydraulic speed and force: the wing area is cleared, the check is announced, and nobody works on or near the wing while it runs. Findings that stop a check are functional ones — restricted travel, wrong sense, a device that disagrees with its indication — while normal appearances (trim wheels turning with electric trim, small rest-position differences between panels) are recognised and left alone. The same judgement applies to the **actuator drain bottles**, which collect the small internal leakage hydraulic actuators normally pass: fluid visible in a bottle at a low level is the drain system working as designed, reported by trend rather than treated as a stop item.

**On the ramp:** a flight-control check is a conversation between flight deck and ground with headsets, clear calls and a clear wing. If any part of that chain is missing, the check does not start.

**Key terms:** *Annunciator panel* — the leading-edge device position lights. *Full-and-free check* — proving unrestricted, correct-sense control travel. *Transit* — a device moving between positions, shown amber.

---

## Licence bridge — Module 14

ATA 27 at licence level is about the integrity of a chain: input, signal, power, surface, indication. The NG's cable-and-PCU chain is unusually inspectable, and Part-66 practice expects you to exploit that — trace runs, prove travel, respect powered checks. Manual reversion and the standby rudder are the two failure stories an examiner will walk you through; this module gives you both at the depth the licence builds on.

## Module 14 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Aileron | Primary roll control on the wing trailing edge |
| Artificial feel | Generated control force proportional to speed and deflection |
| Dorsal fin | Forward extension of the vertical fin's leading edge |
| Dutch roll | Coupled yaw-roll oscillation damped by the yaw damper |
| Flight spoiler | Spoiler panel active in flight (roll assist / speedbrake) |
| Ground spoiler | Spoiler panel deploying only on the ground (lift dump) |
| Krueger flap | Inboard leading-edge high-lift panel |
| Mach trim | Automatic pitch-trim compensation for Mach tuck |
| Manual reversion | Direct cable control without hydraulic power (aileron/elevator) |
| PCU | Power control unit moving a primary surface |
| Slat | Outboard leading-edge high-lift device (extend / full extend) |
| Yaw damper | Automatic small rudder inputs damping Dutch roll |
