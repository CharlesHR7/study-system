# FAM One · A350 — Module 9: Avionics, Communications, Navigation & Maintenance Systems

*Familiarization level. This module is the aircraft's nervous system: the auto flight computers that fly it, the radios that connect it to the world, the displays and warning system the crew actually see, the navigation sensors that tell it where it is, the shared computing platform underneath all of them, and the maintenance and information systems you will use on the line. Six ATA chapters — 22, 23, 31, 34, 42, 45 and 46 — one connected story.*

*Start-from-zero brief: avionics are the electronic systems that fly, navigate, communicate and report. Older aircraft gave each function its own dedicated box. The A350 instead hosts many functions as software applications in shared computers, linked by a duplicated digital network, and shows everything on a small set of identical smart displays. Understanding that shared-platform idea — and the maintenance system that watches it all — matters more at fam level than any single radio or receiver.*

---

## Lesson 9.1 — Auto Flight: FGES, PRIMs and Flight Management

The A350's auto flight heart is the **Flight Guidance and Envelope System (FGES), hosted in each PRIMary flight control computer (PRIM)**. The FGES groups four functions: **Flight Envelope (FE)**, which computes characteristic speeds, detects abnormal configurations and reactive windshear, and estimates weight and centre of gravity; **Autopilot (AP)**, which orders control surface positions on all three axes and nose-wheel steering for automatic roll-out; **Flight Director (FD)**, which gives the guidance orders the crew follows when flying manually; and **Autothrust (A/THR)**, which controls the engine thrust target through the propulsion control system. Selected modes and targets appear in the **Flight Mode Annunciator (FMA)** area of the PFDs, and the crew engages functions and selects modes from the **Flight Control Unit (FCU)** and the EFIS control panels.

Redundancy is layered. If an FCU or EFIS control panel fails, **two EFIS/FCU backup applications hosted in CPIOMs** can transmit the crew's auto-flight orders instead. Two Flight Control Data Concentrators (FCDCs) in the CPIOMs handle AFS maintenance and warnings and carry the **Weight and Balance Backup Computation (WBBC)**, which estimates aircraft weight and CG **independently of the fuel system** — used to consolidate fuel data, and to replace it if the fuel system fails. The FE also commands maximum braking and warns the crew when it detects a runway overrun risk (Brake to Vacate).

Beside the FGES sits the **Flight Management System (FMS)**: it helps the crew prepare and fly the most efficient route in fuel and time, computes performance, and automatically navigates the aircraft along it. The crew works the FM functions through the **KCCUs**, with FM data shown on dedicated MFD pages of the display system. Managed targets flow from the Flight Management Computers to the PRIMs over the AFDX network.

**On the ramp:** auto flight faults rarely live in a "autopilot box" — the function lives in the PRIMs, its backup in the CPIOMs, and its warnings come through the FCDCs. Read the maintenance messages before assuming which computer to blame.

**Key terms:** *FGES* — Flight Guidance and Envelope System. *PRIM* — PRIMary flight control computer hosting the FGES. *FMA* — Flight Mode Annunciator on the PFD. *WBBC* — Weight and Balance Backup Computation. *KCCU* — Keyboard and Cursor Control Unit.

---

## Lesson 9.2 — Communications: Radios, Audio, SATCOM and Data Link

Voice communication splits by range. The **VHF system is the short-range** workhorse: **two Multi-function VHF Data Radios (MVDRs)**, each with two independent transceivers, and three antennas. **VHF 1 and VHF 2 carry flight crew voice; VHF 3 is the data channel**. The **HF system is the long-range** system for voice and data where VHF cannot reach, using HF data radios and couplers that match the transceiver to the airframe antenna. The **SATCOM system** adds satellite communication — multi-channel voice, including cockpit telephone functions, and data — through its Satellite Data Unit, and must be logged on before use.

In the cockpit, the **Radio and Audio Integrating Management System** ties it together: the **Audio Management Units (AMUs)** route and process all audio signals between the cockpit and the transceivers and pass the push-to-talk signals, while the **Radio Management Panels (RMPs)** are the crew's control and indication interface for tuning and selection — and the manual back-up tuning path when normal tuning fails. A received **SELCAL** code is checked by the AMUs, which alert the crew through the RMPs when the code matches the aircraft.

