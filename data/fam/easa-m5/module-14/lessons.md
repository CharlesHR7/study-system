# EASA One · Module 5 — Module 14: 5.12 Electrostatic Sensitive Devices

*Sub-module 5.12 is the discipline that protects everything else in this module: electrostatic sensitive devices. The invisible spark, the equipotential rule, protected packaging and transport, and the human habits on which all of it depends.*

---

## Lesson 14.1 — The Invisible Spark: How Static Is Born and What It Does

**Electrostatic discharge (ESD)** begins with **triboelectric charging**: two materials touch and part — shoe and carpet, sleeve and seat, packaging and board — and one steals charge from the other. The human body, a respectable capacitor, accumulates kilovolts walking across a hangar floor in dry air: 10,000 V is unremarkable, and a discharge below about **3,000 V cannot even be felt** — yet a CMOS gate (5.5) can be wounded by a few tens of volts. The discharge event is a spark too small to see, delivering its energy in nanoseconds into structures measured in micrometres: it punctures gate oxides, melts junctions microscopically, and vaporises tracks.

The damage has two cruelties the syllabus insists on. It is **invisible** — the device carries no mark, and the board looks perfect. And it is often **latent**: the device works, passes its test, and fails weeks later from the weakened spot — the 'walking wounded' that return as repeat defects and poison reliability statistics. ESD is therefore not a handling preference but an airworthiness discipline, and the maintainer's body — the most mobile charge generator in the workshop — is its primary suspect.

**On the ramp:** you are the thunderstorm. Every ESD procedure in this sub-module is a way of making the most dangerous object in the room — the charged human — safe to touch the aircraft's most delicate parts.

**Key terms:** *Electrostatic discharge (ESD)* — The sudden flow of static electricity between objects at different potentials — the event that damages sensitive devices. *Triboelectric charging* — The generation of static charge by contact and separation of materials — walking, unwrapping, sliding. *Electrostatic sensitive device (ESDS)* — A component or assembly susceptible to damage by ESD — most semiconductor devices and the LRUs containing them. *Latent damage* — ESD damage that degrades a device without immediate failure, causing it to fail later in service.

---

## Lesson 14.2 — Protection: Bonding, Wrist Straps and the Equipotential Rule

