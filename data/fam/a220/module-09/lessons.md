# FAM One · A220 — Module 9: Avionics, Communications, Navigation & Maintenance Systems

*Familiarization level. This module covers the electronic brain of the A220: the shared avionics cabinets that replaced dozens of separate boxes, the screens and alert messages the crew works with, the autoflight, communication and navigation systems in plain terms — and the two systems a line mechanic uses most, the central maintenance system and the information systems that load data into the aircraft.*

---

## Lesson 9.1 — Integrated Avionics From Zero

Start from zero. On an older airliner, almost every job had its own black box: one box for the radios, one for the autopilot, one for the warnings, one for navigation, each with its own wiring, its own cooling and its own spare part number. If a function failed, you changed that box.

The A220 does it differently. It uses **integrated modular avionics (IMA)**: a small number of shared computing cabinets run many functions at the same time, as software. Think of it as moving from a shelf full of single-purpose appliances to a few powerful computers running many programs. The main pieces are:

- **Integrated processing cabinets (IPCs)** — the shared computers. Functions such as flight management and autoflight live here as software applications running on common computing modules.
- **Data concentrator unit module cabinets (DMCs)** — the interface layer. Aircraft sensors and systems that speak older signal languages connect to the DMCs; the DMCs collect that data, convert it, and pass it onto the avionics network — and carry commands back the other way.
- **Display units (DUs)** — the screens (next lesson) are also part of the IMA suite.
- **AFDX network** — the avionics data highway: an Ethernet-based network (ARINC 664) that carries data between the cabinets, the displays and the aircraft systems, replacing bundles of point-to-point wiring.
- **Aircraft personality module (APM)** — a small memory device that tells the suite what this specific aircraft is: its configuration, installed options and preferences. The computers read the APM so the same software can serve different aircraft.

Why it matters to you: a "failed function" on this aircraft is often not a failed dedicated box. It can be a software application, a computing module inside a cabinet, a data concentrator module, or the network path between them. That is why the maintenance system (Lesson 9.7) points you to modules and applications, not just to LRUs.

**On the ramp:** when a fault message names a cabinet or a module instead of a familiar black box, that is the IMA architecture talking. The cabinets live in the equipment bays — and they are ESD-sensitive, so static precautions apply whenever you handle modules.

**Key terms:** *IMA* — integrated modular avionics, shared computing running many functions as software. *IPC* — integrated processing cabinet. *DMC* — data concentrator unit module cabinet. *AFDX* — the Ethernet-based avionics network (ARINC 664). *APM* — aircraft personality module, holds this aircraft's configuration. *LRU* — line replaceable unit.

---

## Lesson 9.2 — Displays and Crew Alerting

The flight deck has **five display units**. Their normal layout is easy to learn:

- **DU 1 and DU 4 (outboard)** — the **primary flight displays (PFDs)**, one in front of each pilot. A PFD shows attitude in the upper half and a compass/heading display in the lower half, with the airspeed tape on the left and the altitude tape on the right. The flight mode annunciator sits above the attitude display. In normal operation the PFD fills its whole screen and cannot be replaced by another page.
- **DU 2 and DU 3 (inboard)** — split into windows. One window normally carries the **EICAS** (engine indication and crew alerting system); the remaining windows are **multifunction windows (MFWs)** the crew can fill with maps, flight plan pages, checklists, synoptics and system pages.
- **DU 5 (lower center)** — two more multifunction windows.

If a display fails, the system has automatic and manual **reversion**: critical flight data is re-shown on the remaining screens so the crew never loses the PFD information.

**Crew alerting.** The EICAS primary page shows the engine instruments at the top and the crew alerting messages below them. Messages come in four levels, always in the same priority order:

- **Warning — red.** The most urgent. Immediate recognition and action required. A warning cannot simply be cleared away while the failure is still there.
- **Caution — amber.** The crew must be aware now and act soon after. Cautions sit below any warnings and come with a chime.
- **Advisory — cyan (light blue).** The crew should know, but no immediate action is needed. No sound with an advisory.
- **Status — white.** Non-normal selections and states the crew should be aware of — information, not a failure call.

