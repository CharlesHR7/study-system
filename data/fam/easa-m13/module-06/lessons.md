# EASA One · Module 13 — Module 6: 13.5 Electrical Power (ATA 24)

*Sub-module 13.5 is electrical generation and distribution at Level 3 — and one of the four sub-modules of the B2L basic requirements. The B2 is the licence of the aircraft's electrical system: batteries, DC and AC generation, emergency generation, regulation, distribution, conversion and protection are the ground every other system in this module stands on.*

---

## Lesson 6.1 — Batteries: Installation and Operation

The battery is the aircraft's first and last power source: it starts the APU (or an engine), backs the buses when generation fails, and carries the essential loads to the ground in the worst minute of the flight. The syllabus asks the chemistries by their behaviour — **lead-acid** (simple, heavy, tolerant), **nickel-cadmium** (powerful, the classic aircraft battery, with its vices: thermal runaway if abused, memory effects managed by workshop capacity checks and cell balancing) and the newer **lithium** installations with their electronic guardians. Installation is a system: venting of gases, temperature sensing, the battery charger or TRU that maintains it, and the contactor logic that ties it to the bus.

Operation is measurement: capacity is a tested quantity, not a hope — the workshop capacity check discharges the battery against a load and times it, because a battery that shows full voltage and holds no charge is the classic electrical trap. On the aircraft, the battery's state is read through bus voltage under load, charge current behaviour and the BITE of its charger; in the emergency electrical configuration the battery's rated endurance (typically 30 minutes of essential loads, more where ETOPS-like rules demand) is the clock the crew flies against.

**On the ramp:** voltage is not capacity. A battery can show a beautiful open-circuit voltage and collapse under the starter's load — the capacity check exists because the voltmeter lies politely.

**Key terms:** *Nickel-cadmium battery* — The classic aircraft battery chemistry: high power, requiring capacity checks, cell balancing and thermal-runaway awareness. *Thermal runaway* — The self-accelerating overheating of a battery (classically NiCd) under charge abuse, destroying the battery and endangering the bay. *Capacity check* — The workshop test discharging a battery against a defined load to verify the charge it actually holds. *Battery bus* — The bus fed directly by the battery, alive whenever the battery is connected, carrying the always-on essential loads. *Emergency endurance* — The rated time the battery (and standby generation) can carry the essential loads after total generation failure.

---

## Lesson 6.2 — DC and AC Generation; Emergency Generation

Generation follows the engine. **DC generation** — generators and **starter-generators** on smaller aircraft and APUs — delivers 28 V-class power regulated by its voltage regulator and paralleled or isolated by its control unit. **AC generation** is the transport aircraft's backbone: engine-driven generators, classically through a **constant-speed drive** or an **integrated drive generator (IDG)** holding **115 V, 400 Hz** constant-frequency output; newer types use variable-frequency generation with electronic conversion. The APU generator is the same machine with a different driver — the reason the aircraft is electrically whole on the ground with engines stopped.

**Emergency generation** answers the day everything else fails: the **ram air turbine (RAT)** that deploys into the slipstream and drives a generator (and often a hydraulic pump), static inverters feeding AC essentials from the battery, and on some types a dedicated emergency generator driven from a hydraulic motor. Regulation and control — the generator control units — hold voltage and frequency, parallel or split the system, protect against faults (overvoltage, underfrequency, differential current) and shed load in the defined order when generation is short. The syllabus's 'voltage regulation' is this whole discipline: power of the right quality, defended automatically.

**On the ramp:** an IDG disconnected for high oil temperature is a generator protecting itself; the defect is in the oil system or the drive, and re-engaging it 'to see' is how a protected machine becomes a burnt one.

**Key terms:** *Integrated drive generator (IDG)* — The combined constant-speed drive and AC generator supplying constant-frequency 115 V/400 Hz power. *Starter-generator* — A DC machine that starts the engine/APU and then generates DC power. *Ram air turbine (RAT)* — The emergency generator (and pump) driven by a propeller deployed into the airflow after generation failure. *Generator control unit (GCU)* — The unit regulating a generator's voltage/frequency and controlling its connection, protection and load sharing. *Load shedding* — The automatic disconnection of lower-priority loads when generation capacity is insufficient.

---

## Lesson 6.3 — Power Distribution: Buses, Configurations and the Electrical Load Analysis

Distribution is architecture: generators feed **busbars** — main AC buses, essential buses, the battery and hot buses — through contactors whose logic defines the aircraft's electrical configurations: normal, degraded and emergency, each with its published picture of what is alive. The syllabus's ideas are the ones the load analysis enforces: **essential loads** (flight instruments, radios, protection) are fed from sources that survive failures; **shed buses** carry the galleys and entertainment that die first; transfer logic connects any surviving generator to the buses that need it, with interlocks that prevent two unsynchronised AC sources from ever meeting.

For maintenance, distribution is where defects live: contactors that weld or chatter, bus ties that fail to transfer, a ground-power receptacle whose interlocks lie. The **electrical load analysis** — the document accounting every load against every source in every configuration — is the modification engineer's bible: add a load without it and some failure configuration, somewhere, quietly goes over its limit. External/ground power closes the lesson: its connection, quality checks (voltage, frequency, phase rotation) and interlocking with the aircraft's own generation.

