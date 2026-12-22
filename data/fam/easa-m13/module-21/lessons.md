# EASA One · Module 13 — Module 21: 13.20 Integrated Modular Avionics (ATA 42)

*Sub-module 13.20 covers integrated modular avionics at Level 3: the architecture that replaced shelves of dedicated boxes with shared computing — common processing modules hosting many functions in partitioned software, joined by deterministic networks. It is a B2-only sub-module: no B2L rating carries it.*

---

## Lesson 21.1 — Overall System Description and Theory (a): From Federated Boxes to Shared Computing

The classical avionics of the earlier sub-modules are **federated**: one box per function, each with its own processor, power and cooling — a radio is a radio, an FMS is an FMS. **Integrated modular avionics** dissolves the boxes into resources: **common processing modules** in shared cabinets execute many functions' software at once, **common input/output** gathers the aircraft's signals, and a deterministic **network (AFDX — ARINC 664)** moves the data between them. The functions of 13.3, 13.4 and 13.10 — flight management, displays, maintenance, and dozens more, including the integrated functions the syllabus lists for the concept (bleed management, electrical load management, fuel management, circuit-breaker monitoring, BITE concentration) — become **applications** hosted on the platform.

The theory that makes sharing safe is **partitioning (ARINC 653)**: each application runs in its own protected space and time slice, so a fault in a cabin application cannot corrupt the flight controls' computation — the platform guarantees separation in memory, time and I/O, and **robustness** is certified at the platform level. Configuration becomes data: which applications, of what standard, run on which module is a **loadable configuration** (13.10's discipline at architecture scale), and redundancy is reconfiguration — a failed module's applications migrate or are lost by design, in the order the criticality analysis decreed.

**On the ramp:** in IMA, 'the box failed' is the wrong sentence. The questions are: which resource, which applications were hosted there, and where did they go — the platform's status pages answer all three.

**Key terms:** *Integrated modular avionics (IMA)* — The architecture hosting many avionics functions as software applications on shared computing and I/O resources. *Federated architecture* — The classical arrangement of one dedicated box per function. *Partitioning (ARINC 653)* — The protected separation of applications in space (memory) and time (scheduling) on a shared module. *AFDX (ARINC 664)* — The deterministic switched-Ethernet avionics network carrying data between IMA resources. *Common processing module* — A shared computing module hosting multiple partitioned applications.

---

## Lesson 21.2 — Typical System Layouts (b): Cabinets, Modules and Networks

The physical layout follows the theory. **Cabinets** (integrated modular avionics cabinets/racks) house the **line-replaceable modules** — processor modules, I/O modules, network switches, power supplies — cooled and powered as one installation, commonly duplicated left/right with the aircraft's systems split between them by criticality. **Remote data concentrators** gather the analogue and discrete signals of a neighbourhood (a gear bay, an engine pylon) and put them on the network, saving the wiring weight that IMA exists to save. The **network** is duplicated (A/B AFDX networks), its switches configured — not self-organising — with virtual links defining every data flow's path and bandwidth in loadable configuration data.

The layouts the syllabus asks are the types in service: the integrated platforms of the large Airbus and Boeing generations and their regional counterparts, each with its module types, its loading ports and its maintenance concept — modules are swapped as LRMs, applications and configurations are loaded per 13.10, and the platform's own BITE reports resource health to the CMC. The B2's hands-on truth: an IMA module is removed like any LRU, but its identity is completed by its **configuration** — the right module with the wrong load is the wrong part, again.

**On the ramp:** an IMA cabinet is a neighbourhood, not a box: before condemning a function, learn which module hosts it, which network feeds it, and which concentrator senses for it. The map is the manual's first chapter for a reason.

**Key terms:** *Line-replaceable module (LRM)* — A module of an IMA cabinet removable on the line (processor, I/O, switch, power). *Remote data concentrator* — A unit gathering local analogue/discrete signals onto the avionics network. *Virtual link* — A configured, bandwidth-guaranteed data path within the AFDX network definition. *IMA cabinet* — The rack installation housing the shared modules, power and cooling of the platform. *Network switch (AFDX)* — The configured switch forwarding frames on the deterministic avionics network.

---

## Lesson 21.3 — IMA Maintenance: Configuration, Health and the New Fault Isolation

Maintenance in the IMA world is the CMC's world grown up (13.10): the platform reports its resources — module health, temperatures, application states, network statistics — and fault isolation follows the resource chain: sensor → concentrator → network → host module → application → display. The characteristic faults are new in kind: a **configuration mismatch** (an application of the wrong standard refusing its host), a **network configuration** error silencing one virtual link while the hardware glows healthy, a module overheating in a cabinet whose cooling failed at the fan tray nobody suspected.

