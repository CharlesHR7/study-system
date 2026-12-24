# EASA One · Module 13 — Module 11: 13.10 On-Board Maintenance Systems (ATA 45)

*Sub-module 13.10 covers the on-board maintenance systems at Level 3 — the aircraft's own diagnostic brain: central maintenance computers that gather every system's BITE into one conversation, the data loading that keeps software and databases current, the electronic library, printing, and structure monitoring. It is a B2-only sub-module: no B2L rating carries it.*

---

## Lesson 11.1 — Central Maintenance Computers: BITE Brought Together

Every modern system tests itself — power-up, continuous and initiated **BITE** — but a hundred separate testimonies are useless without a court. The **central maintenance computer (CMC)** is that court: it collects the fault messages of the aircraft's systems over the data buses, correlates them (a root failure and its downstream symptoms arrive as one story), timestamps and stores them by flight leg, and presents them to the mechanic through the maintenance access terminal in the language of tasks: which system, which message, which probable cause, which manual reference. The Airbus name for the presentation layer — the centralised fault display system — and the Boeing on-board maintenance system are the same idea in different liveries.

The working method is the lesson: read the **fault history** before touching a box (the intermittent fault that cleared is still recorded, with its flight phase and its company), run the **initiated tests** the CMC offers for the suspect system, and let the correlation work — the CMC exists because most 'avionics faults' are power, data or sensor faults wearing an LRU's name. Printing and downlink (the ACARS maintenance reports of 13.22) send the story ahead of the aircraft, so the hangar meets the defect at the gate with the part already picked.

**On the ramp:** the CMC's first screen is the cheapest diagnostic you own. The mechanic who changes a box before reading the fault history has billed the airline for his own impatience.

**Key terms:** *Central maintenance computer (CMC)* — The computer gathering, correlating and presenting the BITE fault messages of the aircraft's systems. *BITE* — Built-in test equipment: a system's self-test functions — power-up, continuous and initiated. *Fault correlation* — The CMC's linking of related fault messages into a root-cause story rather than a list of symptoms. *Maintenance access terminal* — The interface (control/display unit or laptop port) through which the mechanic interrogates the maintenance system. *Fault history* — The stored record of fault messages by flight leg, retained after the faults themselves have cleared.

---

## Lesson 11.2 — Data Loading Systems: Software as a Part Number

