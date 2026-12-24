# EASA One · Module 3 — Module 13: 3.13 AC Theory

*Sub-module 3.13 crosses to alternating current: the sinusoidal waveform — phase, period, frequency, cycle — the instantaneous, average, RMS, peak and peak-to-peak values and their calculations in relation to voltage, current and power, triangular and square waves, and single-phase and three-phase principles. Aircraft AC runs at 400 Hz; the theory is the same at any frequency.*

---

## Lesson 13.1 — The Sinusoidal Waveform: Phase, Period, Frequency, Cycle

Rotate a loop at constant speed in a uniform field and Faraday's Law draws a **sine wave**: the EMF is zero as the loop's sides move along the field, maximum as they cut it fastest, reversed a half-turn later. One full rotation is one **cycle**; the time for it is the **period (T)**, in seconds; the number of cycles each second is the **frequency (f)**, in **hertz**, with f = 1 ÷ T. Aircraft AC standardised on **400 Hz** — a period of 2.5 milliseconds — because higher frequency means smaller, lighter transformers and motors, a trade the airframe gladly makes.

Position within the cycle is **phase**, measured in degrees or radians: 360 degrees is the whole cycle, and two waveforms are compared by their phase difference — the capacitor's current leading its voltage by 90 degrees was 3.9's first use of the word, and 3.14 is built of nothing else. The sine wave's smoothness is not an aesthetic choice: it is the waveform a rotating machine naturally generates, the only waveform that keeps its shape through inductors and capacitors, and the reference against which all other waveforms are described.

The quantities interlock so tightly that the examination treats them as one: given any one of f, T, or the angle at a stated time, the others follow. A 400 Hz supply completes a cycle in 2.5 ms; a point 90 degrees into the cycle is a quarter-period from zero, 0.625 ms in. **Phase is time, drawn as an angle** — the rotating loop's angle, literally — and every phasor diagram in the next sub-module is a photograph of the loop at one instant, with the rotation understood.

**On the ramp:** 400 Hz is why aircraft transformers are small enough to hold in one hand where a 50 Hz equivalent needs two. When frequency changes in a fault — a generator running off-speed — every inductive and capacitive reactance in the system moves with it; frequency is a system quantity, not a detail.

**Key terms:** *Cycle* — One complete sequence of an alternating waveform, from a point back to the same point going the same way. *Period (T)* — The time taken for one cycle, in seconds. *Frequency (f)* — The number of cycles per second, in hertz; f = 1/T. *Phase* — The position within a cycle, measured in degrees or radians; also the difference between two waveforms' positions. *Hertz* — The unit of frequency: one cycle per second.

---

## Lesson 13.2 — Peak, RMS, Average and Peak-to-Peak: The Values of a Sine Wave

A sine wave has several 'values', and using the wrong one is the classic AC error. The **peak** (maximum) value is the top of the wave, Vₘ. The **peak-to-peak** value is peak-to-peak — twice the peak, the number an oscilloscope shows most readily. The **instantaneous** value is the value at a stated moment, v = Vₘ sin θ, running from zero to peak and back through the cycle. Three of the wave's measures are geography; the next two are statistics with electrical meanings.

The **average value** — taken over a half-cycle, since a whole cycle averages to zero — is 0.637 × peak. It is the value a rectifier-type (average-responding) meter fundamentally senses, and the basis of rectified DC calculations. The **RMS (root mean square) value** is 0.707 × peak, and it is the AC value with a DC meaning: an AC voltage of 115 V RMS heats a resistor exactly as 115 V DC would. RMS is the value meant whenever an AC voltage or current is quoted without qualification — the aircraft's '115 V AC' is 115 RMS, with peaks of about 163 V hiding inside it, which is why insulation and clearances are designed to the peak while power is calculated in RMS.

