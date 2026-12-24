# EASA One · Module 7 — Module 07: 7.7 Electrical Wiring Interconnection System (EWIS)

*Sub-module 7.7 covers the aircraft's electrical wiring as a system in its own right: the Electrical Wiring Interconnection System, EWIS. Its topics run from continuity, insulation and bonding techniques and testing, through crimp tools and the testing of crimp joints, connector pin removal and insertion, and coaxial cables, to wire types, inspection criteria and damage tolerance. It continues with wiring protection — looming, loom support, clamping and protective sleeving including heat shrink, and shielding — the principles of HIRF protection, and closes with the soldering of electrical wires and the EWIS standards for installation, inspection, repair, maintenance and cleanliness.*

---

## Lesson 7.1 — Continuity, Insulation and Bonding: Techniques and Testing

Three electrical virtues decide whether a wiring installation can be trusted: every conductor must carry its circuit without interruption, every conductor must be separated from every other, and the structure must hold the whole installation at one safe potential. The syllabus names them as **continuity, insulation and bonding**, each with its techniques and its testing, and this lesson takes them in turn.

**Continuity** is the unbroken path. A conductor that is corroded inside its insulation, nicked at a crimp, or hanging by two strands of seven may pass a casual look and fail under load, heat or vibration. Continuity is tested with the circuit isolated and de-energised, using a low-resistance measurement — a multimeter on its resistance or continuity range for simple checks, and a **low-resistance ohmmeter** (a milliohm measurement, often a four-wire measurement) where the data demands an accurate value, as on bonding paths. The discipline around the test matters as much as the instrument: prove the meter, isolate the circuit from parallel paths that would flatter the reading, and record values where the task requires them. A buzzer that sounds is evidence of a path; it is not a measurement of its quality.

**Insulation** is the separation. Wire insulation keeps conductors from each other, from structure and from the environment, and its failure — chafing, heat damage, fluid attack, cracking with age — is the root of shorts, arcs and the EWIS events this sub-module exists to prevent. Insulation condition is judged first by inspection, against the criteria of Lesson 7.3, and where testing is required, by **insulation resistance measurement** with the test voltage and limits the approved data specifies — performed only on circuits cleared for it, since test voltages that insulation shrugs off can damage connected electronic equipment. The rule is absolute: the insulation test is applied as the data directs, to the equipment the data permits, and never as a general curiosity with a high-voltage tester.

**Bonding** is the equalising of potential. Bonding straps and jumpers connect structure, components and systems so that fault currents have a deliberate low-resistance path, lightning energy is conducted without sparking across joints, static cannot accumulate to a discharge, and electrical systems have the return paths their design assumes. A bonding connection is a piece of engineering, not a wire thrown between two bolts: clean metal-to-metal contact, correct hardware, protection against corrosion after assembly, and a **measured resistance within the limit the data states** — verified with the low-resistance measurement described above, because a strap that looks sound can be insulated by paint, sealant or corrosion at exactly the interface that matters.

Together the three form the EWIS technician's first diagnostic triangle: a circuit misbehaving is a continuity fault, an insulation fault or a bonding fault until the tests say otherwise, and the tests are done in that order — path, separation, potential — with the circuit safe before hands or instruments touch it.

**On the ramp:** clean the bonding interface to bright metal, assemble it correctly, then measure it. A bonding strap you have not measured is a hope with two bolts in it.

**Key terms:** *Continuity* — the unbroken electrical path through a conductor or circuit, verified by resistance measurement. *Insulation resistance* — the resistance between a conductor and other conductors or structure, measuring the separating quality of its insulation. *Bonding* — the interconnection of structure and components to equalise potential and provide paths for fault, lightning and static currents. *Low-resistance ohmmeter* — an instrument measuring very small resistances accurately, used for bonding and continuity checks. *Bonding strap* — a conductor fitted between components or structure to maintain the bonding path.

<img 

<img src="/figures/originals/bolt-nut-fig9-146-easa-m7-7-1.jpg" alt="Bolt and nut bonding or grounding to flat surface" width="720" loading="lazy" decoding="async">

*Figure — Bolt and nut bonding or grounding to flat surface — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-146 (U.S. Government work, public domain).*
src="/figures/originals/bonding-jumpers-fig9-145-easa-m7-7-1.jpg" alt="Bonding jumpers" width="720" loading="lazy" decoding="async">

*Figure — Bonding jumpers — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-145 (U.S. Government work, public domain).*


