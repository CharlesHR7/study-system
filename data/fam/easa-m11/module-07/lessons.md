# EASA One · Module 11 — Module 07: 11.6 Electrical Power (ATA 24)

*Sub-module 11.6 is the electrical system at Level 3 for every B1 and B3 candidate: where the aircraft's power comes from — batteries, DC and AC generation, emergency generation — how it is regulated, distributed and protected, and how ground power joins the system. It is Module 3's fundamentals grown into the aeroplane.*

---

## Lesson 7.1 — Batteries: Installation and Operation; DC Generation

The **battery** is the aircraft's last and first source: it starts the APU or the first engine, and it is the source that remains when every generator has failed. Sub-module 11.6 opens with **batteries — installation and operation**: the chemistries in service (lead-acid, nickel-cadmium, and increasingly lithium-ion with its protective electronics), their installation in vented, drained and temperature-monitored compartments, and their operation — capacity rated in ampere-hours, state of charge judged by voltage under load and by specific gravity where the chemistry allows, and the NiCd's characteristic hazard of **thermal runaway**, in which a failing cell heats, takes more charge, and heats further until the battery destroys itself; battery temperature monitoring and charge control exist precisely to break that loop.

<img src="/figures/originals/thermal-runaway-fig9-35-easa-m11-7-1.jpg" alt="Thermal runaway damage" width="720" loading="lazy" decoding="async">

*Figure — Thermal runaway damage — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-35 (U.S. Government work, public domain).*


**DC power generation** follows: the **generator** and its descendant the **starter-generator** (one machine that cranks the engine, then generates) on turbine aircraft, and the engine-driven **alternator with rectifier** on piston aircraft. DC generation is regulated to about 28 volts, paralleled or split between buses by design, and protected against the machine's failure modes — overvoltage, reverse current, and the feeder faults that the protection lesson will meet. On the piston aeroplane the DC system is usually the whole electrical system, which is why B1.2 and B3 candidates meet this lesson at Level 3.

<img src="/figures/originals/reverse-current-fig9-62-easa-m11-7-1.jpg" alt="Reverse-current relay" width="720" loading="lazy" decoding="async">

*Figure — Reverse-current relay — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-62 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig5-18-easa-m11-7-1.jpg" alt="Starter generator circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-18 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig5-17-easa-m11-7-1.jpg" alt="Starter generator internal circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator internal circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-17 (U.S. Government work, public domain).*


<img src="/figures/originals/typical-starter-fig5-16-easa-m11-7-1.jpg" alt="Typical starter generator" width="720" loading="lazy" decoding="async">

*Figure — Typical starter generator — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-16 (U.S. Government work, public domain).*


Battery servicing is its own craft: capacity checks that prove the battery can do its emergency job for its rated time, cell balancing and deep-cycle procedures for NiCd, electrolyte and torque discipline, and the rule that a battery is an emergency store whose condition is a dispatch item, not a convenience.

**On the ramp:** a battery that starts the APU on a warm morning has not proved it can carry the emergency bus for its rated minutes on a cold night. The capacity check is the proof — do it by the book.

**Key terms:** *Thermal runaway* — The self-accelerating heating of a failing NiCd cell that can destroy the battery if charging continues. *Starter-generator* — A DC machine that operates as a starter motor for starting and as a generator once the engine runs. *Capacity (battery)* — The battery's stored energy, rated in ampere-hours, proven by a timed capacity check. *Reverse current* — Current flowing backwards into a failed generator, prevented by a reverse-current cut-out or relay. *Ampere-hour* — The unit of battery capacity: the charge delivered by one ampere for one hour.


---

## Lesson 7.2 — AC Generation and Emergency Power Generation

Large aeroplanes run on AC, because AC machines are lighter for the power delivered and AC can be transformed to any voltage the aircraft needs. **AC power generation** on a turbine aeroplane is the story of holding frequency constant while the engine speed varies: the **integrated drive generator (IDG)** combines a constant-speed drive with the generator in one oil-cooled unit, delivering (classically) 115 V, 400 Hz three-phase power; its oil system, disconnect mechanism and temperature and pressure warnings are the servicing points. Smaller aircraft may use a **frequency-wild alternator** whose output is converted electronically, and the newest types generate variable-frequency power and convert it where needed — the syllabus's 'AC generation' covers the family, and the examination tests the principle that frequency control is the problem the drive exists to solve.

<img src="/figures/originals/constant-speed-fig9-78-easa-m11-7-2.jpg" alt="Constant-speed drive (top) and integrated drive generator (bottom)" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed drive (top) and integrated drive generator (bottom) — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-78 (U.S. Government work, public domain).*