Power inherits the RMS discipline: P = V_rms × I_rms (in a resistive circuit) — never peak × peak, never averages mixed with RMS. The conversion factors are the lesson's arithmetic: **peak = RMS × 1.414; RMS = peak × 0.707; average = peak × 0.637; peak-to-peak = 2 × peak**. Candidates lose more marks to these four numbers than to any circuit in 3.14; technicians lose insulation to the same oversight in the other direction.

**On the ramp:** quote RMS, design to peak. The '115-volt' bus peaks at 163 volts twice per cycle — every capacitor rating, clearance and probe rating on that bus must respect the 163, while the load calculations use the 115. Two numbers, two jobs, never interchanged.

**Key terms:** *Peak value* — The maximum value reached by an alternating quantity in each half-cycle. *Peak-to-peak value* — The value from positive peak to negative peak: twice the peak value. *RMS value* — The root mean square value: 0.707 × peak; the AC value equivalent in heating effect to the same DC value. *Average value* — The mean over a half-cycle: 0.637 × peak, the value rectifier instruments respond to. *Instantaneous value* — The value of a waveform at a specified instant or phase angle.

---

## Lesson 13.3 — Triangular and Square Waves; Form Factor

Not every alternating waveform is a sine. The **triangular wave** rises and falls in straight lines between its peaks — the shape inside some test equipment and the near-shape of a heavily loaded generator's output. The **square wave** jumps between two levels and stays there — the native language of switching circuits, inverters and digital systems: an aircraft static inverter's output may be a true sine or a 'modified square' approximation, and the difference matters to the loads fed from it. Each waveform has its own ratios between peak, average and RMS, because those ratios are properties of the **shape**, not of electricity in general.

The ratios are collected in the **form factor** — RMS ÷ average — which is 1.11 for a sine wave and 1.00 for a square wave (whose RMS, average and peak are all equal in magnitude, since it is always at its peak). The number earns its place in the hangar: the common average-responding multimeter is **calibrated** to read RMS correctly only for sine waves, by silently multiplying its average sensing by 1.11. Feed it a square or triangular wave and it will lie to you with complete confidence — the reading is wrong by the ratio of the form factors, and the meter cannot know.

Waveform purity is also a power-quality question. A distorted sine — flattened peaks from an overloaded generator, spikes from switching loads — carries **harmonics**, multiples of the fundamental frequency, which heat motors and transformers and disturb avionics. The syllabus's three shapes are the alphabet: sine the ideal, triangle and square the common alternatives, and every real waveform on the aircraft is a sentence written somewhere between them.

**On the ramp:** know your meter's assumption before you trust its number on a non-sinusoidal circuit: an average-responding meter is a sine-wave meter, whatever its display says. On inverter outputs and switching supplies, a true-RMS instrument is the honest tool.

**Key terms:** *Square wave* — A waveform alternating between two fixed levels with rapid transitions. *Triangular wave* — A waveform rising and falling linearly between peaks. *Form factor* — The ratio RMS ÷ average for a waveform: 1.11 for a sine wave, 1.00 for a square wave. *Harmonics* — Components of a distorted waveform at multiples of the fundamental frequency. *True-RMS meter* — An instrument that measures the genuine RMS value of any waveform shape.

---

## Lesson 13.4 — Single-Phase and Three-Phase Principles

One loop in a field gives **single-phase** AC: one alternating voltage, its power pulsating — twice per cycle the instantaneous power falls to zero as voltage and current cross together. For lights and heaters that hardly matters; for motors and heavy loads it does, and it is why the aircraft's serious AC is **three-phase**: three windings spaced 120 degrees apart on the same machine, generating three voltages 120 degrees out of phase with each other, whose powers sum to a constant. A three-phase system delivers more power for its weight of copper than single-phase, and its rotating field — 3.18's subject — makes the simplest robust motor possible.

<img src="/figures/originals/rotating-magnetic-fig12-307-easa-m3-13-4.jpg" alt="Rotating magnetic field developed by application of three-phase voltages" width="720" loading="lazy" decoding="async">

