# EASA One · Module 3 — Module 16: 3.16 Filters

*Sub-module 3.16 is the shortest in Module 3 — the operation and application of four filters: low pass, high pass, band pass and band stop — and the lightest in the table: level 1 for the B categories only, with dashes for both A and B3. The course still teaches it whole, because the technician meets filters in every radio and power supply on the aircraft.*

---

## Lesson 16.1 — Low Pass and High Pass Filters

A **filter** is a network that treats frequencies unequally — passing a chosen band and attenuating the rest — and it can do so because its components are the frequency-sensitive ones of 3.14: capacitive reactance falls with frequency, inductive reactance rises. The **low pass filter** passes low frequencies and attenuates high ones: a series inductor (whose reactance blocks highs) or a shunt capacitor (whose falling reactance diverts highs to earth) — or both in section. Its everyday aircraft job is written on every DC supply: after rectification, the low pass filter (the smoothing choke and reservoir capacitor) passes the DC and strangles the ripple.

The **high pass filter** is the mirror: series capacitor (blocking lows, passing highs) or shunt inductor. It strips DC and low-frequency content from a signal while letting the high-frequency information through — coupling stages in audio and radio equipment, removing power-frequency hum from a signal path. Every filter has a **cut-off frequency**, the point (conventionally where output falls to 0.707, the −3 dB point) dividing the pass band from the stop band, set by the component values: f_c = 1 ÷ (2πRC) or its LC counterpart.

The attenuation beyond cut-off is gradual for a single section — a slope, not a cliff — and steepens as sections are added: the order of a filter is the count of its reactive elements, and each adds its slope. Real filter work is the management of that slope against the frequencies that matter. **Name the band you want kept and the band you want killed, and the filter family chooses itself** — the rest of this sub-module is the two remaining combinations.

**On the ramp:** excess ripple on a DC bus is a low pass filter failing at its one job — usually a dried reservoir capacitor whose reactance no longer shunts the ripple. When the DC is dirty, think filter components before power sources.

**Key terms:** *Filter* — A network passing a chosen band of frequencies and attenuating others. *Low pass filter* — A filter passing frequencies below its cut-off and attenuating those above. *High pass filter* — A filter passing frequencies above its cut-off and attenuating those below. *Cut-off frequency* — The frequency at which a filter's output falls to 0.707 of its pass-band value (the −3 dB point). *Pass band* — The range of frequencies a filter passes with little attenuation.

---

## Lesson 16.2 — Band Pass and Band Stop Filters

Combine the two slopes and the remaining pair appears. The **band pass filter** passes a band of frequencies and attenuates both below and above it — a high pass and a low pass in cascade, or a resonant LC circuit whose impedance behaviour selects its neighbourhood. Its application is the radio receiver's essence: from the whole spectrum arriving at the aerial, the band pass keeps the one channel wanted and rejects the rest. Tuning is moving the band; selectivity is how narrow and steep-sided it is.

The **band stop filter** (notch filter) inverts it: it passes everything **except** a band, which it attenuates deeply. Its classic employments are surgical — removing a single interfering frequency (a power-supply whine, a known interference tone) from a signal while leaving the rest of the spectrum intact, or suppressing a harmonic. Twin-T and bridged networks and parallel-resonant traps are its standard shapes; the parallel LC 'tank' presents a high impedance at its resonance and, placed in series with a signal path, blocks that frequency while passing others.

The four families are one idea in four postures: keep the lows (low pass), keep the highs (high pass), keep the middle (band pass), kill the middle (band stop). Every filter question in the examination — and every filter decision in a radio or power bay — is answered by stating which posture the job needs and which components' reactances arrange it. **Frequency is a dimension like voltage: filters are how circuits choose addresses in it.**

**On the ramp:** a notch is a scalpel, not a cure: if interference needs a band stop, log what frequency it was and ask why it existed. Filters that hide a growing interference source are deferred faults with better manners.

**Key terms:** *Band pass filter* — A filter passing a band of frequencies and attenuating those above and below it. *Band stop filter* — A filter attenuating a band of frequencies and passing those above and below it; a notch filter. *Selectivity* — A band pass filter's ability to separate the wanted channel from its neighbours. *Resonant trap* — An LC network used at its resonance to block (series position) or divert (shunt position) a chosen frequency.

---

## Lesson 16.3 — Filters at Work: Power Supplies, Radios and Interference

The applications gather the sub-module. In **power supplies**, low pass filters smooth rectified AC into serviceable DC — and their failure (dried capacitors, saturated chokes) presents as ripple, hum in audio systems, and avionics that misbehave on one bus and behave on another. In **receivers and transmitters**, band pass filters select channels, shape sidebands and keep a transmitter's energy in its assigned band; their alignment is a licensed adjustment, not a twiddle, because the band edges are legal as well as electrical facts. In **interference control**, notch and low pass filters stand guard between the aircraft's noise-makers (inverters, strobes, commutator motors) and its listeners (radios, audio panels, sensitive sensors).

