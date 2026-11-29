# FAM One · A350 — Module 4: Flight Controls

*Familiarization level. The A350 is flown by wire: pilot inputs from sidesticks and pedals are read by computers, turned into surface orders under control laws, and executed by hydraulic, electro-hydrostatic and electric-backup actuators. This module follows the A350 Technical Training Manual ATA 27 material: the Primary Flight Control System (PFCS), its computers and laws, its actuation, the lateral and vertical functions, speed brakes and ground spoilers, the electrical backup, and the high lift system that works alongside it.*

*Start-from-zero brief: flight controls are the movable surfaces that steer an aircraft — ailerons and spoilers for roll, the rudder for yaw, and elevators plus a trimmable stabilizer for pitch. On older aircraft, cables linked the controls to the surfaces. On the A350 there is no mechanical link for normal control: the computers interpret what the pilot asks for, check it against the aircraft's attitude and limits, and then order the actuators to move each surface.*

---

## Lesson 4.1 — The PFCS in One Picture

The **Primary Flight Control System (PFCS)** covers the **ailerons, spoilers, elevators, rudder and the Trimmable Horizontal Stabilizer (THS)**, together with their computers, components and functions. It controls the aircraft in **roll, yaw and pitch**, either from a **pilot order in manual mode** or from the **autopilot in auto mode**. It also controls lift on the wing through the **speed brake and ground spoiler** functions.

The manual classifies the PFCS by axis: **lateral functions cover roll and yaw**, and the **vertical function covers pitch**. The architecture itself has **three blocks**: the **control inputs**, the **computer group** and the **actuation group**. The control inputs include the **sidesticks, rudder pedals, speed brake control lever, pitch trim and rudder trim panel, and the computer pushbutton switches**.

Keep that three-block picture for everything that follows: a pilot asks, a computer decides, an actuator moves the surface — and sends feedback so the computer can check that the order was actually carried out.

**On the ramp:** a surface that does not answer a ground check is a story in one of those three blocks — input, computer or actuation. Note which surface, which axis and what the flight control page shows before you report it; that is the information troubleshooting will ask for first.

**Key terms:** *PFCS* — Primary Flight Control System, the fly-by-wire system for the primary surfaces. *THS* — Trimmable Horizontal Stabilizer, the movable tailplane used for pitch trim. *Lateral / vertical functions* — the roll-and-yaw group and the pitch group of the PFCS.

---

## Lesson 4.2 — Computers and Control Laws

Two computer types do the normal work: **three PRIMs (primary computers) and three SECs (secondary computers)**, working **in pairs** — each actuator is normally commanded by its PRIM, with the paired SEC taking over if that PRIM is unavailable. **Two Flight Control Data Concentrator (FCDC) applications**, hosted in CPIOMs, concentrate data from the PRIMs and SECs and feed the warning system, the maintenance system and the displays. The group also includes the **Backup Control Module (BCM)** and **six Rate Gyro and Accelerometer Units (RGAUs)** as independent sensors. In nominal condition, **PRIM1 is the law master**: it computes the aircraft objective from the demand and the attitude, and generates the surface orders for the other computers.

The PRIMs compute in **three law levels: normal, alternate and direct**, chosen according to the availability and reliability of the attitude and air data. **Normal law carries the highest level of protection** — the manual lists load factor, angle of attack, high speed, bank angle and maximum rudder deflection protections among them. **Alternate law keeps fewer protections, and direct law has no protection**: in direct law the surfaces move **in direct proportion to the sidestick or pedal deflection**. **On the ground, only direct law is available.**

Each PRIM and SEC is built as **two independent, segregated units** carrying out command (COM) and monitoring (MON) functions that permanently cross-check each other; a discrepancy deactivates the computer. That self-checking design is why a single computer fault normally degrades the law level or hands over to a partner instead of producing a wrong surface order.

**On the ramp:** computer pushbutton switches in the cockpit select these computers in and out. A PRIM or SEC shown faulty on the flight control page, or a law reversion reported by the crew, is recorded exactly as displayed — do not reset flight control computers as a first reflex on a transit; follow the applicable procedure.

**Key terms:** *PRIM / SEC* — primary / secondary flight control computers, three of each, working in pairs. *Control law* — the rule set (normal, alternate or direct) that turns a pilot demand into surface orders. *FCDC* — Flight Control Data Concentrator application feeding warnings, maintenance and displays.

---

## Lesson 4.3 — Actuation: Servo-Controls, EHAs and EBHAs

The A350 uses **three actuator families**. **Conventional servo-control actuators use hydraulic power**. **Electro-Hydrostatic Actuators (EHAs) use electrical power** — each carries its own motor-pump to make hydraulic pressure locally. **Electrical Backup Hydraulic Actuators (EBHAs) can use hydraulic or electrical power**. The manual states the reason plainly in its own terms: EHAs and EBHAs make it possible to **delete one hydraulic circuit and so reduce aircraft weight**. The **THS is the exception in style: it is driven by two electric motors** through its actuator.

