# EASA One · Module 5 — Module 10: 5.8 Integrated Circuits

*Sub-module 5.8 is the integrated circuit's working family: encoders and decoders, flip-flops and multivibrators, counters and registers, clock circuits — and the analogue citizens, rectifiers, equalisers and power amplifiers, at the digital city's edges.*

---

## Lesson 10.1 — Encoders and Decoders as Integrated Circuits

Module 4 met the integrated circuit as a package; 5.8 meets the **functions** the syllabus lists inside aircraft ICs, beginning with the pair from 5.7 in their chip form. An **encoder IC** packages the priority or simple encoding function — ten-line-to-BCD for switch panels, priority encoding for interrupts. A **decoder IC** packages selection — BCD-to-seven-segment for displays, binary-to-one-of-many for memory and device selection. In both, the datasheet's truth table is the whole contract, and the **enable** inputs are the pins that matter most in service: an un-enabled decoder selects nothing, and a disabled encoder names nothing — two ways for a healthy chip to look dead.

The maintenance reading is by now familiar: these are identity devices. Their faults present as wrong selections and wrong names — one digit of a display wrong while its neighbours are right, one memory bank silent, one interrupt misidentified. The proof is at the pins: inputs coded correctly, enable present, output as the table promises — or the chip stands condemned by its own contract.

**On the ramp:** check the enable before you condemn the chip. Half the 'dead decoders' in history were healthy devices politely waiting for an enable that a wiring fault never delivered.

**Key terms:** *Enable input* — A control input that must be active for an IC to perform its function; without it the device is inert. *Seven-segment decoder* — A decoder IC that converts a BCD digit into the segment pattern that displays it. *Function register (device function)* — The defined behaviour of an IC as specified in its data sheet — its truth table and characteristics.

---

## Lesson 10.2 — Flip-Flops, Multivibrators and Schmitt Triggers

The **flip-flop** is the one-bit memory of 5.5's latch, grown up: clocked, with named species — **SR** (set/reset), **D** (data: output takes the input's value at the clock edge), **JK** (the versatile one, toggling when both inputs are set), **T** (toggle). Flip-flops are the atoms of counters, registers and state machines: everything sequential is flip-flops plus gates. The **multivibrators** are the timing family: **astable** (no stable state — an oscillator, the clock source), **monostable** (one stable state — a pulse of fixed length when triggered, the debounce and delay maker), **bistable** (two stable states — another name for the flip-flop's behaviour).

The **Schmitt trigger** is the border guard between analogue mess and digital certainty: an input circuit with **hysteresis** — it switches high at one threshold and low at a lower one, so a slow or noisy signal crossing the boundary produces one clean edge instead of a burst of chatter. Every switch and sensor signal that enters aircraft logic through a Schmitt input arrives debounced by physics. When a diagram shows the Schmitt symbol on an input, the designer is telling you the raw signal was not trusted — and neither should your troubleshooting assume it is clean.

**On the ramp:** chattering logic from a slow sensor edge is a Schmitt story: either the trigger is missing, or its thresholds are being mocked by a signal that dwells between them. Look at the raw waveform before you touch the logic.

**Key terms:** *Flip-flop* — A clocked bistable circuit storing one bit; species include SR, D, JK and T types. *Monostable multivibrator* — A circuit with one stable state that produces a single pulse of fixed duration when triggered — a one-shot. *Astable multivibrator* — A circuit with no stable state that oscillates continuously — a clock or square-wave source. *Schmitt trigger* — An input circuit with hysteresis — different switch-on and switch-off thresholds — producing clean edges from slow or noisy signals.

---

## Lesson 10.3 — Counters, Registers and Clock Circuits

A **counter** is flip-flops arranged to step through a count: **ripple** counters clock each stage from the previous one (simple, with accumulating delay), **synchronous** counters clock all stages together (faster, cleaner) — and counters divide frequency as they count, each stage halving the rate, which is why counters are also the clock system's dividers. A **register** is flip-flops side by side storing a word; a **shift register** moves its word along, bit by bit — converting serial to parallel and back, which makes shift registers the quiet intermediaries between buses and parallel logic throughout avionics.

**Clock circuits** generate the system's heartbeat: crystal oscillators for stability (the crystal's mechanical resonance disciplining the frequency, as in Module 4), and the distribution that delivers one coherent tick to every device that must agree about 'now'. Two systems whose clocks disagree drift apart in sampling and communication — the deep reason bus interfaces carry their own synchronisation (the label's timing, the AFDX network's schedule) rather than trusting a shared tick across the aircraft.

