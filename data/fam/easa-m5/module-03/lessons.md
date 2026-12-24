# EASA One · Module 5 — Module 03: 5.3 Data Conversion

*Sub-module 5.3 stands on the border between the physical world and the computer: analogue-to-digital and digital-to-analogue conversion, their architectures, their inputs and outputs, and their limitations. Every sensor and every actuator in the digital aircraft crosses this border.*

---

## Lesson 3.1 — Analogue and Digital: Two Ways of Carrying the World

The physical world is **analogue**: pressure, temperature, position and voltage vary continuously, taking every value in between. A thermocouple's millivolts, a synchro's three voltages, a potentiometer's wiper — all analogue. The computer's world is **digital**: discrete steps, binary words, values that jump from step to step. **Data conversion** is the border crossing between them, and the whole of modern avionics lives on that border: every sensor speaks analogue, every computer thinks digital, every actuator is driven back into the physical world.

Each representation has its character. Analogue is continuous and immediate but degrades — noise adds, signals droop, copies drift. Digital is stepped and quantised but robust — a word can be copied, transmitted and stored a thousand times and arrive identical, and it can be checked, compared and computed. The converter's job is to cross the border losing as little as the application can afford: enough **resolution** that the steps are invisible, enough **speed** that the value is still true when used.

**On the ramp:** intermittent analogue faults — a drifting potentiometer, a noisy wiper — become digital lies with perfect confidence. When a digital value misbehaves smoothly, suspect the analogue side of the border.

**Key terms:** *Analogue signal* — A signal that varies continuously over its range, representing a quantity by a proportional physical value. *Digital signal* — A signal that represents a quantity by discrete, coded values — in practice, binary numbers. *Quantisation* — The division of a continuous range into discrete steps when converting analogue to digital; the step size sets the resolution. *Resolution (converter)* — The smallest change a converter can represent — the range divided by the number of steps (2ⁿ for an n-bit converter).

---

## Lesson 3.2 — The Analogue-to-Digital Converter

An **ADC** takes a voltage at its input and delivers the binary word for the step it falls in. The classic aircraft architecture is the **successive-approximation** converter: it tries the MSB — is the input above half scale? — keeps or clears the bit, then tests each lower bit in turn, converging on the value in n comparisons for n bits. **Flash** converters compare against all thresholds at once — fastest, hungriest. **Integrating (dual-slope)** converters trade speed for noise rejection, the voltmeter's friend. Whichever the architecture, the parameters the syllabus expects are the same: **resolution** (bits), **range and inputs** (single-ended or differential, bipolar or unipolar), **conversion time**, and **accuracy** — offset, gain and linearity errors that no amount of bits can hide.

In the aircraft the ADC rarely sits alone: it lives behind a **multiplexer** and a **sample-and-hold**, inside an air data computer, an engine interface unit, a data acquisition unit — the boxes whose whole job is to stand on the border, gathering dozens of analogue signals (pressures, temperatures, positions, discretes) and publishing them as digital words on the buses.

**On the ramp:** a data acquisition unit with one sick reference voltage corrupts every channel it converts. When many unrelated parameters drift together, look for the shared converter, not the many sensors.

**Key terms:** *Analogue-to-digital converter (ADC)* — A device that converts a continuous input voltage into a proportional binary word. *Successive approximation* — An ADC method that determines the output word bit by bit, comparing the input against a DAC-generated trial value. *Sample-and-hold* — A circuit that captures an analogue value at an instant and holds it steady while the converter converts it. *Data acquisition unit* — An LRU that gathers many analogue and discrete inputs, converts them, and publishes them digitally on the data buses.

---

## Lesson 3.3 — The Digital-to-Analogue Converter

The **DAC** crosses the border in the other direction: a binary word in, a proportional voltage (or current) out. The classic circuit is the **R-2R ladder**: a network of resistors of just two values that sums the bits' contributions, each bit weighted by its position, switched in or out by the word. A related classic, the weighted-resistor DAC, fades where precision resistors of many values become impractical. The DAC's output is a staircase — steps at the resolution of the word — smoothed where the application needs it by filtering, and its quality is described by the same family of terms: resolution, settling time, linearity, and the glitches that can appear at major bit transitions.

Where does the aircraft use DACs? Everywhere the digital world must move something physical: driving analogue instruments and autopilot servos from digital commands, generating synchro and resolver excitation signals, producing audio tones and warnings, setting analogue thresholds and test signals inside BITE. The servo loop of Module 4 closes through a DAC more often than not in a digital aeroplane.