Data has its own router. The **Avionics Communication Router (ACR)** — an application **hosted in a CPIOM** — routes data-link messages between the aircraft's applications and the ground through whichever bearer fits: **HF, VHF (it tunes the VHF 3 channel itself) or SATCOM**, and on the ground the **Wireless Airport Communication System (WACS)**, which exchanges airline operational data wirelessly at the airport. Two recording and safety items close the chapter: the **Cockpit Voice Recorder keeps a minimum of two hours** of crew conversation, audio communications and ATC data-link messages, and the **Emergency Locator Transmitter (ELT)** sits **ARMED** in normal operation, transmitting automatically when its G-switch senses a sufficient impact force; it must be deactivated before maintenance to avoid unwanted transmissions.

**On the ramp:** know which box you are looking at — a VHF voice complaint and a data-link complaint lead to different transceivers of the same MVDR, and an ELT that is not deactivated before work nearby can start transmitting distress signals on its own test logic.

**Key terms:** *MVDR* — Multi-function VHF Data Radio. *AMU* — Audio Management Unit. *RMP* — Radio Management Panel. *ACR* — Avionics Communication Router for data link. *WACS* — Wireless Airport Communication System, ground only. *ELT* — Emergency Locator Transmitter.

---

## Lesson 9.3 — Indicating and Recording: CDS, ECAM and Flight Warning

Everything the crew sees comes through the **Control and Display System (CDS)**: **six identical Display Units (DUs)** using LCD technology, plus **two Keyboard and Cursor Control Units (KCCUs)** — each combining a trackball cursor device and a keyboard — for interactive pages. The DUs are smart displays: every DU holds the resources for all CDS functions, and the function shown depends on where the DU sits. DUs talk to each other over the AFDX network, and they **cross-monitor each other** — a monitored DU whose data disagrees raises a CDS flag to the warning and maintenance systems. The centre DUs also perform the optional Head-Up Display computation.

On those displays, **EFIS** presents the Primary Flight Displays and Navigation Displays, while **ECAM** presents the aircraft systems. ECAM is built from the **Warning Display (WD)**, the **System Display (SD)** with its system pages, and the **Engine Display (ED)** functions, all selected and controlled through the single **ECAM Control Panel (ECP)**. In normal operation ECAM supports monitoring; in abnormal operation it presents the failure and the crew's response together.

The alerts themselves come from the **Flight Warning System (FWS)** — a central alerting system run as **two fully redundant applications in two CPIOMs computing in parallel**. The FWS generates the warnings, cautions, procedures, limitations and memos that ECAM displays, prioritizes them, and drives the cockpit alerting: red flashing master warning lights for warnings, amber master caution lights for cautions, with the corresponding messages on the WD. Recording completes the picture: flight data recording captures the aircraft's parameters for investigation and monitoring, in the same chapter family as the displays that present them live.

**On the ramp:** a display problem and a warning problem are different faults — the CDS shows what the FWS decides. A CDS flag points at the display system itself; a warning message with healthy displays points upstream to the FWS or the failing system.

**Key terms:** *CDS* — Control and Display System. *DU* — Display Unit, six identical smart displays. *ECAM* — Electronic Centralized Aircraft Monitoring. *WD / SD* — Warning Display / System Display. *FWS* — Flight Warning System.

---

## Lesson 9.4 — Navigation: ADIRS, Receivers and Surveillance

Navigation starts with knowing the aircraft's own motion. The **Air Data/Inertial Reference System (ADIRS)** is autonomous — it needs no ground station. **Three ADIRUs** each combine an **Air Data Reference (ADR)** part, computing parameters such as calibrated airspeed from the probes, and an **Inertial Reference (IR)** part, computing attitude, heading, speed and position from its inertial sensors. The ADIRUs also merge GNSS data from the receivers to produce the hybrid GPIRS position. Before flight the IR part must **align**: it initializes its position, entered manually or taken from GPS, and the alignment is protected against normal aircraft movement on the ground.

