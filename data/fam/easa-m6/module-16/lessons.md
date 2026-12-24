# EASA One · Module 6 — Module 16: 6.11 Electrical Cables and Connectors

*Sub-module 6.11 turns from the cables that move control surfaces to the cables that move current. It covers the types, construction and characteristics of aircraft electrical cables; high-tension and coaxial cables; crimping; and the connector family — types, pins, plugs, sockets, insulators, current and voltage rating, coupling and identification codes. Wiring is the aircraft's nervous system, and like the control cables of the previous sub-module, it fails at its terminations, its bends and its contact points far more often than in its straight runs. The materials knowledge in this sub-module is what lets a technician choose, make and judge a connection that will carry its current, in its environment, for the life of the aircraft.*

---

## Lesson 16.1 — Cable Types, Construction and Characteristics

An aircraft electrical cable is three things in one part: a **conductor** to carry the current, **insulation** to contain it, and — in many types — protective covering against the environment the cable lives in. Each layer is a materials decision, and the syllabus asks for types, construction and characteristics because the wrong layer, in the wrong place, is a failure waiting for its flight.

The conductor is almost always **copper**, chosen for its conductivity, and in aircraft cables it is almost always **tinned copper**: each strand carries a thin coating of tin that protects the copper against corrosion and against attack by the insulation, and makes the strands easier to terminate. The conductor is **stranded, never solid**, in aircraft practice — many fine strands twisted together — because an aircraft vibrates, and a solid conductor work-hardens and fractures under vibration while a stranded one flexes. **Aluminium cable** appears where weight dominates: in large feeder cables on larger aircraft, aluminium's lower conductivity is accepted — a larger cross-section for the same current — in exchange for a conductor roughly half the weight of copper. Aluminium demands its own terminals and its own discipline, because it oxidises readily and creeps under pressure; copper and aluminium are never mixed in a termination except through the fittings designed for the joint.

See it in the manual's own figure: cable construction and cross-section.

<img src="/figures/originals/cable-construction-fig2-65-easa-m6-16-1.jpg" alt="Cable construction and cross-section" width="720" loading="lazy" decoding="async">

*Figure — Cable construction and cross-section — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-65 (U.S. Government work, public domain).*


Insulation is chosen against **temperature, fluid resistance, abrasion and fire behaviour**. Older insulations such as PVC have given way in aircraft service to materials with wider temperature ranges and better resistance to hydraulic fluid, fuel and de-icing fluid, and above all to better behaviour in fire — modern aircraft insulations are selected to resist flame, and not to emit dense smoke and toxic gas when they do burn. Construction varies with duty: a single insulated core for general wiring; cores **twisted together** where a pair must reject interference; a **braided screen (shield)** over the insulation where the cable must be protected from, or prevented from radiating, electrical noise; and overall jackets where bundles need mechanical protection. The cable's markings — printed along its length — identify its type and size, and are the technician's first check that the cable in his hand is the cable the data calls for.

Size is expressed as a **wire gauge** — in the American Wire Gauge (AWG) system common in aircraft data, **the larger the gauge number, the smaller the wire** — and by cross-sectional area in metric practice. Gauge decides two things: the **current the cable may carry** without overheating its insulation, and the **voltage dropped** along its length, which grows with length and current and shrinks with cross-section. The selection principle is therefore double: the cable must be heavy enough to carry the load current within its temperature rating in the bundle and environment where it will run, and heavy enough that the voltage arriving at the equipment is still within limits. The actual figures — ampacity tables, derating for bundles and altitude, permitted drops per system — live in the approved data and the standard wiring practices manual for the aircraft; the examination expects the principle and the direction of each effect, not a memorised table.

One characteristic governs daily work: a cable's rating is not a property of the copper alone. **The same conductor carries less current in a tight bundle, in a hot zone, or at altitude** where thin air cools less — which is why cable is never substituted by "the same size in a different type" and why repairs restore the original type, size and routing.

