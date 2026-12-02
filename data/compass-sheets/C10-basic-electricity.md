# C10 — Basic Electricity: Circuits, Magnetism, Batteries & Protection

**Compass sheet · Layer 1 (Universal Technical Core) · Class B**
**Status:** PRODUCTION — Wave 5, 1 Dec 2026.
**Language:** English only (owner's simplification, 1 Dec 2026 — sheet production is EN; existing live trilingual Compass content is untouched).

**Fonte workbook (mandatory field):** FAA-H-8083-30B, *Aviation Maintenance Technician Handbook — General* (2023) — **Chapter 12, "Fundamentals of Electricity and Electronics"** (printed pp. 12-1–12-174), read for this production. **Co-source (adopted, as AC Ch. 6 was for C06):** AC 43.13-1B, **Chapter 11, "Aircraft Electrical Systems"** — used only where marked, for the protection, bonding and battery-service practice blocks (§2 battery servicing, §5 wire rating, §11 circuit protection of the AC), because the AME bank's protection/bonding items cite it and its paragraphs state the practice the workbook summarises.
**Curricular anchors:** TC TP 14038E, Standard Practices (Licence M), Topic 2.0 "Electricity and Electronics" (subtopics 2.1–2.13, per the AME bank's TP topic structure) · FAA AMT-General (ACS FAA-S-ACS-1) · ANAC MMA Básico BAS.10/11. **Boundary (v2 listing):** the deeper TC Licence-E electricity treatment (SP-E) lives in **D-TC02** (Layer 2, later wave) — this sheet is the SP-M 2.0 / general-electricity sheet and does not swallow it; avionics wiring installation practice lives in **V07**; digital/logic depth lives in **V04**.

**Agency badges (badge rule — scope AND depth demonstrated):**
- **TC — BADGE.** TP 14038E SP-M 2.1–2.13 scope maps onto the internal subjects of 30B Ch. 12 (§1 below); depth C (calculation) confirmed against the AME SP 2.0 bank — its items demand Ohm's-law, series/parallel and transformer derivations from stated givens, and so does this sheet. (SP-E depth is **not** claimed here; it is D-TC02's.)
- **FAA — BADGE.** 30B is the FAA's own AMT-General workbook; its Ch. 12 is the reference text behind the General exam's electricity knowledge. Depth C.
- **ANAC — BADGE.** Básico BAS.10/11 electricity subjects are covered by the same internal subjects; PT-BR terminology and metric worked twins are produced in the ANAC delta and are not repeated here. Depth C.
- **EASA — NO BADGE (reference only).** Part-66 Appendix I not yet imported; depth L2–3 provisional **[VERIFY]**. This sheet may be read as reference for EASA study; no EASA exam coverage is claimed.

> **Read the original:** FAA-H-8083-30B, Chapter 12 — available in the Library. This sheet is a study aid and an index into the handbook; it does not replace reading it. (Owner's Law 2 — non-substitution.)

**Presentation contract:** each numbered group in §4 is one click-to-expand unit; this sheet opens as the §1 topic map, never as one long page.

**Owner's pedagogical principle (recorded 1 Dec 2026) — applied in full:** electrical calculation (Ohm's law, series/parallel networks, dividers, transformer ratios) is the candidate's obligation. This sheet *teaches* the method completely, with worked examples that show every step of the derivation (the flashcard/explanation layer). It does not water the calculation down: the same full derivation from stated givens is what the exam items demand, and §4's worked examples are written to that standard.

---

## 1. Topic map

Official scope (TP 14038E SP-M 2.0), observed frequency (Hangar 101 AME bank — SP 2.0 set, 15 questions, and the AF 27.0 electrical-systems set, 15 questions, confronted against 30B Ch. 12 + AC 43.13-1B Ch. 11 in this wave; see `confronto-basic-electricity.md`) and study priority (house editorial judgement) are kept separate, per the terminology discipline. Depth: **C** = calculation dominant (R recognition / A application where noted). EASA depth is provisional **[VERIFY]** throughout.

| Subtopic (workbook subjects grouped under the TC anchor) | Internal subjects (from the workbook) | TC | FAA | ANAC | EASA* | Status | In the AME bank |
|---|---|---|---|---|---|---|---|
| **2.1 Electrical safety & battery servicing** | Static electricity and ESD; battery removal/installation order; battery-type separation (Ch. 12, Static Electricity + Batteries; AC Ch. 11 §2 + battery installation) | A | A | A | L2 | In curriculum · directly assessed | SP-020-001 · AF-270-004 |
| **2.2 Sources of electrical energy** | Pressure (piezoelectric), chemical, thermal (thermocouple/Seebeck), light; the generator/alternator as mechanical→electrical conversion (Ch. 12, Sources of Electricity + Alternators) | R | R | R | L2 | In curriculum · directly assessed | SP-020-002 |
| **2.3 Batteries** | Lead-acid cells and series connection; specific gravity and hydrometer bands; amp-hour rating; charging; NiCd behaviour (Ch. 12, Batteries; AC Ch. 11 §2) | C/A | C/A | C/A | L2–3 | In curriculum · directly assessed | SP-020-003, 004 · AF-270-001, 002, 003 |
| **2.4 Magnetism** | Poles and the repulsion/attraction law; flux; permeability, reluctance, saturation; electromagnetism, left-hand rule, solenoid (Ch. 12, Magnetism) | R | R | R | L2 | In curriculum · directly assessed | SP-020-005 |
| **2.5 DC circuits** | EMF, current, Ohm's law; resistance factors and AWG; power; resistors and the colour code; series circuits and KVL; the voltage divider; parallel circuits and KCL (Ch. 12, DC theory blocks) | C | C | C | L2–3 | In curriculum · directly assessed | SP-020-006, 007, 008 |
| **2.6 AC circuits** | Cycle, frequency, period; effective (RMS) and peak values; phase; capacitance, inductance, reactance, impedance, resonance; transformers (Ch. 12, AC blocks) | C | C | C | L2–3 | In curriculum · directly assessed | SP-020-009, 010 · AF-270-007 |
| **2.7 Power distribution & voltage drop** | Allowable voltage drop by system voltage (AC Ch. 11, Table 11-6); wire sizing factors (AC Ch. 11 §5) | A | A | A | L2 | In curriculum · directly assessed | SP-020-011 · AF-270-009 |
| **2.8 Bonding (awareness)** | Bonding jumper installation: short as practicable, ≤ 0.003 Ω per connection, finish removed (AC Ch. 11 ¶11-189) — installation depth is V07 | A | A | A | L2 | In curriculum · directly assessed | SP-020-012 |
| **2.9 Semiconductors (awareness)** | The diode as a one-way device; the rectifier (Ch. 12, Diodes + Rectifiers) — device depth is V04 | R | R | R | L2 | In curriculum · directly assessed | SP-020-013 · AF-270-005 |
| **2.10 Conversion devices** | The inverter (DC→AC); the voltage regulator's purpose (Ch. 12, Inverters + Voltage Regulation) | R | R | R | L2 | In curriculum · directly assessed | AF-270-006, 008 |
| **2.11 Motors** | Reversing a DC motor: armature current relative to the field (Ch. 12, DC Motors) | A | A | A | L2 | In curriculum · directly assessed | SP-020-014 |
| **2.13 Circuit protection** | What a breaker protects (the wire); rating vs. wire rating; position close to the bus; trip-free devices; the repeated-reset rule (Ch. 12, Circuit Protection; AC Ch. 11 ¶¶11-47–11-51) | A | A | A | L2 | In curriculum · directly assessed | SP-020-015 · AF-270-011, 012, 015 |
| **Measurement & fault-finding (boundary)** | Voltmeter across, ammeter in series, ohmmeter on a disconnected component; tracing opens — full source voltage appears across the open (Ch. 12, Measuring Instruments + Troubleshooting) — meter technique depth is C08 | A | A | A | L2 | In curriculum · directly assessed | AF-270-014 |
| **Digital & logic (boundary)** | Binary idea, the basic gates (AND, OR, NOT, NOR, XOR), the microprocessor as CPU (Ch. 12, closing blocks) — summarised at awareness depth only; the depth belongs to V04 | R | R | R | L2–3 | In curriculum · awareness here | — (depth in V04) |

**Study priority (house judgement, labelled as such):** Ohm's law and the series/parallel rules first — every other calculation in the topic is those ideas repeated; battery numbers (cell voltages, specific-gravity bands) next, because they are pure recall with hard values; protection doctrine after that (it is three sentences, and the bank tests all three); AC values and the transformer ratio last — one formula each, quickly learned once the DC method is automatic.

---

## 2. Key concepts

Concept-library entries. C10 **references** CON-MOMENT and CON-ARM from C01 only in passing (electrical work does not redefine them) and **introduces** the concepts below. Each term is defined where it is introduced, in plain language.

- **CON-EMF — Electromotive force (EMF) and voltage.** The electrical pressure that pushes charge around a circuit, measured in volts (V). A source (battery, generator) provides EMF; a load drops voltage as the charge passes through it.
- **CON-CURRENT — Electric current.** The flow of electric charge, measured in amperes (A). One ampere is one coulomb of charge passing a point per second. The FAA handbook works in **electron flow** — the actual movement of electrons, from negative to positive outside the source (see Note N-1 in §7).
- **CON-RESISTANCE — Resistance.** The opposition a material offers to current flow, measured in ohms (Ω). Every conductor has some; a resistor is a component built to have a precise amount of it.
- **CON-OHM — Ohm's law.** The relation that ties the three DC quantities together: current = voltage ÷ resistance (I = E ÷ R), and its two rearrangements (E = I × R; R = E ÷ I). If you know any two, you can always find the third.
- **CON-EPOWER — Electrical power.** The rate at which electrical energy is converted (to heat, light, motion), measured in watts (W): P = E × I, and, through Ohm's law, P = I² × R and P = E² ÷ R.
- **CON-FLUX — Magnetic flux.** The magnetic field visualised as lines of force leaving the north pole of a magnet and entering the south pole. How easily a material carries flux is its **permeability**; the opposition it offers is its **reluctance**; a material that can carry no more flux is **saturated**.
- **CON-SERIES — Series connection.** Components connected end to end in a single path: the same current flows through all of them, the resistances add, and the voltage drops add up to the source voltage (Kirchhoff's Voltage Law).
- **CON-PARALLEL — Parallel connection.** Components connected across the same two points: each branch sees the full source voltage, the branch currents add up to the total (Kirchhoff's Current Law), and the total resistance is always **less** than the smallest branch resistance.
- **CON-RMS — Effective (RMS) value.** The value of an AC voltage or current that does the same work (heating) as the same value of DC: RMS = 0.707 × peak. The peak is 1.414 × RMS. When an AC voltage is stated without qualification (115 V, 28 V), it is the RMS value.
- **CON-CAPACITANCE — Capacitance.** The ability to store charge in an electric field between two plates separated by an insulator (dielectric), measured in farads (F): C = Q ÷ E. A capacitor blocks steady DC once charged and passes AC; its opposition to AC is **capacitive reactance**, Xc = 1 ÷ (2πfC).
- **CON-INDUCTANCE — Inductance.** The property of a coil that opposes any *change* in the current through it, by inducing a voltage against the change (Faraday's law), measured in henries (H). Its opposition to AC is **inductive reactance**, XL = 2πfL.
- **CON-RESONANCE — Resonance.** The frequency at which a circuit's inductive and capacitive reactances are equal and cancel (Fn = 1 ÷ (2π√(LC))). In a series circuit only the resistance is left to oppose the current, so the current can become very large.
- **CON-CELL — Battery cell and specific gravity.** A cell is one chemical unit of a battery (≈ 2 V lead-acid; ≈ 1.25 V open-circuit typical NiCd — see Note N-2 in §7); cells in series add their voltages. **Specific gravity** is the density of the electrolyte compared with water, read with a hydrometer: it tracks the state of charge of a lead-acid battery, and does **not** change in a NiCd.
- **CON-TRIPFREE — Trip-free protection.** A resettable circuit breaker that opens the circuit on a fault **regardless of the position of its operating control** — it cannot be held closed against an overload (AC 43.13-1B ¶11-50).

---

## 3. Formulas & relations

The full calculation kit of the topic. Every relation below is printed in, or is the printed method of, 30B Ch. 12 (the two AC-sourced rows are marked); the worked derivations are in §4.

| Quantity | Relation | Units | Conditions of application | Aeronautical application | Typical error |
|---|---|---|---|---|---|
| Current (Ohm's law) | I = E ÷ R | A, V, Ω | DC, or AC into a pure resistance | Every circuit calculation | Dividing R by E |
| Voltage (Ohm's law) | E = I × R | V | Same | Voltage-drop checks | Using the source voltage where the drop across one part is asked |
| Resistance (Ohm's law) | R = E ÷ I | Ω | Same | Finding an unknown load | — |
| Electrical power | P = E × I = I² × R = E² ÷ R | W | Any DC circuit | Load and heating calculations | Mixing the three forms' quantities |
| Resistance of a conductor | R = ρ × l ÷ A | Ω | ρ = resistivity of the material, l = length, A = cross-section area | Why long, thin wires drop more voltage | Forgetting that doubling the length doubles R, doubling the area halves it |
| Series total resistance | RT = R1 + R2 + R3 + … | Ω | Single current path | Series loads | Applying the parallel rule |
| Parallel total resistance | 1 ÷ RT = 1 ÷ R1 + 1 ÷ R2 + … | Ω | Branches across the same two points | Parallel loads | Reporting a total larger than the smallest branch — impossible |
| Two equal/unequal resistors in parallel | RT = (R1 × R2) ÷ (R1 + R2) | Ω | Exactly two branches | Quick parallel checks | Using it for three branches |
| Voltage divider | EX = (RX ÷ RT) × ES | V | RX is one resistor of a series chain; ES the source voltage | Taps and sensing circuits | Using RX ÷ (sum of the *others*) instead of ÷ RT |
| Period of an AC wave | T = 1 ÷ f | s, Hz | One complete cycle | 400 Hz aircraft power: T = 0.0025 s | Inverting it (T = f) |
| Effective (RMS) value | RMS = 0.707 × peak · peak = 1.414 × RMS | V or A | Sine wave | Reading AC specifications | Applying the factors to a non-sine wave |
| Transformer ratio | E2 ÷ E1 = N2 ÷ N1 | V, turns | AC only; losses ignored | Stepping voltage up or down | Expecting a transformer to work on DC |
| Capacitance | C = Q ÷ E | F, coulombs, V | Charge stored at a given voltage | Capacitor behaviour | — |
| RC time constant | τ = R × C | s | Time to charge to 63% of the source voltage | Timing and filter behaviour | Expecting instant charge |
| Capacitors in series | 1 ÷ CT = 1 ÷ C1 + 1 ÷ C2 + … | F | Total is less than the smallest | Series capacitors | Adding them (that is the parallel rule) |
| Capacitors in parallel | CT = C1 + C2 + C3 + … | F | Each sees the full voltage | Parallel capacitors | Using the series rule |
| Capacitive reactance | Xc = 1 ÷ (2πfC) | Ω | Sine-wave AC | AC opposition of a capacitor | Forgetting C must be in farads |
| Inductive reactance | XL = 2πfL | Ω | Sine-wave AC | AC opposition of a coil | — |
| Series impedance | Z = √(R² + (XL − Xc)²) | Ω | Series R-L-C circuit | AC circuit totals | Adding R, XL and Xc arithmetically |
| Resonant frequency | Fn = 1 ÷ (2π√(LC)) | Hz, H, F | The frequency where XL = Xc | Tuned circuits | — |
| Alternator frequency | f = (P × N) ÷ 120 | Hz, poles, rpm | P = number of poles, N = rotor speed | Why aircraft alternators give 400 Hz | Dropping the 120 |
| Battery voltage (series cells) | E = cells × volts per cell | V | Cells connected in series | 6 × 2 V = 12 V; 12 × 2 V = 24 V | Adding cells in parallel (voltage stays, capacity adds) |
| Allowable voltage drop *(AC co-source)* | 14 V → 0.5 V · 28 V → 1 V · 115 V → 4 V · 200 V → 7 V (continuous) | V | Between bus and utilisation-equipment ground (AC Table 11-6) | Wire sizing and drop checks | Using the intermittent-operation column for a continuous load |

---

## 4. Summary

*Each numbered group is one collapsible unit in the Compass (§0.5 presentation contract). Statements are written from the internal subjects of 30B Ch. 12 (AC 43.13-1B Ch. 11 blocks are marked "AC co-source"); every worked example reproduces the handbook's own numbers or givens, with the derivation shown in full — that full derivation is the skill being taught (owner's pedagogical principle).*

### Unit 2.5a — Matter, charge, and the three kinds of material

- All matter is made of atoms: a central nucleus (protons, positive; neutrons, neutral) with electrons (negative) orbiting it. Electricity is what happens when electrons move.
- Materials divide by how freely their electrons move: **conductors** (copper, aluminium — electrons move easily), **insulators** (rubber, plastic, glass — electrons barely move), and **semiconductors** (silicon, germanium — in between, and controllable; the basis of diodes and transistors).
- Quantities use metric prefixes: milli- (thousandth), micro- (millionth), kilo- (thousand), mega- (million). A milliampere is 0.001 A; a kilohm is 1,000 Ω.

### Unit 2.1a — Static electricity and ESD

- Rubbing or separating materials can strip electrons from one surface onto another, leaving one positively and the other negatively charged: **static electricity**. The field around a charged body is its electrostatic field.
- A static discharge into electronic equipment (ESD) can destroy semiconductor components without leaving visible damage. Handling electronic units means grounding straps, antistatic packaging, and bonding the aircraft so charges cannot build up — the practical rules are applied in the servicing sheet (C11) and the avionics sheets.

### Unit 2.4 — Magnetism and electromagnetism

- Every magnet has a north and a south pole. The law of poles: **like poles repel, unlike poles attract**. Break a magnet in two and each piece is a complete magnet with both poles.
- Magnetic flux flows from north to south outside the magnet. A material that carries flux easily has high **permeability** (iron); the opposition it offers is **reluctance**; when it can carry no more flux it is **saturated**.
- Current through a wire creates a magnetic field around the wire (electromagnetism). The **left-hand rule** gives the field's direction for electron flow: grasp the wire with the left hand, thumb pointing in the direction of electron flow, and the fingers curl in the direction of the magnetic field.
- Winding the wire into a coil concentrates the field: a **solenoid** is a coil that acts as a magnet while current flows — the working part inside relays and actuators.
- Direction convention: older texts draw current from positive to negative (**conventional flow**); the FAA handbook works in **electron flow**, the actual movement of electrons. The physics is identical; the arrows differ.

### Unit 2.5b — EMF, current, and Ohm's law

- A source provides EMF (volts); current (amperes) flows when a complete circuit exists; resistance (ohms) opposes it.
- **Ohm's law:** I = E ÷ R · E = I × R · R = E ÷ I. The handbook's triangle (E on top, I and R below) recovers any form: cover the quantity you want.
- *Worked example (handbook method):* a 24 V circuit with 6 Ω of resistance — I = E ÷ R = 24 ÷ 6 = **4 A**. (This is exactly the derivation the AME bank's SP-020-006 demands.)

### Unit 2.5c — What resistance depends on, and wire gauge

- The resistance of a conductor is R = ρ × l ÷ A: it grows with the material's resistivity (ρ) and with length (l), and falls as the cross-section area (A) grows. Copper is the usual conductor; aluminium is lighter but more resistive for the same size.
- Wire size is numbered by the **AWG** (American Wire Gauge) system: the **higher** the gauge number, the **smaller** the wire. Size matters twice — a wire must carry its current without overheating, and it must not drop too much voltage along its length (Unit 2.7).

### Unit 2.5d — Electrical power

- Power is the rate of doing electrical work: **P = E × I** (watts = volts × amperes). Through Ohm's law it is also P = I² × R and P = E² ÷ R.
- *Worked examples (handbook's own set, results recomputed):* the chapter works three cases — **48 W**, **400 W** and **28.8 W** — one per formula form. The method is the lesson: pick the form that uses the two quantities you are given; if a needed quantity is missing, derive it from Ohm's law first, then apply the power form.
- Power is what heats wires and what a component's rating limits: exceed a resistor's power rating and it overheats and fails open — the commonest fault the troubleshooting unit (2.12) hunts.

### Unit 2.2 — Where electricity comes from

- The handbook lists four direct production methods: **pressure** (piezoelectric crystals produce voltage when squeezed), **chemical action** (the battery), **heat** (the thermocouple — two dissimilar metals joined; heating the junction produces a small voltage, the Seebeck effect — used to measure exhaust-gas temperature), and **light** (photoelectric cells).
- The aircraft's main source is none of these directly: the **alternator** converts the engine's **mechanical energy** into electrical energy by electromagnetic induction — a conductor cutting magnetic flux has a voltage induced in it (Unit 2.11).

### Unit 2.5e — Resistors and the colour code

- Resistors are made in fixed and variable forms; carbon-composition, wire-wound and film types differ in power handling and precision.
- Most small resistors carry their value as coloured bands: first band = first digit, second band = second digit, third band = multiplier (number of zeros), fourth band = tolerance (gold ±5%, silver ±10%, red ±2%, brown ±1%; no band = ±20%).
- *Worked examples (handbook's own):* bands giving **250 kΩ ±20%** · **86 kΩ ±10%** · **960 Ω ±5%** · **2.5 kΩ ±2%** · **10 Ω ±1%** — read the digits in order, apply the multiplier, then the tolerance band.

### Unit 2.5f — Series DC circuits and the voltage divider

- In series there is one path: the current is the **same everywhere**, the resistances add (RT = R1 + R2 + …), and each drop is E = I × R for that resistor. The drops always add up to the source voltage (**Kirchhoff's Voltage Law**).
- *Worked example (recomputed):* 4 Ω and 8 Ω in series on 24 V — RT = 4 + 8 = 12 Ω; I = 24 ÷ 12 = **2 A**; drop across the 8 Ω resistor = 2 × 8 = **16 V** (and 2 × 4 = 8 V across the 4 Ω; 16 + 8 = 24 V ✓). (The AME bank's SP-020-008 demands exactly this two-step derivation.)
- A series chain is a **voltage divider**: the drop across any one resistor is EX = (RX ÷ RT) × ES — each resistor takes its share of the source in proportion to its resistance.

### Unit 2.5g — Parallel DC circuits

- In parallel each branch connects across the full source voltage: the **voltage is the same** in every branch, each branch current is E ÷ R for that branch, and the branch currents add up to the total (**Kirchhoff's Current Law**).
- Total resistance: 1 ÷ RT = 1 ÷ R1 + 1 ÷ R2 + … — and the result is always **less than the smallest branch**.
- *Worked example (recomputed):* two 12 Ω resistors in parallel — RT = (12 × 12) ÷ (12 + 12) = 144 ÷ 24 = **6 Ω**. (The AME bank's SP-020-007.)
- Series-parallel networks are solved by collapsing parallel groups first, then treating the result as a series chain.

### Unit 2.6a — AC: cycle, frequency, and values

- A generator's rotating loop produces a sine wave: one complete alternation is a **cycle**; cycles per second is the **frequency** (hertz); the time of one cycle is the **period**, T = 1 ÷ f.
- *Worked example (recomputed):* aircraft AC at 400 Hz — T = 1 ÷ 400 = **0.0025 s**. (The AME bank's SP-020-009.)
- AC values: the **peak** is the maximum of the wave; the **effective (RMS)** value — the one that does the same work as DC — is 0.707 × peak; peak = 1.414 × RMS. A stated "115 V AC" is an RMS value.
- Voltage and current that peak together are **in phase**. In a pure capacitance the current **leads** the voltage by 90°; in a pure inductance it **lags** by 90°.

### Unit 2.6b — Capacitance

- A capacitor stores charge between plates separated by a dielectric: C = Q ÷ E, measured in farads (practical units: microfarads, picofarads). Capacitance grows with plate area and with the dielectric, and falls as the plates are spaced further apart.
- Charging takes time: the **RC time constant** τ = R × C is the time to reach 63% of the source voltage. A charged capacitor blocks steady DC; to AC it offers **capacitive reactance** Xc = 1 ÷ (2πfC), which falls as frequency or capacitance rises.
- *Worked example (handbook's own):* 80 µF at 60 Hz — Xc = 1 ÷ (6.28 × 60 × 0.000080) = **33.2 Ω**; on 110 V the current is I = E ÷ Xc = 110 ÷ 33.2 = **3.31 A**.
- Capacitors in **series**: 1 ÷ CT = Σ 1 ÷ C (total less than the smallest — the handbook's 10, 5 and 8 µF give **2.35 µF**). Capacitors in **parallel**: CT = C1 + C2 + … (330 + 220 = **550 µF**).
- Electrolytic capacitors are polarised (+/− marked) and are connected to DC or pulsating DC only, with the correct polarity.

### Unit 2.6c — Inductance, impedance, and resonance

- A changing current in a coil induces a voltage that opposes the change (**Faraday's law**): that property is inductance (henries). Its AC opposition is **inductive reactance** XL = 2πfL, rising with frequency.
- In a series R-L-C circuit the reactances oppose each other; the total opposition is the **impedance** Z = √(R² + (XL − Xc)²).
- *Worked example (handbook's own):* R = 4 Ω, XL = 10 Ω, Xc = 7 Ω — Z = √(16 + 9) = √25 = **5 Ω**.
- At the **resonant frequency** Fn = 1 ÷ (2π√(LC)), XL = Xc and they cancel: a series circuit is left with only its resistance (current can become very high); a parallel (tank) circuit presents a very high impedance instead.

### Unit 2.6d — Transformers

- A transformer works by **mutual induction**: AC in the primary coil creates a changing flux that induces AC in the secondary. It works **only on AC (or a varying current)** — steady DC produces no changing flux and no output.
- The voltage ratio equals the turns ratio: E2 ÷ E1 = N2 ÷ N1. Stepping voltage **up** steps current **down**, and vice versa (power is conserved, losses aside).
- *Worked example (recomputed):* 1,000 primary turns, 100 secondary turns, 115 V applied — E2 = 115 × (100 ÷ 1,000) = **11.5 V**. (The AME bank's SP-020-010.)

### Unit 2.3a — Lead-acid batteries

- A lead-acid cell produces **approximately 2 volts**; cells are connected in **series** (by straps between cells) to build the battery: 6 cells = **12 V**, 12 cells = **24 V**. *(Recomputed: 6 × 2 = 12; 12 × 2 = 24 — the derivations behind SP-020-003 and AF-270-003.)*
- State of charge is read from the electrolyte's **specific gravity** with a hydrometer: ≈ **1.270** (at 60 °F) is fully charged; ≈ **1.150** is discharged. The handbook's bands: **1.300–1.275 high** state of charge · 1.275–1.240 medium · 1.240–1.200 low. *(AC co-source, ¶11-18: U.S.-manufactured lead-acid batteries "are considered fully charged when the specific gravity reading is between 1.275 and 1.300"; about 1.240 ≈ one-third discharged, about 1.200 ≈ two-thirds.)*
- Capacity is rated in **amp-hours**, on a 5-hour discharge basis: the rating states the current the battery can deliver for 5 hours before its voltage falls to the stated limit.
- Charging is by constant-voltage or constant-current methods per the manufacturer; the compartment of a removed battery type is neutralised before the other type is installed (acid and alkali residues attack each other).

### Unit 2.3b — Nickel-cadmium batteries, and battery safety

- A NiCd battery's electrolyte is **potassium hydroxide** (an alkali, not an acid). The typical **open-circuit** voltage of a NiCd cell is about **1.25 V** (its nominal rating is 1.2 V — see Note N-2 in §7).
- NiCd behaviour differs from lead-acid in the ways the exams test: the electrolyte level is **highest at full charge** and is absorbed into the plates on discharge; and the specific gravity of the KOH electrolyte **does not change with the state of charge** *(AC co-source, §2)* — a hydrometer cannot measure a NiCd's charge; only a measured discharge (capacity test) can.
- *(AC co-source, WARNING at ¶11-15:)* it is **extremely dangerous to store or service lead-acid and NiCd batteries in the same area** — acid electrolyte introduced into an alkaline battery destroys it, and vice versa. Tools and areas are kept separate.
- *(AC co-source, battery installation):* **remove the grounding lead first**, then the positive lead; on installation, **connect the grounding lead last** — this minimises the risk of shorting the "hot" terminal with a tool while the airframe path is complete.

### Unit 2.10a — Inverters and rectifiers

- An **inverter** converts **DC into AC** — in the rotary type, a DC motor drives an AC generator — so that AC equipment can run from the battery/DC bus.
- A **rectifier** does the reverse job at device level: it **transforms AC into DC** (Unit 2.9). The pair are mirror images, and the bank tests them as a pair (AF-270-005/006).

### Unit 2.9 — Diodes (awareness; depth in V04)

- A diode is a PN junction — P-type and N-type semiconductor joined. It allows current to flow in **one direction only**: forward-biased it conducts, reverse-biased it blocks. That one-way property is the whole of the C10-level requirement.
- Diodes in a bridge or half-wave arrangement form the **rectifier** that turns AC into (pulsating) DC. Transistors, amplifiers, logic gates and microprocessors all appear in the workbook's closing blocks; they are summarised in Unit 2.14 at awareness depth, and their study depth belongs to V04.

### Unit 2.11 — Generators, motors, alternators, and regulation

- Generation principle: a conductor cutting magnetic flux has a voltage induced in it, proportional to the speed of cutting and the field strength. A DC generator takes its output through a commutator; an **alternator** produces AC directly.
- "An electrical generator is a machine that converts **mechanical energy into electrical energy** by electromagnetic induction" — the workbook's own definition, and the answer behind SP-020-002.
- Aircraft alternators are almost universally the **revolving-field** type (stationary armature/stator, rotating field/rotor), most of them **three-phase**, the three windings spaced so their voltages are 120° apart. Frequency follows the poles and the speed: f = (P × N) ÷ 120 — *worked example (handbook's own):* a 12-pole alternator at 4,000 rpm gives (12 × 4,000) ÷ 120 = **400 Hz**, the standard aircraft frequency. Brushless designs excite through an integral exciter with rotating rectifiers — no brushes to wear or arc at altitude.
- A DC **motor** is the generator run backwards. To **reverse** its rotation, reverse the current through the **armature relative to the field** (reversing both, or neither, changes nothing) — the derivation behind SP-020-014.
- **Voltage regulation:** the regulator (the workbook's vibrating type) controls the generator's **field current**, holding the output voltage at its average value as engine speed and electrical load change — the purpose behind AF-270-008.

### Unit 2.13 — Circuit protection (with AC co-source)

- Circuit protection devices protect **"the units and the wires"** — and the AC states the priority plainly *(¶11-51)*: "Circuit breakers are designed as circuit protection **for the wire**… **not for protection of black boxes or components**."
- The sizing rule *(AC ¶11-48)*: a breaker "must open **before the current rating of the wire** attached to it is exceeded" — a breaker rated above its wire is not protection, whatever the load needs. Protection is placed **as close as possible to the electrical power source bus** *(AC ¶11-47)*.
- Resettable breakers in aircraft must be **trip-free** *(AC ¶11-50)*: they open "irrespective of the position of the operating control" — they cannot be held in against a fault. **Automatic-reset breakers are not allowed in aircraft** (30B; the AC says "not recommended" — Note N-3 in §7). Using a breaker as a switch is not recommended *(AC ¶11-51)*.
- A breaker that trips repeatedly is reporting a fault: repeated resetting can overheat the wire and start a fire. Find the short or overload — the action behind AF-270-015.

### Unit 2.7 — Wire sizing and voltage drop (AC co-source)

- *(AC ¶11-66:)* wires must be sized so that they have sufficient **mechanical strength**, do not exceed **allowable voltage drop** levels, and meet circuit **current-carrying requirements** — the factor set behind AF-270-009 (the item asks the two electrical factors: current to carry, and allowable drop).
- Allowable drop between bus and utilisation-equipment ground, continuous operation *(AC Table 11-6)*: **14 V → 0.5 V · 28 V → 1 V · 115 V → 4 V · 200 V → 7 V** (intermittent operation allows double). The 28 V/1 V pair is the bank's SP-020-011.

### Unit 2.8 — Bonding (awareness; installation depth in V07)

- *(AC ¶11-189:)* bonding jumpers are made **as short as practicable**, installed so that **the resistance of each connection does not exceed 0.003 ohm**; non-conducting finishes (paint, anodising) are **removed** from the attachment surface so the connection is metal-to-metal. The bank's SP-020-012 tests exactly these three points. Installation practice in full — routing, hardware, corrosion protection of the joint — is V07's subject.

### Unit 2.12 — Measuring and tracing a fault (boundary; technique depth in C08)

- **Voltage** is measured **across** a component (voltmeter in parallel), on the correct AC/DC selection, starting on the highest range when the value is unknown. **Current** is measured with the ammeter inserted **in series** — the circuit is opened and the meter becomes part of the path. **Resistance** is measured with the ohmmeter across a component **disconnected from the circuit**, after zeroing the meter — never on a live circuit.
- An **open circuit** is a break in the path — infinite resistance, no current. Continuity checks with the ohmmeter read near zero on a good path, infinity (or a very high resistance) across a break or a bad connection such as an over-crimped pin.
- **Tracing opens with the voltmeter:** in a series circuit with an open, no current flows, so no component drops any voltage — by Kirchhoff's Voltage Law the **full source voltage appears across the open itself**. Measuring drop by drop along the chain finds the break where the whole voltage is sitting.
- The same logic solves the return side: full bus voltage measured **at a component's power terminal** with the component dead means the feed side is intact — the remaining suspect is the **open ground (return) path**, the reasoning behind AF-270-014.

### Unit 2.14 — Digital and logic (awareness only; depth in V04)

- Digital circuits work in binary — two states, 1 and 0, high and low. **Logic gates** combine them: AND (output high only if all inputs are high), OR (high if any input is high), NOT/inverter (output is the opposite of the input), NOR and XOR (the OR variants the workbook tabulates), each with its truth table.
- Gates are packaged as integrated circuits (small-, medium- and large-scale); the **microprocessor** is the programmable device that performs arithmetic and logical operations in sequence — the CPU of a computer system.
- This unit is the map, not the territory: the v2 listing assigns digital depth to **V04**, and C10 claims awareness only.

---

## 5. Application & exam traps

The traps of this topic are unit traps, direction traps, and three protection sentences that the bank tests verbatim.

- **The NiCd hydrometer trap.** Specific gravity tracks charge **only in lead-acid**. In a NiCd the KOH specific gravity does not change with charge — any option that reads a NiCd's charge with a hydrometer is wrong, however plausible the number looks.
- **1.2 V vs. 1.25 V.** The NiCd cell's **nominal** rating is 1.2 V; the workbook prints the typical **open-circuit** value as about 1.25 V. Know which question is being asked before choosing between them (see Note N-2).
- **Ground lead: first off, last on.** Removing the positive lead first leaves the airframe path complete — a tool touching structure while on the hot terminal is a short circuit. The order is the whole item.
- **A parallel total that exceeds the smallest branch.** Impossible by construction. If your 1/RT arithmetic produces it, the reciprocal step was skipped — the most common parallel error in the bank's distractors.
- **Dividing by the wrong total in a divider.** EX = (RX ÷ **RT**) × ES — the denominator is the whole chain, not the other resistors.
- **Period vs. frequency.** T = 1 ÷ f: 400 Hz → 0.0025 s. The distractor 0.025 s is the period of 40 Hz, planted for candidates who misplace the decimal.
- **RMS vs. peak.** A "115 V" AC bus is 115 V RMS (≈ 163 V peak). Applying 0.707 twice, or to a value already RMS, is the planted error.
- **A transformer on DC.** No changing flux, no induction, no output — and the primary can overheat. Any option that steps DC with a transformer is wrong.
- **The breaker protects the wire, not the box.** The single most-tested sentence of the protection block (SP-020-015, AF-270-011). A breaker rated above its wire protects nothing.
- **Holding or re-resetting a tripping breaker.** Trip-free means it cannot be held; repeated resetting means an unfound fault and a heating wire. The correct action is always: stop, and find the fault.
- **Automatic-reset breakers.** Not allowed in aircraft (30B) — an option recommending one is wrong even when it sounds convenient.
- **Ohmmeter on a connected or live circuit.** The component must be disconnected: the circuit in parallel corrupts the reading, and external voltage can damage the meter.
- **Voltage present ≠ circuit complete.** Full bus voltage at a dead component's terminal proves the feed, not the return — check the ground path before condemning the component.
- **Electrolyte level direction (NiCd).** Level is **highest at full charge**, absorbed on discharge — the reverse of the intuitive answer, and planted as a distractor (SP-020-004, option C).
- **Series cells add volts; parallel cells add capacity.** A 24 V lead-acid battery is 12 cells **in series**; "12 cells in parallel" still gives ≈ 2 V.

---

## 6. Agency complements

- **D-TC02 — TC SP-E Electricity & Electronics Delta.** The Licence-E depth on this same subject matter (the SP-E 2.0/23.0 treatment). C10 is the SP-M sheet; nothing of SP-E depth is claimed or swallowed here.
- **V07 — Avionics Wiring, Bonding & Installation Practice.** Bonding installation in full (¶11-189 is summarised at awareness in Unit 2.8), chafing protection, and the systematic troubleshooting method live there; AF-270-010 and AF-270-013 route there.
- **V04 — Digital Techniques & Logic.** The depth behind Unit 2.14: gates, integrated circuits, microprocessors, data buses.
- **C08 — Tools, Measuring Devices, Calibration & Tool Control.** Meter technique in full (the SP 9.0 multimeter items route there); Unit 2.12 is the electricity-side method only.
- **C11 — Ground Handling, Servicing, Fluids & Fire Safety.** Battery servicing as a ramp task (GPU, handling, compartment safety) and ESD practice in servicing; the electrical theory stays here.
- **P05 — Ignition & Starting.** Magnetism spent on ignition: magneto and starter items route there, not here.
- **C07 — Inspection Methods & NDT.** Magnetism spent on magnetic-particle inspection routes there.
- **C06 — Corrosion.** Battery-electrolyte corrosion damage routes there (ST-170-023).
- **EASA.** No complement is claimed; Part-66 Appendix I import governs any future EASA mapping **[VERIFY]**.

---

## 7. References & traceability

**Fonte workbook:** FAA-H-8083-30B (2023), Chapter 12 "Fundamentals of Electricity and Electronics" — project copy: `editorial-content/references/FAA-H-8083-30B_AMT-General_2023.pdf` (chapter at PDF pp. 442–615 = printed pp. 12-1–12-174), extracted and read for this production. Chapter → sheet disposition (v2 listing §6.1): Ch. 12 → C10, with the digital tail shared with V04 at awareness depth. **Co-source:** AC 43.13-1B, Chapter 11 "Aircraft Electrical Systems" — project copy: `fontes/AC-43.13-1B.pdf` (chapter from PDF p. 492), read for the protection, bonding, wire-rating and battery paragraphs cited below.

**Per-block sourcing:**

| Sheet block | Source | Verified wording (short) |
|---|---|---|
| Unit 2.5a — matter, conductors/insulators/semiconductors, prefixes | 30B Ch. 12, opening blocks (PDF pp. 442–445) | conductors/insulators/semiconductors division; metric prefix table |
| Unit 2.1a — static electricity, ESD | 30B Ch. 12 (PDF pp. 445–447) | static charge by separation/friction; electrostatic field; ESD precautions |
| Unit 2.4 — magnetism | 30B Ch. 12 (PDF pp. 447–455) | like poles repel (Figs. 12-18/12-21); flux, permeability, reluctance, saturation; left-hand rule; solenoid |
| Unit 2.4 — flow convention | 30B Ch. 12 (PDF p. 455) | the FAA handbook works in electron flow |
| Unit 2.5b — Ohm's law | 30B Ch. 12 (PDF pp. 455–459) | I = E/R, E = IR, R = E/I; the Ohm's-law triangle |
| Unit 2.5c — resistance factors, AWG | 30B Ch. 12 (PDF pp. 459–461) | R = ρl/A; AWG sizing table |
| Unit 2.5d — power | 30B Ch. 12 (PDF pp. 461–463) | P = IE = I²R = E²/R; worked examples 48 W / 400 W / 28.8 W |
| Unit 2.2 — sources | 30B Ch. 12 (PDF pp. 463–464) | pressure (piezo), chemical, thermal (thermocouple/Seebeck), light |
| Unit 2.5e — colour code | 30B Ch. 12 (PDF pp. 464–468) | worked examples 250 kΩ ±20% · 86 kΩ ±10% · 960 Ω ±5% · 2.5 kΩ ±2% · 10 Ω ±1% |
| Unit 2.13 — protection (workbook half) | 30B Ch. 12 (PDF pp. 468–471) | devices protect "the units and the wires"; breaker opens when current exceeds what the wires can safely carry; automatic-reset breakers not allowed in aircraft; repeated resetting warning |
| Unit 2.5f — series, KVL, divider | 30B Ch. 12 (PDF pp. 474–481) | RT = sum; same current; drops E = IR; EX = (RX/RT)·ES |
| Unit 2.5g — parallel, KCL | 30B Ch. 12 (PDF pp. 481–483) | same voltage per branch; 1/RT = Σ1/R; RT = R1R2/(R1+R2) |
| Unit 2.6a — AC values | 30B Ch. 12 (PDF pp. 487–490) | cycle/frequency/period, t = 1/f; effective 0.707, peak 1.414 |
| Unit 2.6b — capacitance | 30B Ch. 12 (PDF pp. 491–496) | C = Q/E; τ = RC (63%); series example 10/5/8 µF → 2.35 µF; parallel 330 + 220 = 550 µF; Xc = 1/(2πfC), worked 33.2 Ω → 3.31 A |
| Unit 2.6c — inductance, impedance, resonance | 30B Ch. 12 (PDF pp. 497–505) | Faraday's law; XL = 2πfL; Z = √(R² + (XL − Xc)²), worked Z = 5 Ω; Fn = 1/(2π√(LC)) |
| Unit 2.6d — transformers | 30B Ch. 12 (PDF pp. 506–508) | mutual induction; AC/varying current only; E2/E1 = N2/N1; step up V = step down I |
| Unit 2.12 — instruments, opens | 30B Ch. 12 (PDF pp. 508–527) | voltmeter across / ammeter in series / ohmmeter zeroed, component disconnected; "the total voltage must appear across the open" (Tracing Opens with the Voltmeter) |
| Unit 2.3a — lead-acid | 30B Ch. 12 (PDF pp. 528–534) | cell ≈ 2 V; 6 cells = 12 V, 12 cells = 24 V, series straps; SG 1.270 at 60 °F charged, ≈ 1.150 discharged; hydrometer bands 1.300–1.275 / 1.275–1.240 / 1.240–1.200; amp-hour, 5-hour rating basis |
| Unit 2.3a — SG fully charged (AC) | AC 43.13-1B Ch. 11 ¶11-18 | "U.S. manufactured lead-acid batteries are considered fully charged when the specific gravity reading is between 1.275 and 1.300" (⅓ discharged ≈ 1.240; ⅔ ≈ 1.200; temperature correction, Table 11-2) |
| Unit 2.3b — NiCd | 30B Ch. 12 (PDF pp. 528–534) + AC Ch. 11 §2 | KOH electrolyte; typical open-circuit cell ≈ 1.25 V (30B); level highest at full charge (30B); "The electrolyte specific gravity does not change with the state of charge" (AC §2, NiCd servicing) |
| Unit 2.3b — separation warning | AC 43.13-1B Ch. 11, ¶11-15 area | "It is extremely dangerous to store or service lead-acid and NiCad batteries in the same area. Introduction of acid electrolytes into alkaline electrolyte will destroy the NiCad and vice-versa" |
| Unit 2.1/2.3b — lead order | AC 43.13-1B Ch. 11, battery installation (pp. 11-9/11-10) | "Remove the grounding lead first for battery removal, then the positive lead. Connect the grounding lead of the battery last to minimize the risk of shorting the 'hot terminal' of the battery" |
| Unit 2.10a — inverters | 30B Ch. 12 (PDF pp. 534–535) | rotary inverter = DC motor driving an AC generator |
| Unit 2.9 — diode, rectifier | 30B Ch. 12 (PDF pp. 539–543) | PN junction; current in one direction only; the rectifier "transforms AC into DC" |
| Unit 2.14 — logic | 30B Ch. 12 (PDF pp. 562–564) | Boolean operators AND/OR/NOT; NOR and XOR gates with truth tables; microprocessor as CPU |
| Unit 2.11 — motors, reversing | 30B Ch. 12 (PDF p. 585) | reversing by reversing the current in the armature or the field |
| Unit 2.11 — alternators | 30B Ch. 12 (PDF pp. 595–599) | "An electrical generator is a machine that converts mechanical energy into electrical energy by electromagnetic induction"; revolving-field type; three-phase 120°; f = PN/120, worked 12-pole × 4,000 rpm = 400 Hz; brushless excitation |
| Unit 2.11 — regulation | 30B Ch. 12 (PDF pp. 600–601) | vibrating regulator controls field current, maintains average voltage with and without load change |
| Unit 2.13 — protection (AC half) | AC 43.13-1B Ch. 11 ¶¶11-47, 11-48, 11-50, 11-51 | ¶11-47 protection "located as close as possible to the electrical power source bus"; ¶11-48 breaker "must open before the current rating of the wire attached to it is exceeded"; ¶11-50 trip-free: opens "irrespective of the position of the operating control"; ¶11-51 "Circuit breakers are designed as circuit protection for the wire… not for protection of black boxes or components" |
| Unit 2.7 — wire rating, drop table | AC 43.13-1B Ch. 11 ¶11-66 + Table 11-6 | ¶11-66: wires sized for mechanical strength, allowable voltage drop, current-carrying requirements; Table 11-6: 14→0.5 · 28→1 · 115→4 · 200→7 V continuous |
| Unit 2.8 — bonding jumper | AC 43.13-1B Ch. 11 ¶11-189 | "Bonding jumpers should be made as short as practicable… the resistance of each connection does not exceed .003 ohm"; paint/anodising removed from the attachment surface |

**Notes (Owner's Law 1 — differences are recorded, never harmonised):**

- **Note N-1 — Flow convention.** The workbook works in **electron flow**; much older material (and some manufacturer manuals) uses conventional flow. The sheet follows the workbook and says so in Unit 2.4; no item in the confronted bank turns on the convention.
- **Note N-2 — NiCd cell voltage: 1.2 V vs. 1.25 V.** 30B Ch. 12 prints the **typical open-circuit** voltage of a NiCd cell as about **1.25 V**; **1.2 V** is the cell's **nominal** rating, and it is the figure the AME bank keys (SP-020-004, option A — with the KOH electrolyte, which is unambiguous). The sheet teaches both numbers with their meanings (Units 2.3b, §5). The key stands: options B (2 V + sulphuric acid = lead-acid), C (level behaviour reversed — the workbook has the level highest at full charge) and D (same-area servicing — forbidden by the AC warning) are each wrong, so A is uniquely defensible. Recorded in the confrontation report as OBS-1; **no dossier**.
- **Note N-3 — Automatic-reset breakers: "not allowed" vs. "not recommended".** 30B Ch. 12 states automatic-reset breakers are **not allowed** in aircraft; AC 43.13-1B ¶11-50b says their use is **"not recommended"**. The sheet prints the workbook's stronger wording and records the AC's here; operationally both exclude the device, and the bank's SP-020-015 tests the point through the AC's own paragraphs (its option C claims the AC *recommends* the type — false under either wording).

**Curricular sources per agency:** TC — TP 14038E SP-M Topic 2.0 (2.1 electrical safety · 2.2 sources · 2.3 batteries · 2.4 magnetism · 2.5 DC · 2.6 AC · 2.7 power distribution · 2.8 wiring practices · 2.9 semiconductors · 2.11 motors · 2.13 circuit protection) · FAA — ACS FAA-S-ACS-1, AMT-General (electricity knowledge areas; 30B is the FAA's reference handbook) · ANAC — MMA Básico subjects BAS.10/11 (per v2 listing §4.1) · EASA — none claimed **[VERIFY]**.

**Bank traceability:** this sheet grounds the AME bank's SP 2.0 set (15 questions) and the basic-electricity items of the AF 27.0 set (13 of 15), mapped `sheetIds = [C10]` (with `[C10, V07]` on SP-020-011, SP-020-012 and AF-270-009). Full per-question confrontation: `confronto-basic-electricity.md` (same production folder).

**Read the original (Law 2):** FAA-H-8083-30B, Chapter 12 — Library card: AMT Handbook — General (FAA shelf). This sheet summarises; the handbook is the study obligation.

---

## Three-review gate — C10 (recorded 1 Dec 2026, Wave 5 production)

1. **Technical / fidelity review — PASS WITH FLAGS.** Every statement in §4 was checked against the 30B Ch. 12 text (project PDF, extracted and read for this production) and, for the marked blocks, against AC 43.13-1B Ch. 11 read in the same wave (¶¶11-15, 11-18, 11-47, 11-48, 11-50, 11-51, 11-66, Table 11-6, ¶11-189, §2 NiCd). Every worked example was independently recomputed from its givens and matches (Ohm 24 ÷ 6 = 4 A · series 12 Ω → 2 A → 16 V drop · parallel 12∥12 = 6 Ω · period 1/400 = 0.0025 s · transformer 115 × 100/1000 = 11.5 V · Xc 33.2 Ω → 3.31 A · series capacitors 2.35 µF · parallel capacitors 550 µF · impedance 5 Ω · alternator (12 × 4,000)/120 = 400 Hz · batteries 6 × 2 = 12 V, 12 × 2 = 24 V). No subject had to be sourced outside the two designated sources. Three inter-source/terminology differences are on record, not harmonised (N-1 flow convention; N-2 NiCd 1.2 V nominal vs. 1.25 V open-circuit; N-3 automatic-reset wording). Nothing was added from general knowledge.
2. **Curricular review — PASS.** Badge demonstration per §2.2 of the v2 listing: TC — TP 14038E SP-M 2.1–2.13 each map to enumerated internal subjects of Ch. 12 (§1), depth C matches the bank's calculation items, which demand full derivations (SP-020-006/007/008/009/010 all recomputed in the confrontation); the SP-E depth is explicitly **not** claimed (D-TC02); FAA — the workbook is the agency's own AMT-General handbook; ANAC — Básico BAS.10/11 subjects covered, with terminology/metric twins assigned to the ANAC delta as the v2 architecture requires; EASA — **no badge claimed** (Appendix I pending), depth marked provisional [VERIFY]. Boundaries held: avionics wiring installation → V07, digital depth → V04, meter technique → C08 — none swallowed.
3. **Examiner review — PASS.** §5 traps are drawn from the actual distractor patterns of the SP 2.0 / AF 27.0 sets confronted in this same wave (NiCd hydrometer, ground-lead order, breaker-protects-the-wire, trip-free, level-direction reversal, series/parallel cell confusion) and from the workbook's own worked examples; §4 teaches each calculation as a complete derivation from stated givens, per the owner's pedagogical principle — the teaching layer carries the method in full, and nothing in the sheet reduces the derivation an exam item may demand.

**Gate outcome: C10 APPROVED FOR INTEGRATION** (integration itself awaits the owner's word, per house rule — and per his 1 Dec 2026 decision, integration happens in one batch after production). Notes N-1/N-2/N-3 stay on the sheet as the permanent record of the inter-source differences.

**Foundation wave complete:** with C10, the v2 listing's foundation wave — **C01 · C06 · C04 · C09 · C10** — is fully produced.
