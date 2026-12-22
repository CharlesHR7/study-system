# EASA One · Module 3 — Module 09: 3.9 Capacitance and Capacitors

*Sub-module 3.9 introduces the first storage component of AC work: the capacitor — its operation and function, the factors affecting capacitance, types and construction, colour coding, series and parallel calculation, exponential charge and discharge with time constants, the phase relationship of voltage and current, and the testing of capacitors.*

---

## Lesson 9.1 — The Capacitor: Operation, Function and the Factors of Capacitance

A **capacitor** is two conductors separated by an insulator — plates and **dielectric** — and its function is to **store charge**, and with it energy, in the electrostatic field between its plates. Connect a DC source and current flows briefly: electrons accumulate on one plate and leave the other, until the plates' voltage equals the source's and flow stops. The capacitor has not conducted — no charge crossed the dielectric — yet energy now sits in the field, ready to be returned when the circuit allows. **Capacitance** is the measure of the trick: charge stored per volt applied, C = Q ÷ V, in **farads** — a unit so large that aircraft work lives in microfarads and picofarads.

The factors affecting capacitance are geometric and material, and the syllabus lists them exactly: capacitance rises with the **area of the plates** (more room for charge), falls with the **distance between plates** (a weaker field for the same voltage), rises with the **number of plates** (multi-plate stacks are parallel capacitors in one case), and scales with the **dielectric** — its **dielectric constant** (relative permittivity) multiplies the vacuum value: mica about 5–7, ceramics far higher, air 1 by definition. Working voltage and voltage rating complete the specification: the dielectric's thickness and strength set the maximum voltage before breakdown turns the capacitor into a conductor, destructively.

Construction follows the factors: foil and film rolled tight for area in small volume, electrolytic capacitors growing their dielectric as an oxide film a molecule thick (huge capacitance, polarised, voltage-sensitive), ceramic discs for small values at high frequency, mica where stability is king. Every type is the same equation wearing different engineering — area up, distance down, dielectric chosen — and every failure is the equation's revenge: punctured dielectric, dried electrolyte, lost area.

**On the ramp:** a capacitor is a field in a can. Treat a big one as charged until you have proved otherwise — power capacitors store enough to bite, and they recharge themselves from dielectric absorption after a casual short. Discharge properly, through a resistance, and verify with a meter.

**Key terms:** *Capacitor* — A device of two conductors separated by a dielectric, storing charge and energy in an electrostatic field. *Capacitance* — The charge stored per volt applied, C = Q/V, measured in farads. *Farad* — The unit of capacitance: one coulomb stored per volt. *Dielectric* — The insulating material between a capacitor's plates, whose constant scales the capacitance. *Dielectric constant* — The factor by which a dielectric multiplies the capacitance compared with vacuum (air ≈ 1). *Voltage rating* — The maximum voltage a capacitor's dielectric can withstand continuously without breakdown.

---

## Lesson 9.2 — Capacitor Types, Construction and Colour Coding

The families of capacitors divide by dielectric, and each family has a temperament. **Electrolytic** capacitors (aluminium or tantalum) form their dielectric as a microscopically thin oxide on the plate itself: enormous capacitance in small volume, but **polarised** — connect one backwards and it will overheat and vent — and intolerant of overvoltage and age, their electrolyte slowly drying over the years. **Film** capacitors (paper, polyester, polypropylene) are the general-purpose middle: moderate values, robust, self-healing in some constructions. **Ceramic** capacitors give small values with excellent high-frequency behaviour, some types drifting with temperature and voltage by design class. **Mica** and air capacitors serve where stability and low loss are worth their price, in tuned and reference circuits.

Like resistors, small capacitors wear **colour codes** and, increasingly, printed numeric codes: digits and multiplier in picofarads, with letters for tolerance. The reading discipline is the same as 3.7's — value, tolerance, and the third rating, here **voltage** — and the substitution discipline likewise: match all three, and for electrolytics match the polarity and the ripple duty too, because an electrolytic in a power-supply filter lives a harder thermal life than its capacitance alone suggests.

