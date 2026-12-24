# EASA One · Module 13 — Module 15: 13.14 Hydraulic Power (ATA 29)

*Sub-module 13.14 covers hydraulic power at the avionics interface: layout at Level 1, and system operation in two parts at Level 3 — because the B2 certifies the indication, warning, control and monitoring of the hydraulic systems whose muscle moves the flight controls of 13.7 and the gear of 13.16.*

---

## Lesson 15.1 — System Layout: Fluids, Reservoirs and Accumulators (Level 1)

The map first. A transport aircraft runs **multiple independent hydraulic systems** (named by colour or number — green/yellow/blue in one famous family) so that no single failure disarms the aircraft: each system has its reservoir, its pumps, its users, and its own indication. The **fluids** are characters in the story: mineral fluids (flammable, gentle), and the **phosphate-ester** synthetics (fire-resistant, aggressive — to seals, paint and skin) that modern systems standardise on, each with its own seals, handling rules and absolute prohibition on mixing. **Reservoirs** are pressurised (bleed air or hydraulic pressure) to feed the pumps positively, with quantity indication that is temperature-compensated in the reading.

**Accumulators** — gas-charged (nitrogen precharge against a piston or bladder) — store the system's energy for peaks, brake applications and emergency uses, and smooth its pulses; their precharge is a measured maintenance quantity (checked with the hydraulic side empty, by the gas gauge), because an accumulator with lost precharge is a bottle of fluid pretending to be a spring. Filtration guards everything: pressure, return and case-drain filters with bypass and clogging indication, because hydraulic dirt is actuator death at 3,000 psi.

**On the ramp:** hydraulic fluid identity is not negotiable: the wrong fluid in a phosphate-ester system eats the seals from inside, and the failure arrives weeks later wearing another system's name.

**Key terms:** *Phosphate-ester fluid* — The fire-resistant synthetic hydraulic fluid standard in modern transport systems, requiring compatible seals and handling. *Accumulator* — A gas-charged vessel storing hydraulic energy, smoothing pressure and supplying peak/emergency demand. *Precharge* — The nitrogen pressure in an accumulator's gas side, checked with the hydraulic side depressurised. *Reservoir pressurisation* — The pressure applied to a hydraulic reservoir to ensure positive pump feed at altitude. *Filter clogging indicator* — The device signalling a filter approaching bypass (differential pressure), a scheduled maintenance item.

---

## Lesson 15.2 — System Operation (1): Pressure Generation, Regulation and Distribution (Level 3)

Pressure is generated in layers. **Engine-driven pumps** (variable-displacement, holding system pressure — classically 3,000 psi, 5,000 on newer types — by destroking as demand falls) are the primary source; **electric motor-driven pumps** back them, serve the ground and answer in-flight failures; **air-driven** and **hand** pumps fill the corners. **Pressure regulation** is the pump's own compensator plus the relief valves that guard the plumbing, and **power distribution** is the priority logic: priority valves that starve the heavy secondary users to keep the flight controls fed when pressure is short, and the isolation valves that let a leaking branch be cut off from its system.

The B2's Level 3 is the control and indication of all this: pump control switches and their auto logic, pressure and quantity **indication and warning systems** (transducers, low-pressure switches, the ECAM/EICAS hydraulic pages with their synoptic truth), reservoir low-quantity and overheat warnings (a hot hydraulic bay is a fire story, 13.12), and the **interface with other systems** — hydraulics arming gear, brakes, steering, thrust reversers and flight controls, each with its own demand on the pressure budget. A system whose pressure sags under combined demand is telling a story about a pump, a leak or a priority valve — and the synoptic page is where the story is read.

**On the ramp:** hydraulic pressure that falls when two services run together is a budget overdrawn: pump delivery, internal leakage or a priority valve spending pressure the flight controls were promised.

**Key terms:** *Variable-displacement pump* — A pump holding system pressure by varying its output (destroking) with demand. *Priority valve* — A valve that cuts off secondary users to preserve pressure for primary services when supply is short. *Power transfer unit (PTU)* — A device transferring power between hydraulic systems by motor/pump coupling without transferring fluid. *Hydraulic indication system* — The transducers, switches and displays reporting pressure, quantity and temperature of each system. *Reservoir low-quantity warning* — The warning of falling hydraulic quantity — the earliest signature of a leak.

