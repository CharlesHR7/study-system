# EASA One · Module 13 — Module 5: 13.4(b) Aircraft Surveillance Systems (ATA 23/34)

*Sub-module 13.4(b) is the B2L Surveillance rating's own sub-module, at Level 3: the systems by which the aircraft is seen, and sees danger — the ATC transponder and secondary surveillance radar, ADS-B, the traffic collision avoidance system, and the terrain awareness systems that watch the ground the aircraft cannot see.*

---

## Lesson 5.1 — Secondary Surveillance Radar and the ATC Transponder

Primary radar sees a reflection; **secondary surveillance radar (SSR)** asks a question and gets an answer. The ground interrogator transmits on **1030 MHz**; the aircraft's **transponder** replies on **1090 MHz** with the information the mode demands: **Mode A** — the four-digit identity code the crew selects; **Mode C** — identity plus pressure altitude from the encoding altimeter or air data; **Mode S** — the selective mode, in which each aircraft answers its own unique **24-bit address**, replies only when addressed (or broadcasts squitters), and exchanges data — altitude, identity, intent and more — that feeds ATC automation, TCAS and ADS-B alike.

The installation is the system: two fuselage antennas (upper and lower, with diversity switching choosing the better signal), the control panel's code and mode selection, the altitude source's integrity — because a Mode C/S reply is only as true as the air data behind it. Transponder testing is ramp-test-set work (the interrogator in a box) under the same emission discipline as all radio testing, and its periodic checks are certification items: an aircraft that answers wrongly is a hazard wearing a friendly face.

**On the ramp:** a transponder reporting the wrong altitude corrupts every system that trusts it — ATC separation and another aircraft's TCAS alike. Altitude-source integrity is surveillance integrity.

**Key terms:** *Secondary surveillance radar (SSR)* — The radar system in which a ground interrogator triggers coded replies from the aircraft's transponder. *Mode A* — The transponder mode replying with the selected four-digit identity code. *Mode C* — The transponder mode replying with identity and pressure altitude. *Mode S* — The selective transponder mode using a unique 24-bit aircraft address, supporting addressed replies and data exchange. *24-bit address* — The unique ICAO aircraft address programmed into the Mode S transponder, identifying the airframe worldwide.

---

## Lesson 5.2 — ADS-B and Multilateration

**ADS-B — Automatic Dependent Surveillance–Broadcast** — turns the transponder's squitter into a position broadcast: the aircraft determines its position (normally from GNSS), and broadcasts it — with identity, altitude, velocity and intent — once or twice a second on **1090 MHz extended squitter** (or 978 MHz UAT in some airspace), for ground stations and other aircraft to receive. 'Dependent' is the honest word in its name: the broadcast is only as good as the position source, which is why integrity and accuracy indicators ride in the message and why the installation — GNSS source, transponder, antennas — is certified as one chain.

**Multilateration** is surveillance from geometry: several ground receivers time-stamp the same transponder reply and compute position from the time differences — no radar head, no cooperation beyond the transponder itself — used for surface movement and wide-area surveillance. Together, ADS-B and multilateration are replacing the rotating radar as the surveillance infrastructure of controlled airspace, and their maintenance is the B2's: address programming verified after every transponder change (a duplicated 24-bit address makes two aircraft into one ghost), position-source configuration, and latency/integrity checks.

**On the ramp:** after a transponder or GNSS change, the 24-bit address and the ADS-B configuration are part of the release — two aircraft broadcasting one identity is a surveillance failure you installed yourself.

**Key terms:** *ADS-B* — Automatic Dependent Surveillance–Broadcast: the periodic broadcast of the aircraft's GNSS-derived position, identity and velocity for ATC and other aircraft. *Extended squitter* — The unsolicited Mode S broadcast message carrying ADS-B position and other data on 1090 MHz. *Multilateration* — Position determination from the time difference of arrival of one transponder signal at several ground receivers. *Position integrity* — The measure of trust in a broadcast position, carried in the ADS-B message so users can judge it. *UAT* — The 978 MHz universal access transceiver link used for ADS-B in some (general aviation) airspace.

---

## Lesson 5.3 — TCAS/ACAS: The Last Net Against Mid-Air Collision

The **traffic collision avoidance system (TCAS II — the airborne collision avoidance system, ACAS)** interrogates the transponders of nearby aircraft, tracks their range, bearing and altitude, and — when a track's geometry predicts collision — commands escape in the vertical plane: a **traffic advisory (TA)** warns ('traffic, traffic'), and a **resolution advisory (RA)** orders a climb or descent, coordinated between the two aircraft's systems via the Mode S link so the commands are complementary, never identical. Its surveillance reaches roughly 40 NM, its logic (sensitivity levels by altitude) tightens as the ground nears, and its RAs are flown immediately and exactly — including against an ATC instruction, which the RA overrules.

The installation teaches the system's care: upper and lower directional antennas, the transponder it must own (TCAS requires its Mode S partner), the displays and aural alerts, the interfaces that inhibit RAs near the ground and silence them in windshear or stall. Coordination is the subtle point: when both aircraft carry TCAS, the Mode S datalink agrees who climbs and who descends in the same second the advisories are computed — a negotiation at machine speed that maintenance keeps honest by keeping both systems' configurations standard.