All ESD protection reduces to one rule: **no potential difference, no discharge**. The defences arrange equality. The **wrist strap** — a conductive band with a **1 MΩ resistor** in its lead (the resistor limits current for the wearer's safety if a live voltage is touched) — bonds the technician to the work point. The **dissipative mat** gives the work a surface that drains charge slowly and safely. The aircraft or LRU is bonded to the same point, so hands, tools, board and box all sit at one potential: charge may exist, but it has nowhere to *go*, and it is the going that kills. **Ionisers** neutralise charge on insulating materials that cannot be bonded; **humidity** helps at the margins; neither replaces bonding.

The discipline is procedural: strap on and **tested** (the daily tester at the bench exists because straps fail silently), mat and bonds connected, packaging opened only at the protected station, boards handled by their edges, connectors never touched at the pins. An ESD-protected area (EPA) is marked, equipped and audited — and the aircraft on the line is treated as an EPA of one: bond yourself to the airframe before the LRU's connector is broken.

**On the ramp:** test the strap every time. A broken strap worn with confidence is worse than none — it retires your vigilance while protecting nothing.

**Key terms:** *Wrist strap* — A conductive band bonding the technician to the work point through a 1 MΩ safety resistor. *Equipotential bonding* — The connection of all conductive items at a work point to a single potential, so no discharge can occur between them. *Dissipative mat* — A work surface material that drains static charge slowly and safely to the bonding point. *ESD protected area (EPA)* — A marked, equipped area — bonded benches, flooring, straps, ionisation — where ESDS items may be handled.

---

## Lesson 14.3 — Packaging, Transport and the Life of a Board Outside the Aircraft

An ESDS item is at risk whenever it is out of its box, so its **packaging is protection**: **shielding bags** — the metallised, silvery bags whose conductive layer forms a Faraday cage around the contents — for transport and storage; conductive or dissipative boxes and totes inside the stores; pink antistatic foam and bags only as *cushioning within* a shielded package, never as the shield itself (the classic trap: antistatic is not shielding). Labels mark the sensitivity — the ESDS symbol, a hand in a triangle with a bar through it — and the stores system treats the marking as a handling instruction, not a decoration.

Transport extends the rule: a board carried across the hangar in a shielding bag, in a bonded technician's hand, is safe; the same board carried bare on a trolley, or posted in ordinary packaging, accumulates a history no one records and everyone pays for at the next repeat defect. Receiving inspection cannot detect ESD damage — the cruelty of the first lesson — so the package's integrity *is* the inspection: a shielding bag opened and resealed, a cap missing, a board in the wrong bag, are findings, not formalities.

**On the ramp:** the bag is part of the part. A serviceable board in unshielded packaging is an unknown board — quarantine it as you would any item whose history you cannot prove.

**Key terms:** *Shielding bag* — A metallised packaging bag whose conductive layer forms a Faraday cage protecting contents from ESD in transport and storage. *Faraday cage* — A conductive enclosure that excludes external electrostatic fields and discharges from its interior. *Antistatic (low-charging) material* — Material that generates little charge — cushioning only; it does not shield against external discharge. *ESDS symbol* — The standard marking (hand in triangle) identifying an item as electrostatic-sensitive and requiring protected handling.

---

## Lesson 14.4 — People, Clothing and Habits: The Human Side of 5.12

The AMC1 names **awareness of risks to personnel** as well as to components — the strap's resistor, the care around charged capacitors and CRT anodes (5.11) — and the rest of the human syllabus is habit. **Clothing**: synthetic fleeces and wool are charge generators; cotton and approved ESD garments are the uniform of the protected area. **Chairs, tools and materials** inside the EPA are dissipative or bonded; ordinary plastic — the charge champion — is banished from the bench: no ordinary bags, cups, tape or foam where boards are open. **Training** is the control that makes the others real: personnel who understand *why* follow the discipline when no one watches, which is the only time discipline matters.

The closing truth of the sub-module is statistical: ESD programmes fail by accumulation of small exemptions — the strap left off for 'one quick connector', the board carried bare 'just this once'. Each exemption is invisible and painless; their sum is a fleet's repeat-defect rate. The maintainer who internalises 5.12 becomes mildly unreasonable about it, and the reliability figures quietly improve around them.

**Licence bridge:** this module teaches **sub-module 5.12, Electrostatic Sensitive Devices**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** ESD discipline is measured in the exemptions you refuse. Nobody ever sees the failure you prevented — the repeat defect that never happened has no work order.

**Key terms:** *ESD garment* — Clothing designed to prevent charge generation and to shield the wearer's own clothing charge from sensitive items. *Charge-generating material* — Ordinary plastics and synthetic fabrics that readily acquire and hold static charge — excluded from protected areas.

---

## Module 14 Glossary

| Term | Meaning |
|---|---|
| Electrostatic discharge (ESD) | The sudden flow of static electricity between objects at different potentials — the event that damages sensitive devices. |
| Triboelectric charging | The generation of static charge by contact and separation of materials — walking, unwrapping, sliding. |
| Electrostatic sensitive device (ESDS) | A component or assembly susceptible to damage by ESD — most semiconductor devices and the LRUs containing them. |
| Latent damage | ESD damage that degrades a device without immediate failure, causing it to fail later in service. |
| Wrist strap | A conductive band bonding the technician to the work point through a 1 MΩ safety resistor. |
| Equipotential bonding | The connection of all conductive items at a work point to a single potential, so no discharge can occur between them. |
| Dissipative mat | A work surface material that drains static charge slowly and safely to the bonding point. |
| ESD protected area (EPA) | A marked, equipped area — bonded benches, flooring, straps, ionisation — where ESDS items may be handled. |
| Shielding bag | A metallised packaging bag whose conductive layer forms a Faraday cage protecting contents from ESD in transport and storage. |
| Faraday cage | A conductive enclosure that excludes external electrostatic fields and discharges from its interior. |
| Antistatic (low-charging) material | Material that generates little charge — cushioning only; it does not shield against external discharge. |
| ESDS symbol | The standard marking (hand in triangle) identifying an item as electrostatic-sensitive and requiring protected handling. |
| ESD garment | Clothing designed to prevent charge generation and to shield the wearer's own clothing charge from sensitive items. |
| Charge-generating material | Ordinary plastics and synthetic fabrics that readily acquire and hold static charge — excluded from protected areas. |
