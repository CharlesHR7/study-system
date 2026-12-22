# EASA One · Module 4 — Module 05: 4.1.3 Integrated Circuits (a) — Basic Description and Operation

*Part (a) of 4.1.3 introduces the integrated circuit at level 1 for B1/B3 and level 2 for B2: what an IC is, and the basic idea of its two great families — logic circuits that decide, and linear circuits that amplify, crowned by the operational amplifier. Part (b), next module, operates them in earnest.*

---

## Lesson 5.1 — What an Integrated Circuit Is

An **integrated circuit** is a complete circuit — transistors, diodes, resistors and their interconnections — fabricated together on a single chip of semiconductor, typically silicon, and sealed in a package with pins. The chip inside a common 14-pin package may hold four logic gates or one amplifier; inside a processor, billions of transistors. The integration is the point: components built together share temperature, match each other closely, and cost almost nothing each — at the price of being unrepairable inside. Nobody solders a replacement transistor into an IC; the IC **is** the replaceable part.

Packages tell the handling story: dual-in-line (DIL) blocks with two rows of pins for through-hole boards; flat surface-mount outlines that solder to pads; pin counts from 3 to hundreds. Markings give the type number and — by notch or dot — **pin 1**, from which all pins are numbered. Every measurement and every substitution starts there: the data sheet's pin diagram is meaningless until pin 1 is found on the actual device.

Why the module insists on the basics: the IC changed what a 'component' is. The technician's unit of diagnosis moved up a level — from the junction (Module 4.1.1) to the function. A faulty IC is proven not by opening it but by its pins: supplies present, inputs sane, outputs wrong. That method — power, input, output — is the whole of IC fault-finding, and it begins with knowing what the package in front of you claims to be.

**On the ramp:** an IC with no supply voltage on its power pins is not a faulty IC — it is an unpowered one. Check the rails before the logic, every time; more 'dead chips' are dead supplies than dead silicon.

**Key terms:** *Integrated circuit (IC)* — A complete electronic circuit fabricated on a single chip of semiconductor material and sealed in a package. *Chip* — The small piece of semiconductor on which an integrated circuit is fabricated. *Dual-in-line (DIL) package* — A package with two parallel rows of pins, for through-hole mounting. *Pin 1* — The reference pin of an IC package, marked by a notch or dot, from which all other pins are numbered.

---

## Lesson 5.2 — Logic Circuits: The Basic Idea

**Logic circuits** work with two states only — high and low, 1 and 0, on and off — and combine them by rules. The elementary combinations are the **gates**: **AND** (output high only when all inputs are high), **OR** (high when any input is high), **NOT** (output the opposite of its single input), and the negated workhorses **NAND** and **NOR**. A **truth table** states each gate's whole behaviour in a few lines — every input combination, one output each. Logic is the arithmetic of conditions, and aircraft systems are full of conditions: this AND that, but NOT the other.

The basic appreciation the syllabus asks for is recognition and reasoning, not design: given a gate and its inputs, state the output; given a warning logic in words — 'the warning sounds when the gear is up AND the throttle is closed' — recognise the gate it describes. Interlocks, warnings and voting circuits in aircraft systems are logic made physical, and their diagrams are drawn in gate symbols whether the implementation is a chip, a relay rack or software.

Two levels are worth fixing now: in the common 5-volt logic families, a high is a voltage near the supply and a low near zero — but the exact thresholds belong to the family and its data sheet, a Module 5 refinement. What Module 4 asks is the idea: two states, gates, truth tables. The digital world of Module 5 is built entirely on this lesson's foundations.

**On the ramp:** read warning and interlock logic aloud as sentences — 'gear up AND throttle closed AND NOT weight-on-wheels'. If the sentence and the gate diagram disagree, one of them is wrong, and finding which is cheaper on paper than in the air.

**Key terms:** *Logic circuit* — A circuit that operates on two-state (binary) signals according to fixed rules, built from gates. *Gate* — An elementary logic circuit (AND, OR, NOT, NAND, NOR) whose output is determined by its inputs according to a truth table. *Truth table* — A table listing a logic circuit's output for every combination of its inputs. *Binary* — A two-state system — 1/0, high/low — on which logic circuits operate.

---

## Lesson 5.3 — Linear Circuits: The Basic Idea

**Linear circuits** handle signals that vary continuously — every value between the extremes means something. A microphone's millivolts, a temperature sensor's slow drift, a synchro's exact angle: all are analogue information, and the linear circuit's job is to **amplify** it faithfully — bigger, but the same shape — or to shape it deliberately (filter, integrate, compare) while keeping the continuous meaning intact. The transistor stages of modules 3 and 4 were linear circuits; the integrated versions package the same functions with matched devices and stable behaviour.

