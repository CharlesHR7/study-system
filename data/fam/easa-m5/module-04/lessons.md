# EASA One · Module 5 — Module 04: 5.4 Data Buses

*Sub-module 5.4 is the aircraft's conversation: data buses. ARINC 429 above all — its self-describing word, its label, its status matrix, its parity — and the other specifications and networks that carry the same conversation faster and with more talkers.*

---

## Lesson 4.1 — Why Buses: One Pair of Wires, a Thousand Conversations

The point-to-point aeroplane wired every signal on its own pair: a synchro needed three wires, a discrete one, a sensor two — and a modern airliner's signals number in the tens of thousands. The **data bus** replaces the loom with a shared highway: one standardised path, many talkers and listeners, each message labelled with what it is. Weight falls, but the deeper gain is architectural: a new user of existing data needs no new wiring — it listens. A recorder, a maintenance computer, a display format not imagined at design can all drink from buses laid down years before.

A bus is a **standard**, not just a cable: it fixes the electrical levels, the word format, the timing, the error checking and the rules of who may speak. The syllabus names the family: **ARINC 429** above all, with the other specifications — 629, 664 (AFDX), MIL-STD-1553 in military and some civil use, and the aircraft's Ethernet networks — as variations on the theme of labelled, checked, scheduled digital conversation.

**On the ramp:** bus faults are loom faults with better manners: a chafed shield, a corroded pin, a terminator gone. The bus analyser is your multimeter here — but the wiring diagram still finds most of the faults.

**Key terms:** *Data bus standard* — The specification fixing a bus's electrical characteristics, word formats, timing and access rules — e.g. ARINC 429. *Broadcast* — A transmission pattern in which one talker sends and all connected listeners may receive — the ARINC 429 pattern. *Terminator* — The impedance fitted at a bus end (or in each receiver, in ARINC 429 practice) that prevents signal reflections corrupting the data. *Protocol* — The set of rules governing the format, timing and exchange of messages on a bus or network.

---

## Lesson 4.2 — ARINC 429: The Word That Labels Itself

**ARINC 429** is the bus the syllabus is built around and the one you will meet most: a unidirectional, broadcast, twisted-pair bus, one transmitter driving up to twenty receivers, at **100 kbit/s (high speed)** or **12.5 kbit/s (low speed)**. Its genius is the **32-bit word** that describes itself. Bits 1–8 carry the **label** (written in octal, from 5.2) saying what the data is — 203 is pressure altitude, 314 is true heading, by the standard's dictionary. Bits 9–10 carry the **SDI** (source/destination identifier). The **data field** (bits 11–29 in the common layout) carries the value in BNR, BCD or discrete format. Bits 30–31 are the **SSM** — sign/status matrix — declaring the data normal, failed, no computed data, or in functional test. Bit 32 is **parity** — odd parity, the word's own error check.

Because the word labels itself, receivers are simple and honest: a unit listens only for the labels it needs, checks parity, reads the SSM before trusting the data, and ignores the rest of the traffic. A bus analyser on a 429 line shows you the whole conversation, label by label — the single most informative view in avionics troubleshooting.

**On the ramp:** an SSM that says 'no computed data' is the transmitter telling the truth about itself. Chase the transmitter's inputs, not the receiver that believed it.

**Key terms:** *ARINC 429 word* — The 32-bit self-describing message of the ARINC 429 bus: label, SDI, data, SSM and parity. *SDI (source/destination identifier)* — Bits 9–10 of the 429 word, identifying which source (e.g. ADC 1 or 2) sent the word, or its intended destination. *SSM (sign/status matrix)* — Bits 30–31 of the 429 word, declaring the data's state: normal operation, failure warning, no computed data, or functional test. *Parity (odd)* — The 429 word's error check: bit 32 is set so the total count of 1 bits in the word is odd; a receiver finding even parity knows the word is corrupt.

---

## Lesson 4.3 — Other Buses and Aircraft Networks

429's limits — one talker, modest speed — bred successors. **ARINC 629** (Boeing 777) made the bus bidirectional and multi-transmitter with a scheduled access protocol. **MIL-STD-1553**, the military standard found in some civil and most military types, runs a command/response pattern under a bus controller at 1 Mbit/s. **ARINC 664 — AFDX**, the switched Ethernet of the A380 generation and beyond, carries megabits over a network of switches with **virtual links** — pre-engineered, bandwidth-guaranteed paths that give Ethernet the determinism aviation demands. Around them live the aircraft's general networks: cabin and information systems on ordinary Ethernet, and wireless links for data loading and electronic flight bags.

