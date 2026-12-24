# Training · EWIS One — Module 1: Know the Wire

*You cannot protect, inspect or repair what you cannot identify. This module teaches the wire itself: what the conductor is made of and how it is sized, what the insulation around it can and cannot survive, how wires are identified, and how shielded, data and optical cables differ from plain power wire — ending at the connectors where most of them terminate.*

---

## Lesson 1.1 — Conductors and Gauges

**What the conductor is.** Aircraft wire is almost always stranded, not solid: many fine strands twisted together give flexibility and vibration resistance that a solid conductor cannot match. The metal is usually copper, often plated — tin, silver or nickel plating protects against corrosion and matches the temperature the wire must survive. Aluminium appears in larger power feeders where its weight saving outweighs its larger size and its more demanding termination discipline.

**Gauge: smaller number, bigger wire.** Wire size follows the American Wire Gauge convention in most aircraft practice: the lower the gauge number, the larger the conductor and the more current it can carry. A 20-gauge wire is a light signal wire; a 4-gauge or larger is a serious feeder. Size is chosen for two limits at once — the current it must carry without overheating, and the voltage drop the circuit can tolerate over its run length. A wire that is electrically "big enough" for current may still be too small once a long run's voltage drop is counted.

**Current rating is not a single number.** How much current a wire can carry depends on whether it runs alone or in a bundle, the ambient temperature around it, the altitude, and the insulation's temperature rating. Bundled wires heat each other, so bundle ratings are lower than free-air ratings. This is why the SWPM and the AC 43.13-1B Chapter 11 tables, not memory or habit, decide whether a wire size is acceptable for a repair or a change.

**Strand damage matters.** Because the conductor is stranded, broken strands reduce its effective size. A wire with several strands cut at a terminal or nicked by a tool may still conduct on a test bench and still be unserviceable: its current capacity, flexibility and fatigue life are all reduced. Nicked, scraped or untwisted strands are findings, not cosmetic flaws.

**On the ramp:** Read the gauge before you judge the wire. A repair that replaces a wire with the next size down "because it fits" has silently removed the design margin — size, plating and stranding all form part of the approved specification.

**Key terms:** *Gauge (AWG)* — the numbering system for conductor size; lower numbers mean larger conductors. *Stranding* — construction from many fine wires twisted together for flexibility and fatigue resistance. *Voltage drop* — the voltage lost along a wire's length, increasing with current, length and small size. *Ampacity* — the current a wire can carry continuously within its temperature limits, as installed.

---

## Lesson 1.2 — Insulation Families and Their Limits

**Insulation is a material with a personality.** The jacket around the conductor provides electrical insulation and mechanical and environmental protection, and each family of materials trades those properties differently. Common families in aircraft service include PVC-based compounds on older and lighter applications, cross-linked polyolefin and ETFE-type materials on modern airframes, PTFE for high temperature, and silicone or glass-braid constructions in special hot or flexible applications. The SWPM for the type identifies what is fitted; your job is to know that families differ and never to assume one behaves like another.

**Temperature is the first limit.** Every insulation has a rated temperature range, matched to the conductor plating beneath it. Exceed it — by routing near a heat source, by overloading the wire, or by installing a lower-rated replacement — and the insulation ages fast: softening, then hardening, cracking and finally exposing conductor. Heat damage is cumulative and invisible until it is advanced, which is why Lesson 2.4 returns to it.

**Chemical and mechanical limits follow.** Some insulations resist hydraulic fluid, fuel and solvents well; others swell, soften or dissolve on contact. Some resist abrasion and cut-through strongly; others chafe quickly against an edge. Aromatic polyimide insulation used on some fleets is strong and light but can degrade in the presence of moisture and fluids once its outer layer is damaged, and it arcs and tracks in a particular way — one more reason identification, covered next lesson, precedes judgement.

**The jacket is not a handle or a step.** Insulation is not designed to carry mechanical loads beyond its specification. Bundles are never handholds, footholds or lifting points, and a wire is never pulled by its jacket around a sharp corner. The damage done that way — stretched, thinned, internally nicked insulation — is exactly the damage that passes a casual look and fails later in service.

**On the ramp:** When you find insulation damage, ask which family it is and what it has met — heat, fluid, chafe or age — before you decide the repair. The same-looking crack has different causes and different approved remedies in different materials.

