# EASA One · Module 1 — Module 04: 1.2 Algebra — Equations, Indices and Logarithms

*This module completes sub-module 1.2 with part (b): linear equations and their solutions; indices and powers, including negative and fractional indices; binary and other applicable numbering systems; simultaneous equations and second-degree equations with one unknown; and logarithms. Note the syllabus line: part (b) is not required of Category A — its official level is Level 1 for the B categories only.*

---

## Lesson 4.1 — Linear Equations and Their Solutions

An **equation** is a statement that two expressions are equal, and solving it means finding the value of the unknown that makes the statement true. The method is a single principle: **whatever is done to one side must be done to the other**, so the balance is preserved while the unknown is isolated. Addition and subtraction are undone by their opposites; multiplication and division likewise. 3x + 5 = 20: subtract 5 from both sides, 3x = 15; divide both sides by 3, x = 5. The check is substitution — 3(5) + 5 = 20 ✓ — and it should be as automatic as the solution.

Equations with the unknown on both sides are collected first: 5x − 3 = 2x + 9 becomes 3x = 12, x = 4. Equations with brackets are expanded first, or the bracket is divided out when it stands alone. An equation with fractions is cleared by multiplying every term by the common denominator. The sequence — expand, clear fractions, collect unknowns on one side, constants on the other, divide by the coefficient — solves every linear equation the syllabus sets.

The maintenance use is **transposition**: rearranging a formula to make a different quantity the subject. The formula V = IR, transposed for current, is I = V/R; the density relation ρ = m/V, transposed for volume, is V = m/ρ. Transposition is not a new skill — it is equation-solving where the "answer" is another letter. The rule that protects it is the balance rule: a quantity that crosses the equals sign changes its operation to the inverse — added becomes subtracted, multiplied becomes divided. Quantities never simply "move over and change sign"; that shorthand works only for addition, and using it for multiplication is how formulas get corrupted.

**On the ramp:** every time you transpose a formula, verify it with numbers you already know — values that satisfy the original must satisfy the rearranged form. A transposed formula that fails a known case will fail the aircraft too.

**Key terms:** *Equation* — a statement that two expressions are equal. *Solution* — the value of the unknown that makes an equation true. *Balance rule* — whatever is done to one side of an equation must be done to the other. *Linear equation* — an equation in which the unknown appears only to the first power. *Transposition* — rearranging a formula to make a different quantity its subject. *Subject* — the quantity standing alone on one side of a formula.

---

## Lesson 4.2 — Indices and Powers: Negative and Fractional Indices

An **index** (or power, or exponent) states repeated multiplication: 10³ = 10 × 10 × 10 = 1 000. The laws of indices govern their combination, and three cover the syllabus: **multiplying adds indices** (a³ × a² = a⁵), **dividing subtracts them** (a⁵ ÷ a² = a³), and **a power of a power multiplies them** ((a²)³ = a⁶). These laws are why scientific notation works — 3 × 10⁶ × 2 × 10³ = 6 × 10⁹ — and scientific notation is the native script of the very small and the very large: a clearance of 0.000025 m is 2.5 × 10⁻⁵ m, a form in which its size can be compared at a glance.

**Negative indices** mean reciprocals: a⁻² = 1/a², and 10⁻³ = 0.001. A quantity per unit — per second, per square metre — lives naturally in negative indices in physics (s⁻¹, kg·m⁻³ for density), and reading them as "one over" keeps their meaning clear. **Fractional indices** mean roots: a^(1/2) = √a, a^(1/3) = ∛a, and a^(3/2) = (√a)³. The special case a⁰ = 1 — any non-zero number to the power zero is one — completes the set, and is the point where the laws are checked: a³ ÷ a³ = a⁰, and anything divided by itself is 1.

The examination's traps are consistent: 2³ × 2² is 2⁵ = 32, not 4⁵; (2³)² is 2⁶ = 64, not 2⁹; 5⁻² is 1/25, not −25. Each trap is a law applied where it does not belong. The defence is to expand one small case in full — write out what the powers mean — whenever a law feels uncertain.

**On the ramp:** read negative and fractional indices aloud as what they are — "per second", "the square root of". A density in kg·m⁻³ and a root in a stress formula stop being symbols and become quantities you can sanity-check.

**Key terms:** *Index (power, exponent)* — the small raised number stating how many times a base is multiplied by itself. *Base* — the number being raised to a power. *Laws of indices* — multiplying adds indices; dividing subtracts them; a power of a power multiplies them. *Negative index* — a power meaning a reciprocal: a⁻ⁿ = 1/aⁿ. *Fractional index* — a power meaning a root: a^(1/2) = √a. *Scientific notation* — a number written as a value between 1 and 10 multiplied by a power of ten.

---

## Lesson 4.3 — Binary and Other Numbering Systems; Simultaneous and Quadratic Equations

Decimal is one **numbering system** among several, chosen by habit, not by nature. **Binary** counts in twos, using only the digits 0 and 1, each place worth a power of two: 1011₂ = 8 + 0 + 2 + 1 = 11 in decimal. It is the system digital aircraft systems actually compute in — every data-bus word, every fault code's underlying value, is binary at root. **Hexadecimal** counts in sixteens, with digits 0–9 and letters A–F for ten to fifteen; it survives because one hexadecimal digit is exactly four binary digits, so 1011₂ is B₁₆ — long binary values compressed into a readable form, which is why addresses and codes in avionics documentation wear it. Converting is place-value work: expand in powers of the base to reach decimal; divide repeatedly by the base, reading remainders backwards, to leave it.

<img src="/figures/originals/place-value-fig3-35-easa-m1-4-3.jpg" alt="Place value chart" width="720" loading="lazy" decoding="async">

