# EASA One · Module 3 — Module 06: 3.6 DC Circuits

*Sub-module 3.6 is the calculating heart of the DC half: Ohm's Law, Kirchhoff's Voltage and Current Laws, calculations using them to find resistance, voltage and current, and the significance of the internal resistance of a supply. Three laws, endlessly applied — the examination returns to them more than to any other topic in the module.*

---

## Lesson 6.1 — Ohm's Law: The Triangle That Runs the Hangar

**Ohm's Law** states the relationship the whole DC story negotiates: the current through a conductor is proportional to the voltage across it and inversely proportional to its resistance — **I = V ÷ R**, with its two rearrangements, V = I × R and R = V ÷ I. The law holds for ohmic conductors at constant temperature, which covers the overwhelming majority of hangar arithmetic: cables, loads, heaters, lamps, coils. One volt across one ohm drives one ampere; the triangle (V over I and R) is the mnemonic every technician carries for life.

The law's power is that any one quantity betrays the other two. A landing light drawing 8 amperes from a 28-volt bus has a resistance of 3.5 ohms, whether or not anyone measures it. A cable run of 0.2 ohms carrying 40 amperes drops 8 volts before the load ever sees the bus voltage — the arithmetic behind wire sizing tables and the reason a distant load runs dim on an undersized cable. **Voltage drop is Ohm's Law applied to the wiring itself**: every conductor is a resistor, and every resistor in the path takes its share of the volts.

Two working habits follow. First, estimate before you measure: a mental Ohm's Law calculation predicts what the meter should say, and a reading far from the prediction is itself the fault clue. Second, remember the law's condition — constant temperature. A cold lamp filament has a fraction of its hot resistance, which is why lamps draw a surge at switch-on and fail at that moment; a heater element's resistance is quoted hot. The law does not fail in these cases; the resistance moved, and the law followed it.

**On the ramp:** V = I × R is the hangar's most-used sentence. Voltage drop in cables, current in loads, the resistance of a suspect coil — one triangle, three questions. Predict the reading before you connect the meter, and the meter becomes a check on your understanding, not a substitute for it.

**Key terms:** *Ohm's Law* — The law relating current, voltage and resistance: I = V/R, V = IR, R = V/I. *Voltage drop* — The potential difference appearing across a resistance through which current flows: V = I × R. *Ohmic conductor* — A conductor whose resistance stays constant (at constant temperature), so current is proportional to voltage. *Bus voltage* — The nominal voltage of the aircraft's electrical distribution system, e.g. 28 volts DC.

<img src="/figures/originals/ohms-law-fig12-40-easa-m3-6-1.jpg" alt="Ohm's law chart" width="720" loading="lazy" decoding="async">

*Figure — Ohm's law chart — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-40 (U.S. Government work, public domain).*


---

## Lesson 6.2 — Kirchhoff's Current Law: What Goes In Must Come Out

**Kirchhoff's Current Law (KCL)** is charge conservation wearing a circuit's clothes: at any junction, the sum of the currents entering equals the sum of the currents leaving. Charge does not accumulate at a junction and does not vanish from one; the junction is a crossroads, not a reservoir. From this single sentence flow the rules of parallel circuits: the total current drawn from a supply is the sum of the branch currents, because the supply junction must balance its books.

The law is the technician's everyday logic. A bus feeding a 10-ampere load and a 5-ampere load draws 15 amperes from its generator — and its circuit breaker, its feeder cable and its contactor are all sized from that sum. A current that 'disappears' — a feeder carrying 20 amperes in and loads accounting for 17 — has not vanished; it has found an unintended path, and the missing 3 amperes are leaking through insulation, moisture or a chafed bundle to structure. **Earth-leakage and short-circuit hunting is KCL with a clamp meter**: currents must balance, and where they do not, the imbalance is the fault's address.

KCL also disciplines measurement. Clamp the feeder and the branches in turn; if the numbers do not reconcile, either a branch was missed or a path exists that the diagram does not show — both discoveries worth having before anything is dismantled. The law never lies; it only reports. A candidate who treats every junction as an account that must balance will find DC circuits, however branched, to be bookkeeping rather than mystery.

**On the ramp:** currents must add up. When they do not — feeder against branches, generator output against loads — the difference is a path you have not found yet: a missed load, a leak to structure, a chafe becoming a short. Balance the books first; dismantle second.

**Key terms:** *Kirchhoff's Current Law* — At any junction, the sum of currents entering equals the sum of currents leaving. *Junction* — A point where two or more conductors join and current can divide. *Branch current* — The current in one parallel path of a circuit. *Earth leakage* — Unintended current flowing from a circuit to the airframe structure.

---

## Lesson 6.3 — Kirchhoff's Voltage Law: The Loop Must Balance

**Kirchhoff's Voltage Law (KVL)** is energy conservation around a loop: the sum of the voltages around any closed circuit is zero — the EMF supplied is exactly spent in the voltage drops of the loop. Walk around the circuit and every rise is matched by falls; the battery lifts each coulomb by its EMF, and the loads, cables and internal resistance together drop it by precisely the same amount. Nothing is left over, and nothing is missing, ever.

