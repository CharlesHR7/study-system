# EASA One · Module 5 — Module 08: 5.6 Basic Computer Structure (b) — Computer Operation

*Sub-module 5.6(b) opens the CPU: the control unit and its registers at work, instructions as opcodes and operands, memory addressed and read, and the watchdogs and resets that guard a machine executing millions of certain steps.*

---

## Lesson 8.1 — Inside the CPU: Control, Registers and the ALU at Work

Part (b) opens the CPU of part (a). The **control unit** runs the fetch–decode–execute cycle with two registers as its instruments: the **program counter**, holding the address of the next instruction, and the **instruction register**, holding the instruction being executed. Around them, the **general-purpose registers** and the **accumulator** hold the operands and results of the moment; the **status (flag) register** records the character of the last result — zero, negative, carry, overflow — because the next instruction may decide on exactly that. The **ALU** does the work the flags describe: addition, subtraction, the logic operations of 5.5, comparisons (subtraction whose result is discarded but whose flags are kept).

The **clock** paces it all: each tick advances the machine one step of its cycle, and the processor's speed in megahertz is simply the tick rate. Nothing in the CPU is fast in the way a wire is fast — it is fast by repetition, billions of small certain steps, which is why a single corrupted step (a bit flipped by a transient, 5.14) matters: certainty is the whole design.

**On the ramp:** status flags are the CPU's conscience: a comparison is a subtraction remembered only as flags. When software 'decides', it is reading flags the ALU set — decisions are arithmetic, remembered.

**Key terms:** *Program counter* — The CPU register holding the address of the next instruction to be executed. *Instruction register* — The CPU register holding the instruction currently being decoded and executed. *Accumulator* — The principal working register in which ALU results are gathered. *Status (flag) register* — The register whose bits record properties of the last ALU result — zero, carry, negative, overflow — used by conditional instructions.

---

## Lesson 8.2 — Instructions: Operation Codes, Operands and Programs

An **instruction** is a word with two parts: the **operation code (opcode)** — what to do (load, add, store, jump) — and the **operand** — what to do it to (a value, a register, a memory address). A sequence of instructions in memory is the **program**; written by humans in a **programming language** — assembly language close to the machine's own words, or a high-level language (Ada and C are aviation's classics) translated by a **compiler** into the machine code the CPU executes. The syllabus asks for the *principle*, and the principle is the chain: human intent → source code → compiler → machine code → memory → execution — with every link controlled, because an error can enter at any of them (the concern of 5.13).

**Addressing** deserves its line: an instruction may carry the data itself (immediate), the address of the data (direct), or the address of the address (indirect) — the flexibility that lets one program process a whole table of sensor values in a loop. And **jumps** — instructions that reload the program counter — are how programs branch and loop: the ifs and whiles of software are, at machine level, flags tested and counters reloaded.

**On the ramp:** every software behaviour you will ever troubleshoot reduces to opcodes and operands executing in order. You will not read machine code on the ramp — but knowing it is *there*, executing literally, explains why software never 'almost' works.

**Key terms:** *Operation code (opcode)* — The part of an instruction that specifies the operation to be performed. *Operand* — The part of an instruction specifying the data, register or address the operation acts on. *Compiler* — The program that translates high-level source code into the machine code a CPU executes. *Machine code* — Instructions in the binary form the CPU executes directly, held in memory as opcodes and operands.

---

## Lesson 8.3 — Memory at Work: Addresses, Locations and Data Flow

Memory, from the CPU's chair, is a numbered street: each **location** has an **address** — a binary number placed on the address bus — and holds one word or byte. To **read**, the control unit puts the address out, asserts the read control line, and the memory places the location's contents on the data bus. To **write**, the address goes out with the data, and the write line commits it. The same choreography serves the I/O ports of part (a) — memory-mapped I/O — which is why a faulty address decoder can make a healthy memory look sick at exactly one address range, and why memory tests (walking a pattern through every location) are the BITE's standard proof.

