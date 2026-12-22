# EASA One · Module 11 — Module 20: 11.19 Integrated Modular Avionics (ATA 42)

*Sub-module 11.19 explains the architecture that replaced the federated avionics bay: integrated modular avionics, in which many systems' functions share common computing modules. Its two parts give the theory — shared resources, partitioning — and the typical layouts: the core system and its network.*

---

## Lesson 20.1 — Overall System Description and Theory

Traditional (federated) avionics gave every function its own box: one computer per system, each with its own processor, power supply and cooling. **Integrated modular avionics (IMA)** — 11.19(a) — replaces the crowd with a cabinet of **common processing modules**: standardised line-replaceable modules, any of which can host any hosted function, running several systems' applications at once on shared computing, memory and power resources. The weight, volume and spares savings are the visible gains; the certification problem they create is the theory's core: how can functions of different criticality share a processor without being able to harm each other?

The answer is **partitioning**: the platform guarantees each application its own protected share of processing time and memory (the ARINC 653 model), so that a failing application can neither starve nor corrupt its neighbours, and a function can be certified at its own level on a shared machine. Around the partitions sit the platform's services — health monitoring, configuration tables that define which applications run where, and the data network that connects the cabinet to the aircraft's sensors, displays and actuators.

For the technician, the theory's consequence is concrete: the 'box' for a system may now be a software application on a module shared with five other systems; the fault that once condemned one computer may now be isolated to a partition, a module, or the cabinet's common resources — and the maintenance system's messages (Module 11.18) speak exactly that language.

**On the ramp:** in an IMA cabinet, think in functions, not boxes. The question is never 'which computer failed?' but 'which application, on which module, in which partition?' — the CMC's message will tell you, in that grammar.

**Key terms:** *Integrated modular avionics* — An architecture in which many avionics functions share common standardised computing modules. *Partitioning* — The guaranteed separation of applications in time and memory on a shared platform (ARINC 653 model). *Hosted function* — An avionics application running on a shared IMA module. *Line-replaceable module* — A standardised module within an IMA cabinet, replaceable on the line. *Platform health monitoring* — The IMA function watching the common resources and reporting their faults.

---

## Lesson 20.2 — Typical System Layouts: The Core System

Sub-module 11.19(b) names the layout's two halves, of which the **core system** is the first: the cabinet (or cabinets) of processing and input/output modules, their power supplies and the backplane that joins them, usually duplicated and installed in the avionics bay with the cooling and shock-mounting the federated boxes once had individually. Around the core sit the **remote data concentrators** — the system's hands — gathering the aircraft's analogue and discrete signals near their sources and digitising them for the network, so that the long wire runs of the federated age become short stubs to a concentrator and a data bus beyond.

The core's servicing shape follows from its sharing: modules are line-replaceable and largely interchangeable, configuration is loaded and verified by the data loading of Module 11.18 (a module is only itself once its configuration tables say so), and cooling is a common resource whose failure is a cabinet-level event. The technician's checks are the platform's: module seating and locking, cooling airflow, configuration identification, and the health monitoring's own report.

A core system concentrates capability and consequence together — which is why it is duplicated, monitored and partitioned with the care the theory lesson described.

**On the ramp:** a replacement IMA module is a blank until it is configured. Seating it is half the job; loading and verifying its configuration is the other half — the half that makes it the right module.

**Key terms:** *Core system* — The IMA cabinets of processing and I/O modules with their power and backplane. *Remote data concentrator* — A unit digitising signals near their source for transmission over the avionics network. *Backplane* — The cabinet structure carrying power and data between its modules. *Configuration table* — The loaded data defining which applications run on which IMA resources. *Avionics bay* — The compartment housing the avionics cabinets, with cooling and shock mounting.

---

## Lesson 20.3 — Typical System Layouts: Network Components

