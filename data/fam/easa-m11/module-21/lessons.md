# EASA One · Module 11 — Module 21: 11.20 Cabin Systems (ATA 44)

*Sub-module 11.20 covers the cabin as a networked system: the units that let the cabin talk to itself and to the flight deck, manage entertainment and information, watch the doors and tanks, and keep the passengers informed — the cabin intercommunication data system and its family of servers, cameras and displays.*

---

## Lesson 21.1 — Cabin Intercommunication and the Cabin Network Server

Sub-module 11.20's syllabus is a list of the cabin's connected functions, and it begins with the **units and components which furnish a means of intercommunicating between the cabin crew areas and within the cabin** — the cabin interphone, the passenger address, the chimes and signs of the cabin system, integrated in modern aircraft by the **cabin intercommunication data system (CIDS)**: a duplicated director unit that runs the cabin's communications, its lighting and signs logic, its door and slide state monitoring inputs, and the cabin's own fault reporting into the maintenance system. The CIDS is the cabin's CMC in miniature: it knows which handset is dead, which sign driver has failed, and it says so in the maintenance language of Module 11.18.

Behind the CIDS sits the **cabin network server** — the cabin's file server and heart: it hosts the in-flight entertainment content and applications, the cabin's configuration and the crew's cabin terminal, and distributes them over the cabin network to the seat units and displays. Its servicing is the IMA lesson in cabin dress: a server is a computer with a configuration, a load state and a cooling need, and the cabin's thousand small failures — a dark seat row, a dead reading light bank — resolve, more often than the passenger suspects, into the server, the network or the CIDS rather than into the seat itself.

Know the two centres and their division: CIDS for the cabin's **operational** functions (talk, signs, doors), the server for its **content and management** functions.

**On the ramp:** cabin faults come in patterns the network draws: one seat is a seat, one row is a zone unit, one cabin side is a director. Read the pattern's size before you open a panel.

**Key terms:** *Cabin intercommunication data system (CIDS)* — The duplicated cabin system managing interphone, PA, signs, lighting logic and cabin fault reporting. *Cabin network server* — The server hosting entertainment content, cabin applications and configuration for the cabin network. *Director (CIDS)* — One of the duplicated control units of the cabin intercommunication data system. *Passenger address* — The system for crew announcements to the cabin. *Cabin terminal* — The crew interface for cabin system control and status.

---

## Lesson 21.2 — Entertainment, Communications and Cabin Environment

The syllabus's middle list is the passenger's aircraft: **in-flight entertainment** — seat-back and streamed content, audio, games and the moving map; **external and internal communications** in their passenger form — air-to-ground telephony and connectivity, the passenger's window on the information systems of the next module; **cabin environment** functions the system supervises — lighting scenes, temperature requests from the cabin zones passed to Module 11.4's controllers; and the **departure information system** — the gate and connection information the cabin displays draw from the airline's data.

Two smaller named items deserve their examination weight: the **cabin mass memory** — the storage from which content and data are served, loaded and updated like any aircraft database under Module 11.18's discipline — and the **fuel camera system**, the camera installation letting the crew observe fuelling from the cabin/flight deck side, a safety witness at the panel of Module 11.10. Each item is a system with a unit, a network path and a failure report; the syllabus lists them because the B1.1 technician will be handed their fault messages.

The thread: the cabin is a network with passengers attached. Its maintenance is network maintenance — servers, loads, configurations and the physical layer of cables and units running through a cabin that is cleaned, kicked and lived in daily.

**On the ramp:** a cabin network fault after a deep clean or a seat change is a physical-layer story until proved otherwise: connectors disturbed, cables trapped, units swapped without their configuration. Look where the hands were.

**Key terms:** *In-flight entertainment (IFE)* — The cabin entertainment system of content, seat units, displays and streaming. *Cabin mass memory* — The storage serving cabin content and data, updated under configuration control. *Departure information system* — The system presenting gate and connection information to passengers. *Fuel camera system* — The camera installation allowing observation of the fuelling operation. *Cabin environment control* — The cabin system's supervision of lighting and temperature requests by zone.

---

## Lesson 21.3 — Door and Slide Management, Surveillance and Monitoring

The syllabus's last cabin items return to safety. **Door and slide management** is the cabin system's watch over Module 11.3's doors: the CIDS-family monitoring of door and slide states — armed or disarmed, closed or open — presented to the cabin crew on their panels and reported as faults when a sensor disagrees with a handle. It is indication engineering in the service of the door discipline the structures module taught: the system exists because a slide fired into a jetway or a door flown disarmed against its procedure are accidents the monitoring is designed to make impossible to miss.