---

## Lesson 7.2 — Crimp Tools and Crimp Joints

Most electrical connections on a modern aircraft are not soldered or screwed; they are **crimped** — the conductor is locked into the terminal by controlled deformation of the terminal barrel around it, forming a joint that is electrically sound and mechanically strong without heat. The crimp is the most repeated joint in EWIS and the most dependent on tooling discipline, which is why the syllabus names crimp tools and the testing of crimp joints as a topic of their own.

The tools divide by the force they apply and the work they suit. **Hand crimp tools** cover the smaller terminals and contacts; the proper ones are **ratchet tools that will not release until the crimp cycle is complete**, so a half-made crimp cannot be withdrawn and mistaken for a finished one. **Hydraulic tools** — hand-pumped or powered — apply the force the larger power terminals and lugs demand. Between tool and terminal stands the matching system: each terminal is crimped with the **tool and die or positioner specified for it**, set to the gauge for the wire size in use. A crimp made with the wrong die may look closed and be a tube of loose strands; the specification exists because appearance cannot judge a crimp — which is why the tools themselves are **calibrated and verified with gauges** at the intervals the organisation's procedures set, and a tool that fails its gauge check leaves service, with its recent work suspect.

Making the joint is a sequence, not a squeeze. Select the terminal for the wire — the barrel sized to the conductor, the insulation grip to the insulation. Strip the wire to the specified length **without nicking or cutting strands**; a nicked strand is a strand already failed, and the joint's strength and current rating are calculated on whole conductors. Insert the conductor fully — visible in the inspection hole or at the barrel end where the design provides one — position the terminal in the correct die, and complete the full crimp cycle. The finished joint is inspected: correct indent form and position, conductor brush or end condition as specified, insulation gripped but not pierced, no cracked barrel, no stray strands outside it.

Then comes the syllabus's second half: **testing of crimp joints**. Beyond visual inspection, crimp quality is proved by **pull testing** — sample joints, and joints where the data requires it, are pulled to the specified tensile value for that wire and terminal; a joint that parts below the value condemns the tool setting, the terminal batch or the technique, and the cause is found before production continues. In manufacture and repair organisations, crimp cross-sections and production samples extend the same logic. The principle for the line technician is simpler and absolute: **a crimp is a process with evidence — the right tool, in calibration, the right die, the full cycle, the inspection — and where any element of the evidence is missing, the joint is remade, not believed**.

**On the ramp:** if you cannot name the tool, die and setting that made a crimp, you are looking at an unknown joint. Unknown joints get cut off and remade — wire is cheaper than the defect a bad crimp becomes at altitude.

**Key terms:** *Crimping* — forming an electrical joint by controlled deformation of a terminal barrel around a conductor. *Ratchet crimp tool* — a hand tool that cannot release until the full crimp cycle is completed. *Hydraulic crimp tool* — a tool applying crimping force hydraulically, for large terminals and lugs. *Pull test* — a tensile test of a crimped joint to the specified value, proving its mechanical strength. *Positioner* — the tool part that locates a contact correctly in the crimp tool for the wire size in use.

<img src="/figures/originals/crimping-pliers-fig9-156-easa-m7-7-2.jpg" alt="Crimping pliers" width="720" loading="lazy" decoding="async">

*Figure — Crimping pliers — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-156 (U.S. Government work, public domain).*


---

## Lesson 7.3 — Connectors, Coaxial Cables and Wire Types

This lesson gathers the components the circuits are built from: the connectors that join them, the coaxial cables that carry their signals, and the wire types themselves, with the inspection criteria and damage tolerance by which all of them are judged.

**Connectors** are the deliberate breaks in EWIS — the points where systems are separated for maintenance — and their pins and sockets are serviced with the same discipline as any other joint. **Pin removal and insertion** is done with the **correct extraction tool for that connector and contact size**: the tool releases the contact's locking feature from the front or rear as the connector's design dictates, and the contact is withdrawn by its wire, never levered or forced. A contact forced past its lock damages the connector's retention for every contact that follows. Insertion is complete only when the contact is seated and proved — the gentle **tug test** on the wire confirms the lock has engaged — and a contact that will not lock is a defect to be investigated, not a problem to be glued. Unused positions are sealed with the specified sealing plugs, connector backshells and strain reliefs are refitted as designed, and the whole connector is left able to keep its environment out.