Communication between computers and actuators is **fully digital over MIL 1553**, which also protects against indirect lightning effects and saves wiring weight. At each actuator, a **Flight Control Remote Module (FCRM)** — or an **electronic module** on an EHA or EBHA — converts the computer's digital orders into the analogue and discrete signals the actuator needs, runs the local servo-loop with the actuator's transducers, and converts the actuator's feedback back into digital data for the computers.

In normal operation an inboard aileron or an elevator typically works with its **servo-control active and its EHA in damping**; if the servo-control fails, the **EHA becomes active** and the failed unit damps. Each actuator can be controlled by **two different computers**, so a computer loss normally means a reconfiguration, not a lost surface.

**On the ramp:** know which family you are looking at before you touch it. A servo-control answers to hydraulic pressure, an EHA to electrical power, and an EBHA to either — and ground testing of EHAs and EBHAs needs a pressurized hydraulic system or an engine running, as the manual states for that test condition.

**Key terms:** *EHA* — Electro-Hydrostatic Actuator, electrically powered with its own local hydraulic generation. *EBHA* — Electrical Backup Hydraulic Actuator, able to work from hydraulic or electrical power. *FCRM* — Flight Control Remote Module, the digital-to-actuator interface and local servo-loop unit.

---

## Lesson 4.4 — Lateral and Vertical Functions

Roll is performed by the **inboard and outboard ailerons together with spoilers 3 to 7**, ordered from the sidesticks or the automatic flight system. **At low speed all ailerons are used; at high speed only the inboard ailerons work and the outboard ailerons are kept neutral above 240 kt**. When the **flaps are extended, all ailerons droop down 10 degrees**, adding lift for take-off and landing. The computers also run a **Load Alleviation Function** in the PRIMs, using ailerons and spoilers to reduce wing bending in manoeuvres and gusts — with **roll orders always taking priority** over load alleviation.

Yaw is achieved by the **rudder**, driven by **two servo-control actuators in load sharing plus one EHA** that normally damps. Rudder orders can come from the **pedals, the automatic flight system, the sidesticks for turn coordination, or the rudder trim panel**. **Rudder travel is progressively reduced as speed increases**, to protect the structure, and the system provides **yaw damping (Dutch roll damping)**. A Pedal Feel and Trim Unit gives the pedals artificial feel, sets a new rudder neutral when trim is used, and stiffens the pedals while the autopilot is engaged.

Pitch is achieved by the **two elevators and the THS**: the **elevators handle short-term activity and the THS handles long-term activity**. A **THS auto-trim function is active in normal conditions**; manual pitch trim switches are used **on the ground, or in flight if auto-trim is lost**. If both auto-trim and the THS are lost, the elevators take over the trim job — the manual calls this the **de-trim function**. Each elevator, like the inboard ailerons, pairs **one servo-control actuator with one EHA**.

**On the ramp:** ground control checks run in direct law, so surfaces follow the sidestick and pedals directly — expect ailerons, elevators and spoilers to move with lateral and longitudinal inputs, and the rudder with the pedals. Keep the travel paths clear and treat a drooped aileron with flaps extended as a normal configuration, not a fault.

**Key terms:** *Aileron droop* — the 10-degree downward movement of all ailerons when flaps are extended. *Load Alleviation Function* — PRIM function that unloads the wing in manoeuvres and gusts using ailerons and spoilers. *De-trim* — using the elevators for pitch trim when auto-trim and the THS are both lost.

---

## Lesson 4.5 — Speed Brakes, Ground Spoilers and the Backup System

The spoilers have two headline jobs: **decreasing speed in flight (speed brake)** and **dumping lift on the ground (ground spoilers)**. **All spoilers, 1 to 7, are used for the speed brake function**, with deflection based on the lever position, aircraft speed and flap position. **For ground lift dumping, all spoilers and all ailerons are used**. Speed brakes are **automatically retracted if thrust is applied above Maximum Continuous Thrust or if stall protection activates**, and the lever must be returned to zero to reset that retraction. Because the flaps are adaptive droop hinge flaps, a **spoiler droop function** also closes the gap between spoiler and flap when the flaps are extended.

Ground spoilers need **two conditions together: pre-selection and a confirmed ground condition**. Pre-selection can come from arming with the speed brake lever, from an aft lever movement with both thrust levers at idle, or from a thrust reverser selection at idle. The ground condition is confirmed when **at least two landing gears are compressed with radio altimeter height below 6 ft** — or, if the radio altimeters do not operate, on **wheel speed above 72 kt** alone.

Behind the whole PFCS sits the **electrical backup system**, active after a **complete loss of electrical power or loss of all PRIMs and SECs**. Its **Backup Power Supply (BPS)** converts **Yellow hydraulic power into electrical power** to feed the **Backup Control Module (BCM)**, which computes **direct law only**, with pitch and yaw damping, from **sidestick, pedal and pitch trim inputs only**. The BCM drives **servo-control actuators only** — the **left and right elevators, the rudder and the left and right inboard ailerons** — and it **cannot control the THS**.

