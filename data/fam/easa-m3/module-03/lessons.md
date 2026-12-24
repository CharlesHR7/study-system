# EASA One · Module 3 — Module 03: 3.3 Electrical Terminology

*Sub-module 3.3 fixes the working vocabulary of the whole module: potential difference, electromotive force, voltage, current, resistance, conductance, charge, conventional current flow and electron flow — each term with its unit and the factors that affect it. Every later sub-module spends these words; this one mints them.*

---

## Lesson 3.1 — Potential Difference, EMF and Voltage: The Pressure Words

Three words describe electrical pressure, and the syllabus lists them separately because they are not quite the same. **Electromotive force (EMF)** is the energy a source gives to each unit of charge it drives around a circuit — the battery's or generator's pushing strength, measured in volts. **Potential difference (p.d.)** is the energy difference between two points in a circuit — the pressure actually appearing across a component. **Voltage** is the everyday name for either quantity, the number a voltmeter reads. The unit, the **volt**, is one joule of energy per coulomb of charge.

The distinction earns its keep inside the source. A battery's EMF is fixed by its chemistry; the p.d. at its terminals under load is always less, because some of the EMF is spent pushing current through the battery's own internal resistance — the terminal voltage sags as load rises. The generator shows the same split: EMF generated inside, terminal voltage outside, the difference lost internally. **EMF is what the source makes; p.d. is what the circuit gets.** 3.5 will put numbers on the difference.

What affects these quantities follows from their definitions. EMF depends on the source: cell chemistry and cell count for a battery, flux and speed for a generator. Terminal p.d. depends additionally on the load current and the internal losses. Neither depends on the size of the wire in the corridor outside — that is resistance's territory, and confusing pressure with opposition is the error this sub-module exists to prevent.

**On the ramp:** a battery showing full voltage on a voltmeter and collapsing under load is this lesson in person: EMF healthy, terminal p.d. destroyed by internal resistance. Measure voltage under load, or you have measured the advertisement, not the battery.

**Key terms:** *Electromotive force (EMF)* — The energy per unit charge supplied by a source, driving charge around a circuit; measured in volts. *Potential difference (p.d.)* — The difference in electrical potential between two points in a circuit; the voltage appearing across a component. *Volt* — The unit of EMF and potential difference: one joule per coulomb. *Terminal voltage* — The potential difference actually available at a source's terminals under load.

---

## Lesson 3.2 — Current and Charge: The Flow Words

**Current** is the rate of flow of charge: one **ampere** is one coulomb passing a point each second. The definition ties this lesson to 3.1's unit — charge is the quantity, current is its movement, and the two are never confused by anyone who keeps the water picture straight: charge is the water, current is the flow rate, voltage is the pressure. Current is measured by an **ammeter** connected in series, so that the whole current passes through it, and its size in a circuit is set jointly by the voltage applied and the resistance opposing — the relationship 3.6 will formalise as Ohm's Law.

Charge itself, symbol **Q**, accumulates wherever flow is stored or counted: Q = I × t. The battery's capacity in ampere-hours is charge bookkeeping in work clothes — a 40 Ah battery can, in principle, deliver 40 amperes for one hour or 4 amperes for ten. The factors affecting current in a given circuit are therefore exactly the factors of the whole DC story: the source's EMF, the circuit's resistance, and time where stored charge is concerned.

