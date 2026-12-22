# EASA One · Module 11 — Module 22: 11.21 Information Systems (ATA 46)

*Sub-module 11.21 closes the module where the paper went: the information systems that store, update and retrieve the digital information once carried as paper — the electronic library in its ATA 46 form, operational data and notices — the aircraft as a node on the airline's network.*

---

## Lesson 22.1 — The Units That Store, Update and Retrieve Digital Information

Sub-module 11.21's definition is written in the syllabus itself: the **units and components which furnish a means of storing, updating and retrieving digital information traditionally provided on paper or microfilm**. The paper flight bag of manuals, the performance charts, the NOTAM packages and the company documents have become databases and documents on servers and crew devices; ATA 46 is the chapter that owns them as aircraft systems. The units are the familiar ones by now — servers (often the cabin network server's relatives, or the flight deck's own), crew devices and **electronic flight bags**, displays and the data-loading paths of Module 11.18 that keep them current.

The system's airworthiness character is **currency and integrity**: the information is operational data — a crew computing performance from an out-of-date database is flying a different aeroplane from the one the data described. Hence updates are controlled, versions are displayed and checked, and the system's failures are reported like any other's: a stale library is a defect with a version number.

For the B1.1 candidate the level is working knowledge: name the units, state their purpose, and maintain them as systems — power, cooling, configuration, currency.

**On the ramp:** check the version like you check a pressure. A database one cycle old is not 'nearly right' — it is the wrong data, with a date on it proving so.

**Key terms:** *Information system (ATA 46)* — The units storing, updating and retrieving the digital information traditionally provided on paper. *Electronic library (ATA 46)* — The digital collection of manuals and operational documents replacing the paper library. *Data currency* — The state of information being at its current version; staleness is a defect. *Crew device* — A portable or installed device hosting the crew's information applications. *Operational data* — The databases and documents used for flight operation — performance, navigation, company information.

---

## Lesson 22.2 — Electronic Library, NOTAM and Operational Performance

The syllabus's examples name the library's contents. The **electronic library system** in its ATA 46 sense holds the manuals and documents of the operation. **NOTAM** — the notices to airmen, the temporary and urgent changes to aerodromes, airspace and procedures — arrive as data, filtered to the route and presented to the crew; the system's job is that the crew's picture of tomorrow's airfield includes the crane, the closure and the changed procedure, which is a data-retrieval problem with an accident history behind it. **Operational performance** data and applications — the runway performance calculations, the load and trim data — complete the named trio: the numbers on which take-off decisions are made, computed from the system's databases.

Each content type has its update rhythm — cyclic for databases, continuous for NOTAM, per-revision for manuals — and the system's design keeps the rhythms visible: effective dates, version pages, and the crew's pre-flight check of currency as a checklist item. The technician maintains the pipe and the platform; the operation owns the content; the boundary is configuration control, again.

The lesson's point for the examination: 11.21 is not 'computers in general'. It is a defined ATA system with defined contents — library, NOTAM, performance — and defined duties: store, update, retrieve.

**On the ramp:** a NOTAM system that failed quietly is worse than one that failed loudly. When the information system reports nothing, prove it is alive — a heartbeat check beats a silent screen.

**Key terms:** *NOTAM* — Notices to airmen: the time-critical aeronautical information on temporary changes and hazards. *Operational performance* — The data and applications for take-off and landing performance calculations. *Effective date* — The date from which a database or document version is valid. *Update cycle* — The scheduled rhythm at which a database or library is renewed. *Data integrity* — The assurance that stored information is complete, uncorrupted and as loaded.

---

## Lesson 22.3 — Information Systems and the Aircraft Network

The last lesson of the module places ATA 46 in the aircraft's whole network — the fitting end for a course that began with lift. The information systems ride the platforms the previous modules built: IMA computing and the avionics network (11.19) on the flight-deck side, the cabin network (11.20) on the passenger side, the data loading and maintenance systems (11.18) as their configuration and health channels, and the communications of 11.5 as their road to the ground — ACARS and broadband links by which updates arrive and reports depart. The aeroplane the course has walked, system by system, is revealed at the end as one connected machine, whose newest systems are made of information and whose oldest are made of aluminium — and whose maintenance is one discipline across both.

Security and segregation ride with connectivity: the domains of the aircraft's networks — flight-critical, operational, passenger — are separated by design, and the technician's connections to them (maintenance laptops, loaders, test equipment) are controlled points, because a maintenance port is a door into the machine. The rule is the module's last: connect only what the manual authorises, with the equipment the manual authorises, and leave the aircraft's configuration as the record says you found it — or as your signed entry says you changed it.