<img 

<img src="/figures/originals/pressure-created-fig5-43-easa-m13-15-2.jpg" alt="Pressure created in a hydraulic system" width="720" loading="lazy" decoding="async">

*Figure — Pressure created in a hydraulic system — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-43 (U.S. Government work, public domain).*


<img src="/figures/originals/variable-displacement-fig12-29-easa-m13-15-2.jpg" alt="Variable displacement pump" width="720" loading="lazy" decoding="async">

*Figure — Variable displacement pump — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-29 (U.S. Government work, public domain).*
src="/figures/originals/closed-center-fig12-4-easa-m13-15-2.jpg" alt="A basic closed-center hydraulic system with a variable displacement pump" width="720" loading="lazy" decoding="async">

*Figure — A basic closed-center hydraulic system with a variable displacement pump — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-4 (U.S. Government work, public domain).*


---

## Lesson 15.3 — System Operation (2): Emergency Generation and Hydraulic Maintenance (Level 3)

The second operation part covers failure and care. **Emergency pressure generation** layers the defences: the **power transfer unit** borrowing a healthy system's muscle without sharing its fluid, the **ram air turbine** driving its pump in the worst configuration (the RAT of 13.5 wearing its hydraulic hat), accumulators buying the seconds for gear and brakes, and the electric pumps answering automatically when an engine pump dies. The reconfiguration logic — which pump starts, which PTU runs, which users are isolated — is automatic and annunciated, and its testing is the B2's ground choreography of switches, synoptics and pressures.

**Maintenance of hydraulic systems** is the syllabus's closing honesty: fluid sampling and cleanliness (particle counts — hydraulic fluid is inspected like blood), the absolute segregation of fluids and their servicing rigs, depressurisation discipline before any line is opened (3,000 psi injects fluid through skin — the hydraulic injection injury is a surgical emergency), accumulator precharge checks, and the leak-chasing method that reads a quantity trend and a bay's wet map like a chart. The system forgives nothing and records everything in its quantities: the mechanic who trends them flies ahead of the failures.

**On the ramp:** treat every hydraulic line as loaded until you have proved it is not — gauge at zero, accumulator discharged, system depressurised by the manual's sequence. Pressure is patient; it can wait all night for your mistake.

**Key terms:** *Ram air turbine (hydraulic)* — The RAT-driven pump providing emergency hydraulic power after multiple failures. *Fluid sampling* — The periodic analysis of hydraulic fluid for contamination, particles and degradation. *Hydraulic injection injury* — The injury caused by high-pressure fluid penetrating skin — a surgical emergency. *Depressurisation* — The controlled removal of system and accumulator pressure before maintenance. *Internal leakage* — Leakage within a component (across seals) that wastes pump delivery without external fluid loss.

<img src="/figures/originals/ram-air-fig12-56-easa-m13-15-3.jpg" alt="Ram air turbine" width="720" loading="lazy" decoding="async">

*Figure — Ram air turbine — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-56 (U.S. Government work, public domain).*


---

## Lesson 15.4 — Hydraulic Indication, Warnings and Interfaces: The B2's Synoptic

A consolidation lesson, because the syllabus's 'indication and warning systems' and 'interface with other systems' are where this licence signs. Every hydraulic quantity the crew and the CMC know arrives through this licence's sensors: **pressure transducers** per system, **quantity transmitters** in the reservoirs (temperature-compensated), **temperature sensors** in the bays and reservoirs, low-pressure switches backing the transducers with discretes, and filter clogging switches reporting to maintenance. Their failure modes are indication failures — a transducer drifting makes a healthy system look sick and can trigger the automatic reconfigurations of the previous lesson on a lie.

The **interfaces** are the consumers' demands arriving as electrical signals: gear selection, brake metering, steering arming, spoiler and flight-control demands, thrust reverser interlocks — each a solenoid valve away from the pressure. Fault isolation in this world follows the synoptic: commanded against achieved, pressure against demand, quantity against time. The lesson closes the sub-module with its method: in hydraulics, the B2 maintains the nervous system of a muscle the B1 maintains — and the aircraft needs both signatures understanding each other's half.

