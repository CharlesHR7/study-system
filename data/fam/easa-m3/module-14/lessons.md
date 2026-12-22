# EASA One · Module 3 — Module 14: 3.14 Resistive, Capacitive and Inductive Circuits

*Sub-module 3.14 assembles the AC story: the phase relationships of voltage and current in L, C and R circuits — parallel, series and series-parallel — power dissipation in each, impedance, phase angle, power factor and current calculations, and the true, apparent and reactive power calculations. It is the heaviest calculating sub-module in Module 3.*

---

## Lesson 14.1 — Phase Relationships in R, L and C Circuits

Three components, three phase behaviours, and everything in this sub-module is their combination. In a **resistor**, current and voltage are **in phase** — they rise, peak and fall together, because the resistor simply obeys Ohm's Law at every instant. In an **inductor**, current **lags** voltage by 90 degrees: the back EMF fights changes, so current builds after voltage urges it. In a **capacitor**, current **leads** voltage by 90 degrees: charge must flow before the voltage it creates can exist (3.9). The mnemonic of generations: **CIVIL** — in C, I leads V; in L, V leads I (equivalently, I lags).

The opposition each reactive component offers is **reactance**, in ohms like resistance but frequency-dependent. Inductive reactance X_L = 2πfL rises with frequency and inductance — a choke is a wall to high frequencies and a doorway to DC. Capacitive reactance X_C = 1 ÷ (2πfC) falls with frequency and capacitance — a capacitor blocks DC entirely and passes high frequencies readily. Resistance, by contrast, is the same at every frequency. At 400 Hz, all of these numbers are eight times their 50 Hz selves or fractions — one more reason aircraft calculations are done at aircraft frequency, not mains habits.

Drawn as **phasors** — arrows whose length is the (RMS) value and whose angle is the phase — the three behaviours become geometry: resistance along the reference axis, inductance at +90 degrees, capacitance at −90. Series and parallel circuits then reduce to adding arrows, and the next lesson's impedance is nothing but the total arrow's length. **Phase is not a refinement of AC work; it is AC work** — the difference between the values a meter reads and the behaviour the circuit actually performs.

**On the ramp:** a current that surprises you on an AC circuit is usually a phase you forgot: the capacitor bank drawing current at 'no load', the motor's current mostly reactive. Reach for the phasor picture before the parts cannon — most AC mysteries are geometry, not damage.

**Key terms:** *Phase relationship* — The angular displacement between voltage and current in an AC circuit. *Inductive reactance (X_L)* — An inductor's opposition to AC: X_L = 2πfL, rising with frequency. *Capacitive reactance (X_C)* — A capacitor's opposition to AC: X_C = 1/(2πfC), falling with frequency. *Phasor* — An arrow representing an AC quantity's magnitude (length) and phase (angle). *CIVIL* — The mnemonic: in a Capacitor I leads V; in an inductor (L) V leads I.

---

## Lesson 14.2 — Impedance, Phase Angle and Series-Parallel Calculation

Resistance and reactance in one circuit combine not by addition but by **phasor addition at right angles**: the total opposition, **impedance (Z)**, is the hypotenuse — Z = √(R² + (X_L − X_C)²) — and the angle of the result is the circuit's **phase angle**, tan φ = (X_L − X_C) ÷ R, by which current lags (inductive circuit) or leads (capacitive circuit) the supply voltage. Ohm's Law survives the crossing to AC in the form I = V ÷ Z, with V and I in RMS. A circuit of R = 30 Ω and net reactance 40 Ω has Z = 50 Ω — the 3-4-5 triangle that examination writers love — and draws V/50 amperes at a phase angle of 53 degrees.

In **series** circuits the same current flows through all, voltages add as phasors, and at one special frequency the reactances cancel: X_L = X_C, Z = R alone, current maximum — **series resonance**, the tuned circuit's peak and the power engineer's hazard in equal measure. In **parallel** circuits the voltage is common, currents add as phasors, and the dual condition — parallel resonance — makes the combined current minimum while large currents circulate between L and C. Series-parallel networks reduce stepwise, exactly as in DC, except that every reduction is a phasor operation: components along an axis add arithmetically; components across axes add by Pythagoras.

