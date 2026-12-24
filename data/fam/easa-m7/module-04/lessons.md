# EASA One · Module 7 — Module 04: 7.4 Electrical Hazards and Protective Equipment

*Sub-module 7.4 is the newest line in the Module 7 syllabus. Regulation (EU) 2025/111, applicable since 13 February 2026, replaced the old 7.4 line — left reserved by Regulation (EU) 2023/989 after the former "avionic general test equipment" topic was removed — with a subject the modern hangar could no longer treat as somebody else's problem: the hazards of electricity itself. This module covers electric shock and the effects of current on the human body; arc flash, arc blast and stored energy in capacitors, batteries and power electronics; battery hazards, from chemical exposure to thermal runaway, fire and explosion; electrostatic discharge and electromagnetic hazards; the environmental and situational risks that multiply all of these; and the protective measures — PPE, insulated tools, isolation and verification of absence of voltage — that stand between the technician and the energy.*

---

## Lesson 4.1 — Electric Shock and the Human Body

Start with the fact that makes this sub-module exist at all: **sub-module 7.4 is new**. Regulation (EU) 2025/111, applicable since 13 February 2026, replaced the 7.4 line of Appendix I — a line that Regulation (EU) 2023/989 had left reserved after removing the old "avionic general test equipment" topic. The legislator did not fill the gap with more test equipment. It filled it with **electrical hazards and protective equipment**, because the aircraft the technician now meets — high-voltage distribution, large battery installations, power electronics everywhere — carries electrical energy at levels the older syllabus never asked him to respect formally. This lesson takes the first hazard: current through the human body.

**Electric shock is what happens when the body becomes part of a circuit.** Current enters at one contact point, crosses tissue, and leaves at another. What injures is not voltage by itself but the current that the voltage drives through the body, the path that current takes, and the time it flows. The same supply can be a tingle or a fatal event depending on those three variables, which is why this syllabus teaches effects, not slogans.

The body is not a fixed resistor. **Dry, intact skin presents a relatively high resistance; wet, broken or sweaty skin presents far less**, and resistance falls further as contact area and pressure increase. This is why the environment lessons of this module matter: the technician working with wet hands on a damp ramp is electrically a different person from the same technician dry in the hangar. As current rises through the body, the effects climb a grim ladder: perception, then involuntary muscle contraction, then the **let-go threshold** — the level at which the muscles of the hand clamp onto the conductor and the victim cannot release it himself. Above that come respiratory difficulty, burns at the contact points and along the path, and, most lethally, disturbance of the heart's own electrical rhythm.

The path matters as much as the amount. **Current crossing the chest — hand to hand, or hand to opposite foot — passes the heart** and is far more dangerous than the same current confined to one limb. Alternating current at power frequencies is particularly effective at interfering with the heart and at holding the victim on the conductor, because the muscles respond to each cycle. Direct current tends to produce a single strong contraction, which may throw the victim clear — or into a fall, a rotating machine or a second contact. Neither is "safe"; they injure differently.

Two working rules follow. First, **never trust a circuit to be dead because a switch is off** — the proof of dead is a test, and Lesson 4.4 gives that test its full procedure. Second, **the rescuer is the second most likely victim**: touching a casualty who is still in contact with a live source simply extends the circuit. Isolate the supply first, or separate the casualty from the source with insulating material, and only then begin first aid and call for medical help. Shock that seems survived can still have disturbed the heart's rhythm with delayed effect, so a casualty of any significant shock is a medical case, not a shake-it-off case.

**On the ramp:** treat every conductor as live until you have personally proved it dead, and treat your own skin condition as part of the circuit — wet hands, damaged gloves and standing water all lower the resistance that is protecting you.

**Key terms:** *Electric shock* — the passage of electric current through the body, causing effects from perception to burns, loss of muscle control and disturbance of the heart. *Let-go threshold* — the current level at which involuntary muscle contraction prevents the victim from releasing a gripped conductor. *Current path* — the route current takes through the body between entry and exit points; paths crossing the chest endanger the heart most. *Body resistance* — the opposition the body presents to current flow, greatly reduced by wet, broken or sweaty skin and by larger contact area. *Isolation* — separating a circuit or a casualty from its electrical source so that no current can flow.

---

## Lesson 4.2 — Arc Flash, Arc Blast and Stored Energy

