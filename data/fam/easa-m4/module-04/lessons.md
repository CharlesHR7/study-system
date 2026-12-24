# EASA One · Module 4 — Module 04: 4.1.2 Transistors (b) — Construction and Operation

*Part (b) of 4.1.2 is B2-only territory at level 2: how the transistor is built, how its working point is set and held, the amplifier classes and couplings, and the oscillator, multivibrator and filter circuits built from transistors. B1 and B3 are not examined here; the course teaches it to all and the bridge records the fact.*

---

## Lesson 4.1 — PNP and NPN: Construction and Operation

A bipolar transistor is a sandwich of three semiconductor layers: **emitter**, **base** and **collector**. In the **NPN** device the emitter and collector are n-type with a thin p-type base between; the **PNP** reverses every material. The base is made extremely thin and lightly doped; the emitter is heavily doped to emit carriers generously; the collector is larger, built to gather carriers and shed the heat of the collector junction. Construction is destiny: swap emitter and collector in circuit and the device still 'works' — badly, with miserable gain, because the geometry is wrong for the job.

Operation is two junctions with opposite orders. The **base-emitter junction is forward-biased** and emits: in the NPN, electrons pour from emitter into base. The base being thin, most carriers diffuse straight across before recombining; the **base-collector junction is reverse-biased**, and its field sweeps the arriving carriers into the collector. Roughly 99 percent of the emitter current reaches the collector; the small remainder, plus the recombination share, is the **base current** — and because the ratio between the flood and the trickle is set by construction, a small change in base current commands a proportional, much larger change in collector current. Amplification is geometry, operated electrically.

**Testing of transistors** follows from the model: a bipolar transistor tests as two diodes sharing the base — base-emitter and base-collector junctions each showing a forward drop one way and blocking the other on the meter's diode range, with collector-emitter open both ways. A device that fails that pattern has failed as a transistor, whatever its part number says.

**On the ramp:** the two-diode test is the fastest truth a transistor tells. Junctions right, CE open: the device deserves further trust. Anything else, and no circuit reasoning built on it is worth the time.

**Key terms:** *NPN transistor* — A bipolar transistor with an n-type emitter and collector and a p-type base; the emitter arrow points outward. *PNP transistor* — A bipolar transistor with a p-type emitter and collector and an n-type base; the emitter arrow points inward. *Base current* — The small current that flows in the base lead, controlling the much larger collector current. *Emitter current* — The total current leaving (NPN: entering) the emitter, equal to collector current plus base current.

---

## Lesson 4.2 — Working Points: Bias, Decoupling, Feedback and Stabilisation

An amplifier transistor must be parked, before any signal arrives, at a **working point (Q point)** — a steady collector current and voltage in the middle of the active region, so the signal can swing both ways without hitting saturation or cut-off. Setting that point is **bias**: a resistor from supply to base is the crude way; a **voltage divider** feeding the base, with an emitter resistor, is the proper way, because the divider holds the base voltage steady against device variation.

<img src="/figures/originals/bias-ply-fig13-129-easa-m4-4-2.jpg" alt="A bias ply tire has the fabric bias oriented with and across the direction of rotation and the sidewall. Since fabric can stretch on the bias, the tire is flexible, and can absorb loads. Strength is obtained by adding plies" width="720" loading="lazy" decoding="async">

*Figure — A bias ply tire has the fabric bias oriented with and across the direction of rotation and the sidewall. Since fabric can stretch on the bias, the tire is flexible, and can absorb loads. Strength is obtained by adding plies — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 13-129 (U.S. Government work, public domain).*


The emitter resistor earns its place through **stabilisation**: if collector current tries to rise (a hotter device, a higher-gain replacement), the emitter voltage rises with it, the base-emitter voltage — divider voltage minus emitter voltage — falls, and the transistor throttles itself back. That is **negative feedback** applied to DC, and it is why divider bias with an emitter resistor is the standard stage. The emitter resistor would also feed back the AC signal and kill the gain, so a **decoupling (bypass) capacitor** is placed across it: DC sees the resistor and is stabilised; AC sees the capacitor's near-short and passes unopposed.

