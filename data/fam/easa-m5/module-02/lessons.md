# EASA One · Module 5 — Module 02: 5.2 Numbering Systems

*Sub-module 5.2 is the module's arithmetic: the numbering systems in which all digital data is written. Binary underneath, octal and hexadecimal as the technician's shorthand, and conversions demonstrated — because a value you cannot convert is a value you cannot verify.*

---

## Lesson 2.1 — Binary: Counting in Twos

Computers count the way switches behave: on or off, two states, so **base 2 — binary**. Each binary digit is a **bit**, worth a power of two by position: reading right to left, 1, 2, 4, 8, 16, 32, 64, 128. The byte — **8 bits** — is the standard parcel, worth 0 to 255. Binary 1011 is 8+0+2+1 = 11; decimal 25 is 16+8+1 = 11001. The AMC1 asks for **demonstration of conversions**, and this is the whole method: write the powers, subtract the largest that fits, mark 1, continue. No other machinery exists — every conversion in this sub-module is that idea wearing a different base.

Why the aircraft cares: everything digital in the aeroplane — bus words, addresses, fault codes, configuration pins read as binary straps — is binary underneath. The maintainer who can read 10110100 as 180, and who knows that a label or address is 'just a number in base 2', reads fault printouts and wiring diagrams of programmed systems without translation.

**On the ramp:** programmed pin straps and address switches are binary numbers you can touch. Read them right to left with the powers of two, and photograph the setting before you disturb it.

**Key terms:** *Binary* — The base-2 numbering system using only the digits 0 and 1, the native arithmetic of digital systems. *Bit* — A binary digit — a single 0 or 1; the smallest unit of digital information. *Byte* — A group of 8 bits, representing values from 0 to 255. *Least significant bit (LSB)* — The rightmost bit of a binary number, worth 2⁰ = 1; the most significant bit (MSB) is the leftmost, worth the highest power.

---

## Lesson 2.2 — Octal and Hexadecimal: Shorthand for Binary

Binary numbers get long, so technicians compress them. **Octal (base 8)** groups bits in threes: 101 110 = 5, 6 = 56₈. **Hexadecimal (base 16)** groups bits in fours and needs sixteen digits, so it borrows letters: 0–9 then A=10, B=11, C=12, D=13, E=14, F=15. Binary 1011 1110 groups as B, E = BE₁₆ = 190. The groupings are exact because 8 and 16 are powers of two — octal and hex are not new number systems so much as binary with the digits bundled, which is why conversion between them and binary is mechanical, while decimal conversion goes through the powers.

You will meet octal in an honoured place: the **ARINC 429 label** — the address that says what a bus word means — is conventionally written in octal (label 203, 210, 314…). Hexadecimal is the language of memory addresses, fault codes and data loader screens. Both are in the syllabus because both are on the aircraft, printed in manuals you will hold.

**On the ramp:** when a manual prints a label in octal and a fault code in hex, it is not being difficult — each base belongs to its system. Convert by grouping bits, never by guessing at the decimal.

**Key terms:** *Octal* — The base-8 numbering system, digits 0–7; binary shorthand grouping bits in threes. *Hexadecimal* — The base-16 numbering system, digits 0–9 and A–F; binary shorthand grouping bits in fours. *Nibble* — A group of 4 bits — exactly one hexadecimal digit. *ARINC 429 label* — The 8-bit identifier at the start of an ARINC 429 word, conventionally expressed in octal, stating what the word's data means.

---

## Lesson 2.3 — Conversions, Demonstrated

The AMC1 verb is *demonstration*: you must be able to do these, in either direction, without a converter. **Binary → decimal:** add the weights of the 1 bits. **Decimal → binary:** subtract the largest power that fits, mark the bit, repeat (or divide by 2, reading remainders upwards). **Binary ↔ octal:** group in threes from the right. **Binary ↔ hexadecimal:** group in fours. **Octal/hex → decimal:** go through binary, or multiply out by powers of the base — 2A₁₆ = 2×16 + 10 = 42; 57₈ = 5×8 + 7 = 47.

<img src="/figures/originals/conversion-from-fig3-36-easa-m5-2-3.jpg" alt="Conversion from decimal number to binary number" width="720" loading="lazy" decoding="async">

*Figure — Conversion from decimal number to binary number — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 3-36 (U.S. Government work, public domain).*