**On the ramp:** read the printing on a cable before you cut it, every time. Type and gauge are written on the part itself; a cable you cannot identify is a cable you cannot lawfully install.

**Key terms:** *Tinned copper* — copper conductor strands coated with tin to resist corrosion and ease termination; the standard aircraft conductor. *Stranded conductor* — a conductor made of many fine strands twisted together, flexing under vibration instead of fracturing. *Wire gauge* — the size designation of a wire; in the AWG system a larger gauge number means a smaller wire. *Voltage drop* — the voltage lost along a cable's length, increasing with current and length and decreasing with cross-section. *Screen (shield)* — a conductive braid or foil over a cable's insulation, protecting against electrical interference.

---

## Lesson 16.2 — High-Tension and Coaxial Cables

Two cable families break the ordinary rules of the previous lesson because of what they carry. **High-tension cables** carry the ignition pulses of piston engines — thousands of volts, delivered in sharp pulses to the spark plugs. **Coaxial cables** carry radio-frequency signals, where the cable is not just a path for current but part of the tuned circuit itself. Each demands its own construction, and its own installation care.

<img src="/figures/originals/magneto-circuit-fig4-6-easa-m6-16-2.jpg" alt="Components of a high-tension magneto circuit" width="720" loading="lazy" decoding="async">

*Figure — Components of a high-tension magneto circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-6 (U.S. Government work, public domain).*


<img src="/figures/originals/high-tension-fig4-37-easa-m6-16-2.jpg" alt="High-tension retard breaker magneto and starting vibrator circuit" width="720" loading="lazy" decoding="async">

*Figure — High-tension retard breaker magneto and starting vibrator circuit — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-37 (U.S. Government work, public domain).*


The **high-tension (HT) ignition cable** is built around insulation, because its problem is containment: a conductor carrying ignition voltage will discharge through ordinary insulation, through damp, and through any crack or chafe that gives the pulse a shorter path to earth than the spark plug gap. HT cable therefore has **thick, high-grade insulation** rated for the voltage and for engine-compartment heat, and in modern installations the leads run in a **shielded harness** — a metallic conduit or braid that contains interference, since every ignition pulse is also a radio transmitter trying to jam the aircraft's receivers. The installation cares follow from the physics: leads are kept as the harness design routes them, supported against chafing and vibration, kept clear of exhaust heat beyond their rating, and never bent sharply, kinked or crushed, because **a damaged point in HT insulation becomes the spark's preferred path** — the engine misfires, and the misfire is often worst exactly when humidity gives the pulse its easiest escape. A lead suspected of breaking down is not repaired with tape; it is replaced or tested and dealt with as the approved data directs.

The **coaxial cable** is a different geometry altogether: a **central conductor, surrounded by a dielectric insulator, surrounded by a concentric outer conductor — braid, foil, or both — and an outer jacket**. The signal travels in the space between the two conductors, and the geometry is not packaging: the spacing and the dielectric fix the cable's **characteristic impedance**, expressed in ohms — commonly 50 ohms in aircraft radio installations — and the whole system, transmitter, cable and antenna, is built to one impedance. **Impedance is not resistance**: it cannot be measured with an ohmmeter, and it is destroyed locally by anything that changes the geometry — a kink, a crush, a bend tighter than the minimum radius, a poorly made connector — each of which reflects part of the signal back instead of delivering it. The outer conductor is also the **shield**, confining the signal and excluding interference, and it must be continuous and properly terminated at the connectors for the shielding to exist at all.

<img src="/figures/originals/coaxial-cable-fig11-94-easa-m6-16-2.jpg" alt="Coaxial cable is used as the transmission line between an antenna and its transmitters and/or receiver" width="720" loading="lazy" decoding="async">

*Figure — Coaxial cable is used as the transmission line between an antenna and its transmitters and/or receiver — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 11-94 (U.S. Government work, public domain).*


