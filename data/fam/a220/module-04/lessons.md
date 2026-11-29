# FAM One · A220 — Module 4: Flight Controls

*Familiarization level. This module explains how the A220 is flown: fly-by-wire with sidesticks instead of control columns, the surfaces that roll, pitch and yaw the aircraft, the spoilers that do three jobs at once, the slats and flaps that make slow flight possible, trimming with the whole horizontal stabilizer — and how to stay safe around surfaces that can move with power on.*

---

## Lesson 4.1 — Fly-By-Wire From Zero

Start from zero. To fly, an aircraft must tilt and turn in the air, and the pilot does that by moving surfaces on the wings and tail. On an older airliner, the pilot's control column and pedals are connected to those surfaces by **cables, rods and bellcranks** — move the column, and steel cables physically pull the surface. The pilot even feels the air loads back through the cables.

The A220 has **no such cable run** for its primary controls. It is a **fly-by-wire (FBW)** aircraft:

- The pilot moves an **inceptor** — on this aircraft, a **sidestick** for pitch and roll, and rudder pedals for yaw.
- That movement is converted into **electrical signals**.
- **Flight control computers** read the signals, work out what the pilot is asking for, and command the actuators at each surface to move it by the right amount.
- The aircraft responds, sensors measure that response, and the result is fed back to the computers — a continuous loop that keeps the aircraft doing what the pilot intended.

The computers in that loop, at fam level:

- **PFCCs** — three **primary flight control computers**. Only one is in control at a time; the other two stay in standby. The crew can switch a PFCC off from the PRIM FLT CTRL panel, and control passes to a remaining computer.
- **IIMs** — inceptor interface modules, which carry the inceptor positions to the computers.
- **REUs** — remote electronic units, which carry the commands out to the surface actuators. Two or more REUs serve each surface, for redundancy.
- **AFCU** — an alternate flight control unit, an independent backup path you will meet in Lesson 4.6.

At the surfaces themselves, the primary controls are moved by hydraulic **power control units (PCUs)** — the computers command electrically, but hydraulic power does the heavy pushing (the horizontal stabilizer is the exception; it is electrically actuated — Lesson 4.5).

What FBW buys the pilot: the computers can also accept automatic commands — the **autopilot** flies through the same path — and in normal operation they protect the aircraft from being flown outside its safe envelope (Lesson 4.6).

**On the ramp:** no cables to inspect between the flight deck and the surfaces — the "connection" is wiring, computers and hydraulic actuators. A sidestick that feels free on the ground is normal; the surface only answers when the system is powered and commanded.

**Key terms:** *FBW* — fly-by-wire. *EFCS* — electronic flight control system. *Inceptor* — a pilot control that produces an electrical input (sidestick, pedals). *PFCC* — primary flight control computer. *PCU* — power control unit, the hydraulic actuator at a surface. *REU* — remote electronic unit.

---

## Lesson 4.2 — Primary Surfaces

The **primary flight controls** are the three surface groups that control the aircraft's attitude. Learn them by what each one does to the aircraft:

- **Ailerons — roll.** One aileron on the trailing edge of each wing, toward the outboard end. They move in opposite senses — one goes up while the other goes down — so one wing lifts more and the other less, and the aircraft **rolls** (banks) around its nose-to-tail axis. The pilot commands roll with sideways sidestick movement. Each aileron is driven by **two hydraulic PCUs**.
- **Elevators — pitch.** One elevator on each side of the horizontal stabilizer, at the tail. They move **together, in the same direction**: elevators up, the tail is pushed down and the nose rises; elevators down, the nose drops. That nose-up / nose-down motion is **pitch**, commanded by fore-and-aft sidestick movement. Each elevator is driven by **two hydraulic PCUs**. Note for later: the elevators have **no trim function** — pitch trim is done by moving the whole stabilizer (Lesson 4.5).
- **Rudder — yaw.** A single rudder on the trailing edge of the vertical stabilizer (the fin). It swings left or right and **yaws** the aircraft — points the nose left or right around the vertical axis. It is commanded by the **rudder pedals**, not the sidestick. The single rudder is driven by **three PCUs, each fed by a different hydraulic system**.

