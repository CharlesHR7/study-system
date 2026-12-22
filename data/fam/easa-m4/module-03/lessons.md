# EASA One · Module 4 — Module 03: 4.1.2 Transistors (a) — Description and Characteristics

*The transistor is the diode's junction given a third terminal and, with it, control: a small current governing a large one. Part (a) is description — symbols, orientation, characteristics — at level 1 for B1/B3 and level 2 for B2. Construction and operation, part (b), follow in the next module.*

---

## Lesson 3.1 — Transistor Symbols and Orientation: Knowing the Legs

The bipolar **transistor symbol** is a bar (the **base**) with two angled lines: one plain (the **collector**) and one carrying an arrow (the **emitter**). The arrow does double duty — it marks the emitter and declares the type: pointing **outward**, away from the base, the device is **NPN**; pointing **inward**, toward the base, it is **PNP**. 'Not Pointing iN' is the workshop mnemonic for NPN, and it has saved more examinations than any other sentence in this module.

**Orientation** on the real device is the practical half of the lesson. Transistors come in packages — metal cans with a tag or flat, plastic bodies with a flat face, power packages with a mounting tab — and each package has a defined lead order (for example emitter-base-collector reading across the flat face) that only the data sheet for that package settles. There is no universal leg order across types: two transistors in identical packages can be pinned differently, which is why substitution by 'same shape' is a fault looking for a bench to happen on.

Field-effect devices have their own symbols — a channel line, a gate separated from it, and source/drain terminals, with the arrow on the source or gate line declaring channel type — met again in lesson 3.4. For now, fix the bipolar symbol cold: base, collector, emitter, arrow out or in. Every amplifier, switch and regulator in the rest of the module is drawn with it.

**On the ramp:** before any transistor leaves or enters a board, its legs get named out loud against the data sheet — emitter, base, collector. The ten seconds that takes is cheaper than the device, the board, or the second removal.

**Key terms:** *Transistor* — A three-terminal semiconductor device in which a small control current (or voltage) governs a larger current. *Emitter* — The transistor terminal that emits majority carriers into the base; marked by the arrow on the symbol. *Collector* — The transistor terminal that collects carriers from the base region; the plain angled line on the symbol. *Base* — The thin middle region (and terminal) of a bipolar transistor, whose current controls the collector current.

---

## Lesson 3.2 — Transistor Characteristics and Properties

A transistor's **characteristics** are drawn as families of curves: for a fixed base current, collector current against collector-emitter voltage — a set of near-horizontal lines, one per base-current step, rising slightly, flattening into the **active region** where amplification lives. The headline property is the ratio the curves display: **current gain** — collector current divided by base current, written **hFE** (or β) — typically tens to hundreds. A milliampere at the base commands a hundred milliamperes at the collector: that leverage is the transistor.

Three regions of the map matter. In **cut-off**, base current is zero and the collector passes only leakage — the switch open. In **saturation**, base current is more than enough, the collector voltage collapses to a few tenths of a volt and the device cannot pass more current however hard the base is driven — the switch closed. Between them lies the active region, where collector current faithfully follows base current times gain — the amplifier's country. Part (b) builds the circuits; part (a) asks only that the map be recognised.

Gain is not a constant of nature. It varies between devices of the same type (data sheets give a wide range), falls at high and low currents, and drifts with temperature — which is why no competent design trusts hFE to an exact value, and why the stabilisation circuits of the next module exist. The characteristic curves are a portrait of a typical device, not a promise about the one in your hand.

**On the ramp:** a transistor measured 'low gain' against a data-sheet typical figure may be perfectly serviceable — the sheet guarantees a minimum, and circuits are designed to it. Condemn devices against limits, not against typicals.

**Key terms:** *Current gain (hFE)* — The ratio of collector current to base current in a bipolar transistor. *Active region* — The region of operation in which collector current is controlled by base current — used for amplification. *Saturation* — The region in which the transistor is fully on: collector voltage minimal and collector current limited by the external circuit. *Cut-off* — The region in which the transistor is off, passing only leakage current.

---

## Lesson 3.3 — Configurations at a Glance: Base, Collector and Emitter

A transistor has three terminals and a circuit has two ports — input and output — so one terminal must be **common** to both. That choice gives the three **configurations**, named by the common terminal. **Common-emitter**: input to base, output from collector, emitter shared — the general-purpose amplifier, with good current and voltage gain and inverted output. **Common-collector** (the **emitter follower**): input to base, output from emitter — voltage gain near one, but high input resistance and low output resistance, the great buffer. **Common-base**: input to emitter, output from collector — voltage gain without current gain, at home at high frequencies.

Part (a) asks for the glance, not the analysis: which terminal is common, where signal enters and leaves, and the one-line character of each. The pattern to hold: the common terminal is the one **not** named in the input or output path — in common-emitter, you never drive the emitter with signal nor take signal from it; it is the shared reference the other two work against.