**Coaxial cables** carry radio-frequency signals and are built as a system in themselves: centre conductor, dielectric, braided or foil shield and jacket, of controlled dimensions that set the cable's electrical character. Their installation precautions follow from that construction. **Do not kink, crush or bend a coax beyond its minimum bend radius**; do not let terminations hang by the cable; support it as the data directs. A crushed coax may carry a signal today and lie about the antenna system tomorrow. Testing is by the methods the data specifies for the installation — continuity and insulation checks as a minimum, and RF performance testing with the proper equipment where the system requires it. A coax termination is a crimped or clamped piece of precision, made with its own specified tooling, and judged by the same rule as Lesson 7.2: right tool, full process, inspected result.

**Wire types** are specified by their conductor, their insulation system and their rating — temperature, voltage, abrasion and fluid resistance, smoke and toxicity behaviour — and the aircraft's wiring data identifies the type for every run. Replacement wire is the **same type and gauge the data specifies**; a wire of equal thickness in a lesser insulation is not a substitute but a modification nobody approved. Inspection criteria and **damage tolerance** complete the lesson: the wiring data states what damage is acceptable — the depth of insulation scuffing, the number of broken strands, the condition of the jacket — and what demands repair or replacement. The technician inspects against those criteria, in good light, with the loom opened where the criteria require, and judges by the book: **damage within tolerance is recorded and monitored; damage beyond it is repaired by an approved scheme or the wire is replaced**. Opinion does not widen a tolerance.

**On the ramp:** extraction tools are connector-specific for a reason. If the pin is fighting you, you have the wrong tool or the wrong technique — force only ever wins against the connector.

**Key terms:** *Extraction tool* — the connector-specific tool that releases a contact's lock for removal without damage. *Tug test* — a gentle pull on a wire after insertion to prove the contact has locked in the connector. *Coaxial cable* — a cable of centre conductor, dielectric, shield and jacket, of controlled dimensions, carrying radio-frequency signals. *Minimum bend radius* — the smallest radius to which a cable may be bent without damage to its construction or performance. *Damage tolerance* — the approved limits within which wiring damage may remain in service, beyond which repair or replacement is required.

<img 

<img src="/figures/originals/safety-wiring-fig7-73-easa-m7-7-3.jpg" alt="Safety wiring attachment for plug connectors" width="720" loading="lazy" decoding="async">

*Figure — Safety wiring attachment for plug connectors — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 7-73 (U.S. Government work, public domain).*
src="/figures/originals/coaxial-cable-fig11-94-easa-m7-7-3.jpg" alt="Coaxial cable is used as the transmission line between an antenna and its transmitters and/or receiver" width="720" loading="lazy" decoding="async">

*Figure — Coaxial cable is used as the transmission line between an antenna and its transmitters and/or receiver — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 11-94 (U.S. Government work, public domain).*


---

## Lesson 7.4 — Wiring Protection, HIRF and Soldering Standards

The final lesson protects what the first three built. Wire survives in an aircraft only if it is defended against the aircraft: against chafing, heat, fluids, vibration and the electromagnetic environment — and the syllabus closes EWIS with the means of that defence, the principles of **HIRF protection**, and the standards for soldering and for EWIS work as a whole.


<img src="/figures/originals/ewis-fig11-9a-easa-m7-7-4.jpg" alt="Wire-bundle slack between supports: half an inch of deflection at most, under normal hand pressure" width="720" loading="lazy" decoding="async">

*Figure — Wire-bundle slack between supports: half an inch of deflection at most, under normal hand pressure — the original figure from FAA AC 43.13-1B, Acceptable Methods, Techniques, and Practices, Figure 11-9a (U.S. Government work, public domain).*


**Wiring protection** begins with **looming**: wires run together in looms, routed along defined paths, separated from structure edges, fluid lines and each other where the segregation rules require, and kept clear of moving controls and hot zones. **Loom support and clamping** hold the loom at the intervals the data specifies, with clamps of the correct size — cushioned where the standard requires — so the loom is supported without being crushed, and cannot sag onto structure or fret against it. At every edge the loom might touch, protection is fitted: grommets, edging and **protective sleeving**, including **heat-shrink sleeving**, which serves double duty — insulating and sealing splices and terminations, identifying wires, and armouring short runs against abrasion. Sleeving is applied to the specified overlap and shrunk fully; a loose sleeve is a chafe point wearing a disguise. The governing enemy is **chafing**: vibration turns every contact between wire and structure into a slow saw, and nearly every EWIS protection rule is, at root, an anti-chafing rule.