The second half of 11.19(b) is the **network components**: the data highways joining core, concentrators, displays and systems. The modern standard is the avionics full-duplex switched Ethernet network (AFDX, ARINC 664) — switches and end systems carrying many virtual links over shared physical cabling, each virtual link guaranteed its bandwidth and latency by design, so that the network, like the processor, can be shared without its users being able to disturb each other. Older buses (ARINC 429's one-way point-to-point links) persist at the network's edges, gateways translating between the ages.

The network is maintained as a system: switches are line-replaceable units with their own health reporting, cabling and connectors are inspected like any data highway (a chafed Ethernet run is a multi-system fault in waiting), and configuration — which virtual links exist, with what priorities — is again loaded data under configuration control. The fault-finding grammar changes accordingly: a function lost to a network fault may have healthy sensors, healthy computing and a broken road between them, and the CMC's messages distinguish the three.

Close the module with the architecture in one view: sensors and concentrators at the edges, a deterministic network as the roads, partitioned computing at the core — the aeroplane's nervous system rebuilt as a computer network, maintained with a network's disciplines.

**On the ramp:** treat network cabling like flight control runs: routed, clamped, chafe-checked. A data highway crushed by a cargo loader takes more systems with it than any single box ever carried.

**Key terms:** *AFDX (ARINC 664)* — The deterministic switched Ethernet network standard of modern avionics. *Virtual link* — A guaranteed-bandwidth logical connection over the shared avionics network. *End system* — The network interface through which a unit or module joins the avionics network. *Gateway* — A unit translating data between different bus or network standards. *Deterministic network* — A network whose timing and bandwidth for each link are guaranteed by design.

---

## Lesson 20.4 — IMA in Maintenance Practice

The IMA module closes on the line. The practical differences from the federated bay: **fewer, commoner spares** (one module type serving many functions), **configuration as the identity** of every replacement, **fault isolation by message** to application, module or network element, and **cooling and power as shared resources** whose state is checked before any hosted function is condemned. The older skills persist underneath: connectors, bonding, rack condition, airflow — the cabinet is still hardware in a bay, however virtual its contents.

The examination's expectation for B1.1 at Level 2 is exactly this working picture: describe the architecture, name its parts, and reason about its failures in its own terms. The technician who can say 'the function is healthy, its partition is healthy, the network path is the suspect' has learned 11.19 the way the syllabus intends.

And the forward look belongs here too: IMA is the platform on which the cabin and information systems of the next two modules increasingly ride — the aeroplane's computing is one story from the flight controls to the entertainment.

**On the ramp:** before condemning a hosted function, check the commons: power, cooling, network, configuration. Shared platforms fail shared first.

**Key terms:** *Hosted application fault* — A fault isolated to one software function on a shared module. *Common resource* — A shared platform service — power, cooling, network — whose failure affects many functions. *Module interchangeability* — The property that a standard module can replace another of its type once configured. *Rack (cabinet) condition* — The physical state of the avionics cabinet: seating, locking, cooling and bonding. *Fault isolation (IMA)* — The identification of a fault to application, module, network element or common resource.

**Licence bridge:** — **Sub-module 11.19, Integrated modular avionics (ATA 42)** — (a) Overall system description and theory and (b) Typical system layouts are each examined at **Level 1 for A1 and Level 2 for B1.1 only** — not required for A2, B1.2, B1.E or B3. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.

---

## Module 20 Glossary

| Term | Meaning |
|---|---|
| Integrated modular avionics | An architecture in which many avionics functions share common standardised computing modules |
| Partitioning | The guaranteed separation of applications in time and memory on a shared platform (ARINC 653 model) |
| Hosted function | An avionics application running on a shared IMA module |
| Line-replaceable module | A standardised module within an IMA cabinet, replaceable on the line |
| Platform health monitoring | The IMA function watching the common resources and reporting their faults |
| Core system | The IMA cabinets of processing and I/O modules with their power and backplane |
| Remote data concentrator | A unit digitising signals near their source for transmission over the avionics network |
| Backplane | The cabinet structure carrying power and data between its modules |
| Configuration table | The loaded data defining which applications run on which IMA resources |
| Avionics bay | The compartment housing the avionics cabinets, with cooling and shock mounting |
| AFDX (ARINC 664) | The deterministic switched Ethernet network standard of modern avionics |
| Virtual link | A guaranteed-bandwidth logical connection over the shared avionics network |
| End system | The network interface through which a unit or module joins the avionics network |
| Gateway | A unit translating data between different bus or network standards |
| Deterministic network | A network whose timing and bandwidth for each link are guaranteed by design |
| Hosted application fault | A fault isolated to one software function on a shared module |
| Common resource | A shared platform service — power, cooling, network — whose failure affects many functions |
| Module interchangeability | The property that a standard module can replace another of its type once configured |
| Rack (cabinet) condition | The physical state of the avionics cabinet: seating, locking, cooling and bonding |
| Fault isolation (IMA) | The identification of a fault to application, module, network element or common resource |
