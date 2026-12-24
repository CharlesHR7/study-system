# EASA One · Module 3 — Module 07: 3.7 Resistance and Resistors

*Sub-module 3.7 has two halves with two regimes: (a) Resistance — the factors affecting it, specific resistance, the resistor colour code, series and parallel calculation, potentiometers and rheostats and the Wheatstone Bridge — examined at level 2 for the B categories; and (b) Resistors — their construction and types — examined at level 1 for the B categories only, with dashes for both A and B3 in part (b). The course teaches both halves whole.*

---

## Lesson 7.1 — Resistance and Its Factors: Specific Resistance

3.3 named resistance's four factors; this lesson puts them to work. The resistance of a uniform conductor is **R = ρL ÷ A**: proportional to its length L, inversely proportional to its cross-sectional area A, and scaled by **ρ (rho), the specific resistance or resistivity** of the material — the resistance of a unit cube of it, a property of the material itself. Copper's resistivity is about 1.7 × 10⁻⁸ ohm-metres; aluminium's about 2.8 × 10⁻⁸ — the 65-percent penalty behind 3.1's cable discussion, now with its number attached.

<img src="/figures/originals/blade-airfoil-fig7-2-easa-m3-7-1.jpg" alt="Cross-sectional area of a propeller blade airfoil" width="720" loading="lazy" decoding="async">

*Figure — Cross-sectional area of a propeller blade airfoil — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-2 (U.S. Government work, public domain).*


The formula is the wire-sizing table turned inside out. Double a cable's length and its resistance — and its voltage drop at a given current — doubles; double its diameter and the area quadruples, quartering the resistance. This is why the run to a tail load is heavier cable than the same load beside the battery, and why a coiled extension lead, a corroded strand bundle or a partially broken conductor (full length, reduced area) all announce themselves as heat and dimness at the far end.

The fourth factor, **temperature**, cuts both ways by material. Metals have a **positive temperature coefficient**: heat them and resistance rises (about 0.4 percent per degree for copper) — the cold-filament surge of 3.6 and the hot-element calculations of the trade. Carbon, semiconductors and electrolytes have **negative coefficients**: heat them and resistance falls. Devices are built from both behaviours — the thermistor of the next lessons is a deliberate negative-coefficient resistor used as a thermometer.

**On the ramp:** length, area, material, temperature — when a circuit's resistance is wrong, one of the four has changed: a longer run fitted, strands broken (area lost), a wrong material substituted, or heat doing its work. Name which factor moved before condemning the component.

**Key terms:** *Specific resistance (resistivity)* — The resistance of a unit cube of a material; the material constant ρ in R = ρL/A. *Temperature coefficient* — The fractional change of resistance per degree of temperature change; positive for metals, negative for carbon and semiconductors. *Cross-sectional area* — The area of a conductor's cut face, to which resistance is inversely proportional. *Unit cube* — The standard specimen (unit length, unit area) by which resistivity is defined.


---

## Lesson 7.2 — The Resistor Colour Code, Values and Ratings

A small resistor cannot carry printed numbers legibly, so it wears its value as **coloured bands**. The code reads from the band nearest the end: first band — first digit; second band — second digit; third band — the **multiplier** (the number of zeros); fourth band — the **tolerance**: gold ±5 percent, silver ±10 percent, no band ±20 percent. The digits follow the rainbow's electrical order — black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. A resistor banded yellow-violet-brown-gold is 4, 7, ×10: **470 ohms ±5 percent**.

Resistors are not made in every value, and the reason is tolerance itself: with ±10 percent bands, a range is covered by **preferred values** — a geometric ladder (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 in each decade for the E12 series) whose tolerance bands overlap to leave no gaps. Finer tolerances bring denser ladders (E24, E96). The technician meets this when a specified value seems oddly specific or oddly absent: the designer chose from the ladder, and the replacement must come from the same rung.

The third rating is **wattage**: the power a resistor can dissipate as heat without damage, set by its physical size and construction. A resistor run beyond its wattage does not politely limit current — it overheats, drifts in value, and can char its board or its neighbours. Value, tolerance, wattage: the three numbers define a resistor completely, and a substitution that matches only the first is two-thirds of a mistake.

**On the ramp:** read the bands before you unsolder, and replace like with like in all three ratings — ohms, tolerance and watts. A physically smaller resistor of the right value is a future hot spot wearing the correct colours.

**Key terms:** *Colour code* — The band system stating a resistor's value (digits and multiplier) and tolerance. *Multiplier band* — The band giving the power of ten by which the first digits are multiplied. *Tolerance* — The permitted percentage deviation of a resistor's actual value from its marked value. *Preferred values* — The standard geometric ladder of resistor values (E12, E24…) made for each tolerance class. *Wattage rating* — The maximum power a resistor can dissipate safely, set by its size and construction.

---

## Lesson 7.3 — Resistors in Series and Parallel; Potentiometers and Rheostats

The combination rules are the arithmetic 3.6 promised. In **series**, resistances simply add: R_total = R₁ + R₂ + R₃ — the same current meets each opposition in turn. In **parallel**, the currents divide and the resistances combine by reciprocals: 1/R_total = 1/R₁ + 1/R₂ + 1/R₃ — and the result is always **less than the smallest branch**, because every added path gives current another way through. Two equal resistors in parallel halve; in series they double. Series-parallel networks are handled by reducing the parallel groups first, then adding the series chain, exactly as 3.6's method prescribed.

Two variable forms earn their own names. The **potentiometer** is a resistor with a sliding contact dividing it into two parts; connected with all three terminals it is the voltage divider of 3.6, delivering any fraction of the applied voltage — the volume control, the position sensor, the dimmer. The **rheostat** is the same construction used with two terminals as a variable series resistance, controlling current — the panel-light rheostat of older aircraft. Construction follows duty: carbon track for light potentiometer work, wirewound where power must be handled.