Worked: decimal 100. Largest power ≤ 100 is 64 (bit 6); remainder 36; 32 fits (bit 5); remainder 4 (bit 2). So 100 = 1100100₂. Grouped in threes: 1 100 100 = 144₈; in fours: 110 0100 = 64₁₆. Check by weights: 64+32+4 = 100. Every conversion in the examination is this size or smaller — the skill is care, not cleverness: group from the **right**, pad with leading zeros, and check by converting back.

**On the ramp:** in the examination, convert back as your check. Ten seconds of reverse conversion has saved more Module 5 marks than any other habit in this sub-module.

**Key terms:** *Conversion* — Re-expressing the same value in a different number base without changing the value. *Weight (positional value)* — The value a digit contributes by its position — powers of the base, increasing to the left. *Two's complement* — The standard binary representation of negative numbers: invert the bits and add 1; used by aircraft computers for signed values. *Binary coded decimal (BCD)* — A representation in which each decimal digit is stored as its own 4-bit binary group — used in some bus word formats.


---

## Lesson 2.4 — Signed Numbers, BCD and Words in the Real Aircraft

Three practical forms close the sub-module. **Two's complement** gives the computer its negatives: in 8 bits, −1 is 11111111, −2 is 11111110, and the MSB doubles as the sign — a fact that matters when a bus word's data field is signed (a deviation, a temperature below zero) and the receiving unit must know. **BCD** stores decimal digits one nibble each — 47 becomes 0100 0111 — wasteful of bits but trivially displayed, which is why it survives in ARINC 429 data fields for values the crew reads as decimal. **BNR (binary)** packs the value as a pure binary number scaled by a resolution — more compact, the normal choice for computed data.

The maintainer's takeaway is diagnostic: the same bit pattern means different things under BNR, BCD and discrete formats, and the **label plus the equipment's data definition** — not the raw bits — decides the meaning. Reading a bus with a analyser shows you patterns; the manual's word definitions turn patterns into values. That is the bridge from numbering systems to data buses, two sub-modules from here.

**Licence bridge:** this module teaches **sub-module 5.2, Numbering Systems**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — level 1; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a bus analyser's raw hex is not a value. Before you condemn a unit for 'sending the wrong number', check the format — BNR, BCD or discrete — in the word definition.

**Key terms:** *BNR (binary) format* — A bus data format in which the value is a pure binary number scaled by a stated resolution. *Sign bit* — In two's complement, the most significant bit, which indicates a negative value when set. *Resolution* — The value of the least significant bit of a data field — the smallest change the word can express. *Data definition* — The published description of a bus word: label, format, range, resolution and sign convention.

---

## Module 2 Glossary

| Term | Meaning |
|---|---|
| Binary | The base-2 numbering system using only the digits 0 and 1, the native arithmetic of digital systems. |
| Bit | A binary digit — a single 0 or 1; the smallest unit of digital information. |
| Byte | A group of 8 bits, representing values from 0 to 255. |
| Least significant bit (LSB) | The rightmost bit of a binary number, worth 2⁰ = 1; the most significant bit (MSB) is the leftmost, worth the highest power. |
| Octal | The base-8 numbering system, digits 0–7; binary shorthand grouping bits in threes. |
| Hexadecimal | The base-16 numbering system, digits 0–9 and A–F; binary shorthand grouping bits in fours. |
| Nibble | A group of 4 bits — exactly one hexadecimal digit. |
| ARINC 429 label | The 8-bit identifier at the start of an ARINC 429 word, conventionally expressed in octal, stating what the word's data means. |
| Conversion | Re-expressing the same value in a different number base without changing the value. |
| Weight (positional value) | The value a digit contributes by its position — powers of the base, increasing to the left. |
| Two's complement | The standard binary representation of negative numbers: invert the bits and add 1; used by aircraft computers for signed values. |
| Binary coded decimal (BCD) | A representation in which each decimal digit is stored as its own 4-bit binary group — used in some bus word formats. |
| BNR (binary) format | A bus data format in which the value is a pure binary number scaled by a stated resolution. |
| Sign bit | In two's complement, the most significant bit, which indicates a negative value when set. |
| Resolution | The value of the least significant bit of a data field — the smallest change the word can express. |
| Data definition | The published description of a bus word: label, format, range, resolution and sign convention. |
