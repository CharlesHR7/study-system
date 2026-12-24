# EASA One · Module 3 — Module 10: 3.10 Magnetism

*Sub-module 3.10 comes in two halves: (a) the theory of magnetism — the properties of a magnet, magnetisation and shielding, electromagnets, the hand rules, and the force on a current-carrying conductor; and (b) magnetomotive force — the B/H curve, the hysteresis loop, permeability, reluctance and saturation, eddy currents, and the care and storage of magnets. Both halves are level 2 for the B categories, level 1 for B3, and not required of Category A.*

---

## Lesson 10.1 — Properties of a Magnet; Magnetisation and Shielding

A **magnet** is a body that attracts iron and certain other materials and that, free to turn, settles pointing roughly north-south — the behaviour that made it the first electrical instrument, the compass. Its influence is pictured as a **magnetic field** of flux lines leaving the **north pole** and entering the **south pole** outside the magnet, continuous through the magnet itself. The laws of poles mirror those of charges: **like poles repel, unlike poles attract**. Break a magnet and you do not isolate poles — each fragment is a complete magnet, because magnetism lives in the material's aligned **domains**, not in detachable ends.

<img src="/figures/originals/magnetic-flux-fig4-3-easa-m3-10-1.jpg" alt="Magnetic flux at three positions of the rotating magnet" width="720" loading="lazy" decoding="async">

*Figure — Magnetic flux at three positions of the rotating magnet — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-3 (U.S. Government work, public domain).*


A magnetisable material — iron, steel, nickel, cobalt and their alloys — becomes a magnet when its domains are aligned, by stroking, by hammering in a field, or, the practical method, by placing it inside a current-carrying coil. **Magnetisation** is easy in soft iron and the effect vanishes when the field is removed; in hard steel it is harder to achieve and hard to remove — **demagnetisation** needs a decaying alternating field, heat above the Curie point, or hammering, to scramble the domains again. Between the extremes lie the engineered materials of modern permanent magnets, holding enormous fields in tiny volumes inside motors and sensors.

Two practical arts complete the lesson. **Magnetic shielding**: because flux prefers an easy path, a soft-iron enclosure offers stray flux a route around the space it guards — the compass and sensitive instruments are shielded or compensated this way, and the reason a magnet near a compass is a navigation fault, not a curiosity. And the **Earth's own field**: a magnet suspended freely aligns with it, dipping as well as pointing — the field the compass reads, the field that magnetises airframes slowly over their lives, and the background against which deviation cards are written.

**On the ramp:** treat every magnet as a compass fault looking for somewhere to happen: keep magnets and magnetised tools away from compasses and magnetometers, and remember a steel structure can itself become a weak magnet over years of sitting in the Earth's field on one heading.

**Key terms:** *Magnet* — A body producing a magnetic field, attracting ferromagnetic materials and aligning with the Earth's field when free. *Magnetic flux* — The total field of a magnet, pictured as lines from north to south outside the magnet; measured in webers. *Domain* — A microscopic region of a magnetic material whose atoms' magnetism is aligned; magnetisation aligns the domains. *Magnetic shielding* — Diverting magnetic flux around a protected space using a high-permeability enclosure. *Curie point* — The temperature above which a magnetic material loses its magnetism.


---

## Lesson 10.2 — Electromagnets and the Hand Rules

Pass current through a conductor and a magnetic field circles it — the discovery on which every machine in this module stands. The field's direction is given by the **hand-clasp (right-hand) rule**: grasp the conductor with the right hand, thumb pointing in the (conventional) current direction, and the fingers curl in the field's direction. Wind the conductor into a **coil** and the fields of the turns add into the familiar magnet pattern through and around the coil — an **electromagnet**, whose strength follows the current and the number of turns, whose poles reverse with the current, and which switches off with the supply: the relay, the solenoid, the contactor and the generator field are all this one device.

