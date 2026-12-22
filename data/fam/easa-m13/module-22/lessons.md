# EASA One · Module 13 — Module 22: 13.21 Cabin Systems (ATA 44)

*Sub-module 13.21 covers cabin systems at Level 3: the networked cabin — intercommunication data, servers, video monitoring, entertainment, external communication and the management of doors, slides and cabin environment as data. It is a B2-only sub-module: no B2L rating carries it.*

---

## Lesson 22.1 — Cabin Intercommunication and the Cabin Network

The cabin's backbone is the **cabin intercommunication data system (CIDS)** and its generation of successors: directors (computers) at the top, decoder/encoder units at the doors and stations, and the cabin network joining attendant panels, handsets, signs, lights, calls and PSUs into one managed system. Through it flow the **passenger address**, the interphone, the call system of 13.6, the lighting scenes of 13.9 and the door/slide states — each a configured function of the network, with the attendant panels as its human interface and its programming (which cabin, which layout, which language set) as loadable configuration.

The **cabin network server** and **cabin mass memory** host the cabin's data life: the departure information, the entertainment content's ground half, the cabin logbook and defect reporting that the cabin crew write and maintenance reads. The system's own BITE reports failed units by position — a dead decoder unit announces its door area's silence — and the whole cabin is configured per aircraft: the same hardware serves a 180-seat and a 300-seat cabin by data, which is why a cabin reconfiguration (LOPA change, 13.6) is a software task with seats attached.

**On the ramp:** a cabin system fault is located by its map: director, bus, decoder unit, end device. The attendant panel's complaint names the symptom; the system's topology names the suspect.

**Key terms:** *Cabin intercommunication data system (CIDS)* — The cabin management system networking calls, PA, signs, lights, doors and attendant panels. *Director* — The central computer of the cabin management system. *Decoder/encoder unit* — The cabin system's area unit serving a door/station zone's devices. *Cabin network server* — The server hosting cabin data services, content and the cabin logbook functions. *Cabin mass memory* — The cabin system's bulk storage for content and data.

---

## Lesson 22.2 — Cabin Video, Monitoring and the Watched Cabin

**Cabin video monitoring** gives the crew eyes in the cabin and at the doors: cameras at the cabin doors and (on equipped types) throughout the cabin and cargo areas, displayed on the flight-deck and attendant panels — a security system born of the door-protection era, maintained like any surveillance chain (13.4(b) in miniature): cameras, their heating and cleaning, the video server, the displays. The **fuel camera system** of the syllabus's list watches the refuelling; the **waste tank camera** and cargo cameras extend the same idea to the unglamorous corners.

**Door and slide management** is the monitoring function with safety in its teeth: every door's closed/locked state and every slide's arming, gathered from their sensors and presented to both decks — the data behind the cross-check call that precedes departure and arrival. A door sensor lying is a 13.7-class defect in a cabin dress: the indication is cross-examined against the door itself, and the system's sensor rigging (gaps, targets) is dimensional work, not software hope.

**On the ramp:** door indication is a safety signal with a cabin address. The sensor is proved against the door's physical state — handle, lock, girt bar — never against its own light.

**Key terms:** *Cabin video monitoring* — The camera system giving crew views of cabin, doors and cargo areas for security and awareness. *Door and slide management* — The monitoring and presentation of door locked states and slide arming to the crews. *Fuel camera system* — The camera installation monitoring the refuelling area/process on equipped types. *Cockpit door surveillance* — The system allowing the flight crew to identify persons requesting entry. *Area camera unit* — A camera serving a cabin/cargo zone, feeding the video server.

---

## Lesson 22.3 — In-Flight Entertainment and External Communication

The **in-flight entertainment** system is the cabin's largest electrical citizen: servers and head-end units, a distribution network (increasingly Ethernet/wireless), **seat electronic boxes** and displays or passenger devices, with power per seat that the load analysis budgets and the shedding order can sacrifice. Its maintenance discipline was set in 13.6: seat electronics are fire-discipline items, overheating is smoke until proved otherwise, and the system's content and configuration are data loads with versions like any database (13.10). **External communication** from the cabin — the connectivity systems (satellite and air-to-ground links) carrying passenger internet and the crew's operational data — ties 13.21 back to 13.4(a)'s SATCOM, with the cabin's antennas, radomes and line-replaceable connectivity units as shared hardware.