Module 11 ends here. The aeroplane — aerodynamics, structures and twenty-one sub-modules of systems — is the B1 technician's whole estate. Study it as one machine, and the examination's 140 questions become one question asked 140 ways: do you know this aeroplane?

**On the ramp:** your laptop is a part of the aircraft while it is connected. Authorised equipment, authorised procedure, and a record of what you loaded — the network's safety is partly in your hands.

**Key terms:** *Network domain* — A segregated region of the aircraft's networks — flight-critical, operational or passenger — separated by design. *ACARS* — The digital data link system exchanging messages between aircraft and ground. *Maintenance port* — A controlled connection point for maintenance devices into the aircraft's systems. *Segregation* — The separation of network domains so a fault or intrusion cannot cross between them. *Configuration record* — The record of the aircraft's hardware and software state and its changes.

---

## Lesson 22.4 — Storing, Updating and Retrieving: The Information Workflow

The syllabus's definition of ATA 46 is a workflow in three verbs, and this closing lesson takes them in order. **Storing**: the information system holds its library and databases in mass memory sized and partitioned for the purpose, with the integrity checks that prove the stored data is the loaded data — checksums and version pages that the crew and the technician can interrogate. **Updating**: new cycles and revisions arrive by data load or by link, are verified against their effectivity for this aircraft and this operator, and replace the old version atomically — the system never flies with half of one version and half of another. **Retrieving**: the crew's and the technician's interfaces present the right document, notice or calculation at the point of need, searchable and legible in the conditions of the flight deck and the line.

Each verb has its failure mode, and the examination expects them known: storage corrupts (integrity checks catch it), updates fail or are applied to the wrong effectivity (configuration control catches it), retrieval fails when the platform beneath — power, server, network — fails (the maintenance system reports it). The workflow is maintained exactly as a fuel or hydraulic workflow is: by procedure, by indication and by test.

With this lesson the course closes its walk of the aeroplane: from the airflow over the wing in Module 1 to the information flowing through the network in Module 22, every sub-module of the current Module 11 syllabus has been taught in its place. What remains is the method the welcome promised — lessons, key terms, quick tests, and then the bank, until the aeroplane is known.

**On the ramp:** verify the version after every load, out loud, from the system's own version page. The load that 'went fine' is the one whose failure you will meet at the gate, at night, in the rain.

**Key terms:** *Mass memory (information)* — The storage holding the information system's library and databases. *Checksum* — A computed value verifying that stored or loaded data is complete and uncorrupted. *Effectivity* — The applicability of data or a part to a specific aircraft or operator. *Atomic update* — An update that replaces a version completely or not at all, never leaving a mixture of versions. *Version page* — The system's display of its loaded data versions for verification.

**Licence bridge:** — **Sub-module 11.21, Information systems (ATA 46)** is examined at **Level 1 for A1 and Level 2 for B1.1 only** — not required for A2, B1.2, B1.E or B3. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination, and with this module the course's coverage of the current Module 11 syllabus is complete.

---

## Module 22 Glossary

| Term | Meaning |
|---|---|
| Information system (ATA 46) | The units storing, updating and retrieving the digital information traditionally provided on paper |
| Electronic library (ATA 46) | The digital collection of manuals and operational documents replacing the paper library |
| Data currency | The state of information being at its current version; staleness is a defect |
| Crew device | A portable or installed device hosting the crew's information applications |
| Operational data | The databases and documents used for flight operation — performance, navigation, company information |
| NOTAM | Notices to airmen: the time-critical aeronautical information on temporary changes and hazards |
| Operational performance | The data and applications for take-off and landing performance calculations |
| Effective date | The date from which a database or document version is valid |
| Update cycle | The scheduled rhythm at which a database or library is renewed |
| Data integrity | The assurance that stored information is complete, uncorrupted and as loaded |
| Network domain | A segregated region of the aircraft's networks — flight-critical, operational or passenger — separated by design |
| ACARS | The digital data link system exchanging messages between aircraft and ground |
| Maintenance port | A controlled connection point for maintenance devices into the aircraft's systems |
| Segregation | The separation of network domains so a fault or intrusion cannot cross between them |
| Configuration record | The record of the aircraft's hardware and software state and its changes |
| Mass memory (information) | The storage holding the information system's library and databases |
| Checksum | A computed value verifying that stored or loaded data is complete and uncorrupted |
| Effectivity | The applicability of data or a part to a specific aircraft or operator |
| Atomic update | An update that replaces a version completely or not at all, never leaving a mixture of versions |
| Version page | The system's display of its loaded data versions for verification |
