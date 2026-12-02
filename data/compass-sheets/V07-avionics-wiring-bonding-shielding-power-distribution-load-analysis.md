# V07 — Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **V07** (Layer 1 — universal technical core, Avionics family) |
| Workbook anchor | **FAA-H-8083-31B, Chapter 9 — Aircraft Electrical System** (read in full for this sheet) |
| Declared co-source | **AC 43.13-1B, Chapter 11 — Aircraft Electrical Systems** (acceptable methods; cited only in the units where the passage was verified verbatim for this wave — load analysis, allowable voltage drop, splice discipline, protection placement, bonding jumpers) |
| Listing v2 anchors | TC SP-E 1.0–23.0 · FAA AMA · ANAC AVI.05 / CEL.10 |
| Class / depth | Class B · L2–3 |
| Agency coverage (listing v2) | TC: covered · FAA: covered · ANAC: covered · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA badge is claimed) |
| Gate verdict | **PASS WITH FLAGS** — flags F-V07-1 to F-V07-6 in §6 |

## 2. What this sheet is — and is not

This sheet summarises, in plain language, everything FAA-H-8083-31B Chapter 9 teaches about the aircraft electrical system as the technician meets it: how power is generated and controlled, how it is distributed over buses, how wires are chosen, sized, terminated, routed and protected, and how bonding and shielding keep the system quiet and safe. It is the Layer-1 sheet for the whole chapter — the listing maps the chapter to this sheet alone.

It is **not** the Layer-2 extension. **D-TC02 (TC-E Electrical Depth)** will re-read the electrical workbooks (30B Ch. 12, this chapter) at E depth for the Canadian E licence; nothing here pre-empts it. The theory spans of this chapter (electrical theory, magnetism, AC opposition) are summarised only as far as wiring practice needs them — their home sheet is **C10 (Basic Electricity, 30B Ch. 12)**, and this sheet cross-references it instead of re-teaching it. Battery and starter depth likewise stays with C10 and P05; this sheet covers batteries and generation only in their distribution role.

> **Read the original.** This sheet is a study summary. The complete, authoritative text is FAA-H-8083-31B, Chapter 9, available in the Hangar 101 Library. Where this summary and the handbook differ, the handbook governs — always study the original chapter before the exam.

## 3. The chapter at a glance

Chapter 9 is the handbook's complete electrical-system chapter. In order, it covers: electrical theory in practice (Ohm's law, series/parallel circuits, power) and AC opposition (inductance, capacitance, impedance); aircraft batteries (lead-acid, nickel-cadmium, lithium; ratings, charging, installation); DC generators and their controls (voltage regulators, the three-unit regulator, generator control units); AC alternators and drives (constant-speed drive, integrated drive generator); aircraft power systems (split-bus, parallel and split/parallel distribution, bus types, transformer rectifiers); wire and cable (types, shielding, sizing, voltage drop, bundle derating); wiring installation (identification, routing, clamping, conduit, terminations, splices); bonding and grounding; electrical system components (relays, solenoids, switches, rheostats); circuit protection (circuit breakers, fuses, current limiters); wire inspection and insulation testing; and a closing span on aircraft lighting.

One honest note before the units: the sheet's title carries **"Load Analysis"**, and the chapter contains **no load-analysis method** — the words never appear. What the chapter teaches is distribution design (which loads sit on which bus, and why). The load-analysis method itself lives in the declared co-source, AC 43.13-1B ¶¶11-35/11-36, and Unit 7 teaches it from there, labelled as AC doctrine. See flag F-V07-2.

## 4. Units

<details>
<summary><strong>Unit 1 — Ohm's law where the wiring lives</strong> — the chapter opens by putting theory to work: voltage, current and resistance in real circuits, and the same law used later for troubleshooting.</summary>

- **Ohm's law** relates the three quantities of a DC circuit: current equals voltage divided by resistance. The chapter works it in aircraft numbers: a 28-volt circuit with 4 ohms of resistance draws 28 ÷ 4 = **7 amperes**; a 28-volt circuit drawing 6.5 amperes has 28 ÷ 6.5 = **4.31 ohms**; a load drawing 2.85 amperes through 4.9 ohms drops 2.85 × 4.9 = **14 volts**.
- **Series circuits** add resistances; the same current flows everywhere, and each load drops part of the voltage. **Parallel circuits** give every branch the full voltage; branch currents add. Aircraft distribution is overwhelmingly parallel — every load sees bus voltage.
- **Electrical power** is voltage times current (watts); it is the quantity that heats wires, which is why wire sizing (Unit 9) is a power problem before it is a voltage problem.
- The chapter returns to Ohm's law when troubleshooting: *"Ohm's law can be very useful in the troubleshooting process"* — a measured voltage drop across a known resistance, or an unexpected current, locates the fault. (A troubleshooting *method*, however, is not taught in this chapter — see flag F-V07-3.)
</details>

