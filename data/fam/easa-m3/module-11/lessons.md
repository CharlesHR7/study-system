# EASA One · Module 3 — Module 11: 3.11 Inductance and Inductors

*Sub-module 3.11 turns magnetism into induction quantified: Faraday's Law, the induction of a voltage in a conductor moving in a magnetic field, the factors affecting an induced voltage, mutual inductance and what affects it, Lenz's Law, back EMF, self inductance and its saturation point, and the principal uses of inductors.*

---

## Lesson 11.1 — Faraday's Law: Voltage from Changing Flux

**Faraday's Law** is the quantitative heart of generation: the EMF induced in a circuit is proportional to the **rate of change of flux linkage** — how fast the flux through the coil is changing, multiplied by the number of turns it links. In symbols, E = −N × (ΔΦ/Δt); the minus sign is Lenz's Law, next lesson. The law is indifferent to how the change is produced: move the conductor, move the magnet, or vary the current making the field — only the rate of change matters. A conductor cutting flux at a steady rate generates a steady EMF; swing the rate and the EMF follows it exactly.

The syllabus's conductor version is the same law at single-wire scale: a conductor of length l moving at velocity v across a field B generates E = B × l × v. Double the field, the length or the speed and the EMF doubles — the three levers every generator designer pulls, and the reason a generator's output rises with RPM until its regulator intervenes. **Induction principles** generalise it: wherever flux through a circuit changes, an EMF appears in that circuit, sized by the rate of change and the turns — transformer, generator, ignition coil and interference spike are one law at four addresses.

Note what the law does not require: contact, friction, or consumption of the magnet. The field is not used up by inducing; the energy delivered comes from whatever does the moving — the engine turning the generator, the collapsing field in a coil. Induction is a conversion mechanism, and Faraday's Law is its exchange rate.

**On the ramp:** rate of change is everything: a slow flux change induces little, a fast one much — which is why a collapsing field in an ignition coil makes a spark from a battery's 12 volts, and why slowly connecting a test lead induces nothing worth measuring.

**Key terms:** *Faraday's Law* — The induced EMF in a circuit is proportional to the rate of change of flux linkage (turns × rate of change of flux). *Flux linkage* — The flux multiplied by the number of turns it links (NΦ). *Induced EMF* — A voltage generated in a conductor or circuit by changing magnetic flux. *Rate of change* — How quickly the flux through a circuit varies; the quantity induction actually responds to.

---

## Lesson 11.2 — Mutual Inductance: Coils Talking to Coils

Wind two coils on a common core and the first coil's changing flux links the second: a changing current in one induces an EMF in the other — **mutual induction**, the transformer's whole principle. Its measure is **mutual inductance (M)**, and the induced EMF in the secondary is M multiplied by the rate of change of the primary current. Steady primary current, however large, induces nothing: the secondary hears only change, which is why transformers are AC devices and why the ignition coil needs its primary current interrupted, not merely applied.

The **factors affecting mutual inductance** are a geometry lesson: more **turns** in either coil raises it; **larger coils** (more area, more flux) raise it; higher core **permeability** raises it by concentrating flux; and the **position of the coils** with respect to each other decides what fraction of flux is shared — coaxial and close beats distant and askew, and a coefficient of coupling near 1 is the transformer's design goal. Anything that leaks flux — air paths, gaps, bad joints — is mutual inductance thrown away.

The hangar meets mutual induction wearing several nameplates: the transformer (3.15), the magneto's secondary winding, the ignition exciter, the current transformer clamped around a feeder to meter it without touching it, and — uninvited — the interference coupled from a power cable into the signal wire bundled beside it. **Coils talk to coils through flux; the engineer's job is to encourage the conversations he wants and insulate against the rest**, by spacing, screening and routing.

**On the ramp:** a signal wire loomed tight against a generator feeder is a transformer secondary nobody designed. When interference tracks a power system's rhythm, think mutual inductance and routing before you think faulty boxes.