KVL is what makes series circuits intelligible. Resistors in series share the supply voltage **in proportion to their resistances** — the voltage divider — because the same current flows through each and each drops I × R. Two equal resistors halve the voltage between them; a 9-ohm and a 1-ohm in series put 90 percent of the voltage across the 9-ohm. The potentiometer of 3.7 is this principle with a sliding contact, and half of analogue sensing — position, pressure, fuel quantity in its resistive forms — is a voltage divider reporting a resistance as a voltage.

For fault-finding, KVL turns the voltmeter into a tracking instrument. In a healthy loop the drops account for the EMF; in a faulty one they account differently: full supply voltage appearing across an open switch or a broken wire (the open point takes the whole drop), zero across a shorted component, an unexpected share across a corroded connector. **Measure the drops around the loop and the faulty element is the one whose share is wrong** — KVL guarantees the arithmetic will point at it, because the loop must balance and only the fault can unbalance the shares.

**On the ramp:** the voltmeter walk around a dead loop is the fastest diagnosis in DC work: the component holding the whole supply voltage is the open one; the joint holding a share it should not have is the resistive one. Let the loop's accounts find the fault.

**Key terms:** *Kirchhoff's Voltage Law* — The sum of the voltages around any closed loop is zero: EMFs equal the sum of the drops. *Voltage divider* — A series arrangement in which voltage divides between resistances in proportion to their values. *Open circuit* — A break in the loop across which the full supply voltage appears. *Closed loop* — A complete conducting path around which KVL is applied.

<img src="/figures/originals/analog-autopilot-fig10-111-easa-m3-6-3.jpg" alt="Basic function of an analog autopilot system including follow-up or feedback signal" width="720" loading="lazy" decoding="async">

*Figure — Basic function of an analog autopilot system including follow-up or feedback signal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-111 (U.S. Government work, public domain).*


---

## Lesson 6.4 — Circuit Calculations and the Internal Resistance of a Supply

The sub-module's craft is combining the three laws until the circuit confesses. The method is always the same: **reduce, then calculate**. Series resistances add; parallel resistances combine by reciprocals (3.7 does this in depth); a mixed circuit is reduced step by step to one equivalent resistance, Ohm's Law gives the total current from the supply, and then the working is unwound — branch voltages by KVL and the divider, branch currents by KCL and Ohm's Law — until every quantity the question asks for is known. There is no other method, and none is needed: every DC network in the syllabus yields to patience and these three laws.

One element belongs in every realistic calculation: the supply's **internal resistance**, met in 3.5. Its significance is threefold. It **limits the current** the source can deliver — into a short circuit, the current is EMF ÷ r and nothing more. It **sags the terminal voltage** under load, by I × r, so the circuit's working voltage is less than the nameplate EMF exactly when the load is heaviest. And it **wastes power inside the source** — I²r of heating inside the battery or generator — which is why maximum power transfer and efficiency pull in opposite directions, and why a high internal resistance is the signature of a dying battery.

Put the numbers on a starter circuit and the lesson lands. A 24-volt battery with 0.05 ohm internal resistance cranking a starter that draws 300 amperes loses 15 volts inside itself at the first instant — the starter sees 9 volts until current settles. Everything in heavy-current design fights this arithmetic: short fat cables, clean tight terminals, batteries kept charged and warm. **Internal resistance is the tax every source collects; good maintenance keeps the rate low.**

**Licence bridge:** this module teaches **sub-module 3.6, DC circuits**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** reduce, calculate, unwind — and never leave the internal resistance out of a heavy-current calculation. The starter circuit that 'should work on paper' fails in the hangar because the paper forgot the battery's own resistance and the cables'. Include them, and paper and hangar agree.

**Key terms:** *Equivalent resistance* — The single resistance that draws the same current from the supply as the network it replaces. *Terminal voltage* — The voltage at a source's terminals under load: EMF − I × r. *Short-circuit current* — The current a source delivers into a short: EMF divided by its internal resistance. *Maximum power transfer* — The condition (load resistance equal to internal resistance) at which a source delivers maximum power to a load — at only 50 percent efficiency.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Ohm's Law | The law relating current, voltage and resistance: I = V/R, V = IR, R = V/I. |
| Voltage drop | The potential difference appearing across a resistance through which current flows: V = I × R. |
| Ohmic conductor | A conductor whose resistance stays constant (at constant temperature), so current is proportional to voltage. |
| Bus voltage | The nominal voltage of the aircraft's electrical distribution system, e.g. 28 volts DC. |
| Kirchhoff's Current Law | At any junction, the sum of currents entering equals the sum of currents leaving. |
| Junction | A point where two or more conductors join and current can divide. |
| Branch current | The current in one parallel path of a circuit. |
| Earth leakage | Unintended current flowing from a circuit to the airframe structure. |
| Kirchhoff's Voltage Law | The sum of the voltages around any closed loop is zero: EMFs equal the sum of the drops. |
| Voltage divider | A series arrangement in which voltage divides between resistances in proportion to their values. |
| Open circuit | A break in the loop across which the full supply voltage appears. |
| Closed loop | A complete conducting path around which KVL is applied. |
| Equivalent resistance | The single resistance that draws the same current from the supply as the network it replaces. |
| Terminal voltage | The voltage at a source's terminals under load: EMF − I × r. |
| Short-circuit current | The current a source delivers into a short: EMF divided by its internal resistance. |
| Maximum power transfer | The condition (load resistance equal to internal resistance) at which a source delivers maximum power to a load — at only 50 percent efficiency. |