**Shielding** is protection of a different kind: a conductive screen around a wire or loom, terminated as the data directs, that keeps interference out of sensitive circuits and emissions in. Shields only work as designed — their terminations, usually to structure or to connector backshells, are part of the circuit, and a shield left floating or terminated casually is decoration. Shielding is one element of **HIRF protection**: the defence of the aircraft's electrical systems against **high-intensity radiated fields** — the powerful external transmitters whose energy can couple into wiring and disturb the electronic systems the aircraft depends on. The HIRF principles the technician must hold are that protection is a **system property**: it lives in the shielding, the bonding of Lesson 7.1, the integrity of connector shells, gaskets and apertures, and the correct installation of every part of it — and it is destroyed by small neglects: a missing bonding strap, a shield terminated on a pigtail longer than the design allows, a panel refitted without its conductive gasket. EWIS work on a HIRF-protected aircraft is therefore never "only wiring"; every refit restores, or fails to restore, the aircraft's electromagnetic armour.

**Soldering** remains a standard skill where the data calls for it: a sound joint needs clean, tinned surfaces, the correct solder and iron for the work, heat applied to the joint and not merely to the solder, a bright, fully flowed fillet, and no movement while the joint sets — and it is avoided where vibration makes a soldered joint's stiffness a fatigue risk, which is why crimping rules most of the aircraft. The lesson, and the sub-module, close with the **standards that govern all EWIS work**: installation, inspection, repair and maintenance are performed to the aircraft's wiring diagram manual and the standard practices it invokes, and **cleanliness** is a standard in its own right — metal filings, wire clippings and swarf left in a loom or a bay are conductors waiting for a vibration pattern to connect them. The EWIS technician leaves the bay as he would wish to find it: clean, supported, protected, and proved.

**On the ramp:** finish every wiring job with the cleanliness check — clippings out, filings out, tools counted. More EWIS defects are left behind by the last job than are created by the aircraft.

**Key terms:** *Loom* — a bundle of wires routed and supported together along a defined path. *Heat-shrink sleeving* — protective sleeving that contracts on heating to insulate, seal and protect splices, terminations and wire runs. *Shielding* — a conductive screen around wires, terminated as designed, keeping interference out of or inside the screened circuit. *HIRF* — high-intensity radiated fields: powerful external electromagnetic energy against which the aircraft's systems are protected as a system. *Chafing* — wear of insulation or structure by rubbing under vibration, the principal enemy wiring protection exists to prevent.

**Licence bridge:** this sub-module is examined at **Level 1 for Category A, Level 3 for Categories B1 and B2, and Level 3 for B3** under Appendix I to Part-66. The Module 7 examination itself is held under Appendix II to Part-66 as follows: **Category A — 76 multiple-choice questions in 95 minutes; Category B1 — 80 questions in 100 minutes; Category B2 — 60 questions in 75 minutes; Category B3 — 80 questions in 100 minutes**, in every case at a pass mark of **75 percent** — **plus two essay questions, each of 20 minutes**, because **Module 7 is the only Part-66 module that kept essay questions** under the current examination standard. The Module 7 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 7 Glossary

| Term | Meaning |
|---|---|
| EWIS | The Electrical Wiring Interconnection System: the aircraft's wiring, connectors and associated components treated as one system |
| Continuity | The unbroken electrical path through a conductor, verified by resistance measurement |
| Insulation resistance | The resistance measuring how well insulation separates a conductor from others and from structure |
| Bonding | Interconnection of structure and components to equalise potential and carry fault, lightning and static currents |
| Crimping | Forming a joint by controlled deformation of a terminal barrel around a conductor |
| Pull test | A tensile test proving a crimped joint meets its specified strength |
| Extraction tool | The connector-specific tool releasing a contact's lock for removal |
| Coaxial cable | A controlled-dimension cable of conductor, dielectric, shield and jacket carrying RF signals |
| Minimum bend radius | The smallest radius a cable may be bent to without damage |
| Damage tolerance | The approved limits within which wiring damage may remain in service |
| Loom | A bundle of wires routed and supported together |
| Heat-shrink sleeving | Sleeving contracted by heat to insulate, seal and protect wiring |
| Shielding | A conductive screen around wires keeping interference out or in |
| HIRF | High-intensity radiated fields, against which aircraft systems are protected as a system |
| Chafing | Wear by rubbing under vibration, the principal enemy of wiring |