Radio navigation adds external references. The **Multi-Mode Receivers (MMRs)** receive **GNSS satellite signals and the ILS localizer and glide slope**, and support satellite-based GLS approaches — each MMR connects to its own GNSS antenna. The dependent systems fix position from ground stations: **VOR** gives magnetic bearing from the station, **DME** gives distance, the marker function signals overflight of approach markers, and optional **ADF** gives relative bearing to a ground station — normally tuned automatically by the FMS, with the RMP as back-up. The **radio altimeter** measures the height of the main landing gear wheels above the ground with a transceiver and separate transmit and receive antennas, feeding the displays, the flight controls and the terrain warning function. If the main systems fail, the **standby navigation system** — the Integrated Standby Instrument System (ISIS) with its own standby pitot and static probes, plus a standby magnetic compass — keeps attitude, air data and navigation available.

Surveillance is integrated in the **Aircraft Environment Surveillance System (AESS)**: **two AESUs** perform **TCAS** collision avoidance, **weather radar with predictive windshear and turbulence detection**, and the **Terrain Awareness and Warning System (TAWS)**, sharing one centralized control panel and sending their alerts to the FWS for priority management.

**On the ramp:** three habits serve you here — never move the aircraft carelessly during an alignment, treat probe condition as navigation condition (the ADIRUs believe their probes), and remember that TCAS, weather and terrain warnings all come out of the same AESU pair, so one surveillance fault can silence three protections.

**Key terms:** *ADIRS* — Air Data/Inertial Reference System. *ADIRU* — combined air data and inertial unit, three fitted. *MMR* — Multi-Mode Receiver (GNSS, ILS, GLS). *ISIS* — Integrated Standby Instrument System. *AESS / AESU* — Aircraft Environment Surveillance System / its unit. *TAWS* — Terrain Awareness and Warning System.

---

## Lesson 9.5 — Integrated Modular Avionics and the AFDX Network

Underneath almost everything in this module sits the **Integrated Modular Avionics (IMA)**. Instead of one dedicated box per function, IMA **organizes shared computing resources**: applications for different aircraft systems run as software in common modules, which saves weight — less wiring, fewer boxes — and cost. The extract supports this architecture in depth: two module types do all the work.

The **Core Processing Input/Output Modules (CPIOMs)** are the computers: each one hosts several independent applications at the same time and also converts non-network signals — ARINC 429, CAN, analog, discrete — into network data. There are **two CPIOM types, H (12 units) and J (9 plus one optional)**, differing in their physical interfaces; CPIOMs of the same type and group can be swapped once their applications are uploaded, but H and J are not interchangeable. The **Common Remote Data Concentrators (CRDCs)** — **29 units** installed in pressurized areas around the aircraft — do the opposite job at the edges: they **collect, convert and exchange data** between the network and equipment that has no network interface of its own, such as sensors, switches and cockpit panels. **CRDCs host no avionics application** — they are gateways, not computers for system functions.

The network itself is the **Avionics Full Duplex Switched Ethernet (AFDX)**: Ethernet technology adapted to aviation with data integrity and redundancy. It is built as **two identical networks, A and B, with seven switches each (14 in total)**, interconnecting the CPIOMs, the CRDCs and the LRUs that have their own AFDX interface. Almost every subscriber connects to both networks and can send the **same data frame over both at once — the first frame received is used, the duplicate is discarded**. The network carries operational data, maintenance data and data loading alike.

**On the ramp:** part numbers and positions matter more than box names here — a CPIOM fault is an application-hosting fault that can touch several systems at once, while a CRDC fault takes out the remote equipment behind that concentrator. Check which side of the gateway your symptom lives on.

**Key terms:** *IMA* — Integrated Modular Avionics, shared computing platform. *CPIOM* — Core Processing Input/Output Module hosting applications. *CRDC* — Common Remote Data Concentrator, network gateway hosting no application. *AFDX* — Avionics Full Duplex Switched Ethernet, duplicated A/B network.

---

## Lesson 9.6 — Onboard Maintenance and Information Systems: OMS, CMS, Dataloading and OIS

