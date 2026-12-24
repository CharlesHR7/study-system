# EASA One · Module 3 — Module 15: 3.15 Transformers

*Sub-module 3.15 covers the transformer: construction principles and operation, losses and the methods of overcoming them, action under load and no-load conditions, power transfer, efficiency and polarity markings, calculations of line and phase voltages and currents and of power in three-phase systems, primary and secondary current, voltage, turns ratio, power and efficiency — and auto transformers.*

---

## Lesson 15.1 — Transformer Principles: Construction and Operation

The **transformer** is mutual induction (3.11) given an iron path and a purpose: two windings on a common laminated core, no electrical connection between them, energy crossing by flux alone. AC in the **primary** winding magnetises the core; the alternating flux links the **secondary** winding and induces its EMF. The voltage ratio is the turns ratio — V_s ÷ V_p = N_s ÷ N_p — so a transformer steps voltage up or down by the simple expedient of winding more or fewer turns, while power (minus losses) passes through unchanged, and current transforms inversely: step the voltage up and the current steps down in the same ratio.

Construction is the physics of 3.10 made solid: a **laminated** core (eddy currents), of high-permeability steel (coupling and low reluctance), with windings arranged to share flux tightly — shell and core forms, interleaved and concentric windings, the whole engineered so leakage flux is small. The transformer works only on AC (or changing current): connect DC and the flux rises once and stands still, induction stops, and the primary becomes merely its own small resistance across the supply — a heating coil on its way to failure. That single fact explains a shelf of hangar incidents involving test equipment and wrong supplies.

The ideal transformer's accounts are exact: V_p × I_p = V_s × I_s, efficiency 100 percent. The real one of the next lesson keeps small change for itself — but the ratio arithmetic is the working tool now: a 115 V primary of 400 turns feeding a 100-turn secondary delivers 28.75 V, and a 2-ampere secondary load reflects to the primary as half an ampere. **Turns set the voltage; the load sets the current; the core merely carries the conversation.**

**On the ramp:** never connect a transformer to DC 'just to test it' — with no changing flux there is no back EMF, and the primary's low resistance takes all the current the supply can give. The burnt smell that follows is Faraday's Law, invoiced.

**Key terms:** *Transformer* — A device transferring AC energy between windings by mutual induction, changing voltage and current in the turns ratio. *Turns ratio* — The ratio of secondary to primary turns, equal to the voltage ratio. *Primary winding* — The winding connected to the supply. *Secondary winding* — The winding connected to the load, in which the output EMF is induced. *Shell/core form* — The two standard core geometries arranging windings and flux path for tight coupling.

---

## Lesson 15.2 — Transformer Losses, Efficiency and Action Under Load

A real transformer keeps a toll, in two currencies. **Iron (core) losses** are the flux's rent: hysteresis loss (3.10's loop area, paid every cycle) and eddy-current loss (fought by laminating the core), together roughly constant whenever the transformer is energised at rated voltage, loaded or not. **Copper losses** are the windings' I²R heating, zero at no load and rising with the square of the load current. Efficiency — output ÷ input — therefore peaks at the load where the two losses meet, typically designed near the transformer's normal working load, and even good aircraft transformers pay a few percent to the toll.

<img src="/figures/originals/iron-core-fig12-142-easa-m3-15-2.jpg" alt="An iron-core transformer" width="720" loading="lazy" decoding="async">

*Figure — An iron-core transformer — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-142 (U.S. Government work, public domain).*


