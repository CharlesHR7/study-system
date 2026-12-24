# EASA One · Module 4 — Module 07: 4.2 Printed Circuit Boards

*Sub-module 4.2 is the board itself — description and use of printed circuit boards, at level 1 for B1/B3 and level 2 for B2. Everything in 4.1 lives on one of these; the board is not packaging but a component in its own right, with materials, construction and failure modes of its own.*

---

## Lesson 7.1 — What a Printed Circuit Board Is

A **printed circuit board (PCB)** is a flat insulating board carrying a pattern of copper **tracks** that connect the components mounted on it. The 'printed' is historical: the track pattern is produced by printing (or imaging) a resist onto copper-clad board and etching away the unwanted copper, leaving the circuit as metal geography. One pattern replaces a rat's nest of point-to-point wiring with something repeatable, inspectable and light — the three virtues aviation demanded as electronics multiplied.

The board does three jobs at once. **Mechanically**, it holds every component in a fixed relationship, against vibration. **Electrically**, its tracks are the circuit — with resistance, and at speed, inductance and capacitance of their own. **Thermally**, its copper spreads heat from hot devices. A board is therefore specified like a component: material, thickness, copper weight, finish — and it fails like one: cracked, delaminated, burnt and corroded boards fill the reject bins of every avionics shop.

Boards are identified as assemblies in their own right — part numbers, modification states, conformal coatings. The description and use the syllabus asks for begins here: a PCB is the circuit's skeleton and skin in one, and the technician who treats it as a mere mounting plate will eventually break a circuit while 'just changing a component'.

**On the ramp:** support the board, always. Most board cracks are born at the bench — a board flexed against a stubborn connector or a component lead — not in the air. The fracture you make today is the intermittent fault someone chases next month.

**Key terms:** *Printed circuit board (PCB)* — An insulating board carrying a printed/etched pattern of copper tracks that interconnect mounted components. *Track (trace)* — A copper conductor formed on the board's surface, connecting component pads. *Etching* — The chemical removal of unwanted copper from a clad board, leaving the track pattern. *Conformal coating* — A protective film applied over an assembled board against moisture, dust and contamination.

---

## Lesson 7.2 — Construction: Substrates, Tracks and Layers

The classic substrate is **FR-4**: woven glass fibre in epoxy resin, flame-retardant, clad with copper foil. On a **single-sided** board the copper lives on one face; **double-sided** boards carry it on both, joined through the holes by plated barrels — **through-hole** construction, where component leads pass through and solder in plated holes that also connect the faces. **Multilayer** boards stack etched inner layers between the outer ones — four, six, ten or more copper layers — letting dense circuits route in three dimensions, with whole inner layers often dedicated as ground and power planes.

The anatomy has names the bench uses daily: **pads** (the copper lands components solder to), **vias** (small plated holes that only connect layers), the **solder mask** (the green — or any colour — lacquer that insulates tracks and confines solder), and the **silk-screen** (the printed legends naming components and references). Copper **weight** (thickness) sets current capacity and is specified in ounces per square foot; track width follows from the current it must carry and the heating allowed.

Construction decides repairability. A lifted pad on a single-sided board is a nuisance; a cracked inner layer of a multilayer board is invisible and fatal, announcing itself only as an intermittent open that no surface inspection finds. That is why board-level repair is bounded by the approved data: the deeper the construction, the more the honest repair is replacement.

**On the ramp:** heat is the enemy of the pad: a soldering iron left a second too long lifts the land and tears the track's only anchor. Temperature-controlled irons and the minimum dwell that flows the joint are board-preservation skills, not niceties.

**Key terms:** *FR-4* — The standard PCB substrate: glass-fibre reinforced epoxy resin, flame retardant, copper-clad. *Multilayer board* — A PCB with etched copper layers stacked inside the board as well as on its surfaces, interconnected by plated holes. *Via* — A small plated hole whose purpose is to connect tracks on different layers. *Solder mask* — The insulating lacquer coating a board, exposing only the pads, which confines solder and protects tracks.

---

## Lesson 7.3 — Components on the Board: Through-Hole and Surface Mount

Two mounting generations share the modern board. **Through-hole** components pass their leads through plated holes and are soldered on the far side — mechanically strong, easy to probe and to replace, and still the choice for connectors, heavy parts and high-power devices. **Surface-mount** components (SMD) sit on pads on the same face, held by solder paste reflowed in an oven: far smaller, mountable on both faces, placed by machine at speed — and correspondingly harder to probe, to rework and to identify, their values often coded in digits or not marked at all.

<img src="/figures/originals/premarked-lacing-fig3-25-easa-m4-7-3.jpg" alt="A premarked location for a lacing hole, which is punched through the fabric with a pencil" width="720" loading="lazy" decoding="async">

*Figure — A premarked location for a lacing hole, which is punched through the fabric with a pencil — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 3-25 (U.S. Government work, public domain).*


