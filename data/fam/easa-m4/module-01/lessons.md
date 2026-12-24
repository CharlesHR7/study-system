# EASA One · Module 4 — Module 01: 4.1.1 Diodes (a) — Description and Characteristics

*Sub-module 4.1.1 opens the semiconductors with the simplest device of all: the diode, a one-way street for current. Part (a) — this module — is description and characteristics: the symbols, the behaviour, series and parallel use, the working family of special diodes, and how to test one. Part (b), the next module, goes inside the junction; B1 and B3 are examined on this part at level 2, and not on part (b) at all.*

---

## Lesson 1.1 — Diode Symbols: Reading the One-Way Arrow

The **diode symbol** is a triangle pointing at a bar. The triangle is the **anode**, the bar is the **cathode**, and the arrow of the triangle points in the direction of **conventional current flow** — the direction current flows when the diode conducts. On the physical device, the cathode is marked with a band, a line or a bevel at that end of the body; on a light-emitting diode the flat on the rim and the shorter lead mark the cathode. Symbol and marking say the same thing: this way through, not the other.

The family has symbol variations worth recognising on sight, because aircraft diagrams use them all. The **Zener diode** bends the ends of the cathode bar like a Z lying sideways. The **light-emitting diode (LED)** adds two small arrows pointing away from the symbol — light leaving. The **photodiode** and photo-conductive devices reverse those arrows — light arriving. The **varactor (varicap)** draws the cathode as the plate of a capacitor, because that is its job. The **thyristor (silicon controlled rectifier)** adds a third lead, the **gate**, angled from the cathode end — the sign of a diode that waits for permission.

Why begin with symbols? Because the diagram is the contract between the designer and the technician. A diode drawn backwards in a circuit does not conduct 'the other way' — it blocks, or breaks down, and the circuit fails in ways that look mysterious until someone reads the symbol against the board. Orientation is not a detail of the diode; in most diode failures on a diagram, orientation **is** the story.

**On the ramp:** on a board, find the band before you find the part number. A replacement diode of exactly the right type, soldered in backwards, is a fault you installed yourself — and it will pass every continuity check that forgets to ask which way it faces.

**Key terms:** *Diode* — A two-terminal semiconductor device that conducts current essentially in one direction only. *Anode* — The diode terminal toward which conventional current flows when the diode conducts; the triangle of the symbol. *Cathode* — The diode terminal from which conventional current leaves; the bar of the symbol, marked by a band on the device. *Gate* — The control terminal of a thyristor; a pulse at the gate allows the device to conduct.

<img src="/figures/originals/zener-diode-fig9-72-easa-m4-1-1.jpg" alt="Zener diode" width="720" loading="lazy" decoding="async">

*Figure — Zener diode — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-72 (U.S. Government work, public domain).*


---

## Lesson 1.2 — The PN Junction: Characteristics and Properties

A diode is one **PN junction**: a region of **p-type** semiconductor joined to a region of **n-type**. P-type material conducts by **holes** — electron vacancies that behave as positive carriers; n-type conducts by free **electrons**. At the junction itself, carriers diffuse across and leave a thin **depletion layer** with almost no free carriers — a built-in barrier of about 0.7 volts in silicon (about 0.3 in germanium) that current must climb before the diode conducts.

Apply voltage the conducting way — **forward bias**, anode positive — and the barrier shrinks: once the applied voltage passes the knee of the characteristic curve, current rises steeply for almost no extra voltage. Apply it the other way — **reverse bias** — and the barrier grows: only a tiny **leakage current** flows, until the **breakdown voltage** is reached and current avalanches backwards. The whole character of the diode is in that curve: a knee going forward, a cliff going back, and a nearly flat floor between.

Two properties ride on the curve. First, the forward drop is not zero — a conducting silicon diode holds roughly 0.7 V across itself, and that voltage times the current is heat the device must shed. Second, the curve moves with **temperature**: heat lowers the knee and raises the leakage, which is why a diode that tests well on a cold bench can misbehave in a hot bay — and why ratings, the subject of module 2, exist.

**On the ramp:** learn to sketch the diode curve from memory — knee, floor, cliff. Half the diode questions in any examination, and half the diode reasoning in any fault, are that sketch wearing different clothes.

**Key terms:** *PN junction* — The boundary between p-type and n-type semiconductor material; the working heart of every diode and transistor. *Depletion layer* — The thin region at a PN junction almost empty of free charge carriers, forming the junction barrier. *Forward bias* — Voltage applied in the conducting direction — anode positive with respect to cathode in a diode. *Breakdown voltage* — The reverse voltage at which a diode suddenly conducts heavily in the reverse direction.

<img src="/figures/originals/forward-biased-fig12-212-easa-m4-1-2.jpg" alt="Forward biased PN junction" width="720" loading="lazy" decoding="async">

*Figure — Forward biased PN junction — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-212 (U.S. Government work, public domain).*


---

## Lesson 1.3 — Diodes in Series and Parallel

One diode has limits — a maximum reverse voltage and a maximum forward current. Circuits exceed both, so diodes are combined. **In series**, diodes share the reverse voltage between them, raising the total blocking voltage: the string blocks what no single diode could. **In parallel**, diodes share the forward current, raising the total current capacity. Both arrangements work — and both have a catch that the examination loves.

The catch is sharing. No two diodes are identical: in a series string, the diode with the **least leakage** takes the **most** reverse voltage, and can be pushed over its rating while its partners loaf. The cure is equalising resistors in parallel with each diode, forcing the voltage to divide by resistance rather than by leakage. In parallel, the diode with the **lowest forward drop** takes the most current, gets hotter, drops further — thermal runaway in miniature — so parallel diodes need matched devices, ballast resistance, or a common heatsink and derating.

