# EASA One · Module 14 — Module 4: 14.1(d) Electric and Hybrid Power Plants and Auxiliary Systems (Level 2)

*This module teaches 14.1(d) Electric and Hybrid Power Plants and Auxiliary Systems (Level 2) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 4.1 — Architectures: All-Electric, Parallel and Series Hybrid

Electric propulsion rearranges the power plant around a new prime mover: the **electric motor**, fed through power electronics from an energy store or a generator. The **all-electric architecture** is the simplest — battery (or fuel cell) to inverter to motor to propulsor — and its limit is the energy density of the store: batteries carry far less usable energy per kilogram than kerosene, which is why all-electric aircraft are, for now, small and short-ranged. The hybrid architectures exist to stretch that limit, and the syllabus separates them by how power flows.

<img src="/figures/originals/motor-driven-fig14-44-easa-m14-4-1.jpg" alt="An electric motor-driven gate valve commonly used in large aircraft fuel systems" width="720" loading="lazy" decoding="async">

*Figure — An electric motor-driven gate valve commonly used in large aircraft fuel systems — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-44 (U.S. Government work, public domain).*


In a **parallel hybrid**, the combustion engine and the electric motor both drive the propulsor — mechanically summed, typically on a common shaft — so either or both can provide thrust and the motor can assist at take-off and be driven as a generator in cruise. In a **series hybrid**, the combustion engine drives only a generator; the propulsor is driven purely electrically, and the engine can run at its most efficient point regardless of propulsor speed — at the price of converting the energy twice. Knowing which architecture an aircraft uses tells the engineer where the high-voltage energy can be, and which machine is actually turning the propeller or fan.

**On the ramp:** before any work on an electric power plant, identify the architecture. Where the energy flows is where the danger lives, and the diagram differs completely between parallel and series.

**Key terms:** *All-electric propulsion* — Propulsion in which stored electrical energy alone drives the motor and propulsor. *Parallel hybrid* — A hybrid architecture in which the combustion engine and the electric motor both mechanically drive the propulsor. *Series hybrid* — A hybrid architecture in which the combustion engine drives only a generator and the propulsor is driven electrically. *Inverter* — The power-electronic unit that converts DC from the store or bus into controlled AC for the motor, and vice versa when generating. *Energy density* — The usable energy stored per unit mass; the limiting figure for battery-electric aircraft range.


---

## Lesson 4.2 — Components: Motors, Inverters, Generators and Energy Storage

The component list of 14.1(d) is the bill of materials of the new power plant. The **electric motor** — typically a permanent-magnet synchronous machine for its power density — converts electrical to mechanical power and, reversed, becomes a generator for regenerative braking or windmilling recovery. The **inverter/controller** is its FADEC-equivalent: it switches the DC supply into precisely timed AC, controlling torque and speed, and it is a software-bearing, high-voltage, liquid-cooled computer in its own right. **Generators** in hybrid plants are commonly the same class of machine, driven by the combustion engine. Between them sits the **energy storage**: battery packs of lithium cells with their management systems, **fuel cells** that generate electricity from hydrogen and oxygen with water as the exhaust, and **capacitors** — including supercapacitors — that deliver and absorb brief high-power bursts the battery cannot.

<img src="/figures/originals/motor-driven-fig14-44-easa-m14-4-2.jpg" alt="An electric motor-driven gate valve commonly used in large aircraft fuel systems" width="720" loading="lazy" decoding="async">

*Figure — An electric motor-driven gate valve commonly used in large aircraft fuel systems — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-44 (U.S. Government work, public domain).*


Each store has its own maintenance personality, and the syllabus expects the contrast to be known: batteries age, swell and can run away thermally; fuel cells need reactant purity, water management and careful start/shutdown; capacitors hold less energy but cycle almost indefinitely. The B2's existing instincts — respect stored energy, verify isolation, read the management system's fault log — transfer directly; the voltages and chemistries are what is new.

The failure that gives energy storage its maintenance personality: thermal runaway, the self-feeding heat reaction that destroys a cell from the inside — this is the damage it leaves behind.

<img src="/figures/originals/thermal-runaway-fig9-35-easa-m14-4-2.jpg" alt="Thermal runaway damage" width="720" loading="lazy" decoding="async">

*Figure — Thermal runaway damage — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-35 (U.S. Government work, public domain).*


**On the ramp:** a battery pack is a fuel tank that can also be a fire source and an electrical source while 'empty' on the gauge. The management system's data is its fuel-quantity indication and its chip detector in one.

**Key terms:** *Permanent-magnet motor* — An electric motor using permanent magnets in its rotor, favoured in propulsion for its high power density. *Battery management system* — The electronic system that monitors and protects an energy-storage pack — cell voltages, temperatures, state of charge and isolation. *Fuel cell* — A device that generates electricity electrochemically from hydrogen and oxygen, producing water as its main by-product. *Supercapacitor* — An energy store of very high power but low energy density, used for brief power bursts and regenerative capture. *Thermal runaway* — The self-accelerating exothermic failure of a battery cell that can propagate through a pack and vent hot, flammable gases.


---

## Lesson 4.3 — Power Management, Cooling and the Wiring Between

An electric power plant is orchestrated by its **power management system**: the control layer that decides, moment by moment, how much power each source provides and each load receives — battery or generator, motor torque split in a parallel hybrid, charging in descent, load shedding when a source fails. It works to limits the thermal system imposes, because the new power plant's hardest problem is heat: motors, inverters and batteries each reject heat in narrow temperature windows, and unlike a turbine they cannot dump it into a hot exhaust. **Cooling systems for electric propulsion** — liquid loops, cold plates, radiators and their pumps and fans — are therefore propulsion-critical, and their failure derates or stops the plant as surely as a fuel failure stops a turbine.

