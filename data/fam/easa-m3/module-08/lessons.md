# EASA One · Module 3 — Module 08: 3.8 Power

*Sub-module 3.8 is short and entirely about energy accounting: power, work and energy (kinetic and potential), the dissipation of power by a resistor, the power formula, and calculations involving all three. It is not required of Category A at all — a dash in the official table — and it underpins everything from fuse ratings to starter sizing.*

---

## Lesson 8.1 — Power, Work and Energy: The Accounting Words

Three words, three different quantities, endlessly confused by the careless. **Energy** is the capacity to do work — the stored quantity, measured in **joules**: the battery's charge represents chemical energy, the raised weight holds potential energy, the moving mass holds kinetic energy. **Work** is energy transferred when a force moves something — also joules, because work and energy are the same currency changing hands. **Power** is the **rate** of doing work or spending energy: joules per second, measured in **watts**. Power is how fast; energy is how much.

The mechanical forms translate directly. Potential energy is m × g × h — mass times gravity times height; kinetic energy is ½ × m × v². An electrical system spends both: the starter's motor turns electrical energy into the kinetic energy of a spinning engine; the winch turns it into a load's potential energy. Every conversion has a price — **efficiency** — and the losses appear, without exception, as heat. There is no fourth destination for energy: what is not in the output you wanted is in the heating you did not.

The hangar arithmetic is constant. A device rated 500 watts running for two hours spends one kilowatt-hour — power × time = energy. A battery's ampere-hours times its voltage is its stored watt-hours, the honest comparison between battery sizes. Fuse and cable ratings are power-and-current decisions; duty cycles are energy budgets. **Keep the three words separate — how much, how fast, and the transfer itself — and every calculation in this sub-module is bookkeeping.**

**On the ramp:** when a component 'draws too much', ask which word is meant: power (watts, now), energy (joules, over the duty), or work (the job done). A starter is a huge power for seconds; a clock is a tiny power for years; confusing the two sizes batteries and fuses wrongly.

**Key terms:** *Power* — The rate of doing work or transferring energy, measured in watts (joules per second). *Work* — Energy transferred when a force moves its point of application; measured in joules. *Energy* — The capacity to do work, measured in joules; stored as chemical, potential, kinetic and other forms. *Watt* — The unit of power: one joule per second. *Efficiency* — The ratio of useful energy (or power) output to the total input; the remainder appears as heat.

---

## Lesson 8.2 — Dissipation of Power by a Resistor

Pass current through a resistance and electrical energy becomes heat, continuously and completely: this is **dissipation**, and it is both a tool and a threat. As a tool it is every heater on the aircraft — pitot heaters, windshield heating, galley ovens, the humble resistor dropping voltage in a dimming circuit. As a threat it is every unwanted resistance in a current path: the corroded terminal glowing under load, the chafed cable warming its bundle, the undersized wire cooking its insulation. The same law, P = I²R in the resistance, writes both stories.

Note the square. Dissipation in a given resistance grows with the **square of the current**: double the current and the heating quadruples. That is why a modest overload cooks a connector that carried its rated current coolly for years, and why the hot spot is always at the highest-resistance point of a high-current path — the joint, the crimp, the contact — where R is locally greatest and I is the full circuit current. Thermal runaway of connections is this square at work: heat loosens and oxidises the joint, resistance rises, heating rises with it.

Dissipation is also the resistor's own rating, from 3.7: every resistor is a deliberate dissipator, and its wattage rating is the rate at which it can shed heat to its surroundings without damage. Derating — running a part below its rating, more so in hot bays and at altitude where cooling air is thin — is the designer's respect for this lesson. **Where current meets resistance, heat is the product; the only engineering questions are how much, where, and whether it was invited.**

**On the ramp:** heat at a joint is I²R with the joint as R. A connector warm under load is not 'working hard' — it is failing measurably. Find it with a thermal check or a voltage-drop test under load, and fix the resistance, not the symptom.

**Key terms:** *Dissipation* — The conversion of electrical power into heat in a resistance. *Joule heating* — The heating produced by current in a resistance, proportional to I²R. *Derating* — Operating a component below its rated maximum to allow for temperature, altitude and life. *Hot spot* — A localised high-resistance point in a current path, where dissipation concentrates.

---

## Lesson 8.3 — The Power Formula: Three Faces of One Law

Electrical power has one definition and three working faces. The definition: **P = V × I** — the power transferred where a voltage V drives a current I. Substitute Ohm's Law and the other faces appear: replace V with I × R and **P = I² × R** — power from current and resistance; replace I with V ÷ R and **P = V² ÷ R** — power from voltage and resistance. Three formulas, one law, and the craft is choosing the face whose two quantities you actually know.