**Emergency power generation** answers the question of what remains when the main generation is lost: the **ram air turbine (RAT)**, a small windmill that deploys into the airflow and drives a generator (and on some types a hydraulic pump), the APU generator brought online, and finally the battery feeding the essential buses through an inverter for the standby instruments. The emergency hierarchy is automatic and rehearsed: each layer is smaller than the last, loads are shed to match, and the aircraft that lands on RAT and battery power lands with its flight controls, essential instruments and one radio alive — by design, not by luck.

<img src="/figures/originals/ram-air-fig12-56-easa-m11-7-2.jpg" alt="Ram air turbine" width="720" loading="lazy" decoding="async">

*Figure — Ram air turbine — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 12-56 (U.S. Government work, public domain).*


<img src="/figures/originals/ac-power-fig12-205-easa-m11-7-2.jpg" alt="A typical aircraft AC power distribution system using main and standby rotary inverters" width="720" loading="lazy" decoding="async">

*Figure — A typical aircraft AC power distribution system using main and standby rotary inverters — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-205 (U.S. Government work, public domain).*


Servicing themes: IDG oil level and chip/pressure indications, RAT deployment tests on jacks or by the manual's method, and the load-shedding logic that decides which buses die in which order — a logic the technician meets as 'why has this bus no power?' on every electrical fault hunt.

**On the ramp:** when a bus is dead, ask the load-shedding logic before you blame a wire. The system may have killed that bus on purpose to save the ones that matter.

**Key terms:** *Integrated drive generator (IDG)* — A combined constant-speed drive and AC generator in one unit, delivering constant-frequency power from a variable-speed engine. *Ram air turbine (RAT)* — An emergency windmill generator deployed into the airflow when main generation is lost. *Load shedding* — The automatic removal of electrical loads, in a planned order, to match a reduced generation capacity. *Constant-speed drive* — The hydromechanical drive that holds a generator at constant speed as engine speed varies. *Essential bus* — A busbar supplied under all normal and emergency configurations, feeding essential services.


---

## Lesson 7.3 — Voltage Regulation, Inverters, Transformers and Rectifiers

Generation is only half of supply; the other half is conditioning. **Voltage regulation** holds each generator's output at its set value as load and speed change: in a DC machine by controlling the field current, in an AC machine by the generator control unit sensing output and trimming excitation, with protection built into the same unit — overvoltage and undervoltage, overcurrent, differential current between phases, and excitation removal when the machine itself is the fault. The regulator is where most 'generator faults' actually live, and its line-replaceable nature is deliberate.

Between the AC and DC worlds stand the converters. An **inverter** makes AC from DC — the standby inverter that keeps an AC instrument bus alive from the battery is its classic role. A **transformer** changes AC voltage levels, and a **transformer-rectifier unit (TRU)** does both jobs to make the aircraft's 28 V DC from its AC generation — the main DC source on most turbine types, with the battery as backup. **Rectifiers** alone appear wherever a diode bridge is the simplest answer. The syllabus groups these four because the technician diagnoses by conversion: no DC on a turbine aircraft is a TRU or its AC input until proved otherwise; no standby AC is the inverter or its DC input.

Each converter has its servicing signature: TRU cooling fans whose failure overheats the unit silently, inverter frequency and voltage checks, transformer insulation and mounting — and the bonding of every case, because a converter's case is part of the aircraft's lightning and interference design.

**On the ramp:** diagnose power by following the conversions: AC generated, transformed, rectified to DC; DC inverted back to AC for standby. The fault is always at a boundary — find which boundary has input but no output.

**Key terms:** *Voltage regulation* — The control of a generator's field or excitation to hold its output voltage constant under changing load. *Inverter* — A device converting DC to AC, classically supplying standby AC from the battery. *Transformer-rectifier unit (TRU)* — A unit that transforms AC voltage and rectifies it to supply the aircraft's DC system. *Generator control unit* — The unit that regulates a generator and protects it against overvoltage, overcurrent and other faults. *Excitation* — The field current supplied to a generator to create its magnetic field.

---

## Lesson 7.4 — Power Distribution, Circuit Protection and External/Ground Power

Power is distributed through **busbars** — the hierarchy of buses that decides who eats when generation shrinks. The architecture is a tree: generator buses feed the main buses, which feed essential and non-essential branches, with **bus tie contactors** that reconfigure the tree when a source fails and interlocks that prevent paralleling sources that must never meet. **Power distribution** in the syllabus includes the switching logic — much of it now solid-state in power controllers — and the indications by which the crew and the technician can see the tree's state. The design principle to hold is segregation: no single failure, fire or chafing wire should be able to take both sides of a duplicated system, which is why left and right services are routed and fed apart.

<img src="/figures/originals/ac-power-fig12-205-easa-m11-7-4.jpg" alt="A typical aircraft AC power distribution system using main and standby rotary inverters" width="720" loading="lazy" decoding="async">

*Figure — A typical aircraft AC power distribution system using main and standby rotary inverters — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-205 (U.S. Government work, public domain).*