Hold the trio together — bias sets the point, the emitter resistor holds it against drift, the bypass capacitor exempts the signal from the holding. Almost every 'amplifier works cold, distorts hot' or 'gain vanished after repair' story is one of the three missing: a drifted bias resistor, a dry bypass capacitor (its capacitance gone, feedback returned, gain halved), a divider joint gone resistive. The stage's DC voltages, measured against the manual, tell which.

**On the ramp:** in a suspect amplifier stage, measure the DC working point before touching the signal path. Stages rarely lose their signal first — they lose their parking place, and the signal merely reports it.

**Key terms:** *Bias* — The steady DC voltages and currents applied to a transistor to set its working point before signal is applied. *Working point (Q point)* — The steady operating values of collector current and voltage around which the signal swings. *Stabilisation* — Circuit arrangements (notably the emitter resistor with divider bias) that hold the working point steady against temperature and device variation. *Decoupling (bypass) capacitor* — A capacitor that provides a low-impedance path for AC around a component (e.g. the emitter resistor) while leaving DC conditions unchanged.


---

## Lesson 4.3 — Amplifiers: Classes, Coupling and Multistage Circuits

**Classes of amplifier** describe how much of the cycle the device conducts. **Class A**: biased mid-way, conducting the whole cycle — faithful, and hot: efficiency is poor (25–50 percent at best) because current flows even in silence. **Class B**: biased at cut-off, each device conducting half the cycle — used in **push-pull** pairs, one device per half, efficient (toward 78 percent) but with a crossover notch where neither device is quite on. **Class C**: biased beyond cut-off, conducting in short pulses — useless for audio, excellent for radio-frequency power where a tuned circuit rebuilds the sine wave from the pulses.

<img src="/figures/originals/third-class-fig5-9-easa-m4-4-3.jpg" alt="Third class lever" width="720" loading="lazy" decoding="async">

*Figure — Third class lever — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-9 (U.S. Government work, public domain).*


<img src="/figures/originals/second-class-fig5-8-easa-m4-4-3.jpg" alt="Second class lever" width="720" loading="lazy" decoding="async">

*Figure — Second class lever — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-8 (U.S. Government work, public domain).*


<img src="/figures/originals/first-class-fig5-7-easa-m4-4-3.jpg" alt="First class lever" width="720" loading="lazy" decoding="async">

*Figure — First class lever — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-7 (U.S. Government work, public domain).*


One stage rarely gives enough gain, so stages are **coupled**. **RC coupling** — capacitor between stages — is cheap and flat across audio frequencies, blocking DC so each stage keeps its own bias. **Transformer coupling** matches impedances (a loudspeaker's few ohms to a transistor's kilohms) and can step voltage, at the price of weight and a narrower band. **LC coupling** belongs to radio frequencies, the tuned circuit selecting the wanted band. **Direct coupling** joins stages with no capacitor at all — DC included — the only way to amplify very slow signals, and the principle inside the differential amplifier and the op-amp of the next modules.

The **differential amplifier** deserves its name in lights: two transistors sharing an emitter resistor, output taken as the **difference** between their collectors. Identical interference arriving at both inputs cancels; a difference between the inputs is amplified. It is the input stage of every operational amplifier and of instrumentation amplifiers across the aircraft — the reason sensor signals survive electrically filthy journeys.

**On the ramp:** class is a fingerprint on a waveform: whole-cycle conduction and heat say A; a notch at the crossing says B; pulses into a tuned circuit say C. Read the waveform and the class names itself.

**Key terms:** *Class A amplifier* — An amplifier biased so its device conducts for the whole input cycle — linear but inefficient. *Class B amplifier* — An amplifier biased at cut-off so each device conducts for half the cycle, usually in push-pull pairs — efficient, with some crossover distortion. *Class C amplifier* — An amplifier conducting for less than half the cycle, used with tuned circuits at radio frequencies. *Differential amplifier* — An amplifier that amplifies the difference between two inputs while rejecting signals common to both.


---

## Lesson 4.4 — Oscillators, Multivibrators and Filters

