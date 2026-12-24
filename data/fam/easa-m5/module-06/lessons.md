# EASA One · Module 5 — Module 06: 5.5 Logic Circuits (b) — Interpretation of Logic Diagrams

*Sub-module 5.5(b) is a B2 craft: the interpretation of logic diagrams. One AMC1 line, one method — propagate the values, respect the inversions, prove at the pins — applied to inhibit chains, sequential logic and real pages.*

---

## Lesson 6.1 — Reading a Logic Diagram: The Method

Part (b) of 5.5 is a single AMC1 line — **interpretation of logic diagrams** — and it is a B2-only skill in the current table. The method is the one from part (a), applied at page scale. **Start at the output** and ask what it needs; or **start at the inputs** and propagate values forward, writing each gate's output on its line. Either way: one gate at a time, truth table in mind, bubbles counted as inversions, and no leaping. Manufacturers' pages add conventions — signals named for the condition that makes them true, page connectors carrying signals between sheets, reference designators tying the diagram to the physical LRU pin — and the first minute with any new page is spent learning its conventions from its legend, not from habit.

The classic traps are named so you can dodge them: the **active-low input** read as active-high (the bubble missed); the **wired-OR** junction mistaken for a plain join; the signal whose name is true on a different page (the cross-reference followed lazily or not at all); and the feedback path — a latch or a loop — read as if signals only flow left to right. Feedback means the page has memory, and its state depends on history, not just on present inputs.

**On the ramp:** write the values on the diagram as you propagate. A page annotated in pencil has solved more logic faults than any amount of staring — the error always shows at the gate where your written value and the circuit's behaviour part company.

**Key terms:** *Logic diagram* — A schematic representing a system's logic with gate symbols, signal lines and conventions, from which behaviour can be predicted. *Wired-OR* — A connection in which several outputs tied together produce an OR (or, with the usual polarity, OR-like) function without a discrete gate. *Reference designator* — The code (e.g. K14, U7) identifying a component in diagrams, parts lists and the physical unit. *Feedback (logic)* — A path by which a circuit's output influences its own input — the source of memory and sequential behaviour in logic.

---

## Lesson 6.2 — Worked Reading: An Inhibit Chain

Take a typical page: a **cargo door warning**. Inputs: door closed switch, door latched switch, handle safe switch — each delivering a ground when its condition is true, each converted to a logic signal, two of them active-low at the gate pins. The warning output is driven by an OR of the NOTs: warning = NOT(closed AND latched AND handle-safe) — De Morgan's law wearing overalls. Read forward with the door open on the ramp: closed = 0, so the AND is 0, the NOT makes the warning 1 — correct, the warning shows. Door closed and latched but handle unsafe: the AND still fails on one input, warning stays — correct again, and the diagram has told you exactly which input to check when the warning will not clear.

Now the maintenance case: warning present with everything closed, latched and safe. Propagate: all three inputs 1 at the gate — the AND should be 1, warning 0. It is not. The fault is between the switches and the gate (a signal not arriving — connector, wire, the input conversion) or in the gate's LRU itself. The diagram has divided the aircraft for you: prove each input **at the gate pin**, and the half of the system that is innocent is dismissed in minutes.

**On the ramp:** prove inputs at the pin, not at the switch. The switch can be perfect and its signal still absent at the gate — the diagram's world begins at the pin.

**Key terms:** *Signal tracing* — The systematic proving of a signal's presence and value at successive points along its path to localise a fault. *Pin (connector)* — A single contact of a connector; the physical point at which a diagram's signal enters or leaves a unit. *Half-split method* — Troubleshooting by proving the signal at the midpoint of a path, then quartering the suspect section until the fault is cornered.

---

## Lesson 6.3 — Sequential Logic on the Page: Latches, Clocks and State

Combinational logic — everything so far — has no memory: outputs follow inputs instantly (plus propagation delay). **Sequential** logic adds state: flip-flops (5.8) whose outputs change only on a **clock** edge, counters that step through states, and diagrams that must be read with a time axis. On the page, the giveaways are the clock lines fanning out to many symbols, the feedback paths, and the preset/clear inputs that force a known state at power-up. Reading such a diagram means asking two questions at every element: what is its state now, and what will the next clock edge do to it?

Aircraft sequential logic is everywhere once recognised: the debounce that refuses to believe a switch until it has been steady for some milliseconds, the counter that sequences a test, the state machine that runs a fuel pump control or a door sequence through its ordered steps — and refuses, by design, to skip. A stuck state is a diagnosable thing: the diagram names the state, the inputs that should advance it, and the clock that should be ticking.