*Figure — Rotating magnetic field developed by application of three-phase voltages — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-307 (U.S. Government work, public domain).*


<img src="/figures/originals/phase-of-fig12-124-easa-m3-13-4.jpg" alt="Phase of current and voltage" width="720" loading="lazy" decoding="async">

*Figure — Phase of current and voltage — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-124 (U.S. Government work, public domain).*


The three phases are connected in **star (Y)** or **delta (Δ)** — 3.17 develops both — but the principle belongs here: in star, the three windings meet at a **neutral** point, and the system offers two voltages, phase voltage (line-to-neutral) and line voltage (line-to-line), related by √3. The aircraft's standard, 115/200 V, is exactly this pair: 115 V phase, 200 V line, three-phase, 400 Hz. A single-phase load connects line-to-neutral at 115 V; a three-phase motor takes the three lines at 200 V.

Phase sequence — the order in which the three voltages peak, ABC or ACB — sounds like bookkeeping until a three-phase motor is connected: sequence decides its direction of rotation, and swapped phases after maintenance have run pumps and fans backwards since the first three-phase aircraft flew. **Single-phase for simplicity, three-phase for power and motors; sequence checked after any disturbance of the wiring** — the principles in one breath.

**Licence bridge:** this module teaches **sub-module 3.13, AC theory**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B1 — level 2; Category B2 — level 2; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** after any work that disturbs three-phase wiring, the functional check includes direction: a pump or fan running backwards delivers little and complains quietly. Phase sequence is a maintenance item, not a theory ornament.

**Key terms:** *Single-phase* — An AC system of one alternating voltage, whose power pulsates to zero twice per cycle. *Three-phase* — An AC system of three voltages 120° apart, delivering constant total power and producing rotating fields. *Phase voltage* — The voltage between one line and neutral in a star system (115 V on the standard aircraft system). *Line voltage* — The voltage between two lines: √3 × phase voltage (200 V on the standard aircraft system). *Phase sequence* — The order (e.g. A-B-C) in which the phase voltages reach their peaks; it decides three-phase motor direction.


---

## Module 13 Glossary

| Term | Meaning |
|---|---|
| Cycle | One complete sequence of an alternating waveform, from a point back to the same point going the same way. |
| Period (T) | The time taken for one cycle, in seconds. |
| Frequency (f) | The number of cycles per second, in hertz; f = 1/T. |
| Phase | The position within a cycle, measured in degrees or radians; also the difference between two waveforms' positions. |
| Hertz | The unit of frequency: one cycle per second. |
| Peak value | The maximum value reached by an alternating quantity in each half-cycle. |
| Peak-to-peak value | The value from positive peak to negative peak: twice the peak value. |
| RMS value | The root mean square value: 0.707 × peak; the AC value equivalent in heating effect to the same DC value. |
| Average value | The mean over a half-cycle: 0.637 × peak, the value rectifier instruments respond to. |
| Instantaneous value | The value of a waveform at a specified instant or phase angle. |
| Square wave | A waveform alternating between two fixed levels with rapid transitions. |
| Triangular wave | A waveform rising and falling linearly between peaks. |
| Form factor | The ratio RMS ÷ average for a waveform: 1.11 for a sine wave, 1.00 for a square wave. |
| Harmonics | Components of a distorted waveform at multiples of the fundamental frequency. |
| True-RMS meter | An instrument that measures the genuine RMS value of any waveform shape. |
| Single-phase | An AC system of one alternating voltage, whose power pulsates to zero twice per cycle. |
| Three-phase | An AC system of three voltages 120° apart, delivering constant total power and producing rotating fields. |
| Phase voltage | The voltage between one line and neutral in a star system (115 V on the standard aircraft system). |
| Line voltage | The voltage between two lines: √3 × phase voltage (200 V on the standard aircraft system). |
| Phase sequence | The order (e.g. A-B-C) in which the phase voltages reach their peaks; it decides three-phase motor direction. |