*Figure — Place value chart — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 3-35 (U.S. Government work, public domain).*


Two equations in two unknowns are **simultaneous equations**, solved together because neither alone has a single answer. The two standard methods are **elimination** — adding or subtracting the equations (after scaling) to remove one unknown — and **substitution** — expressing one unknown from one equation and substituting it into the other. x + y = 10 with x − y = 4 eliminates y by adding: 2x = 14, x = 7, and then y = 3. Load-sharing and mixture problems, where a total and a difference are both known, are this pattern in uniform.

A **second-degree (quadratic) equation** contains the unknown squared: x² − 5x + 6 = 0. At this syllabus level it is solved with **one unknown** by factorising — (x − 2)(x − 3) = 0 — which gives the two solutions x = 2 and x = 3, since a product is zero only when one of its factors is. Two solutions are not an error: a trajectory, an area condition or a resonance can genuinely be met at two values, and the practical question is which solution the physical situation admits — a negative length, for instance, is usually the mathematics offering a value the aircraft cannot use.

**On the ramp:** when a digital system shows a hexadecimal code, remember it is binary in shorthand — the value is a count in another base, not a label. And when an equation offers two solutions, do not discard one silently: state why the rejected value is physically impossible.

**Key terms:** *Binary* — the base-2 numbering system, digits 0 and 1. *Hexadecimal* — the base-16 numbering system, digits 0–9 and A–F. *Place value* — the worth of a digit's position, a power of the system's base. *Simultaneous equations* — two or more equations in the same unknowns, true together. *Elimination* — solving simultaneous equations by adding or subtracting them to remove an unknown. *Quadratic equation* — a second-degree equation, containing the unknown squared, with one unknown at this level.


---

## Lesson 4.4 — Logarithms

A **logarithm** is an index, asked from the other side. If 10³ = 1 000, then the logarithm of 1 000 to base 10 is 3: log₁₀(1 000) = 3. The logarithm of a number is the power to which the base must be raised to give that number. **Common logarithms** use base 10; the values worth knowing by shape are log 1 = 0, log 10 = 1, log 100 = 2 — every multiplication by ten adds exactly one to the logarithm, which is the whole point: **logarithms turn multiplication into addition**. The laws follow from the laws of indices: log(ab) = log a + log b; log(a/b) = log a − log b; log(aⁿ) = n log a.

That turning is why logarithms exist in the syllabus. Quantities that span enormous ranges — sound levels in decibels, signal strengths, the pH of a fluid, attenuation down a cable — are handled on logarithmic scales, where equal steps mean equal **ratios** rather than equal differences. A 3 dB change is a doubling or halving of power, wherever on the scale it occurs. Reading a logarithmic scale as if it were linear is the characteristic error: the distance from 10 to 100 equals the distance from 100 to 1 000, because both are one decade — one power of ten.

At this level the examination asks for the definition, the three laws, simple values to base 10, and the reading of logarithmic scales. The inverse operation completes the picture: from log x = 2.3, x = 10^2.3 ≈ 200 — the **antilogarithm**, recovering the number from its logarithm, exactly as a root recovers a base from its power.

**On the ramp:** when a value is quoted in decibels or read off a logarithmic chart, think in ratios, not differences. "Down 10 dB" is a tenfold fall in power, not a small step — and treating it as small understates the fault by a factor of ten.

**Key terms:** *Logarithm* — the power to which a base must be raised to give a given number. *Base (logarithm)* — the number being raised; common logarithms use base 10. *Common logarithm* — a logarithm to base 10, written log. *Laws of logarithms* — log(ab) = log a + log b; log(a/b) = log a − log b; log(aⁿ) = n log a. *Decibel* — a logarithmic unit expressing a power ratio; +3 dB is approximately a doubling of power. *Antilogarithm* — the number recovered from its logarithm: if log x = y, then x = 10^y.

**Licence bridge:** this module completes sub-module **1.2(b), Algebra — Equations**, of Appendix I to Part-66, whose official levels are: **Category A — not required (—); Category B1, B2, B2L and B3 — Level 1** (the Module 1 table carries a single B column). The topics are those of AMC1 to Appendix I: linear equations and their solutions; indices and powers, negative and fractional indices; binary and other applicable numbering systems; simultaneous equations and second-degree equations with one unknown; logarithms. The Module 1 examination, under Appendix II to Part-66, is: **Category A — 16 multiple-choice questions in 20 minutes; Category B1 — 32 in 40 minutes; Category B2 — 32 in 40 minutes; Category B3 — 32 in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 1 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Equation | A statement that two expressions are equal |
| Solution | The value of the unknown that makes an equation true |
| Balance rule | Whatever is done to one side of an equation must be done to the other |
| Linear equation | An equation in which the unknown appears only to the first power |
| Transposition | Rearranging a formula to make a different quantity its subject |
| Index (power, exponent) | The small raised number stating how many times a base is multiplied by itself |
| Laws of indices | Multiplying adds indices; dividing subtracts them; a power of a power multiplies them |
| Negative index | A power meaning a reciprocal: a⁻ⁿ = 1/aⁿ |
| Fractional index | A power meaning a root: a^(1/2) = √a |
| Scientific notation | A number written as a value between 1 and 10 multiplied by a power of ten |
| Binary | The base-2 numbering system, digits 0 and 1 |
| Hexadecimal | The base-16 numbering system, digits 0–9 and A–F |
| Simultaneous equations | Two or more equations in the same unknowns, true together |
| Quadratic equation | A second-degree equation containing the unknown squared |
| Logarithm | The power to which a base must be raised to give a given number |
| Decibel | A logarithmic unit expressing a power ratio |