**Key terms:** *Insulation family* — a class of jacket materials sharing properties and limits, such as PTFE, ETFE or cross-linked polyolefin. *Temperature rating* — the maximum continuous temperature an insulation and its conductor plating are approved to withstand. *Cut-through resistance* — an insulation's ability to resist being sliced by an edge under pressure. *Arc tracking* — the formation of a conductive carbon path across or through damaged insulation, sustaining arcing.

---

## Lesson 1.3 — Wire Identification and Marking

**Every wire carries its name.** Aircraft wires are identified by a wire number printed along the jacket or applied by sleeve or tag, encoding the system, circuit and segment in a scheme defined for the type. That identity is what connects the physical bundle in your hand to the wiring diagram, the fault-isolation manual and the approved repair. An unidentified wire is an unrepairable wire: you cannot know its function, its size specification or what it may safely be separated from.

**Identification survives the repair — or the repair is wrong.** When a wire is replaced or spliced, its identification must be restored in the manner the SWPM specifies. Printing directly on some insulation families is restricted, and hot-stamp marking can damage certain jackets, so the approved method for that wire type governs. A repair that leaves a wire anonymous has created tomorrow's troubleshooting trap and broken traceability.

**Diagrams are read, not guessed.** The wiring diagram manual shows each wire's number, gauge, routing, shielding and terminations. Before condemning or replacing a wire, confirm its identity against the diagram and against the physical marking — the two must agree. Where they do not, stop: a previous undocumented change may be present, and working from the wrong identity can put power or signals where they do not belong.

**Colour and stripe codes help, within limits.** Some wires carry colour coding or tracer stripes that assist identification, especially in simpler circuits. On complex aircraft, colour alone is never sufficient authority — the printed wire number and the diagram are. Treat colour as a clue that speeds the search, not as the identification itself.

**On the ramp:** Never cut an unidentified wire. Identify it, prove it against the diagram, and only then work — and when you finish, make sure the next mechanic can identify it just as easily.

**Key terms:** *Wire number* — the printed identification that ties a physical wire to its circuit and diagram entry. *Wiring diagram manual (WDM)* — the approved diagrams showing wiring identity, routing, gauge and terminations. *Hot stamping* — a marking method using heated dies, restricted on some insulation types because it can damage the jacket. *Traceability* — the ability to connect a physical item to its specification and records.

---

## Lesson 1.4 — Shielded, Twisted and Coaxial Cables

**Why wires wear armour.** Some circuits must not emit interference and others must not receive it. Shielding — a braid or foil around the conductor or bundle, connected to ground in the manner the design specifies — contains emissions and rejects noise. Twisted pairs cancel interference by symmetry: the two wires of the pair pick up the same noise in opposite senses, and the receiver keeps only the difference, which is the signal.

**Shield termination is part of the design.** A shield works only as terminated: pigtail length, backshell bonding and the choice of grounding at one end or both are engineering decisions recorded in the data. A shield left unconnected, grounded at a new point because it was convenient, or repaired with an improvised drain has changed the circuit's electromagnetic behaviour, even if a continuity check passes. Repair shields and their terminations exactly to the SWPM.

**Coaxial cable is a measured component.** Coax carries radio-frequency signals in a geometry that must stay constant: crushing, kinking or bending it too sharply changes its impedance and degrades the signal, sometimes intermittently and at temperature extremes. Coax connectors are precision parts, assembled with specified tools and dimensions. A coax run is never clamped like a power bundle or pulled tight around a corner.

<img src="/figures/originals/coaxial-cable-fig11-94-ewis1-1-4.jpg" alt="Coaxial cable is used as the transmission line between an antenna and its transmitters and/or receiver" width="720" loading="lazy" decoding="async">

*Figure — Coaxial cable is used as the transmission line between an antenna and its transmitters and/or receiver — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 11-94 (U.S. Government work, public domain).*


**Handle the special cables specially.** Shielded and data cables look like ordinary wire and fail like special components. Support them at the specified spacing, respect their bend radius, keep their shields intact through every repair, and never substitute an unshielded wire for a shielded one because "the signal still works on the ground" — interference problems are chosen in flight conditions, not on the bench.