**On the ramp:** a DAC fault rarely looks digital: it looks like a lazy servo, a offset analogue gauge, a tone at the wrong pitch. Cross the border in your thinking when the symptom is analogue but the source is a computer.

**Key terms:** *Digital-to-analogue converter (DAC)* — A device that converts a binary word into a proportional analogue voltage or current. *R-2R ladder* — A resistor network using only two resistance values (R and 2R) that sums bit-weighted contributions in a DAC. *Settling time* — The time a DAC output takes to reach and stay within its final tolerance after the input word changes. *Glitch* — A brief unwanted output spike from a DAC, typically at a major bit transition where switches do not change simultaneously.

---

## Lesson 3.4 — Inputs, Outputs and Limitations: Living on the Border

Converters are specified by their edges as much as by their cores. **Inputs** may be single-ended (measured against ground — simple, noise-prone) or **differential** (measured between two wires — rejecting the noise both wires share, the aircraft's preference for long runs). Ranges may be unipolar (0 to +full scale) or bipolar (centred on zero, for quantities that swing both ways, carried in two's complement from 5.2). **Outputs** have drive limits, update rates and failure behaviours — a converter that freezes its last value is a different hazard from one that rails to zero, and the system design chooses which failure it prefers.

<img src="/figures/originals/transferring-control-fig1-55-easa-m5-3-4.jpg" alt="Transferring control surface inputs from the flight deck" width="720" loading="lazy" decoding="async">

*Figure — Transferring control surface inputs from the flight deck — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 1-55 (U.S. Government work, public domain).*


The **limitations** the AMC1 names are the honest list: quantisation error (the value is a step, never the exact point — ±½ LSB at best), aliasing if a changing input is sampled too slowly (the sample rate must exceed twice the highest frequency present — the Nyquist rule), reference drift with temperature, and the plain fact that conversion takes time, so every digital value is a little historical. Good systems budget for all four; good maintainers remember them when a value is 'almost right'.

**Licence bridge:** this module teaches **sub-module 5.3, Data Conversion**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — level 1; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** sampled too slowly, a vibrating signal can alias into a calm lie. When a digital parameter looks implausibly smooth for a vibrating engine or a gusty approach, ask for the sample rate before you bless the sensor.

**Key terms:** *Differential input* — An input measured between two conductors, rejecting noise common to both — preferred for long aircraft runs. *Aliasing* — The false low-frequency pattern produced when a signal is sampled at less than twice its highest frequency. *Nyquist rate* — The minimum sampling rate — twice the highest frequency present — needed to represent a signal faithfully. *Quantisation error* — The inherent ±½ LSB uncertainty of conversion: the true value lies somewhere within one step.


---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Analogue signal | A signal that varies continuously over its range, representing a quantity by a proportional physical value. |
| Digital signal | A signal that represents a quantity by discrete, coded values — in practice, binary numbers. |
| Quantisation | The division of a continuous range into discrete steps when converting analogue to digital; the step size sets the resolution. |
| Resolution (converter) | The smallest change a converter can represent — the range divided by the number of steps (2ⁿ for an n-bit converter). |
| Analogue-to-digital converter (ADC) | A device that converts a continuous input voltage into a proportional binary word. |
| Successive approximation | An ADC method that determines the output word bit by bit, comparing the input against a DAC-generated trial value. |
| Sample-and-hold | A circuit that captures an analogue value at an instant and holds it steady while the converter converts it. |
| Data acquisition unit | An LRU that gathers many analogue and discrete inputs, converts them, and publishes them digitally on the data buses. |
| Digital-to-analogue converter (DAC) | A device that converts a binary word into a proportional analogue voltage or current. |
| R-2R ladder | A resistor network using only two resistance values (R and 2R) that sums bit-weighted contributions in a DAC. |
| Settling time | The time a DAC output takes to reach and stay within its final tolerance after the input word changes. |
| Glitch | A brief unwanted output spike from a DAC, typically at a major bit transition where switches do not change simultaneously. |
| Differential input | An input measured between two conductors, rejecting noise common to both — preferred for long aircraft runs. |
| Aliasing | The false low-frequency pattern produced when a signal is sampled at less than twice its highest frequency. |
| Nyquist rate | The minimum sampling rate — twice the highest frequency present — needed to represent a signal faithfully. |
| Quantisation error | The inherent ±½ LSB uncertainty of conversion: the true value lies somewhere within one step. |
