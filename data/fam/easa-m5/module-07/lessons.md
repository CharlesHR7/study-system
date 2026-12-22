# EASA One · Module 5 — Module 07: 5.6 Basic Computer Structure (a) — Terminology and Technology

*Sub-module 5.6(a) is the computer's vocabulary and city plan: bit, byte, software and hardware; the CPU and its companions; memory that remembers and memory that forgets; and the interfaces through which the machine touches the aircraft.*

---

## Lesson 7.1 — The Vocabulary: Bit, Byte, Hardware, Software

The AMC1 for 5.6(a) begins with **terminology**, and the words are load-bearing. A **bit** is one binary digit; a **byte** is eight of them; a **word** is the parcel the machine handles natively (8, 16, 32 bits by generation). **Hardware** is the physical machine — processors, memory, boards, buses. **Software** is the instructions and data loaded into it — and on an aircraft, software is a **part**: identified by part number, controlled in configuration (5.13), and as much a part of the type design as a pump. Between them sits **firmware** — software held in non-volatile memory inside the hardware, travelling with the box.

The distinction that organises the rest: a computer is a machine that executes **instructions** — a stored program. The same hardware runs a flight management function or a cabin function according to the software it holds, which is why one LRU part number can serve several functions across a fleet, and why loading the wrong software is a maintenance error of the first order. Everything in 5.6 and 5.13 is commentary on that single fact.

**On the ramp:** treat a software part number with the same respect as a hardware part number — because the aircraft does. 'Same box' with different software is a different part, and the logbook should say which flew.

**Key terms:** *Word (computer)* — The natural unit of data a processor handles at once — 8, 16, 32 or 64 bits depending on the machine. *Software* — The instructions and data a computer executes and holds — on an aircraft, a controlled part identified by part number. *Firmware* — Software stored in non-volatile memory within a unit, forming part of that unit's delivered configuration. *Stored program* — The principle that a computer's behaviour is set by instructions held in its memory, changeable without changing the hardware.

---

## Lesson 7.2 — The CPU and Its Companions: Layout of a Computer

Open a computer LRU — on paper — and the layout is a small city with a strict plan. At the centre, the **CPU** (central processing unit): the processor that fetches instructions, decodes them and executes them, containing the **control unit**, the **arithmetic and logic unit (ALU)**, and a small set of very fast **registers**. Around it, connected by the internal **buses** — address, data and control — sit the **memory** (5.6(a) names RAM, ROM and PROM; the next lesson gives them their due), the **clock** that paces everything, and the **input/output interfaces** through which the computer touches the aircraft: ADCs and DACs (5.3), bus interfaces (5.4), discretes (5.5).

The **operation** the AMC1 describes is the fetch–decode–execute cycle, repeated millions of times a second: the control unit reads the instruction at the address in the program counter, decodes what it demands, the ALU or a register does it, results are stored, the counter advances. Part (b) of 5.6 opens this cycle up; part (a) asks that you can draw the city plan and name every district — because a BITE message that says 'CPU', 'RAM' or 'I/O' is giving you an address in that city.

**On the ramp:** draw the block diagram from memory once — CPU, memory, I/O, three buses. Every computer fault message you ever read is a street name on that map.

**Key terms:** *Central processing unit (CPU)* — The processor that fetches, decodes and executes instructions; contains the control unit, the ALU and registers. *Arithmetic and logic unit (ALU)* — The CPU section that performs arithmetic (add, subtract) and logic (AND, OR, compare) operations. *Control unit* — The CPU section that directs operations: fetching instructions, generating control signals, sequencing the machine. *Register* — A small, very fast storage location inside the CPU holding data or addresses currently in use.

---

## Lesson 7.3 — Memory: RAM, ROM, PROM and Their Descendants

Memory is where the city keeps its paper, and the types differ by one question: **what survives power-off, and who may write?** **ROM** (read-only memory) is written at manufacture — permanent, unchangeable, home of the most fundamental code. **PROM** is programmable once by the user (historically by burning fusible links); **EPROM** can be erased with ultraviolet light and reprogrammed; **EEPROM** and **flash** erase and rewrite electrically, in circuit — the technologies that make field-loadable software (5.13) possible. **RAM** (random-access memory) is the working space: fast, read and write — and **volatile**: power off, contents gone. A computer's RAM holds the program's working data; its non-volatile memory holds the program itself and the data that must survive — configuration, fault history, BITE logs.