Power dissipation belongs only to the resistance: inductors and capacitors **store and return** energy each cycle, dissipating nothing in the ideal case. The average power of the whole circuit is therefore V × I × cos φ — the power factor of the next lesson — and the heating of any AC circuit can be computed from its resistive part alone. **Reactance shapes the current; resistance spends the power.** Confusing the two accounts is the root error of AC fault-finding.

**On the ramp:** the 3-4-5 triangle is worth memorising cold — R 30, X 40, Z 50 appears in examinations and, disguised, in load calculations. And a circuit drawing heavy current yet doing little work is announcing a phase angle, not a short: measure power factor before condemning windings.

**Key terms:** *Impedance (Z)* — The total opposition to AC, combining resistance and net reactance phasorially: Z = √(R² + (X_L − X_C)²). *Phase angle* — The angle by which current lags or leads voltage in a reactive circuit. *Series resonance* — The condition X_L = X_C in series: impedance minimum (= R), current maximum. *Parallel resonance* — The condition in a parallel LC circuit where the supply current is minimum while L and C exchange large circulating currents. *Net reactance* — X_L − X_C: the signed remainder when inductive and capacitive reactances oppose.

---

## Lesson 14.3 — True, Apparent and Reactive Power; Power Factor

AC power comes in three quantities, forming the **power triangle**. **True power (P)**, in watts, is the power actually consumed — V × I × cos φ — the resistor's account, the heating and work. **Apparent power (S)**, in volt-amperes (VA), is the plain product V × I — what the generator and cables must be sized to carry, regardless of phase. **Reactive power (Q)**, in vars, is the power that sloshes back and forth into fields and out again — V × I × sin φ — doing no net work but occupying the system's capacity on its travels. The triangle closes: S² = P² + Q², and the **power factor** is cos φ = P ÷ S, the fraction of the apparent power doing honest work.

Power factor is where AC theory sends its bill. A load drawing 100 A at a power factor of 0.7 does the work of 70 A in phase; the generator, feeder and protection must nonetheless carry the full 100 A and its heating. Inductive loads — motors above all — drag the factor down (lagging); capacitance raises it back, which is why power-factor correction is capacitance deliberately fitted. Aircraft generators are rated in **kVA** as well as kW for exactly this reason: the machine's thermal limit is current (apparent), while the engine's effort is true power — two limits, two ratings, one triangle.

For the technician, the triangle explains a shelf of everyday puzzles: the generator that trips on overload with modest 'real' load (low power factor), the bus that runs hot feeding mostly motors (reactive current heating feeders), the correction capacitor bank that 'does nothing' yet relieves the system (it supplies the vars locally so the generator need not). **Watts do the work, VA fill the wires, vars ride along — and the power factor is the ratio that prices the ride.**

**On the ramp:** a generator's kVA rating is its current honesty: at poor power factor the machine reaches its thermal limit while delivering unimpressive kilowatts. When loads are mostly motors, watch the factor as faithfully as the amps — the triangle always collects.

**Key terms:** *True power (P)* — The power actually consumed, in watts: V × I × cos φ. *Apparent power (S)* — The product V × I, in volt-amperes; what generators and cables must carry. *Reactive power (Q)* — The power exchanged with fields, in vars: V × I × sin φ; it does no net work. *Power factor* — cos φ = true power ÷ apparent power; the fraction of apparent power doing work. *Power triangle* — The right-angled relation S² = P² + Q² among the three AC powers.

---

## Lesson 14.4 — Power Dissipation in L, C and R Circuits: Worked Calculations

