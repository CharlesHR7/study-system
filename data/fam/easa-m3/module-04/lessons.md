# EASA One · Module 3 — Module 04: 3.4 Generation of Electricity

*Sub-module 3.4 surveys the seven ways electricity is produced that the syllabus names: by light, heat, friction, pressure, chemical action, magnetism and motion. Some are curiosities at aircraft scale; two of them — chemical action and magnetism with motion — power the entire aircraft. All seven are examinable, and each maps to a device the technician will meet.*

---

## Lesson 4.1 — Light and Heat: Photocells and Thermocouples

Electricity from **light** is the photovoltaic effect: light falling on certain semiconductor junctions knocks electrons free, and the junction's built-in field sweeps them into a current. The **photo-cell** of the syllabus is this device — a light-driven source with no moving parts, whose output rises and falls with illumination. At aircraft scale its roles are sensing as much as powering: light sensors, and on the ground and in space applications, solar generation. The examination point is the conversion itself: light energy in, electrical energy out, directly.

Electricity from **heat** is the **thermoelectric effect**: join two dissimilar metals at a junction and heat the junction, and a small EMF appears across the pair — the **Seebeck effect**, a few millivolts per hundred degrees depending on the metal pair. Reverse it — drive current through the junction — and it heats or cools (the Peltier effect). The **thermocouple** built on this is the aircraft's high-temperature thermometer: exhaust gas temperature (EGT) probes are thermocouples of chromel and alumel sitting in gas too hot for any ordinary sensor, generating their own signal voltage with no supply at all.

Both methods share a signature the technician should recognise: they are **self-generating, small-output, and honest** — the signal exists only while the light or the heat exists, and its size reports the stimulus directly. A dead EGT indication with a sound gauge points at the probe or its leads, because the probe needs nothing but heat to speak; a photocell sensor blinded by paint or dirt fails silently for the same reason in reverse. 3.5 returns to the thermocouple's construction; this lesson fixes the principle.

**On the ramp:** a thermocouple needs no power supply — if the gauge is dead, suspect the probe, the compensating leads or the connections, in that order. And never extend a thermocouple with ordinary copper wire: you will have built two new junctions and be measuring them instead.

**Key terms:** *Photovoltaic effect* — The production of an EMF when light falls on a suitable semiconductor junction. *Photo-cell* — A device converting light energy directly into electrical energy. *Thermocouple* — A junction of two dissimilar metals that produces an EMF when heated. *Seebeck effect* — The generation of an EMF at the heated junction of two dissimilar metals. *Peltier effect* — The heating or cooling of a junction when current is driven through it — the reverse of the Seebeck effect.

---

## Lesson 4.2 — Friction and Pressure: Static and Piezoelectricity

Electricity from **friction** is 3.2's static charging promoted to a method: rub or separate dissimilar materials and charge appears — the triboelectric effect. As a source it is useless for power (the charges are few, the voltages wild and uncontrolled) and invaluable as a warning: it is how fuel, clothing, and aircraft skins acquire the charges that bonding and ESD discipline exist to manage. The syllabus includes it so the candidate can name the phenomenon wherever it appears, not so anyone will power an aircraft with it.

Electricity from **pressure** is the **piezoelectric effect**: certain crystals — quartz is the classic — develop a charge across their faces when mechanically stressed, and, reversed, change shape when a voltage is applied. The effect is small, fast and precise, which decides its employments: pressure transducers that turn manifold or oil pressure into an electrical signal, accelerometers that sense vibration, the igniter spark in some applications, and the quartz crystal whose vibration, driven electrically, keeps time and sets frequencies in every radio and clock on the aircraft.

Set the two side by side and the pattern of this sub-module appears: **each method is a transducer first and a power source second, if at all**. Friction gives charge without control; pressure gives a signal proportional to force. The examination will ask which method belongs to which device — crystal to pressure, junction to heat, light to photocell — and the technician who has handled the devices will answer from the hand, not from the list.

**On the ramp:** a quartz crystal in a radio and a piezo sensor on an engine are the same physics at two jobs: one is squeezed by voltage to vibrate at an exact frequency, the other is squeezed by the engine to report force. When either fails, think crystal, connections, then circuitry — in that order.

