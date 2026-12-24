# EASA One · Module 12 — Module 8: 12.8 Electrical Power (ATA 24)

*Sub-module 12.8 (ATA 24) is the helicopter's electrical power: batteries and generation, emergency power, regulation and protection, distribution and conversion, and the ground power that lets the system live on the line. It is examined at Level 1 for A3/A4 and Level 3 for B1.3/B1.4.*

---

## Lesson 8.1 — Batteries, DC and AC Generation

Sub-module 12.8 follows the classic ATA 24 order, at Level 3 for B1. First, **installation and operation of batteries** — lead-acid and nickel-cadmium (and lithium on newer types): the battery starts the engines (or the APU), backs the essential electrics, and lives in a vented, secured installation whose condition — terminals, electrolyte or cell balance, capacity checks — decides whether it performs on the one day it is indispensable. Then **DC power generation** (starter-generators on turbine helicopters doing both duties; alternators and generators on piston types) and **AC power generation** (engine-driven alternators or gearbox-driven generators feeding the AC buses of larger types, with frequency wild or regulated by design).

<img src="/figures/originals/starter-generator-fig9-55-easa-m12-8-1.jpg" alt="Starter-generator" width="720" loading="lazy" decoding="async">

*Figure — Starter-generator — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-55 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig5-18-easa-m12-8-1.jpg" alt="Starter generator circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-18 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-generator-fig5-17-easa-m12-8-1.jpg" alt="Starter generator internal circuit" width="720" loading="lazy" decoding="async">

*Figure — Starter generator internal circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-17 (U.S. Government work, public domain).*


<img src="/figures/originals/typical-starter-fig5-16-easa-m12-8-1.jpg" alt="Typical starter generator" width="720" loading="lazy" decoding="async">

*Figure — Typical starter generator — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-16 (U.S. Government work, public domain).*


Generation is only half the sentence: every source is governed. Voltage regulation, paralleling where sources share a bus, and the load each source may carry are set by the system's design and proven by its indications — bus voltage, loadmeters, generator warnings. The helicopter's electrical system is usually smaller than an airliner's but no less principled: the same source–bus–load architecture, the same discipline that a generator fault is isolated by the protection before it becomes a bus fault.

**On the ramp:** a battery is an emergency device that also starts engines. Its capacity check is not servicing trivia — it is the proof of the last electrical resort.

**Key terms:** *Battery* — The rechargeable store of electrical energy used for starting and essential backup power. *Starter-generator* — A DC machine performing both engine starting and DC generation duties on turbine helicopters. *Voltage regulation* — The control of generator output voltage to its specified value across load and speed. *Loadmeter* — An instrument showing a generator's output as a proportion of its rated capacity. *Essential bus* — The bus supplied under emergency electrical configurations, carrying the services needed for safe flight.


---

## Lesson 8.2 — Emergency Power, Regulation and Circuit Protection

**Emergency power generation** is the system's answer to the loss of the main sources: the battery (always), and on equipped types an auxiliary or emergency generator, a RAT-like device being impractical on most helicopters — so the battery's endurance, and the load-shedding that stretches it, are the emergency design. **Voltage regulation and circuit protection** stand together in the syllabus because they are the two guardians of the bus: regulation keeps the supply within limits in normal operation; protection — **circuit breakers, fuses and electronic protection** — removes a faulty load or feeder before it takes the bus, the wiring or the aircraft with it.

<img src="/figures/originals/light-aircraft-fig9-83-easa-m12-8-2.jpg" alt="Light aircraft circuit breaker panel" width="720" loading="lazy" decoding="async">

*Figure — Light aircraft circuit breaker panel — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-83 (U.S. Government work, public domain).*


<img src="/figures/originals/circuit-breaker-fig12-69-easa-m12-8-2.jpg" alt="Circuit breaker assembly for aircraft electrical system" width="720" loading="lazy" decoding="async">

*Figure — Circuit breaker assembly for aircraft electrical system — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-69 (U.S. Government work, public domain).*


<img src="/figures/originals/circuit-breaker-fig9-173-easa-m12-8-2.jpg" alt="Circuit breaker panel" width="720" loading="lazy" decoding="async">

