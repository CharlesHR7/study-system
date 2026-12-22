# EASA One · Module 5 — Module 09: 5.7 Microprocessors

*Sub-module 5.7 is the microprocessor: the CPU on a chip, its elements and its system, the cycle at chip level, and the encoders, decoders and multiplexers that stand as its gatekeepers.*

---

## Lesson 9.1 — The Microprocessor: A CPU on a Chip

The **microprocessor** is 5.6's CPU integrated onto one chip — control unit, ALU and registers in a single package, needing only memory, I/O and a clock outside itself to become a computer. Its **elements** are the ones the AMC1 names by their functions: the ALU for operations, the register array for working storage, the control unit for sequencing, and the internal buses tying them together — plus the pins that present the address, data and control buses to the world. Around the chip, the **microprocessor system** assembles: memory (ROM for the program, RAM for the work), input and output devices, and the support chips — clock generator, bus controllers, interrupt controllers — that a particular design requires.

Generations are counted in **word length**: 8-bit machines of the early avionics era, 16 and 32-bit processors since — each step doubling registers and address reach (the powers of two again: 16 address bits reach 64K locations, 20 reach a megabyte, 32 reach four gigabytes). The aircraft's processors are rarely the fastest available — they are the most *knowable*: certified, documented, and frozen for decades, because a processor change is a design change.

**On the ramp:** the processor in a twenty-year-old LRU was chosen for its paperwork as much as its speed. 'Obsolete' in avionics usually means 'completely understood' — a virtue, not an insult.

**Key terms:** *Microprocessor* — A CPU integrated on a single chip: control unit, ALU and registers, requiring external memory and I/O to form a computer. *Microprocessor system* — A working computer built around a microprocessor: memory, input/output devices, clock and support circuits. *Word length* — The number of bits a processor handles as its natural unit — 8, 16, 32 — setting its registers and data paths. *Interrupt* — A signal that suspends a processor's current program to service an urgent event, after which the program resumes.

---

## Lesson 9.2 — How a Microprocessor Works: The Cycle in Detail

The **basic operation** is the fetch–decode–execute cycle of 5.6, now at chip level. The control unit places the program counter's address on the **address bus**; memory responds on the **data bus** with the instruction; the instruction register latches it; the decoder sets up the operation — perhaps fetching an operand from memory or a register, directing the ALU, storing the result — and the counter steps to the next instruction, or is reloaded by a jump. **Control signals** — read, write, and their timing against the clock — choreograph every step, and the data sheets' timing diagrams are this choreography drawn: the maintainer meets them when a memory or interface is 'almost compatible' and the system fails at speed but works on the bench's slower test.

Two refinements earn their names. **Pipelining** overlaps the stages — fetching the next instruction while the current one executes — so the machine completes instructions faster than any single cycle suggests. And **interrupts** (previous lesson) let the outside world break in: a bus interface with a word ready, a timer expiring, a fault demanding attention — each with a **priority**, so that when two knock together, the more urgent is served first and the other waits its turn.

**On the ramp:** timing is a specification, not a suggestion. A substitute memory chip 'of the same capacity' with slower access time is a different part — the timing diagram is where that difference lives.

**Key terms:** *Fetch* — The first step of the instruction cycle: reading the instruction at the program counter's address from memory. *Pipelining* — Overlapping the stages of successive instructions (fetch, decode, execute) to increase the completion rate. *Interrupt priority* — The ranking that decides which of several simultaneous interrupt requests is serviced first. *Timing diagram* — The manufacturer's drawing of signal relationships in time — the specification a replacement device must meet.

---

## Lesson 9.3 — Instructions in Practice: Codes, Operands and Languages

The AMC1 for 5.7 returns to **instructions** — operation codes, operands, programming languages — now at the level of the real chip. A processor's **instruction set** is its vocabulary: data movement (load, store, move), arithmetic and logic, jumps and calls, input/output, and control instructions (halt, interrupt enable). Each instruction is one or more bytes: the opcode byte, followed by operand bytes carrying values or addresses. **Assembly language** gives the opcodes names — mnemonics like LD, ADD, JP — and an **assembler** translates them; high-level languages stand one step further back, compiled. The maintainer's stake in this layer is not writing code but understanding what a **software load** physically is: a long sequence of such bytes, written into the unit's memory, whose every byte must arrive intact — hence checksums (5.13).