The maintainer's constant across all of them: labelled, checked, scheduled data, and a documentation set — the bus/network definition — that says who talks, what the words mean and what a healthy conversation looks like. The analyser changes (429 analyser, 1553 monitor, network capture); the discipline does not: identify the conversation, check its health, then blame a talker.

**On the ramp:** never plug an unknown device into an aircraft network 'to see'. Networks are certified configurations (5.13); the approved analyser, in the approved port, is the only innocent listener.

**Key terms:** *ARINC 629* — A bidirectional, multi-transmitter aircraft data bus standard with scheduled access, used notably on the Boeing 777. *MIL-STD-1553* — A military command/response data bus standard (1 Mbit/s) with a central bus controller, also found in civil applications. *AFDX (ARINC 664)* — Avionics full-duplex switched Ethernet: a deterministic aircraft network using virtual links over standard Ethernet switches. *Virtual link* — A pre-engineered logical path in an AFDX network with guaranteed bandwidth and latency, giving Ethernet deterministic behaviour.

---

## Lesson 4.4 — Bus Faults: Reading the Conversation

Bus troubleshooting has a grammar. **No words at all**: the transmitter is silent — power, its own health, or the pair is open. **Words with parity errors or gaps**: the path is sick — chafing, moisture, a failing transmitter driver, a missing terminator. **Good words, wrong values**: the conversation is healthy and the data is not — go upstream to the sensor or the converter (5.3), or to configuration (5.13). **Right words on the wrong bus**: mis-pinned or cross-connected pairs after maintenance — the reason post-maintenance bus checks exist. Each grammar maps to a different chapter of the manual and a different tool: analyser for the conversation, multimeter and insulation tester for the path, wiring diagram for the pins.

Respect the bus's electrical manners while you work: twisted shielded pairs, shields grounded as the diagram says (usually at one end), terminators present, stub lengths respected, and never a 'temporary' extra receiver beyond the standard's count. A bus is an RF transmission line wearing a data costume; treat it as wiring and it will behave as data.

**Licence bridge:** this module teaches **sub-module 5.4, Data Buses**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** intermittent parity errors that follow vibration are wiring until proven otherwise. Wiggle-test with the analyser watching — the bus will confess under your hands.

**Key terms:** *Bus analyser* — Test equipment that listens to a data bus and displays its words — labels, data, SSM, parity and timing — for troubleshooting. *Stub* — The short branch of bus cable from the main run to one connected unit; its length is limited by the standard to protect signal integrity. *Shield termination* — The designed grounding of a bus cable's shield, per the wiring diagram, controlling noise pickup and reflections. *Cross-connection* — A wiring error in which bus pairs are swapped or mis-pinned, delivering healthy words to the wrong destination.

---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Data bus standard | The specification fixing a bus's electrical characteristics, word formats, timing and access rules — e.g. ARINC 429. |
| Broadcast | A transmission pattern in which one talker sends and all connected listeners may receive — the ARINC 429 pattern. |
| Terminator | The impedance fitted at a bus end (or in each receiver, in ARINC 429 practice) that prevents signal reflections corrupting the data. |
| Protocol | The set of rules governing the format, timing and exchange of messages on a bus or network. |
| ARINC 429 word | The 32-bit self-describing message of the ARINC 429 bus: label, SDI, data, SSM and parity. |
| SDI (source/destination identifier) | Bits 9–10 of the 429 word, identifying which source (e.g. ADC 1 or 2) sent the word, or its intended destination. |
| SSM (sign/status matrix) | Bits 30–31 of the 429 word, declaring the data's state: normal operation, failure warning, no computed data, or functional test. |
| Parity (odd) | The 429 word's error check: bit 32 is set so the total count of 1 bits in the word is odd; a receiver finding even parity knows the word is corrupt. |
| ARINC 629 | A bidirectional, multi-transmitter aircraft data bus standard with scheduled access, used notably on the Boeing 777. |
| MIL-STD-1553 | A military command/response data bus standard (1 Mbit/s) with a central bus controller, also found in civil applications. |
| AFDX (ARINC 664) | Avionics full-duplex switched Ethernet: a deterministic aircraft network using virtual links over standard Ethernet switches. |
| Virtual link | A pre-engineered logical path in an AFDX network with guaranteed bandwidth and latency, giving Ethernet deterministic behaviour. |
| Bus analyser | Test equipment that listens to a data bus and displays its words — labels, data, SSM, parity and timing — for troubleshooting. |
| Stub | The short branch of bus cable from the main run to one connected unit; its length is limited by the standard to protect signal integrity. |
| Shield termination | The designed grounding of a bus cable's shield, per the wiring diagram, controlling noise pickup and reflections. |
| Cross-connection | A wiring error in which bus pairs are swapped or mis-pinned, delivering healthy words to the wrong destination. |