**Surveillance** — the **cabin video monitoring** of the syllabus list — covers the camera systems watching the cabin, the cargo holds on some types and the flight-deck door area, the last of these a security system with its own rules: the crew must be able to see who asks for entry, and the system's serviceability is a security item, not a comfort. The **waste tank camera** of the list closes the loop with Module 11.17 — a camera where a quantity sensor's story needs a witness.

These monitoring systems share a servicing law with the fire detectors of Module 11.8: a monitoring system that is itself unmonitored is a rumour. Their self-tests and fault reports are checked with the same seriousness as the states they watch.

**On the ramp:** a door-state sensor fault is a door defect until the door itself is proved. The monitoring is how the crew knows — doubt the messenger only after you have checked the message by hand.

**Key terms:** *Door and slide management* — The cabin system's monitoring and presentation of door and slide armed/closed states. *Cabin video monitoring* — The camera surveillance of cabin, cargo and flight-deck door areas. *Flight-deck door surveillance* — The camera system letting the crew identify a person requesting flight-deck entry. *Waste tank camera* — A camera installation monitoring the waste tank area. *Cabin monitoring system* — The general cabin-system function of watching and reporting cabin equipment states.

---

## Lesson 21.4 — Cabin Systems in Maintenance Practice

Close the cabin module with its working method. Cabin system faults arrive as passenger-shaped complaints — 'the film froze', 'my light is dead', 'the toilet sign stays on' — and the technician's first skill is translation: from complaint to system, from system to the pattern (seat, row, zone, side, whole cabin) that sizes the fault. The maintenance system's cabin pages, the CIDS's own reports and the server logs are the evidence; the physical cabin — its connectors under seats, its units behind panels — is the scene.

The cabin is also the aircraft's hardest environment for electronics: liquid spills, cleaning chemicals, luggage impacts and a thousand hands. Recurring cabin faults are therefore often environmental biographies — the unit under the galley, the connector where the trolley parks — and their permanent repairs are Module 11.7's disciplines of sealing, routing and protection wearing cabin clothes.

Hold the module's summary: the cabin system is the aircraft's largest network and its most human one; maintain the network, respect the environment, and translate complaints into patterns.

**On the ramp:** write the complaint in system language before you touch anything: which function, which pattern, since when. A well-translated complaint is half the fault isolated.

**Key terms:** *Pattern (fault)* — The distribution of a cabin fault — seat, row, zone, side or whole cabin — indicating its level in the system. *Cabin fault report* — The maintenance-system record of a cabin system fault from the CIDS or server. *Seat electronic unit* — The unit at a seat group serving its displays, lights and controls. *Zone unit* — A cabin network unit serving a row or zone of seats. *Environmental damage (cabin)* — Damage to cabin equipment from spills, cleaning chemicals and impacts.

**Licence bridge:** — **Sub-module 11.20, Cabin systems (ATA 44)** is examined at **Level 1 for A1 and Level 2 for B1.1 only** — not required for A2, B1.2, B1.E or B3. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.

---

## Module 21 Glossary

| Term | Meaning |
|---|---|
| Cabin intercommunication data system (CIDS) | The duplicated cabin system managing interphone, PA, signs, lighting logic and cabin fault reporting |
| Cabin network server | The server hosting entertainment content, cabin applications and configuration for the cabin network |
| Director (CIDS) | One of the duplicated control units of the cabin intercommunication data system |
| Passenger address | The system for crew announcements to the cabin |
| Cabin terminal | The crew interface for cabin system control and status |
| In-flight entertainment (IFE) | The cabin entertainment system of content, seat units, displays and streaming |
| Cabin mass memory | The storage serving cabin content and data, updated under configuration control |
| Departure information system | The system presenting gate and connection information to passengers |
| Fuel camera system | The camera installation allowing observation of the fuelling operation |
| Cabin environment control | The cabin system's supervision of lighting and temperature requests by zone |
| Door and slide management | The cabin system's monitoring and presentation of door and slide armed/closed states |
| Cabin video monitoring | The camera surveillance of cabin, cargo and flight-deck door areas |
| Flight-deck door surveillance | The camera system letting the crew identify a person requesting flight-deck entry |
| Waste tank camera | A camera installation monitoring the waste tank area |
| Cabin monitoring system | The general cabin-system function of watching and reporting cabin equipment states |
| Pattern (fault) | The distribution of a cabin fault — seat, row, zone, side or whole cabin — indicating its level in the system |
| Cabin fault report | The maintenance-system record of a cabin system fault from the CIDS or server |
| Seat electronic unit | The unit at a seat group serving its displays, lights and controls |
| Zone unit | A cabin network unit serving a row or zone of seats |
| Environmental damage (cabin) | Damage to cabin equipment from spills, cleaning chemicals and impacts |
