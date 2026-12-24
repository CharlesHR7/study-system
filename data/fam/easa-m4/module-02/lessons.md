# EASA One · Module 4 — Module 02: 4.1.1 Diodes (b) — Operation and Function

*Part (b) of 4.1.1 is the B2 depth on diodes: the material science under the junction, bias in detail, the parameters on a data sheet, the classic diode circuits — clippers, clampers, rectifiers, multipliers — and the special diodes examined one by one. B1 and B3 are not examined on this part; B2 is, at level 2. The course teaches it to all, and the bridge says plainly whose paper it feeds.*

---

## Lesson 2.1 — Semiconductor Materials: Electrons, Holes and Doping

Pure silicon is a poor conductor — an **intrinsic** semiconductor. Its atoms share electrons in a crystal lattice, and only heat frees a few carriers. Engineering begins with **doping**: adding trace impurity atoms to make **extrinsic** material. A **donor** impurity (five outer electrons, e.g. phosphorus) contributes a free electron per atom — **n-type** material, whose **majority carriers** are electrons and minority carriers are holes. An **acceptor** impurity (three outer electrons, e.g. boron) leaves a vacancy per atom — **p-type** material, majority holes, minority electrons.

The naming traps the unwary: n-type material is not negatively charged. Donor atoms are locked in the lattice; the material as a whole stays electrically neutral — 'n' names the sign of the **majority carrier**, not of the block. The same holds for p-type. Charge neutrality breaks only at junctions and surfaces, which is exactly where the devices live.

Electron configuration decides everything downstream. Silicon's four outer electrons make the lattice; the dopant's one extra or one missing electron makes the carrier population — parts per million of impurity change conductivity by orders of magnitude. That is why semiconductor manufacture is a clean-room discipline, and why a device's behaviour is set at its birth: no maintenance action re-dopes a junction.

**On the ramp:** you cannot repair a semiconductor's material — only replace the device. But knowing n from p, and majority from minority, is what makes every junction explanation in this module more than a picture.

**Key terms:** *Intrinsic semiconductor* — A pure semiconductor whose conduction comes only from carriers freed by heat within the material itself. *Donor* — An impurity atom that contributes a free electron to the crystal, producing n-type material. *Acceptor* — An impurity atom that accepts an electron and leaves a hole, producing p-type material. *Majority carrier* — The carrier type present in the greater number in a material — electrons in n-type, holes in p-type.

---

## Lesson 2.2 — The Junction at Work: No Bias, Forward Bias, Reverse Bias

Join p to n and carriers diffuse across the boundary — electrons from n filling holes in p near the junction — leaving the **depletion region**: a zone swept clear of free carriers, with fixed charged atoms on each side and a **barrier potential** across it (about 0.7 V in silicon). With **no external voltage**, diffusion and the barrier's drift balance exactly; no net current flows. The junction sits in equilibrium, holding its barrier like a loaded spring.

**Forward bias** — positive to p, negative to n — pushes carriers toward the junction, narrows the depletion region and lowers the barrier. Past the knee, majority carriers flood across: current rises steeply and the diode conducts, holding roughly its barrier voltage across itself. **Reverse bias** — positive to n, negative to p — pulls carriers away, widens the depletion region and raises the barrier; only the minority carriers' tiny **leakage (saturation) current** flows, nearly independent of voltage, until **breakdown**: Zener breakdown by field effect at low voltages, avalanche breakdown by carrier multiplication at higher ones, and heavy reverse current the device may or may not survive.

Every diode behaviour in service is one of these three states. A rectifier is a junction herded between forward and reverse fifty or four hundred times a second. A 'shorted' diode has lost its depletion region entirely; an 'open' diode never rebuilds the path across it. Bias is not a chapter of theory — it is the whole biography of the device.

**On the ramp:** when a diode's behaviour in a circuit puzzles you, name its bias state first. Forward, reverse, or at breakdown — one of the three is true, and each has a short list of explanations.

**Key terms:** *Barrier potential* — The voltage across the depletion region of an unbiased junction — about 0.7 V in silicon, 0.3 V in germanium. *Leakage current* — The small reverse current carried by minority carriers, nearly independent of reverse voltage until breakdown. *Avalanche breakdown* — Breakdown in which carriers gain enough energy to free further carriers by collision, multiplying the reverse current. *Zener breakdown* — Breakdown by direct field rupture of bonds in a heavily doped junction, occurring at a sharp, stable voltage.

---

## Lesson 2.3 — Diode Parameters and Diode Circuits: Clipping, Clamping and Rectification

A data sheet speaks in **parameters**, and part (b) names the set: **peak inverse voltage (PIV)** — the most reverse voltage the diode may block; **maximum forward current**; **frequency** limits set by junction charge storage; **leakage current**; and **power dissipation** — forward drop times forward current, the heat budget the mounting must remove. Exceed any one and the device fails on its own schedule, not yours: ratings are the junction's physics written as promises.

The classic circuits follow. A **clipping circuit** uses a diode to cut a waveform at a chosen level — everything above the diode's conduction point is passed to a load or shorted away, protecting a sensitive input. A **clamping circuit** uses a diode with a capacitor to shift a waveform's whole level, pinning its peak to a reference — the DC restorer of older instruments. **Rectifiers** are the heavy industry: **half-wave** (one diode, one half-cycle used), **full-wave** (two diodes with a centre-tapped transformer, or four in a **bridge**, both halves used), and **voltage multipliers** — doubler and tripler ladders of diodes and capacitors that build high DC from modest AC, as ignition and older CRT circuits did.