Practical corollaries fill the hangar: the **battery-backed** memory and the **keep-alive** supplies that protect data through power interruptions; the **memory dump** the BITE offers after a fault; and the rule that a unit 'losing its memory' after power-down has a non-volatile or backup fault, not a software one. Capacity is counted in the units of 5.2 — kilobytes, megabytes — and address space in bits: n address lines reach 2ⁿ locations, the same powers of two as ever.

**On the ramp:** a unit that forgets its configuration at every power cycle is telling you where to look: non-volatile memory or its backup supply — not the software load, which you will waste an hour repeating if you misread the symptom.

**Key terms:** *RAM (random-access memory)* — Fast read/write working memory; volatile — its contents are lost when power is removed. *ROM (read-only memory)* — Memory written at manufacture and only read in service; non-volatile, holding permanent code. *EEPROM / flash memory* — Electrically erasable and rewritable non-volatile memory — the basis of field-loadable software and stored fault history. *Volatile* — A memory property: contents lost when power is removed (RAM); non-volatile memory retains its contents.

---

## Lesson 7.4 — Interfaces: How the Computer Touches the Aircraft

A computer that cannot sense or act is a paperweight, so the last district of the layout is **input/output**. Inputs arrive as: converted analogue values (via the ADCs of 5.3), bus words (via the interfaces of 5.4), and discretes (the grounds and 28 V signals of 5.5). Outputs leave as: DAC-driven analogue commands, bus words published for other units, discretes driving relays, lamps and solenoids — and display data for the symbol generators. Between the CPU and these edges sit the interface circuits: **ports** the software reads and writes as if they were memory locations, buffers that protect the processor's delicate levels from the aircraft's robust ones, and, in larger machines, **DMA** (direct memory access) channels that move data between interface and memory without troubling the CPU with every byte.

For maintenance, the interface is where computer faults meet aircraft faults: a 'computer failure' that is actually a shorted discrete dragging an input port down, a bus interface killed by the wiring fault of 5.4, an output stage sacrificed to a shorted solenoid. The BITE's distinction between internal and interface faults — and the loopback tests that prove the box against itself — exist to draw exactly that line.

**Licence bridge:** this module teaches **sub-module 5.6(a), Basic Computer Structure (a)**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** loopback and BITE first, box swap second. An interface fault condemned as a computer fault will eat the serviceable replacement's interface too, if the short is still out there in the aircraft.

**Key terms:** *Input/output (I/O) interface* — The circuitry through which a computer exchanges data with the aircraft: ports, buffers and bus interfaces. *Port* — An I/O address the software reads or writes to exchange data with an interface — treated like a memory location. *DMA (direct memory access)* — A mechanism letting interfaces transfer data to and from memory without the CPU handling each byte. *Loopback test* — A self-test in which a unit's outputs are fed back to its own inputs to prove its interfaces against itself.

---

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Word (computer) | The natural unit of data a processor handles at once — 8, 16, 32 or 64 bits depending on the machine. |
| Software | The instructions and data a computer executes and holds — on an aircraft, a controlled part identified by part number. |
| Firmware | Software stored in non-volatile memory within a unit, forming part of that unit's delivered configuration. |
| Stored program | The principle that a computer's behaviour is set by instructions held in its memory, changeable without changing the hardware. |
| Central processing unit (CPU) | The processor that fetches, decodes and executes instructions; contains the control unit, the ALU and registers. |
| Arithmetic and logic unit (ALU) | The CPU section that performs arithmetic (add, subtract) and logic (AND, OR, compare) operations. |
| Control unit | The CPU section that directs operations: fetching instructions, generating control signals, sequencing the machine. |
| Register | A small, very fast storage location inside the CPU holding data or addresses currently in use. |
| RAM (random-access memory) | Fast read/write working memory; volatile — its contents are lost when power is removed. |
| ROM (read-only memory) | Memory written at manufacture and only read in service; non-volatile, holding permanent code. |
| EEPROM / flash memory | Electrically erasable and rewritable non-volatile memory — the basis of field-loadable software and stored fault history. |
| Volatile | A memory property: contents lost when power is removed (RAM); non-volatile memory retains its contents. |
| Input/output (I/O) interface | The circuitry through which a computer exchanges data with the aircraft: ports, buffers and bus interfaces. |
| Port | An I/O address the software reads or writes to exchange data with an interface — treated like a memory location. |
| DMA (direct memory access) | A mechanism letting interfaces transfer data to and from memory without the CPU handling each byte. |
| Loopback test | A self-test in which a unit's outputs are fed back to its own inputs to prove its interfaces against itself. |