A ground detail worth knowing: after engine shutdown, the PCUs of the ailerons, elevators and rudder also act as **gust locks** — they restrain the surfaces against wind loads while the aircraft is parked.

Where you see them: aileron, elevator, rudder and spoiler positions and status are shown on the **FLT CTRL synoptic page**; trim positions and slat/flap position appear on the **EICAS**.

**On the ramp:** roll = ailerons, pitch = elevators, yaw = rudder. If a surface check is being run, each group has its own unmistakable motion — opposite for ailerons, together for elevators, sideways for the rudder — and none of them should ever move as a surprise (Lesson 4.6).

**Key terms:** *Roll / pitch / yaw* — rotation around the longitudinal / lateral / vertical axis. *Gust lock* — restraint that protects a parked surface from wind loads; here, a function of the PCUs after shutdown.

---

## Lesson 4.3 — Spoilers and Multifunction Spoilers

**Spoilers** are panels on the **top surface of the wing** that hinge upward into the airflow. Raising a panel "spoils" the smooth airflow over that part of the wing and reduces its lift. That simple action does three different jobs on the A220.

The hardware: **eight multifunction spoilers (MFS)** — four panels on each wing — each driven by a **single hydraulic PCU**, plus **two ground spoilers**, one on each wing, each driven by a single actuator. The multifunction spoilers are part of the fly-by-wire system; the crew also has a **flight spoiler control lever (FSCL)** on the center pedestal to command lift dumping manually.

The three jobs:

- **Roll assist.** In flight, when the pilot commands a roll, the MFS panels on the wing that needs to drop rise to help the ailerons — the wing loses lift and goes down faster. The spoilers and ailerons work as a team.
- **Speedbrake / lift dumping in flight.** Pulling the FSCL raises the MFS panels on both wings together. Lift drops and drag rises, so the aircraft can descend or slow down without gaining speed. This is the in-flight "air brake" function.
- **Ground spoilers on landing.** On touchdown, the spoilers deploy to **dump lift** — the aircraft's weight settles firmly onto the wheels, which makes the wheel brakes effective, and the raised panels add drag to help stop. The dedicated **ground spoilers** work only in this ground role; the MFS panels join them.

Why "multifunction" is the right name: the same panel that helps you roll at altitude is a speedbrake in the descent and a lift dumper on the runway — the computers decide which job a panel does, moment by moment.

A maintenance detail: MFS PCUs and ground spoiler actuators can be locked in the extended position with **locking collars**, secured by a T-handle pin with a REMOVE BEFORE FLIGHT flag, for access or for spoiler removal and installation.

**On the ramp:** spoiler panels up on a parked aircraft usually mean a check or maintenance is in progress — and a locked spoiler must carry its collar and flag. Never lean on, or put tools on, a spoiler panel: it is a powered surface (Lesson 4.6).

**Key terms:** *MFS* — multifunction spoiler. *FSCL* — flight spoiler control lever. *Lift dumping* — deliberately destroying lift with spoilers, in flight or on the ground.

---

## Lesson 4.4 — High Lift: Slats and Flaps

Why do slats and flaps exist? A wing shaped for fast, efficient cruise flight is a poor wing at low speed: at takeoff and landing speeds it cannot make enough lift, and the aircraft would stall. The answer is to **temporarily change the wing's shape** for the slow phases of flight — that is the **high lift system**, and on the A220 it is a **non-EFCS** system: it is not part of the fly-by-wire primary controls.

- **Slats** — panels at the **leading edge** (front) of the wing that extend forward and down. The A220 has **four slat surfaces per wing** (eight in total), driven by 16 slat actuators through rack-and-pinion assemblies.
- **Flaps** — panels at the **trailing edge** (rear) of the wing that extend rearward and down. The A220 has **two flap surfaces per wing** — one inboard and one outboard (four in total), driven by eight flap actuators on carriage-and-roller tracks.

Extended slats and flaps make the wing bigger and more curved, so it produces much more lift at low speed — at the cost of drag, which is welcome on approach and unwanted in cruise, where everything is retracted flush.

