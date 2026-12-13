# FAM One · ATR 72 — Module 7: Indicating, Recording & Avionics Essentials (ATA 31 + 22/23/34)

*Familiarization level. This module teaches the ATR 72-202 the way a ramp and transit mechanic meets it: what it is, where things are, what you check, what you service, and what you never touch without the current data. It is NOT a type course and it does NOT certify you on the type. The anchor variant is the ATR 72-202, with its EFIS-generation flight deck — not the later ATR 72-600 glass cockpit.*

*Start-from-zero brief: three ideas carry this whole module. First, the -202 shows flight information on electronic displays, but of the earlier EFIS generation. Second, almost every system logic on this aircraft runs through two Multifunction Computers (MFCs), which also drive the centralized alerting. Third, everything the aircraft does is recorded — parameters by the flight data recorder chain, voices by the cockpit voice recorder — and the faults the MFCs see are stored where maintenance can read them back.*

---

## Lesson 7.1 — Flight Deck Instruments and EIS

The ATR 72-202 belongs to the **EFIS generation** of flight decks. Each pilot has **electronic flight instrument displays — an EADI (electronic attitude director indicator) and an EHSI (electronic horizontal situation indicator)** — in front of him, and **standby instruments are retained** behind them. This is the essential variant point of the module: the **integrated PFD/ND/MFD glass cockpit belongs to the ATR 72-600**, a later standard. Never describe a -202 with -600 screens, pages or functions.

The flight deck's instruments and control panels are organised into **five groups: the main instrument panel in front of the pilots, the central pedestal between them, the lateral consoles (the left and right consoles together, counted as one group), the overhead panels, and a miscellaneous group**. Knowing the group tells you where to look before you know the exact panel. Time is indicated by **two identical, electronically controlled crystal clocks** — both pilots read the same time reference.

Many aircraft systems are controlled through the **Multifunction Computers (MFC 1 and MFC 2)**. The two computers are **identical and interchangeable** (they are told apart by pin programming), each is built of **two channels/modules, A and B**, and together they replace a forest of relays and small electronic units — de-icing controllers, the central alerting computer, the brake overtemperature unit, the propeller brake controller and more. Their job is to **control and authorise the operation of many systems, monitor those systems, manage system failures and flight-envelope anomalies, and command the associated warnings**.

**On the ramp:** if a system behaves oddly on a -202, think MFC early. A surprising number of unrelated-looking faults share one of these computers, and the MFC overhead pushbuttons (with their FAULT and OFF legends) are the first place the flight deck shows it.

**Key terms:** *EFIS* — Electronic Flight Instrument System. *EADI / EHSI* — electronic attitude / horizontal situation displays. *MFC* — Multifunction Computer (two fitted, each with A and B modules). *Standby instruments* — the retained conventional back-up instruments.

---

## Lesson 7.2 — Engine Indication and Alerting (EWD logic)

Engine power on a turboprop is read as **torque**: torque is the **primary power indication** on the -202, and the **FDAU computes the objective (target) torque, shown as an amber bug on the torque indicator**, so the crew can set the briefed power precisely. Temperatures and speeds (ITT, NP, NH) are watched as limits around that primary reference.

Alerting on the -202 is **not** done on a -600-style Engine and Warning Display — there is no EWD on this variant. Alerting is the **Centralized Crew Alerting System (CCAS)**, whose three functions are to **alert the crew, identify the malfunction without ambiguity, and direct the appropriate corrective action**. Its visual devices are the **Master Warning and Master Caution lights** (the "attention getters", with aural signals), the **Crew Alerting Panel (CAP)**, whose grouped lights identify the affected system, and **local alert lights** on the system panels, which give the detail. The CCAS logic runs in the **B modules of the MFCs**. The flight deck follows the **"all lights out" philosophy**: in normal operation the panels are dark except for a few green, blue or white status lights.

Alerts are graded. **Level 3 — WARNING:** a dangerous configuration or serious failure (for example engine fire or stall warning), shown by a **flashing red Master Warning, a continuous repetitive chime (CRC) and a red CAP light**. **Level 2 — CAUTION:** an abnormal situation needing non-immediate action (for example low hydraulic pressure), shown by a **flashing amber Master Caution, a single chime and an amber CAP light**. **Level 1 — ADVISORY:** a degradation of a redundant system, shown by a **local amber light only**, with no master light and no chime. **Level 0 — information:** blue, green or white local lights, with no CCAS reaction. Detection follows the same three beats everywhere: **detection (master lights and speakers), identification (CAP), isolation (the system panel)**.