The examination's favourite trap lives here: the parallel result smaller than the smallest branch feels wrong to candidates who add by instinct. Trust the physics instead — more paths, less opposition. And the second trap: a potentiometer's resistance is quoted end-to-end; the resistance from an end to the wiper is whatever the wiper's position makes it. **Read the connection before the value**: the same component is a divider, a rheostat or a fixed resistor depending on which terminals the circuit uses.

**On the ramp:** parallel always lands below the smallest branch — if your calculated answer does not, the reciprocals went wrong. And when a 'resistor fault' appears only at certain control positions, think wiper and track: a worn potentiometer is a resistor with a geography of failure.

**Key terms:** *Series combination* — Resistors in one path, whose values add to the total resistance. *Parallel combination* — Resistors in branching paths, combining by reciprocals to less than the smallest branch. *Potentiometer* — A three-terminal variable resistor used as an adjustable voltage divider. *Rheostat* — A two-terminal variable resistor used to control current in series with a load. *Wiper* — The sliding contact that taps a potentiometer's track at an adjustable point.

---

## Lesson 7.4 — Resistor Construction and the Wheatstone Bridge

Part (b) of the sub-module — the level-1 half for the B categories — is about what resistors physically are. The main constructions: **carbon composition** (a moulded rod of carbon and filler: cheap, sturdy, coarse tolerance), **carbon and metal film** (a spiral-cut film on a ceramic rod: precise, stable, the modern default), and **wirewound** (resistance wire on a former: power-capable, but inductive — its coil form makes it a small inductor, which matters in AC). Around them stand the special families: **thermistors** (temperature-sensitive, 3.7's negative-coefficient device at work), **voltage-dependent resistors** (resistance falling sharply as voltage rises — surge protection), and light-dependent resistors in sensing roles. Stability, tolerance and limitations — drift with heat, age and overload — decide which construction a designer may use where.

The sub-module's instrument is the **Wheatstone Bridge**: four resistors arranged as a diamond, a supply across one diagonal, a sensitive galvanometer across the other. When the bridge **balances** — galvanometer at zero — the ratio of one pair equals the ratio of the other, and an unknown resistance is calculated from three known ones with an accuracy no ohmmeter of its era could touch. The bridge's deeper lesson is its method: measurement by **null comparison** against standards, the ancestor of every bridge circuit in strain gauges, temperature sensing and capacitance measurement since.

In the hangar the bridge survives wherever precision resistance measurement matters — bonding and milliohm checks on structure use its descendants, and the balance idea explains why a sensor bridge (four strain gauges on a spar, three fixed resistors and a sensor in a fuel probe) outputs a small honest voltage. The construction half and the bridge half meet in one moral: **a resistor is a made thing, with a method of manufacture that sets its behaviour — and measuring resistance well is a comparison, not a glance**.

**Licence bridge:** this module teaches **sub-module 3.7, Resistance/resistor**, of Appendix I to Part-66. Its official levels are split: **part (a) Resistance — Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1. Part (b) Resistors — Category A: not required (—); Category B1 — level 1; Category B2 — level 1; Category B3: not required (—)** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a wirewound resistor is a coil — in an AC or pulsed circuit it behaves partly as an inductor, and 'the resistor was the right value' can still be the wrong part. Construction is behaviour: check the type, not just the ohms.

**Key terms:** *Carbon film resistor* — A resistor made by depositing and spiral-cutting a carbon film on a ceramic rod: precise and stable. *Wirewound resistor* — A resistor of resistance wire wound on a former: power-capable but inherently inductive. *Thermistor* — A resistor whose value changes markedly with temperature, used as a temperature sensor. *Voltage-dependent resistor* — A resistor whose value falls sharply as applied voltage rises, used for surge protection. *Wheatstone Bridge* — A four-resistor diamond circuit that measures an unknown resistance by null balance against known ratios.

---

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Specific resistance (resistivity) | The resistance of a unit cube of a material; the material constant ρ in R = ρL/A. |
| Temperature coefficient | The fractional change of resistance per degree of temperature change; positive for metals, negative for carbon and semiconductors. |
| Cross-sectional area | The area of a conductor's cut face, to which resistance is inversely proportional. |
| Unit cube | The standard specimen (unit length, unit area) by which resistivity is defined. |
| Colour code | The band system stating a resistor's value (digits and multiplier) and tolerance. |
| Multiplier band | The band giving the power of ten by which the first digits are multiplied. |
| Tolerance | The permitted percentage deviation of a resistor's actual value from its marked value. |
| Preferred values | The standard geometric ladder of resistor values (E12, E24…) made for each tolerance class. |
| Wattage rating | The maximum power a resistor can dissipate safely, set by its size and construction. |
| Series combination | Resistors in one path, whose values add to the total resistance. |
| Parallel combination | Resistors in branching paths, combining by reciprocals to less than the smallest branch. |
| Potentiometer | A three-terminal variable resistor used as an adjustable voltage divider. |
| Rheostat | A two-terminal variable resistor used to control current in series with a load. |
| Wiper | The sliding contact that taps a potentiometer's track at an adjustable point. |
| Carbon film resistor | A resistor made by depositing and spiral-cutting a carbon film on a ceramic rod: precise and stable. |
| Wirewound resistor | A resistor of resistance wire wound on a former: power-capable but inherently inductive. |
| Thermistor | A resistor whose value changes markedly with temperature, used as a temperature sensor. |
| Voltage-dependent resistor | A resistor whose value falls sharply as applied voltage rises, used for surge protection. |
| Wheatstone Bridge | A four-resistor diamond circuit that measures an unknown resistance by null balance against known ratios. |