**Control.** One lever does it all: the **slat/flap control lever (SFCL)** on the center pedestal, with **six detent positions, 0 to 5** — 0 is everything retracted, 5 is full extension for landing, and the positions in between are the takeoff and approach steps. The lever moves freely from 0 up to 5, but coming back from 5 to 0 it must stop at **two gated positions, 4 and 2**, and the handle has a finger-lift feature to move it — protection against retracting everything in one careless sweep. If the lever system fails, a guarded **ALTN FLAP** switch drives the slats and flaps to the equivalent of **position 3**, whatever the lever says.

Behind the lever, two **slat/flap electronic control units (SFECUs)** command power drive units (PDUs) that turn the transmission shafts to the actuators. The system watches itself: brakes hold the surfaces when hydraulic pressure is off or lost, and **skew and asymmetry protection** stops the system if one side or one panel does not move with the others — a surface moving unevenly is stopped, not forced.

Positions are displayed on the **EICAS** (SLAT/FLAP) and on the FLT CTRL synoptic page.

**On the ramp:** slats out with engine cowls open can injure people and damage the aircraft — the system carries an explicit warning to **flag the SFCL whenever the engine cowlings are open**, and never extend slats in that condition. Slat and flap travel areas stay clear whenever the system can move.

**Key terms:** *High lift* — extra lift from slats and flaps at low speed. *SFCL* — slat/flap control lever (positions 0–5). *SFECU* — slat/flap electronic control unit. *PDU* — power drive unit. *Skew* — uneven movement across a surface, detected and stopped by the system.

---

## Lesson 4.5 — Trims and the Horizontal Stabilizer

**Trim**, in plain words, is removing a constant force. If the pilot had to hold sidestick pressure for the whole flight to keep the nose where it belongs, flying would be exhausting and imprecise. Trimming re-balances the aircraft so it holds its attitude with the controls neutral — and, for pitch, it also reduces drag, because a trimmed aircraft is not fighting its own elevator.

The A220's trim map:

- **Aileron trim and rudder trim** exist, commanded from the combined **aileron/rudder trim panel** on the center pedestal. Their positions show on the EICAS.
- **There is no elevator trim.** Pitch trim is done differently — by moving the whole **horizontal stabilizer**.

**The horizontal stabilizer trim system (HSTS).** The entire horizontal stabilizer pivots to a new angle, set by an **electromechanical horizontal stabilizer trim actuator (HSTA)**:

- The HSTA is driven by **two electric motors in an active-standby arrangement** on a single shaft, through gearing to a ball screw. A **no-back assembly and an electric brake** prevent the stabilizer from moving when it is not commanded — a stabilizer that ran away on its own would be a serious emergency, so it is mechanically prevented from back-driving.
- A single **motor control electronics (MCE)** unit commands the HSTA from EFCS signals and from the trim switches.
- **Pitch trim switches are on each sidestick.** Each switch is actually **two switches that must be pressed simultaneously**, and then moved fore or aft together, to run the trim — a deliberate two-action design so trim cannot be run by an accidental single touch.

When the stabilizer is trimmed correctly, the elevator can sit near neutral: the stabilizer does the steady holding work, the elevator stays free for maneuvering, and drag is lower than it would be with a permanently deflected elevator.

**On the ramp:** the stabilizer is a large, powered, moving surface — its leading edge sweeping up or down moves a lot of metal through a lot of space. Treat its whole travel range as a no-go area whenever flight controls or trim can be powered (Lesson 4.6), and report any uncommanded stabilizer movement immediately.

**Key terms:** *HSTA* — horizontal stabilizer trim actuator. *HSTS* — horizontal stabilizer trim system. *MCE* — motor control electronics unit. *No-back* — a device that prevents an actuator being driven backwards by air loads.

---

## Lesson 4.6 — Control Laws and Ramp Safety

**Control laws — how much help the computers give.** The EFCS does not have just one way of working. At familiarization level, think of it as three levels of computer help, from full help down to the simplest backup:

- **Normal mode.** The full system. Pilot inputs go from the inceptors through the IIMs to the one PFCC in control, and out through the REUs to the surface PCUs. The computers shape the response and provide **envelope protection** — the aircraft is protected from being flown outside its safe limits — and the **autopilot is available**.
- **Direct modes (degraded).** If the data the computers need is lost, the system steps down. In **PFCC direct mode**, envelope protection and the autopilot are lost, but the computers still pass commands. If the PFCCs themselves are lost, **REU direct mode** takes over: the REUs process the pilot's inputs and send them **directly** to the surface PCUs — command-by-wire, with the surface following the control input in a simple, direct relationship. The aircraft still flies; the pilot simply has less computer help and must respect the limits personally.
- **AFCU direct mode (deepest backup).** If even the REU path cannot meet the minimum requirement on an axis, the **alternate flight control unit** takes over one actuator on each primary surface for that axis, through its own independent sensors and wiring — it does not rely on the IIMs or REUs. This is an abnormal situation that requires **landing at the nearest suitable airport**. In AFCU direct, automatic ground spoiler and MFS deployment on landing is not available, though the crew can still use the FSCL for proportional lift dumping.

The pattern to remember: **normal → direct → AFCU direct** — each step removes computer help, never the pilot's ability to fly the aircraft.

**Ramp safety around flight controls.** Everything in this module moves with hydraulic or electric power, fast and with great force, and fly-by-wire surfaces can move **without anyone touching a control** — during power-up, checks, and system tests. The rules:

- **Never stand in the travel path of any powered surface** — aileron, elevator, rudder, spoilers, stabilizer, slats or flaps — and never place any part of your body between a surface and the structure.
- **Make sure the area is clear before moving powered flight control surfaces**, and confirm the check is finished before you approach.
- **Do not extend the slats with the engine cowls open** (Lesson 4.4) — flag the SFCL when cowls are open.
- Use the safety devices the aircraft provides: a **sidestick lockout pin** (with REMOVE BEFORE FLIGHT flag; the sidestick bellows must be lifted to fit it and reseated after removal) prevents sidestick movement during maintenance, and **spoiler locking collars** lock spoiler actuators extended for access work.
- During flight control checks on the ground, the crew uses the **rudder pedal disconnect** so the nosewheel does not sweep while the pedals move (Module 3, Lesson 3.5) — know which checks are running before you walk the aircraft.

**On the ramp:** a flight control surface at rest is not a safe surface — it is a surface that has not moved yet. Power on means travel paths stay empty, including yours.

**Key terms:** *Control law / mode* — the level of computer processing between pilot input and surface movement. *Envelope protection* — computer limits that keep the aircraft inside its safe flight envelope in normal mode. *AFCU* — alternate flight control unit, the independent backup control path.

---

## Licence bridge

Flight controls are **ATA 27**, a core subject in the M/E/S licence syllabus. This module is its familiarization layer: the licence study builds the full theory underneath it — control surface aerodynamics, actuation and PCU operation, fly-by-wire architecture and control laws, high lift devices and their protection systems, trim systems, and the rigging, inspection and functional-test procedures you will one day sign for. The picture you take from here — sidesticks and computers instead of cables, three primary surfaces, multifunction spoilers, slats and flaps on one lever, and a trimming stabilizer — is exactly the map the licence theory will fill in.

## Module 4 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AFCU | Alternate flight control unit — independent backup flight control path |
| Aileron | Wing trailing-edge surface that controls roll, working as an opposite pair |
| ATA 27 | The ATA chapter for flight controls |
| EFCS | Electronic flight control system — the A220 fly-by-wire system |
| Elevator | Stabilizer trailing-edge surface that controls pitch, working as a matched pair |
| Envelope protection | Computer protection keeping the aircraft inside safe limits in normal mode |
| FBW | Fly-by-wire — controls commanded electrically, with computers between pilot and surface |
| FSCL | Flight spoiler control lever |
| HSTA | Horizontal stabilizer trim actuator — electromechanical, twin-motor |
| Inceptor | A pilot control producing an electrical input (sidestick, rudder pedals) |
| MCE | Motor control electronics unit — commands the HSTA |
| MFS | Multifunction spoiler — roll assist, speedbrake and lift dumping from one panel |
| PCU | Power control unit — hydraulic actuator at a flight control surface |
| PFCC | Primary flight control computer (three installed, one in control at a time) |
| REU | Remote electronic unit — carries commands to the surface actuators |
| Rudder | Fin trailing-edge surface that controls yaw, driven by three PCUs |
| SFCL | Slat/flap control lever — six detents, 0 (retracted) to 5 (full) |
| SFECU | Slat/flap electronic control unit |
| Sidestick | The pilot's pitch and roll controller, on each side console |