Installation care for coaxial cable is therefore a short list with no exceptions: observe the **minimum bend radius**; never kink, crush, stretch or step on the cable; support it without pinching; keep it clear of heat and chafe; and terminate it only with the **connector and method specified for that cable type**, made with the correct tools. A coaxial run is also never extended, spliced or repaired with ordinary electrical joints — a break in a coaxial line is dealt with by replacement of the run or by the approved in-line connectors the data provides. The technician who treats a coaxial cable as "a wire with a screen" will pass every continuity check and still deliver a radio that barely works; the one who respects its geometry delivers both.

**On the ramp:** if a radio or navigation system performs badly after wiring work nearby, suspect the coaxial run you touched — a kink you would forgive in any other cable is a fault in this one.

**Key terms:** *High-tension cable* — heavily insulated cable carrying ignition pulses at thousands of volts from magneto or ignition unit to spark plug. *Coaxial cable* — a cable with a central conductor, dielectric, and a concentric outer conductor, whose geometry fixes its impedance. *Characteristic impedance* — the radio-frequency property of a coaxial cable, in ohms, fixed by its dimensions and dielectric; the system is matched to it. *Dielectric* — the insulating material between a coaxial cable's conductors, part of what determines its impedance. *Minimum bend radius* — the tightest bend permitted for a cable without damaging its insulation or, in coaxial cable, its impedance.


---

## Lesson 16.3 — Crimping

Solder once ruled aircraft wiring. **Crimping** rules it now: a terminal or splice is joined to a conductor by **compressing a metal barrel around the stripped strands with a calibrated tool**, forming a joint that is gas-tight, vibration-resistant and — unlike a soldered joint in a vibrating airframe — not prone to wicking, stiffness and fatigue at the joint's edge. A good crimp is a cold weld in miniature: the barrel and the strands deform together, oxide is broken, and metal touches metal under lasting pressure. A bad crimp looks almost identical. That is why crimping is a controlled process, and why this lesson is about the controls as much as the joint.

The parts must match before the tool closes. The **terminal** — ring, spade, pin or socket — and the **splice** for joining conductors in line, are each made for a **range of wire gauges**, identified by the insulation colour code on the terminal's sleeve in common practice, and the barrel must suit the conductor material: copper terminals for copper, the specific terminals designed for aluminium on aluminium cable. The wire is **stripped to the length the terminal specifies** — long enough to fill the barrel and show in the inspection feature, short enough that no bare conductor stands exposed outside it — with a stripper that cuts insulation without nicking strands, because **a nicked strand is a broken strand waiting for vibration**, and strands lost to careless stripping reduce the conductor below its gauge.

The tool is the heart of the process. Aircraft crimping is done with **calibrated crimp tools** — hand tools with ratchets that will not release until the full crimp cycle is complete, positioners that locate the terminal exactly, and dies matched to the terminal family. Calibration matters because the crimp's quality is its **compression**: too little and the joint is loose, resistive and will pull out; too much and strands are cut and the barrel cracks. Tool, die, positioner and terminal are a **matched set specified in the standard practices data**, and substituting any one converts a controlled process into a guess.

Inspection proves the joint after the fact. A correctly made crimp shows the conductor **visible in the inspection window or hole** provided in many terminals — proof the wire was fully inserted before the tool closed — and the strands' end, the "brush", just protruding at the terminal's tongue end on types that specify it. The insulation grip, where the terminal has one, supports the wire without cutting it. The joint is checked for cracks, distortion, loose strands outside the barrel and damaged insulation, and its mechanical quality is assured at the level of principle by the **pull (tensile) test**: sample and production crimps must withstand a specified tensile force for the gauge without the wire pulling out or breaking inside the joint — the figures come from the data, but the principle is that **a crimp must be stronger than the service loads and fail, if forced, by the wire breaking outside the barrel, never by slipping out of it**.

The classic errors are worth listing because the examination loves them and the hangar produces them: wrong terminal for the gauge; wrong tool or die; wire under-inserted so the window is empty; strands nicked, missing or splayed outside the barrel; insulation crimped into the conductor barrel; and a crimp made twice "to be sure", crushing what was already correct. Every one of them is invisible under a sleeve of heat-shrink — which is why inspection happens **before** the joint is covered.