The faces are not interchangeable in behaviour, and the differences are examinable. In a **fixed resistance**, raising the voltage raises the power with the square — a 24-volt heater on a 28-volt bus dissipates (28/24)² ≈ 1.36 times its rating, a third again as much heat from a sixth again as much voltage. In a **fixed-current** path, power follows resistance linearly through I²R. And a device rated in watts at a stated voltage carries its resistance implicitly: a 28 V, 280 W lamp is a 2.8-ohm (hot) resistor drawing 10 amperes, whether the data plate says so or not.

Worked once, carefully: a pitot heater element of 7 ohms on a 28-volt bus. Current: I = V ÷ R = 4 amperes. Power: P = V × I = 112 watts — or directly, V² ÷ R = 784 ÷ 7 = 112 watts. Both faces agree, as they must. **When two faces disagree in your working, an arithmetic error exists; when they agree, the answer is as certain as anything in DC work.** That self-check is the professional habit this lesson exists to install.

**On the ramp:** pick the face that matches your knowns — V and I from the meter, I and R for the joint, V and R for the element — then check with a second face when the stakes justify it. Two faces agreeing is the DC equivalent of a second signature.

**Key terms:** *Power formula* — P = V × I, and by substitution P = I²R and P = V²/R. *Rated power* — The power a device is designed to consume (or deliver) at its rated voltage. *Load* — Any device consuming electrical power in a circuit. *Bus* — The main distribution conductor or point from which loads are fed.

---

## Lesson 8.4 — Calculations with Power, Work and Energy

The sub-module closes by chaining its quantities into the calculations the trade actually runs. **Energy from power and time**: E = P × t — a 1,000-watt de-ice load for 10 minutes spends 600,000 joules (about 0.167 kWh). **Battery endurance**: stored energy is voltage × ampere-hours in watt-hours — a 24 V, 40 Ah battery holds 960 watt-hours in theory, so it feeds a 96-watt load for ten ideal hours, and fewer in the cold, ageing real world — which is why endurance calculations carry margins and why the battery capacity check exists.

**Efficiency** completes the chain: η = useful power out ÷ power in. A motor drawing 560 watts and delivering 420 watts of shaft power is 75 percent efficient, and the missing 140 watts are heat in its windings and bearings — heat its cooling must shed and its designer must budget. Generator, motor, power supply, lamp: every conversion in the aircraft pays this tax, and the tax is always thermal. When a bay is hot, an efficiency somewhere is being paid for in that air.

The method across all of it is the module's standing discipline: write the quantities with their units, choose the formula whose knowns you hold, keep the units honest (seconds with watts for joules, hours with watts for watt-hours), and sanity-check the answer against the device in front of you. **A calculation that ends in a number the hardware would laugh at is wrong, however tidy the working.** Power, work and energy are the quantities maintenance actually buys, budgets and burns — the arithmetic deserves the respect of being done properly.

**Licence bridge:** this module teaches **sub-module 3.8, Power**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** endurance, efficiency, dissipation — every one is a two-line calculation with the units kept straight. Do them on paper in the hangar, not in your head over a live bus: the written working is checkable, and the check is the professionalism.

**Key terms:** *Watt-hour* — An energy unit: the energy of one watt sustained for one hour (3,600 joules). *Endurance* — The time a source can sustain a given load, from its stored energy. *Shaft power* — The mechanical power delivered at a motor's output shaft. *Duty cycle* — The pattern of on and off periods over which a device's energy and heating are averaged.

---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Power | The rate of doing work or transferring energy, measured in watts (joules per second). |
| Work | Energy transferred when a force moves its point of application; measured in joules. |
| Energy | The capacity to do work, measured in joules; stored as chemical, potential, kinetic and other forms. |
| Watt | The unit of power: one joule per second. |
| Efficiency | The ratio of useful energy (or power) output to the total input; the remainder appears as heat. |
| Dissipation | The conversion of electrical power into heat in a resistance. |
| Joule heating | The heating produced by current in a resistance, proportional to I²R. |
| Derating | Operating a component below its rated maximum to allow for temperature, altitude and life. |
| Hot spot | A localised high-resistance point in a current path, where dissipation concentrates. |
| Power formula | P = V × I, and by substitution P = I²R and P = V²/R. |
| Rated power | The power a device is designed to consume (or deliver) at its rated voltage. |
| Load | Any device consuming electrical power in a circuit. |
| Bus | The main distribution conductor or point from which loads are fed. |
| Watt-hour | An energy unit: the energy of one watt sustained for one hour (3,600 joules). |
| Endurance | The time a source can sustain a given load, from its stored energy. |
| Shaft power | The mechanical power delivered at a motor's output shaft. |
| Duty cycle | The pattern of on and off periods over which a device's energy and heating are averaged. |
