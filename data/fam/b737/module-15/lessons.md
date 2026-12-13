# FAM One · B737 — Module 15: Autoflight & Flight Management

*Familiarization level. The anchor variant of this course is the Boeing 737NG (-600/-700/-800/-900ER). This module orients you to the NG's autoflight and flight management systems at line/ramp depth. It is NOT a type course, does NOT certify you on the type, and never replaces the aircraft's current approved data. This module contains no 737 MAX content of any kind.*

*Start-from-zero brief: autoflight is a chain of trust. The crew states intent on a panel and a keyboard; computers turn intent into guidance; servos turn guidance into movement; and a small line of text at the top of the PFD reports what the system believes it is doing. Learn to read that chain and you can follow almost any autoflight defect report to its neighbourhood.*

---

## Lesson 15.1 — AFDS: Flight Director and Autopilot Modes

The **autopilot flight director system (AFDS)** is built around **flight control computers (FCCs)**, commanded through the **mode control panel (MCP)** on the glareshield — the panel of windows and buttons (course, heading, speed, altitude) that is the crew's contract with the automatics. The FCCs compute guidance; the **flight director** displays it as command bars; the **autopilot**, when engaged, flies it through servos on the control runs of Module 14.

Engagement comes in two flavours. In **CMD**, the autopilot flies the selected modes — MCP targets and FMS guidance. In **CWS (control wheel steering)**, the autopilot holds the attitude the pilot sets by applying force to the control wheel, a basic mode that follows the crew's hands. For an automatic landing, the two autopilot channels work together in CMD, each monitoring the other — dual-channel operation is an approach configuration, not the everyday state.

**On the ramp:** the MCP is a statement of intent, not of fact. What the system is actually doing is read on the FMA (Lesson 15.4) — the first habit to build when a crew reports that the automatics "did something unexpected".

**Key terms:** *AFDS* — autopilot flight director system. *FCC* — flight control computer. *MCP* — mode control panel. *CMD / CWS* — the two autopilot engagement modes. *Flight director* — displayed guidance commands.

---

## Lesson 15.2 — Autothrottle Logic

The **autothrottle (A/T)** is a single system that **moves both thrust levers together** through a servo, holding either a computed thrust (N1 mode) or a selected speed (SPEED mode), always inside the **thrust limits computed by the FMC** for the conditions and configuration. It works with the autopilot engaged or off, and through every phase of flight.

Its take-off behaviour teaches its philosophy: as the take-off roll builds, the mode passes to **THR HLD**, in which the servo is de-energised and the levers are held by friction — so a pilot who grabs a lever to reject the take-off **wins instantly, without fighting the machine**. In flight, the instant override is the **disconnect switch under the thumb on each thrust lever**; the MCP switch is the deliberate path. Fuel metering itself never belongs to the A/T — that stays with the engine controls of Module 08; the A/T only positions the levers that ask for thrust.

**On the ramp:** a thrust lever that moves during a ground test is the system working, not a ghost — brief it, guard the pedestal, and never reach across live levers.

**Key terms:** *Autothrottle* — servo system positioning both thrust levers. *N1 / SPEED modes* — thrust-holding and speed-holding A/T modes. *THR HLD* — take-off mode with the servo de-energised. *ARM* — the A/T armed state on the MCP.

---

## Lesson 15.3 — The FMS and CDU at Familiarization Depth

The **flight management system** pairs **flight management computers (FMCs)** with the **control display units (CDUs)** in the pedestal — the screen-and-keyboard units through which the crew builds the flight: route, performance data, weights, and the predictions the system then maintains for the whole sector. The FMC fuses position from the inertial and radio/GNSS sensors of Module 05 into one best position, and computes guidance in two channels: **LNAV**, steering along the programmed lateral route, and **VNAV**, managing the vertical profile — climbs, cruise and the descent path with its speed and altitude constraints — working with the autothrottle for thrust.

The system's knowledge of the world lives in a **navigation database published on the 28-day AIRAC cycle**: airways, procedures and navaids change on that worldwide rhythm, and an expired database is a genuine currency defect. Loading and verifying databases is routine line work — and one of the few autoflight tasks a transit mechanic may actually perform.

**On the ramp:** before condemning any guidance behaviour, check the database dates and the position initialisation. The FMS is a faithful servant of its data; most "FMS faults" are data states wearing a fault's clothes.

**Key terms:** *FMC* — flight management computer. *CDU* — control display unit. *LNAV / VNAV* — lateral and vertical FMS guidance. *AIRAC cycle* — the 28-day aeronautical data cycle. *PERF INIT / RTE / LEGS* — the CDU pages where performance and route are built.

---

## Lesson 15.4 — Flight Mode Annunciation: Reading the FMA