Two housekeeping controls matter. The **CLR pushbutton** clears amber caution lights on the CAP; the **T.O INHI pushbutton** inhibits most cautions during take-off (never the advisory lights, and not ENG, EFIS COMP or FLT CTL). The **EMER AUDIO CANCEL** pushbutton on the pedestal silences a nuisance aural alert. Some alerts — **ENG FIRE, EXCESS CAB DP, EXCESS CAB ALT, NAC OVHT and SMOKE — are not processed by the MFCs at all**: their CAP lights are driven directly by the detecting system, so those warnings survive an MFC failure (Lesson 9.5 returns to this).

**On the ramp:** when a crew reports "a caution", your first questions are always the same three: which master light, which CAP caption, which local panel light? Those three answers are the CCAS working exactly as designed — alert, identify, direct.

**Key terms:** *CCAS* — Centralized Crew Alerting System. *CAP* — Crew Alerting Panel. *CRC* — continuous repetitive chime (warnings). *Single chime* — the caution aural. *Torque objective* — FDAU-computed target torque, shown by the amber bug.

---

## Lesson 7.3 — Recorders and Maintenance Indication

The recording system collects, formats and records the aircraft's parameters, and records the flight deck voices. Its main components are the **FDAU (Flight Data Acquisition Unit), the DFDR (Digital Flight Data Recorder), the FDEP (Flight Data Entry Panel) and a tri-axial accelerometer** fitted near the centre of gravity, under the cabin floor.

The chain works like this: the **FDAU receives the aircraft's signals one by one, digitises and formats them, and transmits them to the DFDR**. On the **ATR 72-202 the DFDR records the last 25 hours** of data. It sits in the **unpressurised tail area, on the right-hand side**, in two sub-modules — data processing and the crash-protected memory — with an **underwater locating beacon (ULB)** on its front face, and it is powered from the **115 VAC standby bus**. Hold the variant line firmly here: the **50-hour solid-state recorder (SSFDR) belongs to the 72-212/212A** standard, described separately in the source material; it is not the -202 figure. The **CVR (cockpit voice recorder)** records the flight deck audio — crew channels and the cockpit area microphone — retaining **the last 30 minutes** in the -202-era fit (longer-duration CVRs are a later fit). The **FDEP** feeds documentary data (time, flight number, events) into the FDAU, displays recorder status, and can power both recorders manually with its RCDR pushbutton.

The FDAU also carries the **data-management (DMU) function**: it computes the **objective torque** of Lesson 7.2 and acquires and stores the **AIDS (Aircraft Integrated Data System)** parameters used for maintenance monitoring.

Maintenance indication lives on the **right-hand maintenance panel, 702VU**. Its **BITE "loaded" magnetic indicator shows that at least one fault has occurred and been recorded by the MFCs** (recording happens in module MFC 1A). With the system selector out of its normal NORM-FLT position — which lights a **MAINT PANEL advisory on the CAP** — the crew reads the recorded faults as **binary codes on the BITE advisory display's "F" lights (up to 14 fault codes per system)**, stepping through them with the **PTA (Push To Advance) pushbutton**; **"FFFF" marks the end of the list**. In the **ERS position, holding PTA/ERS for more than 5 seconds erases the memory**, while a press of **less than 2 seconds runs the ARINC cross-talk test**. Faults can only be checked with the **engines shut down**, and a connector on the panel accepts an optional maintenance test set for deeper extraction. A second, left-hand maintenance panel carries a **WARN section** with a rotary selector and a push-to-test button for testing alerts that cannot be tested by their own systems (excess cabin altitude or differential pressure, gear not down, pitch disconnection, smoke, VMO, stick pusher/shaker).

**On the ramp:** a set BITE magnetic indicator is the aircraft quietly telling you "something was recorded — come and read it before the next departure." Read it, note the codes, and never erase a memory you have not first recorded.

**Key terms:** *FDAU* — Flight Data Acquisition Unit. *DFDR* — Digital Flight Data Recorder (25 h on the -202). *FDEP* — Flight Data Entry Panel. *ULB* — underwater locating beacon. *BITE* — built-in test equipment; its codes are read on the 702VU maintenance panel. *AIDS* — Aircraft Integrated Data System.

---

## Lesson 7.4 — Autoflight Essentials (AFCS)

The **Automatic Flight Control System (AFCS)** gives the -202 an **autopilot, a flight director and a yaw damper**. The crew selects modes — **heading, altitude hold and vertical speed** are the everyday set — and the system flies or guides accordingly, reducing workload in cruise and on approach. What it does **not** provide is **autoland**: the approach and landing remain the crew's, with the pilot firmly in the loop.

The **flight director** is the guidance half of the pair: it **computes steering cues and shows them on the attitude display**. Flying manually, the pilot follows the cues; with the **autopilot engaged, the autopilot follows the same cues** and moves the controls through its servos. The **yaw damper** works quietly underneath, damping the turboprop's natural Dutch-roll tendency and coordinating turns. For maintenance, the practical points are the engagement indications, the mode annunciations, and the fact that an AFCS complaint is usually a sensor, a computer or a servo complaint — the system can only be as good as the air data, attitude and navigation information fed into it.