*Figure — Circuit breaker panel — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-173 (U.S. Government work, public domain).*


<img src="/figures/originals/schematic-symbol-fig12-68-easa-m12-8-2.jpg" alt="Schematic symbol for circuit breaker" width="720" loading="lazy" decoding="async">

*Figure — Schematic symbol for circuit breaker — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-68 (U.S. Government work, public domain).*


<img src="/figures/originals/wired-and-fig9-171-easa-m12-8-2.jpg" alt="Wired and circuit protection chart" width="720" loading="lazy" decoding="async">

*Figure — Wired and circuit protection chart — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-171 (U.S. Government work, public domain).*


The maintenance disciplines are correspondingly paired: regulators and control units are set and tested to data (a drifting regulator cooks batteries and electronics slowly); protection devices are never uprated, and a tripping breaker is a fault report, not an inconvenience to be held in. Wiring condition — chafing at clamps, heat damage near hot structure, connector security — is the physical half of circuit protection, because the best breaker cannot protect a circuit whose insulation has already failed against structure.

**On the ramp:** a tripped circuit breaker has interrupted a fault. Reset once per the book if the book allows it, and investigate — never hold a breaker in, and never fit a bigger one.

**Key terms:** *Emergency power* — The power available after loss of main generation — principally the battery, with load shedding to extend its endurance. *Circuit protection* — Devices (breakers, fuses, electronic limiters) that disconnect a faulty circuit before damage spreads. *Load shedding* — The automatic or manual removal of non-essential loads to preserve essential power. *Circuit breaker* — A resettable protective device that opens a circuit on overcurrent. *GCU* — Generator control unit: the unit regulating a generator and protecting/controlling its connection to the bus.


---

## Lesson 8.3 — Power Distribution, Inverters, Transformers and Rectifiers

**Power distribution** is the architecture between sources and loads: buses (main, essential, battery, AC buses by type), contactors and relays that configure them, bus ties that let a surviving source feed a dead source's bus, and the switching logic — automatic or crew-selected — that produces the emergency configurations of the previous lesson. **Inverters, transformers and rectifiers** are the converters that let one form of power serve another's loads: inverters making AC from DC (for instruments and AC services on DC-primary aircraft), transformers stepping AC voltage, and **transformer-rectifier units** making DC from AC generation on larger types.

<img src="/figures/originals/split-bus-fig9-104-easa-m12-8-3.jpg" alt="Schematic of split-bus power distribution system" width="720" loading="lazy" decoding="async">

*Figure — Schematic of split-bus power distribution system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-104 (U.S. Government work, public domain).*


<img src="/figures/originals/parallel-power-fig9-105-easa-m12-8-3.jpg" alt="Parallel power distribution system" width="720" loading="lazy" decoding="async">

*Figure — Parallel power distribution system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-105 (U.S. Government work, public domain).*


<img src="/figures/originals/power-distribution-fig9-101-easa-m12-8-3.jpg" alt="Diagram of the power distribution system for a twin-engine turboprop aircraft" width="720" loading="lazy" decoding="async">

*Figure — Diagram of the power distribution system for a twin-engine turboprop aircraft — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-101 (U.S. Government work, public domain).*


<img src="/figures/originals/ac-power-fig12-205-easa-m12-8-3.jpg" alt="A typical aircraft AC power distribution system using main and standby rotary inverters" width="720" loading="lazy" decoding="async">

*Figure — A typical aircraft AC power distribution system using main and standby rotary inverters — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-205 (U.S. Government work, public domain).*


For the B1 at Level 3 the distribution diagram is a working document: given a failure — a generator gone, a bus faulted — the expected configuration must be predictable from the diagram, and the actual configuration checked against it. Converter condition is read in heat, noise and output quality; a failing TRU or inverter announces itself to its loads (dim, hot, noisy, flagging instruments) before it fails outright, and the distribution system's warnings are designed to be believed the first time.

**On the ramp:** learn your type's distribution diagram until you can draw the emergency configuration from memory. In a real electrical emergency there is no time to learn it then.