Shock requires contact. This lesson is about the electrical events that injure **without the victim ever touching a conductor**. When a fault bridges live parts — a tool dropped across busbars, insulation failing, a connector separated under load — the current can jump the gap as an **electric arc**: a sustained discharge through ionised air that reaches temperatures far beyond anything else in the hangar. The arc is not a spark. It is an explosion of energy at a point, and it injures in three distinct ways that the syllabus names separately because the defences differ.

**Arc flash** is the thermal event: the intense radiant heat and light of the arc. It causes severe burns at a distance, ignites clothing, and can damage eyes with ultraviolet radiation — all to a person who never touched anything. **Arc blast** is the pressure event: the explosive expansion of air and vaporised metal as the arc forms. It produces a pressure wave that can throw a technician from a ladder or platform, rupture eardrums, and drive molten metal and fragments of the failed equipment outward as shrapnel. Between them, flash and blast explain why high-energy electrical work is planned like ordnance work: boundaries, rated clothing, face and eye protection, and nobody inside the boundary who does not need to be there.

The third subject of this lesson is quieter and catches more experienced people: **stored energy**. Switching a system off removes the supply; it does not necessarily remove the energy. **Capacitors hold charge after power is removed** — in power supplies, inverters, strobe light units and motor drives — and can deliver it to the first hand that bridges their terminals, minutes or longer after shutdown. Some capacitors recharge themselves from residual dielectric effects after a first discharge, which is why discharge is verified and, where the procedure requires it, shorting leads are left applied. The approved data for the equipment states the waiting time and the discharge method; the principle the technician carries is that **"off" is a switch position, not an energy state**.

**Batteries are stored energy in chemical form**, and the next lesson treats them in full; here they belong in the stored-energy list because a disconnected battery is still a source — capable of enormous short-circuit current if its terminals are bridged by a tool or a watch strap. **Power electronics** complete the picture: modern inverters, converters and electric propulsion units combine capacitors, high voltage and control logic that can re-energise parts of a system unexpectedly, for example when a ground power source or a second supply path is connected. Energy on a modern aircraft has more than one door.

The defences are procedural before they are personal. Work de-energised wherever the task permits; where energised work is genuinely required, it is planned, authorised and protected as the organisation's procedures and the aircraft data direct. Keep conductive jewellery, watches and loose metal off the hands and arms. Use insulated tools where Lesson 4.4 requires them. And respect the discharge wait: the placarded or published time after shutdown is part of the task, not dead time to be saved.

**On the ramp:** the two questions before any electrical task are "where does the energy come from?" and "where does it stay when I switch off?" If you cannot answer the second one from the approved data, you are not ready to open the panel.

**Key terms:** *Arc flash* — the thermal event of an electric arc: intense heat and light causing burns and eye damage without contact. *Arc blast* — the pressure wave and expelled molten material produced by the explosive formation of an arc. *Stored energy* — energy remaining in a component after supply is removed, as in charged capacitors and batteries. *Capacitor* — a component that stores electrical charge and can deliver it after power is switched off. *Short-circuit current* — the very large current that flows when a source's terminals are bridged by a low-resistance path such as a tool.

---

## Lesson 4.3 — Battery Hazards: Thermal Runaway, Fire and Explosion

Every aircraft carries stored chemical energy, and the battery is where this module's hazards arrive together: **chemical, electrical, thermal and explosive, in one box**. The syllabus names the battery hazards as chemical hazards, thermal runaway, fire and explosion, and a competent technician holds all four in mind at once, because the event that starts as one tends to recruit the others.

Begin with the chemistries the hangar actually meets. **Lead-acid batteries** carry sulphuric acid electrolyte: corrosive to skin and eyes, damaging to aircraft structure, and — during charging — the source of hydrogen gas given off at the cells, which is why charging areas are ventilated and ignition sources excluded: a hydrogen-air mixture in a battery bay or a charging room is the explosion hazard in its simplest form. **Nickel-cadmium batteries** carry potassium hydroxide electrolyte, equally corrosive, and have their own thermal behaviour under abuse. Both types demand the same chemical discipline: eye protection and gloves for electrolyte work, immediate washing of skin contact, neutralising materials available where the approved procedures call for them, and electrolyte treated as a structural enemy wherever it spills.

<img src="/figures/originals/electrolyte-freezing-fig9-36-easa-m7-4-3.jpg" alt="Lead-acid battery electrolyte freezing points" width="720" loading="lazy" decoding="async">

