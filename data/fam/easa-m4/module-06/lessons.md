# EASA One · Module 4 — Module 06: 4.1.3 Integrated Circuits (b) — Description and Operation

*Part (b) of 4.1.3 operates the integrated circuits of part (a) at B2 level 2: logic circuits in operation, the op-amp's standard jobs — follower, comparator, integrator, differentiator — feedback's effect on performance, and the ways stages are connected. B1 and B3 are not examined on this part.*

---

## Lesson 6.1 — Logic Circuits in Operation

Operating logic means chaining gates into functions. Combinations of AND, OR and NOT build any decision: an **exclusive-OR** (output high when the inputs differ) checks two signals against each other; **NAND** alone can build every other gate — wire NANDs as NOT, AND-then-NAND as AND — which is why whole systems were built from NAND packages. Reading a logic diagram is reading sentences: follow each gate's truth table, carry the states forward, and the final output is the conclusion the circuit draws from its inputs.

Sequential logic adds memory to the gates: the **flip-flop** of module 4, built from cross-coupled gates, holds a state after its inputs change; chains of flip-flops count, divide frequencies and store the bits that Module 5 develops into computers. Combinational logic answers its present inputs; sequential logic answers its inputs **and its history** — the difference between a decision and a record.

In operation, two disciplines matter. **Unused inputs** are never left floating in real equipment — a floating input wanders with stray charge and the gate obeys the wander; data sheets prescribe tying them high or low. And **timing** is real: each gate delays its answer by nanoseconds, and paths of different lengths can race, producing brief wrong outputs (glitches) at transitions — invisible to a meter, visible to a fast counter downstream. Logic is exact about states and careless about nothing else; the technician must supply the care.

**On the ramp:** a logic fault that 'cannot be repeated' on the bench is often a race or a floating input — conditions, not components. Recreate the conditions (temperature, vibration, the exact input sequence) before replacing the silicon that merely reported them.

**Key terms:** *Exclusive-OR (XOR)* — A gate whose output is high when its inputs are different. *Combinational logic* — Logic whose outputs depend only on the present inputs. *Sequential logic* — Logic whose outputs depend on the present inputs and on the circuit's previous state (memory). *Floating input* — An input left unconnected, free to wander with stray charge and cause erratic operation.

---

## Lesson 6.2 — The Op-Amp at Work: Follower, Comparator, Integrator and Differentiator

Four connections do most op-amp work. The **voltage follower**: output tied straight back to the inverting input, input signal on the non-inverting — gain exactly one, input resistance enormous, output resistance tiny: the buffer that lets a delicate sensor drive a hungry load. The **comparator**: no feedback at all — the op-amp's huge open-loop gain drives the output to one rail or the other depending on which input is higher: an analogue question ('is this above that?') answered with a digital edge, the bridge between the families.

The **integrator** puts a capacitor in the feedback path: a steady input voltage produces an output that ramps steadily — the output is the accumulated total (integral) of the input, used in timers, ramp generators and control loops that must eliminate steady error. The **differentiator** swaps the components — capacitor at the input, resistor in feedback: its output is proportional to the **rate of change** of the input, a steady input giving zero, a sudden step giving a spike — edge detection and rate sensing, at the price of amplifying high-frequency noise, which real designs tame.

Each circuit is the two golden rules with different furniture. Follower: inputs equal, so output equals input. Integrator: input current, forbidden to enter the op-amp, must flow into the capacitor — and capacitor current is ramping voltage. Learn to narrate each circuit that way and no op-amp diagram in the examination is a stranger: it is a rule you know wearing components you can name.

**On the ramp:** identify an op-amp's job from its feedback component before reading values: resistor — amplifier; capacitor — integrator; nothing (open loop) — comparator; direct wire — follower. The furniture announces the function.

**Key terms:** *Voltage follower* — An op-amp connection with unity gain, very high input resistance and low output resistance, used as a buffer. *Comparator* — An op-amp used open-loop (or with slight positive feedback) to compare two voltages, its output switching between rails. *Integrator* — An op-amp circuit with a capacitor in the feedback path whose output is the time-integral of the input. *Differentiator* — An op-amp circuit with a capacitor at the input whose output is proportional to the input's rate of change.

---

## Lesson 6.3 — Feedback: Negative, Positive and Performance

**Feedback** returns a fraction of the output to the input, and its sign is destiny. **Negative feedback** — returned to the inverting input — subtracts from the input: gain falls, and in exchange everything else improves: **bandwidth** widens, **distortion** falls, gain becomes set by the feedback components rather than by the device, and input/output resistances are shaped to order. The op-amp's raw gain is spent buying this predictability; the bargain is the foundation of all precision analogue work.

**Positive feedback** — returned to the non-inverting input — adds to the input: the circuit assists its own transitions until it saturates, which is useless for amplification and priceless for switching. It gives the comparator its decisiveness and, with two thresholds, the **hysteresis** of the Schmitt trigger: once switched, the circuit demands the input retreat past a different, further threshold before switching back, so noise straddling a single threshold cannot make it chatter.

