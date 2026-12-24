# AME One · Licence E — Module 6: Avionics I: Aircraft Electrical Power Systems
*Module 6 of the Licence E course. This module covers its ground in four lessons, in the house pattern: each lesson ends with an On the ramp paragraph and its Key terms, the last lesson carries the Licence bridge, and the module closes with its glossary. The writing is original Hangar 101 teaching, organized on TP 14038 for the AV side of the E examinations; it is not approved training and it never replaces approved data.*

---

## Lesson 6.1 — Generation: DC and AC Power Sources
Transport aircraft generate AC and step it down to DC through transformer-rectifiers; smaller aircraft generate DC and invert it for AC loads. The E technician holds the whole architecture — sources, conversion and buses — as one picture.
The first idea to fix is **Transformer-rectifier unit**: a unit converting AC power to DC power through a transformer and rectifiers, supplying the DC buses. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Inverter**: a unit converting DC power to AC power for AC loads on aircraft whose generation is DC. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.

<img src="/figures/originals/ac-power-fig12-205-tce1-6-1.jpg" alt="A typical aircraft AC power distribution system using main and standby rotary inverters" width="720" loading="lazy" decoding="async">

*Figure — A typical aircraft AC power distribution system using main and standby rotary inverters — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-205 (U.S. Government work, public domain).*

Finally, **Bus**: a distribution point from which circuits are fed and protected — the named junction between sources and loads. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** draw your aircraft's power architecture from memory, then check it against the manual: the gaps in the drawing are the gaps in your troubleshooting.
**Key terms:** *Transformer-rectifier unit* — a unit converting AC power to DC power through a transformer and rectifiers, supplying the DC buses. *Inverter* — a unit converting DC power to AC power for AC loads on aircraft whose generation is DC. *Bus* — a distribution point from which circuits are fed and protected — the named junction between sources and loads. *Avionics I in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.


---

## Lesson 6.2 — Distribution, Switching and Load Control
Power is distributed through contactors, relays and solid-state power controllers, shed in stages when generation is short, and displayed to the crew as a system they can reconfigure. Load analysis proves the system can carry what is connected to it.
The first idea to fix is **Load shedding**: the automatic or manual disconnection of lower-priority loads when generating capacity is insufficient, preserving power for essential services. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Contactor and relay**: electrically operated switches that close and open power circuits — contactors for heavy currents, relays for lighter and control duties. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **Electrical load analysis**: the documented accounting of every load against generating capacity, revised whenever equipment changes. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** a load-shed event is the system keeping its promise, not failing: read which stage shed and you have read how much generation was really left.
**Key terms:** *Load shedding* — the automatic or manual disconnection of lower-priority loads when generating capacity is insufficient, preserving power for essential services. *Contactor and relay* — electrically operated switches that close and open power circuits — contactors for heavy currents, relays for lighter and control duties. *Electrical load analysis* — the documented accounting of every load against generating capacity, revised whenever equipment changes. *Avionics I in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.

---

## Lesson 6.3 — Batteries and Emergency Power
The battery is the last source: it starts engines or APUs, carries essential loads when generation fails, and is sized and tested against that promise. Its chemistry — lead-acid or nickel-cadmium — sets its servicing, its failure modes and its thermal dangers.
The first idea to fix is **Capacity test**: the controlled discharge test that proves a battery delivers its rated capacity — the test that decides airworthiness, not the voltmeter. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Thermal runaway**: the self-accelerating overheating of a nickel-cadmium battery under charge, in which rising temperature lowers resistance and raises current until damage follows. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.

<img src="/figures/originals/thermal-runaway-fig9-35-tce1-6-3.jpg" alt="Thermal runaway damage" width="720" loading="lazy" decoding="async">

*Figure — Thermal runaway damage — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-35 (U.S. Government work, public domain).*

