# EASA One · Module 5 — Module 16: 5.14 Electromagnetic Environment

*Sub-module 5.14 is the weather the avionics live in: the electromagnetic environment. HIRF and lightning, the coupling paths by which the outside gets in, the faults that follow, and the maintainer's duty to preserve the design's immunity.*

---

## Lesson 16.1 — HIRF and Lightning: The Sky's Electromagnetic Weather

The electromagnetic environment is the weather avionics live in. Two phenomena dominate the syllabus. **HIRF — high-intensity radiated fields**: the radio-frequency energy of the world's transmitters — radars, broadcast stations, satellite uplinks — in which the aircraft flies, fields strong enough to induce currents in its wiring and upset or damage unprotected electronics. **Lightning**: the direct strike — tens to hundreds of kiloamperes attaching to the airframe — and its **indirect effects**: the strike's energy coupling into wiring looms as transients that travel to every connected box. An aircraft is struck, on average, about once a year in airline service; it is a normal event the design expects, not an emergency it hopes to avoid.

Protection is layered into the aircraft's bones: the metal airframe as a **Faraday cage** and current path, bonding that keeps the structure one conductor, shielded cables whose screens carry induced currents away, surge protection at box interfaces, and equipment qualified to **HIRF and lightning test levels** (the DO-160 environment sections) proportioned to the criticality of its function. The maintainer's part is preserving the layers: a shield left unbonded, a bonding strap corroded, a connector backshell loose — each is a hole in the cage with a part number.

**On the ramp:** every shield termination and bonding strap is lightning protection with a torque value. The storm does not read your deferral — it tests the installation as found.

**Key terms:** *HIRF* — High-intensity radiated fields: strong external radio-frequency fields that can induce currents in aircraft wiring and upset electronic systems. *Lightning indirect effects* — The transients induced in aircraft wiring by a lightning strike's currents and fields, as distinct from the strike's direct attachment damage. *Bonding (electrical)* — The low-resistance interconnection of structure and equipment ensuring current paths and equal potentials, fundamental to lightning and HIRF protection. *DO-160* — The environmental test standard for airborne equipment, including its HIRF and lightning (Section 22) qualification tests.

---

## Lesson 16.2 — How the Environment Gets In: Coupling Paths

Energy from outside reaches electronics by four roads, and naming them is the diagnostic skill. **Conducted**: along wires — power lines and signal looms carry transients straight to pins. **Inductive/capacitive coupling**: a loom running beside a struck or noisy run picks up its neighbour's energy — the reason looms are segregated and shields earthed as drawn. **Radiated**: fields entering through apertures — windows, composite panels, seams — onto internal wiring or boards. **Electrostatic discharge in flight**: precipitation static and its corona discharges, whose noise once plagued radios and whose control (static wicks, conductive coatings) is the airframe's quiet housekeeping.

<img src="/figures/originals/flyweight-contacts-fig4-36-easa-m5-16-2.jpg" alt="Flyweight contacts body, releasing impulse coupling to spin" width="720" loading="lazy" decoding="async">

*Figure — Flyweight contacts body, releasing impulse coupling to spin — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-36 (U.S. Government work, public domain).*


<img src="/figures/originals/impulse-coupling-fig4-33-easa-m5-16-2.jpg" alt="Parts of an impulse coupling" width="720" loading="lazy" decoding="async">

*Figure — Parts of an impulse coupling — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-33 (U.S. Government work, public domain).*


<img src="/figures/originals/impulse-coupling-fig4-34-easa-m5-16-2.jpg" alt="Impulse coupling on a magneto" width="720" loading="lazy" decoding="async">

*Figure — Impulse coupling on a magneto — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-34 (U.S. Government work, public domain).*


Design answers each road: **shielding** against radiated and coupled energy, **filtering and surge suppression** at the conducted door, **segregation** of looms by sensitivity, **composite airframes'** embedded conductive mesh restoring the cage that carbon fibre alone does not provide. Maintenance preserves each answer or silently repeals it — the shield drain left off, the loom re-routed against its segregation, the mesh repair made without its conductive layer. The environment notices every repeal, on its own schedule.

**On the ramp:** re-route nothing casually. A loom's path is an EMC design decision; the 'neater' route you invent may marry a victim loom to a lightning path for the life of the aircraft.

**Key terms:** *Coupling* — The transfer of electromagnetic energy from a source to a victim circuit — conducted, inductive, capacitive or radiated. *Shielding (cable)* — A conductive screen around cables, bonded to structure, that intercepts coupled energy and returns it without entering the signal conductors. *Segregation (looms)* — The designed separation of wiring by category and sensitivity, preventing coupling between sources and victims. *Static wick* — A discharge point fitted to trailing edges that bleeds precipitation static quietly into the air, preventing noisy corona discharge.


---

## Lesson 16.3 — Faults Following Lightning and HIRF: Inspection and Evidence