Soldering is the joint's whole story. A good joint is wetted — solder flowed onto pad and lead, bright and concave; a **dry (cold) joint** is grainy and dull, a connection in appearance only, and the classic source of intermittents. **Solder bridges** short adjacent pads; insufficient solder starves the joint mechanically. The board's enemies at rework are heat and force: pads lift, barrels crack, and an SMD removed carelessly takes its pads with it.

Identification discipline closes the lesson: components are located by **reference designators** (R12, C7, Q3, U2) silk-screened on the board and used by the schematic and the manual alike. Work is specified by designator, not by 'the small black one near the edge' — and a board returned with components in each other's places is a board whose designators were not read.

**On the ramp:** photograph or sketch the board before rework, designators visible. Memory is not a configuration record, and the second hour of a repair is a bad time to discover which way round the unmarked SMD came off.

**Key terms:** *Through-hole mounting* — Mounting in which component leads pass through plated holes in the board and are soldered on the opposite face. *Surface-mount device (SMD)* — A component mounted directly on surface pads, without leads through the board. *Dry joint* — A defective soldered joint that appears connected but makes poor or intermittent contact; dull and grainy in appearance. *Reference designator* — The code (R, C, Q, U + number) identifying a component's position on the board and in the schematic.


---

## Lesson 7.4 — Boards in Service: Handling, Inspection and Repair Discipline

Boards live hard lives: vibration, thermal cycling, moisture seeking every uncoated edge, and the hands of technicians. **Electrostatic discharge** is the handling hazard — many board devices are ESD-sensitive, and the discharge a person cannot feel can wound a device that fails weeks later; hence the wrist straps, dissipative mats and shielding bags of the ESD discipline that Module 5 develops. A board carried bare-handed across a hangar in winter is a board being gambled with.

**Inspection** reads the board like a document: discoloration tells of heat, white or green deposits of corrosion and electrolyte, cracked solder rings around heavy components of vibration, bulged capacitors of internal pressure and age, and lifted or repaired tracks of previous lives. Conformal coating protects the board but also hides it — inspection and repair through coating follow the approved data, and coating removed is coating replaced.

The discipline that binds it: board repair is bounded work. Approved data defines what may be repaired — a track bridged by a wire link where permitted, a component replaced like-for-like — and what may not. Beyond the boundary, the board is exchanged. That boundary is not a lack of skill; it is the recognition that a multilayer, coated, flight-critical assembly carries more than any bench can re-prove after an unauthorised excursion inside it.

**Licence bridge:** this module teaches **sub-module 4.2, Printed circuit boards**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — level 1; Category B3 — level 1; Category B2 and B2L — level 2**. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** ESD damage is the perfect latent defect: no mark, no immediate failure, a comeback in three weeks. The strap feels like ritual until you price the alternative — then it feels like what it is, the cheapest insurance in the shop.

**Key terms:** *Electrostatic discharge (ESD)* — The sudden flow of static electricity between objects, capable of damaging sensitive electronic devices, often latently. *Conformal coating (service)* — The protective film over an assembled board; its removal and replacement during repair follow approved data. *Latent defect* — Damage that does not cause immediate failure but shortens the device's life or causes later intermittent failure. *Board-level repair* — Repair limited to the board as an assembly — components and permitted track repairs — within approved data.

---

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Printed circuit board (PCB) | An insulating board carrying a printed/etched pattern of copper tracks that interconnect mounted components. |
| Track (trace) | A copper conductor formed on the board's surface, connecting component pads. |
| Etching | The chemical removal of unwanted copper from a clad board, leaving the track pattern. |
| Conformal coating | A protective film applied over an assembled board against moisture, dust and contamination. |
| FR-4 | The standard PCB substrate: glass-fibre reinforced epoxy resin, flame retardant, copper-clad. |
| Multilayer board | A PCB with etched copper layers stacked inside the board as well as on its surfaces, interconnected by plated holes. |
| Via | A small plated hole whose purpose is to connect tracks on different layers. |
| Solder mask | The insulating lacquer coating a board, exposing only the pads, which confines solder and protects tracks. |
| Through-hole mounting | Mounting in which component leads pass through plated holes in the board and are soldered on the opposite face. |
| Surface-mount device (SMD) | A component mounted directly on surface pads, without leads through the board. |
| Dry joint | A defective soldered joint that appears connected but makes poor or intermittent contact; dull and grainy in appearance. |
| Reference designator | The code (R, C, Q, U + number) identifying a component's position on the board and in the schematic. |
| Electrostatic discharge (ESD) | The sudden flow of static electricity between objects, capable of damaging sensitive electronic devices, often latently. |
| Conformal coating (service) | The protective film over an assembled board; its removal and replacement during repair follow approved data. |
| Latent defect | Damage that does not cause immediate failure but shortens the device's life or causes later intermittent failure. |
| Board-level repair | Repair limited to the board as an assembly — components and permitted track repairs — within approved data. |