Feed an amplifier's output back to its input **in phase** and generously enough, and it sings on its own: an **oscillator**. The **sinusoidal** family sets the frequency with a tuned circuit (LC oscillators) or with resistance-capacitance networks; the **crystal oscillator** replaces the frequency-setter with a quartz crystal whose mechanical resonance is orders of magnitude more stable — which is why clocks, radios and data buses everywhere are crystal-referenced. Classification follows the frequency-setting element and the waveform; the principle never changes: positive feedback plus a frequency-selective path.

The non-sinusoidal family is the **multivibrators**, two transistors (or their integrated descendants) cross-coupled. **Astable**: no stable state — it flips forever, a square-wave clock. **Monostable**: one stable state; a trigger buys one timed excursion and return — the pulse-maker. **Bistable**: two stable states, flipping on command and staying — the **flip-flop**, memory's atom, one bit per pair. The **Schmitt trigger** is the bistable's analogue cousin: a switch with two different thresholds, hysteresis, that cleans a slow or noisy signal into a decisive edge.

**Filters** close the module where part (b) of the official table ends: **low-pass** passes low frequencies and rejects high; **high-pass** the reverse; **band-pass** passes a chosen band; **band-stop** rejects a chosen band and passes the rest. In transistor circuits they are built from the same RC and LC elements as the couplings — a coupling capacitor with the input resistance is a high-pass filter whether the designer names it or not. The examination asks recognition and response shape, not design mathematics: know each curve as a silhouette.

**Licence bridge:** this module teaches **sub-module 4.1.2(b), Transistors — construction and operation**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — not required (—); Category B3 — not required (—); Category B2 and B2L — level 2**. B1 and B3 candidates meet this material only as background; the B2 paper examines it. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a noisy sensor signal that chatters a warning on and off is asking for hysteresis — the Schmitt's two thresholds exist precisely so that noise near one threshold cannot retrigger the switch. Half of 'intermittent' in electronic systems is a threshold problem wearing a fault's clothes.

**Key terms:** *Oscillator* — A circuit that generates a periodic waveform from a DC supply, using positive feedback and a frequency-determining network. *Crystal oscillator* — An oscillator whose frequency is controlled by the mechanical resonance of a quartz crystal, giving high stability. *Astable multivibrator* — A multivibrator with no stable state, switching continuously to produce a square wave. *Schmitt trigger* — A bistable circuit with two different switching thresholds (hysteresis), used to clean slow or noisy signals into sharp edges.

---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| NPN transistor | A bipolar transistor with an n-type emitter and collector and a p-type base; the emitter arrow points outward. |
| PNP transistor | A bipolar transistor with a p-type emitter and collector and an n-type base; the emitter arrow points inward. |
| Base current | The small current that flows in the base lead, controlling the much larger collector current. |
| Emitter current | The total current leaving (NPN: entering) the emitter, equal to collector current plus base current. |
| Bias | The steady DC voltages and currents applied to a transistor to set its working point before signal is applied. |
| Working point (Q point) | The steady operating values of collector current and voltage around which the signal swings. |
| Stabilisation | Circuit arrangements (notably the emitter resistor with divider bias) that hold the working point steady against temperature and device variation. |
| Decoupling (bypass) capacitor | A capacitor that provides a low-impedance path for AC around a component (e.g. the emitter resistor) while leaving DC conditions unchanged. |
| Class A amplifier | An amplifier biased so its device conducts for the whole input cycle — linear but inefficient. |
| Class B amplifier | An amplifier biased at cut-off so each device conducts for half the cycle, usually in push-pull pairs — efficient, with some crossover distortion. |
| Class C amplifier | An amplifier conducting for less than half the cycle, used with tuned circuits at radio frequencies. |
| Differential amplifier | An amplifier that amplifies the difference between two inputs while rejecting signals common to both. |
| Oscillator | A circuit that generates a periodic waveform from a DC supply, using positive feedback and a frequency-determining network. |
| Crystal oscillator | An oscillator whose frequency is controlled by the mechanical resonance of a quartz crystal, giving high stability. |
| Astable multivibrator | A multivibrator with no stable state, switching continuously to produce a square wave. |
| Schmitt trigger | A bistable circuit with two different switching thresholds (hysteresis), used to clean slow or noisy signals into sharp edges. |