The energy moves between these units as **high-voltage DC and AC** over the electrical wiring interconnection system, and that wiring is engineered to a different discipline from the 28-volt world: orange-identified high-voltage cables, screened runs, interlock loops that shut the system down when a connector is opened, and isolation monitoring that watches continuously for a first fault to structure. For the B2 this is home territory with the stakes raised: EWIS practice, applied to voltages that can kill and arcs that sustain.

**On the ramp:** the interlock loop is the electric plant's safety pin: if a high-voltage connector can be opened, the loop should already have made it safe. Prove it dead anyway — test before touch, as on any stored-energy system.

**Key terms:** *Power management system* — The control layer that distributes power among sources and loads in an electric or hybrid power plant within thermal and capacity limits. *Derating* — The automatic reduction of available power when a limit — typically temperature — is approached. *High-voltage bus* — The distribution network, at voltages well above conventional aircraft buses, carrying propulsion energy in electric and hybrid aircraft. *Interlock loop* — A low-voltage safety circuit through high-voltage connectors and covers that commands shutdown when the loop is broken. *Isolation monitoring* — Continuous measurement of the resistance between the high-voltage system and the aircraft structure, detecting a first insulation fault.

---

## Lesson 4.4 — Integrated Propulsors and the Safety Case

Electric motors free the propulsor from the engine's shape, and the syllabus closes 14.1(d) with what designers do with that freedom: **integrated propulsion fans and propulsors** — motors built into the fan hub or duct, distributed propulsors along a wing, boundary-layer-ingesting fans at the tail — arranged where aerodynamics wants them because no shaft or fuel line constrains the layout. Each arrangement multiplies the questions of this module: many motors mean many inverters, a power management system arbitrating among them, and failure cases in which thrust becomes asymmetric by software decision rather than by a seized shaft.

The **safety considerations** gather the module: high-voltage stored energy that persists after shutdown; thermal runaway and its venting, detection and containment; crash and rescue considerations that differ from a fuel fire; and the discipline of making safe — isolation, discharge wait times, insulated tools and PPE, and verification with a meter rated for the system. Regulation (EU) 2025/111, which renamed this sub-module to cover *power plants and auxiliary systems*, exists precisely because these aircraft arrived in the fleet before the rules fully described them; the B2 syllabus at Level 2 is the licence catching up.

**On the ramp:** rescue and fire crews ask the same question you should: where is the energy, and how is it made safe? On an electric aircraft that answer is a procedure, not a fuel cock.

**Key terms:** *Distributed propulsion* — An arrangement of multiple propulsors spread across the airframe, driven electrically, for aerodynamic or redundancy benefit. *Boundary-layer ingestion* — A propulsor arrangement that swallows the airframe's slow boundary-layer air, recovering energy otherwise lost to drag. *Making safe* — The procedure of isolating, discharging and verifying a high-voltage system before work: isolation, wait time, test before touch. *Thermal runaway venting* — The designed path by which hot gases from a failing battery cell are discharged safely away from occupants and structure. *Auxiliary systems (electric plant)* — The supporting systems of an electric power plant — cooling, power management, isolation monitoring and fire protection.

**Licence bridge:** sub-module **14.1(d) Electric and hybrid power plants and auxiliary systems** is examined at **Level 2** for **Category B2** (general knowledge, applicable — the level of this module of the course), in the wording of Appendix I as replaced for sub-module 14.1 by **Regulation (EU) 2025/111**. The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| All-electric propulsion | Propulsion in which stored electrical energy alone drives the motor and propulsor. |
| Parallel hybrid | A hybrid architecture in which the combustion engine and the electric motor both mechanically drive the propulsor. |
| Series hybrid | A hybrid architecture in which the combustion engine drives only a generator and the propulsor is driven electrically. |
| Inverter | The power-electronic unit that converts DC from the store or bus into controlled AC for the motor, and vice versa when generating. |
| Energy density | The usable energy stored per unit mass; the limiting figure for battery-electric aircraft range. |
| Permanent-magnet motor | An electric motor using permanent magnets in its rotor, favoured in propulsion for its high power density. |
| Battery management system | The electronic system that monitors and protects an energy-storage pack — cell voltages, temperatures, state of charge and isolation. |
| Fuel cell | A device that generates electricity electrochemically from hydrogen and oxygen, producing water as its main by-product. |
| Supercapacitor | An energy store of very high power but low energy density, used for brief power bursts and regenerative capture. |
| Thermal runaway | The self-accelerating exothermic failure of a battery cell that can propagate through a pack and vent hot, flammable gases. |
| Power management system | The control layer that distributes power among sources and loads in an electric or hybrid power plant within thermal and capacity limits. |
| Derating | The automatic reduction of available power when a limit — typically temperature — is approached. |
| High-voltage bus | The distribution network, at voltages well above conventional aircraft buses, carrying propulsion energy in electric and hybrid aircraft. |
| Interlock loop | A low-voltage safety circuit through high-voltage connectors and covers that commands shutdown when the loop is broken. |
| Isolation monitoring | Continuous measurement of the resistance between the high-voltage system and the aircraft structure, detecting a first insulation fault. |
| Distributed propulsion | An arrangement of multiple propulsors spread across the airframe, driven electrically, for aerodynamic or redundancy benefit. |
| Boundary-layer ingestion | A propulsor arrangement that swallows the airframe's slow boundary-layer air, recovering energy otherwise lost to drag. |
| Making safe | The procedure of isolating, discharging and verifying a high-voltage system before work: isolation, wait time, test before touch. |
| Thermal runaway venting | The designed path by which hot gases from a failing battery cell are discharged safely away from occupants and structure. |
| Auxiliary systems (electric plant) | The supporting systems of an electric power plant — cooling, power management, isolation monitoring and fire protection. |
