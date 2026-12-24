# EASA One · Module 5 — Module 05: 5.5 Logic Circuits (a) — Identification and Applications

*Sub-module 5.5(a) is logic at identification depth: the gates, their symbols and truth tables, the families they are built in, and the applications — interlocks, voters, annunciation — by which hardware makes decisions in aircraft systems.*

---

## Lesson 5.1 — The Gates: AND, OR, NOT and Their Families

A **logic gate** is a circuit with a rule: its output is a definite function of its inputs, each input and output being one of two states — 1 or 0, true or false, voltage high or low. The elementary gates are few. **AND**: output 1 only when all inputs are 1. **OR**: output 1 when any input is 1. **NOT** (the inverter): output the opposite of its single input. From these, the working family: **NAND** (AND then NOT — output 0 only when all inputs are 1), **NOR** (OR then NOT), **XOR** (exclusive OR — output 1 when the inputs differ), and XNOR. Each gate has its standard symbol — the syllabus requires **identification** on sight — and its **truth table**, the complete list of input combinations and the resulting output.

<img src="/figures/originals/and-gate-fig12-255-easa-m5-5-1.jpg" alt="AND gate logic symbol" width="720" loading="lazy" decoding="async">

*Figure — AND gate logic symbol — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-255 (U.S. Government work, public domain).*


Two facts give gates their power. First, **NAND alone is universal**: any logic function can be built from NAND gates (likewise NOR), which is why integrated circuits are full of them. Second, gates compose without limit — the output of one feeds the inputs of others, and from a handful of gate types grow adders, comparators, decoders and, at the top of the hill, processors. The applications the AMC1 names are aircraft applications: gates are how hardware votes, inhibits, interlocks and annunciates.

**On the ramp:** learn the symbols cold. On a schematic at 2 a.m., the gate shape is the sentence's verb — misread NAND for AND and the whole logic of the page inverts.

**Key terms:** *Logic gate* — A circuit whose output is a defined Boolean function of its binary inputs. *Truth table* — The complete table of a logic function's outputs for every combination of its inputs. *NAND gate* — A gate giving AND followed by NOT: output 0 only when all inputs are 1; universal — any function can be built from NANDs alone. *XOR (exclusive OR) gate* — A gate whose output is 1 when its two inputs differ, 0 when they are the same — the core of comparison and addition.


---

## Lesson 5.2 — Truth Tables and Boolean Shorthand

The **truth table** is the gate's contract, and reading one is a syllabus skill: for n inputs there are 2ⁿ rows, written in binary counting order, and the output column is the function. **Boolean algebra** is the shorthand that writes functions as expressions — A·B for AND, A+B for OR, a bar over a term for NOT — and its laws (commutative, associative, distributive, and De Morgan's rules: the NOT of an AND is the OR of the NOTs) let a designer simplify a circuit on paper before building it. You will not be asked to design, but you will be asked to **predict**: given this diagram and these inputs, what is the output? The method is unglamorous and infallible: work gate by gate from inputs to output, writing the value on each line.

De Morgan deserves its sentence because aircraft schematics use it constantly: a NAND gate drawn with inverted inputs is an OR function in disguise (and vice versa), and manufacturers draw whichever form makes the page clearer. Recognising the equivalence — bubbles at inputs mean the signal is active-low — is the difference between reading a diagram and decoding it.

**On the ramp:** active-low signals (the bubble, the bar over the name) cause more misread diagrams than any gate type. When a line is named with a bar — RESET, INHIBIT — the action happens at 0, not at 1.

**Key terms:** *Boolean algebra* — The algebra of logic: expressions using AND (·), OR (+) and NOT (bar) to describe and simplify logic functions. *De Morgan's laws* — The equivalences NOT(A·B) = NOT A + NOT B and NOT(A+B) = NOT A · NOT B, linking NAND/NOR forms. *Active-low* — A signal that performs its named action when at logic 0, shown by a bar over its name or a bubble at the pin. *Logic level* — The voltage band representing 1 (high) or 0 (low) in a given logic family.

---

## Lesson 5.3 — Logic Families and Levels: TTL, CMOS and the Aircraft's Mix

Gates are built in **families** — technologies with shared voltage levels, speeds and appetites. **TTL** (transistor-transistor logic) runs on 5 V, treats ~2 V and up as 1 and ~0.8 V and below as 0, is fast and thirsty, and its inputs float high when unconnected — a trap for the unwary. **CMOS** runs on a wide supply range, draws almost nothing at rest, switches cleanly rail to rail, and is **static-sensitive** — the bridge to 5.12. Its inputs must never float: an unterminated CMOS input wanders and takes the circuit's behaviour with it. Between families sit the level rules: a logic 1 is a **band**, not a point, with guaranteed output levels and accepted input levels and a noise margin between them — the engineering that lets logic stay logical in a electrically noisy aeroplane.