**On the ramp:** inspect every crimp you make in the ten seconds after you make it — window, brush, cracks, strands — because after the loom is taped and the panel is closed, nobody will see that joint again until it fails.

**Key terms:** *Crimping* — joining a terminal or splice to a conductor by compressing a metal barrel around the strands with a calibrated tool. *Crimp terminal* — a termination — ring, spade, pin or socket — with a barrel designed to be crimped onto a wire of a specified gauge range. *Splice* — a crimped in-line joint connecting two or more conductors. *Inspection window* — a hole or window in a terminal barrel through which the inserted conductor must be visible after crimping. *Pull test* — a tensile check proving a crimped joint withstands the specified force without the wire pulling out.


---

## Lesson 16.4 — Connector Types, Ratings, Coupling and Identification Codes

Where a cable run must be separable — at a line-replaceable unit, at an engine break, at a wing root — the joint is a **connector**: a plug and a receptacle (socket) whose contacts meet when the two halves are coupled, and separate when the equipment must come out. The connector is the most complex standard part in the wiring system, and sub-module 6.11 asks for its whole anatomy: types, pins, plugs, sockets, insulators, current and voltage rating, coupling and identification codes.

The anatomy first. Each half carries **contacts**: **pins** (male contacts) in one half and **sockets** (female contacts) in the other, each contact crimped — or in older types soldered — to its wire and locked into the **insert**, the insulating block that holds the contacts in their pattern and insulates each from its neighbours and from the shell. The **shell** is the metal or composite body giving the connector its strength, its sealing where fitted, and its polarising features. In the common circular families, one half is the **plug**, usually on the cable, and the other the **receptacle**, usually mounted on the structure or equipment. Contacts are removable with the specified extraction tools in serviceable types — a damaged pin is replaced, not the whole connector — and unused holes are sealed as the data directs, because an empty hole is a door for moisture.

<img src="/figures/originals/flyweight-contacts-fig4-36-easa-m6-16-4.jpg" alt="Flyweight contacts body, releasing impulse coupling to spin" width="720" loading="lazy" decoding="async">

*Figure — Flyweight contacts body, releasing impulse coupling to spin — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-36 (U.S. Government work, public domain).*


Every contact and every connector carries **ratings**: each contact size has a **maximum current** it may carry, set by its cross-section and the heating of the joint, and the connector has a **voltage rating** set by the spacing of its contacts and the properties of its insert. Exceeding a contact's current rating overheats the one point in the circuit least able to lose heat; mixing contact sizes or fitting a contact to a wire outside its crimp range defeats the rating even when the connector is within its voltage class. Ratings are read from the connector's specification and the aircraft data — never inferred from size alone.

**Coupling** is how the halves join and stay joined: threaded coupling rings that draw the halves together and lock, bayonet couplings that engage with a part-turn, and push-pull and rack-and-panel forms for drawers and boxes. Whatever the mechanism, three things must be true when the job is done: the halves are **fully mated** — a connector nearly home has contacts barely touching, arcing and fretting under vibration; the coupling is **locked or safetied** where the design provides for it; and the **polarising keys and keyways** have done their work — ensuring a connector mates only with its correct partner, correctly oriented. Forcing a connector that will not mate defeats the keying; the correct response is to stop and identify, never to push harder.

<img src="/figures/originals/impulse-coupling-fig4-33-easa-m6-16-4.jpg" alt="Parts of an impulse coupling" width="720" loading="lazy" decoding="async">

*Figure — Parts of an impulse coupling — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-33 (U.S. Government work, public domain).*


<img src="/figures/originals/impulse-coupling-fig4-34-easa-m6-16-4.jpg" alt="Impulse coupling on a magneto" width="720" loading="lazy" decoding="async">

*Figure — Impulse coupling on a magneto — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-34 (U.S. Government work, public domain).*