<img src="/figures/originals/full-wave-fig12-216-easa-m4-2-3.jpg" alt="Full-wave bridge rectifier" width="720" loading="lazy" decoding="async">

*Figure — Full-wave bridge rectifier — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-216 (U.S. Government work, public domain).*


Read each circuit by following one half-cycle at a time and asking of every diode: forward or reverse, right now? The waveform at the output is simply the sum of those answers. That discipline — bias first, waveform second — is the entire method of diode circuit analysis, and the examination's circuits all yield to it.

**On the ramp:** in the hangar these circuits appear as power supplies, surge clippers at box inputs and clamp networks in instruments. The names differ by manual; the bias question never does.

**Key terms:** *Peak inverse voltage (PIV)* — The maximum reverse voltage a diode is rated to withstand without breakdown. *Clipping circuit* — A diode circuit that removes the part of a waveform above or below a chosen level. *Clamping circuit* — A diode-and-capacitor circuit that shifts a waveform so its peak is held at a chosen (usually zero) level. *Bridge rectifier* — A four-diode arrangement that rectifies both half-cycles of an AC input without a centre-tapped transformer.


---

## Lesson 2.4 — Special Diodes in Detail: Zener, Tunnel, Varactor, Schottky and the Controlled Rectifiers

The **Zener diode** is built to live at breakdown: heavily doped, with a sharp, stable reverse breakdown at its marked Zener voltage, it is run deliberately in reverse breakdown with current limited by a series resistor, holding its voltage nearly constant — the reference and regulator of simple power supplies. The **tunnel diode** is doped harder still, until its forward curve grows a region of **negative resistance** — current falling as voltage rises — once prized in oscillators and fast switches. The **varactor (varicap)** is a junction used as a voltage-controlled capacitor: reverse bias widens the depletion region and lowers capacitance, so a voltage tunes a circuit, as in electronic tuning and frequency control.

<img src="/figures/originals/zener-diode-fig9-72-easa-m4-2-4.jpg" alt="Zener diode" width="720" loading="lazy" decoding="async">

*Figure — Zener diode — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-72 (U.S. Government work, public domain).*


The **hot-carrier (Schottky) diode** replaces one side of the junction with metal: no minority-carrier storage, so it switches extremely fast and drops only about 0.3 V forward — the rectifier of high-frequency and low-voltage power circuits. The **current-carrier diode** family and the **light-activated SCR (LASCR)** complete the official list: the LASCR is a thyristor whose gate is a window — light, not a wire, triggers it — isolating control from power in high-voltage switching. And the two devices part (b) previews for the next modules: the **bipolar transistor** and the **field-effect transistor** both grow from this same junction physics, which is why they are named here.

One line unites the family: every special diode is the plain junction with one property exaggerated — breakdown made stable, capacitance made variable, storage made zero, triggering made optical. Learn the plain junction properly and each special device is a footnote, not a new subject.

**Licence bridge:** this module teaches **sub-module 4.1.1(b), Diodes — operation and function**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — not required (—); Category B3 — not required (—); Category B2 and B2L — level 2**. B1 and B3 candidates meet this material only as background; the B2 paper examines it. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a Zener found hot in service is usually doing its job — breakdown with limited current is its working state. Check the limiting resistor and the load before condemning the diode that is holding its voltage exactly as designed.

**Key terms:** *Zener diode* — A diode designed to operate in reverse breakdown at a sharp, stable voltage, used for voltage reference and regulation. *Tunnel diode* — A heavily doped diode whose forward characteristic has a negative-resistance region, used in oscillators and fast switches. *Varactor diode* — A diode used as a voltage-controlled capacitor; reverse bias changes its junction capacitance. *Schottky (hot-carrier) diode* — A metal-semiconductor diode with very fast switching and a low forward drop of about 0.3 V.


---

## Module 2 Glossary

| Term | Meaning |
|---|---|
| Intrinsic semiconductor | A pure semiconductor whose conduction comes only from carriers freed by heat within the material itself. |
| Donor | An impurity atom that contributes a free electron to the crystal, producing n-type material. |
| Acceptor | An impurity atom that accepts an electron and leaves a hole, producing p-type material. |
| Majority carrier | The carrier type present in the greater number in a material — electrons in n-type, holes in p-type. |
| Barrier potential | The voltage across the depletion region of an unbiased junction — about 0.7 V in silicon, 0.3 V in germanium. |
| Leakage current | The small reverse current carried by minority carriers, nearly independent of reverse voltage until breakdown. |
| Avalanche breakdown | Breakdown in which carriers gain enough energy to free further carriers by collision, multiplying the reverse current. |
| Zener breakdown | Breakdown by direct field rupture of bonds in a heavily doped junction, occurring at a sharp, stable voltage. |
| Peak inverse voltage (PIV) | The maximum reverse voltage a diode is rated to withstand without breakdown. |
| Clipping circuit | A diode circuit that removes the part of a waveform above or below a chosen level. |
| Clamping circuit | A diode-and-capacitor circuit that shifts a waveform so its peak is held at a chosen (usually zero) level. |
| Bridge rectifier | A four-diode arrangement that rectifies both half-cycles of an AC input without a centre-tapped transformer. |
| Zener diode | A diode designed to operate in reverse breakdown at a sharp, stable voltage, used for voltage reference and regulation. |
| Tunnel diode | A heavily doped diode whose forward characteristic has a negative-resistance region, used in oscillators and fast switches. |
| Varactor diode | A diode used as a voltage-controlled capacitor; reverse bias changes its junction capacitance. |
| Schottky (hot-carrier) diode | A metal-semiconductor diode with very fast switching and a low forward drop of about 0.3 V. |