Aircraft practice adds its own discretes: **28 V discretes**, ground/open signals, and the ARINC-specified discrete inputs and outputs by which LRUs sense switch positions, weight-on-wheels, doors and squats. The logic diagram may be drawn in gates while the physical signal is a ground provided by a relay — the maintainer reads both languages on the same page.

**On the ramp:** an unconnected TTL input usually reads as 1; an unconnected CMOS input reads as whatever it likes. 'Intermittent logic' after a connector change is a floating input until proven otherwise.

**Key terms:** *TTL* — Transistor-transistor logic: a 5 V bipolar logic family, fast and relatively power-hungry, whose inputs float high. *CMOS* — Complementary metal-oxide-semiconductor logic: low static power, wide supply range, rail-to-rail outputs — and electrostatic-sensitive inputs. *Noise margin* — The difference between a family's guaranteed output level and the accepted input level — the disturbance a signal can absorb and still be read correctly. *Discrete signal* — A two-state aircraft signal — typically ground/open or 28 V/open — carrying a yes/no condition such as a switch or squat state.

---

## Lesson 5.4 — Applications: Voting, Interlocks and Annunciation

The AMC1 asks for logic **applications used in aircraft systems**, and three patterns cover most of what you will meet. **Interlocks and inhibits** are AND logic in hardware: the thrust reverser deploys only when radio altitude AND weight-on-wheels AND throttle position agree; a starter is inhibited unless its conditions AND together. **Voting** is majority logic: three channels compute, and the output follows the majority — the hardware cousin of the comparison monitoring of 5.1. **Annunciation and enabling** are OR logic: any of several faults lights the master caution; any of several doors not closed gives the warning. Latching circuits — built from cross-coupled NOR or NAND gates — remember an event after its cause has gone, which is why a fault lamp stays lit for the crew and the BITE keeps its message for you.

Read any aircraft schematic with these patterns in mind and the page organises itself: find the AND chains (permission), the OR chains (alarm), the voters (redundancy) and the latches (memory). The diagram stops being a maze and becomes a policy: what the aircraft requires before it acts, and what it refuses to forget.

**Licence bridge:** this module teaches **sub-module 5.5(a), Logic Circuits (a)**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** when an interlock 'fails safe' and blocks a function, the AND chain is doing its job with one input missing. Find the missing input — do not jumper the gate; the chain is the safety case.

**Key terms:** *Interlock* — A logic arrangement that permits an action only when all required conditions are present — AND logic applied to safety. *Voting* — A redundancy technique in which the output follows the majority of replicated channels. *Latch (flip-flop, basic)* — A logic circuit with memory: cross-coupled gates that hold a state after the input that set it has gone. *Inhibit* — A logic input or condition that blocks an action regardless of other demands.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Logic gate | A circuit whose output is a defined Boolean function of its binary inputs. |
| Truth table | The complete table of a logic function's outputs for every combination of its inputs. |
| NAND gate | A gate giving AND followed by NOT: output 0 only when all inputs are 1; universal — any function can be built from NANDs alone. |
| XOR (exclusive OR) gate | A gate whose output is 1 when its two inputs differ, 0 when they are the same — the core of comparison and addition. |
| Boolean algebra | The algebra of logic: expressions using AND (·), OR (+) and NOT (bar) to describe and simplify logic functions. |
| De Morgan's laws | The equivalences NOT(A·B) = NOT A + NOT B and NOT(A+B) = NOT A · NOT B, linking NAND/NOR forms. |
| Active-low | A signal that performs its named action when at logic 0, shown by a bar over its name or a bubble at the pin. |
| Logic level | The voltage band representing 1 (high) or 0 (low) in a given logic family. |
| TTL | Transistor-transistor logic: a 5 V bipolar logic family, fast and relatively power-hungry, whose inputs float high. |
| CMOS | Complementary metal-oxide-semiconductor logic: low static power, wide supply range, rail-to-rail outputs — and electrostatic-sensitive inputs. |
| Noise margin | The difference between a family's guaranteed output level and the accepted input level — the disturbance a signal can absorb and still be read correctly. |
| Discrete signal | A two-state aircraft signal — typically ground/open or 28 V/open — carrying a yes/no condition such as a switch or squat state. |
| Interlock | A logic arrangement that permits an action only when all required conditions are present — AND logic applied to safety. |
| Voting | A redundancy technique in which the output follows the majority of replicated channels. |
| Latch (flip-flop, basic) | A logic circuit with memory: cross-coupled gates that hold a state after the input that set it has gone. |
| Inhibit | A logic input or condition that blocks an action regardless of other demands. |