On aircraft boards all three appear, usually without announcing themselves: the emitter follower driving a load a sensor cannot, the common-emitter stage doing the honest amplifying in a sensor amplifier, the common-base stage in older RF front ends. Recognising the configuration from the diagram is the first step of reading any transistor circuit — before values, before voltages, name the configuration.

**On the ramp:** when tracing a transistor stage on a diagram, ask first: which leg goes to the common rail without a signal component on it? That leg names the configuration, and the configuration predicts the stage's behaviour before you measure anything.

**Key terms:** *Common-emitter configuration* — The connection with the emitter common to input and output; provides both current and voltage gain, with phase inversion. *Common-collector (emitter follower)* — The connection with the collector common; output at the emitter follows the input, giving current gain and buffering without voltage gain. *Common-base configuration* — The connection with the base common; provides voltage gain, used especially at high frequencies. *Phase inversion* — The reversal of signal polarity between input and output, as in a common-emitter stage.

---

## Lesson 3.4 — The Wider Family: Field-Effect and Other Transistor Types

The bipolar transistor is current-controlled: base current commands collector current. The **field-effect transistor (FET)** is voltage-controlled: a voltage on its **gate** — insulated from the channel in the **MOSFET**, or a reverse-biased junction in the **JFET** — squeezes the conducting channel between **source** and **drain**, and almost no gate current flows at all. That near-infinite input resistance is the FET's gift: it can listen to a sensor without loading it, and it switches with almost no drive power, which is why MOSFETs fill modern power supplies and motor drives.

The appreciation part (a) asks for is breadth, not depth: the **unijunction transistor** with its single junction and negative-resistance firing point, used in trigger and timing circuits; **photo-transistors**, whose base is a window and light the input; power devices in their tabbed packages moving real current in regulators and actuators; and the insulated-gate bipolar transistor (IGBT) of modern drives, marrying FET input to bipolar output. Each is the same idea — a control terminal governing a main path — in a different material arrangement.

For the bench, one property dominates all FET work: the gate insulation is a film that static can puncture. A MOSFET can be killed by the charge on a fingertip, invisibly, before it ever reaches the board. FETs and the boards carrying them are handled under the electrostatic discipline that Module 5 formalises — wrist strap, mat, and packaging respected — and a device that arrives in a conductive bag is telling you something about itself.

**Licence bridge:** this module teaches **sub-module 4.1.2(a), Transistors — description and characteristics**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B1 — level 1; Category B3 — level 1; Category B2 and B2L — level 2**. The Module 4 examination, under Appendix II, is: **Category B1 — 20 multiple-choice questions in 25 minutes; Category B2 and B2L — 40 in 50 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions** and **no Category A paper**. The Module 4 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** treat every FET as guilty of fragility until handled properly: the failure static causes is latent, intermittent and miserable to prove. The strap is not bureaucracy; it is the difference between a repair and a comeback.

**Key terms:** *Field-effect transistor (FET)* — A transistor in which a gate voltage controls the conductivity of a channel between source and drain; almost no gate current flows. *MOSFET* — A FET whose gate is insulated from the channel by a thin oxide film, giving extremely high input resistance. *JFET* — A FET whose gate is a reverse-biased PN junction controlling the channel. *Unijunction transistor* — A three-terminal device with one junction, exhibiting negative resistance, used in trigger and timing circuits.

---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Transistor | A three-terminal semiconductor device in which a small control current (or voltage) governs a larger current. |
| Emitter | The transistor terminal that emits majority carriers into the base; marked by the arrow on the symbol. |
| Collector | The transistor terminal that collects carriers from the base region; the plain angled line on the symbol. |
| Base | The thin middle region (and terminal) of a bipolar transistor, whose current controls the collector current. |
| Current gain (hFE) | The ratio of collector current to base current in a bipolar transistor. |
| Active region | The region of operation in which collector current is controlled by base current — used for amplification. |
| Saturation | The region in which the transistor is fully on: collector voltage minimal and collector current limited by the external circuit. |
| Cut-off | The region in which the transistor is off, passing only leakage current. |
| Common-emitter configuration | The connection with the emitter common to input and output; provides both current and voltage gain, with phase inversion. |
| Common-collector (emitter follower) | The connection with the collector common; output at the emitter follows the input, giving current gain and buffering without voltage gain. |
| Common-base configuration | The connection with the base common; provides voltage gain, used especially at high frequencies. |
| Phase inversion | The reversal of signal polarity between input and output, as in a common-emitter stage. |
| Field-effect transistor (FET) | A transistor in which a gate voltage controls the conductivity of a channel between source and drain; almost no gate current flows. |
| MOSFET | A FET whose gate is insulated from the channel by a thin oxide film, giving extremely high input resistance. |
| JFET | A FET whose gate is a reverse-biased PN junction controlling the channel. |
| Unijunction transistor | A three-terminal device with one junction, exhibiting negative resistance, used in trigger and timing circuits. |