**On the ramp:** If the cable has a shield, a twist or a coax connector, slow down. Its invisible properties — impedance, noise rejection, shield continuity — are the component, and they are destroyed by handling that ordinary wire would survive.

**Key terms:** *Shield* — a conductive braid or foil around a conductor or bundle, grounded by design to control interference. *Twisted pair* — two wires twisted together so interference cancels and the signal remains. *Coaxial cable* — a cable whose conductor geometry sets a controlled impedance for radio-frequency signals. *Pigtail* — a short length of conductor used to terminate a shield to its ground point.


---

## Lesson 1.5 — Data Buses, Fibre Optics, Connectors and Backshells

**Data buses are wiring with rules of their own.** Modern aircraft move information over data buses — twisted, shielded pairs or quads built and terminated to tight electrical tolerances. Bus cables have specified characteristic impedance, stub lengths and termination; a repair that changes length, twist or shielding can corrupt data without breaking continuity. Bus wiring is replaced or repaired only to the SWPM procedure for that bus, never by analogy to ordinary signal wire.

**Fibre optics carry light, not current.** Optical fibres transmit data as light in glass or plastic strands. They are immune to electrical interference and carry no arcing risk, but they are mechanically delicate: too tight a bend loses light and can fracture the fibre, contamination on the end face blocks the signal, and connectors must be kept capped and cleaned only with approved materials. Never look into a fibre end while the system may be live, and never clean an optical face with a shop rag or solvent meant for metal contacts.

**Connectors: where wires meet and faults gather.** Most wiring faults are found at terminations, and the connector is the termination you can inspect. Shells, inserts, contacts, seals and backshells each have failure modes: bent or recessed pins, sockets that have lost grip, moisture past a failed seal, chafing where the bundle enters the backshell. A connector is mated and unmated by its shell and coupling — never by pulling the wires — and its contacts are handled with the specified insertion and removal tools only.

**Backshells and strain relief finish the job.** The backshell bonds the shield where required, clamps the bundle so vibration and pull loads never reach the contacts, and seals the rear of the connector against the environment. A missing strain-relief clamp or a loose backshell transfers every movement of the bundle directly into crimped or soldered joints — the classic setup for intermittent faults that vanish on the ground and return in flight.

**On the ramp:** At every connector you open, look at four things before reassembly: pins straight and fully seated, sockets gripping, seals present and supple, and the backshell strain relief actually gripping the bundle. Most intermittent faults are born in one of those four.

**Key terms:** *Data bus* — a standardised digital network over dedicated twisted, shielded cable with controlled impedance and termination. *Fibre optic cable* — a cable transmitting data as light through glass or plastic fibres, sensitive to bend and end-face contamination. *Backshell* — the connector accessory that provides shield termination, strain relief and environmental sealing. *Strain relief* — the mechanical support that prevents pull and vibration loads from reaching the electrical contacts.

**Licence bridge:** No TC AME written examination examines EWIS as a subject of its own, and this module claims none. Wire, insulation, identification and connector knowledge is the working foundation beneath the licence's electrical subjects — it is judged in practice every time you read a wiring diagram, size a repair from the AC 43.13-1B Chapter 11 tables the SWPM points to, or restore a wire's identity. Inside an approved maintenance organisation, this same material is the technical core of the EWIS training your target group requires.

---

## Module 1 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Ampacity | the current a wire can carry continuously within its temperature limits, as installed. |
| Backshell | the connector accessory that provides shield termination, strain relief and environmental sealing. |
| Coaxial cable | a cable whose conductor geometry sets a controlled impedance for radio-frequency signals. |
| Data bus | a standardised digital network over dedicated twisted, shielded cable with controlled impedance and termination. |
| Gauge (AWG) | the numbering system for conductor size; lower numbers mean larger conductors. |
| Insulation family | a class of jacket materials sharing properties and limits, such as PTFE, ETFE or cross-linked polyolefin. |
| Shield | a conductive braid or foil around a conductor or bundle, grounded by design to control interference. |
| Temperature rating | the maximum continuous temperature an insulation and its conductor plating are approved to withstand. |
| Twisted pair | two wires twisted together so interference cancels and the signal remains. |
| Wire number | the printed identification that ties a physical wire to its circuit and diagram entry. |