The contrast with logic is total. A logic gate is asked only to decide; a linear stage is asked to **resemble** — its output must be a scaled portrait of its input, and every departure (distortion, drift, noise added) is a defect. Hence the linear vocabulary: gain, bandwidth, offset, noise — measures of fidelity that logic never needs. Sensor amplifiers, audio stages, instrument drivers and regulator control loops across the aircraft are linear work.

Most real systems marry the families: the sensor speaks analogue, a linear stage conditions it, a converter (Module 5) hands it to logic, and logic's decision returns through a linear driver to move something analogue. Knowing which family you are looking at tells you how to test it: logic wants states and truth tables; linear wants waveforms and levels. Confuse the two and you will probe a healthy amplifier for 'stuck bits' and a healthy gate for 'distortion'.

**On the ramp:** name the family before you name the fault. A multimeter on a logic pin reads a state; an oscilloscope on a linear pin reads a story. The instrument follows the family, not the habit.

**Key terms:** *Linear circuit* — A circuit that processes continuously varying (analogue) signals, amplifying or shaping them while preserving their form. *Analogue signal* — A signal that can take any value in a continuous range, each value carrying meaning. *Amplifier* — A circuit that increases the size of a signal — voltage, current or power — while preserving its form. *Distortion* — An unwanted change in a signal's shape between input and output of a linear circuit.

---

## Lesson 5.4 — The Operational Amplifier: First Principles

The **operational amplifier (op-amp)** is the linear family's universal tool: an integrated, high-gain **differential** amplifier with two inputs — **inverting (−)** and **non-inverting (+)** — and one output, designed to be used with external **feedback** components that set its behaviour. Bare, its gain is enormous (a hundred thousand or more) and useless; with feedback, the surrounding resistors decide the gain precisely, and the op-amp's own excess makes the result stable and predictable. The name is historical: it performed mathematical **operations** — summing, integrating — in analogue computers.

Two golden rules govern every op-amp circuit, both consequences of the huge gain with negative feedback. First: **the output does whatever is needed to make the two inputs equal** — with feedback connected, the inverting input is driven to match the non-inverting input (the 'virtual earth' when that input is grounded). Second: **the inputs draw essentially no current**. From those two rules, every standard circuit in the next module — follower, comparator, integrator, differentiator — is derived in a few lines, and, more usefully, can be fault-read: if the inputs are not equal in a feedback circuit, the amplifier is saturated, broken, or unpowered.

Supplies frame everything: a classic op-amp runs from dual rails (say ±15 V) and its output can swing only within them. An input demanding more output than the rails allow ends in **saturation** — the output pinned at a rail, the rules suspended. Half of op-amp fault-finding is recognising saturation's signature and asking which input condition drove it there.

**Licence bridge:** this module teaches **sub-module 4.1.3(a), Integrated circuits — basic description and operation**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — level 1; Category B3 — level 1; Category B2 and B2L — level 2**. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** the two rules are a diagnostic instrument: powered op-amp, feedback path intact, inputs unequal — something in that list is false. Work the list in order and the fault announces itself.

**Key terms:** *Operational amplifier (op-amp)* — A high-gain integrated differential amplifier used with external feedback components to perform defined operations on signals. *Inverting input* — The op-amp input marked −; a signal here is amplified with a change of sign. *Non-inverting input* — The op-amp input marked +; a signal here is amplified without a change of sign. *Virtual earth* — The condition of the inverting input in a negative-feedback circuit, held at (near) earth potential by the amplifier's action while drawing no current.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Integrated circuit (IC) | A complete electronic circuit fabricated on a single chip of semiconductor material and sealed in a package. |
| Chip | The small piece of semiconductor on which an integrated circuit is fabricated. |
| Dual-in-line (DIL) package | A package with two parallel rows of pins, for through-hole mounting. |
| Pin 1 | The reference pin of an IC package, marked by a notch or dot, from which all other pins are numbered. |
| Logic circuit | A circuit that operates on two-state (binary) signals according to fixed rules, built from gates. |
| Gate | An elementary logic circuit (AND, OR, NOT, NAND, NOR) whose output is determined by its inputs according to a truth table. |
| Truth table | A table listing a logic circuit's output for every combination of its inputs. |
| Binary | A two-state system — 1/0, high/low — on which logic circuits operate. |
| Linear circuit | A circuit that processes continuously varying (analogue) signals, amplifying or shaping them while preserving their form. |
| Analogue signal | A signal that can take any value in a continuous range, each value carrying meaning. |
| Amplifier | A circuit that increases the size of a signal — voltage, current or power — while preserving its form. |
| Distortion | An unwanted change in a signal's shape between input and output of a linear circuit. |
| Operational amplifier (op-amp) | A high-gain integrated differential amplifier used with external feedback components to perform defined operations on signals. |
| Inverting input | The op-amp input marked −; a signal here is amplified with a change of sign. |
| Non-inverting input | The op-amp input marked +; a signal here is amplified without a change of sign. |
| Virtual earth | The condition of the inverting input in a negative-feedback circuit, held at (near) earth potential by the amplifier's action while drawing no current. |
