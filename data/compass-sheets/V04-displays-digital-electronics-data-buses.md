# V04 — Displays, EFIS, Digital Electronics, Data Buses & Integration

**Layer 1 — Avionics · Class C · Depth A/A/A · L3**
Curriculum anchors: **TC Avionics E · FAA AMA · ANAC AVI.03/04**

> **Fonte workbook:** FAA-H-8083-31B *AMT Airframe* (2023), **Chapter 11 — Aircraft Communication and Navigation Systems**, the chapter's electronics and digital span: "Avionics in Aviation Maintenance", "Fundamentals of Electronics" (Analog Versus Digital Electronics; Noise; the semiconductor-device blocks: Diodes, Zener Diodes, Light Emitting Diodes, rectifiers, Transistors), "Digital Electronics", "Digital Building Blocks", "Digital Aircraft Systems", "Digital Data Displays", "Digital Tuners & Audio Panels" — **plus** FAA-H-8083-30B *AMT General* (2023), **Chapter 12 — Fundamentals of Electricity & Electronics**, the chapter's digital tail: "Logic Circuits", "Logic Polarity", "Pulse Structure", "Basic Logic Circuits" (Boolean logic; the inverter; AND, OR, NAND, NOR, Exclusive OR and Exclusive NOR gates), "The Integrated Circuit", "Microprocessors". Co-source where the bank items themselves cite it: AC 43.13-1B Ch. 12, ¶12-27 (data bus) — verified verbatim in the confrontation. Chapter 11 is shared: its comm/nav span feeds V02, its surveillance span feeds V03, and its ELT/recorder blocks feed V06 — those blocks are **flagged as boundaries, not taught here** (see §1). Chapter 12 of the 30B is shared the other way: its analog/electrical body feeds C10, which claims the digital tail at awareness depth only; the depth is here.

> 📖 **Read the original:** this sheet is a study summary, not a substitute for the manuals. The full texts are in the Hangar 101 **Library** — FAA-H-8083-31B, Chapter 11, and FAA-H-8083-30B, Chapter 12. Exam answers and shop decisions come from the manuals and the aircraft documentation, never from this page alone.

**Badges:** TC · FAA · ANAC — EASA badge withheld (Part-66 Appendix I not imported; no EASA scope/depth demonstrated for this sheet). Class C per the listing: the technical core is shared, but the approach differs substantially between the workbooks — the 31B teaches digital electronics as the substrate of avionics boxes, the 30B teaches logic as a reasoning system for reading block diagrams — so this sheet carries both registers and says which is which.

