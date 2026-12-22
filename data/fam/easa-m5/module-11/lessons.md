# EASA One · Module 5 — Module 11: 5.9 Multiplexing

*Sub-module 5.9 is multiplexing: many signals, one path. The multiplexer and demultiplexer in data gathering and distribution, and their identification in logic diagrams — the economics that let one converter serve thirty sensors.*

---

## Lesson 11.1 — Sharing One Path: The Multiplexing Idea

**Multiplexing** is the discipline of sharing: many signals, one path, each signal given its turn or its slice. The path may be a wire, a bus, a fibre or a radio channel; the sharing may be by **time** (TDM — time-division: signals take turns in rapid sequence), by **frequency** (FDM — each signal on its own carrier band, the radio dial's method), or by code. The aircraft's reason is the reason of 5.4, squared: without multiplexing, every sensor would need its own wire home and its own converter; with it, one ADC serves thirty sensors through a multiplexer, one bus serves a hundred parameters, one fibre carries what a loom once did.

The pair of devices is named by direction: the **multiplexer (MUX)** gathers many inputs onto one output under control of **select (address) lines** — 2 select lines choose among 4 inputs, 3 among 8, 4 among 16, the powers of two keeping their accounts as always. The **demultiplexer (DEMUX)** at the far end deals the shared stream back out to its destinations. Between them, the stream is meaningless without the shared knowledge of whose turn it is — synchronisation is multiplexing's tax, paid in framing and timing.

**On the ramp:** a multiplexer fault has a fingerprint: several channels wrong in a pattern — every fourth value, one whole group, values rotated by one position. Patterns across channels are the selector confessing.

**Key terms:** *Multiplexing* — The sharing of one transmission path by many signals, by time, frequency or code division. *Multiplexer (MUX)* — A device that selects one of many inputs onto a single output, under control of select lines. *Demultiplexer (DEMUX)* — A device that distributes a shared input stream to one of many outputs, under control of select lines. *Time-division multiplexing (TDM)* — Sharing by turns: each signal occupies the path for its allotted time slot in a repeating frame.

---

## Lesson 11.2 — Multiplexers in the Aircraft: Data Gathering

The canonical aircraft application stands in every data acquisition unit (5.3): dozens of analogue sensors, one ADC. The **analogue multiplexer** — a set of electronically controlled switches — connects each sensor in turn to the sample-and-hold and converter, under the processor's addressing, at rates matched to each signal's needs (fast for a vibrating pressure, slow for a fuel temperature). The converted stream is therefore already multiplexed data: a sequence of values whose identity is their position in the scan — which is why the acquisition unit publishes them onward as labelled bus words, restoring each value's name before the aircraft at large consumes it.

Digital multiplexers do the same for logic signals: a maintenance panel's thirty switch positions read through two multiplexers into five processor inputs; a display's keys scanned in a matrix. Wherever inputs outnumber ports, a multiplexer is the gatekeeper — and its select lines, driven by a counter or the processor, are the first thing to prove when the gathered data is patterned-wrong.

**On the ramp:** prove the select lines with the pattern in hand: if channels 3, 7, 11 and 15 are wrong, one select bit is lying — the arithmetic of the pattern names the bit.

**Key terms:** *Analogue multiplexer* — A set of electronic switches selecting one of many analogue inputs to a single output, e.g. to an ADC. *Scan (acquisition)* — The cyclic sequence in which a data acquisition unit samples its inputs through the multiplexer. *Channel* — One input path through a multiplexer, identified by its select address. *Matrix scanning* — Reading many switches through shared row/column lines — multiplexing applied to panels and keyboards.

---

## Lesson 11.3 — Demultiplexing and Distribution

At the far end of a shared path, the **demultiplexer** deals the stream out: one input, many outputs, the select lines deciding which output is live. Its aircraft faces: the output side of acquisition and control — a processor's few output ports expanded to drive thirty discrete outputs through demultiplexers and latches; the display system distributing data to its formats; the audio system routing one intercom bus to the selected stations. A decoder (5.8) with its outputs used as distribution is the same device wearing its other name — demultiplexing and decoding are one function read from two ends.

The distribution side has its own discipline: outputs that must not glitch during selection changes are **latched** — the demultiplexer deals to the latch inputs, and a single strobe updates all outputs together, so a relay bank never sees the intermediate selections. When outputs change one at a time in a ripple during a selection change, the latch or its strobe is the missing piece — a fault that presents as relays chattering in sequence, logic faithfully distributing its own confusion.

**On the ramp:** outputs that ripple through intermediate states during a change are missing their latch discipline. The data is right; the *together* is broken — look for the strobe.

**Key terms:** *Strobe (latch enable)* — The signal that transfers demultiplexed data into output latches simultaneously, so all outputs change together. *Output latch* — A register holding distributed outputs steady between updates. *Distribution* — The delivery of shared data or control to its multiple destinations — demultiplexing's purpose.

---

## Lesson 11.4 — Reading Multiplexers in Logic Diagrams

The AMC1's specific demand for 5.9 is **identification in logic diagrams**: the MUX drawn as a trapezoidal or rectangular block, its data inputs on one side, the single output on the other, select lines entering the narrow end or the base, and an enable that can silence the whole device. The DEMUX mirrors it. Reading them is the skill of 5.5(b) with one addition: the select lines are a binary number, and the diagram's data inputs are numbered to match — input 5 is live when the select lines read 101. A truth table for a multiplexer is written as a rule rather than 2ⁿ rows: output = the input the select lines name.

In aircraft diagrams the pair often appears as one system block — 'data concentrator', 'remote data unit' — with the multiplexing inside. The reading discipline survives the packaging: find the select mechanism (address lines, a scan counter, a bus command), and you have found the device whose fault patterns will be arithmetic. That is the whole of 5.9, and it closes the computer block of the module: from gates to processors to the gatekeepers that feed them.

**Licence bridge:** this module teaches **sub-module 5.9, Multiplexing**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — not required (—); Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** when a diagram block gathers many lines into few, ask for its select story before anything else. No select story, no multiplexing — just a connector with ambitions.

**Key terms:** *Data concentrator* — A unit that gathers many inputs (typically by multiplexing) and republishes them on a data bus — a remote data unit. *Select address* — The binary value on a multiplexer's select lines naming the live input channel.

---

## Module 11 Glossary

| Term | Meaning |
|---|---|
| Multiplexing | The sharing of one transmission path by many signals, by time, frequency or code division. |
| Multiplexer (MUX) | A device that selects one of many inputs onto a single output, under control of select lines. |
| Demultiplexer (DEMUX) | A device that distributes a shared input stream to one of many outputs, under control of select lines. |
| Time-division multiplexing (TDM) | Sharing by turns: each signal occupies the path for its allotted time slot in a repeating frame. |
| Analogue multiplexer | A set of electronic switches selecting one of many analogue inputs to a single output, e.g. to an ADC. |
| Scan (acquisition) | The cyclic sequence in which a data acquisition unit samples its inputs through the multiplexer. |
| Channel | One input path through a multiplexer, identified by its select address. |
| Matrix scanning | Reading many switches through shared row/column lines — multiplexing applied to panels and keyboards. |
| Strobe (latch enable) | The signal that transfers demultiplexed data into output latches simultaneously, so all outputs change together. |
| Output latch | A register holding distributed outputs steady between updates. |
| Distribution | The delivery of shared data or control to its multiple destinations — demultiplexing's purpose. |
| Data concentrator | A unit that gathers many inputs (typically by multiplexing) and republishes them on a data bus — a remote data unit. |
| Select address | The binary value on a multiplexer's select lines naming the live input channel. |