Testing closes the lesson, ahead of its fuller treatment in lesson 4 of this module: an ohmmeter across a discharged capacitor should show a kick toward low resistance falling back toward infinity as the part charges from the meter — the signature of a healthy capacitance; a steady low reading is a short, a steady infinity with no kick is an open or a dried-out electrolytic that has lost its capacitance. The capacitance meter and the ESR meter refine the verdict. **A capacitor is judged by three numbers and one behaviour: value, voltage, tolerance — and whether it still acts like a capacitor at all.**

**On the ramp:** polarity is not a suggestion on an electrolytic: reversed, it is a small pressure vessel with a vent and a grudge. Check the markings twice on replacement — the stripe usually marks the negative — and never power a board 'to see' with a suspect can unb examined.

**Key terms:** *Electrolytic capacitor* — A capacitor whose dielectric is a thin oxide film formed on its plate; high capacitance, polarised. *Film capacitor* — A capacitor using plastic or paper film as dielectric; general-purpose and robust. *Ceramic capacitor* — A capacitor with a ceramic dielectric; small values, good high-frequency behaviour. *Polarised* — Requiring connection in one polarity only; reversal damages the component. *ESR* — Equivalent series resistance — the small internal resistance of a real capacitor, rising as electrolytics age.

---

## Lesson 9.3 — Capacitors in Series and Parallel; Charge and Discharge

Capacitors combine by the **opposite** rules to resistors, and the reversal is the lesson. In **parallel**, plates effectively join: areas add, so capacitances **add** — C_total = C₁ + C₂ + C₃ — and every capacitor sees the full voltage. In **series**, the dielectric distances effectively add: capacitances combine by **reciprocals** — 1/C_total = 1/C₁ + 1/C₂ — the total is less than the smallest, and the voltage divides between them, the smallest capacitor taking the largest share. Two equal capacitors: parallel doubles, series halves — the mirror image of the resistor rules, because capacitance grows with area and shrinks with separation.

Charging and discharging are not instant; they follow the **exponential curve**. Connect a capacitor through a resistance to a source and its voltage climbs steeply at first, then ever more slowly toward the source voltage; discharge mirrors the fall. The pace is set by the **time constant**, τ = C × R — seconds when farads meet ohms — and the working rule is that in one time constant the voltage completes about 63 percent of its journey, and in five time constants it is, for practical purposes, arrived. Every timing circuit, filter and delay on the aircraft is this curve employed; every 'soft start' and 'hold-up' is this curve endured.

The phase relationship completes the AC preparation: in a capacitor, **current leads voltage by 90 degrees** — current must flow first to pile up the charge whose voltage follows. Remember it with the capacitor's nature: voltage is the result of charge accumulated, so voltage necessarily lags the flow that accumulates it. 3.14 will build the whole R-L-C story on this lead and the inductor's opposite lag.

**On the ramp:** series capacitors share voltage unequally — the smallest takes the most — so a series string for high voltage needs matched parts and often balancing resistors. And a 'failed' timing circuit is often a capacitor whose value has drifted: the time constant is C wearing a watch.

**Key terms:** *Parallel capacitors* — Capacitors across the same voltage, whose capacitances add. *Series capacitors* — Capacitors in one path, combining by reciprocals to less than the smallest value. *Time constant* — τ = C × R: the time for a charging capacitor to reach about 63 percent of its final voltage. *Exponential curve* — The steep-then-slowing shape of capacitor charge and discharge. *Current leads voltage* — In a capacitor, current reaches its peak a quarter-cycle (90°) before voltage.

---

## Lesson 9.4 — Testing Capacitors — and Respecting Stored Charge

