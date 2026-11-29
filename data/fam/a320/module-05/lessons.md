# FAM One · A320 — Module 5: Flight Controls and Auto Flight

*Familiarization level — ramp & transit refreshment. This module is part of the A320 Familiarization course: orientation and refreshment only, NOT a type course and NOT certification training. Always work to the AMM, TSM and MEL.*

## Lesson 5.1 — Flight Controls From Zero: Seven Computers for the Primary Surfaces

The A320 is a fly-by-wire aircraft: pilot inputs are interpreted by computers that command hydraulic actuators. The primary surfaces are the elevators, the ailerons and the rudder (the source lists the pitch, roll and yaw primaries). Seven computers command the primary surfaces: two ELACs (Elevator Aileron Computers), two FACs (Flight Augmentation Computers) and three SECs (Spoiler Elevator Computers) - nine computers in the wider flight control hierarchy when the concentrators are counted. The FCDC (Flight Control Data Concentrator) is the dedicated interface between the flight control system and the rest of the aircraft systems.

**On the ramp:** Seven computers, three types, one job each family: ELAC for elevator/aileron, SEC for spoiler/elevator, FAC for augmentation and rudder functions. A CFDS message naming the computer type already tells you which surfaces to think about.

**Key terms:** ELAC - Elevator Aileron Computer (2). SEC - Spoiler Elevator Computer (3). FAC - Flight Augmentation Computer (2). FCDC - Flight Control Data Concentrator.

## Lesson 5.2 — Rudder Command: Cable, Electric and Hydraulic

The rudder is commanded by a mix of mechanical cable and electrical signalling, with hydraulic actuation at the surface. Its power control units work in two states: one PCU in active mode drives the surface while another sits in damping mode, ready and stabilising. This active/damping pairing is a recurring Airbus pattern: redundancy is not two units both driving, but one driving and one poised.

**On the ramp:** A rudder snag is rarely 'the rudder' - it is a command path (cable/electric) or an actuation state (active/damping PCU). Write up which layer the CFDS points to.

**Key terms:** PCU - power control unit, the hydraulic actuator unit at a surface. Damping mode - a PCU state that follows and damps, without driving.

## Lesson 5.3 — Auto Flight From Zero: Two FMGCs, Four Modes

The Flight Management and Guidance Computers (FMGCs) - two of them, interchangeable - combine flight management (the FM part: navigation and the flight plan database) with flight guidance (the FG part: autopilot and flight director commands). The navigation database is loaded on a 28-day cycle. The pair works in four modes: dual mode is normal operation, both FMGCs working and communicating with each other and with both MCDUs; independent mode means the two FMGCs have lost communication with each other (for example a database mismatch) but each still talks to its MCDU; single mode means one FMGC has failed and the healthy one takes over both MCDUs automatically; back-up mode means both FMS functions are lost and information is sent directly to the EFIS.

**On the ramp:** Mode names are a diagnosis shortcut: 'independent' points at communication or database disagreement between the pair, not at a dead computer.

**Key terms:** FMGC - Flight Management and Guidance Computer. FG - flight guidance part. FM - flight management part. MCDU - the crew interface (2 fitted, a third optional).

## Lesson 5.4 — FCU, MCDU, FAC and Autothrust Interfaces

The Flight Control Unit (FCU) is a single module on the glareshield where the crew selects guidance targets such as climb and VOR-related settings. There are two MCDUs fitted, with a third optional. The two FACs command rudder trim and compute the flight envelope protection (the 'law' envelope); in a low-energy situation the FAC is responsible for the repeated 'SPEED, SPEED, SPEED' voice message, with indication on the PFDs. The Engine Interface Unit (EIU) forms the interface between the engines and the flight control / auto flight system, so autothrust demands and engine data cross at a defined box.

**On the ramp:** Low-energy 'SPEED' callouts trace back to the FAC - a nice example of why knowing which computer owns a message shortens a transit interrogation.

**Key terms:** FCU - Flight Control Unit (single). EIU - Engine Interface Unit. Envelope protection - computer limits that protect the flight envelope.

## Lesson 5.5 — What Fly-By-Wire Means on the Ramp

Powered flight controls can move surfaces without anyone touching a control in the flight deck - during tests, during CFDS/BITE runs, and when hydraulic systems are pressurised for maintenance. The transit discipline is simple: know which hydraulic system powers which surface family, treat every surface as live when hydraulics are on, keep people and equipment clear during control tests, and coordinate any ground test through the flight deck. The computers in lessons 5.1 to 5.4 are the reason a 'surface moved by itself' report is usually a test or a reconfiguration, not a mystery.

**On the ramp:** Announce before you pressurise. A transit is a crowded, noisy place - the person under the wing cannot hear a pump start.

**Key terms:** Live surface - a control surface that can move under power. Reconfiguration - the system changing which computer/actuator drives a function after a failure.

## Licence bridge — Module 5

Fly-by-wire architecture, control laws and auto flight modes underpin E-licence avionics and M-licence systems study. The ELAC/SEC/FAC division is the A320's concrete answer to the generic question 'how is redundancy organised?'

## Module 5 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ELAC | Elevator Aileron Computer (2) |
| EIU | Engine Interface Unit |
| FAC | Flight Augmentation Computer (2) |
| FCU | Flight Control Unit (single) |
| FCDC | Flight Control Data Concentrator |
| FMGC | Flight Management and Guidance Computer (2) |
| SEC | Spoiler Elevator Computer (3) |
