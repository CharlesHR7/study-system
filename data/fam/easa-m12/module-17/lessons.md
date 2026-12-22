# EASA One · Module 12 — Module 17: 12.18 On-Board Maintenance Systems (ATA 45)

*Sub-module 12.18 (ATA 45) is the aircraft maintaining itself: the central maintenance computer that collects its faults, the data-loading system that gives it its software, and the electronic library that carries its books. It is examined at Level 1 for A3/A4 and Level 2 for B1.3/B1.4.*

---

## Lesson 17.1 — Central Maintenance Computers

Sub-module 12.18 names three elements, and the first is the **central maintenance computer** (CMC, and its system, the CMS): the on-board function that collects the fault reports of the aircraft's systems — the BITE results of Lessons 7.4 and 16.2 — correlates them, and presents the maintainer with a structured picture: current faults, fault history by flight leg, the affected LRU and its test provisions, and (on integrated types) guided troubleshooting that walks from the reported failure to the isolating test. The CMC is the aircraft keeping its own defect diary, in its own words, at the moment each defect occurred.

Its maintenance value is correlation: ten captions from one power transient are one event, and the CMC's time-stamped record shows it; an intermittent fault that never shows for the mechanic leaves its timestamps in the history. Its limit is equally important: the CMC reports what systems *believe* about themselves — a sensor lying to its own BITE produces a confident, wrong report — so the CMC opens the investigation; the approved troubleshooting data and the mechanic's tests close it.

**On the ramp:** read the CMC's history before you clear it, and record what you read. A cleared history is evidence destroyed — the next occurrence starts again from zero.

**Key terms:** *Central maintenance computer* — The on-board computer collecting and correlating system fault reports (BITE) for the maintainer. *Fault history* — The recorded, time-stamped log of faults by flight leg held by the maintenance system. *Correlation* — The linking of simultaneous fault reports to a common cause by the maintenance system. *Guided troubleshooting* — The CMC's structured fault-isolation guidance from reported failure to isolating test. *Current fault* — A fault reported as presently active by a system's BITE.

---

## Lesson 17.2 — The Data-Loading System

The second element is the **data-loading system**: the provisions by which software and data enter the aircraft — the portable or installed data loader, the media and network paths, and the loading of **software parts** (Lesson 16.2) into LRUs and IMA modules, navigation and terrain databases into their systems, and configuration data into the platform. Data loading is maintenance with a torque wrench made of procedure: the right part number and version for this aircraft and this unit, verified before and after loading, with the load's success proven by the system's own checks and the aircraft's configuration record updated.

Its failure modes are configuration failures: a load interrupted, a wrong-version database, a unit loaded with another variant's software — each capable of producing an aircraft that works and is wrong. Hence the discipline that loaded software is part of the aircraft's configuration exactly as a fitted part is: identified, recorded, and verified by part number on the aircraft, not by the loader's intention.

**On the ramp:** verify the loaded part number on the aircraft's own indication after every load. The loader's screen shows what it sent; the aircraft shows what it is — and only the second is configuration.

**Key terms:** *Data loader* — The equipment (portable or installed) transferring software and data into the aircraft's systems. *Software part number* — The controlled identification of a software item and version, part of the aircraft's configuration. *Navigation database* — The periodically updated data (airways, procedures, terrain by system) loaded into navigation systems. *Load verification* — The post-load proof, on the aircraft's indications, that the correct software/data is installed and accepted. *Configuration record* — The aircraft's record of its hardware and software configuration.

---

## Lesson 17.3 — The Electronic Library System

The third element is the **electronic library system**: the on-board storage and presentation of the aircraft's technical and operational information — the digital manuals, checklists and documentation carried in the aircraft's own systems (and the provisions by which they are updated). Its maintenance interest is currency and integrity: a library is only as good as its revision state, and the system that presents the flight manual, the MEL extracts or the checklists must present the *current* ones — revision control applied to information with the same seriousness as to parts.

Together, the three elements of 12.18 describe the aircraft as its own maintenance station: it diagnoses itself (CMC), it receives its software (data loading), and it carries its books (electronic library). The B1 at Level 2 works all three as line tasks — reading, loading, verifying currency — and the sub-module's brevity in the syllabus is deceptive: these are the systems through which all the others are increasingly maintained.

**On the ramp:** check the library's revision state like a part number. An out-of-date manual presented beautifully is still an out-of-date manual — and it will be believed.

