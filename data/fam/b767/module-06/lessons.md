# FAM One · B767 — Module 6: Flight Controls, Instruments, Communications & Autoflight (ATA 27, 31, 23, 22/34)

*Familiarization level. The 767 is a conventional-control aircraft with powered surfaces and a glass cockpit: this module covers what moves (ATA 27, from the Ramp and Transit notes and Student Book), what displays (ATA 31, Student Book), what talks (communications, CBT section), and what flies automatically (automatic flight, CBT section).*

*Start-from-zero brief: flight controls are the surfaces that steer the aircraft in the air — ailerons and spoilers for roll, elevator for pitch, rudder for yaw, plus flaps and slats that reshape the wing for low speed. On the 767 the pilots move conventional wheels, columns and pedals; hydraulic power does the heavy work at the surfaces.*

---

## Lesson 6.1 — Flight Controls From Zero (ATA 27)

Roll control on the 767 comes from **hydraulically powered ailerons and spoilers, commanded by rotating either control wheel**. Spoilers work in panels: in roll they assist the aileron on the rising wing's side — when one side's flight spoilers extend to help a turn, the pattern is asymmetric by design (the CBT notes that in a roll input, only the spoilers on one side extend). The same spoiler panels serve as **speedbrakes** when extended symmetrically, and as **ground spoilers** after touchdown — which is why the centre hydraulic demand pump wakes up for ground spoiler operation (Module 5), and why truck-tilt logic gates automatic speedbrake extension.

Pitch is the elevator's job, yaw the rudder's, with trim systems relieving steady loads; **flaps and slats** (high lift) are centre-hydraulic users with an **alternate flap selector** path when hydraulics are lost.

**On the ramp:** control checks move big surfaces with hydraulic force. Nobody stands in a surface's travel path during a check, ever — a spoiler panel or elevator does not negotiate.

**Key terms:** *Aileron* — roll control surface at the wing trailing edge. *Spoiler* — panel that dumps lift; used for roll, speedbrake and ground lift dump. *High lift* — flaps and slats increasing wing lift at low speed.

---

## Lesson 6.2 — Indicating and Recording (ATA 31)

The ATA 31 Student Book covers the indicating/recording world that EICAS lives in: the display system presenting engine and system information, the alerting philosophy from Module 1 (warnings, cautions, advisories, status), and the recording side that preserves data for maintenance and investigation. The CBT's flight instruments section expands the picture: the flight deck presents attitude, air data and navigation information electronically, integrated with the warning systems material — a large section of the package in its own right, because on this aircraft the displays *are* the interface to almost every system you service.

**On the ramp:** a dark or flagged display on a transit is a system defect with a message history — record what was displayed, including flags and blanks, exactly as seen.

**Key terms:** *Indicating* — presentation of parameters to the crew. *Recording* — stored flight/system data. *Flag* — invalid-data marker on a display.

---

## Lesson 6.3 — Communications (ATA 23)

The CBT communications section is a checklist of everything that talks: **general, radios, SELCAL, cockpit voice recorder, communication crew alerting, emergency locator transmitter, interphone and passenger address** — each with EICAS messages where the system can report itself.

- **Radios** carry air-ground voice and data communication.
- **SELCAL** lets a ground station alert a specific aircraft by code, so crews need not monitor a noisy frequency continuously.
- The **cockpit voice recorder** preserves flight deck audio; the **ELT** is the emergency locator transmitter that speaks for the aircraft after an accident.
- **Interphone** connects the crew — and the ground crew headset point you will use at pushback — while **passenger address** is the cabin voice of the crew.

**On the ramp:** the interphone is your pushback lifeline: headset on, connection proven, standard calls, and a dead interphone is a no-pushback defect until an approved alternative is in place.

**Key terms:** *SELCAL* — selective calling alert system. *CVR* — cockpit voice recorder. *ELT* — emergency locator transmitter. *Interphone* — internal crew communication system.

---

## Lesson 6.4 — Automatic Flight: AFDS and the Mode Control Panel

The CBT automatic flight section covers the **AFDS** (autopilot flight director system), the **ASA** (autopilot status annunciator material), the **autothrottle**, operations, limit modes and comments. The flight crew engages modes at the **mode control panel (MCP)**; the system then flies the selected modes through the flight controls and throttles, with annunciation telling the crew — and you, reading over their shoulder — exactly which modes are armed and active. **Limit modes** protect the aircraft at the edges of operation, and the section's operations material describes how the system behaves across normal flight, including autoland-related material elsewhere in the package.

**On the ramp:** autoflight is a flight deck system; your transit role is indications and messages. An AFDS or autothrottle message is quoted exactly and left for the book — autopilot defects are never "tested" by experimentation on a live aircraft.

**Key terms:** *AFDS* — autopilot flight director system. *MCP* — mode control panel. *Autothrottle* — automatic thrust control. *Annunciation* — displayed statement of armed/active modes.

---

## Lesson 6.5 — Flight Management and Navigation at Fam Level

The largest single CBT extract in the package is the flight management material (the "Pegasus" FMC pages): preflight initialization, position initialization and update, route pages, progress pages, reference navigation data and reports. At familiarization level you need the shape, not the keystrokes: the **FMC** holds the route and performance data, computes progress, and consumes aircraft data — including the **total fuel quantity** the fuel system provides (Module 4). Navigation data has reference standards; position integrity matters; and the preflight flow the CBT teaches is the crew's, observed by maintenance mainly through its messages.

**On the ramp:** FMC and navigation defects arrive as messages and crew reports. Your job is accurate reporting and power/configuration awareness — data loading and initialization belong to procedure, not curiosity.

**Key terms:** *FMC* — flight management computer. *Route page* — FMC display of the planned route. *Position initialization* — telling the FMC where the aircraft is at start-up.

---

## Lesson 6.6 — Warning Systems: The Thread Through Everything

The CBT devotes a full warning_systems section to the alerting architecture behind EICAS: how warnings are generated, prioritized and displayed. You have already used its outputs in every module — door messages, hydraulic advisories, fire warnings, fuel cautions. The fam-level lesson is discipline: the warning system is designed so that **the most important thing is the most visible thing**, faults fail toward annunciation (remember the fire loops), and status-level information quietly accumulates the maintenance story of the aircraft.

**On the ramp:** treat the warning system as a colleague who never sleeps and never exaggerates — but who speaks in exact phrases. Quote them verbatim in the log.

**Key terms:** *Alerting* — generation and display of crew alerts. *Prioritization* — ranking of simultaneous messages by importance. *Status* — maintenance-level information layer.

---

## Licence bridge — Module 6

ATA 27 anchors M-licence airframe study; ATA 31/34 and autoflight feed the E-licence avionics syllabus. The 767's mix — conventional controls, hydraulic power, electronic alerting — is the bridge generation between classic and fly-by-wire aircraft, and examiners love it for exactly that reason.

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AFDS | Autopilot flight director system |
| Aileron | Roll control surface on the wing |
| CVR | Cockpit voice recorder |
| ELT | Emergency locator transmitter |
| FMC | Flight management computer |
| MCP | Mode control panel for autoflight modes |
| SELCAL | Selective calling — ground station alerts one aircraft by code |
| Spoiler | Lift-dumping panel: roll assist, speedbrake, ground spoiler |