<img src="/figures/originals/power-distribution-fig9-101-easa-m11-7-4.jpg" alt="Diagram of the power distribution system for a twin-engine turboprop aircraft" width="720" loading="lazy" decoding="async">

*Figure — Diagram of the power distribution system for a twin-engine turboprop aircraft — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-101 (U.S. Government work, public domain).*


<img src="/figures/originals/parallel-power-fig9-105-easa-m11-7-4.jpg" alt="Parallel power distribution system" width="720" loading="lazy" decoding="async">

*Figure — Parallel power distribution system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-105 (U.S. Government work, public domain).*


<img src="/figures/originals/split-bus-fig9-104-easa-m11-7-4.jpg" alt="Schematic of split-bus power distribution system" width="720" loading="lazy" decoding="async">

*Figure — Schematic of split-bus power distribution system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-104 (U.S. Government work, public domain).*


**Circuit protection** is the distribution system's immune response: **circuit breakers** that can be reset (once, after thought, and never held in), **fuses** and current limiters that sacrifice themselves, and the coordination that ensures the protective device nearest the fault opens first. A tripped breaker is a message — the circuit drew too much — and the discipline of the reset is part of airworthiness: reset once if the manual permits; if it trips again, the fault is real and the breaker has done its second job of telling you so.

<img src="/figures/originals/wired-and-fig9-171-easa-m11-7-4.jpg" alt="Wired and circuit protection chart" width="720" loading="lazy" decoding="async">

*Figure — Wired and circuit protection chart — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-171 (U.S. Government work, public domain).*


**External/ground power** closes the module: the ground power unit connects at the external power receptacle, is monitored for voltage and frequency quality before the aircraft will accept it (the ground power control unit refuses bad power), and is interlocked with the generator system so that ground and airborne sources hand over without paralleling or dropping the buses. The servicing points are human ones: correct connection sequence, cable condition, and the discipline of the 'power on the aircraft' state during maintenance — an aircraft alive with ground power has fans, pumps and actuators that can start without an engine turning.

**On the ramp:** treat a powered aircraft like a running one. Ground power turns panels into live systems: pumps can start, fans spin, actuators move. Announce power changes to everyone on the aircraft — every time.

**Key terms:** *Busbar* — A conductor distributing electrical power to a group of circuits; buses are arranged in a hierarchy for load management. *Bus tie contactor* — A contactor connecting busbars to reconfigure distribution when a source fails. *Circuit breaker* — A resettable protective device that opens a circuit on overcurrent. *Current limiter* — A sacrificial protective device that melts to protect a high-capacity feeder. *Ground power unit* — The external source supplying aircraft power on the ground, monitored for quality before acceptance.

**Licence bridge:** — **Sub-module 11.6, Electrical power (ATA 24)** is examined at **Level 1 for A1 and A2, and Level 3 for B1.1, B1.2, B1.E and B3**. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.


---

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Thermal runaway | The self-accelerating heating of a failing NiCd cell that can destroy the battery if charging continues |
| Starter-generator | A DC machine that operates as a starter motor for starting and as a generator once the engine runs |
| Capacity (battery) | The battery's stored energy, rated in ampere-hours, proven by a timed capacity check |
| Reverse current | Current flowing backwards into a failed generator, prevented by a reverse-current cut-out or relay |
| Ampere-hour | The unit of battery capacity: the charge delivered by one ampere for one hour |
| Integrated drive generator (IDG) | A combined constant-speed drive and AC generator in one unit, delivering constant-frequency power from a variable-speed engine |
| Ram air turbine (RAT) | An emergency windmill generator deployed into the airflow when main generation is lost |
| Load shedding | The automatic removal of electrical loads, in a planned order, to match a reduced generation capacity |
| Constant-speed drive | The hydromechanical drive that holds a generator at constant speed as engine speed varies |
| Essential bus | A busbar supplied under all normal and emergency configurations, feeding essential services |
| Voltage regulation | The control of a generator's field or excitation to hold its output voltage constant under changing load |
| Inverter | A device converting DC to AC, classically supplying standby AC from the battery |
| Transformer-rectifier unit (TRU) | A unit that transforms AC voltage and rectifies it to supply the aircraft's DC system |
| Generator control unit | The unit that regulates a generator and protects it against overvoltage, overcurrent and other faults |
| Excitation | The field current supplied to a generator to create its magnetic field |
| Busbar | A conductor distributing electrical power to a group of circuits; buses are arranged in a hierarchy for load management |
| Bus tie contactor | A contactor connecting busbars to reconfigure distribution when a source fails |
| Circuit breaker | A resettable protective device that opens a circuit on overcurrent |
| Current limiter | A sacrificial protective device that melts to protect a high-capacity feeder |
| Ground power unit | The external source supplying aircraft power on the ground, monitored for quality before acceptance |