**Key terms:** *Piezoelectric effect* — The production of charge across a crystal's faces when it is mechanically stressed; reversible. *Triboelectric effect* — Charging by friction or separation of dissimilar materials. *Quartz crystal* — A piezoelectric crystal used to stabilise frequencies and timekeeping by its precise mechanical vibration. *Transducer* — A device converting one form of energy into another — here, mechanical into electrical or the reverse.

---

## Lesson 4.3 — Chemical Action: The Voltaic Cell

Electricity from **chemical action** is the battery's principle, and it is the first of the two methods that matter at aircraft scale. Put two different electrodes into an electrolyte and the chemistry does the rest: at one electrode the reactions release electrons, at the other they consume them, and the imbalance is an EMF — about two volts for lead-acid chemistry, about 1.2 volts for nickel-cadmium. The device is the **voltaic (galvanic) cell**, named for Volta, and every battery on the aircraft is cells of this kind packaged and connected.

<img src="/figures/originals/galvanic-corrosion-fig8-18-easa-m3-4-3.jpg" alt="Galvanic corrosion" width="720" loading="lazy" decoding="async">

*Figure — Galvanic corrosion — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 8-18 (U.S. Government work, public domain).*


The chemistry decides everything practical about the source: its voltage per cell (fixed by the electrode pair and electrolyte), its capacity (set by the amount of active material), and its behaviour in service (the electrolyte changes as the cell discharges — in lead-acid, the acid weakens, which is why a hydrometer can read the state of charge). **Primary** cells spend their chemistry once and are discarded; **secondary** cells run the reaction backwards on charge and are used again — the distinction 3.5 builds the whole DC-sources lesson on.

Chemical action also works uninvited. Any two dissimilar metals with an electrolyte between them — a steel fastener in an aluminium skin with rain water in the joint — form a voltaic cell, and the current it generates is **corrosion**: one metal is consumed as the cell's anode. The battery and the corrosion pit are the same device with different intentions, which is why Module 6's corrosion teaching and this lesson are one piece of physics wearing two hats.

<img src="/figures/originals/galvanic-corrosion-fig6-11-easa-m3-4-3.jpg" alt="Galvanic corrosion of magnesium adjacent to steel fastener" width="720" loading="lazy" decoding="async">

*Figure — Galvanic corrosion of magnesium adjacent to steel fastener — the original figure from FAA AC 43.13-1B, Acceptable Methods, Techniques, and Practices, Figure 6-11 (U.S. Government work, public domain).*


**On the ramp:** when you find corrosion between dissimilar metals, you have found a battery that nobody ordered — and it discharges day and night. The cures are all ways of breaking the cell: separate the metals, exclude the electrolyte, or protect the anode deliberately.

**Key terms:** *Voltaic cell* — A device producing EMF by chemical action between two electrodes in an electrolyte. *Electrode* — A conductor by which current enters or leaves an electrolyte or device. *Primary cell* — A cell whose chemical action is not practically reversible; it is used once and discarded. *Secondary cell* — A rechargeable cell whose chemical action is reversed by charging. *Galvanic corrosion* — Corrosion driven by the voltaic cell formed between dissimilar metals in an electrolyte.


---

## Lesson 4.4 — Magnetism and Motion: The Method That Powers the Aircraft

The last pair of methods — **magnetism and motion** — is one method seen from two sides, and it is the aircraft's main source. Move a conductor through a magnetic field (or move the field past the conductor) and an EMF is induced in the conductor: **electromagnetic induction**, Faraday's discovery, quantified in 3.11 and built into machines in 3.12 and 3.17. Every generator, alternator, magneto and transformer on the aircraft lives on this single principle; the engine turns, the flux is cut, and the aircraft has power.

Why does this method win? Because it is **continuous, controllable and scalable**: the output lasts as long as the motion lasts, it is governed by speed and field strength — both adjustable in the machine's design and its regulator — and it converts the engine's abundant mechanical energy at high efficiency. Compare the seven methods honestly: light and pressure give signals, heat gives millivolts, friction gives trouble, chemistry gives stored energy in limited quantity — but magnetism and motion give the kilowatts that run an airliner.