The **flight mode annunciator (FMA)** is the top strip of the PFD, in **three columns: autothrottle mode (left), roll mode (centre), pitch mode (right)**. It is the autoflight system's own statement of what it is doing — which is not always what the switches suggest, because modes arm, capture and revert by their own logic.

The reading rules are few and absolute. **Green = active**: the mode is flying the aircraft now. **White = armed**: the mode is waiting for its capture condition. A **mode change is highlighted briefly** when it happens, precisely so the crew's eye is drawn to the transition — the armed VOR/LOC becoming the active LOC on an ILS capture is the classic example. Almost every "the autopilot did something strange" report becomes clear when the FMA sequence is reconstructed: what was armed, what captured, what reverted.

**On the ramp:** when you take an autoflight defect report, ask for the FMA story in order. "It levelled early" is a symptom; "VNAV PATH in green, ALT HOLD captured at the MCP altitude" is a diagnosis half-written.

**Key terms:** *FMA* — flight mode annunciator. *Armed* — mode selected and awaiting capture (white). *Active/captured* — mode engaged and flying (green). *Mode reversion* — automatic fallback to a simpler mode.

---

## Lesson 15.5 — Autoflight Servicing Awareness

Autoflight servicing starts from one fact: **on the ground, an engaged autopilot moves real surfaces through real servos, and the autothrottle moves real thrust levers.** The aircraft cannot tell a test from a flight command. Ground checks therefore carry the full powered-machinery discipline of Module 14 — briefed, announced, areas cleared — and the pedestal is guarded whenever the A/T is armed.

Fault thinking follows the signal chain. The AFDS flies on **sensor data** — air data and inertial sources from Module 05 — so an autoflight complaint arriving together with a sensor disagree message points first at the **shared inputs**, not at the flight control computers. And the chain's foundation is laid before start: **IRS alignment** on the ground establishes the inertial reference on which FMS position and all guidance stand, which is why alignment state is the first check when the navigation picture looks wrong at the gate.

**On the ramp:** never clear an autoflight message on the strength of a ground engagement alone. Servos moving proves the muscles work; it says nothing about whether the data they will fly on is true.

**Key terms:** *Signal chain* — sensors → computers → servos. *Alignment* — the ground process establishing the inertial reference. *BITE* — built-in test equipment, the system's self-report (Module 03).

---

## Lesson 15.6 — Autoflight Review

Assemble the module into its chain. **The crew builds the route on the CDU; the FMC computes LNAV/VNAV guidance; the AFDS flies it through the autopilot servos; the autothrottle manages thrust inside FMC limits; and the FMA reports every mode, armed in white and active in green.** CMD flies selected modes, CWS follows the wheel, THR HLD lets the pilot win on the take-off roll, and the disconnect switches put the human back in charge instantly at the point of contact.

Apply it to the classic report — "VNAV levelled us early." VNAV is obedient, not psychic: it flies the **CDU profile inside the boundary of the MCP altitude window**, so the evidence is the FMA sequence plus the two target states, and most surprises resolve there before any hardware is suspected. That is the module's closing lesson for the line: in autoflight, **read the modes before you touch the boxes**.

**On the ramp:** you now hold the whole guidance chain of the NG. Module 16 will put it to work — together with every other system — in the transit check, where all of these chains have to be read at once, on a turnaround clock.

**Key terms:** *Guidance chain* — CDU → FMC → AFDS → servos, with A/T and FMA. *Mode awareness* — knowing, at any moment, what the automatics are doing and why.

---

## Licence bridge — Module 15

ATA 22 at licence level is exercised less with spanners than with logic: mode literacy, database discipline and signal-chain fault thinking. An examiner will hand you an FMA and ask what the aircraft is doing; a line check will hand you a defect report and ask where you look first. This module's chain — sensors, computers, servos, annunciation — is the answer pattern for both.

## Module 15 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AFDS | Autopilot flight director system (FCCs + MCP + servos) |
| AIRAC cycle | 28-day worldwide aeronautical data update cycle |
| Autothrottle | Servo system positioning both thrust levers together |
| CDU | Control display unit — the FMS keyboard/screen in the pedestal |
| CMD | Autopilot mode flying selected MCP/FMS guidance |
| CWS | Control wheel steering — autopilot holds pilot-set attitude |
| FCC | Flight control computer |
| FMA | Flight mode annunciator (A/T · roll · pitch) at the top of the PFD |
| FMC | Flight management computer |
| LNAV | FMS lateral guidance along the programmed route |
| MCP | Mode control panel on the glareshield |
| THR HLD | Take-off A/T mode with the lever servo de-energised |
| VNAV | FMS vertical guidance (profile, speeds, constraints) |
