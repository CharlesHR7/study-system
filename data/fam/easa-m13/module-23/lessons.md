# EASA One · Module 13 — Module 23: 13.22 Information Systems (ATA 46)

*Sub-module 13.22 closes the module: the information systems that carry the aircraft's paper world in digital form — electronic library, operational and NOTAM data, the aircraft's networks and servers, ACARS and the electronic flight bag. The B2-only finale of the B2's own module.*

---

## Lesson 23.1 — Information Systems: The Paper World, Digitised

Appendix I defines the family by its ancestry: the units that store, update and retrieve the digital information **traditionally provided on paper, microfilm or microfiche**. The **electronic library system** (met in 13.10) is its type specimen — manuals, charts and company documents served from the aircraft's storage — joined by the operational data services: **NOTAM** and weather, airfield and performance data, the **operational performance** computations (take-off and landing data calculated from the day's conditions instead of read from paper graphs), and the company information the operation pushes to its aircraft.

The architecture is the pattern of 13.20/13.21 generalised: **network server systems** hosting the data, mass storage and controllers, wired and wireless paths for updating (gate links, cellular, portable media), and client displays — the flight deck's multifunction displays and the **electronic flight bag**. The syllabus's examples name the families (air traffic and information management, aircraft general information, flight deck and maintenance information systems) — one idea in several liveries: the aircraft as a node in the operator's information system, with its data under the same configuration discipline as its software (13.10).

**On the ramp:** an information system is only as good as its revision state. The library that lies about its currency is worse than the paper it replaced — paper at least yellowed honestly.

**Key terms:** *Information systems (ATA 46)* — The systems storing, updating and retrieving the digital information traditionally provided on paper. *Electronic library system* — The on-board library of manuals, charts and documents served to crew and maintenance. *Network server system* — The aircraft server hosting information services and data for client displays. *Operational performance data* — The computed take-off/landing performance for the day's conditions, replacing paper graph interpolation. *NOTAM data* — Notices to airmen delivered digitally to the aircraft's information systems.

---

## Lesson 23.2 — ACARS and the Aircraft's Data Conversation

The aircraft talks to its operator through **ACARS** — the Aircraft Communications Addressing and Reporting System: a datalink (VHF, HF and satellite bearers) carrying the operation's telegrams — OOOI times, position and progress reports, weather requests, maintenance messages (the CMC's reports of 13.10 arriving ahead of the aircraft), load and fuel data, and the free-text that keeps a fleet coordinated. Its management unit routes each message by its label to the right aircraft system — FMS, CMC, printer, information systems — making ACARS the postman of the whole module's digital world.