> ⚑ **Gate flags carried by this sheet:**
> - **F-1 (curricular):** the TC anchor question sets confronted for V04 (AV-266 and AV-SP-07 in the E-rating and Standard Practices files, AF-300, PP-400) are **all draft** in the bank; the verdicts in the confrontation rest on the workbooks and on the AC paragraph one item itself cites.
> - **F-2 (scope — the data-bus gap):** the listing names **Data Buses** in this sheet's title, but **neither workbook teaches any bus standard**. Verified by full-text search of both chapters: *ARINC*, *MIL-STD*, *1553*, *429* — **0 occurrences** in FAA-H-8083-31B Ch. 11 and in FAA-H-8083-30B Ch. 12. The complete bus doctrine the sources carry is: the 31B's one networking sentence ("Digital buss networking allows aircraft system computers to interact for a coordinated comprehensive approach to flight operations"), the 30B's Figure 12-252 caption ("Pulse characteristic from a databus"), and the acceptable-methods layer (AC 43.13-1B ¶12-27), which defines what a data bus is *for* and points to the ARINC specifications for the standards themselves. This sheet teaches exactly that and flags the rest as a gap — it does not teach ARINC 429 word structure, 1553 protocol or AFDX from memory (fidelity law). The bank's draft programme `E4-digital-databus.json` tests those standards in depth; it is registered in the confrontation as a programme that will need named sources when promoted.
> - **F-3 (scope — EICAS is never named):** *EICAS* has **0 occurrences** in both workbooks. The 31B's displays section teaches the PFD/EFIS representation and states that "data displays for engine parameters, hydraulics, fuel, and other airframe systems are often displayed on the secondary flight display or on an independent display made for this purpose" — that is the workbook's engine-display passage, taught here **as written**, not renamed EICAS. (The name EICAS does live in the powerplant workbook's EICAS/BITE passages — that is P07's ground, not this sheet's.)
> - **F-4 (scope):** *symbol generator* also has 0 occurrences in both workbooks; the displays section teaches display units, selection controls and backup behaviour without the SG architecture the draft programme tests. Same disposition as F-2.

---

## 1. Topic map — what this sheet covers, and where it stops

| # | Unit | Workbook section | Depth | Status |
|---|------|------------------|-------|--------|
| 1 | Analog vs digital — two ways to represent the world | 31B Ch. 11, Analog Versus Digital Electronics | A | ✅ Covered |
| 2 | Why digital wins on noise | 31B Ch. 11, Noise | A | ✅ Covered |
| 3 | The technician's boundary: install, inspect, verify — internal repair belongs to repair stations | 31B Ch. 11, Avionics in Aviation Maintenance; Digital Electronics (closing passage); Digital Data Displays (closing passage) | A | ✅ Covered |
| 4 | Diodes — the one-way device | 31B Ch. 11, Diodes / Semiconductor Diodes | A | ✅ Covered |
| 5 | Zener diodes — regulation by controlled breakdown | 31B Ch. 11, Zener Diodes; 30B Ch. 12, Zener Diodes | A | ✅ Covered |
| 6 | LEDs — light from forward current; LCD backlighting | 31B Ch. 11, Light Emitting Diodes | A | ✅ Covered |
| 7 | Rectifiers — half-wave wastes half the cycle; full-wave uses it all | 31B Ch. 11, rectifier blocks | A | ✅ Covered |
| 8 | Transistors — three terminals, and the switch that makes logic | 31B Ch. 11, Transistors; Digital Building Blocks (switching passage) | A · L3 | ✅ Covered |
| 9 | Binary and the two logic states | 31B Ch. 11, Digital Building Blocks; 30B Ch. 12, Basic Logic Circuits | A · L3 | ✅ Covered |
| 10 | Logic as reasoning — propositions and annunciators | 30B Ch. 12, Logic Circuits | A | ✅ Covered |
| 11 | Logic polarity — positive and negative | 30B Ch. 12, Logic Polarity | A | ✅ Covered |
| 12 | The pulse — edges, rise and fall time, pulse width | 30B Ch. 12, Pulse Structure | A | ✅ Covered |
| 13 | Gates I — NOT (inverter) and buffer | 31B Ch. 11, Digital Building Blocks; 30B Ch. 12, The Inverter Logic | A · L3 | ✅ Covered |
| 14 | Gates II — AND and OR, with the workbooks' aircraft examples | 31B Ch. 11, Digital Building Blocks; 30B Ch. 12, The AND Gate / The OR Gate | A · L3 | ✅ Covered |
| 15 | Gates III — NAND, NOR, XOR, XNOR and negative logic | 31B Ch. 11, Digital Building Blocks; 30B Ch. 12, NAND/NOR/Exclusive OR/Exclusive NOR | A · L3 | ✅ Covered |
| 16 | Integrated circuits — one chip, and the levels of integration | 30B Ch. 12, The Integrated Circuit | A | ✅ Covered |
| 17 | The microprocessor — a programmable CPU | 30B Ch. 12, Microprocessors; 31B Ch. 11, Digital Electronics | A | ✅ Covered |
| 18 | Digital aircraft systems — one language, integration, BITE, data links | 31B Ch. 11, Digital Aircraft Systems | A · L3 | ✅ Covered |
| 19 | Data buses — what the sources actually say, and the gap after it | 31B Ch. 11, Digital Aircraft Systems; 30B Ch. 12, Fig. 12-252; AC 43.13-1B ¶12-27 (co-source) | R | ⚠️ Source-thin — see F-2 |
| 20 | Digital data displays — the glass of the glass flight deck | 31B Ch. 11, Digital Data Displays | A · L3 | ✅ Covered |
| 21 | The PFD — an EFIS representation, the basic T and more | 31B Ch. 11, Digital Data Displays | A · L3 | ✅ Covered |
| 22 | Display names, backup and selection | 31B Ch. 11, Digital Data Displays | A | ✅ Covered |
| 23 | Digital tuners and audio panels — integration at the panel | 31B Ch. 11, Digital Tuners & Audio Panels | R | ✅ Covered (awareness — the source's own depth) |

**Boundaries — in the source chapters but NOT in this sheet (flagged, not taught):**
- **Analog fundamentals and electrical depth** (Ohm's law, AC theory, amplifiers as analog circuits, oscillators) — the body of 30B Ch. 12, routed to **C10**; the deeper TC Licence-E treatment is **D-TC02** (Layer 2). This sheet takes the semiconductor devices only as the substrate the gates are built from.
- **Radio communication, navigation, surveillance** — Chapter 11's comm/nav and surveillance spans, routed to **V02** and **V03**.
- **Autoflight, flight director, FMS** — Chapter 10/11 consumers of the data this sheet's systems carry, routed to **V05**. (The 30B's own logic example — autopilot *engage* logic — is taught here as a logic example, unit 5.3/§2.14; the autoflight system itself is V05's.)
- **Recorders, ELT, BITE depth and fault-isolation method** — routed to **V06**. BITE is *named* here (unit 2.18) because the 31B names it as a feature of digital systems; the fault-isolation trade belongs to V06.
- **Avionics wiring, bonding, shielding, power distribution** — routed to **V07** (31B Ch. 9).
- **Synchros** — analog position-transmission devices (30B Ch. 12 / 31B Ch. 10 territory): not digital, not displays; the bank's synchro item is routed in the confrontation to V01/D-TC02, not given a V04 verdict.
- **Bus standards (ARINC 429/629, MIL-STD-1553, ARINC 664/AFDX), symbol generators, ISIS, EICAS by name** — not a boundary inside the chapters: they are **not in the workbooks at all** (F-2, F-3, F-4). No sheet of this wave teaches them; the gap is registered for the source-enrichment phase.

---

## 2. The concepts

<details>
<summary><strong>2.1 Analog vs digital — two ways to represent the world</strong></summary>

Electronic devices represent and manipulate real-world phenomena through electrical signals. An **analog** representation is **continuous**: some aspect of the signal — amplitude, frequency or phase — is modified **proportionally** to the thing being represented. A microphone is the chapter's example: sound continuously modifies the current flowing through it, and on an oscilloscope an analog signal is a continuous curve.

A **digital** representation is **discontinuous**. The essential characteristics of the continuous event are captured as a **series of discrete incremental values** — successive chains of **voltage and non-voltage** signals. When the samples are sufficiently small and occur with high frequency, the represented phenomenon can be made to **appear continuous**. Everything else in this sheet follows from that one difference: continuous proportionality on one side, discrete samples on the other.

</details>

<details>
<summary><strong>2.2 Why digital wins on noise</strong></summary>

**Noise** is any alteration of the represented phenomenon that is not intended or desired — background sound picked up by the microphone, electrostatic activity, circuitry imperfections. An analog voltage responds to **all** of it, because it responds proportionally to everything.

During the processing of digitized data there is **little or no signal degradation**. The phenomenon is represented as a string of binary code — ones and zeros created as voltage or no voltage. If a signal is **close to** the set voltage value, it is considered to **be** that voltage; if it is close to zero, it is considered to be no voltage. Small unwanted variations are simply **ignored**. That immunity — not speed, not size — is the advantage the chapter puts first.

</details>

<details>
<summary><strong>2.3 The technician's boundary — install, inspect, verify</strong></summary>

The chapter is explicit about who does what. The electronics surveyed here are **an introduction**: "In-depth maintenance of the interior electronics on most avionics devices is performed only by **certified repair stations and trained avionics technicians**. The airframe technician is responsible for **installation, maintenance, inspection, and proper performance** of avionics in the aircraft." The displays section repeats the rule for its own hardware: "repair and maintenance of the internal components of digital data displays is **reserved for licensed repair stations only**."

That boundary is itself examinable doctrine: the line-replaceable unit is removed, sent out, and replaced — the technician's digital skill is exercised at the **system** level (what connects to what, what the indications mean, whether performance is proper), not at the component level inside the box.

</details>

<details>
<summary><strong>2.4 Diodes — the one-way device</strong></summary>

A **diode** acts as a **check valve** in an electric circuit: it allows current to flow in **one direction only**. Forward biased, it conducts; reverse biased, it blocks (until breakdown). That single property is why diodes are used as **rectifiers** — the devices that turn AC into pulsating DC (unit 2.7) — and it is the first semiconductor behaviour every later device builds on. The chapter's diode family includes the tunnel diode, photodiode, varicap, zener diode, LED and SCR; units 2.5 and 2.6 take the two the bank tests.

</details>

<details>
<summary><strong>2.5 Zener diodes — regulation by controlled breakdown</strong></summary>

A **zener diode** is designed with a **zener voltage**. Reverse biased, only leakage current flows — until the applied voltage is increased to the zener voltage, when the diode lets current flow freely in the direction in which it is normally blocked. The difference from an ordinary diode is construction: the zener is **built to handle** the zener voltage and the resulting current, whereas avalanche voltage **burns out** an ordinary diode.

Because the voltage across a conducting zener stays nearly constant, the zener "can be used as means of **dropping voltage or voltage regulation**" (31B), and the 30B states the same function from the other side: in its normal operating range "the zener **functions as a voltage regulator**"; below the desired voltage it blocks like an ordinary diode, and it allows free flow in the forward direction when forward biased. Zeners are constructed to handle a wide range of voltages.

</details>

<details>
<summary><strong>2.6 LEDs — light from forward current</strong></summary>

A **light-emitting diode (LED)** is a diode whose semiconductor material releases energy **in the frequency range of visible light** when a free electron drops into a hole. The chapter's note is the examinable sentence, in both directions: "**When the diode is reversed biased, no light is given off. When the diode is forward biased, the energy given off is visible** in the color characteristic for the material being used."

LEDs are simple and reliable, and they are everywhere in the avionics this sheet covers: "Numerous avionics displays and indicators use LEDs for indicator lights, digital readouts, and **backlighting of liquid crystal display (LCD) screens**" — the chapter's only LCD passage, and the bridge from devices to displays (unit 2.20).

</details>

<details>
<summary><strong>2.7 Rectifiers — half-wave wastes half the cycle; full-wave uses it all</strong></summary>

A **rectifier** uses diodes to turn AC into pulsating DC. A **half-wave rectifier** — one diode and a load resistor — conducts on only half of each AC cycle: "the result is pronounced pulsating DC. While this can be useful, **half of the original AC voltage is not being used**."

A **full-wave rectifier** "creates pulsating DC from AC **while using the full AC cycle**" — built either by centre-tapping the transformer secondary with a diode in each half, or as a four-diode **bridge**. Using both halves is what produces pulses on **every** half-cycle — twice the pulse frequency of the half-wave circuit from the same source, with a higher average output that is easier to filter. (The bank's item tests exactly this comparison; the confrontation records the mechanism verbatim and the frequency/average relation as its direct consequence.)

</details>

<details>
<summary><strong>2.8 Transistors — three terminals, and the switch that makes logic</strong></summary>

A **bipolar transistor** has three terminals: **emitter, base and collector**. A small base current controls the larger collector–emitter current — which is why the transistor can amplify, and why the triode that preceded it was described as controlling a large amount of current with a small amount. The chapter's transistor family runs from bipolar types through unijunction (UJT), field-effect (FET) and MOSFET/CMOS devices.

For digital work, what matters is not the amplifier's variable region but its two ends. From Digital Building Blocks: "When using transistors to build logic gates, the primary concern is to operate them within the circuits so the transistors are either **OFF (not conducting)** or **fully ON (saturated)**. In this manner, reliable logic functions can be performed. The variable voltage and current situations present during the active mode of the transistor are of less importance." Thousands — even millions — of tiny transistors on a chip create "the digital logic landscape through which a component's signals are processed."

</details>

<details>
<summary><strong>2.9 Binary and the two logic states</strong></summary>

**Digital logic is based on the binary number system.** There are **two conditions** that may exist, **1 or 0**. In a digital circuit these are equivalent to **voltage or no voltage**, and within the binary system the two conditions are called **Logic 1** and **Logic 0**.

The 30B's logic section says the same thing in the language of reasoning: Boolean logic's only truth values, **true and false**, "can be represented by the binary digits 1 and 0. A circuit in computer memory can be open or closed, depending on the value assigned to it." Binary place values follow the number system itself — each position doubles the one before it (…8-4-2-1) — so a binary string is evaluated by adding the values of the positions holding a 1: 1010 = 8 + 0 + 2 + 0 = **10**; 1111 = 8 + 4 + 2 + 1 = **15**. (One honest limit, flagged for the bank: **hexadecimal** — the base-16 shorthand in which 15 is written F — appears in **neither** workbook; see the confrontation, D-V04-01.)

</details>

<details>
<summary><strong>2.10 Logic as reasoning — propositions and annunciators</strong></summary>

The 30B opens its logic section with a definition worth learning as written: "**Logic is considered the science of reasoning** — the development of a reasonable conclusion based on known information." A statement that is either true or false is a **proposition**; several propositions combined form a **logical function**.

Its aircraft example is a master-warning annunciator. A "LOW HYDRAULIC PRESS" annunciator lights when its designed conditions are met — and the logical function is stated in words a technician can check: the annunciator is on **if** the LED is not burned out **and** the hydraulic pressure is low, **or if** the LED is not burned out **and** the annunciator test is being asserted. The section's own scope note matters too: it "only serves as an introduction to the basic concepts… useful in reading **system block diagrams that use logic symbols** to aid the technician in understanding how a given circuit operates."

</details>

<details>
<summary><strong>2.11 Logic polarity — positive and negative</strong></summary>

Electrical pulses represent the two logic conditions, and **any two differing voltages** can be used. The condition in which the voltage changes to represent a true or 1 is the **logic polarity**, and logic circuits divide into two broad classes:

- **Positive polarity** — the 1/true/high condition is **relatively more positive** than the 0/false condition. The workbook's example: 1 or True = **+5 VDC**; 0 or False = **−5 VDC**.
- **Negative polarity** — the 1/true/high condition is **relatively more negative**. The workbook's example: 1 or True = **0 VDC**; 0 or False = **+5 VDC**.

The voltage levels used, and a statement of which polarity is in use, are **usually specified in the logic diagrams provided by the OEM** — which is why the same gate symbol can sit on different voltage conventions in different manuals.

</details>

<details>
<summary><strong>2.12 The pulse — edges, rise and fall time, pulse width</strong></summary>

A pulse is composed of two edges — a **leading edge** and a **trailing edge**. In positive pulse logic the leading edge is the transition from the lower state to the higher; in negative logic, the reverse. Figure 12-251's pulses are **ideal** — instantaneous rise and fall. Real pulses take time:

- **Rise time** — the time for the pulse to go from the low state to the high state; **fall time** — the time to return. Both are measured **between the 10 percent and 90 percent amplitude points**, because of the non-linear shape of the pulse in its first and last portions.
- **Pulse width** — the duration of the pulse, measured between the **50 percent amplitude points** on the rise and the fall.

The 30B's own caption for the non-ideal pulse figure names this unit's subject in the workbook's only bus word: "**Pulse characteristic from a databus**" (Figure 12-252) — the pulse discipline above is the discipline of the signals that travel the buses of unit 2.19.

</details>

<details>
<summary><strong>2.13 Gates I — NOT (the inverter) and the buffer</strong></summary>

A **logic gate** is a transistor circuit whose output is a stated function of its inputs; gates are discussed by their **symbols** and **truth tables** (a truth table gives all the possibilities in binary terms for the gate's characteristic function), not by their internal wiring.

- **NOT gate / inverter** — the simplest gate, one input and one output. "If the input to the gate is Logic 1, then the output is NOT Logic 1" — it is Logic 0. The 30B: the inverter "converts one logic state into the opposite state… When a high voltage is applied to the inverter input, low voltage is the output." Its symbol is the amplifier triangle with a small circle on the output.
- **Buffer gate** — also one input and one output, but "a gate with the **same output as the input**". Not redundant: an amplifier is a buffer in a digital circuit — it **stabilizes a weak or varying signal** and steadies the output of the upstream device while maintaining its basic characteristic; two consecutive NOT gates used as a buffer can also **isolate** a portion of a circuit.

</details>

<details>
<summary><strong>2.14 Gates II — AND and OR, with the workbooks' aircraft examples</strong></summary>

Most common gates have **two inputs** (three or more are possible). When examining any gate, "an output of Logic 1 is sought and a condition for the inputs is stated."

- **AND gate** — "For an AND gate to have a Logic 1 output, **both inputs have to be Logic 1**." There is only one way to have a Logic 1 output. The 30B's switch picture: two switches in series with a light bulb — both must be closed for the bulb to light. Its aircraft example is **autopilot engage logic**: the autopilot may engage only when the vertical gyro is valid **AND** the directional gyro is valid **AND** all control knobs are in detents **AND** the servo circuits are operational. (The example is taught here as logic; the autoflight system is V05's sheet.)
- **OR gate** — "to have an output of Logic 1 (voltage present), **one of the inputs must be Logic 1**" — including both. The 30B's example is the **"DOOR UNSAFE" annunciator**: cabin door or baggage door unsecured — either switch closed — lights the lamp; the lamp is off only when both doors are closed and locked.

</details>

<details>
<summary><strong>2.15 Gates III — NAND, NOR, XOR, XNOR and negative logic</strong></summary>

The AND, OR and NOT gates are the **basic** gates; the rest are derived by combining them:

- **NAND** — an AND gate followed by a NOT gate. Output is Logic 0 **only when both inputs are Logic 1**; its truth-table output column is **exactly the opposite** of the AND gate's.
- **NOR** — an inverted OR gate. "If there is to be a Logic 1 output… then **neither input can be Logic 1**"; its outputs are exactly the opposite of the OR gate's. NAND and NOR share a distinction: **each one alone can be used to produce the output of any of the other logic gates**.
- **EXCLUSIVE OR (XOR)** — an OR gate with one condition removed: output Logic 1 when **either** input is Logic 1, but **excluded (Logic 0) when both inputs are Logic 1**.
- **Exclusive NOR (XNOR)** (30B) — an XOR with an inverted output: it produces a 1 when **all inputs are 1s and also when all inputs are 0s**.
- **Negative logic gates** (31B) — the inputs are inverted rather than the output. The trap is named in the chapter: "The negative OR gate is **not the same as the NOR gate**… Neither is the negative AND gate the same as the NAND gate. However… the output of a negative AND gate is the same as a NOR gate, and the output of a negative OR gate is the same as a NAND gate."

</details>

<details>
<summary><strong>2.16 Integrated circuits — one chip, and the levels of integration</strong></summary>

All the logic functions of units 2.13–2.15, plus many other components, are available in the form of an **integrated circuit (IC)**. Against discrete components, an IC is **smaller, consumes less power, is very reliable, and is inexpensive** — in size, "easily on the order of thousands of times smaller." A **monolithic** IC is an electronic circuit constructed **entirely on a single chip or wafer** of semiconductor material: resistors, transistors, diodes and capacitors are all built into the chip.

The 30B's levels of integration:

- **Small-scale integration (SSI)** — the least complex: the basic components, such as the **AND, OR, NOT, NOR and NAND gates**.
- **Medium-scale integration (MSI)** — the same components in larger numbers, **ranging from 12 to 100**, housing more complex circuits: **encoders, decoders, registers, counters, multiplexers, smaller memories, and arithmetic circuits**.
- **Large-scale integration (LSI)** — even more logic gates, **larger memories** than the medium-scale circuits, and in some cases **microprocessors**.

A digital IC is therefore characterised by what it processes: **two discrete logic states** — HIGH and LOW, binary 1 and 0 — as opposed to an analogue circuit's continuously variable voltages. That contrast is the bank's tested definition (AV-SP-07-010) and it is this unit's closing line.

</details>

<details>
<summary><strong>2.17 The microprocessor — a programmable CPU</strong></summary>

"The **microprocessor** is a device that can be **programmed to perform arithmetic and logical operations** and other functions **in a preordered sequence**." It is usually used as the **central processing unit (CPU)** in computer systems, when connected to other components such as **memory chips and input/output circuits**. "The basic arrangement and design of the circuits residing in the microprocessor is called the **architecture**."

The 31B reaches the same device from the avionics side: transistors used in digital electronics construct the logic gates, and "thousands, and even millions, of tiny transistors can be placed on a chip to create the digital logic landscape through which a component's signals are processed." The microprocessor is where the gates of this sheet become the computers of the next unit.

</details>

<details>
<summary><strong>2.18 Digital aircraft systems — one language, integration, BITE, data links</strong></summary>

"**Digital aircraft systems are the present and future of aviation.**" Processing, storing and transferring vital information in digital form "provides a **usable common language** for monitoring, control, and safety." Three consequences the chapter names, in its own order:

- **Integration of information from different systems is simplified.**
- "**Self-monitoring, built-in test equipment (BITE) and air-to-ground data links increase maintenance efficiency.**" (BITE is named here as a feature of digital systems; the fault-isolation method built on it is V06's sheet, and its engine-indication depth is P07's.)
- "**Digital buss networking allows aircraft system computers to interact for a coordinated comprehensive approach to flight operations.**"

That last sentence is the workbooks' whole doctrine of the data bus as a system idea — the next unit states precisely how far the sources go beyond it, and where they stop.

</details>

<details>
<summary><strong>2.19 Data buses — what the sources actually say, and the gap after it</strong></summary>

What the sources **do** say, completely:

1. **The system idea (31B Ch. 11):** digital bus networking lets aircraft system computers interact for a coordinated, comprehensive approach to flight operations (unit 2.18). Modern autopilot and FMS installations depend on the buses for exactly this: the exchange of digital information between sensors, FMS, displays and autopilot — the fact the bank's AF-300-015 tests, grounded in the paragraph the item itself cites:
2. **The acceptable-methods definition (AC 43.13-1B ¶12-27):** "Data Buses provide the **physical and functional partitioning** needed to enable **different companies to design different avionics boxes to be able to communicate information to each other**. It defines the **framework for system(s) integration**." The AC adds the shop consequence: several types of **data bus analyzers** exist to receive and review transmitted data or to transmit data to a bus user — "Before using an analyzer, make sure that the **bus language is compatible** with the bus analyzer." And it closes by pointing **outward**: "For further information refer to ARINC specifications such as **429 Digital Information Transfer System, Mark 33**…"
3. **The signal discipline (30B Ch. 12):** the pulses that travel a databus obey the pulse structure of unit 2.12 (Figure 12-252 is captioned "Pulse characteristic from a databus").

What the sources do **not** say: any bus standard's word format, bit layout, transmission rates, receiver limits, or network topology. *ARINC 429/629, MIL-STD-1553, ARINC 664/AFDX* as taught systems appear in **neither** workbook (F-2). The AC itself treats the ARINC specification — not the handbook — as the document of record for the standard. Per the fidelity law, this sheet teaches the three statements above and flags the rest as a gap for the source-enrichment phase; the draft programme that tests the standards in depth is registered in the confrontation.

</details>

<details>
<summary><strong>2.20 Digital data displays — the glass of the glass flight deck</strong></summary>

"Modern digital data displays are the most visible features of digital aircraft systems… They are **the glass of the glass flight deck**. They expand the amount, clarity, and proximity of the information presented to the pilot," and the result is "an increase in situational awareness and overall safety of flight."

The chapter's display history in one line: early digital displays presented scale indication in **digital or integer format readouts**; today's displays "are analogous to **computer screen presentations**." Numerous aircraft and flight instrument readouts and symbolic presentations are **combined with communication and navigational information on multifunctional displays (MFD)**. Displays come as original equipment in new aircraft, or as **retrofit** components or complete systems for older aircraft — approval for retrofit displays is usually accomplished through a **supplementary type certificate (STC)** awarded to the equipment manufacturer. And the maintenance boundary of unit 2.3 applies with full force: internal repair of displays is reserved for licensed repair stations.

</details>

<details>
<summary><strong>2.21 The PFD — an EFIS representation, the basic T and more</strong></summary>

"The basis of the information displayed on what is known as a **PFD** [primary flight display], is usually an **electronic flight instrument system (EFIS)** like representation of the aircraft **attitude indicator in the upper half** of the display, and an **electronic horizontal situation indicator** display on the **lower half**. Numerous ancillary readouts are integrated or surround the electronic attitude indicator and the HSI."

"On full glass flight deck PFDs, **all of the basic T instrument indications are presented and much more**, such as communication and navigation information, weather data, terrain features, and approach information." Engine and systems data take the other screen: "**Data displays for engine parameters, hydraulics, fuel, and other airframe systems are often displayed on the secondary flight display or on an independent display made for this purpose**" — the workbook's engine-display passage, taught as written (the name EICAS is not in this workbook; see F-3).

</details>

<details>
<summary><strong>2.22 Display names, backup and selection</strong></summary>

Displays are **named by their primary use** — primary flight display (PFD), secondary flight display, navigational display (ND), "etc." — but the naming hides a sameness the technician must know: "**The hardware composition of the displays is essentially the same.**"

Two operational consequences follow. First, **backup**: "Often a display has a main function with **potential to back-up another display should it fail**." Second, **selection**: "Controls on the instrument panel or on the display unit itself are used for selection." The chapter's honesty note closes the unit: "Some screens have limited display capability because they are not part of a totally integrated system; however, they are extremely powerful electronic units with wide capability."

</details>

<details>
<summary><strong>2.23 Digital tuners and audio panels — integration at the panel</strong></summary>

The displays span closes with the panel-level face of integration. Many communication and navigation devices use radio waves and "must be tuned to a desired frequency for operation. As a flight progresses, retuning and changing from one piece of equipment to another can occur frequently. An **audio panel or digital tuner consolidates** various communication and navigation radio selection controls **into a single unit**," from which the pilot can select and use the radios. (The radios themselves are V02's sheet; this unit records only the consolidation — the same integration idea as unit 2.18, at panel scale.)

</details>

---

## 3. Formulas, values and relations

| Relation / value | Statement | Trap |
|---|---|---|
| The two logic states | Binary **1 / 0** = **voltage / no voltage** = Logic 1 / Logic 0 | There is no third state; a signal near the set value **is** that value (noise immunity) |
| Binary place values | Each position doubles: **…8-4-2-1**; 1010 = **10**, 1111 = **15** | Hexadecimal shorthand (15 = F) is **not in either workbook** — flagged, D-V04-01 |
| Positive polarity | 1/True is the **more positive** level — workbook example: True = **+5 VDC**, False = **−5 VDC** | Polarity is a **convention stated in the OEM logic diagram**, not a property of the gate |
| Negative polarity | 1/True is the **more negative** level — workbook example: True = **0 VDC**, False = **+5 VDC** | Negative **logic gates** (inputs inverted) are a different thing from negative **polarity** — and negative AND ≠ NAND (unit 2.15) |
| Pulse timing | Rise/fall time measured between **10% and 90%** amplitude; pulse width between the **50%** points | Ideal pulses (instantaneous edges) exist only in Figure 12-251's idealisation |
| NOT / inverter | Output is the **opposite** state: high in → low out | The inverter is also "a NOT gate"; its symbol carries the small circle on the output |
| AND | Output 1 **only when all inputs are 1** | One input low → output low, however many inputs the gate has |
| OR | Output 1 when **any** input is 1 — **including both** | "Both inputs 1" is where OR and XOR part company |
| NAND | Output 0 **only when both inputs are 1** (= AND + NOT) | Its truth table is the **exact opposite** of AND's |
| NOR | Output 1 **only when neither input is 1** (= OR + NOT) | NAND and NOR are each **universal** — either alone can build any other gate |
| XOR / XNOR | XOR: 1 when the inputs **differ**. XNOR: 1 when **all inputs are 1 or all are 0** | XOR output with both inputs 1 is **0** — the excluded case is the name |
| Integration levels | **SSI** basic gates · **MSI** 12–100 components (encoders, decoders, registers, counters, multiplexers, memories, arithmetic) · **LSI** more gates, larger memories, microprocessors | "Monolithic" = the **whole circuit on one chip**, not a small circuit board |
| Half-wave vs full-wave | Half-wave uses **half** the AC cycle; full-wave uses the **full** cycle → pulses at **twice** the frequency, higher average | A rectifier's output is **pulsating DC**, never pure DC |
| Zener operation | Reverse breakdown at the **zener voltage**, voltage held nearly constant → **voltage regulation** | An ordinary diode's avalanche breakdown **burns it out**; the zener is built to handle its breakdown |
| LED operation | Light when **forward biased**; **no light** when reverse biased | The colour is a property of the **semiconductor material**, not of the current |
| Data bus (AC ¶12-27) | Partitioning that lets **different companies' boxes communicate**; framework for **system integration**; analyzer must match the **bus language** | The bus **standards** live in the ARINC specifications — the handbook and the AC both stop at pointing to them (F-2) |

---

## 4. Summary — one fact per line

- Analog representation is continuous and proportional; digital representation is a series of discrete voltage/no-voltage samples.
- Digital processing ignores small unwanted variations: a signal close to the set value is read as that value — that is the noise advantage.
- In-depth internal maintenance of avionics and of digital displays belongs to certified repair stations; the airframe technician installs, maintains, inspects and verifies proper performance.
- A diode allows current to flow in one direction only — the check-valve property behind every rectifier.
- A zener diode is built to survive its reverse breakdown and hold its voltage nearly constant: it is used for voltage regulation.
- An LED emits light when forward biased and no light when reverse biased; LEDs backlight LCD screens.
- A half-wave rectifier wastes half of the AC cycle; a full-wave rectifier uses the full cycle — double the pulse frequency, higher average, easier filtering.
- A bipolar transistor's terminals are emitter, base and collector; in logic circuits transistors run OFF or fully ON (saturated), never in between.
- Digital logic is based on the binary system: two conditions, 1 and 0, voltage and no voltage — Logic 1 and Logic 0.
- Binary place values double per position (8-4-2-1): 1010 = 10 and 1111 = 15, by adding the positions holding a 1.
- Logic is the science of reasoning: propositions (true or false) combine into logical functions — the master-warning annunciator is the workbook's example.
- Logic polarity states which voltage is the 1: positive (1 = more positive; +5/−5 VDC example) or negative (1 = more negative; 0/+5 VDC example), as specified in the OEM logic diagram.
- A real pulse has a leading and a trailing edge; rise and fall times are measured between the 10% and 90% points, pulse width between the 50% points.
- The NOT gate (inverter) outputs the opposite state; the buffer outputs the same state and exists to stabilise or isolate a signal.
- AND: output 1 only when all inputs are 1 — the autopilot engage logic is the workbook's AND example. OR: output 1 when any input is 1 — the DOOR UNSAFE annunciator is the workbook's OR example.
- NAND is AND + NOT (output 0 only when both inputs are 1); NOR is OR + NOT (output 1 only when neither input is 1); each is universal.
- XOR excludes the both-1 case; XNOR answers 1 when all inputs agree; negative gates invert the inputs and are not the same as NAND/NOR.
- An integrated circuit puts the whole circuit on a single chip — smaller, lower power, very reliable, inexpensive; SSI holds the basic gates, MSI holds 12–100 components, LSI holds larger memories and microprocessors.
- A digital IC works with two discrete logic states, HIGH and LOW — the opposite of an analogue circuit's continuously variable voltages.
- The microprocessor is a programmable device that performs arithmetic and logical operations in a preordered sequence; connected to memory and input/output circuits it is the CPU; its circuit arrangement is its architecture.
- Digital aircraft systems give the aircraft one common language: integration is simplified, BITE and air-to-ground data links increase maintenance efficiency, and bus networking lets system computers interact.
- A data bus provides the partitioning that lets different manufacturers' boxes communicate — the framework for system integration (AC ¶12-27); a bus analyzer must match the bus language.
- No bus standard (ARINC 429/629, MIL-STD-1553, AFDX) is taught in either workbook — the standards live in the ARINC specifications, and this sheet flags the gap rather than filling it.
- Digital data displays are the glass of the glass flight deck: computer-screen presentations combining instrument, communication and navigation information on multifunctional displays; retrofits are approved by STC.
- The PFD is an EFIS-like representation: attitude indicator above, HSI below, ancillary readouts around them, and all the basic T indications plus weather, terrain and approach information on full glass decks.
- Engine and systems data go to the secondary flight display or a dedicated display — the workbook's words; the name EICAS does not appear in it.
- Displays are named by primary use but are essentially the same hardware; a display can back up another that fails, and selection is by panel or display-unit controls.
- A digital tuner or audio panel consolidates radio selection controls into a single unit.

---

## 5. Application & exam traps

1. **The gate questions are truth-table questions.** Every confronted gate item (AND, NAND, NOR) is answered by the table, not by intuition about the gate's name: NAND is LOW **only** with both inputs HIGH (AV-266-002); NOR with one input HIGH is **LOW**, because the OR half is already satisfied (AV-SP-07-009); AND is HIGH **only** at 1-1 (AV-SP-07-004). Read the name as its construction: NAND = AND + NOT, NOR = OR + NOT.
2. **OR includes both; XOR excludes it.** The single differing row of the two tables is the classic discriminator. If an item's key has an OR gate outputting 0 with both inputs 1, it is describing XOR — or it is wrong.
3. **Negative gates ≠ NAND/NOR, and negative polarity ≠ negative gates.** Three different "negatives" live in this sheet: negative **polarity** (which voltage means 1), negative **logic gates** (inputs inverted — output equal to the opposite-named gate), and the NOT **inversion** inside NAND/NOR (output inverted). Items swap them deliberately; the chapter names the confusion itself.
4. **Binary arithmetic is grounded; hexadecimal is not.** Converting 1010 → 10 or 1111 → 15 is arithmetic on the binary system both workbooks define. The further step — writing 15 as the hexadecimal digit **F** — uses a number system that appears in **neither** workbook (verified: 0 occurrences). Know the key for the exam; know also that this sheet cannot ground it (D-V04-01).
5. **Mode C, synchros and scopes are neighbours, not residents.** The synchro (analog position transmission), the oscilloscope (a measuring instrument — C08) and the fault-isolation method (V06) all sit next to this sheet's territory in the bank files. Content decides the sheet: none of them is digital electronics or a display.
6. **"The bus" in the workbooks is an idea, not a standard.** An item claiming handbook authority for ARINC 429 word bits, 1553 bus controllers or AFDX virtual links has left both workbooks — the AC itself sends the reader to the ARINC specifications. The draft programme that tests those standards is registered in the confrontation for the source-enrichment phase; do not let any summary — including this one — pretend the handbooks teach them.
7. **EICAS is a name from another workbook.** The engine-display passage of 31B Ch. 11 never uses the word; the name and its BITE/maintenance-page depth live in the powerplant workbook (P07's ground, where PP-400-012/013 were confronted). An item that attributes EICAS doctrine to the airframe handbook has mixed its sources.
8. **The PFD's two halves.** Attitude above, HSI below — and the "much more" (weather, terrain, approach, comm/nav) is what separates a full glass PFD from a basic electronic attitude indicator. Items that put the HSI on top have inverted the chapter's one display picture.
9. **Displays are interchangeable hardware with different primary uses.** "Each display unit is unique hardware for its function" is the trap form; the chapter says the hardware composition is essentially the same, which is exactly why backup reversion is possible.
10. **Forward bias is the LED's working direction — and the zener's is reverse.** The two diode items test opposite biases: LED lights **forward** (AV-SP-07-008), zener regulates in **reverse** breakdown (AV-SP-07-002). Swapping the two biases is the designed error.

---

## 6. Complements by agency

**TC (Transport Canada).** The listing anchors V04 to **TC Avionics E** (TP 14038E). The confronted TC-anchor sets are AV-266 (TP topic 26.6, digital) and the AV-SP-07 family (TP SPE topics 23.9/23.10/23.11/23.16/23.17/23.18 — the Standard Practices electronics list), plus AF-300-015 (Airframe 30.0) and the PP-400 pair — all draft (F-1). Their references point to the TP topics and to the FAA sources verified here. The one TC topic whose key the workbooks cannot fully carry is **SPE 23.16** (number systems — the hexadecimal step of AV-SP-07-005): see D-V04-01. The deeper TC Licence-E electronics treatment beyond this sheet's scope is **D-TC02** (Layer 2), which extends C10 and V07; this sheet does not claim it.

**FAA.** The workbook layer is the agency's own: 31B Ch. 11 (the avionics chapter of the Airframe handbook — AMA territory, which is why the listing's FAA anchor for the avionics family is AMA) and 30B Ch. 12's digital tail. The acceptable-methods layer the bank itself cites — verified verbatim for this sheet (AC 43.13-1B Ch. 12): **¶12-27** data bus — partitioning between manufacturers' boxes, the framework for system integration, bus analyzers and bus-language compatibility, and the pointer to the ARINC 429 specification for the standard itself. The FAA bank's own digital/databus items belong to the FAA confrontation phase (§9 order) and receive no verdict in this wave.

**ANAC.** The listing anchors this sheet to **ANAC AVI.03/04** (aviônicos — eletrônica digital e instrumentos/sistemas). The confronted AME bank carries no ANAC-anchor items for V04, and no RBAC/IS text was imported; the anchor is recorded as the listing states it, at awareness of scope only. ANAC-bank items in V04 territory exist (AVI.03/04 sets) and are registered for the ANAC confrontation phase — they receive no verdict in this wave. PT-BR terminology twins for the concepts of this sheet belong to **D-ANAC02** (Layer 2).

**EASA.** No badge: Part-66 Appendix I was not imported, so neither scope nor depth is demonstrated for EASA (Module 5 territory — digital techniques/electronic instrument systems — by analogy only; analogy is not a badge).

---

## 7. References & traceability

- **Fonte workbook (1):** FAA-H-8083-31B *AMT Airframe* (2023), Chapter 11 — "Aircraft Communication and Navigation Systems": Introduction and "Avionics in Aviation Maintenance" (glass flight decks; the technician's installation/inspection role; internal repair reserved to repair stations); "Fundamentals of Electronics" — Analog Versus Digital Electronics (continuous vs discrete representation); Noise (digital immunity: near-value read as the value); the semiconductor-device blocks (Diodes — check valve, one direction; Zener Diodes — controlled breakdown, "dropping voltage or voltage regulation"; Light Emitting Diodes — forward bias gives visible light, reverse gives none; LCD backlighting; rectifier blocks — half-wave discards half the cycle, full-wave uses the full cycle, centre-tap and bridge; Transistors — emitter/base/collector, amplification and switching); "Digital Electronics" (transistors construct logic gates; millions of transistors on a chip); "Digital Building Blocks" (binary system, Logic 1/Logic 0, voltage/no voltage; transistors OFF or saturated; NOT, buffer, AND, OR, NAND, NOR, EXCLUSIVE OR and negative gates with truth tables; NAND/NOR universality); "Digital Aircraft Systems" (common language; integration simplified; BITE and air-to-ground data links; digital buss networking); "Digital Data Displays" (glass of the glass flight deck; MFD; STC retrofits; PFD as EFIS representation — attitude above, HSI below; basic T and more; engine/systems data on the secondary or a dedicated display; displays named by primary use, hardware essentially the same, backup potential, selection controls; internal repair reserved to repair stations); "Digital Tuners & Audio Panels" (consolidated radio selection). Local copy: `~/workspace/hangar101/editorial-content/references/FAA-H-8083-31B_AMT-Airframe_2023.pdf` (full-chapter extraction read for this production and for waves 36–37).
- **Fonte workbook (2):** FAA-H-8083-30B *AMT General* (2023), Chapter 12 — "Fundamentals of Electricity & Electronics", digital tail (printed pp. 12-119–12-123): "Logic Circuits" (logic as the science of reasoning; propositions; the LOW HYDRAULIC PRESS annunciator function; scope note — reading block diagrams with logic symbols); "Logic Polarity" (positive: True = +5 VDC, False = −5 VDC; negative: True = 0 VDC, False = +5 VDC; polarity specified in OEM logic diagrams); "Pulse Structure" (leading/trailing edges; rise and fall times between the 10% and 90% points; pulse width between the 50% points; Figure 12-252 "Pulse characteristic from a databus"); "Basic Logic Circuits" (Boolean operators and/or/not; the inverter; the AND gate with the autopilot engage example; the OR gate with the DOOR UNSAFE example; NAND; NOR; Exclusive OR; Exclusive NOR); "The Integrated Circuit" (monolithic single chip; smaller, less power, reliable, inexpensive; SSI basic gates; MSI 12–100 components — encoders, decoders, registers, counters, multiplexers, smaller memories, arithmetic circuits; LSI larger memories and microprocessors); "Microprocessors" (programmable; arithmetic and logical operations in a preordered sequence; CPU with memory and input/output circuits; architecture); "Zener Diodes" (functions as a voltage regulator in its normal operating range). Local copy: `~/workspace/hangar101/editorial-content/references/FAA-H-8083-30B_AMT-General_2023.pdf`.
- **Co-source (verified verbatim where the bank cites it):** AC 43.13-1B Ch. 12, ¶12-27 (data bus: partitioning between different companies' avionics boxes; framework for system integration; data bus analyzers; bus-language compatibility; reference to ARINC 429 Digital Information Transfer System, Mark 33). Local copy: `~/workspace/hangar101/fontes/AC-43.13-1B.pdf`.
- **Citation standard (owner, Dec 1, 2026):** document + chapter + section + paragraph — **no page numbers** anywhere in this sheet or in the bank references it supports.
- **Three-review gate:**
  - *Fidelity review* — **PASS WITH FLAGS.** Every taught fact traced to the chapter sections above (31B Ch. 11 electronics/digital/displays span read in full; 30B Ch. 12 digital tail read in full at printed pp. 12-119–12-123) or to the AC paragraph the bank cites. F-2 (bus standards absent — verified by full-text search of both chapters: *ARINC, MIL-STD, 1553, 429* = 0; the three source statements taught, the rest flagged, never filled). F-3 (*EICAS* = 0 in both workbooks; the engine-display passage taught as written). F-4 (*symbol generator* = 0 in both workbooks). Absences verified by full-text search before the SEM LASTRO call in the confrontation: *hexadecimal* = 0 in both chapters.
  - *Curricular review* — **PASS WITH FLAGS.** Scope = listing §4.1/§6.2 V04 exactly (displays/EFIS, digital electronics, data buses, integration — 30B Ch. 12 digital part + 31B Ch. 11); depth A/A/A · L3 as listed; class C honoured by carrying both workbooks' registers explicitly; F-1 (TC anchor sets all draft); F-2 (the listing's "Data Buses" title word exceeds the workbooks' bus content — the badge is carried on the demonstrated scope: digital electronics, logic, displays and the integration idea; bus standards are taught at the sources' own depth and flagged, exactly as the listing's seal rule requires honesty about demonstrated depth). EASA withheld; ANAC anchors as listed, no imported text.
  - *Examiner review* — **PASS.** Unicity spot-checks against the confronted bank: each keyed fact in §2/§4 is the only reading the chapters support (AND only at 1-1; NAND LOW only at both-HIGH; NOR LOW with any input HIGH; zener regulation in reverse breakdown; LED light on forward bias; full-wave using the full cycle; digital IC = two discrete states). The one SEM LASTRO item is named in §5 trap 4 so no student mistakes hexadecimal for workbook doctrine.
- **Bank traceability:** `producao/confronto-displays-digital-electronics-data-buses.md` — 12 items confronted with verdicts (11 CONFERE · 0 DIVERGE · 1 SEM LASTRO), 12 proposed [V04] sheetIds + 1 proposed [V04] append leg on a P07-carrying item (PP-400-012); routine candidate D-V04-01 (SEM LASTRO pattern ×1); **no CONTENT dossier in this wave**. Items assessed without a V04 verdict: AV-SP-07-007 (synchro → V01/D-TC02), AV-267-001/002 (fault isolation → V06), AV-SP-04-006 (oscilloscope → C08), PP-400-013 (assessed — no leg; CMC correlation beyond the workbooks' BITE sentence). Draft programmes registered without verdicts: `E4-digital-databus.json` (the V04 draft programme — ARINC 429/629, MIL-STD-1553, AFDX, IMA, EFIS/symbol-generator/EICAS/ISIS items), `E1-fundamentals.json` (digital items), `E2-instruments-airdata.json` (one EFIS item at the V01/V04 border).