**Testing a capacitor** is a graded craft. The ohmmeter kick test of lesson 2 screens for shorts and opens. A **capacitance meter** reads the value against its marking and tolerance — the dried electrolytic confesses here, often at half its printed microfarads. An **ESR meter** reads the equivalent series resistance in circuit, catching the power-supply capacitor that measures 'correct' in value yet runs hot and lets ripple through because its internal resistance has climbed with age. And the insulation/leakage test — charging to rated voltage and watching the leakage current — judges the dielectric itself, the property the voltage rating promises.

Behind the testing stands a safety fact the syllabus expects to be instinct: **a capacitor is an energy store that does not ask permission**. Large capacitors — power-supply reservoirs, flash and ignition units, anything with a warning label — hold their charge after power is removed, sometimes for days, and dielectric absorption can resurrect a voltage on terminals that were shorted and left. The discipline is mechanical: isolate, wait the prescribed time, discharge through a proper resistor (never a screwdriver — the spark pits the terminals and can damage the part), verify with a meter, and only then touch.

Capacitors close the DC-to-AC bridge of the module. They block DC in steady state yet pass AC by their perpetual charge and discharge; they store without chemistry; they shift phase by a quarter cycle. Filters in 3.16, coupling and decoupling everywhere, timing in every box — all of it is this sub-module's component at work. The technician who can state its factors, read its codes, combine it, time it and test it owns 3.9 whole.

**Licence bridge:** this module teaches **sub-module 3.9, Capacitance/capacitor**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** discharge through a resistor, verify with a meter, then touch — in that order, every time. The capacitor you 'already shorted' can recover a voltage from its own dielectric while you fetch the spanner.

**Key terms:** *Leakage current* — The small current that flows through a real dielectric under voltage; a test of dielectric health. *Dielectric absorption* — The tendency of a discharged capacitor to recover part of its voltage after being shorted. *Ripple* — The AC component remaining on a DC supply, which filter capacitors exist to smooth. *Decoupling* — Using a capacitor to hold a local supply voltage steady and shunt noise away from a circuit.

---

## Module 9 Glossary

| Term | Meaning |
|---|---|
| Capacitor | A device of two conductors separated by a dielectric, storing charge and energy in an electrostatic field. |
| Capacitance | The charge stored per volt applied, C = Q/V, measured in farads. |
| Farad | The unit of capacitance: one coulomb stored per volt. |
| Dielectric | The insulating material between a capacitor's plates, whose constant scales the capacitance. |
| Dielectric constant | The factor by which a dielectric multiplies the capacitance compared with vacuum (air ≈ 1). |
| Voltage rating | The maximum voltage a capacitor's dielectric can withstand continuously without breakdown. |
| Electrolytic capacitor | A capacitor whose dielectric is a thin oxide film formed on its plate; high capacitance, polarised. |
| Film capacitor | A capacitor using plastic or paper film as dielectric; general-purpose and robust. |
| Ceramic capacitor | A capacitor with a ceramic dielectric; small values, good high-frequency behaviour. |
| Polarised | Requiring connection in one polarity only; reversal damages the component. |
| ESR | Equivalent series resistance — the small internal resistance of a real capacitor, rising as electrolytics age. |
| Parallel capacitors | Capacitors across the same voltage, whose capacitances add. |
| Series capacitors | Capacitors in one path, combining by reciprocals to less than the smallest value. |
| Time constant | τ = C × R: the time for a charging capacitor to reach about 63 percent of its final voltage. |
| Exponential curve | The steep-then-slowing shape of capacitor charge and discharge. |
| Current leads voltage | In a capacitor, current reaches its peak a quarter-cycle (90°) before voltage. |
| Leakage current | The small current that flows through a real dielectric under voltage; a test of dielectric health. |
| Dielectric absorption | The tendency of a discharged capacitor to recover part of its voltage after being shorted. |
| Ripple | The AC component remaining on a DC supply, which filter capacitors exist to smooth. |
| Decoupling | Using a capacitor to hold a local supply voltage steady and shunt noise away from a circuit. |