The **Onboard Maintenance System (OMS)** is the umbrella that supports line and base maintenance: it centralizes fault information, manages system tests, produces reports, supports the electronic logbook, and can send information ahead to ground maintenance control. Its core is the **Central Maintenance System (CMS)**, which collects fault symptoms from the aircraft systems — above all from each LRU's built-in test equipment (**BITE**) — correlates faults with cockpit effects, and builds the **Post Flight Report (PFR)**, the global maintenance report generated from the recorded flight. The CMS works in two modes: a **normal mode**, in flight and on ground, that monitors continuously and centralizes failures, and an **interactive mode, on ground only**, for interactive system tests, ground scanning and report history.

Software is cargo on a modern aircraft, and the **Data Loading and Configuration System (DLCS)** handles it: it imports **field loadable software** from a USB device or from the ground, uploads it into the aircraft computers, manages the onboard repository of loads, and reports and stores the resulting configuration. The **Aircraft Condition Monitoring System (ACMS)** complements the fault picture by recording and reporting aircraft parameters for condition monitoring. Maintenance crews reach these applications through the cockpit displays, the Onboard Maintenance Terminal and the portable PMAT.

The **Onboard Information System (OIS)** replaces onboard paper: electronic documentation and applications for flight, cabin and maintenance operations, hosted in **two server cabinets — the Avionics Server Function Cabinet (ASFC) and the Open world Server Function Cabinet (OSFC)** — plus **two Electronic Flight Bag (EFB) laptops** for the flight crew. Security is architectural: the avionics side talks to the OIS only through **Secure Communication Interfaces (SCIs)** that act as firewalls protecting aircraft systems from non-secure data, and a further barrier protects the ASFC from the open-world side. Through the OIS, crews and mechanics reach the **electronic logbooks** — the technical logbook that records the aircraft's maintenance life and the cabin logbook — replacing the paper process.

**On the ramp:** your transit workflow lives here: read the PFR, run interactive tests on the ground only, load software only through the DLCS, and sign the work in the electronic logbook. The OMS is not a display of opinions — every message traces back to a system BITE.

**Key terms:** *OMS* — Onboard Maintenance System. *CMS* — Central Maintenance System centralizing BITE faults. *BITE* — Built-In Test Equipment in each LRU/system. *PFR* — Post Flight Report. *DLCS* — Data Loading and Configuration System. *OIS* — Onboard Information System in the ASFC/OSFC cabinets. *EFB* — Electronic Flight Bag laptop.

---

## Licence bridge — Module 9

This module is the E-licence heartland — avionics, instruments, auto flight, communications and navigation — with the M licence sharing its line-maintenance and BITE content (ATA 22/23/31/34/42/45/46). The licence tests these systems as principles; the A350 shows their integrated form, where the same functions live as hosted applications on a shared, duplicated network watched by a central maintenance system.

## Module 9 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACR | Avionics Communication Router |
| ACMS | Aircraft Condition Monitoring System |
| ADIRS | Air Data/Inertial Reference System |
| AESS | Aircraft Environment Surveillance System |
| AFDX | Avionics Full Duplex Switched Ethernet |
| AMU | Audio Management Unit |
| BITE | Built-In Test Equipment |
| CDS | Control and Display System |
| CMS | Central Maintenance System |
| CPIOM | Core Processing Input/Output Module |
| CRDC | Common Remote Data Concentrator |
| DLCS | Data Loading and Configuration System |
| EFB | Electronic Flight Bag |
| ELT | Emergency Locator Transmitter |
| FGES | Flight Guidance and Envelope System |
| FMS | Flight Management System |
| FWS | Flight Warning System |
| IMA | Integrated Modular Avionics |
| ISIS | Integrated Standby Instrument System |
| MMR | Multi-Mode Receiver |
| MVDR | Multi-function VHF Data Radio |
| OIS | Onboard Information System |
| OMS | Onboard Maintenance System |
| PFR | Post Flight Report |
| PRIM | PRIMary flight control computer |
| RMP | Radio Management Panel |
| TAWS | Terrain Awareness and Warning System |
| WACS | Wireless Airport Communication System |