**Key terms:** *Bus* — A distribution point (busbar) from which a group of services is fed and protected. *Inverter* — A device converting DC to AC power. *Transformer-rectifier unit (TRU)* — A unit converting AC power to regulated DC for the DC buses. *Bus tie* — The connection allowing one source or bus to feed another bus, used in normal sharing and emergency reconfiguration. *Contactor* — A heavy-duty remotely operated switch connecting sources and major loads to buses.


---

## Lesson 8.4 — External and Ground Power

The sub-module closes on the ground: **external/ground power** — the ground power unit (GPU) that lets the helicopter's electrics live without its engines. External power is connected through the type's receptacle, with the interlocks and switching that protect both aircraft and cart: voltage and polarity/frequency compatibility checked, the external contactor sequence respected, and the standing rule that the cart is a power source with its own limits — a faulty GPU can damage avionics as surely as a faulty generator. Servicing with external power (avionics testing, HUMS downloads, hydraulic ground rigs with electric pumps) is everyday line work built on this connection.

The closing discipline of ATA 24 is the one the whole module shares with every electrical task: prove the configuration before and after — what is powered, from where, and what must be isolated before work begins. Electrical power is the system that makes other systems testable, which makes its control a precondition of safe maintenance: tags on breakers, batteries disconnected for the tasks that require it, and restoration proven by the functional checks the AMM prescribes.

**On the ramp:** before any task, say the electrical configuration aloud: what is live, from which source, and what you have isolated. The aircraft you think is dead and the aircraft that is dead are different aircraft.

**Key terms:** *External power* — Ground-supplied electrical power connected through the aircraft's external receptacle for ground operation of its systems. *GPU* — Ground power unit: the ground equipment supplying external electrical power. *External power receptacle* — The aircraft connector and associated contactor/interlocks through which ground power is accepted. *Isolation* — The deliberate disconnection or protection of a power source or circuit before work, proven and recorded. *Interlock* — A device or logic preventing an unsafe connection or configuration of power sources.

**Licence bridge:** Appendix I assigns **sub-module 12.8, Electrical power (ATA 24), Level 1 for A3/A4 and Level 3 for B1.3/B1.4**. The Module 12 examination, under Appendix II to Part-66, is: **A3 and A4 — 100 multiple-choice questions in 125 minutes; B1.3 and B1.4 — 128 in 160 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 12 does not exist in the Category B2 or B3 tracks.

---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Battery | The rechargeable store of electrical energy used for starting and essential backup power. |
| Starter-generator | A DC machine performing both engine starting and DC generation duties on turbine helicopters. |
| Voltage regulation | The control of generator output voltage to its specified value across load and speed. |
| Loadmeter | An instrument showing a generator's output as a proportion of its rated capacity. |
| Essential bus | The bus supplied under emergency electrical configurations, carrying the services needed for safe flight. |
| Emergency power | The power available after loss of main generation — principally the battery, with load shedding to extend its endurance. |
| Circuit protection | Devices (breakers, fuses, electronic limiters) that disconnect a faulty circuit before damage spreads. |
| Load shedding | The automatic or manual removal of non-essential loads to preserve essential power. |
| Circuit breaker | A resettable protective device that opens a circuit on overcurrent. |
| GCU | Generator control unit: the unit regulating a generator and protecting/controlling its connection to the bus. |
| Bus | A distribution point (busbar) from which a group of services is fed and protected. |
| Inverter | A device converting DC to AC power. |
| Transformer-rectifier unit (TRU) | A unit converting AC power to regulated DC for the DC buses. |
| Bus tie | The connection allowing one source or bus to feed another bus, used in normal sharing and emergency reconfiguration. |
| Contactor | A heavy-duty remotely operated switch connecting sources and major loads to buses. |
| External power | Ground-supplied electrical power connected through the aircraft's external receptacle for ground operation of its systems. |
| GPU | Ground power unit: the ground equipment supplying external electrical power. |
| External power receptacle | The aircraft connector and associated contactor/interlocks through which ground power is accepted. |
| Isolation | The deliberate disconnection or protection of a power source or circuit before work, proven and recorded. |
| Interlock | A device or logic preventing an unsafe connection or configuration of power sources. |