The discipline is configuration discipline at scale: the aircraft's **IMA configuration report** — every module, application and database with its part number — is a release document; loads are planned (which resource hosts what, in which order, with what functional test after); and the platform's redundancy is tested as designed, module by module, in the scheduled BITE. The lesson's closing rule: in IMA, never swap first. Read the platform's own account of itself — it knows its resources better than the defect report does.

**On the ramp:** the IMA status pages are the first hundred pages of the fault isolation manual, written live by the aircraft itself. Read them before a single module is disturbed.

**Key terms:** *IMA configuration report* — The platform's listing of installed modules, applications and data with their part numbers/standards. *Configuration mismatch* — The state where a load's standard is incompatible with its host or with the aircraft's configuration. *Resource health* — The platform's monitored state of its modules, networks and power/cooling resources. *Virtual link fault* — A data-flow failure caused by network configuration, with healthy hardware. *Platform BITE* — The IMA platform's self-monitoring of its own resources, reported to the CMC.

---

## Lesson 21.4 — IMA and the Integrated Functions: The Syllabus's List at Work

The final lesson walks the syllabus's own examples of functions that integration gathers, because they show IMA's reach beyond 'avionics': **bleed and air management** (13.18/13.11's controllers as applications), **electrical load management** (13.5's shedding computed centrally), **circuit-breaker monitoring** (the electronic breakers of 13.5 reporting their state), **fuel management** (13.13(e)'s balancing), **landing-gear and steering control** (13.16), **brake temperature and tyre pressure** indication — functions once scattered across dedicated controllers now hosted, monitored and data-loaded as one platform population.

The maintenance consequence is the module's thesis restated: the boundary between 'avionics' and 'systems' — the boundary this whole course has walked — dissolves in IMA, and the B2's competence becomes the platform competence: resources, networks, configurations, health. The sub-module that began with boxes ends with an operating system for the aircraft, and the licence that maintains it is this one.

**On the ramp:** when a bleed controller and a brake monitor share a computer, the old question 'is it avionics or systems?' has one answer left: it is a hosted function, and its resource chain is your fault-isolation map.

**Key terms:** *Electrical load management (IMA)* — The centralised computation of load shedding and power distribution logic as a hosted function. *Circuit-breaker monitoring* — The reporting of electronic circuit-breaker states by the electrical system/platform. *Hosted function* — An aircraft function implemented as an application on the IMA platform. *Air management system* — The integrated control of bleed, pressurisation and conditioning functions. *Platform competence* — The B2 skill set of IMA: resources, networks, configuration and health management.

**Licence bridge:** Appendix I assigns **sub-module 13.20, Integrated modular avionics (ATA 42) — (a) overall system description and theory and (b) typical system layouts, Level 3 for Category B2 — with no B2L system rating (the sub-module is examined only within the full B2 paper)**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 21 Glossary

| Term | Meaning |
|---|---|
| Integrated modular avionics (IMA) | The architecture hosting many avionics functions as software applications on shared computing and I/O resources. |
| Federated architecture | The classical arrangement of one dedicated box per function. |
| Partitioning (ARINC 653) | The protected separation of applications in space (memory) and time (scheduling) on a shared module. |
| AFDX (ARINC 664) | The deterministic switched-Ethernet avionics network carrying data between IMA resources. |
| Common processing module | A shared computing module hosting multiple partitioned applications. |
| Line-replaceable module (LRM) | A module of an IMA cabinet removable on the line (processor, I/O, switch, power). |
| Remote data concentrator | A unit gathering local analogue/discrete signals onto the avionics network. |
| Virtual link | A configured, bandwidth-guaranteed data path within the AFDX network definition. |
| IMA cabinet | The rack installation housing the shared modules, power and cooling of the platform. |
| Network switch (AFDX) | The configured switch forwarding frames on the deterministic avionics network. |
| IMA configuration report | The platform's listing of installed modules, applications and data with their part numbers/standards. |
| Configuration mismatch | The state where a load's standard is incompatible with its host or with the aircraft's configuration. |
| Resource health | The platform's monitored state of its modules, networks and power/cooling resources. |
| Virtual link fault | A data-flow failure caused by network configuration, with healthy hardware. |
| Platform BITE | The IMA platform's self-monitoring of its own resources, reported to the CMC. |
| Electrical load management (IMA) | The centralised computation of load shedding and power distribution logic as a hosted function. |
| Circuit-breaker monitoring | The reporting of electronic circuit-breaker states by the electrical system/platform. |
| Hosted function | An aircraft function implemented as an application on the IMA platform. |
| Air management system | The integrated control of bleed, pressurisation and conditioning functions. |
| Platform competence | The B2 skill set of IMA: resources, networks, configuration and health management. |