Identification closes the lesson. Connectors and contacts are governed by **identification codes**: the part-number systems of the connector specifications encode shell size, insert arrangement, contact type and size, finish and keying position, so that the correct replacement is selected by reading its code against the aircraft's wiring data; on the aircraft, each connector carries its **reference designator** — the identifier shown in the wiring diagrams and marked at the installation — tying the physical plug in your hand to its place in the manual. Wires, too, carry identification printed along them, linking wire, connector and diagram into one traceable system. The technician's discipline is simple: **replace like with like, identified by code, and record what was changed** — because the next technician will trust the codes you left behind.

**On the ramp:** mate every connector by hand until it is fully home, feel the coupling lock, and tug it once. More wiring defects are "connector not fully mated" than any exotic failure — and they are all made on the ground, by a person in a hurry.

**Key terms:** *Connector* — a separable coupling between cable runs or between a cable and equipment, consisting of two mating halves with contacts. *Pin and socket* — the male and female electrical contacts that meet when a connector is mated. *Insert* — the insulating block inside a connector shell that holds the contacts in position and insulates them from each other. *Current rating* — the maximum current a contact or connector may carry continuously without overheating. *Keying (polarising)* — shaped features ensuring a connector mates only with its correct partner and in the correct orientation.

**Licence bridge:** sub-module 6.11 is examined at **Level 1 for Category A, Level 2 for Categories B1 and B3, and Level 2 for Category B2** in this syllabus's assignment for this course (tags A:1, B1:2, B2:2, B3:2) — note the higher level for B2, the avionics category, for whom wiring is home ground. The Module 6 examination, under Appendix II to Part-66, is: **Category A — 52 multiple-choice questions in 65 minutes; Category B1 — 80 in 100 minutes; Category B2 — 60 in 75 minutes; Category B3 — 80 in 100 minutes**, at a pass mark of **75 percent**. There are **no essays in Module 6** — the paper is multiple-choice only. Expect questions on tinned and stranded conductors and why solid wire is not used, the gauge system and the direction of voltage drop, what fixes a coaxial cable's impedance and why a kink matters, the purpose of HT shielding, the matched set of terminal, tool and die in crimping, the inspection window and the pull test, and the parts, ratings and keying of connectors. The Module 6 bank on this site is preparation, not the official examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 16 Glossary

| Term | Meaning |
|---|---|
| Tinned copper | Copper conductor strands coated with tin against corrosion; the standard aircraft conductor material |
| Stranded conductor | Conductor of many fine strands twisted together, flexing under vibration instead of fracturing |
| Aluminium cable | Lightweight feeder cable material needing its own terminals and jointing discipline |
| Wire gauge | Wire size designation; in AWG a larger number means a smaller wire |
| Voltage drop | Voltage lost along a cable's length, rising with current and length, falling with cross-section |
| Screen (shield) | Conductive braid or foil over insulation protecting against electrical interference |
| High-tension cable | Heavily insulated cable carrying ignition pulses at thousands of volts |
| Coaxial cable | Cable whose central conductor, dielectric and concentric outer conductor fix its characteristic impedance |
| Characteristic impedance | Radio-frequency property of a coaxial cable, in ohms, fixed by its dimensions and dielectric |
| Dielectric | Insulating material between a coaxial cable's conductors |
| Crimping | Joining a terminal to a conductor by compressing a barrel around the strands with a calibrated tool |
| Crimp terminal | Termination with a barrel crimped onto a wire of a specified gauge range |
| Splice | Crimped in-line joint connecting two or more conductors |
| Inspection window | Feature in a terminal barrel through which the inserted conductor must be visible after crimping |
| Pull test | Tensile check proving a crimped joint withstands the specified force without pulling out |
| Connector | Separable coupling of two mating halves with contacts, joining cables or equipment |
| Insert | Insulating block holding a connector's contacts in position, insulated from each other |
| Current rating | Maximum current a contact or connector may carry continuously without overheating |
| Keying (polarising) | Shaped features ensuring a connector mates only with its correct partner, correctly oriented |