A modern LRU is hardware plus **loadable software**, and the **data loading system** is how the software arrives: portable data loaders (or the aircraft's own network) carrying **software parts** — each with a part number, a target LRU, a configuration index — into the computers of the aircraft, under the same configuration control as a physical part. Navigation databases (28-day AIRAC cycle), FMS data, terrain databases (13.4), display software, control-law standards: each load is verified — checksums, post-load configuration reports — because software of the wrong standard in the right box is a wrong part installed perfectly.

The discipline is configuration discipline: the aircraft's **software configuration** is part of its type design state, recorded in its documents, and a load is a maintenance task with a beginning (verify the media and its part number against the task), a middle (load, uninterrupted, on the right power) and an end (verify the reported configuration, functionally test, sign). The networked aircraft adds the server and the wireless paths (13.20–13.22), but the rule is unchanged since the floppy disk: **the part number is the part**, whether it is cast in metal or written in code.

**On the ramp:** a software load interrupted by a power loss can leave a computer emptier than you found it. Stable power, the right loader, and no other work on the aircraft during the load — that is the whole secret.

**Key terms:** *Loadable software part* — A software item controlled by part number and configuration, installed in an LRU like a physical part. *Data loader* — The equipment (portable or built-in) transferring software parts and databases into the aircraft's computers. *AIRAC cycle* — The 28-day regulated cycle on which navigation data and databases are updated. *Software configuration* — The recorded set of software part numbers installed in an aircraft, part of its configuration state. *Checksum verification* — The mathematical check confirming a loaded software part arrived complete and uncorrupted.

---

## Lesson 11.3 — Electronic Library, Printing and the Paperless Flight Deck's Ground Half

The **electronic library system** stores the aircraft's own documentation on board — the flight crew operating manual, the minimum equipment list, the maintenance documentation the line mechanic consults at the aircraft — served from the maintenance system or the information systems of 13.22. Its maintenance meaning is currency: a library is only as legal as its revision state, and the system's revision management (what revision is loaded, what the operator's document control says it should be) is part of the aircraft's configuration, checked like a database load.

**Printing** — the flight-deck printer — seems humble beside the library, but it prints the evidence the operation runs on: ACARS reports, maintenance messages, load sheets and the CMC's fault reports on paper that can be signed, filed and handed over. The lesson treats the trio together because they share a maintenance truth: information systems fail quietly — a stale library, a jammed printer, a database one cycle old — and their failures are found by discipline (revision checks in the routine) rather than by warnings.

**On the ramp:** check the library's revision state the way you check a database cycle: silently stale documentation has grounded more good decisions than any broken printer.

**Key terms:** *Electronic library system* — The on-board system storing and serving the aircraft's documentation to crew and maintenance. *Revision state* — The currency status of a document or database load against the controlling revision list. *Flight-deck printer* — The printer producing operational and maintenance reports (ACARS, CMC, load data) on the flight deck. *Document control* — The operator's system ensuring only current revisions of documentation are in use. *Maintenance documentation (on board)* — The manuals and lists carried in the electronic library for line use.

<img 

<img src="/figures/originals/nose-wheel-fig13-7-easa-m13-11-3.jpg" alt="A nose wheel steering tiller located on the flight deck" width="720" loading="lazy" decoding="async">

*Figure — A nose wheel steering tiller located on the flight deck — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 13-7 (U.S. Government work, public domain).*


<img src="/figures/originals/transferring-control-fig1-55-easa-m13-11-3.jpg" alt="Transferring control surface inputs from the flight deck" width="720" loading="lazy" decoding="async">

*Figure — Transferring control surface inputs from the flight deck — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 1-55 (U.S. Government work, public domain).*
src="/figures/originals/rain-repellent-fig15-41-easa-m13-11-3.jpg" alt="Flight deck rain repellent canister and reservoir" width="720" loading="lazy" decoding="async">

*Figure — Flight deck rain repellent canister and reservoir — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 15-41 (U.S. Government work, public domain).*


---

## Lesson 11.4 — Structure Monitoring: Damage Tolerance Watched by Sensors

The syllabus's last OMS topic turns the maintenance system toward the airframe itself: **structure monitoring** — in the regulation's words, damage tolerance monitoring. The idea grows from 13.2's philosophy: if structure is managed by assuming cracks and inspecting for them, then sensors can help watch — **structural health monitoring** with strain gauges, acoustic and comparative vacuum sensors on known hot spots, and, more widely today, the **usage monitoring** that records the loads and cycles each airframe actually flies (the HUMS principle of 13.8 applied to the structure's life accounts), so life consumption is measured per tail number rather than assumed per fleet.

The honest status belongs in the lesson: sensor-based monitoring supplements — it does not yet replace — the scheduled inspection programme; its data feeds the CMC/OMS world, its findings are dispositioned through approved data, and its false alarms are managed like any monitoring system's. For the B2, structure monitoring is one more data system to maintain: sensors bonded to structure (with the bonding rules of 13.2), wiring through pressure bulkheads, and recorders whose data integrity is the whole product.

**On the ramp:** a structural sensor's data is only as good as its installation: a debonded strain gauge reports the health of its glue, not of the structure. Installation quality is data quality.

**Key terms:** *Structure monitoring* — The use of sensors and usage recording to monitor structural condition and life consumption. *Structural health monitoring (SHM)* — Sensor systems watching known structural hot spots for crack initiation and growth. *Usage monitoring* — The recording of the loads, cycles and environment an individual airframe actually experiences. *Damage tolerance monitoring* — The Appendix I term for structure monitoring in the on-board maintenance context. *Hot spot (structural)* — A location of high stress concentration selected for inspection or sensor monitoring.

**Licence bridge:** Appendix I assigns **sub-module 13.10, On-board maintenance systems (ATA 45), Level 3 for Category B2 — with no B2L system rating (the sub-module is examined only within the full B2 paper)**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 11 Glossary

| Term | Meaning |
|---|---|
| Central maintenance computer (CMC) | The computer gathering, correlating and presenting the BITE fault messages of the aircraft's systems. |
| BITE | Built-in test equipment: a system's self-test functions — power-up, continuous and initiated. |
| Fault correlation | The CMC's linking of related fault messages into a root-cause story rather than a list of symptoms. |
| Maintenance access terminal | The interface (control/display unit or laptop port) through which the mechanic interrogates the maintenance system. |
| Fault history | The stored record of fault messages by flight leg, retained after the faults themselves have cleared. |
| Loadable software part | A software item controlled by part number and configuration, installed in an LRU like a physical part. |
| Data loader | The equipment (portable or built-in) transferring software parts and databases into the aircraft's computers. |
| AIRAC cycle | The 28-day regulated cycle on which navigation data and databases are updated. |
| Software configuration | The recorded set of software part numbers installed in an aircraft, part of its configuration state. |
| Checksum verification | The mathematical check confirming a loaded software part arrived complete and uncorrupted. |
| Electronic library system | The on-board system storing and serving the aircraft's documentation to crew and maintenance. |
| Revision state | The currency status of a document or database load against the controlling revision list. |
| Flight-deck printer | The printer producing operational and maintenance reports (ACARS, CMC, load data) on the flight deck. |
| Document control | The operator's system ensuring only current revisions of documentation are in use. |
| Maintenance documentation (on board) | The manuals and lists carried in the electronic library for line use. |
| Structure monitoring | The use of sensors and usage recording to monitor structural condition and life consumption. |
| Structural health monitoring (SHM) | Sensor systems watching known structural hot spots for crack initiation and growth. |
| Usage monitoring | The recording of the loads, cycles and environment an individual airframe actually experiences. |
| Damage tolerance monitoring | The Appendix I term for structure monitoring in the on-board maintenance context. |
| Hot spot (structural) | A location of high stress concentration selected for inspection or sensor monitoring. |