The AMC1's operational demand: knowledge of **the faults that follow** lightning strikes and HIRF exposure, and the inspections they trigger. After a reported strike, the maintenance programme prescribes a **lightning strike inspection**: the airframe examined for attachment damage — burnt, pitted or melted skin, damaged wicks and antennas, compass and bonding checks — and the systems for the indirect harvest: tripped protection, damaged interfaces, and the latent wounded among the LRUs, found by the specified functional tests and BITE interrogation. The strike's entry and exit points tell the current's road; the systems along that road get the attention.

HIRF's harvest is subtler: upsets without damage — resets (5.6(b)'s watchdogs earning their keep), frozen displays, spurious warnings in the vicinity of powerful transmitters — events that clear and leave only BITE entries and crew reports. Their pattern is geographical and temporal: same place, same phase, same system. The maintainer who correlates reports with places — a particular radar, a particular approach — is doing EMC diagnosis with a map, and the answer is usually shielding or bonding degradation that lowered the aircraft's immunity below its qualified level.

**On the ramp:** correlate before you replace. Three identical upsets at the same airfield are not three faulty boxes — they are one environment and one aircraft whose immunity has thinned.

**Key terms:** *Lightning strike inspection* — The prescribed post-strike examination of airframe and systems for direct damage and indirect (transient) effects. *Upset* — A temporary malfunction of an electronic system caused by electromagnetic energy, without permanent damage — resets, freezes, spurious warnings. *Immunity* — A system's ability to withstand its electromagnetic environment without upset or damage — its qualified level.

---

## Lesson 16.4 — The Maintainer's EMC Duties: Preserving the Design

The sub-module closes where it must: the design's immunity is only as good as its last maintenance. The duties are concrete: **bonding** restored and measured where the manual requires (milliohm values are specifications, not trivia); **shields** terminated as drawn — 360° backshell bonds where specified, pigtails only where allowed, because a pigtail is an inductor at lightning frequencies; **connector backshells and access panels** refitted with their conductive gaskets and correct fasteners — a panel on plastic washers is a hole in the cage; **repairs** to composite structure including their conductive layers; and **modifications** assessed for EMC, because every new wire is a new antenna the original qualification never met.

None of this announces itself when omitted. The aircraft flies, the systems pass, and the debt waits for the storm or the radar that collects it — which is why 5.14 sits in the licence: the certifying maintainer is the last engineer the electromagnetic environment negotiates with, and it does not negotiate.

**Licence bridge:** this module teaches **sub-module 5.14, Electromagnetic Environment**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** the storm tests the aircraft as you left it, not as the designer drew it. Every bonding strap and backshell on your work pack is a clause of the lightning contract — sign only for the ones you actually restored.

**Key terms:** *Backshell* — The connector's rear fitting through which cable shields are bonded — its termination quality sets the shield's effectiveness. *Pigtail* — A short wire used to connect a shield to ground; convenient but inductive, and restricted where high-frequency performance matters. *Conductive gasket* — The gasket material that maintains electrical continuity across a panel or door joint, preserving the Faraday cage.

---

## Module 16 Glossary

| Term | Meaning |
|---|---|
| HIRF | High-intensity radiated fields: strong external radio-frequency fields that can induce currents in aircraft wiring and upset electronic systems. |
| Lightning indirect effects | The transients induced in aircraft wiring by a lightning strike's currents and fields, as distinct from the strike's direct attachment damage. |
| Bonding (electrical) | The low-resistance interconnection of structure and equipment ensuring current paths and equal potentials, fundamental to lightning and HIRF protection. |
| DO-160 | The environmental test standard for airborne equipment, including its HIRF and lightning (Section 22) qualification tests. |
| Coupling | The transfer of electromagnetic energy from a source to a victim circuit — conducted, inductive, capacitive or radiated. |
| Shielding (cable) | A conductive screen around cables, bonded to structure, that intercepts coupled energy and returns it without entering the signal conductors. |
| Segregation (looms) | The designed separation of wiring by category and sensitivity, preventing coupling between sources and victims. |
| Static wick | A discharge point fitted to trailing edges that bleeds precipitation static quietly into the air, preventing noisy corona discharge. |
| Lightning strike inspection | The prescribed post-strike examination of airframe and systems for direct damage and indirect (transient) effects. |
| Upset | A temporary malfunction of an electronic system caused by electromagnetic energy, without permanent damage — resets, freezes, spurious warnings. |
| Immunity | A system's ability to withstand its electromagnetic environment without upset or damage — its qualified level. |
| Backshell | The connector's rear fitting through which cable shields are bonded — its termination quality sets the shield's effectiveness. |
| Pigtail | A short wire used to connect a shield to ground; convenient but inductive, and restricted where high-frequency performance matters. |
| Conductive gasket | The gasket material that maintains electrical continuity across a panel or door joint, preserving the Faraday cage. |