**On the ramp:** a state machine stuck in one state wants three proofs: is the clock present, is the advancing input present, is a preset/clear holding it prisoner? In that order — clock first, because without edges nothing on the page can change.

**Key terms:** *Sequential logic* — Logic whose outputs depend on present inputs and on stored state, updated typically on a clock edge. *Clock* — The periodic timing signal whose edges synchronise state changes in sequential logic. *State machine* — A sequential circuit designed as a set of states with defined transitions — the pattern behind sequenced aircraft controls. *Debounce* — The rejection of a switch's brief mechanical bouncing, requiring a steady input before the logic believes it.

---

## Lesson 6.4 — From Diagram to Aircraft: Pins, Pages and Proof

The last reading skill is leaving the page: every logic diagram maps to hardware through **pin numbers and reference designators**. The gate you have been reading lives inside an LRU (or a relay, or a programmed logic device), its inputs arrive on named connector pins, and the wiring diagram — the other half of the manual's story — carries each signal from its source pin to its destination pin. Competent interpretation moves between the two documents without friction: logic page for *what should be true*, wiring page for *where to measure it*, and the analyser or multimeter for *what is true*.

<img src="/figures/originals/wiring-diagram-fig4-21-easa-m5-6-4.jpg" alt="Wiring diagram" width="720" loading="lazy" decoding="async">

*Figure — Wiring diagram — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 4-21 (U.S. Government work, public domain).*


Programmed devices blur the page — a PLD or a microcontroller executes logic that no gate diagram fully shows — and then the manual's functional description and the BITE take the diagram's place. But the reading discipline survives intact: conditions, permissions, alarms, memory. Whether drawn in gates or described in words, aircraft logic is the same four patterns from part (a), and the maintainer who can name the pattern can find its inputs — on a pin, on a bus, or in a BITE message.

<img src="/figures/originals/fire-detection-fig9-21-easa-m5-6-4.jpg" alt="Engine fire detection system functional description" width="720" loading="lazy" decoding="async">

*Figure — Engine fire detection system functional description — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-21 (U.S. Government work, public domain).*


**Licence bridge:** this module teaches **sub-module 5.5(b), Logic Circuits (b)**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — not required (—); Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** keep the two pages open together — logic and wiring. Most 'mystery' faults are simply a signal proven on one page and never located on the other.

**Key terms:** *Wiring diagram* — The manual diagram showing interconnection: wires, pins, connectors and grounds between units — the physical companion to the logic diagram. *Programmable logic device (PLD)* — An integrated circuit whose logic function is set by programming rather than by manufacture — its 'diagram' is a file, described functionally in the manual. *Functional description* — The manual's prose account of what a system does — the reading source for logic that is programmed rather than drawn.


---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Logic diagram | A schematic representing a system's logic with gate symbols, signal lines and conventions, from which behaviour can be predicted. |
| Wired-OR | A connection in which several outputs tied together produce an OR (or, with the usual polarity, OR-like) function without a discrete gate. |
| Reference designator | The code (e.g. K14, U7) identifying a component in diagrams, parts lists and the physical unit. |
| Feedback (logic) | A path by which a circuit's output influences its own input — the source of memory and sequential behaviour in logic. |
| Signal tracing | The systematic proving of a signal's presence and value at successive points along its path to localise a fault. |
| Pin (connector) | A single contact of a connector; the physical point at which a diagram's signal enters or leaves a unit. |
| Half-split method | Troubleshooting by proving the signal at the midpoint of a path, then quartering the suspect section until the fault is cornered. |
| Sequential logic | Logic whose outputs depend on present inputs and on stored state, updated typically on a clock edge. |
| Clock | The periodic timing signal whose edges synchronise state changes in sequential logic. |
| State machine | A sequential circuit designed as a set of states with defined transitions — the pattern behind sequenced aircraft controls. |
| Debounce | The rejection of a switch's brief mechanical bouncing, requiring a steady input before the logic believes it. |
| Wiring diagram | The manual diagram showing interconnection: wires, pins, connectors and grounds between units — the physical companion to the logic diagram. |
| Programmable logic device (PLD) | An integrated circuit whose logic function is set by programming rather than by manufacture — its 'diagram' is a file, described functionally in the manual. |
| Functional description | The manual's prose account of what a system does — the reading source for logic that is programmed rather than drawn. |