Four quantities describe the electromagnet's effort, and the syllabus names them together: **magnetomotive force (MMF)** — the driving force of the magnetic circuit, ampere-turns, NI; **field strength (H)** — MMF per unit length of path; **flux density (B)** — flux per unit area, in teslas, the field's working intensity; and **flux (Φ)** itself, in webers. The electric circuit's family (EMF, current, resistance) has its magnetic mirror (MMF, flux, reluctance — next lesson), and thinking of them as cousins makes both easier to hold.

The payoff is force. A current-carrying conductor lying in a magnetic field experiences a **force** — the motor principle — with direction given by **Fleming's Left-Hand Rule**: first finger Field, second finger Current, thumb gives the thuMb force (Motion). Reverse either the field or the current and the force reverses; reverse both and it stands unchanged. Every DC motor in 3.12 is this force applied to a coil that keeps turning to follow it, and every moving-coil meter is this force deflecting a pointer against a spring.

<img src="/figures/originals/generator-left-fig12-106-easa-m3-10-2.jpg" alt="An application of the generator left-hand rule" width="720" loading="lazy" decoding="async">

*Figure — An application of the generator left-hand rule — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-106 (U.S. Government work, public domain).*


**On the ramp:** left hand for motors (force out), and remember the contactor on the bench: a coil, a spring and a pair of contacts are an electromagnet doing one honest job. When a relay chatters or a solenoid is weak, think ampere-turns and air gap before electronics — magnetism first, then circuitry.

**Key terms:** *Electromagnet* — A magnet produced by current in a coil, usually on a soft-iron core; strength follows current and turns. *Magnetomotive force (MMF)* — The magnetic circuit's driving quantity: current × turns, in ampere-turns. *Field strength (H)* — MMF per unit length of the magnetic path. *Flux density (B)* — Magnetic flux per unit area, measured in teslas. *Fleming's Left-Hand Rule* — The rule giving the direction of force on a current-carrying conductor in a field: First finger Field, seCond finger Current, thuMb Motion.


---

## Lesson 10.3 — The B/H Curve, Hysteresis and Permeability

Part (b) begins with the graph that describes every magnetic material: the **B/H curve**, flux density plotted against the field strength producing it. From zero, B rises steeply as domains align, then bends as the material approaches **saturation** — all domains aligned, nothing left to give — beyond which more H buys almost no more B. The curve's steepness is the material's **permeability**: how readily it conducts flux compared with free space. Soft iron's permeability is thousands of times air's, which is why cores are iron and air gaps dominate magnetic circuits.

Cycle the field and the curve refuses to retrace itself: B lags H, tracing the **hysteresis loop**. When H returns to zero, flux remains — **retentivity**, the property that makes permanent magnets possible; to drive B back to zero needs a reverse field, the **coercive force**. The loop's area is energy lost as heat on every cycle — hysteresis loss — which is why AC machine cores are made of materials with thin loops, and why a transformer hums warm. Hard magnetic materials have fat loops (retentive, coercive — magnets); soft materials have thin ones (easy both ways — cores). One graph, the whole materials policy of electrical engineering.

The magnetic circuit completes the analogy with its own Ohm's Law: flux = MMF ÷ **reluctance**, reluctance growing with path length and falling with area and permeability. An air gap of a millimetre can carry more reluctance than the whole iron path around it — which is why gaps are ground true, why a loose core joint overheats a transformer, and why the relay's armature, once pulled in, holds with far less current than it needed to close.

**On the ramp:** saturation is the ceiling no current can argue with: a saturated core stops being a better magnet and starts being a resistor that heats. When a coil draws excessive current, ask whether its magnetic circuit is open, gapped or saturated before blaming the winding.

**Key terms:** *B/H curve* — The graph of flux density against field strength for a magnetic material, showing permeability and saturation. *Saturation* — The state in which all domains are aligned and further field strength adds little flux density. *Permeability* — The ratio by which a material conducts flux compared with free space. *Hysteresis loop* — The loop traced by B against H over a magnetising cycle; its area is energy lost per cycle. *Retentivity* — The flux density remaining when the magnetising force is removed. *Coercive force* — The reverse field strength needed to reduce flux density to zero. *Reluctance* — The magnetic circuit's opposition to flux: flux = MMF ÷ reluctance.

---

## Lesson 10.4 — Eddy Currents, and the Care and Storage of Magnets