The maintenance meaning is twofold. Operationally, ACARS is evidence: the downlinked fault report that lets the hangar meet the aircraft with the part in hand was born here. Technically, the datalink chain — management unit, radios, antennas, the satellite path of 13.4 — is fault-found like any communication system, with the addition of configuration (the operator's message routing and addresses are data). A silent ACARS is rarely a dead radio: it is a chain, and chains are walked link by link.

**On the ramp:** the downlinked fault message is the defect report that outruns the aircraft. When it stops arriving, the hangar loses its head start — treat a silent ACARS as a maintenance-system defect, not a radio curiosity.

**Key terms:** *ACARS* — The Aircraft Communications Addressing and Reporting System: the VHF/HF/satellite datalink of the operation. *Management unit (ACARS MU)* — The unit routing ACARS messages between the bearers and the aircraft's systems. *OOOI events* — The out/off/on/in gate and flight events automatically reported by ACARS. *Downlink* — A message transmitted from the aircraft to the ground. *Message label* — The ACARS code identifying a message type and its destination system.

---

## Lesson 23.3 — The Electronic Flight Bag and Flight Deck Information

The **electronic flight bag (EFB)** is the flight deck's information terminal: charts, manuals, performance applications, company documents and the flight's paperwork in one (usually two — one per pilot, cross-checked) portable or installed device. Its classification is its maintenance law: from portable consumer hardware under operator control to installed, certified systems with aircraft power and data connections — and the applications graded by criticality, with performance and chart applications held to data standards (current cycles, verified databases) because a stale chart and a wrong take-off speed are information-system failures with flight consequences.

The flight deck information system around the EFB — the aircraft's own displays serving documents and data, the printer of 13.10 producing the paper trail — completes the crew's digital office. For the B2, EFB work is configuration work: device control, application versions, data cycles, the mounting and power installations as certified modifications, and the segregation rule of 13.21 standing guard — the EFB reads aircraft data through approved interfaces and writes nothing into the flight systems it informs.

**On the ramp:** an EFB with an expired chart database is a library lying about the world. Its cycle state is checked like a navigation database — because for the crew using it, it is one.

**Key terms:** *Electronic flight bag (EFB)* — The flight-deck information device/system carrying charts, manuals and performance applications. *EFB application criticality* — The grading of EFB software by the effect of its failure, governing its approval and data standards. *Chart database cycle* — The regulated update cycle of the EFB's aeronautical chart data. *Installed EFB* — An EFB integrated with the aircraft (mount, power, data) as a certified installation. *Aircraft interface device* — The approved unit through which an EFB reads aircraft data.

---

## Lesson 23.4 — Miscellaneous Information Systems and the Close of Module 13

The syllabus's tail gathers the **miscellaneous information systems**: the maintenance information systems (the mechanic's own terminals and the CMC's ground interfaces of 13.10), the aircraft general information system serving the operator's data needs, the miscellaneous displays and servers that do not fit the prouder chapters. Their unity is the module's unity restated one last time: **data under configuration control, carried on networks, hosted on resources, monitored by BITE, and maintained by the licence that has followed it from the first radio to this last server.**

So the course closes where the licence begins. Module 13 walked the whole aircraft — flight and structure at familiarisation, then the avionics core at full depth: autoflight and flight controls, communication, navigation and surveillance, electrical power, instruments, the cabin and information worlds, and the airframe systems in their electronic dress. What remains is the discipline that binds them: read the system's own testimony, prove the loop, respect the configuration, and sign only what you have verified. The bank awaits — and after it, the examination hall, where 188 questions are simply this module asking whether the lessons landed.

**On the ramp:** you now hold the map of the B2's aircraft: every system in it answers to a loop you can name — sense, compute, actuate, warn, record. On the ramp, that map is the difference between changing boxes and finding faults.

**Key terms:** *Maintenance information system* — The information systems serving maintenance users (terminals, CMC interfaces, documentation). *Configuration control (data)* — The discipline governing data and software standards as certified aircraft configuration. *Aircraft general information system* — The operator-facing information system family of ATA 46. *Segregation (information)* — The protection of flight-critical domains from information/cabin domains. *Module 13 (complete)* — The B2 systems module of Part-66 Appendix I, sub-modules 13.1–13.22, examined at 188 questions for B2.

**Licence bridge:** Appendix I assigns **sub-module 13.22, Information systems (ATA 46), Level 3 for Category B2 — with no B2L system rating (the sub-module is examined only within the full B2 paper)**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks. Passing Module 13 does not issue a licence; it is one module among the basic knowledge requirements, alongside the other modules of the B2 track, the experience requirements and the application to the competent authority.

---

## Module 23 Glossary

| Term | Meaning |
|---|---|
| Information systems (ATA 46) | The systems storing, updating and retrieving the digital information traditionally provided on paper. |
| Electronic library system | The on-board library of manuals, charts and documents served to crew and maintenance. |
| Network server system | The aircraft server hosting information services and data for client displays. |
| Operational performance data | The computed take-off/landing performance for the day's conditions, replacing paper graph interpolation. |
| NOTAM data | Notices to airmen delivered digitally to the aircraft's information systems. |
| ACARS | The Aircraft Communications Addressing and Reporting System: the VHF/HF/satellite datalink of the operation. |
| Management unit (ACARS MU) | The unit routing ACARS messages between the bearers and the aircraft's systems. |
| OOOI events | The out/off/on/in gate and flight events automatically reported by ACARS. |
| Downlink | A message transmitted from the aircraft to the ground. |
| Message label | The ACARS code identifying a message type and its destination system. |
| Electronic flight bag (EFB) | The flight-deck information device/system carrying charts, manuals and performance applications. |
| EFB application criticality | The grading of EFB software by the effect of its failure, governing its approval and data standards. |
| Chart database cycle | The regulated update cycle of the EFB's aeronautical chart data. |
| Installed EFB | An EFB integrated with the aircraft (mount, power, data) as a certified installation. |
| Aircraft interface device | The approved unit through which an EFB reads aircraft data. |
| Maintenance information system | The information systems serving maintenance users (terminals, CMC interfaces, documentation). |
| Configuration control (data) | The discipline governing data and software standards as certified aircraft configuration. |
| Aircraft general information system | The operator-facing information system family of ATA 46. |
| Segregation (information) | The protection of flight-critical domains from information/cabin domains. |
| Module 13 (complete) | The B2 systems module of Part-66 Appendix I, sub-modules 13.1–13.22, examined at 188 questions for B2. |