**Key terms:** *Electronic library* — The on-board system storing and presenting the aircraft's technical and operational documentation. *Revision state* — The currency status of a document or library against its latest approved revision. *On-board maintenance system* — The collective ATA 45 functions: central maintenance, data loading and electronic library. *Documentation integrity* — The assurance that presented information is complete, current and uncorrupted. *Update cycle* — The periodic process by which library and database contents are refreshed to current revisions.

---

## Lesson 17.4 — Working With the On-Board Maintenance System

The sub-module closes with method. A maintenance-system session is run like a test flight on the ground: establish the aircraft's state (power, configuration), interrogate the CMC before touching anything (current faults, history, the leg structure of the reports), distinguish the *root* report from its *consequences* (correlation read with judgement — a failed power supply fathers a dozen innocent faults), and plan the troubleshooting from the approved fault-isolation data, using the CMC's guided path where it matches the book. BITE runs are made in the conditions the book specifies — some tests need systems powered, exercised or at temperature, and a test run cold proves a cold system only.

Closure is the discipline's other half: rectify, re-test through the CMC and the functional checks, clear faults only after recording them, and leave the history honest for the next reader — including the faults you could not reproduce, recorded as such. An intermittent honestly logged is a diagnosis in progress; an intermittent silently cleared is a surprise being prepared. With that, the maintenance systems module is complete — the aircraft has been given its say, and the mechanic has answered in kind.

**On the ramp:** never clear a fault you have not recorded, and never record 'no fault found' without the conditions you tested in. The next maintainer inherits your honesty or your silence.

**Key terms:** *Root fault* — The originating failure from which correlated consequential reports descend. *Consequential fault* — A fault report caused by another failure (e.g., loss of supply) rather than by the reporting unit itself. *No fault found (NFF)* — The recorded outcome when a reported fault cannot be reproduced under the tested conditions. *Fault isolation* — The structured process, per approved data, of identifying the failed element from the reported symptoms. *Intermittent fault* — A fault occurring irregularly, typically evidenced by history rather than by present testing.

**Licence bridge:** Appendix I assigns **sub-module 12.18, On-board maintenance systems (ATA 45), Level 1 for A3/A4 and Level 2 for B1.3/B1.4**. The Module 12 examination, under Appendix II to Part-66, is: **A3 and A4 — 100 multiple-choice questions in 125 minutes; B1.3 and B1.4 — 128 in 160 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 12 does not exist in the Category B2 or B3 tracks.

---

## Module 17 Glossary

| Term | Meaning |
|---|---|
| Central maintenance computer | The on-board computer collecting and correlating system fault reports (BITE) for the maintainer. |
| Fault history | The recorded, time-stamped log of faults by flight leg held by the maintenance system. |
| Correlation | The linking of simultaneous fault reports to a common cause by the maintenance system. |
| Guided troubleshooting | The CMC's structured fault-isolation guidance from reported failure to isolating test. |
| Current fault | A fault reported as presently active by a system's BITE. |
| Data loader | The equipment (portable or installed) transferring software and data into the aircraft's systems. |
| Software part number | The controlled identification of a software item and version, part of the aircraft's configuration. |
| Navigation database | The periodically updated data (airways, procedures, terrain by system) loaded into navigation systems. |
| Load verification | The post-load proof, on the aircraft's indications, that the correct software/data is installed and accepted. |
| Configuration record | The aircraft's record of its hardware and software configuration. |
| Electronic library | The on-board system storing and presenting the aircraft's technical and operational documentation. |
| Revision state | The currency status of a document or library against its latest approved revision. |
| On-board maintenance system | The collective ATA 45 functions: central maintenance, data loading and electronic library. |
| Documentation integrity | The assurance that presented information is complete, current and uncorrupted. |
| Update cycle | The periodic process by which library and database contents are refreshed to current revisions. |
| Root fault | The originating failure from which correlated consequential reports descend. |
| Consequential fault | A fault report caused by another failure (e.g., loss of supply) rather than by the reporting unit itself. |
| No fault found (NFF) | The recorded outcome when a reported fault cannot be reproduced under the tested conditions. |
| Fault isolation | The structured process, per approved data, of identifying the failed element from the reported symptoms. |
| Intermittent fault | A fault occurring irregularly, typically evidenced by history rather than by present testing. |