*Figure — Lead-acid battery electrolyte freezing points — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-36 (U.S. Government work, public domain).*


<img src="/figures/originals/lead-acid-fig9-32-easa-m7-4-3.jpg" alt="Lead-acid battery installation" width="720" loading="lazy" decoding="async">

*Figure — Lead-acid battery installation — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-32 (U.S. Government work, public domain).*


<img src="/figures/originals/nickel-cadmium-fig12-198-easa-m7-4-3.jpg" alt="Nickel-Cadmium aircraft battery" width="720" loading="lazy" decoding="async">

*Figure — Nickel-Cadmium aircraft battery — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-198 (U.S. Government work, public domain).*


**Lithium batteries change the scale of the thermal hazard.** Their defining failure is **thermal runaway**: a cell damaged, overcharged, internally shorted or overheated begins to generate heat faster than it can shed it; the heat drives further reaction, the cell vents hot flammable gases, and the failure propagates to neighbouring cells. The process, once started inside a cell, **cannot be switched off** — it runs on the cell's own chemistry until the fuel is consumed. This is why lithium battery events are managed, not extinguished in the ordinary sense: the response the approved guidance teaches is copious cooling with water where that is the prescribed response for the installation, isolation of the device, and treatment of the event as continuing — a battery that appears quiet can re-ignite as heat reaches another cell.

<img src="/figures/originals/thermal-runaway-fig9-35-easa-m7-4-3.jpg" alt="Thermal runaway damage" width="720" loading="lazy" decoding="async">

*Figure — Thermal runaway damage — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-35 (U.S. Government work, public domain).*


Fire and explosion complete the picture. Venting cells release flammable and toxic gases; in a confined space those gases can accumulate to an explosive mixture, and the first cell's ignition becomes the bay's explosion. Swelling, hissing, smoke, a sweet or acrid smell, heat from a battery that is doing no work — **these are defect reports, not curiosities**. The battery is removed from service, quarantined as the organisation's procedures direct, kept away from other batteries and combustible material, and never returned to a charger "to see if it recovers."

Transport and handling carry the same logic. Damaged, defective or recalled lithium batteries are restricted in air transport precisely because of thermal runaway, and the hangar rules mirror that caution: terminals protected against short circuit, batteries carried and stored so they cannot be crushed or bridged, and charging only with the charger and settings specified for that battery. The values — charge limits, temperature limits, quarantine periods — belong to the battery and aircraft manufacturers' data. What this lesson fixes is the principle: **a battery is not inert stores; it is energy awaiting a path, and chemistry awaiting a trigger**.

**On the ramp:** any battery that is hot, swollen, venting, damaged or smelling wrong stops being a component and becomes an incident — isolate it, keep people clear, and follow the emergency procedure rather than finishing the task around it.

**Key terms:** *Thermal runaway* — a self-accelerating heating failure in a cell, where heat generated drives further reaction until the cell's energy is spent; it cannot be switched off. *Electrolyte* — the chemical medium inside a battery; in aircraft batteries, corrosive acids or alkalis that attack skin, eyes and structure. *Venting* — the release of gas from a cell under internal pressure, an early visible stage of battery failure. *Quarantine* — the isolation of a suspect battery away from service, other batteries and combustible material, pending disposal or investigation. *Hydrogen evolution* — the release of hydrogen gas during charging of lead-acid and nickel-cadmium batteries, forming an explosive mixture with air if not ventilated.


---

## Lesson 4.4 — ESD, Electromagnetic Hazards and the Protective Measures

The first three lessons dealt with energy that injures people. This one begins with energy that injures the aircraft silently: **electrostatic discharge — ESD**. A person walking across a floor, sliding from a seat or removing a garment accumulates static charge, and can discharge it through the first conductive path offered. The discharge a human barely feels can **damage electronic components** — degrading or destroying semiconductor junctions in line-replaceable units, circuit cards and connectors — and the worst ESD damage is latent: the unit passes its test today and fails early in service. That is why ESD discipline is a maintenance practice and not a laboratory nicety.

The defences form a system. Work on electrostatic-sensitive devices is done at an **ESD-protected area**: a bonded work surface, a wrist strap that drains the technician's charge through a safe resistance, conductive or dissipative packaging for the component, and handling by edges and housings rather than by pins and board tracks. Components travel in their shielded bags until the moment of fitting and return to them on removal. The strap only works if it is worn, connected and tested as the local procedure requires — a wrist strap in the toolbox protects nothing. Aircraft-level static is the same physics at larger scale: **bonding** keeps structure and components at one potential, and static dischargers and bonding leads do their quiet work only if their continuity is maintained, which connects this lesson back to the bonding checks of Module 7's EWIS sub-module.