**On the ramp:** a counter that miscounts at high rate but counts perfectly when clocked slowly by hand is a ripple-delay or marginal-timing story. Speed-dependent logic faults are timing faults until proven otherwise.

**Key terms:** *Counter* — A sequential circuit of flip-flops that steps through a defined sequence of states, used for counting and frequency division. *Shift register* — A register whose contents move one position per clock, converting between serial and parallel data forms. *Crystal oscillator* — An oscillator whose frequency is controlled by a quartz crystal's resonance, giving high stability. *Frequency division* — The production of a lower frequency from a higher one by counting — each counter stage halves the rate.

---

## Lesson 10.4 — Equalisers, Rectifiers and Power Amplifiers in IC Systems

The AMC1's list for 5.8 ends with the analogue citizens of the digital city. **Rectifiers** in this context are the precision circuits that convert AC signals for measurement and the power-supply rectifiers inside every LRU — Module 4's devices at system work. **Power amplifiers** are the output stages that give logic's decisions muscle: driving lamps, relays, solenoids, synchro transmitters and actuator motors — the point where a 5 V decision becomes a 28 V action, and where the failures are thermal and honest: heat sinks, derating, and the shorted load that takes the stage with it.

The **equaliser** is the list's quiet member: a circuit that compensates a channel's frequency response — boosting what the path attenuates — met in audio and communication paths and in data channels where cable losses tilt the spectrum. Its presence in the syllabus is a reminder that integrated systems are not purely digital: signals are conditioned, amplified, equalised and rectified at the edges of every digital core, and the maintainer's analogue skills from Modules 3 and 4 remain in daily demand at exactly those edges.

**Licence bridge:** this module teaches **sub-module 5.8, Integrated Circuits**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — not required (—); Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** the output stage is where digital faults go to become smoke. A repeatedly failed power amplifier is a load report, not a chip report — measure the load before you fit the third amplifier.

**Key terms:** *Power amplifier (output stage)* — The circuit that raises a logic or signal output to the power needed to drive a load — relay, lamp, solenoid, motor. *Equaliser* — A circuit that compensates a channel's frequency response, boosting the frequencies the path attenuates. *Derating* — Operating a component below its maximum ratings to gain reliability and life — standard practice for aircraft output stages. *Precision rectifier* — An op-amp-based rectifier circuit that rectifies small AC signals accurately for measurement, overcoming diode drops.

---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Enable input | A control input that must be active for an IC to perform its function; without it the device is inert. |
| Seven-segment decoder | A decoder IC that converts a BCD digit into the segment pattern that displays it. |
| Function register (device function) | The defined behaviour of an IC as specified in its data sheet — its truth table and characteristics. |
| Flip-flop | A clocked bistable circuit storing one bit; species include SR, D, JK and T types. |
| Monostable multivibrator | A circuit with one stable state that produces a single pulse of fixed duration when triggered — a one-shot. |
| Astable multivibrator | A circuit with no stable state that oscillates continuously — a clock or square-wave source. |
| Schmitt trigger | An input circuit with hysteresis — different switch-on and switch-off thresholds — producing clean edges from slow or noisy signals. |
| Counter | A sequential circuit of flip-flops that steps through a defined sequence of states, used for counting and frequency division. |
| Shift register | A register whose contents move one position per clock, converting between serial and parallel data forms. |
| Crystal oscillator | An oscillator whose frequency is controlled by a quartz crystal's resonance, giving high stability. |
| Frequency division | The production of a lower frequency from a higher one by counting — each counter stage halves the rate. |
| Power amplifier (output stage) | The circuit that raises a logic or signal output to the power needed to drive a load — relay, lamp, solenoid, motor. |
| Equaliser | A circuit that compensates a channel's frequency response, boosting the frequencies the path attenuates. |
| Derating | Operating a component below its maximum ratings to gain reliability and life — standard practice for aircraft output stages. |
| Precision rectifier | An op-amp-based rectifier circuit that rectifies small AC signals accurately for measurement, overcoming diode drops. |