Current has effects, and the effects are how the hangar detects it: **heating** (every conductor warms), **magnetic** (every current makes a field — 3.10 builds motors on it), and **chemical** (currents through electrolytes change them — 3.2's electrolysis). A current too small to feel can still be read by its magnetic effect in a clamp meter; a current in the wrong place announces itself by heat at a terminal long before it fails. The terminology is plain, but it is load-bearing: every fault report that says 'low current', 'excess current' or 'no current' is spending this lesson's words.

**On the ramp:** feel for heat, look for the magnetic effect, respect the chemical one. A hot terminal is current announcing a resistance fault; a clamp meter reads current without breaking the circuit because the magnetic effect betrays it.

**Key terms:** *Current* — The rate of flow of electric charge, measured in amperes. *Ampere* — The unit of current: one coulomb of charge passing per second. *Charge (Q)* — The quantity of electricity, measured in coulombs; Q = current × time. *Ammeter* — An instrument connected in series to measure current.

---

## Lesson 3.3 — Resistance and Conductance: The Opposition Words

**Resistance** is the opposition a material offers to current: one **ohm** is the resistance that lets one ampere flow under one volt. Every conductor has some; every load is designed with it; every fault either adds it where it is not wanted (a corroded terminal) or removes it where it is essential (a short circuit). The factors affecting a conductor's resistance are fixed in this lesson and spent in 3.7: its **length** (longer, more resistance), its **cross-sectional area** (thicker, less), its **material** (its resistivity), and its **temperature**.

The reciprocal word is **conductance**: how readily a material conducts, measured in **siemens**, G = 1/R. Conductance earns its place because parallel paths add in conductance — the arithmetic of 3.7 is cleaner in siemens when circuits branch. The pair of words is one property read from two ends, like a door described by how hard it is to push or how easily it swings; the examination uses both, and expects the candidate to move between them without hesitation.

Resistance is also the module's first controlled quantity: unlike voltage and current, which the source and the load negotiate, resistance is built into things — wire gauges, resistor values, heater elements, lamp filaments. That is why so much of maintenance is resistance measurement: the ohmmeter reads the health of coils, bonds, elements and insulation, each against a value the designer chose. **Name the resistance and you have named what the component is for.**

**On the ramp:** most electrical fault-finding is resistance accounting: too much where current must flow (heat, voltage drop), too little where it must not (shorts, breakdown). The ohmmeter is the accountant's ledger — use it with the power off and the circuit isolated, or the account will be fiction.

**Key terms:** *Resistance* — The opposition to current flow, measured in ohms. *Ohm* — The unit of resistance: the resistance allowing one ampere under one volt. *Conductance* — The reciprocal of resistance — how readily a material conducts — measured in siemens. *Siemens* — The unit of conductance, G = 1/R. *Resistivity* — The inherent resistance property of a material, deciding the resistance of a standard specimen of it.

---

## Lesson 3.4 — Conventional Flow and Electron Flow: Two Arrows, One Circuit

The last terminology pair is a matter of direction, and it confuses more candidates than any formula in the module. **Electron flow** is what physically happens in a metal: electrons, being negative, drift from the negative terminal of the source, through the external circuit, to the positive terminal. **Conventional current flow** is the older convention, fixed before the electron was understood: current is treated as flowing from **positive to negative** in the external circuit. The two arrows point opposite ways around the same circuit, and both describe the same events.

<img src="/figures/originals/inducing-a-fig12-104-easa-m3-3-4.jpg" alt="Inducing a current flow" width="720" loading="lazy" decoding="async">

*Figure — Inducing a current flow — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-104 (U.S. Government work, public domain).*


Why does the convention survive? Because nearly all of circuit theory, every circuit diagram convention, and the hand rules of 3.10 were built on it, and because for almost every calculation the direction convention cancels out — heating, voltage drops and power are identical under either arrow. Where direction genuinely matters — semiconductor devices, electrolytic cells, the deflection of an electron beam — the physics must be used, and Module 4 will say so. For Module 3's circuits, **conventional flow is the working arrow**: diagrams, meters and laws all assume it.

Inside the source itself, both arrows reverse: within the battery or generator, the source's action drives charge from its negative side to its positive side, against the external direction — which is exactly what 'source' means. Hold the complete picture: **outside, conventional current leaves the positive terminal and returns to the negative; inside, the source lifts it back up**. A candidate who can walk that loop in words will never lose marks to a direction question again.

**Licence bridge:** this module teaches **sub-module 3.3, Electrical terminology**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** when a diagram, a meter or a colleague uses the other arrow, translate before you argue. Most 'direction' disagreements on the hangar floor are two conventions describing one circuit — name which arrow you are using and the disagreement usually evaporates.

**Key terms:** *Conventional current flow* — The convention that current flows from positive to negative in the external circuit. *Electron flow* — The physical drift of electrons, from negative to positive in the external circuit. *External circuit* — The part of the circuit outside the source, where current is driven by the source's EMF. *Source* — A device (cell, battery, generator) that converts another form of energy into electrical energy.


---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Electromotive force (EMF) | The energy per unit charge supplied by a source, driving charge around a circuit; measured in volts. |
| Potential difference (p.d.) | The difference in electrical potential between two points in a circuit; the voltage appearing across a component. |
| Volt | The unit of EMF and potential difference: one joule per coulomb. |
| Terminal voltage | The potential difference actually available at a source's terminals under load. |
| Current | The rate of flow of electric charge, measured in amperes. |
| Ampere | The unit of current: one coulomb of charge passing per second. |
| Charge (Q) | The quantity of electricity, measured in coulombs; Q = current × time. |
| Ammeter | An instrument connected in series to measure current. |
| Resistance | The opposition to current flow, measured in ohms. |
| Ohm | The unit of resistance: the resistance allowing one ampere under one volt. |
| Conductance | The reciprocal of resistance — how readily a material conducts — measured in siemens. |
| Siemens | The unit of conductance, G = 1/R. |
| Resistivity | The inherent resistance property of a material, deciding the resistance of a standard specimen of it. |
| Conventional current flow | The convention that current flows from positive to negative in the external circuit. |
| Electron flow | The physical drift of electrons, from negative to positive in the external circuit. |
| External circuit | The part of the circuit outside the source, where current is driven by the source's EMF. |
| Source | A device (cell, battery, generator) that converts another form of energy into electrical energy. |