**Synoptic pages.** EICAS also provides synoptic pages: simplified picture-diagrams of a system (electrical, hydraulic, fuel, doors and others) that show component positions and values in a drawing of the system. A synoptic is selectable on any multifunction window — it is the fastest way to "see" what a system is doing.

The indicating chapter also covers the **flight data recorder (FDR)**, which continuously records flight parameters for accident investigation. Together with the cockpit voice recorder (Lesson 9.4), it is part of the aircraft's recording function.

**On the ramp:** learn the message colors before anything else — red, amber, cyan, white, in that order of urgency. During a transit, an amber caution or a red warning on the EICAS is a logbook item and a call to the crew or maintenance control, never something to clear and forget.

**Key terms:** *DU* — display unit. *PFD* — primary flight display. *EICAS* — engine indication and crew alerting system. *MFW* — multifunction window. *Synoptic* — a picture-diagram page of one system. *FDR* — flight data recorder.

---

## Lesson 9.3 — Autoflight in Fam Terms

The **automatic flight control system (AFCS)** does four jobs:

- **Flight guidance** — the brains. It computes lateral (left/right) and vertical (up/down) guidance from the modes the crew selects and from the flight plan, and shows that guidance on the PFDs.
- **Autopilot** — the hands. It takes the guidance commands and flies the aircraft through the fly-by-wire flight control system. There are **no dedicated autopilot servos**: the autopilot function lives in the primary flight control computers and moves the same control surfaces the sidesticks command.
- **Autoland** — guidance all the way through an instrument landing: approach, flare, touchdown and rollout. The basic installation gives CAT 3A capability; an optional triple-redundant installation gives CAT 3B.
- **Autothrottle** — it moves the thrust levers to hold a selected thrust or a target airspeed, using the crew's selections and FMS data.

Where the software lives follows the IMA idea from Lesson 9.1: flight guidance and autothrottle applications run in the **DMCs**, while the autopilot and autoland functions run in the **primary flight control computers (PFCCs)** alongside the fly-by-wire laws.

**Where it is controlled.** The crew's main interface is the **flight control panel (FCP)** on the glareshield — the panel with the speed, heading, altitude and vertical speed selections and the mode pushbuttons. What the system is actually doing is shown on the PFD's flight mode annunciator. The autopilot is engaged and disconnected from the FCP and the sidesticks.

**On the ramp:** you will never fly the autopilot, but you will power the aircraft, run tests and read its messages. Remember the chain: FCP selections in, guidance computed, PFD annunciations out — and if the aircraft is being towed or jacked, autoflight is simply off and out of the picture.

**Key terms:** *AFCS* — automatic flight control system. *FCP* — flight control panel, on the glareshield. *PFCC* — primary flight control computer. *CAT 3A / 3B* — low-visibility autoland capability categories.

---

## Lesson 9.4 — Communications

The communication system (ATA 23) is organized in four groups: communication management, voice communication, data communication, and monitoring/protecting.

**Management.** Two **control tuning panels (CTPs)** are the primary way the crew tunes the radios; tuning pages can also be shown on a display unit and worked with the cursor control panel or the multifunction keyboard panel. The **radio management system** handles tuning, and the **audio integrating system** routes the audio — who hears what, in which headset.

**Voice.**

- **VHF communication** — the everyday air-to-ground voice system, three transceivers, working in the 118.000–136.975 MHz band. Short range, line of sight — the normal ATC radio.
- **HF communication (optional)** — long-range voice for oceanic and remote areas where VHF cannot reach.
- **SATCOM (optional)** — satellite voice and data, independent of ground stations along the route.
- **Interphone** — communication *inside* the aircraft and around it on the ground: flight crew jack panels, the cabin/service interphone, and ground jacks — including the **refuel interphone panel** and equipment bay service panels, so a mechanic on a headset can talk to the flight deck during servicing and towing.