**Key terms:** *Mutual inductance* — The property by which a changing current in one coil induces an EMF in another coil linked by the same flux. *Primary coil* — The coil receiving energy from the supply in a transformer arrangement. *Secondary coil* — The coil in which an EMF is induced by the primary's changing flux. *Coupling* — The fraction of one coil's flux that links the other coil; near 1 in a good transformer. *Leakage flux* — Flux from one coil that fails to link the other, wasting coupling.

<img 

<img src="/figures/originals/flux-leakage-fig10-27-easa-m3-11-2.jpg" alt="Flux leakage at longitudinal discontinuity" width="720" loading="lazy" decoding="async">

*Figure — Flux leakage at longitudinal discontinuity — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 10-27 (U.S. Government work, public domain).*


<img src="/figures/originals/flux-leakage-fig10-26-easa-m3-11-2.jpg" alt="Flux leakage at transverse discontinuity" width="720" loading="lazy" decoding="async">

*Figure — Flux leakage at transverse discontinuity — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 10-26 (U.S. Government work, public domain).*


<img src="/figures/originals/flyweight-contacts-fig4-36-easa-m3-11-2.jpg" alt="Flyweight contacts body, releasing impulse coupling to spin" width="720" loading="lazy" decoding="async">

*Figure — Flyweight contacts body, releasing impulse coupling to spin — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-36 (U.S. Government work, public domain).*


<img src="/figures/originals/impulse-coupling-fig4-33-easa-m3-11-2.jpg" alt="Parts of an impulse coupling" width="720" loading="lazy" decoding="async">

*Figure — Parts of an impulse coupling — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-33 (U.S. Government work, public domain).*
src="/figures/originals/impulse-coupling-fig4-34-easa-m3-11-2.jpg" alt="Impulse coupling on a magneto" width="720" loading="lazy" decoding="async">

*Figure — Impulse coupling on a magneto — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 4-34 (U.S. Government work, public domain).*


---

## Lesson 11.3 — Lenz's Law, Back EMF and Self Inductance

**Lenz's Law** gives induction its direction: the induced EMF acts **in the direction that opposes the change producing it**. Flux increasing through a coil? The induced current flows so its own flux fights the increase. Flux falling? The induced current tries to maintain it. The law is energy conservation in disguise — if induction aided its own cause, the effect would run away and create energy from nothing — and it is the **polarity rule** for every induced voltage in generators, transformers and chokes.

Apply Lenz's Law to a coil's own field and you have **self inductance**: when the current in a coil changes, its own flux changes, inducing an EMF **in itself** that opposes the change — the **back EMF**. It is why an inductor resists the growth of its current at switch-on (current climbs on an exponential curve, the mirror of the capacitor's) and why it resists the fall at switch-off, driving the voltage up — across a breaking contact, as an arc — to keep the current going. Inductance L, in **henries**, measures the stubbornness: one henry induces one volt for a current changing at one ampere per second.

The inductor's energy, like the capacitor's, is stored in its field — ½LI² — and it is returned, not consumed, in the ideal component. Its opposition to change is **inductive reactance** in AC (3.14), its saturation is the core's saturation of 3.10 (an iron core's inductance falls when the core saturates, because permeability collapses), and its principal uses follow from its nature: chokes that smooth and filter, ballasts, relay and ignition coils, and the field and armature windings of every machine. **The inductor is the component that says: change, if you must, but gradually — and it enforces the saying with voltage.**

**On the ramp:** the switch-off spike is back EMF keeping a promise: interrupt an inductor's current without giving it a path — a suppression diode, a snubber — and it will make its own path through your insulation or your contacts. Every burnt relay contact in a solenoid circuit is Lenz's Law sending an invoice.

**Key terms:** *Lenz's Law* — The induced EMF acts in the direction opposing the change that produces it. *Back EMF* — The EMF a coil induces in itself, opposing changes in its own current. *Self inductance* — A coil's property of inducing a back EMF in itself when its current changes; measured in henries. *Henry* — The unit of inductance: one volt induced by a current changing at one ampere per second. *Choke* — An inductor used to oppose changes in current, e.g. to smooth a supply.

---