<details>
<summary><strong>Unit 2 — AC opposition in one page</strong> — inductance, capacitance and impedance, summarised only as far as wiring practice needs; the depth home is C10.</summary>

- A coil opposes changes in current (**inductive reactance**); a capacitor opposes changes in voltage (**capacitive reactance**, worked example: XC = **4.97 Ω** for the chapter's values). Together with resistance they form **impedance (Z)** — the total opposition in an AC circuit.
- The chapter's worked impedance examples: a series circuit resolving to **Z = 10 Ω**, and a fuller example resolving to **Z = 16.4 Ω** — in both, reactances are combined with resistance vectorially, never added arithmetically.
- Why the wiring technician cares: reactance is why AC systems behave differently from DC ones at 400 Hz — why shielding, bonding and routing discipline (Units 8, 11, 12) matter for noise, and why the AC distribution of Unit 6 cannot be treated as "DC with a different plug."
</details>

<details>
<summary><strong>Unit 3 — Batteries: the emergency source</strong> — types, ratings and installation, in their distribution role; battery depth stays with C10.</summary>

- **Lead-acid**: each cell gives a nominal **2 volts**, so a 24-volt battery has **12 cells in series**; the electrolyte is sulphuric acid, and its specific gravity reads the state of charge.
- **Nickel-cadmium (NiCd)**: the electrolyte is **potassium hydroxide (KOH)**; cell voltage is about 1.2 volts. The NiCd hazard the chapter names is **thermal runaway**: on constant-voltage charge, heat lowers the cell's internal resistance, the battery accepts still more current, and the cycle reinforces itself — which is why NiCd installations carry temperature monitoring and charge control.
- **Ratings**: capacity is stated in ampere-hours at defined rates. The distribution-critical one is the **emergency rate** — *"the total essential load, measured in amperes, required to support the essential bus for 30 minutes"* — the battery is sized so the essential bus survives half an hour on battery alone.
- **Installation discipline**: a dropped tool across battery terminals can weld itself and destroy the battery; aluminium structure near a battery needs corrosion protection; battery leads and the battery's place in the distribution (Unit 6) make it the last source standing when generation is lost.
</details>

<details>
<summary><strong>Unit 4 — DC generation and its controls</strong> — the generator, the regulator that governs it, and the protections that keep a failed generator off the bus.</summary>

- A DC generator's output is controlled **through its field**: *"The voltage regulator controls the generator field current according to aircraft electrical load"* — sensing bus voltage and adjusting field current holds output constant while engine speed and load change.
- The classic **three-unit regulator** does three jobs with three relays: **regulate voltage, limit current, and prevent reverse current flow** (the current limiter's coil sits in series with the generator output; the reverse-current cutout is the third unit).
- **Reverse current** is the failure the cutout exists for: *"If the generator cannot maintain the required voltage level, it eventually begins to draw current instead of providing it… The defective generator must be removed from the bus. The reverse current sensing function monitors the system for a reverse current… the system opens the generator relay and disconnects the generator from the bus."* A failed generator becomes a load — the battery would motor it — so it is disconnected.
- Modern **generator control units (GCUs)** package the same functions — voltage regulation, reverse current sensing, differential voltage sensing, paralleling — electronically. When DC generators are paralleled, their loads must share; the control system, not the airframe wiring, enforces it.
</details>

<details>
<summary><strong>Unit 5 — AC generation: 115 volts, 400 Hz, three phases</strong> — alternators, the drives that hold their speed, and the emergency sources behind them.</summary>

- The transport-aircraft standard the chapter states: the AC generator *"produces three-phase 115-volt AC at 400 Hz"* (115 V phase-to-neutral, 200 V line-to-line). Aircraft use 400 Hz because transformers and motors can be smaller and lighter than at mains frequency.
- Frequency is proportional to alternator speed, and engine speed varies — so *"a unit called a constant-speed drive (CSD) is used to ensure the alternator rotates at the correct speed to ensure a 400-Hz frequency. The CSD can be an independent unit or mounted within the alternator housing. When the CSD and the alternator are contained within one unit, the assembly is known as an integrated drive generator (IDG)."*
- The modern **brushless alternator** builds the exciter and main generator on one shaft (permanent-magnet generator → exciter → rotating rectifiers → main field), eliminating brushes and their maintenance.
- Behind the main generators stand the **APU generator** (ground and backup power) and emergency generation (ram-air turbine / emergency generator on transport types). Before AC generators are paralleled, their outputs must be **in phase** — frequency adjusted so peaks coincide — and they must stay in phase while sharing the load.
</details>

<details>
<summary><strong>Unit 6 — Power distribution: buses and architectures</strong> — how generated power reaches loads, and the design rules that keep one failure from darkening the aircraft.</summary>

- Power flows generator → generator breaker (GB) → bus → feeder → protection → load. Buses are joined by **bus tie breakers (BTBs)**; in parallel systems a **synchronising (sync) bus** ties the generators together so they share the whole load, and a failed generator is simply isolated — *"the buses are already connected and the defective generator need only be isolated from the system."*
- The three architectures the chapter works through: **split-bus** (each generator feeds its own buses; ties close only on failure), **parallel** (generators share through the sync bus), and **split/parallel** combinations on large aircraft, with the APU generator for ground operations.
- **Bus types** the chapter names: the **main bus**, the **avionics bus**, the **battery bus**, the **hot battery bus** (connected to the battery without switching — the bus that stays alive), the **isolation bus**, and the **essential bus** — in the chapter's worked system the essential DC bus *"can be fed from DC bus 1 or the essential TR. A diode prevents the essential DC bus from powering DC bus 1… This provides an extra layer of redundancy."*
- **Transformer rectifiers (TRs)** are how AC aircraft make DC: *"DC bus 1 receives power from AC bus 1 through TR1"* — each DC bus is fed by its TR, and the DC buses also connect to the battery bus and the battery.
- The two design rules that organise everything: loads are **distributed evenly** between dual-fed buses, and **redundant systems are placed on different buses** — so no single bus failure takes both channels of anything.
</details>

<details>
<summary><strong>Unit 7 — Load analysis (AC 43.13-1B doctrine)</strong> — FLAGGED: this method is not in the workbook chapter; it is taught here from the declared co-source, AC 43.13-1B ¶¶11-35/11-36, verified verbatim for this wave. See flag F-V07-2.</summary>

- **Monitoring is not analysis.** ¶11-35: on aircraft with a generating system of limited capacity, *"the electrical load should be monitored to ensure the load does not exceed the rated generating capacity"* — typically with the loadmeter. *"As a general rule of thumb, a continuous load should not exceed 80% of the rated capacity, but this should not be confused with an electrical load analysis."*
- **The determination itself** (¶11-36): to establish the electrical load on a bus or system, every connected load is **tabulated** from the equipment list or the wiring diagram, each load is **classified as continuous or intermittent**, the currents are **summed**, and the total is checked against the capacity of the source and the distribution. Intermittent loads are accounted by their duty, not by pretending they are always on.
- The result is compared against the generating and distribution capacity; where the analysis is close, the AC's method is verified by **measurement** in the actual configuration. This is the procedure behind the battery emergency rate of Unit 3: the essential load, tabulated, is what the battery must carry for 30 minutes.
</details>

<details>
<summary><strong>Unit 8 — Conductors and wire types</strong> — what aircraft wire is, the special families, and the substitution rule.</summary>

- Aircraft wire is **stranded** for flexibility and fatigue life; conductors are copper (often tin-, silver- or nickel-plated, each plating with its temperature limit) or aluminium. **Aluminium wire** needs a conductor about **two sizes larger** than copper for the same ampacity, special terminals and crimping practice, and is kept out of the chapter's restricted uses (severe corrosion exposure, sharp flexing, battery leads).
- **Wire shielding**: a braided shield over a conductor intercepts interference; *"a minimum of 85 percent coverage is recommended."* Shields are grounded at one point or multiple points according to the installation — the shield is a noise drain, and its termination is part of the design.
- The shielded family: **coaxial** cable (one conductor, one shield), **triaxial** (two shields), **twinaxial** and **quadraxial** for data. **Thermocouple wire** (chromel/alumel and kin) is part of the measuring system — it is not substituted with ordinary wire and not spliced with ordinary solder.
- **Substitution rule**: *"Aircraft wire can be substituted only with wire that has equal or better characteristics than the original wire… Substitution of one type wire with another is not recommended unless specifically authorized by the aircraft or engine manufacturer."* High-temperature wire exists for engine and other hot zones — the insulation system, not just the conductor, is the specification.
</details>

<details>
<summary><strong>Unit 9 — Sizing the wire: ampacity, voltage drop, derating</strong> — the chapter's quantitative core, with its worked examples.</summary>

- A wire must satisfy **two** limits: it must carry the current without overheating (ampacity), and the **voltage drop** along its run must stay within limits. The chapter's method checks the drop with its conductor charts: worked checks resolve to drops of **0.942 V, 0.504 V, 3.60 V and 6.12 V** on the chart's example runs, and a second figure works **0.98 V, 0.366 V, 3.93 V and 6.88 V** — each compared against the allowable drop for that system voltage.
- The allowable drops themselves are tabulated in the co-source (AC 43.13-1B ¶11-66, Table 11-6): **14 V system — 0.5 V continuous / 1 V intermittent; 28 V — 1 V / 2 V; 115 V — 4 V / 8 V; 200 V — 7 V / 14 V.**
- **Bundles derate.** A wire in a harness carries less than the same wire in free air, and altitude derates further. The chapter's Example 1: free-air capacities of 21.5 A and 16.2 A are multiplied by the bundle factor 0.52 → 11.2 A and 8.4 A, then by the altitude factor 0.86 → **9.6 A and 7.2 A**; the harness total is (180.0 + 96.0) × 0.20 = **55.2 A**. Example 2: 68 A and 59 A × 0.43 → 29.2 A and 25.4 A, giving harness totals of **350.4 A at sea level and 277.2 A at 20,000 ft**. The lesson is the procedure: free-air value → bundle factor → altitude factor → total.
- Temperature is the third derater: conductor ratings assume a reference ambient, and hot zones (Unit 11) demand the high-temperature wire of Unit 8.
</details>

<details>
<summary><strong>Unit 10 — Terminations and splicing</strong> — how a wire ends: terminals chosen by rule, crimps made by tool, splices kept rare.</summary>

- **Terminal selection** is a checklist, not a preference: the chapter lists the factors — *"the current rating, the wire size (gauge), the stud size, the insulation material, the operating temperature range, the type of plating material used, and solder versus solderless types of connection"* — and preinsulated crimp-type ring-tongue terminals are the preferred form.
- **Crimping** is a tool-controlled process: the ratchet tool carries **positioners for the wire size** and is adjusted per size, because *"if the crimp is too deep or not deep enough, it may break or cut individual strands, or it may not be tight enough to retain the wire in the terminal or connector"* (the same doctrine, AC 43.13-1B ¶11-178). A loose crimp also invites corrosion and high resistance.
- Terminal stack-up on a stud follows the chapter's order and hardware discipline; movement of the wire must never rest on the connection itself — strain relief and support (Unit 11) carry the mechanical load.
- **Solder appears in this chapter only at the edges**: copper's solderability, tin plating's 150 °C ceiling, nickel-plated conductors needing different solder sleeves and flux, and an emergency repair *"by soldering together and potting broken strands"* — explicitly temporary, copper only. **The chapter states no solder-joint appearance criteria** (flag F-V07-3).
- **Splices**: splicing is the exception, done with approved splice devices and staggered in a bundle so the splices do not stack into one bulge. The co-source treats closely-spaced splices as a defect: wiring must be replaced when it shows *"sections of wire in which splices occur at less than 10-foot intervals, unless specifically authorized"* (AC ¶11-97, item j). The standing count limit — no more than three splices in any one wire section between connections — is grounded in the C10 workbook (30B Ch. 12; confronted in wave 5) and is cross-referenced, not re-taught, here.
</details>

<details>
<summary><strong>Unit 11 — Installing the wiring</strong> — identification, routing, support, conduit: the workmanship rules that decide whether a good design survives the airframe.</summary>

- **Identification**: *"The proper identification of electrical wires and cables with their circuits and voltages is necessary to provide safety of operation, safety to maintenance personnel, and ease of maintenance."* Wire type identification is imprinted along the wire's length; markings are placed so the wire can be traced at both ends and at intervals.
- **Routing**: wiring is routed **above the bilge waterlines**, protected from fluid zones, personnel traffic and cargo movement; in **SWAMP** areas (severe wind and moisture problems) and around oxygen, fuel and hydraulic lines, separation and protection rules tighten — the chapter's standing clearance is **3 inches** from lines and tubing where the installation allows.
- **Support**: bundles are clamped at intervals of **24 inches or less** (with the clamp-spacing/unsupported-length discipline of the installation figures); clamps are sized to the bundle, never crushing it; ties and lacing secure without cutting insulation.
- **Bend radius**: a wire bundle bends no tighter than **10 times its diameter** (coaxial cable: 3 times) — sharp bends break strands and crack insulation invisibly.
- **Conduit**: conduit is filled to **no more than 80 percent** of its cross-section, joints are kept out of conduit ends, the conduit end rules (protrusion, bushings) protect the wires where they exit, and **slack** is left at terminations — about **3 percent** of the run, never more than an inch of free movement at the connector — so a terminal can be re-made and vibration is not fed into the crimp.
- **Drip loops** keep moisture from running down a wire into a connector; chafe protection (grommets, chafe strips — the chapter's spelling is "chaffing" guard) goes wherever a bundle passes structure.
</details>

<details>
<summary><strong>Unit 12 — Bonding and grounding</strong> — the low-impedance paths that return current, drain static, carry lightning and keep radios quiet.</summary>

- **Grounding** is *"the process of electrically connecting a conducting object to the primary structure or a ground return network for return of current and fault currents, or to provide a reference potential."* The chapter distinguishes **three types of grounds**: power grounds (generator/battery returns), distribution-equipment grounds, and the other equipment grounds — each with its own connection discipline.
- **Bonding** is *"the electrical connection of two or more conducting objects not otherwise adequately connected"* — its purposes are current return, fault-current capacity, and keeping every metal part at the same potential. The chapter separates **equipment bonding** (low-impedance paths for power return and radio-frequency return circuits), **metallic-surface bonding** (all conducting parts of the airframe at one potential), and **static bonding** (small conductors draining accumulated static).
- **The numbers**: *"The resistance of a typical aircraft bond/ground connection is normally 0.003 ohm or less"* — measured with a milliohmmeter (the chapter names the AN/USM-21A or equivalent). A **static bond** is held to a different standard: resistance *"less than 1 ohm when the parts are clean and dry."* Confusing the two values is a classic exam trap (Unit 16).
- **Jumper installation**: jumpers are kept *"as short as practicable"*, nonconducting finishes are removed at the connection so metal meets metal, and solder attachment is avoided. Aluminium jumpers are the general choice; copper is used against stainless steel, cadmium-plated steel, copper, brass and bronze. The co-source states the same rules (AC ¶11-189: *"Bonding jumpers should be as short as practicable… resistance of each connection should not exceed .003 ohm"*).
- A bonding network is also the **lightning path** and the reason a fault current has somewhere to go — bonding is protection, not tidiness.
</details>

<details>
<summary><strong>Unit 13 — Circuit protection and system components</strong> — breakers, fuses, limiters; and the relays, solenoids and switches that switch the loads.</summary>

- **Protection exists for the wire.** The chapter's doctrine, sharpened by the co-source: a circuit breaker *"opens the circuit before the wire's current rating is exceeded"* in effect — the AC states the placement and purpose rules verbatim: protection sits *"as close as possible to the power source bus"* (¶11-47); *"circuit breakers are designed as circuit protection for the wire… not for protection of black boxes or components"* (¶11-51); automatic-reset breakers are not recommended, and a breaker that trips is telling you something — it is not reset by habit (¶11-50, trip-free doctrine).
- **Fuses** protect low-current circuits cheaply and precisely; **current limiters** (slow, high-capacity links) protect distribution feeders against major faults while riding through transients. **Bus bars** are copper conductors sized like the wires they replace.
- **Relays** are *"used to control the flow of large currents using a small current"* — a light cockpit switch and light-gauge control wiring command heavy load cables that run short and direct between source, relay and load. **Solenoids** do the same job with a moving core, in intermittent or continuous duty.
- **Switches** are rated for the load type and **derated** — a switch rated on resistive load cannot switch the same current into a motor or a lamp bank; the chapter's switch families (toggle, rocker, rotary, precision/micro) each carry their rating basis. **Rheostats** vary resistance in series with a load (two terminals in the circuit); **potentiometers** divide voltage (three terminals) — the distinction is a favourite exam point.
</details>

<details>
<summary><strong>Unit 14 — Wire inspection and insulation testing</strong> — how the installed system is examined, and the two test disciplines that close the chapter's practice span.</summary>

- **Wire inspection** is a defined examination, not a glance: the chapter directs that *"grounding connections for power, distribution equipment, and electromagnetic shielding must be given particular attention"* — the bonding and shielding terminations of Unit 12 are inspection items, because they loosen, corrode and chafe first.
- Damaged wiring is dispositioned by rule, not by optimism: the co-source's replacement criteria (AC ¶11-97) list the defects that condemn a wire — chafing through insulation, brittle or weather-cracked insulation, electrolyte exposure, crushed or kinked runs, frayed shields, and splices at less than 10-foot intervals.
- **Continuity testing** carries the chapter's sharp safety warning: never rely on the airframe ground return path to complete a test-equipment circuit — a return through structure can produce *"a dangerous short"* and false readings; test leads go to the actual conductor ends.
- **Insulation resistance** *"can be measured with a megohmmeter/insulation tester without damaging the insulation"* — the instrument applies a high test potential so leakage and breakdown weakness show up before they fail in service. The instrument's own doctrine (the Megger: a high-range ohmmeter with a hand-driven generator, measuring *"with a high potential, or 'breakdown' voltage"*) is taught in the C10 workbook, 30B Ch. 12, section "Megger (Megohmmeter)" — cross-referenced here.
</details>

<details>
<summary><strong>Unit 15 — Lighting: the chapter's closing span</strong> — included for completeness: the listing maps the whole of Chapter 9 to this sheet, and the chapter ends with the lighting systems.</summary>

- The chapter closes with **interior and exterior lighting**: cockpit and cabin lighting, and the exterior set — **position (navigation) lights** (red on the left wingtip, green on the right, white at the tail), **anticollision** lights (rotating beacon / strobes), **landing and taxi lights**, and wing-inspection lights.
- Lighting is distribution like everything else in this chapter: each circuit is fed, protected and switched under the same rules as Units 6 and 13 — which is why the handbook places it here, at the end of the electrical-system chapter.
</details>

<details>
<summary><strong>Unit 16 — Exam traps</strong> — the confusions this chapter's bank items are built on, each settled by the units above.</summary>

- **80% is not an analysis.** The 80%-of-capacity figure is a monitoring rule of thumb (AC ¶11-35); a load analysis is the tabulation procedure of ¶11-36. An item that equates them is wrong.
- **The breaker protects the wire, not the box** (AC ¶11-51) — and it is placed at the bus end of the circuit (¶11-47), sized so it opens before the wire is overstressed (¶11-48).
- **0.003 Ω vs 1 Ω.** Bond/ground connections: 0.003 Ω or less. Static bonds: less than 1 Ω, clean and dry. The two numbers are not interchangeable.
- **Aluminium wire runs larger**: about two sizes up from copper for the same current — never the same size, never smaller.
- **Splice spacing is a defect criterion**: splices at less than 10-foot intervals condemn the section (AC ¶11-97 j); the count limit per wire section is three (30B Ch. 12 doctrine, wave 5).
- **Conduit fill is 80%, slack is 3%, clamps are 24 inches, bend radius is 10×** — the four installation numbers of Unit 11 are routinely swapped in distractors.
- **Essential bus ≠ hot battery bus.** The hot battery bus is simply unswitched battery power; the essential bus is the redundancy-fed bus the battery is *sized* to support for 30 minutes (emergency rate).
- **Reverse current flows *into* the generator.** The cutout/sensing removes a generator that has become a load — it does not boost a weak one.
- **NiCd runaway is a charging phenomenon**: heat → lower resistance → more current → more heat, on constant-voltage charge. Memory effect and cell imbalance are different NiCd stories.
- **A relay changes nothing but the path**: it neither raises voltage nor converts DC to AC, and it never replaces circuit protection.
</details>

## 5. Source map

| Unit | Workbook source (FAA-H-8083-31B Ch. 9 unless noted) |
|---|---|
| 1 | Electrical theory span — Ohm's law, series/parallel circuits, electrical power; troubleshooting note |
| 2 | AC theory span — inductance, capacitance, impedance (worked examples) |
| 3 | Aircraft Batteries — lead-acid / NiCd / ratings (emergency rate) / charging / installation |
| 4 | DC Generators; Generator Controls — voltage regulators, three-unit regulator, GCU functions (reverse current sensing) |
| 5 | AC Alternators; Alternator Drive (CSD/IDG); Aircraft Power Systems — AC generation |
| 6 | Aircraft Power Systems — split-bus / parallel / split-parallel distribution; bus types; transformer rectifiers |
| 7 | **AC 43.13-1B ¶11-35, ¶11-36** (co-source — no Ch. 9 source exists; flag F-V07-2) |
| 8 | Wire and Cable — wire types, wire shielding, thermocouple wire, wire substitutions |
| 9 | Wire sizing — conductor charts and voltage-drop checks (Figs. 9-122/9-123), bundle & altitude derating examples; allowable drops: AC 43.13-1B ¶11-66 Table 11-6 |
| 10 | Terminals and crimping (terminal selection; crimp doctrine — also AC ¶11-178); splices (AC ¶11-97 j; count limit 30B Ch. 12 via wave 5) |
| 11 | Wiring Installation — identification, routing, clamping, bend radius, conduit, slack, SWAMP areas |
| 12 | Bonding and Grounding — definitions, three ground types, bond classes, jumper installation (also AC ¶11-189) |
| 13 | Circuit Protection Devices; Electrical System Components — relays, solenoids, switches, rheostats (placement/purpose sharpened by AC ¶¶11-47/48/50/51) |
| 14 | Wire Inspection; insulation testing (megohmmeter); Megger doctrine: 30B Ch. 12 (C10 workbook) |
| 15 | Aircraft Lighting — interior/exterior, position lights |
| 16 | Drawn from the confrontation report for this sheet (producao/confronto-avionics-wiring-bonding-shielding-power-distribution-load-analysis.md) |

## 6. Coverage & fidelity flags

- **F-V07-1 — TC anchor sets are all draft.** The AV-SP sets confronted for this sheet (SP-E 1.0–23.0) are 100% draft status, like every E/SP set before them; verdicts rest on the workbook text, and the sets await the owner's editorial pass. Programme-wide flag, carried.
- **F-V07-2 — "Load Analysis" has no workbook home.** The phrase and the method are absent from FAA-H-8083-31B Ch. 9 (zero occurrences of "load analysis" in the chapter). Unit 7 is taught from the declared co-source AC 43.13-1B ¶¶11-35/11-36, verified verbatim this wave, and is labelled as AC doctrine inside the unit. Nothing was invented to fill the title.
- **F-V07-3 — Course-doctrine gaps (solder quality, ESD handling, troubleshooting method).** Chapter 9 states no solder-joint appearance criteria, no desoldering/ESD-handling doctrine for LRUs, no de-energise/lockout rule, and no troubleshooting method. Seven bank items teach exactly that material and are verdicted SEM LASTRO in the confrontation report (sound course content; the workbook citation does not ground it). The sheet flags the gap and does not fill it.
- **F-V07-4 — Theory spans are cross-referenced, not re-taught.** Electrical theory, magnetism and AC opposition open the chapter but belong at depth to C10 (30B Ch. 12). Units 1–2 summarise only what wiring practice uses; the depth treatment stays in C10 and, for the E licence, in D-TC02.
- **F-V07-5 — Layer boundary with D-TC02.** Generation, battery and distribution depth beyond this chapter's practice level (GCU logic, battery servicing depth, SPE 23.x electrical-safety doctrine) belongs to the Layer-2 extension D-TC02. This sheet stays at Layer 1; two SEM LASTRO items (AV-261-001/002) are expected to find their home there.
- **F-V07-6 — Lighting is a boundary span.** The chapter's closing lighting span is summarised in one unit (Unit 15) because the listing maps the whole chapter to V07; lighting has no separate Layer-1 sheet and no bank set was confronted for it in this wave.

## 7. Read the original

This sheet is a study summary of **FAA-H-8083-31B, Chapter 9 — Aircraft Electrical System**, with the load-analysis unit drawn from **AC 43.13-1B, Chapter 11** as labelled. It does not replace the handbook. Read the original chapter in the Hangar 101 Library before the exam — the summary points you there; the knowledge is there.