The operational boundary is a safety boundary: cabin systems are segregated from the aircraft's essential systems by design (the cabin network must never be a path into flight-critical data — the domains are separated, and their few bridges are guarded and certified). The B2 maintains the boundary as carefully as the systems: a connectivity modification is a security and segregation assessment before it is a wiring job.

**On the ramp:** the cabin network and the flight systems live in separated domains for the same reason the cockpit door locks. Every bridge between them is designed, certified and defended — including by you.

**Key terms:** *In-flight entertainment (IFE)* — The system delivering audio/video content and services to the passengers, by seat displays or personal devices. *Seat electronic box (SEB)* — The seat unit powering and networking the IFE/power services at a seat group. *Connectivity system* — The satellite/air-to-ground installation providing external data links for cabin and operations. *Domain segregation* — The certified separation between cabin (passenger) networks and flight-critical aircraft domains. *Head-end unit* — The central IFE equipment (servers, modulators, content) feeding the cabin distribution.

---

## Lesson 22.4 — Cabin Environment and Departure Information

The cabin system also manages the cabin's **environment** beyond the air conditioning of 13.11: the lighting scenes (13.9), the cabin temperature's zone demands passed to the packs, humidity systems where fitted, and the **departure information system** — the data face of the flight for passengers and crew: flight data, connections, destination weather, presented on the cabin displays and the attendant panels, fed from the information systems of 13.22 and the FMS's progress. **Cabin environment control** gathers these into the attendant's single interface: one panel from which the cabin is lit, tempered, announced and informed.

The lesson closes the sub-module where the cabin crew live: the systems of ATA 44 are the cabin crew's flight instruments. Their defects are operational defects — a failed PA is an emergency-communication defect, a dark cabin system is a dozen small systems blind — and they are prioritised in the MEL and the defect book with that seriousness, not as comfort items with chandeliers.

**On the ramp:** the cabin crew's panel is their instrument panel. When it fails, they fly their half of the aircraft blind — and the defect priority should say so.

**Key terms:** *Departure information system* — The system presenting flight, connection and destination information to cabin displays and panels. *Cabin environment control* — The attendant interface commanding lighting, temperature demands and cabin ambience. *Cabin temperature demand* — The zone temperature requests passed from the cabin system to the air conditioning controllers. *Attendant panel* — The cabin crew's control and indication panel for the cabin systems. *Humidity system* — The (where fitted) system adding moisture to cabin air on long-range types.

**Licence bridge:** Appendix I assigns **sub-module 13.21, Cabin systems (ATA 44), Level 3 for Category B2 — with no B2L system rating (the sub-module is examined only within the full B2 paper)**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 22 Glossary

| Term | Meaning |
|---|---|
| Cabin intercommunication data system (CIDS) | The cabin management system networking calls, PA, signs, lights, doors and attendant panels. |
| Director | The central computer of the cabin management system. |
| Decoder/encoder unit | The cabin system's area unit serving a door/station zone's devices. |
| Cabin network server | The server hosting cabin data services, content and the cabin logbook functions. |
| Cabin mass memory | The cabin system's bulk storage for content and data. |
| Cabin video monitoring | The camera system giving crew views of cabin, doors and cargo areas for security and awareness. |
| Door and slide management | The monitoring and presentation of door locked states and slide arming to the crews. |
| Fuel camera system | The camera installation monitoring the refuelling area/process on equipped types. |
| Cockpit door surveillance | The system allowing the flight crew to identify persons requesting entry. |
| Area camera unit | A camera serving a cabin/cargo zone, feeding the video server. |
| In-flight entertainment (IFE) | The system delivering audio/video content and services to the passengers, by seat displays or personal devices. |
| Seat electronic box (SEB) | The seat unit powering and networking the IFE/power services at a seat group. |
| Connectivity system | The satellite/air-to-ground installation providing external data links for cabin and operations. |
| Domain segregation | The certified separation between cabin (passenger) networks and flight-critical aircraft domains. |
| Head-end unit | The central IFE equipment (servers, modulators, content) feeding the cabin distribution. |
| Departure information system | The system presenting flight, connection and destination information to cabin displays and panels. |
| Cabin environment control | The attendant interface commanding lighting, temperature demands and cabin ambience. |
| Cabin temperature demand | The zone temperature requests passed from the cabin system to the air conditioning controllers. |
| Attendant panel | The cabin crew's control and indication panel for the cabin systems. |
| Humidity system | The (where fitted) system adding moisture to cabin air on long-range types. |