**Data.** The **airborne data link system** sends digital messages between the aircraft and a ground network through a service provider. On top of it run **ACARS** (the aircraft communication addressing and reporting system — the airline's messaging and reporting channel) and **FANS/CPDLC**, which lets controllers and pilots exchange clearances as text instead of voice. On this aircraft, data link works through **VHF 3** (and SATCOM when installed). **SELCAL** is the selective calling system: when the aircraft's preset four-letter code is received, an alert tells the crew a ground station is calling, so they do not have to listen to a noisy HF frequency for hours. A **flight deck printer** can print data link messages, maintenance (OMS) output and EFB material.

**Monitoring.** The **cockpit voice recorder (CVR)** records flight deck audio for accident investigation. Static dischargers (you will check them on the walk-around) also belong to this chapter's family.

**On the ramp:** your comms tools are the interphone and a headset. Plug in at the service or refuel panel, establish contact with the flight deck before any operation that moves or powers the aircraft, and treat a failed interphone check as a stop item for towing.

**Key terms:** *CTP* — control tuning panel. *VHF / HF* — very / high frequency radio. *ACARS* — aircraft communication addressing and reporting system. *CPDLC* — controller-pilot data link communications. *SELCAL* — selective calling. *CVR* — cockpit voice recorder.

---

## Lesson 9.5 — Navigation

Navigation (ATA 34) answers three questions: where is the aircraft, where is it pointing, and what is around it. Plain-language map of who does what:

- **Air data system (ADS)** — measures the air around the aircraft: pressures, total air temperature and angle of attack, using smart probes on both sides of the forward fuselage (plus separate AOA vanes and TAT sensors). It computes airspeed, altitude and related data and feeds the displays, the flight controls, the slat/flap system, the landing gear system and many others. There are four air data probes: normally probe 1 feeds the left PFD, probe 2 the right displays, and probes 3 and 4 feed the standby instrument.
- **Inertial reference system (IRS)** — three inertial reference units sense motion from inside the aircraft (accelerations and rotation rates) and compute attitude, heading and present position without any outside signal. GPS inputs refine the inertial position into a hybrid output. There are no pilot controls for normal IRS operation — it aligns and works on its own, and it feeds the displays, the flight controls and the FMS.
- **Standby flight instrument system and standby compass** — the independent backup flight instrument and a simple magnetic compass, there for the day the main displays or references are lost.
- **Radio navigation (dependent position)** — ground-based aids: **VOR** (direction from a ground beacon), **DME** (distance from a ground station), **ILS with marker beacons** (the precision approach guidance), optional **ADF**, and **GNSS/GPS** (satellite position). Navigation receivers are tuned manually or **autotuned** by the FMS along the route.
- **Radio altimeter** — measures true height above the ground below (not altitude above sea level), essential for approach and autoland.
- **Weather radar** — looks ahead for weather; its energy is hazardous to people and fuel vapor in front of the radome on the ground, which is why radar operation on the ground is restricted.
- **TAWS** — terrain awareness and warning system: warns the crew if the aircraft is heading toward terrain.
- **Traffic surveillance system** — the transponder (which reports the aircraft's identity and altitude to ATC) and traffic alerting (TCAS function) that watches for other aircraft.

The pattern to remember: **air data tells the aircraft about the air, inertial tells it about its own motion, radio and satellite systems tell it about the outside world** — and the FMS (next lesson) blends all of it into one position and one route.

**On the ramp:** the probes, vanes and antennas you inspect on the walk-around — pitot probes, AOA vanes, TAT sensor, antennas — are this system. A blocked or damaged probe is not cosmetic: it feeds flight controls. Covers on for parking, covers off and counted before flight.

**Key terms:** *ADS* — air data system. *ADSP* — air data system probe. *AOA* — angle of attack. *TAT* — total air temperature. *IRS* — inertial reference system. *GNSS* — global navigation satellite system (GPS). *VOR / DME / ILS* — ground-based radio navigation aids. *TAWS* — terrain awareness and warning system.

---

## Lesson 9.6 — Flight Management

The **flight management system (FMS)** is the aircraft's route planner and performance calculator. There are **two FMSs**, and — following the IMA idea — the FMS is not a separate box: each FMS is a software application running on common computing modules inside the integrated processing cabinets.

**What the crew types in.** Through the multifunction keyboard panels and the FMS pages on the displays, the crew enters the flight: origin and destination, the route (airways, waypoints, departure and arrival procedures), cruise altitude, flight number, weights and fuel, and performance data such as the cost index. The navigation database — airways, waypoints, procedures — is loaded into the FMS and updated on a regular cycle through the information system (Lesson 9.8).

**What it computes.** From those entries and from the navigation sensors (IRS, GNSS, DME, VOR and air data), the FMS:

- Computes one best **position** by blending all its sources
- Builds the **lateral route** and the **vertical profile** (climbs, cruise, descents) and shows them on the map and flight plan pages
- Predicts **times and fuel** at each waypoint and at destination
- Provides the guidance targets that flight guidance and the autopilot follow (Lesson 9.3) and the speed/thrust targets the autothrottle uses
- **Autotunes** the navigation radios to the right stations along the route

In one sentence: the crew tells the FMS *where the flight goes and how the aircraft is loaded*; the FMS works out *how to fly it, what it will cost in fuel and time, and where the aircraft is at every moment*.

**On the ramp:** you meet the FMS in two places — the flight plan and fuel predictions the crew briefs from, and database loading. An out-of-date navigation database is a maintenance information-system task (data load), not a crew typing task.

**Key terms:** *FMS* — flight management system. *Cost index* — the crew-entered balance between time cost and fuel cost that shapes FMS speed and profile computations.

---

## Lesson 9.7 — Central Maintenance System — ATA 45

This is the system you will use most as a line mechanic. The **onboard maintenance system (OMS)** — the heart of ATA 45 — is the aircraft's own fault diary and test bench in one.

**What it does:**

- **Collects fault information** from the aircraft systems and engines, and stores events, exceedances, trend snapshots, system parameters and life-cycle data (engine and APU hours, landings, reverser deployments…)
- **Correlates flight deck effects to faults:** when the crew writes up "this EICAS message appeared," the OMS links that flight deck effect (FDE) to the underlying fault messages, so you start troubleshooting from the real cause, not the symptom
- **Onboard diagnostics:** detects, records and isolates failures down to the LRU or module, and can run **LRU tests and rigging procedures** on the ground, showing the instructions, warnings and a pass/fail result
- **Aircraft condition monitoring:** engine trend snapshots and exceedance records, stored with date, time, flight leg and phase — the raw material of look-ahead maintenance

**How you read it on the line.** The OMS is reached from a multifunction window: put the HMU maintenance panel rotary switch to **MAINT**, and the MAINTENANCE entry appears in the MFW menu; you navigate with the cursor control panel and the multifunction keyboard panel. The maintenance main menu offers, among others:

- **Post flight summary** — the one-stop report after a flight
- **View flight deck effects** — what the crew saw
- **View fault messages** — what the systems reported
- **View service messages** and **stored exceedances**
- **Configuration and reporting** — installed LRU part numbers and software versions, and report selection
- **Utility functions** — changes to stored maintenance data; these are **password protected** on purpose

**Getting data out.** Maintenance information can be downlinked by **ACARS**, printed on the flight deck printer, or downloaded to a laptop or a USB memory device.

**On the ramp:** the transit routine is: crew write-up in the logbook → OMS post flight summary and fault messages → correlate the flight deck effect → test or defer by the book. The OMS tells you where to look; it does not replace the troubleshooting manual — it points you into it.

**Key terms:** *OMS* — onboard maintenance system. *CMS* — central maintenance system (the ATA 45 function). *FDE* — flight deck effect, what the crew observed. *HMU* — health management unit, the hardware that hosts the OMS application.

---

## Lesson 9.8 — Information Systems — ATA 46

ATA 46 is the aircraft's data plumbing for everything that is not flight-critical control: loading software and databases, recording health data, printing and connecting maintenance laptops. It has two halves:

- **Information management system (IMS)** — a stand-alone computing platform that hosts the **onboard data loader (ODL)** and a print server. The data loader uploads software and databases to LRUs and to modules inside the IMA cabinets — from a **USB stick**. Files on the USB are **encrypted** for security; the IMS stores them on its internal drive and makes them available to the target units. Loading instructions appear on a multifunction window and are worked with the cursor control panel and keyboard panel — or from a laptop connected to the IMS instead.
- **Aircraft health management system (AHMS)** — built around the **health management unit (HMU)**, which records aircraft and engine data and generates health reports. Reports can be called up on a display unit, or downloaded through the aircraft Ethernet ports to a laptop or USB stick (wireless transfer is an option). The **aircraft network switch** connects the HMU, the IMS and the maintenance panels. The **HMU maintenance panel** is where the maintenance mode is selected — the same panel that unlocks the OMS menus in Lesson 9.7.

**The EFB in one paragraph.** The electronic flight bag is the crew's electronic library and chart system; on this aircraft it connects into the information system — it can print through the flight deck printer and exchanges data through the aircraft network. Treat EFB problems as information-system problems: connectivity, data currency and the device itself, in that order.

What gets loaded through this system in real life: navigation databases for the FMS, chart databases, weather databases, documents and tables, and complete aircraft software sets — including loading a new or replaced LRU or module that arrives unconfigured.

**On the ramp:** data loading is a maintenance task with a paper trail: correct media, correct aircraft, load verified complete, configuration checked in the OMS afterwards. A load interrupted halfway is a defect to report, not a surprise to leave for the next shift.

**Key terms:** *IMS* — information management system. *ODL* — onboard data loader. *AHMS* — aircraft health management system. *HMU* — health management unit. *EFB* — electronic flight bag.

---

## Licence bridge

None of this module flies the aircraft for you — but it is the foundation every AME One topic stands on. The licence exams will take the same systems deeper: IMA architecture and AFDX into data buses, EICAS logic into indicating, AFCS modes into autoflight theory, and the OMS into the maintenance practices you will use under supervision. What you carry from familiarization is the map: which system does what, where it lives, and what its messages mean. Depths change; the map does not.

---

## Module 9 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACARS | Aircraft communication addressing and reporting system — airline data messaging |
| ADS / ADSP | Air data system / air data system probe |
| AFCS | Automatic flight control system — guidance, autopilot, autoland, autothrottle |
| AFDX | Ethernet-based avionics data network (ARINC 664) |
| AHMS | Aircraft health management system (ATA 46) |
| AOA | Angle of attack |
| APM | Aircraft personality module — this aircraft's configuration memory |
| CPDLC | Controller-pilot data link communications — text clearances |
| CTP | Control tuning panel — primary radio tuning control |
| CVR / FDR | Cockpit voice recorder / flight data recorder |
| DMC | Data concentrator unit module cabinet |
| DU | Display unit — one of the five flight deck screens |
| EFB | Electronic flight bag |
| EICAS | Engine indication and crew alerting system |
| FCP | Flight control panel — glareshield autoflight controls |
| FDE | Flight deck effect — what the crew observed, correlated by the OMS |
| FMS | Flight management system — route and performance computer (software in the IPCs) |
| GNSS | Global navigation satellite system (GPS) |
| HMU | Health management unit — hosts the OMS, records health data |
| IMA | Integrated modular avionics — shared cabinets running functions as software |
| IMS / ODL | Information management system / onboard data loader |
| IPC | Integrated processing cabinet |
| IRS | Inertial reference system |
| MFW | Multifunction window — a crew-selectable window on an inboard/lower DU |
| OMS | Onboard maintenance system (ATA 45) |
| PFD | Primary flight display |
| SELCAL | Selective calling — coded ground-to-air call alert |
| Synoptic | Picture-diagram page showing one system's state |
| TAWS | Terrain awareness and warning system |
| TAT | Total air temperature |