Data flow discipline follows: the **data bus** inside the computer is shared and bidirectional, the **address bus** flows one way (CPU outward), and the **control bus** carries the read/write and timing signals that keep the sharing orderly. A **bus conflict** — two devices driving the data bus at once — is the internal version of two talkers on a 429 pair, prevented by the same means: rules, timing, and enables that are never true together in a healthy machine.

**On the ramp:** a memory fault at one address range, with the rest perfect, is an address-decoding fault until proven otherwise. Geography is diagnosis: where it fails is what it is.

**Key terms:** *Address* — The binary number identifying one memory location, placed on the address bus to select it. *Memory location* — One addressable storage cell of memory, holding a byte or word. *Read / write* — The operations of taking data from, or committing data to, a memory location, directed by the control lines. *Address decoder* — The circuit that selects the memory device and location corresponding to the address on the bus.

---

## Lesson 8.4 — When Computers Misbehave: Resets, Watchdogs and Sanity

Part (b) closes with behaviour under adversity. A processor can be knocked out of its program by a transient — a voltage dip, an electromagnetic event (5.14), a corrupted fetch — and wander into executing data as instructions. The defences are architectural: the **watchdog timer**, a counter the software must reset regularly as proof it is alive and sane; if the resets stop, the watchdog forces a **reset** — a return to a known address and a clean start. **Power-up self-tests** prove memory and CPU before the program is trusted; **sanity monitors** cross-check outputs (the comparison philosophy of 5.1, inside one box); and error-detecting codes on memory — parity, and in critical machines **ECC** that corrects single-bit errors — keep stored data honest.

The maintainer reads the symptoms fluently once the architecture is known: a unit that **resets in flight** has met its watchdog or its power has dipped — the BITE's reset counters and the power history decide which; a unit that runs but computes wrongly with all tests passed is the rarest and worst case, and the reason cross-channel comparison exists. Record reset counts before power-cycling: a counter that climbs is a story, and power-cycling erases the page it was written on.

**Licence bridge:** this module teaches **sub-module 5.6(b), Basic Computer Structure (b)**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — not required (—); Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** never power-cycle a resetting unit before reading its counters. The reset count and the stored reason are the difference between a diagnosis and a repeat visit.

**Key terms:** *Watchdog timer* — A timer that software must reset periodically as proof of sane execution; if resets stop, it forces a system reset. *Reset* — The forced return of a processor to a known starting address and clean state. *ECC (error-correcting code)* — Memory coding that detects and corrects single-bit errors (and detects larger ones) in stored data. *Power-up self-test (POST)* — The tests a unit runs on its own CPU, memory and interfaces when power is applied, before its program is trusted.

---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Program counter | The CPU register holding the address of the next instruction to be executed. |
| Instruction register | The CPU register holding the instruction currently being decoded and executed. |
| Accumulator | The principal working register in which ALU results are gathered. |
| Status (flag) register | The register whose bits record properties of the last ALU result — zero, carry, negative, overflow — used by conditional instructions. |
| Operation code (opcode) | The part of an instruction that specifies the operation to be performed. |
| Operand | The part of an instruction specifying the data, register or address the operation acts on. |
| Compiler | The program that translates high-level source code into the machine code a CPU executes. |
| Machine code | Instructions in the binary form the CPU executes directly, held in memory as opcodes and operands. |
| Address | The binary number identifying one memory location, placed on the address bus to select it. |
| Memory location | One addressable storage cell of memory, holding a byte or word. |
| Read / write | The operations of taking data from, or committing data to, a memory location, directed by the control lines. |
| Address decoder | The circuit that selects the memory device and location corresponding to the address on the bus. |
| Watchdog timer | A timer that software must reset periodically as proof of sane execution; if resets stop, it forces a system reset. |
| Reset | The forced return of a processor to a known starting address and clean state. |
| ECC (error-correcting code) | Memory coding that detects and corrects single-bit errors (and detects larger ones) in stored data. |
| Power-up self-test (POST) | The tests a unit runs on its own CPU, memory and interfaces when power is applied, before its program is trusted. |