**No-load action** shows the iron account alone: energised with the secondary open, the primary draws a small **magnetising current** — largely reactive, lagging nearly 90 degrees — which establishes the flux and supplies the core losses. The flux in a transformer is set by the applied voltage (the primary's back EMF must balance it), not by the load: connect a load and the secondary current's flux is instantly countered by extra primary current, the core flux standing almost unchanged. That self-balancing act is why a transformer can be modelled as its ratios plus its losses, and why its voltage regulation — the small fall of secondary voltage from no load to full load — is a matter of winding resistance and leakage reactance.

**Polarity markings** close the practical lesson: the dots or H/X markings state which terminals are at the same instantaneous polarity, and they matter the moment windings are paralleled or secondaries combined — connect two transformer secondaries in opposition and their voltages fight in a circulating current limited only by winding impedances. The markings are small; the consequences of ignoring them are not.

**On the ramp:** a transformer hot at no load is showing iron loss or a core fault; hot only under load, copper loss or overload. The temperature's timing names the loss — and paralleled windings demand the polarity dots be read before the contactor closes, not after the breaker trips.

**Key terms:** *Iron losses* — Core losses: hysteresis plus eddy currents, roughly constant at rated voltage. *Copper losses* — Winding I²R losses, rising with the square of load current. *Magnetising current* — The small, largely reactive primary current that establishes core flux at no load. *Voltage regulation (transformer)* — The change in secondary voltage from no load to full load. *Polarity markings* — Dots or letter markings identifying terminals of the same instantaneous polarity.


---

## Lesson 15.3 — Three-Phase Transformers and Power Calculations

Three-phase transformation extends the single-phase idea by three: either a bank of three single-phase units or one core carrying all three phases' windings, connected in **star or delta** on each side — and the combinations (star-star, delta-delta, star-delta, delta-star) are chosen for the voltages, the neutral and the harmonic behaviour the system needs. The calculation discipline is 3.13's: in star, line voltage = √3 × phase voltage and line current = phase current; in delta, line voltage = phase voltage and line current = √3 × phase current. Turns ratio applies to **phase** windings; line quantities follow by the connection's √3 rules.

Power in a three-phase system is the module's standard result: **P = √3 × V_line × I_line × cos φ** — true for balanced star or delta alike, which is its beauty. Worked: a 200 V (line), three-phase load drawing 10 A per line at power factor 0.85 consumes √3 × 200 × 10 × 0.85 ≈ 2,945 W. The apparent power is √3 × V_L × I_L ≈ 3,464 VA. The same triangle as 3.14, scaled by √3 — the examination expects the candidate to move between single-phase and three-phase accounts without mixing their formulas.

Aircraft practice simplifies the picture: most aircraft 'transformers' the technician meets are single-phase units and **transformer-rectifier units (TRUs)** — a transformer plus rectifiers converting 115 V AC into 28 V DC, the workhorse that lets the AC system feed the DC buses. The transformer's part of a TRU obeys this whole sub-module; the rectification belongs to Module 4's electronics, and the cooling fan and overheat warnings belong to this lesson's losses, made audible.

**On the ramp:** in three-phase work, write 'line' or 'phase' beside every voltage and current before calculating — half of all three-phase errors are two correct numbers of different kinds multiplied together. The √3 belongs to the connection, never to the turns ratio.

**Key terms:** *Three-phase transformer* — A transformer (or bank of three) transforming a three-phase system, in star and/or delta connections. *Transformer-rectifier unit (TRU)* — A unit combining a transformer with rectifiers to supply DC (typically 28 V) from the AC system. *Balanced load* — A three-phase load drawing equal currents at equal power factors from all three phases. *Line current* — The current in a line conductor; equal to phase current in star, √3 × phase current in delta.

---

## Lesson 15.4 — Auto Transformers: One Winding, Two Duties

The **auto transformer** economises: a single winding on a core, tapped so that part of it serves as both primary and secondary. The turns-ratio law holds exactly as before — voltage follows the turns between the connection points — but the two circuits now **share copper and are electrically connected**, which is the whole difference. What is gained: less copper, less iron, higher efficiency, smaller size for a given rating, especially when the ratio is near unity. What is surrendered: **isolation** — the output is conductively tied to the input, so a fault or an open in the shared section can put full input voltage on the output terminals.

The type earns its aircraft living where isolation is not the point and ratio is modest: **autotransformer starters** for AC motors (3.18), voltage trimming and balancing units, and the balancing coils of some distribution schemes. Its calculations are the transformer's own: V ratio from turns, currents dividing between the shared and series sections — with the elegant result that part of the power reaches the load by direct conduction and only the remainder by induction, which is precisely why the unit can be smaller than its throughput suggests.

The sub-module's moral is a comparison the examination loves: transformer versus auto transformer is **isolation versus economy**, and the right choice is a safety decision before it is an electrical one. Where the load must float from the supply — test benches, certain ground equipment, anywhere a fault path matters — the two-winding transformer is mandatory. Where a modest ratio and a common connection are acceptable, the auto transformer does the same work with less metal.

**Licence bridge:** this module teaches **sub-module 3.15, Transformers**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** an auto transformer output is NOT isolated: measure and work on it with the input's voltage in mind, because it is present — by wire, not by induction — at the output. The missing second winding is a missing safety barrier.

**Key terms:** *Auto transformer* — A transformer with a single tapped winding serving as both primary and secondary; economical but non-isolating. *Isolation* — The absence of a conducting path between two circuits, provided by a two-winding transformer. *Tap* — A connection point part-way along a winding, giving a choice of turns and ratio. *Common section* — The part of an auto transformer winding shared by input and output circuits.

---

## Module 15 Glossary

| Term | Meaning |
|---|---|
| Transformer | A device transferring AC energy between windings by mutual induction, changing voltage and current in the turns ratio. |
| Turns ratio | The ratio of secondary to primary turns, equal to the voltage ratio. |
| Primary winding | The winding connected to the supply. |
| Secondary winding | The winding connected to the load, in which the output EMF is induced. |
| Shell/core form | The two standard core geometries arranging windings and flux path for tight coupling. |
| Iron losses | Core losses: hysteresis plus eddy currents, roughly constant at rated voltage. |
| Copper losses | Winding I²R losses, rising with the square of load current. |
| Magnetising current | The small, largely reactive primary current that establishes core flux at no load. |
| Voltage regulation (transformer) | The change in secondary voltage from no load to full load. |
| Polarity markings | Dots or letter markings identifying terminals of the same instantaneous polarity. |
| Three-phase transformer | A transformer (or bank of three) transforming a three-phase system, in star and/or delta connections. |
| Transformer-rectifier unit (TRU) | A unit combining a transformer with rectifiers to supply DC (typically 28 V) from the AC system. |
| Balanced load | A three-phase load drawing equal currents at equal power factors from all three phases. |
| Line current | The current in a line conductor; equal to phase current in star, √3 × phase current in delta. |
| Auto transformer | A transformer with a single tapped winding serving as both primary and secondary; economical but non-isolating. |
| Isolation | The absence of a conducting path between two circuits, provided by a two-winding transformer. |
| Tap | A connection point part-way along a winding, giving a choice of turns and ratio. |
| Common section | The part of an auto transformer winding shared by input and output circuits. |