Performance is the balance sheet. An op-amp's open-loop gain falls with frequency; negative feedback trades that surplus for a flat, wide band — the **gain-bandwidth** bargain. Too much phase shift around the loop at some frequency can turn negative feedback positive there, and the amplifier oscillates — the reason compensation and layout matter. Feedback is not a feature of op-amp circuits; it **is** the circuit, and the device merely its engine.

**On the ramp:** when an amplifier oscillates 'for no reason', ask what the feedback loop sees at the oscillation frequency — a dried capacitor or a changed layout can turn yesterday's negative feedback into today's positive. The loop, not the device, is usually the culprit.

**Key terms:** *Negative feedback* — Feedback returned out of phase with the input, reducing gain while improving bandwidth, distortion and stability. *Positive feedback* — Feedback returned in phase with the input, driving the circuit toward saturation; used in switching and oscillators. *Hysteresis* — The use of two different switching thresholds so that a circuit, once switched, resists switching back on noise. *Gain-bandwidth product* — The (approximately constant) product of an amplifier's gain and bandwidth, expressing the trade between them.

---

## Lesson 6.4 — Connecting Stages: RC, LC, Transformer and Direct Coupling

Integrated or discrete, amplifiers are chained, and the **coupling** between stages decides what passes. **RC coupling** — a capacitor into the next stage's input resistance — passes AC and blocks DC, so each stage keeps its own bias; it is the audio-frequency default, cheap and predictable, with the capacitor and input resistance forming a high-pass that sets the low-frequency limit. **LC coupling** tunes the transfer: the coupled energy peaks at a resonant frequency, giving selectivity for radio work — the coupling itself becomes a filter.

**Transformer coupling** transfers by magnetic field: total DC isolation between stages, impedance matching by turns ratio, and the ability to drive balanced or floating loads — paid for in size, weight and cost, and still chosen where isolation or matching dominates, from audio outputs of older equipment to signal transformers in synchro and data circuits. **Direct coupling** has no reactive component at all: output wired to input, DC and all. It alone amplifies steady and slowly varying signals — sensor DC levels, control errors — and it is the coupling inside every op-amp and differential stage; its price is that DC errors also amplify, stage by stage, which is why direct-coupled design is a discipline of offsets and drift.

The examination's question is always the same shape: given the job, choose the coupling. Slow or DC signal — direct, no alternative. Impedance to match or isolation to keep — transformer. A band to select — LC. Ordinary audio gain, stage after stage — RC. Coupling is where amplifier theory becomes equipment design.

**Licence bridge:** this module teaches **sub-module 4.1.3(b), Integrated circuits — description and operation**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — not required (—); Category B3 — not required (—); Category B2 and B2L — level 2**. B1 and B3 candidates meet this material only as background; the B2 paper examines it. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a stage that amplifies AC beautifully but ignores a slow sensor drift has a capacitor in its path doing exactly what capacitors do. When the signal that matters is the slow one, hunt the coupling before the components.

**Key terms:** *RC coupling* — Coupling between stages through a capacitor and the following stage's input resistance; passes AC, blocks DC. *LC coupling* — Coupling through inductors/capacitors arranged for resonance, giving frequency-selective transfer. *Transformer coupling* — Coupling by magnetic field through a transformer, providing isolation and impedance matching. *Direct coupling* — Coupling with no reactive component, passing DC and AC alike; used for slowly varying signals and inside integrated amplifiers.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Exclusive-OR (XOR) | A gate whose output is high when its inputs are different. |
| Combinational logic | Logic whose outputs depend only on the present inputs. |
| Sequential logic | Logic whose outputs depend on the present inputs and on the circuit's previous state (memory). |
| Floating input | An input left unconnected, free to wander with stray charge and cause erratic operation. |
| Voltage follower | An op-amp connection with unity gain, very high input resistance and low output resistance, used as a buffer. |
| Comparator | An op-amp used open-loop (or with slight positive feedback) to compare two voltages, its output switching between rails. |
| Integrator | An op-amp circuit with a capacitor in the feedback path whose output is the time-integral of the input. |
| Differentiator | An op-amp circuit with a capacitor at the input whose output is proportional to the input's rate of change. |
| Negative feedback | Feedback returned out of phase with the input, reducing gain while improving bandwidth, distortion and stability. |
| Positive feedback | Feedback returned in phase with the input, driving the circuit toward saturation; used in switching and oscillators. |
| Hysteresis | The use of two different switching thresholds so that a circuit, once switched, resists switching back on noise. |
| Gain-bandwidth product | The (approximately constant) product of an amplifier's gain and bandwidth, expressing the trade between them. |
| RC coupling | Coupling between stages through a capacitor and the following stage's input resistance; passes AC, blocks DC. |
| LC coupling | Coupling through inductors/capacitors arranged for resonance, giving frequency-selective transfer. |
| Transformer coupling | Coupling by magnetic field through a transformer, providing isolation and impedance matching. |
| Direct coupling | Coupling with no reactive component, passing DC and AC alike; used for slowly varying signals and inside integrated amplifiers. |