The sub-module's list is now complete, and it deserves a final sorting by role. **Power**: chemical action (batteries — stored, finite) and magnetism with motion (generators — continuous, engine-fed). **Signals**: light (photocells and sensors), heat (thermocouples), pressure (piezoelectric transducers). **Hazards**: friction (static). Seven methods, three roles — and a technician who can sort any device he meets into its method and its role has understood 3.4 as the syllabus intends.

<img src="/figures/originals/glideslope-antenna-fig11-112-easa-m3-4-4.jpg" alt="A glideslope antenna broadcasts radio signals to guide an aircraft vertically to the runway" width="720" loading="lazy" decoding="async">

*Figure — A glideslope antenna broadcasts radio signals to guide an aircraft vertically to the runway — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 11-112 (U.S. Government work, public domain).*


<img src="/figures/originals/standard-taxi-fig1-22-easa-m3-4-4.jpg" alt="Standard taxi light signals" width="720" loading="lazy" decoding="async">

*Figure — Standard taxi light signals — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 1-22 (U.S. Government work, public domain).*


<img src="/figures/originals/standard-faa-fig1-24-easa-m3-4-4.jpg" alt="Standard FAA hand taxi signals" width="720" loading="lazy" decoding="async">

*Figure — Standard FAA hand taxi signals — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 1-24 (U.S. Government work, public domain).*


<img src="/figures/originals/helicopter-operating-fig1-25-easa-m3-4-4.jpg" alt="Helicopter operating signals" width="720" loading="lazy" decoding="async">

*Figure — Helicopter operating signals — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 1-25 (U.S. Government work, public domain).*


**Licence bridge:** this module teaches **sub-module 3.4, Generation of electricity**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B1 — level 1; Category B2 — level 1; Category B3 — level 1** (the B2L column follows the B values). The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** sort every electrical device you meet by its generation method and you will rarely be surprised by its failure modes: chemical sources run down, magnetic machines fail with their drive or their field, signal devices fail with their stimulus. The method predicts the maintenance.

**Key terms:** *Electromagnetic induction* — The production of an EMF in a conductor by a changing magnetic flux linking it — motion between conductor and field. *Faraday's Law* — The law stating that the induced EMF is proportional to the rate of change of flux linkage. *Magneto* — A self-contained generator using a permanent magnet, producing ignition sparks independently of the aircraft's electrical system. *Regulator* — A device controlling a generator's output, typically by governing its field current.


---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Photovoltaic effect | The production of an EMF when light falls on a suitable semiconductor junction. |
| Photo-cell | A device converting light energy directly into electrical energy. |
| Thermocouple | A junction of two dissimilar metals that produces an EMF when heated. |
| Seebeck effect | The generation of an EMF at the heated junction of two dissimilar metals. |
| Peltier effect | The heating or cooling of a junction when current is driven through it — the reverse of the Seebeck effect. |
| Piezoelectric effect | The production of charge across a crystal's faces when it is mechanically stressed; reversible. |
| Triboelectric effect | Charging by friction or separation of dissimilar materials. |
| Quartz crystal | A piezoelectric crystal used to stabilise frequencies and timekeeping by its precise mechanical vibration. |
| Transducer | A device converting one form of energy into another — here, mechanical into electrical or the reverse. |
| Voltaic cell | A device producing EMF by chemical action between two electrodes in an electrolyte. |
| Electrode | A conductor by which current enters or leaves an electrolyte or device. |
| Primary cell | A cell whose chemical action is not practically reversible; it is used once and discarded. |
| Secondary cell | A rechargeable cell whose chemical action is reversed by charging. |
| Galvanic corrosion | Corrosion driven by the voltaic cell formed between dissimilar metals in an electrolyte. |
| Electromagnetic induction | The production of an EMF in a conductor by a changing magnetic flux linking it — motion between conductor and field. |
| Faraday's Law | The law stating that the induced EMF is proportional to the rate of change of flux linkage. |
| Magneto | A self-contained generator using a permanent magnet, producing ignition sparks independently of the aircraft's electrical system. |
| Regulator | A device controlling a generator's output, typically by governing its field current. |