Filters also explain faults that masquerade as component failures elsewhere. A radio deaf on one band may have a mistuned or damaged preselector filter; an audio system whining in pitch with engine RPM is announcing alternator ripple that a supply filter should have eaten; a sensor signal noisy only when a particular motor runs is a filter-or-screening story at the interface. **The filter is often the component between the fault and the symptom**, and it is cheaper to suspect early than late.

The syllabus asks only for operation and application — level 1, B categories — and the honest summary fits in one line per family: low pass keeps the lows, high pass keeps the highs, band pass keeps the middle, band stop kills the middle. Everything else is components and arithmetic in service of those four sentences.

**On the ramp:** hum that follows RPM, whine that follows a strobe, deafness on one band — interference symptoms are filter symptoms until proved otherwise. Check the smoothing and the screening before opening the expensive box.

**Key terms:** *Preselector* — The band pass filter at a receiver's input that selects the wanted band and rejects others. *Ripple rejection* — A power supply filter's suppression of AC ripple on the DC output. *Interference* — Unwanted electrical energy disturbing a circuit, controlled by filtering and screening. *Alignment* — The adjustment of a filter's tuned circuits to their specified frequencies.

---

## Lesson 16.4 — Choosing a Filter: Cut-Off, Order and Honest Limits

Choosing a filter for a job is a sequence of honest questions. **Which frequencies must survive, and which must not?** — that selects the family. **How sharply must the transition be?** — that selects the order: more reactive sections, steeper slope, more size, loss and cost. **What may the filter itself damage?** — every real filter inserts some loss in its pass band, shifts phase, and (if resonant) can ring on transients; a filter is a component with side-effects, fitted because the interference is worse. And **at what power?** — a filter in a signal lead and a filter in a 100-ampere feeder are different species of hardware obeying the same four sentences.

Two limits deserve plain statement. A passive filter cannot create a cliff: attenuation slopes are paid for in sections, and a specification demanding the impossible — pass 399 Hz fully, kill 401 Hz entirely — is a specification for disappointment or for active/digital filtering beyond this sub-module. And a filter treats frequencies, not causes: it will hide a noisy brush, a failing rectifier or a chafed screen from the listener while the cause grows. Maintenance uses filters as designed and investigates what they are asked to hide.

That closes the shortest sub-module of Module 3 — and the last of the components. Ahead lie only machines: the AC generator and the AC motor, where every principle since 3.1 — induction, reactance, phase, transformers' flux discipline — is put to work turning or being turned.

**Licence bridge:** this module teaches **sub-module 3.16, Filters**, of Appendix I to Part-66. Its official levels are: **Category A: not required (—); Category B1 — level 1; Category B2 — level 1; Category B3: not required (—)** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** specify a filter by the frequencies it must keep and kill, and distrust any filter asked to perform a cliff edge. When a filter is doing heavy work against interference, schedule a look at the source of the noise — filters age, and sources worsen.

**Key terms:** *Filter order* — The number of reactive sections in a filter, deciding the steepness of its attenuation slope. *Insertion loss* — The loss a filter introduces within its own pass band. *Active filter* — A filter using amplifying devices to achieve sharper responses than passive networks allow. *Transient ringing* — Oscillation excited in a resonant filter by a sudden change in its input.

---

## Module 16 Glossary

| Term | Meaning |
|---|---|
| Filter | A network passing a chosen band of frequencies and attenuating others. |
| Low pass filter | A filter passing frequencies below its cut-off and attenuating those above. |
| High pass filter | A filter passing frequencies above its cut-off and attenuating those below. |
| Cut-off frequency | The frequency at which a filter's output falls to 0.707 of its pass-band value (the −3 dB point). |
| Pass band | The range of frequencies a filter passes with little attenuation. |
| Band pass filter | A filter passing a band of frequencies and attenuating those above and below it. |
| Band stop filter | A filter attenuating a band of frequencies and passing those above and below it; a notch filter. |
| Selectivity | A band pass filter's ability to separate the wanted channel from its neighbours. |
| Resonant trap | An LC network used at its resonance to block (series position) or divert (shunt position) a chosen frequency. |
| Preselector | The band pass filter at a receiver's input that selects the wanted band and rejects others. |
| Ripple rejection | A power supply filter's suppression of AC ripple on the DC output. |
| Interference | Unwanted electrical energy disturbing a circuit, controlled by filtering and screening. |
| Alignment | The adjustment of a filter's tuned circuits to their specified frequencies. |
| Filter order | The number of reactive sections in a filter, deciding the steepness of its attenuation slope. |
| Insertion loss | The loss a filter introduces within its own pass band. |
| Active filter | A filter using amplifying devices to achieve sharper responses than passive networks allow. |
| Transient ringing | Oscillation excited in a resonant filter by a sudden change in its input. |