Finally, **Essential bus**: the bus that remains powered from the battery in emergency configuration, feeding only the loads needed for safe flight and landing. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** a battery that passes a voltage check can still fail a capacity test — voltage is a claim, capacity is the evidence.
**Key terms:** *Capacity test* — the controlled discharge test that proves a battery delivers its rated capacity — the test that decides airworthiness, not the voltmeter. *Thermal runaway* — the self-accelerating overheating of a nickel-cadmium battery under charge, in which rising temperature lowers resistance and raises current until damage follows. *Essential bus* — the bus that remains powered from the battery in emergency configuration, feeding only the loads needed for safe flight and landing. *Avionics I in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.


---

## Lesson 6.4 — External Power, APU Generation and Power Quality
Ground power and APU generation feed the same buses through interlocked switching that protects sources from each other. Power quality — voltage, frequency, waveform — is itself a maintenance item: dirty power makes clean boxes misbehave.
The first idea to fix is **External power**: ground-supplied electrical power connected through the external power receptacle, with interlocks that sequence it against aircraft generation. Hold it precisely, because the examination — and the hangar — will use the term in exactly this sense, and loose language about it produces loose work.
Next, **Power quality**: the conformity of supplied power to its specified voltage, frequency and waveform limits, on which electronic equipment depends. The two ideas work together in practice: the technician who understands both can reason about a case the manual pictures only approximately, which is most real cases.
Finally, **APU generation**: electrical generation from the auxiliary power unit, providing autonomous ground and emergency power independent of the engines. A discipline runs through all three: exact, type-specific values — dimensions, limits, tensions, pressures, temperatures — are never printed in this course from memory and never applied from memory on the aircraft. They live in the approved data for the type in front of you, and the professional habit this course is building is to teach the principle here and look the value up there, every time.
**On the ramp:** when several unrelated boxes complain together, suspect the power they share before any of them — common cause beats triple coincidence.
**Key terms:** *External power* — ground-supplied electrical power connected through the external power receptacle, with interlocks that sequence it against aircraft generation. *Power quality* — the conformity of supplied power to its specified voltage, frequency and waveform limits, on which electronic equipment depends. *APU generation* — electrical generation from the auxiliary power unit, providing autonomous ground and emergency power independent of the engines. *Avionics I in practice* — the application of this module's subject on the aircraft, under approved data, by a licensed engineer.
**Licence bridge:** this module belongs to the **Avionics (AV)** examination of the Transport Canada AME **Licence E**, under **TP 14038** and the licensing framework of **Standard 566**, each written examination to a pass mark of **70 percent**. The course covers the subject as an E engineer should know it; the examination tests the syllabus TP 14038 fixes, and nothing in these lessons is the examination or replaces its references. On the hangar floor, neither governs the work: **approved data governs** — the manufacturer's manuals, wiring diagrams and approved engineering data for the aircraft in front of you.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Transformer-rectifier unit | A unit converting AC power to DC power through a transformer and rectifiers, supplying the DC buses |
| Inverter | A unit converting DC power to AC power for AC loads on aircraft whose generation is DC |
| Bus | A distribution point from which circuits are fed and protected — the named junction between sources and loads |
| Load shedding | The automatic or manual disconnection of lower-priority loads when generating capacity is insufficient, preserving power for essential services |
| Contactor and relay | Electrically operated switches that close and open power circuits — contactors for heavy currents, relays for lighter and control duties |
| Electrical load analysis | The documented accounting of every load against generating capacity, revised whenever equipment changes |
| Capacity test | The controlled discharge test that proves a battery delivers its rated capacity — the test that decides airworthiness, not the voltmeter |
| Thermal runaway | The self-accelerating overheating of a nickel-cadmium battery under charge, in which rising temperature lowers resistance and raises current until damage follows |
| Essential bus | The bus that remains powered from the battery in emergency configuration, feeding only the loads needed for safe flight and landing |
| External power | Ground-supplied electrical power connected through the external power receptacle, with interlocks that sequence it against aircraft generation |
| Power quality | The conformity of supplied power to its specified voltage, frequency and waveform limits, on which electronic equipment depends |
| APU generation | Electrical generation from the auxiliary power unit, providing autonomous ground and emergency power independent of the engines |