**On the ramp:** the bus picture in the manual is a promise made for each failure case. When a transfer does not happen on test, the promise is broken in exactly the configuration the crew will one day need.

**Key terms:** *Busbar (bus)* — A distribution point fed by one or more sources and feeding a defined group of loads. *Essential bus* — The bus carrying loads necessary for safe flight, fed by the most protected sources. *Bus tie contactor* — The contactor connecting bus systems so a surviving generator can feed an otherwise dead bus. *Electrical load analysis* — The document accounting all electrical loads against sources in every configuration, governing modifications. *Ground power unit (GPU)* — External electrical power supplied on the ground, connected through the external power receptacle with quality monitoring.

---

## Lesson 6.4 — Conversion, Circuit Protection and Power Quality

Aircraft run two electrical worlds, and conversion joins them: **transformer-rectifier units (TRUs)** turn AC into the 28 V DC the buses and battery charging need; **inverters** turn DC back into AC for the loads (classically instruments, now standby and emergency AC) that cannot live on DC; **transformers** step AC voltages for lighting and heating loads; **autotransformers and battery chargers** complete the family. Each conversion is a heat source, a failure point and a BITE-reporting unit — and each is sized in the load analysis like a generator, because to its loads, it is one.

**Circuit protection** defends the wiring — the syllabus's quiet truth is that breakers protect wires, not boxes: **circuit breakers** (thermal and electronic), **fuses and current limiters**, and the modern **solid-state power controllers** of the electrical load management systems, which switch, protect and report in software. Protection coordination — the device nearest the fault opens, the bus survives — and the discipline of the tripped breaker (a breaker that trips twice is a message, not an inconvenience) close the technical lesson. **Power quality** — voltage transients, harmonics, frequency discipline — is the modern footnote: sensitive avionics live or die by the cleanliness of their supply.

**On the ramp:** a tripped circuit breaker is a witness, not a nuisance. Reset once per the manual if it allows; a second trip is the wiring telling you where the fault lives.

**Key terms:** *Transformer-rectifier unit (TRU)* — The converter supplying DC bus power from the AC system, often also charging the battery. *Inverter* — The converter supplying AC power from a DC source, classically for standby/emergency AC loads. *Circuit breaker* — A resettable protective device that opens a circuit on overcurrent to protect the wiring. *Solid-state power controller* — An electronic switch/protector that controls a load circuit and reports its state to the load management system. *Protection coordination* — The arrangement by which the protective device nearest a fault operates, leaving the rest of the system alive.

**Licence bridge:** Appendix I assigns **sub-module 13.5, Electrical power (ATA 24), Level 3 for Category B2 and Level 3 in the B2L basic requirements**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L basic-requirements paper (sub-modules 13.1, 13.2, 13.5 and 13.9) is **32 questions in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Nickel-cadmium battery | The classic aircraft battery chemistry: high power, requiring capacity checks, cell balancing and thermal-runaway awareness. |
| Thermal runaway | The self-accelerating overheating of a battery (classically NiCd) under charge abuse, destroying the battery and endangering the bay. |
| Capacity check | The workshop test discharging a battery against a defined load to verify the charge it actually holds. |
| Battery bus | The bus fed directly by the battery, alive whenever the battery is connected, carrying the always-on essential loads. |
| Emergency endurance | The rated time the battery (and standby generation) can carry the essential loads after total generation failure. |
| Integrated drive generator (IDG) | The combined constant-speed drive and AC generator supplying constant-frequency 115 V/400 Hz power. |
| Starter-generator | A DC machine that starts the engine/APU and then generates DC power. |
| Ram air turbine (RAT) | The emergency generator (and pump) driven by a propeller deployed into the airflow after generation failure. |
| Generator control unit (GCU) | The unit regulating a generator's voltage/frequency and controlling its connection, protection and load sharing. |
| Load shedding | The automatic disconnection of lower-priority loads when generation capacity is insufficient. |
| Busbar (bus) | A distribution point fed by one or more sources and feeding a defined group of loads. |
| Essential bus | The bus carrying loads necessary for safe flight, fed by the most protected sources. |
| Bus tie contactor | The contactor connecting bus systems so a surviving generator can feed an otherwise dead bus. |
| Electrical load analysis | The document accounting all electrical loads against sources in every configuration, governing modifications. |
| Ground power unit (GPU) | External electrical power supplied on the ground, connected through the external power receptacle with quality monitoring. |
| Transformer-rectifier unit (TRU) | The converter supplying DC bus power from the AC system, often also charging the battery. |
| Inverter | The converter supplying AC power from a DC source, classically for standby/emergency AC loads. |
| Circuit breaker | A resettable protective device that opens a circuit on overcurrent to protect the wiring. |
| Solid-state power controller | An electronic switch/protector that controls a load circuit and reports its state to the load management system. |
| Protection coordination | The arrangement by which the protective device nearest a fault operates, leaving the rest of the system alive. |