The sub-module's calculations deserve one lesson of pure practice, because the examination will not separate them kindly. The routine for any series circuit: compute the reactances at the stated frequency (X_L = 2πfL, X_C = 1/2πfC), take the net reactance, form Z by Pythagoras with R, take I = V ÷ Z, and only then spend the results — voltage across each part (I × its ohms), phase angle from tan φ = X_net ÷ R, true power from I²R or V·I·cos φ. Worked: at 400 Hz, a coil of R = 20 Ω and X_L = 40 Ω in series with a capacitor of X_C = 25 Ω on 115 V. Net reactance = 40 − 25 = 15 Ω inductive. Z = √(20² + 15²) = 25 Ω. I = 115 ÷ 25 = 4.6 A. True power = I²R = 4.6² × 20 ≈ 423 W. Phase angle = arctan(15/20) ≈ 37°, current lagging.

Parallel circuits run the dual routine: the voltage is common, so compute each branch current separately — I_R = V ÷ R in phase, I_L = V ÷ X_L lagging 90°, I_C = V ÷ X_C leading 90° — then combine the reactive currents (they oppose: net = I_L − I_C) and take the phasor sum with I_R for the supply current. The supply current can be **smaller than a branch current** — at parallel resonance the L and C branches exchange a large circulating current while the supply feeds only the losses — a result that baffles candidates who add arithmetically and reassures technicians who find a capacitor bank 'drawing amps from nowhere'.

Dissipation closes every calculation honestly: only R dissipates, so the true power of any network is the sum of its I²R terms, in coils (winding resistance), in resistors proper, and in the load's resistive part. Check any worked answer by asking where the heat is: if the watts cannot be located in a resistance, the arithmetic has invented energy. **Reactance directs, resistance dissipates, and the books must balance in watts as strictly as in volts and amps.**

**Licence bridge:** this module teaches **sub-module 3.14, Resistive (R), capacitive (C) and inductive (L) circuits**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** work AC problems in the fixed order — reactances, net, Z, current, then spend it — and finish by locating the watts in a resistance. The order is the method; skipping steps is how plausible wrong answers are manufactured.

**Key terms:** *Circulating current* — The current exchanged between L and C in a parallel resonant circuit, larger than the supply current feeding it. *Branch current* — The current in one parallel branch, computed from the common voltage and that branch's impedance. *Worked routine* — The fixed calculation order: reactances → net reactance → impedance → current → voltages, angle and power.

---

## Module 14 Glossary

| Term | Meaning |
|---|---|
| Phase relationship | The angular displacement between voltage and current in an AC circuit. |
| Inductive reactance (X_L) | An inductor's opposition to AC: X_L = 2πfL, rising with frequency. |
| Capacitive reactance (X_C) | A capacitor's opposition to AC: X_C = 1/(2πfC), falling with frequency. |
| Phasor | An arrow representing an AC quantity's magnitude (length) and phase (angle). |
| CIVIL | The mnemonic: in a Capacitor I leads V; in an inductor (L) V leads I. |
| Impedance (Z) | The total opposition to AC, combining resistance and net reactance phasorially: Z = √(R² + (X_L − X_C)²). |
| Phase angle | The angle by which current lags or leads voltage in a reactive circuit. |
| Series resonance | The condition X_L = X_C in series: impedance minimum (= R), current maximum. |
| Parallel resonance | The condition in a parallel LC circuit where the supply current is minimum while L and C exchange large circulating currents. |
| Net reactance | X_L − X_C: the signed remainder when inductive and capacitive reactances oppose. |
| True power (P) | The power actually consumed, in watts: V × I × cos φ. |
| Apparent power (S) | The product V × I, in volt-amperes; what generators and cables must carry. |
| Reactive power (Q) | The power exchanged with fields, in vars: V × I × sin φ; it does no net work. |
| Power factor | cos φ = true power ÷ apparent power; the fraction of apparent power doing work. |
| Power triangle | The right-angled relation S² = P² + Q² among the three AC powers. |
| Circulating current | The current exchanged between L and C in a parallel resonant circuit, larger than the supply current feeding it. |
| Branch current | The current in one parallel branch, computed from the common voltage and that branch's impedance. |
| Worked routine | The fixed calculation order: reactances → net reactance → impedance → current → voltages, angle and power. |