**On the ramp:** when the synoptic and the bay disagree, believe the bay — then find why the nervous system lied. A sensor fault that triggers reconfiguration is a system fault twice over.

**Key terms:** *Pressure transducer* — The sensor converting hydraulic pressure into an electrical signal for indication and control. *Quantity transmitter* — The reservoir sensor reporting fluid quantity, compensated for temperature effects. *Synoptic page* — The system display diagram (ECAM/EICAS) showing live values and valve/pump states. *Solenoid valve* — An electrically commanded hydraulic valve, the interface between control logic and fluid power. *Commanded vs achieved* — The diagnostic comparison between a demanded state and the sensed actual state.

**Licence bridge:** Appendix I assigns **sub-module 13.14, Hydraulic power (ATA 29): (a) system layout at Level 1, (b) system operation (1) at Level 3, and (c) system operation (2) at Level 3 — for Category B2, and at the same levels in the B2L Airframe Systems rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Airframe Systems paper (sub-modules 13.11 to 13.19) is **52 questions in 65 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

<img src="/figures/originals/capacitance-tank-fig14-71-easa-m13-15-4.jpg" alt="A fuel tank transmitter for a capacitance-type fuel quantity indicating system" width="720" loading="lazy" decoding="async">

*Figure — A fuel tank transmitter for a capacitance-type fuel quantity indicating system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-71 (U.S. Government work, public domain).*

<img src="/figures/originals/solenoid-operated-fig14-45-easa-m13-15-4.jpg" alt="A solenoid-operated fuel valve uses the magnetic force developed by energized solenoids to open and close a poppet" width="720" loading="lazy" decoding="async">

*Figure — A solenoid-operated fuel valve uses the magnetic force developed by energized solenoids to open and close a poppet — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-45 (U.S. Government work, public domain).*

<img src="/figures/originals/pressure-created-fig5-43-easa-m13-15-4.jpg" alt="Pressure created in a hydraulic system" width="720" loading="lazy" decoding="async">

*Figure — Pressure created in a hydraulic system — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-43 (U.S. Government work, public domain).*


---

## Module 15 Glossary

| Term | Meaning |
|---|---|
| Phosphate-ester fluid | The fire-resistant synthetic hydraulic fluid standard in modern transport systems, requiring compatible seals and handling. |
| Accumulator | A gas-charged vessel storing hydraulic energy, smoothing pressure and supplying peak/emergency demand. |
| Precharge | The nitrogen pressure in an accumulator's gas side, checked with the hydraulic side depressurised. |
| Reservoir pressurisation | The pressure applied to a hydraulic reservoir to ensure positive pump feed at altitude. |
| Filter clogging indicator | The device signalling a filter approaching bypass (differential pressure), a scheduled maintenance item. |
| Variable-displacement pump | A pump holding system pressure by varying its output (destroking) with demand. |
| Priority valve | A valve that cuts off secondary users to preserve pressure for primary services when supply is short. |
| Power transfer unit (PTU) | A device transferring power between hydraulic systems by motor/pump coupling without transferring fluid. |
| Hydraulic indication system | The transducers, switches and displays reporting pressure, quantity and temperature of each system. |
| Reservoir low-quantity warning | The warning of falling hydraulic quantity — the earliest signature of a leak. |
| Ram air turbine (hydraulic) | The RAT-driven pump providing emergency hydraulic power after multiple failures. |
| Fluid sampling | The periodic analysis of hydraulic fluid for contamination, particles and degradation. |
| Hydraulic injection injury | The injury caused by high-pressure fluid penetrating skin — a surgical emergency. |
| Depressurisation | The controlled removal of system and accumulator pressure before maintenance. |
| Internal leakage | Leakage within a component (across seals) that wastes pump delivery without external fluid loss. |
| Pressure transducer | The sensor converting hydraulic pressure into an electrical signal for indication and control. |
| Quantity transmitter | The reservoir sensor reporting fluid quantity, compensated for temperature effects. |
| Synoptic page | The system display diagram (ECAM/EICAS) showing live values and valve/pump states. |
| Solenoid valve | An electrically commanded hydraulic valve, the interface between control logic and fluid power. |
| Commanded vs achieved | The diagnostic comparison between a demanded state and the sensed actual state. |