Aircraft power supplies use both arrangements in anger: series strings in high-voltage rectifiers, paralleled devices in the transformer-rectifier units that turn AC into the DC bus. When such a unit fails one diode of a set, the approved data rarely permits changing just the one — the set was matched, and the survivor's history is written in the sharing it endured.

**On the ramp:** a failed diode in a series or parallel set is a set problem, not a single-part problem. Ask what the sharing did to the survivors before you sign for the single replacement the parts catalogue seems to offer.

**Key terms:** *Series connection (diodes)* — Diodes connected end to end so the same current flows through each and their blocking voltages add. *Parallel connection (diodes)* — Diodes connected across the same two points so the voltage is common and their currents add. *Equalising resistor* — A resistor placed across each diode of a series string to force the reverse voltage to share evenly. *Thermal runaway* — The self-reinforcing rise of current and temperature in a device whose conduction increases as it heats.

<img src="/figures/originals/thermal-runaway-fig9-35-easa-m4-1-3.jpg" alt="Thermal runaway damage" width="720" loading="lazy" decoding="async">

*Figure — Thermal runaway damage — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-35 (U.S. Government work, public domain).*


---

## Lesson 1.4 — The Working Family: Rectifiers, Thyristors, LEDs, Varistors — and Testing

Part (a) names the family the technician actually meets. The **rectifier diode** is the workhorse — built to pass serious forward current and block serious reverse voltage, turning AC into pulsating DC in every power supply. The **silicon controlled rectifier (thyristor)** is a diode with a gate: forward voltage alone does not start it; a gate pulse does — and once conducting, it stays conducting until its current falls to near zero, which makes it a latching switch for power control. The **light-emitting diode** trades efficiency for light: forward current produces illumination, in colours set by its material, at drops of roughly 2 volts. The **photo-conductive diode** runs the other way — light falling on it changes its conduction, making it a light sensor. The **varistor** is not strictly a diode at all but belongs to the family portrait: a voltage-dependent resistor whose resistance collapses at high voltage, swallowing surges and protecting what sits behind it.

Each has a signature use in aircraft: rectifiers in TRUs and battery chargers; thyristors in older power control and ignition exciters; LEDs in annunciators and modern lighting; photo-devices in smoke detectors and flame sensors; varistors across coils and at box inputs, eating the spikes that switching leaves behind. Knowing the family means reading a board and naming not just the parts but their jobs.

**Functional testing** closes the part. A diode is tested with the multimeter's diode range, out of circuit or with one leg lifted: a good silicon diode shows its forward drop (about 0.5–0.7 V) one way and an open reading the other. Low both ways means shorted; open both ways means open-circuit; a drop in both directions means the junction has failed as a junction. The test takes ten seconds and settles arguments that guessing stretches into hours.

**Licence bridge:** this module teaches **sub-module 4.1.1(a), Diodes — description and characteristics**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — level 2; Category B3 — level 2; Category B2 and B2L — level 2**. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** the diode test is the highest-value ten seconds in electronics fault-finding. Do it before the board swap, before the wiring check, before the theory — the junction either behaves like a junction or it does not.

**Key terms:** *Rectifier diode* — A diode built to convert AC to DC by passing current in one direction, rated for substantial forward current and reverse voltage. *Thyristor (SCR)* — A four-layer semiconductor device — a diode with a gate — that starts conducting when gated and latches on until its current falls near zero. *Varistor* — A voltage-dependent resistor whose resistance falls sharply as voltage rises, used to absorb surges. *Photo-conductive diode* — A diode whose conduction changes with the light falling on it, used as a light sensor.

---

## Module 1 Glossary

| Term | Meaning |
|---|---|
| Diode | A two-terminal semiconductor device that conducts current essentially in one direction only. |
| Anode | The diode terminal toward which conventional current flows when the diode conducts; the triangle of the symbol. |
| Cathode | The diode terminal from which conventional current leaves; the bar of the symbol, marked by a band on the device. |
| Gate | The control terminal of a thyristor; a pulse at the gate allows the device to conduct. |
| PN junction | The boundary between p-type and n-type semiconductor material; the working heart of every diode and transistor. |
| Depletion layer | The thin region at a PN junction almost empty of free charge carriers, forming the junction barrier. |
| Forward bias | Voltage applied in the conducting direction — anode positive with respect to cathode in a diode. |
| Breakdown voltage | The reverse voltage at which a diode suddenly conducts heavily in the reverse direction. |
| Series connection (diodes) | Diodes connected end to end so the same current flows through each and their blocking voltages add. |
| Parallel connection (diodes) | Diodes connected across the same two points so the voltage is common and their currents add. |
| Equalising resistor | A resistor placed across each diode of a series string to force the reverse voltage to share evenly. |
| Thermal runaway | The self-reinforcing rise of current and temperature in a device whose conduction increases as it heats. |
| Rectifier diode | A diode built to convert AC to DC by passing current in one direction, rated for substantial forward current and reverse voltage. |
| Thyristor (SCR) | A four-layer semiconductor device — a diode with a gate — that starts conducting when gated and latches on until its current falls near zero. |
| Varistor | A voltage-dependent resistor whose resistance falls sharply as voltage rises, used to absorb surges. |
| Photo-conductive diode | A diode whose conduction changes with the light falling on it, used as a light sensor. |
