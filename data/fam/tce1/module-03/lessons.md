# AME One · Licence E — Module 3: Standard Practices III: Electronics and Digital Systems
*Module 3 of the Licence E course. This module covers its ground in four lessons, in the house pattern: each lesson ends with an On the ramp paragraph and its Key terms, the last lesson carries the Licence bridge, and the module closes with its glossary. The writing is original Hangar 101 teaching, organized on TP 14038 for the SPE side of the E examinations; it is not approved training and it never replaces approved data.*

---

## Lesson 3.1 — Semiconductors: Diodes, Transistors and What They Do
A semiconductor conducts under conditions its junction sets: the diode passes current one way, the transistor lets a small signal govern a larger one, and from those two behaviours the whole of avionics electronics is built.
The first idea to fix is **Semiconductor**: a material whose conductivity sits between conductor and insulator and can be controlled by doping — the basis of diodes and transistors. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Diode**: a two-terminal semiconductor device that passes current essentially in one direction only, used for rectification and protection. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Transistor**: a three-terminal semiconductor device in which a small control signal governs a larger current — the basis of switching and amplification. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** test a junction with the power off and the meter on diode range — and know what reading a healthy junction of that type should give before you condemn it.
**Key terms:** *Semiconductor* — a material whose conductivity sits between conductor and insulator and can be controlled by doping — the basis of diodes and transistors. *Diode* — a two-terminal semiconductor device that passes current essentially in one direction only, used for rectification and protection. *Transistor* — a three-terminal semiconductor device in which a small control signal governs a larger current — the basis of switching and amplification. *Standard Practices III in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.

---

## Lesson 3.2 — Amplification, Oscillation and the Signals Between
Amplifiers raise signal level, oscillators create the stable frequencies radios and clocks live by, and filters select which frequencies pass. Every avionics box is, at heart, some arrangement of these three acts.
The first idea to fix is **Amplifier**: a circuit that increases the power, voltage or current of a signal using energy from a supply. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Oscillator**: a circuit that generates a periodic signal at a determined frequency without an input signal of that frequency. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Filter**: a circuit that passes some frequencies and attenuates others — low-pass, high-pass and band-pass are its families. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** a distorted output with a clean input is a stage-by-stage question: inject, measure, and let the signal itself show you where it changed.
**Key terms:** *Amplifier* — a circuit that increases the power, voltage or current of a signal using energy from a supply. *Oscillator* — a circuit that generates a periodic signal at a determined frequency without an input signal of that frequency. *Filter* — a circuit that passes some frequencies and attenuates others — low-pass, high-pass and band-pass are its families. *Standard Practices III in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.

---

## Lesson 3.3 — Number Systems and Logic: The Digital Foundation
Digital avionics counts in binary, groups bits into words, and decides with logic gates. Octal and hexadecimal are shorthand for binary — nothing more mystical than that — and the technician who converts fluently reads data buses without fear.
The first idea to fix is **Binary**: the base-2 number system of digital systems, in which each digit (bit) is 0 or 1. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Logic gate**: a circuit that performs a basic logical operation — AND, OR, NOT and their combinations — on one or more binary inputs. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.

<img src="/figures/originals/and-gate-fig12-255-tce1-3-3.jpg" alt="AND gate logic symbol" width="720" loading="lazy" decoding="async">

*Figure — AND gate logic symbol — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-255 (U.S. Government work, public domain).*


<img src="/figures/originals/standard-logic-fig12-253-tce1-3-3.jpg" alt="Standard logic symbol" width="720" loading="lazy" decoding="async">

*Figure — Standard logic symbol — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-253 (U.S. Government work, public domain).*

Finally, **Data word**: a group of bits treated as a unit of information, whose length and format the system's data standard defines. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** write the binary out in full when a conversion looks wrong: nine times in ten the error is a dropped bit, visible the moment the word is whole.
**Key terms:** *Binary* — the base-2 number system of digital systems, in which each digit (bit) is 0 or 1. *Logic gate* — a circuit that performs a basic logical operation — AND, OR, NOT and their combinations — on one or more binary inputs. *Data word* — a group of bits treated as a unit of information, whose length and format the system's data standard defines. *Standard Practices III in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.


---

## Lesson 3.4 — Integrated Circuits, Displays and the Solid-State Cockpit
Integrated circuits pack whole functions onto one device; displays turn data into light the crew can use. The solid-state cockpit fails differently from the analogue one — silently, in software and data as much as in solder.
The first idea to fix is **Integrated circuit**: a complete electronic circuit formed on a single semiconductor device, from simple gates to processors. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Display technology**: the means by which electronic data becomes a visible image — cathode-ray, liquid-crystal and light-emitting technologies across the generations of cockpits. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Built-in test**: test functions designed into electronic equipment that check its own operation and report faults, on demand or continuously. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** when two displays disagree, ask what data each one actually owns: the argument is usually about sources, not screens.
**Key terms:** *Integrated circuit* — a complete electronic circuit formed on a single semiconductor device, from simple gates to processors. *Display technology* — the means by which electronic data becomes a visible image — cathode-ray, liquid-crystal and light-emitting technologies across the generations of cockpits. *Built-in test* — test functions designed into electronic equipment that check its own operation and report faults, on demand or continuously. *Standard Practices III in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.
**Licence bridge:** this module belongs to the **Standard Practices (SPE)** examination of the Transport Canada AME **Licence E**, under **TP 14038** and the licensing framework of **Standard 566**, each written examination to a pass mark of **70 percent**. The course covers the subject as an E engineer should know it; the examination tests the syllabus TP 14038 fixes, and nothing in these lessons is the examination or replaces its references. On the hangar floor, neither governs the work: **approved data governs** — the manufacturer's manuals, wiring diagrams and approved engineering data for the aircraft in front of you.

---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Semiconductor | A material whose conductivity sits between conductor and insulator and can be controlled by doping — the basis of diodes and transistors |
| Diode | A two-terminal semiconductor device that passes current essentially in one direction only, used for rectification and protection |
| Transistor | A three-terminal semiconductor device in which a small control signal governs a larger current — the basis of switching and amplification |
| Amplifier | A circuit that increases the power, voltage or current of a signal using energy from a supply |
| Oscillator | A circuit that generates a periodic signal at a determined frequency without an input signal of that frequency |
| Filter | A circuit that passes some frequencies and attenuates others — low-pass, high-pass and band-pass are its families |
| Binary | The base-2 number system of digital systems, in which each digit (bit) is 0 or 1 |
| Logic gate | A circuit that performs a basic logical operation — AND, OR, NOT and their combinations — on one or more binary inputs |
| Data word | A group of bits treated as a unit of information, whose length and format the system's data standard defines |
| Integrated circuit | A complete electronic circuit formed on a single semiconductor device, from simple gates to processors |
| Display technology | The means by which electronic data becomes a visible image — cathode-ray, liquid-crystal and light-emitting technologies across the generations of cockpits |
| Built-in test | Test functions designed into electronic equipment that check its own operation and report faults, on demand or continuously |