One instruction class deserves the spotlight for avionics: the **input/output instructions** and their memory-mapped equivalents, because they are where software touches hardware — the exact point where a software version and a hardware version must agree about which port means what. Mismatched agreement there is the deep cause of the classic defect: 'worked before the box change' — the new box's software maps the aircraft differently.

**On the ramp:** software and hardware versions are a matched pair, like a key and a lock. The effectivity pages exist because an instruction that reads a port means nothing if the port's wiring belongs to another standard.

**Key terms:** *Instruction set* — The complete vocabulary of instructions a processor can execute. *Assembly language* — The low-level programming language using mnemonics for opcodes, translated by an assembler into machine code. *Mnemonic* — A memorable abbreviation for an operation code — LD for load, ADD for add — used in assembly language. *Checksum* — A value computed from a block of data and stored with it, so later computation can verify the block arrived or survived intact.

---

## Lesson 9.4 — Encoders, Decoders and Multiplexers: The Processor's Gatekeepers

The AMC1 closes 5.7 with three supporting functions. An **encoder** converts one of many inputs into a coded output — the priority encoder of an interrupt controller turning eight request lines into a 3-bit number, or a keyboard-style encoder naming which switch closed. A **decoder** does the reverse: a coded input selects one of many outputs — the address decoder of 5.6(b) choosing which memory device responds, or a display decoder driving one segment pattern from a BCD digit. The **multiplexer** — 5.9's whole subject — appears here in its supporting role: selecting one of many data sources onto a single path into the processor, under the control of select lines, so that scarce ports serve many signals in turn.

Notice the family resemblance: all three are **addressing in hardware**. Encoder names the one, decoder chooses the one, multiplexer connects the one. Memory selection, interrupt handling, input gathering — the microprocessor system is surrounded by these gatekeepers, and their faults have a signature: the *wrong one* is selected (a decoder fault), or the *name is wrong* (an encoder fault) — faults of identity, cured by proving which selection the hardware actually made.

**Licence bridge:** this module teaches **sub-module 5.7, Microprocessors**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — not required (—); Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** wrong-data-from-a-good-source is a gatekeeper fault until proven otherwise. When the value belongs to the channel next door, suspect the selector, not the sensors.

**Key terms:** *Encoder* — A circuit that converts an active input line into a coded (binary) representation of which line it is. *Decoder* — A circuit that converts a coded input into the activation of one corresponding output line. *Select lines* — The control inputs of a multiplexer or decoder that determine which channel or output is chosen. *Priority encoder* — An encoder that, given several simultaneous inputs, codes the highest-priority one — used in interrupt handling.

---

## Module 9 Glossary

| Term | Meaning |
|---|---|
| Microprocessor | A CPU integrated on a single chip: control unit, ALU and registers, requiring external memory and I/O to form a computer. |
| Microprocessor system | A working computer built around a microprocessor: memory, input/output devices, clock and support circuits. |
| Word length | The number of bits a processor handles as its natural unit — 8, 16, 32 — setting its registers and data paths. |
| Interrupt | A signal that suspends a processor's current program to service an urgent event, after which the program resumes. |
| Fetch | The first step of the instruction cycle: reading the instruction at the program counter's address from memory. |
| Pipelining | Overlapping the stages of successive instructions (fetch, decode, execute) to increase the completion rate. |
| Interrupt priority | The ranking that decides which of several simultaneous interrupt requests is serviced first. |
| Timing diagram | The manufacturer's drawing of signal relationships in time — the specification a replacement device must meet. |
| Instruction set | The complete vocabulary of instructions a processor can execute. |
| Assembly language | The low-level programming language using mnemonics for opcodes, translated by an assembler into machine code. |
| Mnemonic | A memorable abbreviation for an operation code — LD for load, ADD for add — used in assembly language. |
| Checksum | A value computed from a block of data and stored with it, so later computation can verify the block arrived or survived intact. |
| Encoder | A circuit that converts an active input line into a coded (binary) representation of which line it is. |
| Decoder | A circuit that converts a coded input into the activation of one corresponding output line. |
| Select lines | The control inputs of a multiplexer or decoder that determine which channel or output is chosen. |
| Priority encoder | An encoder that, given several simultaneous inputs, codes the highest-priority one — used in interrupt handling. |