## Lesson 11.4 — Inductors in Service: Uses, Saturation and Stored Energy

The **principal uses of inductors** all spend one of its three talents — opposing change, storing field energy, or coupling flux. **Chokes and filters** oppose change: in a power supply the choke smooths the rectified waveform, passing DC while fighting its ripple (3.16). **Ignition and induction coils** store and release: energy banked slowly in a field is dumped fast into a spark. **Electromagnets, relays and solenoids** use the coil's field itself as the product. And in AC circuits the inductor's reactance — rising with frequency — is a frequency-sensitive opposition no resistor can imitate, the basis of tuned circuits and of the motor windings that fill the aircraft.

**Saturation** is the inductor's limit, inherited from 3.10: an iron-cored inductor's inductance is high while the core's permeability is high, but drive the flux to saturation and permeability collapses toward air's value — the inductance falls, current climbs steeply, and the component stops behaving as designed. Designers keep working flux densities below the knee; a choke that saturates on current peaks lets the ripple through it was fitted to stop, and a saturating transformer draws the ugly magnetising currents of 3.15.

Stored energy completes the safety picture begun with the capacitor: ½LI² joules sit in the field of every energised coil, and they leave when the circuit lets them — through the intended path, or through an arc, a shocked hand's reflex, a semiconductor killed by the spike. Suppression diodes across relay coils, snubbers across contacts, and respect for 'inductive load' warnings on test equipment are all this formula wearing overalls. **Capacitor and inductor are the module's two banks: one stores in an electric field and resists voltage change; the other stores in a magnetic field and resists current change.** Between them, they run the whole AC world that follows.

**Licence bridge:** this module teaches **sub-module 3.11, Inductance/inductor**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a suppression diode is a one-cent component guarding hundred-euro boxes. When a relay or solenoid is replaced, the suppression fitted with the old one is part of the component — leave it off and the back-EMF spike will find the weakest semiconductor on the bus.

**Key terms:** *Inductive reactance preview* — The inductor's opposition to AC, rising with frequency — developed fully in 3.14. *Snubber* — A circuit (e.g. resistor-capacitor or diode) fitted to absorb an inductor's switch-off spike. *Suppression diode* — A diode across a coil giving its switch-off current a harmless circulating path. *Stored energy (inductor)* — The energy in an inductor's magnetic field: ½ × L × I².

---

## Module 11 Glossary

| Term | Meaning |
|---|---|
| Faraday's Law | The induced EMF in a circuit is proportional to the rate of change of flux linkage (turns × rate of change of flux). |
| Flux linkage | The flux multiplied by the number of turns it links (NΦ). |
| Induced EMF | A voltage generated in a conductor or circuit by changing magnetic flux. |
| Rate of change | How quickly the flux through a circuit varies; the quantity induction actually responds to. |
| Mutual inductance | The property by which a changing current in one coil induces an EMF in another coil linked by the same flux. |
| Primary coil | The coil receiving energy from the supply in a transformer arrangement. |
| Secondary coil | The coil in which an EMF is induced by the primary's changing flux. |
| Coupling | The fraction of one coil's flux that links the other coil; near 1 in a good transformer. |
| Leakage flux | Flux from one coil that fails to link the other, wasting coupling. |
| Lenz's Law | The induced EMF acts in the direction opposing the change that produces it. |
| Back EMF | The EMF a coil induces in itself, opposing changes in its own current. |
| Self inductance | A coil's property of inducing a back EMF in itself when its current changes; measured in henries. |
| Henry | The unit of inductance: one volt induced by a current changing at one ampere per second. |
| Choke | An inductor used to oppose changes in current, e.g. to smooth a supply. |
| Inductive reactance preview | The inductor's opposition to AC, rising with frequency — developed fully in 3.14. |
| Snubber | A circuit (e.g. resistor-capacitor or diode) fitted to absorb an inductor's switch-off spike. |
| Suppression diode | A diode across a coil giving its switch-off current a harmless circulating path. |
| Stored energy (inductor) | The energy in an inductor's magnetic field: ½ × L × I². |