A changing flux does not only induce EMF in coils wound on purpose; it induces it in any conducting mass the flux threads — including the iron core itself. The induced currents swirl in closed loops inside the core: **eddy currents**, and their I²R heating is pure loss in a transformer or machine. The cure is architecture: cores are built of **laminations** — thin sheets, insulated from each other — so the eddy loops are broken into small, high-resistance paths, and the loss falls to a fraction. A solid-core AC device is a heater with a magnetic hobby; the laminated stack is the same device made honest.

Eddy currents are not always the enemy: they are the working principle of induction heating, of eddy-current damping in instruments, and of the **eddy-current inspection** that finds cracks in structure — a probe's field induces eddies in the skin, and a crack's disturbance of them betrays it. As ever in this module, the principle is neutral; the application decides whether it is loss or instrument.

The sub-module closes with housekeeping the syllabus insists on: **care and storage of magnets**. Magnets are stored in pairs with unlike poles joined by a soft-iron **keeper** across them, completing the flux path and preventing self-demagnetisation; they are kept away from heat (the Curie lesson), from hammering and vibration (the domain lesson), from AC fields, and — the hangar's addition — from compasses, magnetometers and magnetic media. A magnet is a stored alignment; everything in its care is about not scrambling what was aligned.

**Licence bridge:** this module teaches **sub-module 3.10, Magnetism** — part (a) Theory of magnetism and part (b) Magnetomotive force — of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** laminations are why transformer cores look like books of steel leaves — never substitute a solid repair or a bolted-through stack that shorts the laminations together, or you will have rebuilt the eddy currents the designer laminated away.

**Key terms:** *Eddy currents* — Currents induced in closed loops within a conducting mass by changing flux, dissipating energy as heat. *Lamination* — A thin insulated sheet of core steel; stacks of them suppress eddy currents. *Keeper* — A soft-iron bar placed across a magnet's poles in storage to complete the flux path and prevent self-demagnetisation. *Self-demagnetisation* — The gradual weakening of a magnet whose flux path is left open through air.

---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Magnet | A body producing a magnetic field, attracting ferromagnetic materials and aligning with the Earth's field when free. |
| Magnetic flux | The total field of a magnet, pictured as lines from north to south outside the magnet; measured in webers. |
| Domain | A microscopic region of a magnetic material whose atoms' magnetism is aligned; magnetisation aligns the domains. |
| Magnetic shielding | Diverting magnetic flux around a protected space using a high-permeability enclosure. |
| Curie point | The temperature above which a magnetic material loses its magnetism. |
| Electromagnet | A magnet produced by current in a coil, usually on a soft-iron core; strength follows current and turns. |
| Magnetomotive force (MMF) | The magnetic circuit's driving quantity: current × turns, in ampere-turns. |
| Field strength (H) | MMF per unit length of the magnetic path. |
| Flux density (B) | Magnetic flux per unit area, measured in teslas. |
| Fleming's Left-Hand Rule | The rule giving the direction of force on a current-carrying conductor in a field: First finger Field, seCond finger Current, thuMb Motion. |
| B/H curve | The graph of flux density against field strength for a magnetic material, showing permeability and saturation. |
| Saturation | The state in which all domains are aligned and further field strength adds little flux density. |
| Permeability | The ratio by which a material conducts flux compared with free space. |
| Hysteresis loop | The loop traced by B against H over a magnetising cycle; its area is energy lost per cycle. |
| Retentivity | The flux density remaining when the magnetising force is removed. |
| Coercive force | The reverse field strength needed to reduce flux density to zero. |
| Reluctance | The magnetic circuit's opposition to flux: flux = MMF ÷ reluctance. |
| Eddy currents | Currents induced in closed loops within a conducting mass by changing flux, dissipating energy as heat. |
| Lamination | A thin insulated sheet of core steel; stacks of them suppress eddy currents. |
| Keeper | A soft-iron bar placed across a magnet's poles in storage to complete the flux path and prevent self-demagnetisation. |
| Self-demagnetisation | The gradual weakening of a magnet whose flux path is left open through air. |