**On the ramp:** an autopilot that "won't engage" is often protecting you: engagement logic refuses when its inputs disagree. Report exactly which mode, which annunciation and which phase — that is the information the fault isolation starts from.

**Key terms:** *AFCS* — Automatic Flight Control System. *Flight director* — guidance computer presenting steering cues. *Yaw damper* — automatic rudder function damping Dutch roll. *Mode* — a selected guidance behaviour (heading, altitude, vertical speed…).

---

## Lesson 7.5 — Communications Essentials

ATA 23 on the -202 covers the systems the crew use to talk: **VHF radio transceivers are the primary air-to-ground voice link**, selected and monitored by each pilot through his **audio control panel**, which also manages what he hears from the navigation receivers and the interphone. **HF, where fitted, is the long-range complement** for oceanic and remote operations — not the everyday tower link. The fit also includes the **passenger address system** (announcements to the cabin), the **interphone** between crew stations, and the static dischargers that keep radio noise down by bleeding off precipitation static.

The **cockpit voice recorder** of Lesson 7.3 belongs administratively to this chapter's world: it takes its inputs from the audio system — the crew channels and the cockpit area microphone — which is why an audio-panel defect can also be a recorder defect.

**On the ramp:** most "radio" complaints on a transit are audio-path complaints: a headset socket, an audio panel selection, a stuck microphone. Check what the crew actually selected and heard before condemning a transceiver.

**Key terms:** *VHF* — very high frequency radio, the primary air-ground link. *HF* — high frequency radio, the long-range complement. *Audio control panel* — per-pilot selection and monitoring of radios and audio sources. *PA* — passenger address. *Interphone* — internal crew communication.

---

## Lesson 7.6 — Navigation Essentials of the -202 Fit

The -202's navigation fit (ATA 34) is built on the **ground-based aids of its generation: VOR/ILS receivers for en-route and approach guidance, DME for distance, and ADF**, presented to the pilots on their **EHSI displays** (Lesson 7.1). Around that core sit the **ATC transponder**, which **replies to ground radar interrogations with the aircraft's identity code and pressure altitude**; the **weather radar**, which detects storms ahead; and the **ground proximity warning system (GPWS)**, which warns of dangerous terrain closure. Attitude and heading come from the aircraft's attitude and heading reference units, and air data from its air data computers — the same sources that feed the AFCS of Lesson 7.4.

The variant discipline of this whole module lands here in its sharpest form. The **-600 (a 72-212A standard) introduced a new glass-cockpit generation** with different displays, different pages and a different navigation presentation; the EASA type certificate lists the **72-202 and the 72-212A as separate models**. A -600 function, value or page must never be read back onto a -202: when you work on the older aircraft, you think in EADI/EHSI, CAP lights and MFC logic, because that is the aeroplane in front of you.

**On the ramp:** navigation complaints are often antenna, coax or display complaints in disguise. Note which receiver, which display and which indication the crew saw — on an EFIS aircraft, the same sensor feeds several pictures, and the pattern of what failed together is the diagnosis.

**Key terms:** *VOR/ILS* — VHF omnidirectional range / instrument landing system. *DME* — distance measuring equipment. *ADF* — automatic direction finder. *Transponder* — secondary radar reply unit (identity and altitude). *GPWS* — ground proximity warning system.

---

## Licence bridge — Module 7

The licence syllabus examines indicating and recording (ATA 31), autoflight (ATA 22), communications (ATA 23) and navigation (ATA 34) as separate chapters, but on the ATR they meet in one place: the MFC/CCAS architecture. Learn here how alerting levels, recorder chains and BITE memories are organised on a real type, and the licence chapters become depth on a map you already own — including the classic examination point that recorder durations and alerting philosophies are type- and variant-specific.

## Module 7 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AFCS | Automatic Flight Control System — autopilot, flight director, yaw damper |
| AIDS | Aircraft Integrated Data System — maintenance parameter recording in the FDAU |
| BITE | Built-in test equipment; fault codes read on the 702VU panel |
| CAP | Crew Alerting Panel — grouped system alert lights |
| CCAS | Centralized Crew Alerting System — alert, identify, direct |
| CRC | Continuous repetitive chime — the Level 3 warning aural |
| CVR | Cockpit Voice Recorder — 30 min loop in the -202-era fit |
| DFDR | Digital Flight Data Recorder — last 25 hours on the -202 |
| EADI / EHSI | Electronic attitude director / horizontal situation indicators |
| FDAU | Flight Data Acquisition Unit — digitises parameters for the DFDR |
| FDEP | Flight Data Entry Panel — recorder control and status |
| MFC | Multifunction Computer — two fitted, modules A and B each |
| PTA | Push To Advance — steps through recorded BITE fault codes |
| ULB | Underwater locating beacon fitted to the recorder |