**Electromagnetic hazards** widen the lens. Strong electromagnetic fields — from transmitters, radar, and high-power ground equipment — can induce voltages in wiring, disturb or damage sensitive electronics, and in defined circumstances endanger people; the discipline is awareness and distance: know which emitters are radiating, observe the published safe distances and the organisation's rules for work near them, and never defeat the interlocks and warnings that guard high-power equipment. The third family of risks in this lesson is **situational**: wet conditions that cut body resistance and invite tracking currents, confined spaces where an arc event or a battery event has no escape volume and help cannot reach quickly, and poor accessibility that puts the technician's hands where his eyes cannot follow. The hazard assessment changes with the place, not only with the voltage.

Against all of it stands the protective sequence this sub-module exists to teach, in its proper order. **Isolate** the system — open the supply, and apply locks and tags where the procedure requires them, so that no second person can re-energise the circuit while you work. **Verify absence of voltage** with a suitable tester — proved on a known source before the test and proved again after it, the prove-test-prove sequence — because a tester that has failed silently is a false certificate of safety. Use **insulated tools** rated for the work where live parts cannot be excluded, and **PPE matched to the hazard**: eye and face protection against arc and electrolyte, insulating gloves of the correct class, inspected before use, and clothing that does not add its own fuel to an arc event. PPE is the last line, never the plan: the plan is that the energy is isolated, proved dead, and kept dead until the work is done.

**On the ramp:** prove your tester before and after, every time. The thirty seconds of prove-test-prove is the cheapest insurance in the hangar — and the day it feels unnecessary is the day the habit matters most.

**Key terms:** *Electrostatic discharge (ESD)* — the sudden transfer of static charge between bodies at different potentials, capable of damaging or weakening electronic components. *ESD-protected area* — a workstation arranged with bonded surfaces, wrist straps and controlled materials so that static charge cannot accumulate or discharge through components. *Bonding* — the electrical interconnection of structure and components to keep them at the same potential and provide a path for static and fault currents. *Verification of absence of voltage* — the formal test, with a proved tester, confirming that a circuit is dead before work begins. *Insulated tool* — a tool with tested insulating covering rated for the voltage of the work, protecting the user if it contacts live parts.

**Licence bridge:** this sub-module is examined at **Level 3 for Categories A, B1 and B2, and Level 3 for B3** under Appendix I to Part-66, as amended by Regulation (EU) 2025/111 — a new sub-module, applicable since 13 February 2026. The Module 7 examination itself is held under Appendix II to Part-66 as follows: **Category A — 76 multiple-choice questions in 95 minutes; Category B1 — 80 questions in 100 minutes; Category B2 — 60 questions in 75 minutes; Category B3 — 80 questions in 100 minutes**, in every case at a pass mark of **75 percent** — **plus two essay questions, each of 20 minutes**, because **Module 7 is the only Part-66 module that kept essay questions** under the current examination standard. The Module 7 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Electric shock | The passage of current through the body, with effects from perception to burns and disturbance of the heart |
| Let-go threshold | The current level at which muscle contraction prevents the victim releasing a gripped conductor |
| Body resistance | The body's opposition to current flow, greatly reduced by wet or broken skin |
| Arc flash | The thermal event of an arc: intense heat and light causing burns without contact |
| Arc blast | The pressure wave and expelled molten material of an arc event |
| Stored energy | Energy remaining after supply removal, in capacitors, batteries and power electronics |
| Capacitor | A component storing electrical charge that can be delivered after power is off |
| Thermal runaway | A self-accelerating cell heating failure that cannot be switched off once started |
| Electrolyte | The corrosive chemical medium inside a battery |
| Venting | Release of gas from a cell under internal pressure, an early sign of battery failure |
| Quarantine | Isolation of a suspect battery away from service and combustible material |
| Electrostatic discharge | Sudden transfer of static charge, capable of damaging electronic components |
| Bonding | Interconnection of structure and components to equalise potential |
| Verification of absence of voltage | The formal prove-test-prove confirmation that a circuit is dead |
| Insulated tool | A tool with tested insulation rated for the voltage of the work |