**On the ramp:** an armed ground spoiler indication is a deliberate pre-selection, not a defect — but it must match what the crew intended before departure. And remember the spoiler maintenance mode: a spoiler actuator put into maintenance mode with its special key is **not monitored** by the PRIMs or SECs, so its flag or streamer must be visible to prevent dispatch in that state.

**Key terms:** *Speed brake* — in-flight use of all spoilers 1 to 7 to increase drag. *Ground spoilers* — lift dumping at touchdown using all spoilers and all ailerons, requiring pre-selection plus a ground condition. *BCM / BPS* — Backup Control Module and its Backup Power Supply, which turns Yellow hydraulic power into electrical power.

---

## Lesson 4.6 — High Lift: Slats, Flaps and the SFCCs

High lift is a separate system that works alongside the PFCS. The crew selects the configuration with the **slat/flap control lever, which has five gated positions: 0, 1, 2, 3 and FULL**, with baulks at positions 1 and 3 so the full range cannot be swept in a single movement. **Two Slat Flap Control Computers (SFCCs)**, each with **one slat channel and one flap channel**, control and monitor the system in an **active/active** arrangement, cross-talking to compare results and detect failures. The SFCCs also send slat, flap and lever positions to the PFCS — the primary system needs flap position for its own laws and for the aileron and spoiler droop functions.

The **slat Power Control Unit (PCU) is a hybrid unit: one electric motor and one hydraulic motor**. The **flap PCU uses two hydraulic motors** — one fed from Green and one from Yellow. In normal operation **both motors of a PCU run together (active/active, speed summing)** through a differential gearbox, driving torque shafts out to geared rotary actuators at each drive station. **Wing Tip Brakes (WTBs)** at the ends of each transmission **lock and hold the system** on failures such as a mechanical rupture or a total electrical power loss, and brakes on the PCUs hold position in normal operation and on specific failures.

Monitoring is dense: position pick-off units, asymmetry units and torque sensors watch for **asymmetry, overspeed, uncommanded movement and jamming**, and an over-torque detection commands a **PCU shutdown**. If one SFCC channel or one power source is lost, the system continues at **half speed** on the remaining channel and motor. The flaps add one more refinement: **Active Differential Gearboxes (ADGBs)** between the inboard and outboard flaps can move the **outboard flaps independently** for differential flap setting, including the small cruise adjustments the PFCS requests for performance optimization.

**On the ramp:** slat and flap travel is powerful, geared machinery — keep people and equipment clear during any high lift operation, and treat a popped torque limiter indicator or a wing tip brake that will not release as real findings to report with their side and station, not as items to force.

**Key terms:** *SFCC* — Slat Flap Control Computer; two are fitted, each with a slat and a flap channel. *PCU* — Power Control Unit, the motor unit driving a high lift transmission (hybrid for slats, twin-hydraulic for flaps). *WTB* — Wing Tip Brake, which locks a high lift transmission on critical failures. *ADGB* — Active Differential Gearbox, allowing independent outboard flap movement.

---

## Licence bridge — Module 4

Flight controls are a core airframe subject in the M and E licence syllabuses (ATA 27). The A350's fly-by-wire chain — sidestick input, PRIM/SEC computation under normal, alternate and direct laws, and servo-control, EHA and EBHA actuation — is a concrete, modern example of the control-law, redundancy and actuator principles that licence questions test in general form, and the slat/flap drive with its PCUs, torque shafts and wing tip brakes mirrors the high lift architecture found across large transport aircraft.

## Module 4 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ADGB | Active Differential Gearbox, for independent outboard flap movement |
| ADIRU / ADIRS | Air Data / Inertial Reference Unit / System, supplying attitude and air data |
| BCM | Backup Control Module, the backup flight control computer |
| BPS | Backup Power Supply, converting Yellow hydraulic power to electrical power |
| CPIOM | Core Processing Input/Output Module, host for applications such as the FCDC |
| EBHA | Electrical Backup Hydraulic Actuator (hydraulic or electrical power) |
| EHA | Electro-Hydrostatic Actuator (electrical power) |
| FCDC | Flight Control Data Concentrator application |
| FCRM | Flight Control Remote Module at a servo-control actuator |
| MIL 1553 | Digital data bus linking flight control computers and actuators |
| PCU | Power Control Unit of the slat or flap drive system |
| PFCS | Primary Flight Control System |
| PRIM | Primary flight control computer (three fitted) |
| RGAU | Rate Gyro and Accelerometer Unit (six fitted) |
| RVDT | Rotary Variable Differential Transducer, a position feedback sensor |
| SEC | Secondary flight control computer (three fitted) |
| SFCC | Slat Flap Control Computer (two fitted) |
| THS | Trimmable Horizontal Stabilizer |
| WTB | Wing Tip Brake of the high lift transmission |