**On the ramp:** an RA is not advice. When you brief a crew on a TCAS defect, the honest sentence is 'your last net has a hole in it' — and the MEL's restrictions say where the hole matters.

**Key terms:** *TCAS/ACAS* — The airborne collision avoidance system that tracks transponder-equipped traffic and issues traffic and resolution advisories. *Traffic advisory (TA)* — The TCAS alert warning of traffic that may become a threat, preparing the crew for a possible RA. *Resolution advisory (RA)* — The TCAS command to climb or descend to resolve a predicted collision, coordinated between the two aircraft via Mode S. *Sensitivity level* — The altitude-dependent setting of TCAS protection volumes and advisory thresholds. *Mode S coordination* — The datalink exchange by which two TCAS-equipped aircraft select complementary resolution advisories.

---

## Lesson 5.4 — TAWS/EGPWS: Watching the Ground

Controlled flight into terrain was aviation's quiet killer, and the **terrain awareness and warning system (TAWS)** — in its enhanced form **EGPWS** — is the engineered answer. The classic **GPWS modes** watch the aircraft's own instruments: excessive descent rate, excessive terrain closure, altitude loss after take-off, unsafe terrain clearance in the wrong configuration, glideslope deviation, and the altitude callouts of the approach. The enhanced system adds a **terrain database** and position (GNSS): it looks ahead along the flight path and warns of terrain and obstacles before the classic modes could know, paints the terrain on the displays in threat colours, and protects the en-route phase the radio altimeter cannot see.

The B2's share is the data and the inputs: database currency (an out-of-date terrain database is an expired map of the danger), the radio altimeter, gear and flap position inputs, GNSS position quality, and the inhibition logic that silences warnings in the phases where they would cry wolf. A TAWS that warns falsely will be inhibited by the crew when it matters; a TAWS that cannot warn is ballast. Its ground tests exercise modes, databases and discretes together — the system is certified as a chain, and maintained as one.

**On the ramp:** terrain database expiry is a calendar item with teeth. The mountains do not move, but runways, obstacles and data do — and the box warns from the world as its database remembers it.

**Key terms:** *TAWS* — The terrain awareness and warning system alerting the crew to dangerous proximity to terrain and obstacles. *EGPWS* — Enhanced GPWS: TAWS with a terrain/obstacle database and position input, giving look-ahead alerting and terrain display. *GPWS modes* — The classic warning modes based on radio altitude, descent rate, configuration and glideslope. *Terrain database* — The stored terrain and obstacle data from which EGPWS computes its look-ahead warnings and display. *Look-ahead alerting* — EGPWS warning based on the terrain ahead of the projected flight path, not only on current radio altitude.

**Licence bridge:** Appendix I assigns **sub-module 13.4(b), Communication/navigation (ATA 23/34) — fundamentals of aircraft surveillance systems, Level 3 for Category B2 and Level 3 in the B2L Surveillance rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Surveillance paper (sub-module 13.4(b)) is **20 questions in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Secondary surveillance radar (SSR) | The radar system in which a ground interrogator triggers coded replies from the aircraft's transponder. |
| Mode A | The transponder mode replying with the selected four-digit identity code. |
| Mode C | The transponder mode replying with identity and pressure altitude. |
| Mode S | The selective transponder mode using a unique 24-bit aircraft address, supporting addressed replies and data exchange. |
| 24-bit address | The unique ICAO aircraft address programmed into the Mode S transponder, identifying the airframe worldwide. |
| ADS-B | Automatic Dependent Surveillance–Broadcast: the periodic broadcast of the aircraft's GNSS-derived position, identity and velocity for ATC and other aircraft. |
| Extended squitter | The unsolicited Mode S broadcast message carrying ADS-B position and other data on 1090 MHz. |
| Multilateration | Position determination from the time difference of arrival of one transponder signal at several ground receivers. |
| Position integrity | The measure of trust in a broadcast position, carried in the ADS-B message so users can judge it. |
| UAT | The 978 MHz universal access transceiver link used for ADS-B in some (general aviation) airspace. |
| TCAS/ACAS | The airborne collision avoidance system that tracks transponder-equipped traffic and issues traffic and resolution advisories. |
| Traffic advisory (TA) | The TCAS alert warning of traffic that may become a threat, preparing the crew for a possible RA. |
| Resolution advisory (RA) | The TCAS command to climb or descend to resolve a predicted collision, coordinated between the two aircraft via Mode S. |
| Sensitivity level | The altitude-dependent setting of TCAS protection volumes and advisory thresholds. |
| Mode S coordination | The datalink exchange by which two TCAS-equipped aircraft select complementary resolution advisories. |
| TAWS | The terrain awareness and warning system alerting the crew to dangerous proximity to terrain and obstacles. |
| EGPWS | Enhanced GPWS: TAWS with a terrain/obstacle database and position input, giving look-ahead alerting and terrain display. |
| GPWS modes | The classic warning modes based on radio altitude, descent rate, configuration and glideslope. |
| Terrain database | The stored terrain and obstacle data from which EGPWS computes its look-ahead warnings and display. |
| Look-ahead alerting | EGPWS warning based on the terrain ahead of the projected flight path, not only on current radio altitude. |
