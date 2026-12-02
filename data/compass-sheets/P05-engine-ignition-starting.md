# P05 — Engine Ignition & Starting

**Layer 1 — Powerplant (Motopropulsor) · Class A · Depth A/A/A · L2**
**Curriculum anchors (listing §4.1): TC PP 33.0 · FAA AMP · ANAC GMP.05/06**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 4, "Engine Ignition & Electrical Systems"** — the ignition portion read in full for this sheet (reciprocating engine ignition systems · magneto operating principles: magnetic, primary and secondary circuits · breaker assemblies and cams · distributor · magneto & distributor venting, flashover and carbon tracking · ignition harness · ignition switches · single & dual magnetos, mounting · high- & low-tension systems · FADEC/PowerLink ignition · auxiliary ignition units: booster coil, impulse coupling, high-tension and low-tension retard breaker vibrator systems · spark plugs: construction, heat range, reach · ignition timing: the four conditions, timing devices, internal timing/E-gap, timing to the engine · ignition system checks · ignition lead and harness maintenance · spark plug inspection & maintenance: fouling, gap erosion, removal, reconditioning, installation · breaker point and dielectric inspection · turbine engine ignition systems: capacitor-discharge exciters, igniter plugs, inspection & maintenance) — and **Chapter 5, "Engine Starting Systems"** — read in full (introduction: recip vs turbine starting duty · inertia starters · direct cranking electric starters, large and small aircraft · starter limits · starting system maintenance and troubleshooting · gas turbine starters: the start sequence, cartridge/pneumatic, combustion and hydraulic starters · electric starting and starter-generators, undercurrent controller, troubleshooting · air turbine starters: anatomy, pressure-regulating & shutoff valve, maintenance, troubleshooting).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapters are in the Library (FAA-H-8083-32B) — study them there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC bank set for this sheet (PP-330 ×34, TC PP 33.0) is **all draft** (flashcard conversions of the owner's study decks awaiting in-app validation; same structural finding as waves 19–28). **N-1** — five bank items test standard course knowledge that is **not in Chapters 4–5** (the AC/DC classification of turbine ignition, the "starter circuit is unprotected" doctrine, the radial inward-flow half of the pneumatic-starter pair, the deck's "false start" definition, and the Time-Rite/carbon scenario) — see the confrontation report (SEM LASTRO ×5). This sheet does not teach them (fidelity law); the gaps are flagged, not filled. **N-2** — boundaries inside Chapter 4: this sheet teaches the chapter's **ignition** systems in full; the chapter's second half — DC generators as aircraft power sources, the PowerLink ECU's fuel-control side, EICAS, and the "Powerplant Electrical Systems" wiring practices — belongs to the electrical sheets (C10/V07) and to **P07**, which takes Chapter 4's electrical part per listing §6.3; generators appear here only where they touch starting (the starter-generator, Chapter 5). **N-3** — two confronted items are grounded in neighbouring chapters, not this one: afterfiring's mixture doctrine is Chapter 2 (PP-330-008, treated in wave 28) and the preignition definition is Chapter 1 (PP-330-009, reattributed in wave 25); no [P05] leg is proposed for either — traceability follows the chapter that grounds the tested fact.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | What an ignition system must do; the classifications (Ch. 4, "Reciprocating Engine Ignition Systems") | A | ✅ Covered |
| 2 | The magnetic circuit: full register, neutral, flux reversal (Ch. 4, "Magnetic Circuit") | A | ✅ Covered |
| 3 | The primary circuit, the condenser, and the E-gap (Ch. 4, "Primary Electrical Circuit") | A | ✅ Covered |
| 4 | Breaker assemblies and cams, incl. the compensated cam (Ch. 4, "Breaker Assemblies") | A | ✅ Covered |
| 5 | The secondary circuit and the distributor (Ch. 4, "Secondary Electrical Circuit") | A | ✅ Covered |
| 6 | Venting, flashover, carbon tracking; pressurized magnetos (Ch. 4, "Magneto & Distributor Venting") | A | ✅ Covered |
| 7 | The ignition harness and lead capacitance (Ch. 4, "Ignition Harness") | A | ✅ Covered |
| 8 | Ignition switches and the P-lead logic (Ch. 4, "Ignition Switches") | A | ✅ Covered |
| 9 | Single & dual magnetos; mounting systems (Ch. 4, "Single & Dual High-Tension System Magnetos" / "Magneto Mounting Systems") | A | ✅ Covered |
| 10 | The low-tension system: a transformer at each plug (Ch. 4, "High- & Low-Tension Magneto Systems") | A | ✅ Covered |
| 11 | FADEC (PowerLink) ignition: ECUs, coil packs, no manual timing (Ch. 4, "FADEC System Description" / "PowerLink Ignition System") | A | ✅ Covered |
| 12 | Why starting needs auxiliary ignition: the slow-cranking problem and the retard requirement (Ch. 4, "Auxiliary Ignition Units") | A | ✅ Covered |
| 13 | The booster coil: a spark maker of its own, the trailing finger (Ch. 4, "Booster Coil") | A | ✅ Covered |
| 14 | The impulse coupling: wind-up, release, and its failure modes (Ch. 4, "Impulse Coupling") | A | ✅ Covered |
| 15 | Shower of sparks: high-tension retard breaker + starting vibrator (Ch. 4, "High-Tension Retard Breaker Vibrator") | A | ✅ Covered |
| 16 | The low-tension retard breaker vibrator system (Ch. 4, "Low-Tension Retard Breaker Vibrator") | A | ✅ Covered |
| 17 | Spark plug construction: shell, insulator, electrodes (Ch. 4, "Spark Plugs") | A | ✅ Covered |
| 18 | Heat range and reach (Ch. 4, "Spark Plugs") | A | ✅ Covered |
| 19 | The four conditions of correct timing; early vs late (Ch. 4, "Reciprocating Engine Ignition System Maintenance & Inspection") | A | ✅ Covered |
| 20 | Timing devices: built-in marks, timing discs, piston position indicators, timing lights (Ch. 4, "Magneto-Ignition Timing Devices") | A | ✅ Covered |
| 21 | Internal timing (E-gap) on the bench (Ch. 4, "Checking the Internal Timing of a Magneto" / "High-Tension Magneto E-Gap Setting (Bench Timing)") | A | ✅ Covered |
| 22 | Timing the magneto to the engine; staggered timing (Ch. 4, "Timing the High-tension Magneto to the Engine") | A | ✅ Covered |
| 23 | Ignition system checks: the magneto check and the switch check (Ch. 4, "Performing Ignition System Checks" / "Ignition Switch Check") | A | ✅ Covered |
| 24 | Ignition lead inspection, testing and replacement; harness replacement (Ch. 4, "Maintenance & Inspection of Ignition Leads" / "Replacement of Ignition Harness") | A | ✅ Covered |
| 25 | Checking the induction vibrator: listen for the buzz (Ch. 4, "Checking Ignition Induction Vibrator Systems") | A | ✅ Covered |
| 26 | Spark plug fouling: carbon, oil, lead, graphite (Ch. 4, "Spark Plug Inspection & Maintenance") | A | ✅ Covered |
| 27 | Gap erosion, the resistor plug, removal and reconditioning (Ch. 4, idem) | A | ✅ Covered |
| 28 | Before installation: bushings, Heli-Coils, the five checks, the round wire gauge (Ch. 4, "Inspection Prior to Installation") | A | ✅ Covered |
| 29 | Spark plug installation and lead installation (Ch. 4, "Spark Plug Installation" / "Spark Plug Lead Installation") | A | ✅ Covered |
| 30 | Breaker point inspection: reading contact surfaces (Ch. 4, "Breaker Point Inspection") | A | ✅ Covered |
| 31 | Dielectric inspection, waxing, harness faults and leakage testing (Ch. 4, "Dielectric Inspection" / "Ignition Harness Maintenance" / "Harness Testing") | A | ✅ Covered |
| 32 | Turbine ignition: the capacitor-discharge system and the exciter cycle (Ch. 4, "Turbine Engine Ignition Systems") | A | ✅ Covered |
| 33 | Igniter plugs: annular vs constrained gap; the wide gap (Ch. 4, "Igniter Plugs") | A | ✅ Covered |
| 34 | Turbine ignition inspection & maintenance; the stored-energy rule (Ch. 4, "Turbine Ignition System Inspection & Maintenance") | A | ✅ Covered |
| 35 | What a starter must do: reciprocating vs turbine duty (Ch. 5, "Introduction") | A | ✅ Covered |
| 36 | Inertia starters: stored kinetic energy (Ch. 5, "Inertia Starters") | A | ✅ Covered |
| 37 | The direct-cranking electric starter (Ch. 5, "Direct Cranking Electric Starter") | A | ✅ Covered |
| 38 | The large-engine starter in depth: planetary gears, clutch pack, jaw action (Ch. 5, "Direct Cranking Electric Starting System for Large Reciprocating Engines") | A | ✅ Covered |
| 39 | Starter limits: the 1-minute rule (Ch. 5, idem) | A | ✅ Covered |
| 40 | Small-aircraft starting systems; maintenance and troubleshooting (Ch. 5, "Direct Cranking Electric Starting System for Small Aircraft" and following) | A | ✅ Covered |
| 41 | The turbine start sequence; hot and hung starts (Ch. 5, "Gas Turbine Engine Starters") | A | ✅ Covered |
| 42 | Other turbine starters: cartridge, impingement, combustion, hydraulic (Ch. 5, idem) | A | ✅ Covered |
| 43 | Starter-generators and the undercurrent controller (Ch. 5, "Electric Starting Systems & Starter Generator Starting System") | A | ✅ Covered |
| 44 | Air turbine starters: sources, anatomy, containment (Ch. 5, "Air Turbine Starters") | A | ✅ Covered |
| 45 | The pressure-regulating & shutoff valve; cutout; ATS maintenance and troubleshooting (Ch. 5, idem) | A | ✅ Covered |

---

## 2. The concepts

<details>
<summary><strong>2.1 — What an ignition system must do; the classifications</strong> (Ch. 4, "Reciprocating Engine Ignition Systems")</summary>

- Every ignition system must deliver a **high-tension spark** across the electrodes of each spark plug, in each cylinder, **in the correct firing order**, at a predetermined number of degrees **before top dead center** (TDC — the piston's highest position) on the compression stroke. The voltage must be high enough to arc the plug gap under **all** operating conditions.
- Two classifications: **magneto-ignition** systems and **electronic FADEC** systems. Magneto systems are further divided into **single** (one magneto; engines normally carry two singles) and **dual** (one rotating magnet feeding two complete magnetos in one housing).
- By voltage handling: **high-tension** systems carry high-voltage from the magneto all the way to the plug; **low-tension** systems generate low voltage and step it up at a transformer coil near each plug (unit 2.10).
- Very old antique aircraft used **battery ignition** — energy from a battery or generator instead of a magneto, like the automobiles of the time.

</details>

<details>
<summary><strong>2.2 — The magnetic circuit: full register, neutral, flux reversal</strong> (Ch. 4, "Magnetic Circuit")</summary>

- The **magneto** is a special engine-driven AC generator that uses a **permanent magnet** as its energy source. Its magnetic circuit is three parts: the rotating multi-pole permanent magnet, a soft iron **coil core**, and **pole shoes**.
- **Full register** = the magnet position where opposite poles align perfectly with the pole shoes: maximum flux through the coil core. Turn the magnet away and flux falls, because lines take a shorter path through the pole shoe ends.
- **Neutral position** = 45° past full register (four-pole magnet): one pole centred between the pole shoes, **all** flux short-circuited, **zero** flux through the core. Past neutral, flux builds again — in the **opposite direction**.
- One revolution of a four-pole magnet gives **four** positions of maximum flux, four of zero flux, and four flux reversals — a flux change every 90° of magnet travel.

</details>

<details>
<summary><strong>2.3 — The primary circuit, the condenser, and the E-gap</strong> (Ch. 4, "Primary Electrical Circuit")</summary>

- The primary circuit is a set of **breaker contact points**, a **condenser** (capacitor), and the **primary coil** — a few turns of heavy copper wire wound on the core, one end grounded to the core, the other to the ungrounded breaker point. The circuit is complete only while the points are **closed**.
- The condenser is wired **in parallel with the points**. It prevents **arcing** at the points as they open and **hastens the collapse** of the magnetic field around the primary coil.
- With the points closed, the rotating magnet induces current in the primary. That current makes its own field which, by **Lenz's law** (an induced current always opposes the change that induced it), **holds the flux high** in the core even as the magnet rotates past neutral.
- A few degrees past neutral, the core sits under extreme magnetic stress. That rotor position is the **E-gap position** (E = efficiency). Three events must coincide to fire a plug: **(1)** the magnet in E-gap position, **(2)** the breaker points **open**, **(3)** the distributor aligned with the right electrode.
- Opening the points at E-gap stops the primary current; the held field collapses and reverses suddenly; the very high rate of flux change cuts the secondary coil and induces the high-voltage pulse. Each spark is one peak discharge followed by small oscillations until the voltage can no longer sustain it.

</details>

<details>
<summary><strong>2.4 — Breaker assemblies and cams, incl. the compensated cam</strong> (Ch. 4, "Breaker Assemblies")</summary>

- Breaker points are made of an alloy that resists pitting and burning. Most are **pivotless**: one point movable on a leaf spring (insulated, connected to the primary coil), the other stationary and grounded, adjustable so the points open at the proper time.
- The **cam follower** is a Micarta block riding the cam on the leaf spring; a **felt oiler pad** under the spring lubricates the cam and prevents corrosion.
- The cam may be driven directly by the rotor shaft or through a gear train. Large radial engines use a **compensated cam** — one lobe per cylinder, ground at **unequal intervals** to compensate for the elliptical path of articulated connecting rods, which makes TDC vary from cylinder to cylinder. Compensated cams are marked with the engine series, master-rod locations, the timing lobe, direction of rotation, and the **E-gap specification in degrees past neutral**.
- A step cut across the compensated cam's face, aligned with scribed marks on the housing, puts the magnet exactly in E-gap position — the quick way to check and adjust the points.

</details>

<details>
<summary><strong>2.5 — The secondary circuit and the distributor</strong> (Ch. 4, "Secondary Electrical Circuit")</summary>

- The secondary circuit is the **secondary coil** (≈**13,000 turns** of fine insulated wire), the distributor rotor, the distributor block, the ignition lead, and the spark plug. Induced voltage rises with the number of turns — a high-tension magneto commonly generates up to **20,000 volts**.
- The **distributor** has a revolving part (rotor: disc, drum, or finger of non-conducting material with an embedded conductor) and a stationary part (block with terminals for the leads). The high-voltage arcs a small air gap from the rotor finger to the block electrode.
- The distributor rotates at **one-half crankshaft speed** on all four-stroke engines, so the block carries as many electrodes as cylinders served.
- Distributor numbers are the **magneto sparking order, not the cylinder numbers**: electrode "1" feeds the No. 1 cylinder, "2" the second cylinder *to fire*, and so on. Example: on a nine-cylinder radial (firing order 1-3-5-7-9-2-4-6-8), electrode 3 fires cylinder No. 5.

</details>

<details>
<summary><strong>2.6 — Venting, flashover, carbon tracking; pressurized magnetos</strong> (Ch. 4, "Magneto & Distributor Venting")</summary>

- Moisture is a good conductor. Absorbed into distributor blocks, fingers, or coil cases, it gives the high-voltage a stray path: it flashes across a wet insulating surface to ground, or to the wrong plug. That is **flashover**, and it causes misfiring — and can cause **pre-ignition**, which can damage the engine.
- Flashover burns dirt particles and leaves a fine pencil-like carbon line: **carbon tracking**. Once the track exists, the spark follows it to ground even when the moisture is gone, and the cylinder stops firing.
- Defences: coils, condensers, distributors and rotors are **waxed** so moisture stands in separate beads instead of forming a complete circuit; magnetos **cannot be hermetically sealed** (pressure and temperature change with altitude), so adequate **drains and ventilation** are the design answer; the circulating air also carries away corrosive **ozone** made by normal arcing at the distributor gap — and it must be **free of oil**, since even minute oil causes flashover and carbon tracking.
- At altitude, low air pressure makes flashover more likely (less dense air insulates less). Turbocharged, high-altitude engines therefore use **pressurized magnetos**: maintaining normal internal pressure keeps the spark where it belongs.

</details>

<details>
<summary><strong>2.7 — The ignition harness and lead capacitance</strong> (Ch. 4, "Ignition Harness")</summary>

- The **ignition harness** is one insulated lead per cylinder, from the distributor block to the spark plug. It does two jobs: it **conducts** the high-tension voltage, and its shielding **grounds the stray magnetic fields** around the leads, cutting radio interference.
- The magneto and its leads radiate uncontrolled waves over a wide frequency range; unshielded, they would act as antennas. The shield is a **metal mesh braid** over the whole lead length.
- **Capacitance** is the ability to store an electrostatic charge between two conductors separated by a dielectric (insulator). A shielded lead behaves as a capacitor: the magneto must supply enough energy to **charge the lead's capacitance and still fire the plug** — shielded leads need more primary current. The stored energy discharges across the plug gap after each firing.
- Reversing polarity during servicing — rotating plugs to new locations — **equalizes electrode wear**. A typical lead is a high-voltage centre conductor in silicone insulation, wrapped in the metal mesh, covered by a thin silicone rubber coating against heat, vibration, and weather. All-weather terminals come in ¾-inch and ⅝-inch barrels; the ¾-inch design's terminal seal keeps moisture out of the connection.
- Route and clamp leads to avoid **hot spots** on the exhaust and **vibration** points. On many older single-row radials with dual magnetos, the **right magneto fires the front plugs** and the **left fires the rear plugs**.

</details>

<details>
<summary><strong>2.8 — Ignition switches and the P-lead logic</strong> (Ch. 4, "Ignition Switches")</summary>

- The ignition switch is unlike every other aircraft switch: in the **OFF position it completes a circuit to ground** instead of opening one. One terminal connects to the primary circuit between the coil and the breaker points (that wire is the **P-lead**); the other goes to aircraft ground.
- Switch OFF (closed): primary current always has a path to ground **through the switch**, even when the points open. The primary current is never interrupted, there is no sudden flux collapse, and **no spark can be produced** — the points are as completely short-circuited as if removed.
- Switch ON (open): the switch has **no effect** on the primary circuit; the opening of the breaker points alone controls the collapse and the spark.
- Safety consequence, stated by the chapter's switch check (unit 2.23): if a P-lead is **open**, that magneto is **not shut off** even with the switch OFF — turning the propeller can start the engine and injure or kill. An open P-lead is a defect that must be corrected before flight.
- The ignition/starter (magneto) switch can also connect the starter solenoid, control a starting vibrator and retard points, and some have a **push-to-prime** feature that sprays extra fuel into the intake port during starting.

</details>

<details>
<summary><strong>2.9 — Single & dual magnetos; mounting systems</strong> (Ch. 4, "Single & Dual High-Tension System Magnetos" / "Magneto Mounting Systems")</summary>

- A **single** magneto packages distributor, breaker assembly, rotating magnet, and coil in one housing. A **dual** magneto puts two magnetos in one housing: **one rotating magnet and one cam are common** to two sets of breaker points and coils, with two separate distributor units.
- **Flange-mounted** magnetos bolt to the engine by a flange at the driven end of the shaft; **elongated slots** in the flange allow a limited adjustment range — that adjustment *is* the magneto-to-engine timing adjustment. Some designs add clamps on each side, with the same adjustment purpose.
- **Base-mounted** magnetos survive only on very old or antique engines.

</details>

<details>
<summary><strong>2.10 — The low-tension system: a transformer at each plug</strong> (Ch. 4, "High- & Low-Tension Magneto Systems")</summary>

- Why it exists: early high-tension systems leaked voltage to ground — insulation could not contain the high-voltage, especially at altitude, and radio shielding (at ground potential, close to the wires) made leakage worse.
- In the low-tension system the magneto generates **low voltage**, which flows to the primary of a **transformer coil located near each spark plug**; transformer action steps it up there, and only a **very short high-tension lead** connects transformer to plug.
- It virtually eliminates flashover in the distributor (a brush-type distributor removes the air gaps) and in the harness, and leakage is much reduced because most of the system carries low voltage. The short transformer-to-plug leads are still high-tension and fail the same way high-tension leads do.
- It has **limited use** in modern aircraft: modern materials and shielding solved the high-tension problem, and a coil for every spark plug costs more.

</details>

<details>
<summary><strong>2.11 — FADEC (PowerLink) ignition: ECUs, coil packs, no manual timing</strong> (Ch. 4, "FADEC System Description" / "PowerLink Ignition System")</summary>

- A FADEC is a solid-state digital electronic ignition **and** electronic sequential port fuel-injection system. It continuously monitors crankshaft speed, TDC position, manifold pressure, and induction air temperature, and adjusts mixture and **ignition timing** automatically for optimum performance at any power setting. FADEC engines need **neither magnetos nor manual mixture control**.
- The **ECU** (electronic control unit) is the heart: one ECU per **pair** of cylinders (ECU 1 → cylinders 1–2, ECU 2 → 3–4, ECU 3 → 5–6). Each ECU holds two independent microprocessor **control channels** — no shared electronics, separate power supplies — and each channel runs one cylinder. If a channel fails, its partner can run **both** cylinders as backup. Critical sensors are dually redundant, split across different ECUs.
- The ignition hardware sits on top of the ECU: **two coil packs** per ECU, each generating a high-voltage pulse for two spark plug towers — one tower fires a **positive** polarity pulse, the other **negative**. With two plugs per cylinder, a six-cylinder engine has 12 leads and 12 plugs; **both** channels must fire their coil packs for both plugs of a cylinder to fire on the compression stroke.
- Spark timing is set from crankshaft position and **varies** with engine load; spark energy varies with load too. Chapter's note, verbatim in effect: **engine ignition timing is established by the ECUs and cannot be manually adjusted.**
- The **low-voltage harness** is the signal bus tying ECUs, sensors, ignition switch, and power sources together; the **high-voltage harness** carries energy from the ECU spark towers to the plugs. In a loss of primary aircraft power, a **secondary power source (SPS)** keeps the controls running.

</details>

<details>
<summary><strong>2.12 — Why starting needs auxiliary ignition: the slow-cranking problem and the retard requirement</strong> (Ch. 4, "Auxiliary Ignition Units")</summary>

- Induced voltage grows with a stronger magnet, more coil turns, or **faster relative motion**. In a magneto, magnet strength and turns are fixed — so output depends on **how fast the magnet turns**.
- During cranking the magnet turns at about **80 rpm**: induced voltage is so low a spark may not jump the plug gap. An **auxiliary device** is therefore connected to the magneto to provide high ignition voltage for starting. Auxiliary units are ordinarily energized by the **battery** and connected to the **left magneto**.
- The second starting problem is timing: at cranking speed the spark must be **retarded** (moved back, later) or the charge fires while the piston is still rising and **kicks back** against normal rotation. Every auxiliary system has a method of retarding the spark during starting.
- The four types in the chapter: **booster coil** (older style), **starting vibrator** ("shower of sparks"), **impulse coupling**, and **electronic ignition systems**.

</details>

<details>
<summary><strong>2.13 — The booster coil: a spark maker of its own, the trailing finger</strong> (Ch. 4, "Booster Coil")</summary>

- Used mainly with older radial engines. The booster coil is a **separate** assembly — two coils on a soft iron core, contact points, and a condenser — that can generate a series of sparks **on its own**, without the magneto turning.
- How it buzzes: battery voltage (applied when the switch goes to START or the starter engages) flows through the closed points and primary coil; the magnetized core **attracts the movable point open**, breaking the circuit; the core loses magnetism, the spring closes the points, and the cycle repeats rapidly — a **pulsating DC** in the primary inducing high-voltage in the secondary, which has several times as many turns.
- Its condenser matters exactly as in a magneto: without it, the self-induced surge would arc across the points at every collapse, **burning and pitting** them and cutting the coil's output.
- Distribution problem: the regular distributor terminal is grounded through the magneto coils, so booster output needs its **own path** — a second electrode in the distributor rotor, the **trailing finger** (auxiliary electrode), which distributes only booster-coil output. It **trails** the main finger — and that trailing position is what retards the starting spark.

</details>

<details>
<summary><strong>2.14 — The impulse coupling: wind-up, release, and its failure modes</strong> (Ch. 4, "Impulse Coupling")</summary>

- Fitted to one magneto (generally the **left**) on many opposed engines. Parts: cam and **flyweight** assembly, a **spring**, and the body assembly. The magneto is flexibly connected to the engine **through the spring**.
- At cranking speed the flyweight catches on a **stop pin** and the magneto is held while the engine keeps turning and **winds the spring**. When the piston nears TDC, the flyweight contacts the coupling body and is **released**; the spring snaps the magnet around in a quick twist — equivalent to high-speed rotation — producing **one intense spark**. Two functions, then: spin the magnet fast enough for a good spark, and **retard** the spark during starting.
- Once the engine runs and the magneto makes sufficient current on its own, centrifugal force throws the flyweights **outward**; they no longer touch the stop pins, the coupling becomes a **solid unit**, and timing returns to the normal running position. You can identify an impulse coupling by the **sharp clicking noise** as the crankshaft is turned at cranking speed past top center on each cylinder.
- Failure modes the chapter names: flyweights **magnetized** so they don't engage the stop pins; **congealed oil or sludge** in cold weather doing the same — either way, **no starting spark**; and wear — inspect and maintain per the manufacturer. Structural disadvantage: only **one spark per firing cycle**, a real handicap in adverse starting conditions. It remains in wide use anyway.

</details>

<details>
<summary><strong>2.15 — Shower of sparks: high-tension retard breaker + starting vibrator</strong> (Ch. 4, "High-Tension Retard Breaker Vibrator")</summary>

- The **starting vibrator** does not make high-voltage itself. It converts battery DC into **pulsating DC** and delivers it to the **primary coil of the magneto**: vibrator points buzz open and closed many times per second (audible buzz), and each interruption induces a voltage in the magneto secondary — a rapid succession of voltages = a **shower of sparks** at the selected plug.
- The partner part is the **retard breaker magneto**: a second set of breaker points, the **retard points**, timed to open at the **retarded** firing position. During starting, current flows to ground through both main and retard points; when the main points open at the normal advance position, current still grounds through the retard points; only when the **retard points open** is the primary unshorted, and the vibrator's surges fire the plug — retarded, many times over.
- In the typical circuit, a relay also **grounds the right magneto** during starting, keeping it inoperative; when the starter switch is released, the vibrator and retard circuits die, the right magneto's ground is removed, and both magnetos fire at the normal advanced position.
- The system replaces the impulse coupling on many four- and six-cylinder light-aircraft engines and adapts to many helicopter ignition systems.

</details>

<details>
<summary><strong>2.16 — The low-tension retard breaker vibrator system</strong> (Ch. 4, "Low-Tension Retard Breaker Vibrator")</summary>

- Same shower-of-sparks logic in a low-tension architecture, in limited use on light aircraft: retard breaker magneto + single breaker magneto + starting vibrator + **transformer coils** + combined starter/ignition switch.
- The vibrator's interrupted surges flow through the main and retard breaker points to ground; when both are open, the surge must flow through the transformer primary, and the collapsing field induces the high-voltage in the transformer secondary that fires the plug.
- After the engine fires and the starter switch is released, the vibrator and retard circuits de-energize; the ignition switch goes to BOTH and the second magneto operates in time with the first.

</details>

<details>
<summary><strong>2.17 — Spark plug construction: shell, insulator, electrodes</strong> (Ch. 4, "Spark Plugs")</summary>

- The plug's function: conduct a short impulse of high-voltage current **through the wall of the combustion chamber** and provide an air gap inside it across which the spark ignites the charge.
- The duty is extreme: at 2,100 rpm one plug fires about **17 sparks per second**, at temperatures over **3,000 °F**, gas pressures up to **2,000 psi**, and electrical pressure up to **20,000 volts** — and the engine loses power if a single spark fails to occur correctly.
- Three main components: the **electrode**, the **insulator**, and the **outer shell**. The steel shell is threaded into the cylinder; close-tolerance threads and a **copper gasket** seal cylinder pressure; inner seals between shell and insulator keep pressure from escaping through the plug.
- The **insulator** (aluminum oxide ceramic: excellent dielectric strength, mechanical strength, thermal conductivity) insulates the centre electrode **and** conducts heat from its nose to the cylinder. One end of the centre electrode faces the combustion chamber; the other is threaded for the ignition lead. **All-weather** plugs seal the lead connection waterproof.
- Electrodes: **massive** (nickel-base alloy — lower melting point, more corrosion-susceptible, cheaper, shorter life) vs **fine wire** (iridium/platinum — very high melting point, precious metal, costlier, longer life, better performance). Fine wire is more effective because a massive electrode shields its own spark from part of the mixture, giving uneven ignition; iridium also permits a **larger gap** and a more intense spark. Any gap is vulnerable to **erosion**, and to the electrode material's melting point.

</details>

<details>
<summary><strong>2.18 — Heat range and reach</strong> (Ch. 4, "Spark Plugs")</summary>

- **Heat range** = the plug's ability to transfer combustion heat to the cylinder head. The plug must run **hot enough to burn off carbon deposits** (a plug that no longer sparks because deposits bridge it is **fouled**) yet **cool enough to avoid pre-ignition** — glowing electrodes acting like a glow plug and firing the mixture early.
- The principal factor is the **length of the insulator nose**: **hot plugs** have a long nose = a long heat-transfer path; **cold plugs** have a short insulator = rapid heat transfer to the head. High-compression engines tend to use **colder** plugs; low-compression engines, **hotter** ones. The choice also depends on the degree of supercharging and how the engine is operated — and it is made by the **engine manufacturer** after extensive tests: use the approved plug for the engine.
- **Reach** = the length of the threaded portion inserted into the cylinder's spark plug bushing; it puts the electrode end in the best position for ignition. Wrong reach is dangerous both ways: too long and the plug can **strike a piston or valve**, or exposed threads collect carbon (hard removal, and a pre-ignition source); seizure and improper combustion follow wrong reach generally.

</details>

<details>
<summary><strong>2.19 — The four conditions of correct timing; early vs late</strong> (Ch. 4, "Reciprocating Engine Ignition System Maintenance & Inspection")</summary>

- Ignition timing is in synchronization only when four conditions occur **at the same instant**: **(1)** the No. 1 piston is a prescribed number of degrees **before TDC on the compression stroke**; **(2)** the magneto's rotating magnet is in the **E-gap position**; **(3)** the breaker points are **just opening** on the No. 1 cam lobe; **(4)** the distributor finger is aligned with the electrode serving the **No. 1 cylinder**.
- **Early** timing (spark before the optimum position): the rising piston is opposed by the full force of combustion — loss of power, overheating, possible detonation and pre-ignition.
- **Late** timing: not enough time to consume the charge, combustion is incomplete — loss of power and a greater throttle opening needed for the same propeller load.
- The common irregularity-maker is **moisture**: it enters through cracks or loose covers, or condenses when the system "breathes" during pressure readjustment as the engine cools. Engine heat usually evaporates it; when it accumulates, magneto output falls (shorted to ground) up to total loss by flashover and carbon tracking — worst during **starting and ground operation**, almost never in flight.
- Diagnostic humility from the chapter: plugs are often blamed when the real fault is carburetion, fuel distribution, valve overlap, a leaking primer, or poor idle settings — a plug change may mask it briefly, and the trouble returns.

</details>

<details>
<summary><strong>2.20 — Timing devices: built-in marks, timing discs, piston position indicators, timing lights</strong> (Ch. 4, "Magneto-Ignition Timing Devices")</summary>

- **Built-in reference marks** vary by manufacturer: on the starter gear hub, on the propeller flange edge (the **TC mark** aligns with the crankcase split line at No. 1 TDC; other marks give degrees before top center), on the reduction drive gear, or on a crankshaft flange behind a plug. Sight **straight across** the pointer — an angle introduces error — and always finish positioning **in the direction of rotation**, because gear backlash varies and timing taken against rotation reads wrong.
- **Timing discs** mount temporarily on the crankshaft flange: a plate graduated in **crankshaft degrees** with a pointer — the standard bench/field tool for measuring rotation in degrees.
- **Piston position indicators** reference everything to **top dead center** — not "top center". Around top center there is a **no-travel zone** (the crankshaft can swing about 8° in the chapter's exaggerated figure while the piston does not move) because crankpin, journal and piston pin are nearly in line; TDC is the **centre** of that zone, where a straight line passes through crankshaft journal, crankpin, and piston pin — the only piston position from which all others are referenced.
- **Timing lights** show the exact instant the points open: two lights, three leads (the black centre lead is ground; the other two go to the two magnetos' primary leads). In the common type, points **closed** → current flows through the points, lights stay off; points **open** → current flows through the light's transformers, lights **glow** (some models work in reverse). Weak batteries give erroneous readings.

</details>

<details>
<summary><strong>2.21 — Internal timing (E-gap) on the bench</strong> (Ch. 4, "Checking the Internal Timing of a Magneto" / "High-Tension Magneto E-Gap Setting (Bench Timing)")</summary>

- **Internal timing** comes first, magneto off the engine: for each model the manufacturer fixes how many degrees beyond neutral the rotor pole must be for the **strongest spark** at point separation — the **E-gap angle**, which varies by model.
- Three ways to find E-gap: a **step cut on the breaker cam** aligned with housing marks; a **timing mark aligned with a pointed chamfered tooth**; or a **timing pin** inserted with **red marks aligned through a vent hole**. In every method, the points should **just begin to open** with the rotor in that position.
- Bench example (S-200, no breaker-compartment marks): remove the timing plug, centre the painted chamfered tooth in the window, back the magnet a few degrees into **neutral** (magnetism holds it there); fit the timing kit, pointer at zero; connect a timing light across the main points and rotate the magnet **10°** — the E-gap position — where the main points must be adjusted to open; then measure point clearance at the cam high point: **0.018 in ± 0.006 in**. If clearance is out of limits, adjust and **recheck the opening timing**; if the points cannot be adjusted to open at the right time, **replace them**.

</details>

<details>
<summary><strong>2.22 — Timing the magneto to the engine; staggered timing</strong> (Ch. 4, "Timing the High-tension Magneto to the Engine")</summary>

- Two factors: the magneto's **internal timing** must be correct (maximum potential voltage), and the **engine crankshaft position** at which the spark occurs. The engine is timed on the **No. 1 cylinder, compression stroke**.
- Procedure in outline: set the magneto internally and to fire No. 1; remove the most accessible No. 1 plug and pull the propeller through in the direction of rotation, thumb over the plug hole until compression is felt; set the crankshaft at the prescribed degrees before **true** TDC using the engine's marks, final movement stopped **in the direction of normal rotation**; install the magneto **mid-slot** in its flange (leaving fine adjustment both ways), drive held in the No. 1 firing position.
- Attach timing lights to both magnetos; tap the magneto in its slots until its points **just open**; tighten the nuts only after the check; then verify by moving the propeller one blade **against** rotation and bringing it back in the direction of rotation to the timing position — the lights for **both** sets of points must come on **within the prescribed position**. If the slots don't allow enough movement, pull the magneto out, turn the drive shaft, reinstall, and repeat.
- When both sets of points open at the same instant, magneto-to-engine timing exists and all phases are synchronized. Some early engines used **staggered timing** — magnetos firing at different degrees before TDC; each is then timed separately, and the plug **nearest the exhaust valve fires first**.

</details>

<details>
<summary><strong>2.23 — Ignition system checks: the magneto check and the switch check</strong> (Ch. 4, "Performing Ignition System Checks" / "Ignition Switch Check")</summary>

- The **magneto check** is part of the pre-flight run-up and tests magnetos, **harness, and plugs together**. At the specified rpm, stabilized: switch to RIGHT, note the drop; back to BOTH until rpm stabilizes; switch to LEFT, note the drop; back to BOTH. The drop should be **even for both magnetos, generally 25–75 rpm each** (always use the aircraft manual's figures). The drop exists because one magneto's combustion is less efficient than two firing together.
- Excessive drop on **both** = system trouble; on **one only** = run on that magneto to isolate and correct.
- The **ignition switch check** (before shutdown) verifies every magneto ground (P-) lead actually grounds. At **700 rpm** (or the lowest the installation allows), switch momentarily to OFF: the engine should **completely quit firing**. After a **200–300 rpm drop**, return to BOTH **as rapidly as possible** — linger and raw fuel loads the cylinders and exhaust, risking afterfire/backfire on return; if the engine stops completely, leave the switch OFF, put the mixture in idle cutoff, and let it sit before restarting.
- If the engine **does not cease firing** in OFF, a **P-lead is open** — one or more magnetos are live with the switch off. Turning that propeller can start the engine and kill. Correct it before flight.

</details>

<details>
<summary><strong>2.24 — Ignition lead inspection, testing and replacement; harness replacement</strong> (Ch. 4, "Maintenance & Inspection of Ignition Leads" / "Replacement of Ignition Harness")</summary>

- Lead inspection is **visual + electrical**. Visual: cover for cracks, abrasions, mutilated braid; overheating near exhaust stacks; contact and compression springs for damage; sleeves for cracks or carbon tracking; coupling-nut threads.
- Electrical: **continuity** with a high-tension lead tester (black lead to the contact spring, red to the eyelet — the lamp must light), and **insulation resistance** (red/high-voltage lead to the spring, black to the ferrule, press-to-test: lamp flashes **and** gap fires together). Lamp flashes but gap does **not** fire = the impulse leaked through the lead = **defective lead, replace**.
- Localize before replacing: if the leak stops when the elbow is removed and the lead pulled slightly out of the manifold, cut away the defective end portion and reinstall the elbow, seal, and terminal ("cigarette"). Avoid bends when installing leads — weak points develop in the insulation. If the lead is too short or the leak is inside the harness, replace the single lead (the chapter gives the full 8-step pull-through procedure, ending with cylinder markers and the piercing screw).
- Replace a **complete harness** only when the manifold shielding is damaged or the number of defective leads makes it practical; replace a cast-filled harness only for leakage in the cast-filled portion — and only after **extensive harness tests** before condemning a harness for an engine malfunction. During harness installation, each lead is continuity-checked and identified by its band **before** cutting to length, with surplus wire forced back into the manifold for future repairs.

</details>

<details>
<summary><strong>2.25 — Checking the induction vibrator: listen for the buzz</strong> (Ch. 4, "Checking Ignition Induction Vibrator Systems")</summary>

- Safe setup first: mixture in **idle cutoff**, fuel shutoff valve and booster pump **off**. The vibrator buzzes whenever the **battery switch** is on, ignition switch on or off — so leave the ignition switch **off** during the check.
- Engage the starter path (engage-mesh switch on inertia/combination starters; the start switch on direct-cranking, propeller clear). An assistant close to the vibrator listens: an **audible buzzing** with the starter engaged or cranked = the induction vibrator is operating properly.

</details>

<details>
<summary><strong>2.26 — Spark plug fouling: carbon, oil, lead, graphite</strong> (Ch. 4, "Spark Plug Inspection & Maintenance")</summary>

- A plug is **fouled** when deposits stop the spark from bridging the gap, completely or intermittently. Four fouling families:
- **Carbon (fuel) fouling** — mixtures **too rich** to burn, or so lean they misfire intermittently; every misfire collects raw fuel and oil on the electrodes and nose. Almost invariably traced to **improper idle mixture**, a **leaking primer**, or carburetor malfunction in the idle range. Signatures: soot/black smoke from the exhaust and an rpm **increase** when the idle mixture is leaned to best power. At higher speeds the soot is swept out — the problem lives at idle.
- **Oil fouling** — oil drawn past piston rings, valve guides, and impeller shaft seals; at low speed it combines with soot into a solid that shorts the plug. Used oil holds conductive carbon particles in suspension, so an oil-filled plug passes the impulse **through the oil** from electrode to electrode with no spark — the cylinder fires only at higher rpm, when airflow clears the oil and the engine runs clean with white fumes.
- **Lead fouling** — lead oxide from leaded fuel deposits on plugs and chamber walls; the deposits are **conductors at high temperature** (misfiring) and insulators when cold — either way the plug stops working normally. **Ethylene dibromide** is added as a scavenger to combine with the lead. Worst setting: **cruising with lean mixtures** (low CHT, excess oxygen to unite with lead). Cure before complete fouling: **thermal shock** — a sharp temperature rise (about 1 minute at full takeoff power, throttle advanced **slowly**, prop in low pitch) or a sudden rich cooling — the deposits expand/contract at a different rate than the metal, chip off, and are scavenged or burned.
- **Graphite fouling** — the technician's own fault: careless, excessive **antiseize compound** flowing over the electrodes and shorting them (graphite conducts). Keep smeared fingers, towels, and brushes off everything but the threads — and **never apply it to the first set of threads**.

</details>

<details>
<summary><strong>2.27 — Gap erosion, the resistor plug, removal and reconditioning</strong> (Ch. 4, idem)</summary>

- **Gap erosion:** every spark carries metal from one electrode and deposits part on the other; the rest blows into the chamber. As the gap widens, the resistance the spark must jump rises — and cylinder pressure raises it further, worst at **takeoff and sudden acceleration**. Consequences of wide gaps: the magneto must produce higher voltage, weak insulation points break down (flashover, carbon tracking, misfiring), and the magneto's **coming-in speed rises — hard starting**.
- Mitigation built into modern plugs: a **hermetically sealed resistor** in the centre electrode cuts the peak current at firing, reducing electrode disintegration; massive electrodes use **tungsten or nickel alloy**, fine wires iridium/platinum plating.
- **Removal discipline:** plugs are fragile — handle individually, store in a **drilled tray** (which also identifies each plug's cylinder and rotation). **A dropped plug is discarded** — impact makes invisible insulator cracks. Disconnect the lead pulling **straight out** along the plug's centreline (side load breaks the barrel insulator; twist a stuck neoprene collar like a nut). Break the plug loose knowing combustion carbon in the lower threads makes initial torque high and loads the shell in shear; keep the socket aligned with the free hand.
- **Reconditioning sequence:** visual inspection first (threads, barrel corrosion/nicks/cracks, firing end for insulator cracks/chips and electrode wear, hex condition) → degrease with petroleum solvent (**never soak**; keep solvent out of the shielding barrel) → vibrator cleaner for lead deposits → abrasive blast while rotating the plug → thorough air blast → barrel insulators wiped with solvent/wood alcohol swab → firing-end inspection under light and magnifier → set the gap with a **round** thickness gauge → **pressure test** on the cleaner-tester (high-voltage fired across the gap under air pressure simulating cylinder pressure); good firing pattern = back to the tray, ready to install.

</details>

<details>
<summary><strong>2.28 — Before installation: bushings, Heli-Coils, the five checks, the round wire gauge</strong> (Ch. 4, "Inspection Prior to Installation")</summary>

- Clean the cylinder's plug bushings first: brass/stainless bushings with a **cleanout tap** whose flutes are filled with clean grease (so removed carbon can't fall into the cylinder), started by hand, full cutting thread to the bottom of the bushing. A bushing found loose, loosened, cross-threaded, or seriously damaged = **replace the cylinder**.
- **Heli-Coil inserts** are cleaned differently: a round wire brush slightly larger than the hole, rotated carefully, never removing gasket-seat material (that would change heat range and leak combustion). **Never clean a Heli-Coil with a cleaning tap** — permanent damage. Wipe the gasket seating surface clean so no dirt reaches the electrodes at installation.
- The five pre-installation checks on every new/reconditioned plug: **(1)** approved type per the manufacturer's instructions; **(2)** no rust-preventive compound on exterior, core insulator, or inside the barrel (wash and dry-air blast if present); **(3)** both ends free of nicked/cracked threads and insulator cracks; **(4)** inside of the shielding barrel free of cracks, and the centre-electrode contact free of rust/foreign material; **(5)** a **new gasket** (a thermocouple gasket is used **without** an additional gasket).
- Check the gap with a **round wire** thickness gauge, inserted parallel to the centre electrode's centreline: a flat gauge reads wrong because massive ground electrodes are contoured to the round centre electrode, and a tilted wire gauge reads wrong too. Do not install a plug whose gap is outside the specified range.

</details>

<details>
<summary><strong>2.29 — Spark plug installation and lead installation</strong> (Ch. 4, "Spark Plug Installation" / "Spark Plug Lead Installation")</summary>

- Antiseize: stir the graphite-base compound, coat only the **first two or three threads** from the electrode end, and keep it off the electrodes and the plug nose — graphite conducts and causes **permanent fouling**.
- Start the plug **by hand, no wrench**, until it seats on the gasket. Screwing in easily by fingers = clean threads, and only a little torque is then needed to crush the gasket into a gastight seal. High installation torque = dirty or damaged threads — and excess torque **stretches the shell**, opening the seal between shell and core insulator (loss of gas tightness, insulator damage, breakage at the next removal). Finish with a **torque wrench to the specified torque**.
- Lead installation: wipe the terminal sleeve and integral seal with a cloth moistened with **acetone** or approved solvent; inspect for cracks and scratches (replace a damaged or heavily stained sleeve); some manufacturers fill the contact-spring space with insulating compound against moisture — others have discontinued it; follow the maker. Tighten the coupling elbow nut with the proper tool, and **never** check tightness by twisting the elbow body.
- After all plugs are installed, torqued, and leads fitted: start the engine and perform a **complete ignition system operational check**.

</details>

<details>
<summary><strong>2.30 — Breaker point inspection: reading contact surfaces</strong> (Ch. 4, "Breaker Point Inspection")</summary>

- Periodic magneto inspection is essentially **breaker point + dielectric** inspection. First the cam: press a thumbnail on the follower's **felt oiler pad** — oil on the thumbnail = enough; if dry, **one drop** of light engine oil on the bottom pad and one on the top, 15 minutes to absorb, blot the excess. Keep the breaker compartment free of oil, grease, and solvents — they collect the dirt that fouls good points.
- Cleaning discipline: swab oily/gummy contacts with a pipe cleaner in acetone; to clean or inspect the mating surfaces, spread the points **no more than 1/16 inch**, force applied at the outer end of the mainspring — spread wider and the mainspring takes a **permanent set**, losing closing tension so the points **bounce or float** and the induction buildup fails.
- Reading the surfaces: **normal** = dull gray, sandblasted, almost rough, with slight smooth irregularities — worn in and mated, best possible contact, **not** cause for replacement. Well-defined **peaks** above the surface (with a matching pit eating into the platinum pad) = replace the assembly.
- The fault gallery: **frosting** (coarse, crystalline, black and sooty) = an **open-circuited condenser** — the arc at every opening oxidizes and erodes the platinum (do not confuse with the fine-grained silvery frost of healthy points); **pitting** (minute pocks to a burned crater, smoky) = **dirt and impurities** on the surfaces; **buildup** (a mound transferred from one point to the other, no burning) = excessive spring tension/slow break, a poor condenser, or a loose primary connection; **oily points** (smoked, smudged, no irregularities) = excess cam lubrication or oil vapours entering through the ventilator. Excessive pitting, buildup, or oil contamination = new breaker assembly.

</details>

<details>
<summary><strong>2.31 — Dielectric inspection, waxing, harness faults and leakage testing</strong> (Ch. 4, "Dielectric Inspection" / "Ignition Harness Maintenance" / "Harness Testing")</summary>

- **Dielectric inspection** is a visual check of coil cases, condensers, distributor rotor and blocks for cleanliness and cracks; any trace of **carbon tracking** means cleaning and possibly re-waxing. Dielectric parts are **wax-coated** when new and at overhaul — wax resists moisture absorption, carbon tracking, and acid deposits. Clean with a lint-free cloth in **acetone** only (other solvents damage the protective coating); **never dip, submerge, or saturate** a condenser part — solution seeps in and shorts the plates. Hairline carbon tracks: immerse in approved solvent, scrub with a stiff bristle brush, dry, re-wax.
- Why one dead plug matters beyond its cylinder: with only one plug firing, the charge burns **slower**, peak pressure arrives **later** in the power stroke — power loss, and worse, the longer burning **overheats** the cylinder toward detonation, pre-ignition, and permanent damage.
- **Harness faults** (the chapter's four cross-sections): **A** — conductor shorted to another conductor (misfiring into a low-pressure cylinder); **B** — insulation scuffed through (leakage; the plug may be lost at takeoff manifold pressure); **C** — condensation pooled in the manifold's low point (flashover leaves a carbon track that keeps flashing over at high manifold pressure even after the moisture evaporates); **D** — a flaw or weak spot aggravated by moisture, carbon track in direct contact with the shielding (flashover under all conditions). Moisture is the worst single factor; indications are misfiring or crossfiring, often intermittent and changing with manifold pressure or climate.
- **Harness testing** applies a definite voltage to each lead and measures leakage current to the grounded manifold with a very sensitive meter: new insulation leaks only a few **millionths of an ampere** under several thousand volts; aging raises leakage steadily until breakdown. Compare readings with known specifications.

</details>

<details>
<summary><strong>2.32 — Turbine ignition: the capacitor-discharge system and the exciter cycle</strong> (Ch. 4, "Turbine Engine Ignition Systems")</summary>

- Turbine ignition works **briefly** — during the start cycle — and needs **no timing** to an exact point in the cycle: it ignites the fuel in the combustor, then switches off. That short duty is why it is, as a rule, more trouble-free than reciprocating ignition. **Continuous ignition** (lower voltage/energy) covers flameout-prone conditions — takeoff, landing, abnormal and emergency situations — so a flameout can be relit.
- Most gas turbines use a **high-energy capacitor-type** system, fan-air cooled (important during extended continuous ignition). A typical system is **two identical independent units** on a common low-voltage DC source (battery, 115 AC, or the engine's permanent magnet generator): two exciters, two transformers, two intermediate leads, two high-tension leads, **two igniter plugs** — a dual system as a safety factor.
- Why so much energy: at altitude's low temperatures the fuel must still ignite reliably under widely varying pressure, temperature, vaporization, and input voltage — so a **high-voltage arcs across a wide igniter gap** with high heat intensity.
- The classic exciter cycle: filtered DC input drives a motor turning a multilobe cam and a single-lobe cam; breaker points chopped by the multilobe cam feed an autotransformer whose pulses charge the **storage capacitor** through a rectifier, up to a maximum of approximately **4 joules** (1 joule per second = 1 watt). When the charge has built, the single-lobe cam closes the contactor; part of the charge fires the **triggering transformer**, whose high-voltage secondary **ionizes the igniter gap**; the storage capacitor then dumps the rest of its energy across the now-conductive gap. Same number of charging pulses before every discharge, whatever the supply voltage — spark rate varies with supply voltage, energy per spark does not. The discharge is concentrated in minimum time: a spark that can **blast carbon deposits and vaporize fuel globules**. The exciter is **hermetically sealed** — no altitude flashover inside, and shielded against radio interference.
- The **capacitor discharge exciter** variant stores energy in **two** storage capacitors in the exciter unit: at firing, the gap's resistance drops enough for the **larger** capacitor to discharge across it (high-voltage), followed by the second capacitor's **low-voltage, very high-energy** discharge — a spark of great heat intensity that ignites abnormal mixtures and **burns away foreign deposits** on the electrodes. A continuous series of sparks is produced until the engine starts; then power is cut.

</details>

<details>
<summary><strong>2.33 — Igniter plugs: annular vs constrained gap; the wide gap</strong> (Ch. 4, "Igniter Plugs")</summary>

- The igniter plug differs considerably from a spark plug: its electrode must withstand current of **much higher energy** (erosion is rapid, but the short operating periods minimize it), and its gap is **much larger** — because turbine operating pressures are **much lower**, the spark arcs more easily across the wider gap.
- **Fouling**, the spark plug's chronic problem, is **minimized by the heat of the high-intensity spark** itself.
- Firing-end families in the chapter's figure: high-voltage air surface gap, high-voltage surface gap, high-voltage recessed surface gap (all cleanable), and low-voltage shunted surface gap (**not** cleaned — deposits on its firing end are left alone at inspection).
- Two constructions: the **annular-gap** plug ("long reach") projects slightly into the combustion chamber liner for a more effective spark; the **constrained-gap** plug does **not** project into the liner and runs much cooler, because its spark arcs **beyond the face** of the liner.

</details>

<details>
<summary><strong>2.34 — Turbine ignition inspection & maintenance; the stored-energy rule</strong> (Ch. 4, "Turbine Ignition System Inspection & Maintenance")</summary>

- Maintenance is inspection, test, troubleshooting, removal, and installation — always per the applicable manufacturer. Inspection list: lead terminals (ceramic free of arcing, carbon tracking, cracks), grommet seals (no flashover/carbon tracking), wire insulation (flexible, no arcing through it), and the whole system for security of mounting, shorts, high-voltage arcing, and loose connections.
- Operation check: listen for the igniter's **snapping noise** as the starter turns the engine. (Removing an igniter and firing it on a start cycle is an alternative only when the maintenance manual suggests it.) **Caution, in the chapter's words: the high energy level and voltage of turbine ignition can cause injury or death.**
- Lead procedure highlights: disconnect the low-voltage primary lead from the exciter and **wait at least one minute** for stored energy to dissipate before disconnecting the high-voltage cable from the igniter; **ground the system** to discharge any stored charge before removing leads; clean leads only with approved **dry** cleaning solvent; continuity-check every lead.
- Igniter procedure highlights: do **not** remove deposits from the firing end of **low-voltage** igniters (high-voltage igniters may be cleaned to aid inspection); replace plugs whose surface is **granular, chipped, or damaged**, and dirty or carbonized plugs; check **fretting** of the shank and the clearance between chamber liner and plug; torque to the manufacturer's specification and **safety wire**.

</details>

<details>
<summary><strong>2.35 — What a starter must do: reciprocating vs turbine duty</strong> (Ch. 5, "Introduction")</summary>

- A **starter** is an electromechanical mechanism that develops large mechanical energy and applies it to the engine to rotate it. Almost all reciprocating engines use an electric motor geared to the engine; modern turbines use electric motors, **starter-generators**, and **air turbine starters** driven through reduction gears onto (generally) the **highest-pressure compressor**.
- **Reciprocating duty is short**: turn the engine at a relatively slow speed until it fires and turns on its own; then the starter disengages and does nothing until the next start.
- **Turbine duty is longer and critical**: the starter must accelerate the engine to a speed giving **enough airflow for fuel to be ignited**, then **keep assisting** until the engine reaches a **self-sustaining speed**. If it turns the engine to self-sustaining speed, the start succeeds.
- History in one paragraph: early low-powered engines were started by pulling the propeller through by hand — hard in cold weather with near-congealed oil, and the magneto gave a weak spark at hand-cranking speed, compensated by booster coils, induction vibrators, or impulse couplings (Chapter 4). Some small aircraft still **hand-prop**; most reciprocating starters today are **direct-cranking electric**, with a few older aircraft on inertia starters.

</details>

<details>
<summary><strong>2.36 — Inertia starters: stored kinetic energy</strong> (Ch. 5, "Inertia Starters")</summary>

- Three types: **hand**, **electric**, and **combination hand and electric**. All store **kinetic energy** (energy of motion) in a rapidly rotating **flywheel** during a slow energizing process — hand crank or small electric motor — while every moving part of the starter, flywheel included, comes up to speed.
- Only when fully energized is the starter **engaged (meshed)** to the crankshaft — by cable pulled manually or by an electrically energized meshing solenoid — and the flywheel's stored energy is transferred to the engine through **reduction gears and a torque overload release clutch**.
- The clutch (spring-loaded disks between flywheel and starter driving jaw) is the overload protection between the stored energy and the engine.

</details>

<details>
<summary><strong>2.37 — The direct-cranking electric starter</strong> (Ch. 5, "Direct Cranking Electric Starter")</summary>

- The most widely used starting system on all reciprocating engines: **instant and continual cranking** while energized. Three basic parts: an **electric motor**, **reduction gears**, and an **automatic engaging/disengaging mechanism** worked through an adjustable **torque overload release clutch**. Closing the starter solenoid cranks the engine directly.
- The starter motor is typically a **12- or 24-volt series-wound** motor developing **high starting torque**; torque passes through the reduction gears to the overload clutch, which actuates a helically splined shaft that drives the starter jaw **outward into engagement before the jaw begins to rotate**. After the engine reaches a predetermined speed, the starter **automatically disengages**.
- The main cables are heavy-duty: starter current runs from about **100 to 350 amperes** depending on the torque required. Solenoids with a remote control switch keep the heavy cables short — less weight, less voltage drop.

</details>

<details>
<summary><strong>2.38 — The large-engine starter in depth: planetary gears, clutch pack, jaw action</strong> (Ch. 5, "Direct Cranking Electric Starting System for Large Reciprocating Engines")</summary>

- Two assemblies bolted together: the **motor assembly** (armature end bell, pinion assembly, end bell, housing — the housing is also the magnetic yoke) and the **gear section**. The motor is a **nonreversible, series interpole** motor: speed varies **directly with applied voltage** and **inversely with load**.
- The gear train converts high speed/low torque into low speed/high torque: motor pinion → intermediate countershaft → internal gear (integral with the sun gear shaft) → **sun gear driving three planet gears** on a **planetary carrying arm**. The arm's inner splines mate with splines on the starter jaw, which slides fore and aft inside the arm to engage and disengage.
- The **clutch pack**: the planet gears also engage internal teeth on **six steel clutch plates**, interleaved with externally splined **bronze plates** keyed to the housing and held under spring pressure. Normally the steel plates are held stationary by bronze-plate friction; when engine torque exceeds the clutch setting, the steel plates **slip** against the bronze — this slip is what saves the engine and starter from the shock when the fast-spinning starter jaw first strikes the stationary engine jaw.
- The **jaw action**: a traveling nut inside the jaw rides **left-hand spiral splines** on the sun gear shaft extension, which turns **six times faster** than the jaw; rotation screws the nut — and with it the jaw, held by its spring against a conical clutch surface — outward its full travel of about **5/16 inch in roughly 12° of jaw rotation**. If the engine fails to start, the jaw does **not** retract (the mechanism provides no retracting force). When the engine fires, its jaw **overruns** the starter jaw; the sloping jaw teeth ramp the starter jaw back in against its spring; once the starter is de-energized and comes to rest, the small **return spring** throws the jaw fully retracted.
- Control wiring (typical): engine selector switch plus starter switch and **safety switch in series**, fed through a circuit breaker labelled "Starter, Primer, and Induction Vibrator"; closing the starter switch energizes the starter relay in the nacelle, which completes the power circuit from the master bus through the starter bus cable.

</details>

<details>
<summary><strong>2.39 — Starter limits: the 1-minute rule</strong> (Ch. 5, idem)</summary>

- All starting systems have **operating time limits** because of the high energy of cranking; exceeding them overheats and damages the starter.
- The chapter's numbers: after energizing for **1 minute**, allow at least **1 minute** of cooling; after a **second or subsequent** 1-minute cranking period, allow **5 minutes** of cooling.
- Small-aircraft starters have their own operational limits with cool-down times — observe them the same way.

</details>

<details>
<summary><strong>2.40 — Small-aircraft starting systems; maintenance and troubleshooting</strong> (Ch. 5, "Direct Cranking Electric Starting System for Small Aircraft" and following)</summary>

- Two engagement styles. **Manually engaged** (older small aircraft): a panel knob/handle pulls a flexible control; the starter lever shifts the drive pinion into engagement **and** closes the starter switch contacts; a return spring brings everything back when released; an **overrunning clutch** protects the pinion once the engine starts. The lever's travel is specified — the pinion must travel its proper distance **before** the adjustable stud contacts the switch.
- **Automatic (remote solenoid) systems**: push button or ignition key energizes a solenoid; initial motor rotation engages the starter through an **overrunning clutch in the starter adapter**, which uses **worm reduction gears** — as the worm gear turns the worm wheel, the **clutch spring tightens around the drum** of the starter shaft gear and torque passes to the crankshaft; when the engine turns on its own, the spring disengages. Other engines drive a **ring gear on the propeller hub**: the drive gear moves out as the motor energizes, spins the ring gear, and is spun back out of mesh by the running engine.
- Maintenance practices: replace brushes at about **one-half their original length**; brush spring tension firm against the commutator; brush leads unbroken, terminal screws tight. Clean a glazed/dirty commutator with **double-0 sandpaper or a brush seating stone** moved back and forth (no grooves) — **never emery paper or carborundum** (shorting action). Roughness, out-of-roundness, or high mica are reasons to **turn down** the commutator, undercutting the mica afterwards. Check the drive gear **and** ring gear for wear; connections for looseness and corrosion; housing mounting security.
- Troubleshooting pattern (the chapter's table): starter won't operate → master/starter switch circuits, lever adjustment, defective starter; motor runs but crankshaft doesn't turn → lever engaging the switch without engaging the pinion, defective overrunning clutch/drive, damaged pinion or crankshaft gear; starter drags → low battery, burned/dirty relay contacts, defective starter, dirty/worn commutator; starter excessively noisy → worn pinion, worn or broken crankshaft gear teeth.

</details>

<details>
<summary><strong>2.41 — The turbine start sequence; hot and hung starts</strong> (Ch. 5, "Gas Turbine Engine Starters")</summary>

- Gas turbine engines are started by rotating the **high-pressure compressor**; on dual-spool axial engines only the high-pressure spool is rotated by the starter. Torque supplied by the starter must exceed compressor inertia plus the compressor's friction loads.
- The sequence (the chapter's Figure 5-14) is fixed and the order matters: **starter** accelerates the compressor until airflow is established → **ignition on** → **fuel on** → **light-up** (shown by an **EGT rise**) → engine attains **self-accelerating speed** → **starter cuts out** and **ignition off** at their proper points → **idle rpm**. There must be sufficient airflow to support combustion **before** the mixture is ignited.
- Why the starter stays in after light-up: at low cranking speeds fuel flow is too low for the engine to accelerate alone. Cut assistance below the self-accelerating speed and the engine **fails to accelerate to idle or decelerates** — it cannot yet sustain rotation. The starter must assist **considerably above** the self-accelerating speed; cutting early risks a **hot start**, a **hung (false) start**, or both.

</details>

<details>
<summary><strong>2.42 — Other turbine starters: cartridge, impingement, combustion, hydraulic</strong> (Ch. 5, idem)</summary>

- **Air impingement**: jets of compressed air piped inside the compressor or turbine case, blasting directly onto the rotor blades to rotate them — used on some small engines.
- **Cartridge/pneumatic**: one starter works either as an ordinary air turbine starter (ground air or cross-bleed) or as a **cartridge starter**. The cartridge sits in a breech; electrically ignited, its gas drives hot-gas nozzles aimed at turbine buckets, exhausting overboard through a collector; a **relief valve** bypasses gas around the nozzles above a preset pressure, holding hot-gas pressure at the optimum level. Drive passes through an **overrunning sprag clutch**.
- **Air-fuel combustion starter**: burns Jet A with compressed air in its own turbine-driven power unit, with auxiliary fuel, air, and ignition systems; in most installations fully automatic — one switch fires it and accelerates the engine to cutoff speed.
- **Hydraulic** pumps and motors have started some smaller engines. Like combustion starters, these are **not often used on modern commercial aircraft** — the power demands of turning large turbofans are too high; electric and air turbine starters won.

</details>

<details>
<summary><strong>2.43 — Starter-generators and the undercurrent controller</strong> (Ch. 5, "Electric Starting Systems & Starter Generator Starting System")</summary>

- Turbine electric starting comes in two types: **direct cranking** (mostly small turbines — APUs, some small turboshafts) and **starter-generator** systems. The starter-generator is **permanently engaged** with the engine shaft through its drive gears — no disengaging mechanism — and after starting it switches to generating. One unit does both jobs: less weight and space, fewer spares.
- Construction: basically a **shunt generator with an additional heavy series winding**. Four field windings: the **series (C) field**, the **shunt field**, a **compensating field**, and an **interpole/commutating winding**. **Starting** uses the C field + compensating + commutating windings (all effectively in series with the source — the shunt field does no practical work while starting) and needs a source of about **24 volts and 1,500 peak amperes**. **Generating** uses the shunt + compensating + commutating windings, the shunt field in the normal voltage-control circuit; the compensating/commutating windings give almost sparkless commutation from no load to full load.
- The **undercurrent controller** (two relays: the **motor relay** controlling input to the starter, and the **undercurrent relay** controlling the motor relay) guarantees positive starting action and keeps the starter operating until the engine can sustain combustion. Sequence: engine master switch on (fuel valves and throttle relay energized, fuel pumps start); battery-and-start switch on closes **motor relay** (power to the starter), **ignition relay**, and **battery cutout relay** (disconnecting the battery, which the starter's heavy drain would damage); the start switch can then return to OFF while everything keeps running. As the engine accelerates, starter current falls; below **200 amperes** the undercurrent relay opens, de-energizing all three relay coils and ending the start. If the engine fails to reach speed, the **stop switch** breaks the circuit manually.
- Troubleshooting pattern (the chapter's table): engine does not rotate → low supply voltage, defective power/starter switches or relays, defective starter, or a **sheared drive shaft** in the component drive gearbox (diagnosed when the starter audibly rotates but the engine does not); starts but won't accelerate → insufficient starter terminal voltage (larger ground power unit or charge batteries); fails to start at idle throttle → defective ignition (listen for igniter operation; clean/replace igniters, exciters, or leads).

</details>

<details>
<summary><strong>2.44 — Air turbine starters: sources, anatomy, containment</strong> (Ch. 5, "Air Turbine Starters")</summary>

- The air turbine starter (ATS) trades air for torque: high starting torque from a small, lightweight unit — typically **one-fourth to one-half the weight** of an electric starter for the same engine, and capable of considerably **more torque**.
- Air supply: a **ground-operated air cart**, the **APU**, or a **cross-bleed** from an engine already running — **one source at a time**, around **30–50 psi**, with a normal limit minimum of about **30 psi** in the ducts for a complete start. Always check duct pressure before the attempt.
- Anatomy: an **axial-flow turbine** drives a coupling through a reduction gear train and clutch (rotor pinion, planet gears and carrier, **sprag clutch** assembly, output shaft, drive coupling). The sprag clutch engages the instant the rotor turns and **disengages as soon as the drive coupling turns faster than the rotor side**; the gear train then coasts to a halt while the output shaft keeps turning with the running engine.
- The turbine housing carries the rotor, the **rotor switch actuator**, and the nozzle vanes, plus a **containment ring** designed to dissipate blade-fragment energy and discharge fragments at low energy through the exhaust duct if the rotor fails from excessive overspeed. The transmission housing holds the reduction gears, clutch, and coupling — and a **reservoir of turbine oil** (the same oil as the engine, but **not circulated through it**), with a sight gauge, a filler port whose vent plug has a ball valve for venting the sump in flight, and a **magnetic drain plug** that attracts ferrous particles.
- Installation is built for line maintenance: a mounting adapter stays bolted to the engine pad, **quick-detach (QAD) clamps** join starter to adapter and inlet duct — disconnect the electrical line, loosen the clamps, disengage the coupling, and the starter is off.

</details>

<details>
<summary><strong>2.45 — The pressure-regulating & shutoff valve; cutout; ATS maintenance and troubleshooting</strong> (Ch. 5, idem)</summary>

- All starter air passes a combination **pressure-regulating and shutoff valve** (the bleed valve): it regulates the pressure of the starter's operating air and shuts the supply off when selected off. The downstream **start valve** is the final control of air into the starter.
- Inside the regulating valve: a **butterfly valve** whose shaft is turned by a **servo piston** working on a cam (the cam track's slope gives small initial travel and high initial torque, then more stable, slower opening). The control side is a feedback loop: a solenoid holds the **control crank** in the OFF position; energizing the starter switch lets the crank rotate open, the **pilot valve** admits upstream air to the servo piston, the butterfly opens, downstream pressure rises and is sensed back into a **bellows**, which works the control rod and pilot valve toward venting the servo — until air in through the restriction equals air bled out, and regulated pressure sits at its preset value in equilibrium.
- Inside the starter, the clutch that passes torque is an **overrunning** type: the inboard clutch gear, threaded on a helical screw, screws forward as it rotates and its jaw teeth engage the outboard gear; at **cutout speed the start valve closes**, air stops, the engine-driven outboard gear outruns the inboard gear, and the return spring disengages it so the rotor coasts to a halt.
- **Cutout switching:** the rotor switch actuator in the turbine rotor hub opens the **turbine switch** at cutout speed; that interrupts the electrical signal to the start valve, closing it and shutting off the air — the starter's overspeed/cutout protection chain.
- Normal maintenance: check the **oil level**, inspect the **magnetic chip detector/drain plug** for metal, check for leaks. Troubleshooting pattern (the chapter's table): no rotation → no air supply, open cutout switch, sheared drive coupling, internal discrepancy; won't reach cutoff speed → low air supply, cutout switch set improperly, valve regulating too low, internal malfunction; **will not cut off** → low air supply, rotor switch actuator set too high, cutout switch shorted; runs but engine doesn't turn → sheared coupling; metallic particles on the magnetic plug → small fuzzy particles are **normal wear**, chips/slivers mean internal difficulty (remove and replace); broken nozzle vanes → large foreign particles in the air supply (replace starter, check the supply filter).

</details>

---

## 3. Formulas and worked numbers

Every worked figure below is taken from Chapters 4–5 and was checked against the chapter text for this sheet.

| Formula / value | Where it belongs |
|---|---|
| Four-pole magnet: **4** maximum-flux positions, **4** zero-flux positions, **4** flux reversals per revolution; **neutral = 45°** past full register; flux reverses every **90°** of magnet travel | Ch. 4, "Magnetic Circuit" |
| Primary coil: a few turns of heavy wire; secondary coil ≈ **13,000 turns** of fine wire → output up to **20,000 volts** | Ch. 4, "Primary Electrical Circuit" / "Secondary Electrical Circuit" |
| Three events to fire a plug: magnet at **E-gap** + points **open** + distributor **aligned** | Ch. 4, "Primary Electrical Circuit" |
| Distributor speed = **½ crankshaft speed** (four-stroke); distributor numbers = **sparking order**, not cylinder numbers | Ch. 4, "Secondary Electrical Circuit" |
| Spark plug duty at 2,100 rpm: ≈ **17 sparks/second**, **> 3,000 °F**, up to **2,000 psi**, up to **20,000 volts** | Ch. 4, "Spark Plugs" |
| Cranking magneto speed ≈ **80 rpm** — why auxiliary ignition exists | Ch. 4, "Auxiliary Ignition Units" |
| Bench E-gap example (S-200): rotate **10°** from neutral to E-gap; point clearance at cam high point **0.018 in ± 0.006 in** | Ch. 4, "High-Tension Magneto E-Gap Setting (Bench Timing)" |
| Magneto check: drop **even** on both magnetos, generally **25–75 rpm** each | Ch. 4, "Performing Ignition System Checks" |
| Ignition switch check: at **700 rpm**, switch OFF momentarily; return to BOTH after a **200–300 rpm** drop, as rapidly as possible | Ch. 4, "Ignition Switch Check" |
| Breaker-point cleaning: spread points **≤ 1/16 in**, force at the outer end of the mainspring | Ch. 4, "Breaker Point Inspection" |
| Felt oiler pad: **1 drop** of light engine oil top + **1 drop** bottom; **15 minutes** to absorb | Ch. 4, "Breaker Point Inspection" |
| Turbine exciter: storage capacitor charges to a maximum of ≈ **4 joules**; 1 joule/second = 1 watt | Ch. 4, "Turbine Engine Ignition Systems" |
| Turbine ignition safety: disconnect exciter primary, wait **≥ 1 minute** before disconnecting the high-voltage igniter cable | Ch. 4, "Turbine Ignition System Inspection & Maintenance" |
| Direct-cranking starter current: ≈ **100–350 amperes**; motor 12/24 V series-wound | Ch. 5, "Direct Cranking Electric Starter" |
| Large starter jaw: full travel ≈ **5/16 in** in ≈ **12°** of jaw rotation; sun gear shaft turns **6×** jaw speed | Ch. 5, "Direct Cranking Electric Starting System for Large Reciprocating Engines" |
| Starter limits: **1 min** cranking → **≥ 1 min** cooling; second/subsequent 1 min → **5 min** cooling | Ch. 5, idem |
| Brush replacement: at ≈ **½ original length** | Ch. 5, "Reciprocating Engine Starting System Maintenance Practices" |
| Starter-generator starting supply: **24 volts, 1,500 peak amperes**; undercurrent relay opens below **200 amperes** | Ch. 5, "Electric Starting Systems & Starter Generator Starting System" |
| Air turbine starter supply: **30–50 psi**, normal minimum ≈ **30 psi**; ATS weight **¼–½** of an equivalent electric starter | Ch. 5, "Air Turbine Starters" |

---

## 4. One-screen summary

- A magneto is a permanent-magnet AC generator: rotating magnet + coil + relative motion. Flux peaks at **full register**, is zero at **neutral** (45° later), and the primary current **holds** the flux past neutral (Lenz) until the **E-gap** position, where the points open and the field's sudden collapse fires the plug through the ≈13,000-turn secondary.
- The **condenser** (parallel with the points) stops arcing and speeds the collapse; a dead condenser shows as **frosted, burned points**.
- The **distributor** turns at **half crankshaft speed** and its numbers are the **sparking order**, not cylinder numbers.
- The ignition switch turns the magneto off by **grounding** it: OFF = primary grounded through the P-lead. An **open P-lead = a live magneto with the switch off** — the chapter's deadliest defect.
- Moisture is the ignition system's everyday enemy: **flashover → carbon tracking → dead cylinder**; wax, vents, drains, and (at altitude) pressurization are the defences. Oil in the system causes the same failures.
- Starting defeats the magneto twice — too **slow** (≈80 rpm, weak spark) and too **advanced** (kickback). Auxiliary systems answer both: booster coil (own sparks, trailing finger), impulse coupling (wind-up snap, one spark, audible click), shower of sparks (vibrator + retard points, many retarded sparks).
- Spark plugs: hot = long nose, cold = short nose; **reach** is the threaded length; wrong reach can hit a piston. Fouling families: carbon (rich idle), oil (rings/guides/seals), lead (lean cruise; cure = thermal shock), graphite (your own antiseize). Eroded wide gaps raise the voltage demand and the coming-in speed — hard starting.
- Timing is four simultaneous conditions (No. 1 before TDC on compression · magnet at E-gap · points just opening · finger on No. 1). Internal (E-gap) first, then magneto-to-engine in the flange slots. Mag check drop: **25–75 rpm, even**. Switch check at 700 rpm: engine must **quit** in OFF.
- Turbine ignition is a **brief-duty, high-energy capacitor-discharge** system: dual exciters charge to ≈**4 joules** and dump through a triggering transformer into **wide-gap igniter plugs**; continuous ignition only for flameout-prone phases. Stored energy kills — wait a minute and ground before disconnecting.
- Starters: recip engines need a brief crank; turbines need assistance **past self-accelerating speed** or the start goes hot or hangs. Direct-cranking = series motor + reduction gears + overload clutch (100–350 A; limits 1 min/1 min/5 min). Starter-generator = permanently engaged, starts on its series C field (24 V, 1,500 peak A), generates on its shunt field. Air turbine starter = 30–50 psi air, sprag clutch, rotor-switch cutout, its own oil sump with a magnetic plug.

---

## 5. Application & exam traps

Built from the confronted bank's actual distractor patterns (see the confrontation report):

1. **E-gap is a position, not a gap.** The E-gap is the rotor position a few degrees **past neutral** where the points **have just opened** — not maximum point opening, not points closing, not cam mid-travel. Wrong E-gap = points opening at weak flux change = **low secondary voltage and a weak spark**, and correct external timing cannot compensate for it.
2. **The switch that turns off by connecting.** OFF grounds the primary through the **P-lead**; the P-lead carries no high-tension and supplies no battery power. Its failure mode is inverted: a **broken** P-lead leaves the magneto **live**.
3. **Distributor numbers ≠ cylinder numbers**, and the distributor turns at **half** crankshaft speed — not crankshaft speed, not magneto speed.
4. **Flashover's favourite cause in the chapter is moisture** — in the distributor block, helped by cracks and carbon tracks. "Cracked block" items and "moisture" items are the same failure family; oil contamination produces it too.
5. **Booster coil vs vibrator.** The booster coil **generates its own** high-voltage (buzzing points + its own secondary, trailing finger). The starting vibrator generates **nothing** — it only chops battery DC into the magneto's primary; the **magneto** makes the spark. The impulse coupling is **mechanical** — no battery at all.
6. **Retard is the point of every auxiliary system.** Each one both strengthens the starting spark **and retards it**; "advances the spark for starting" is always the inverted trap (kickback).
7. **One spark vs shower.** Impulse coupling = **one** spark per firing cycle (its known weakness). Shower of sparks = **many**. Booster coil = a **series** of its own sparks.
8. **Hot plug ≠ hot spark.** Heat range is about the **insulator nose length** and heat path to the head: long nose = hot plug = **low-compression** engines; short nose = cold plug = **high-compression** engines. And **reach** is thread length — too long can strike a piston or valve.
9. **Fouling signatures.** Rich idle → **carbon**; rings/guides → **oil**; lean cruise on leaded fuel → **lead** (cure: thermal shock); antiseize on the electrodes → **graphite** (technician-induced). Burned/pitted **breaker points** point at the **condenser**, not at the plugs.
10. **Mag check arithmetic.** Slight drop (25–75 rpm) on one magneto = **normal** (one plug per cylinder burns less efficiently). A **rise**, or the engine **stopping**, is not a normal mag check result. No drop at all on one side is its own defect signature — and the switch check (engine must quit in OFF) is the P-lead test.
11. **Turbine ignition is measured in joules**, is **capacitor-discharge**, and its high-voltage pulses are formed in the **triggering transformer** — not in the exciter's autotransformer (that one only charges the capacitor).
12. **Igniter gaps are wide because pressures are low** — the reverse of the reciprocating intuition. And igniters resist fouling because the high-energy spark **burns deposits off**, not because turbines run cleaner fuel.
13. **The starter's job ends at self-sustaining speed**, not at light-up and not at idle. Cutting it at first fire = hung start. The sequence is **starter → ignition → fuel**, confirmed by an **EGT rise**; EGT **over the limit** = hot start, abort.
14. **Series-wound = starting torque.** Direct-cranking starters use DC **series** motors precisely because torque is highest at low speed. Shunt motors are the generator-side answer (and the starter-generator's generating field), not the cranking answer.
15. **Starter-generators never disengage.** Permanently engaged by drive spline/gears — that is the whole design. "It disengages after start like a starter" describes the direct-cranking clutch, not the starter-generator.
16. **Air turbine starter air is low pressure, high volume** (30–50 psi from cart, APU, or cross-bleed) — not high-pressure bottle air; and the starter drives the **high-pressure spool** on a twin-spool engine, never the LP spool.
17. **The 1-minute rule is a starter limit, not a suggestion** — 1 minute cranking, 1 minute cooling, 5 minutes after the second attempt. Duty-cycle items that offer "crank until it starts" are traps.
18. **Never emery on a commutator** — double-0 sandpaper or a seating stone; emery and carborundum short. Brushes are renewed at **half** length, not at the wear limit.

---

## 6. Agency complements — what each curriculum does with this topic

- **TC (AME M):** Powerplant **33.0** (ignition and starting) in TP 14038E. The bank set is a draft conversion of the owner's study decks and is this pair of chapters' home set — magneto theory, timing, plug servicing, turbine ignition, and all three starter families. Three items routed here from the PP-310 deck (spark plug reach, E-gap effect, the Time-Rite scenario) were confronted in this wave; two of the three ground in Chapter 4, and two live starter-generator items from the E-rating set (AV-269) were confronted against Chapter 5. Two PP-330 items live in neighbouring chapters (mixture doctrine → Ch. 2/P04; preignition definition → Ch. 1/P01) and keep their traceability there.
- **FAA (AMP):** the same two workbook chapters are the AMP source for ignition and starting; the FAA bank carries its own ignition/starting sets — confronted in the FAA phase, listing §9.
- **ANAC:** GMP.05 (ignição) and GMP.06 (partida) cover the same ground in Portuguese; the ANAC sets are confronted in the ANAC phase (listing §9). ANAC's Aviônicos module also carries a starting/protection set (AVI.08) fed by these chapters' doctrine — likewise an ANAC-phase confrontation.
- **EASA:** no badge — Part-66 Appendix I map not yet imported (listing §2.3).

---

## 7. References & traceability

- **Fonte workbook: FAA-H-8083-32B, Chapter 4, "Engine Ignition & Electrical Systems"** (ignition portion) — read in full for this sheet (ignition requirements and classifications: magneto vs FADEC, single/dual, high/low tension, battery ignition · magneto principles: magnetic circuit with full register/neutral/flux reversal · primary circuit: breaker points, condenser, Lenz's law holding flux, E-gap, the three firing events · breaker assemblies: pivotless points, cam follower, felt oiler, compensated cam and its markings · secondary circuit: ≈13,000 turns, 20,000 V, distributor at half crankshaft speed, sparking order vs cylinder numbers · venting: moisture, flashover, carbon tracking, waxing, drains/ventilation, ozone, pressurized magnetos · ignition harness: shielding, capacitance, polarity reversal for even wear, all-weather terminals, routing · ignition switches: OFF = grounded primary, P-lead, ignition/starter switch functions · single & dual magnetos · flange/base mounting · low-tension system: brush distributor, transformer per plug, limited modern use · DC generator types and maintenance — *boundary, see flag N-2* · FADEC/PowerLink: ECU pairs and dual channels, coil packs with positive/negative towers, variable timing and energy, timing not manually adjustable, low/high-voltage harnesses, SPS · EICAS — *boundary, see flag N-2* · auxiliary ignition units: the 80 rpm problem, retard requirement, battery energization, left magneto · booster coil: self-generated sparks, condenser role, trailing finger · impulse coupling: wind-up and release, flyweight behaviour, click identification, magnetized/sludged flyweights, one-spark limitation · high-tension retard breaker vibrator: pulsating DC into the magneto primary, retard points logic, right magneto grounded during start · low-tension retard breaker vibrator: transformer-coil version · spark plugs: duty numbers, shell/insulator/electrode construction, massive vs fine wire, heat range (nose length), reach · ignition maintenance: the four timing conditions, early vs late, moisture/breathing, misdiagnosis warning · timing devices: built-in marks, timing discs, piston position indicators (TDC vs top center, no-travel zone), timing lights · internal timing: E-gap angle, three bench methods, S-200 procedure with 0.018 ± 0.006 in · timing to the engine: full procedure, staggered timing · ignition checks: magneto check 25–75 rpm, switch check at 700 rpm with the 200–300 rpm rule and the open P-lead warning · lead maintenance: visual + continuity + insulation tests, single-lead replacement, harness replacement · induction vibrator check · spark plug servicing: carbon/oil/lead/graphite fouling, thermal shock, gap erosion and the resistor plug, removal discipline and the dropped-plug rule, reconditioning sequence, bushing and Heli-Coil cleaning, the five pre-installation checks, round wire gauge, installation torque and shell stretching, lead installation · breaker point inspection: felt pad test, 1/16 in spread limit, contact surface reading (normal/frosting/pitting/buildup/oily) · dielectric inspection and waxing · harness faults A–D and leakage testing · turbine ignition: brief duty, continuous ignition, capacitor-discharge architecture, dual exciters, the ≈4-joule exciter cycle, triggering transformer, capacitor discharge exciter with two storage capacitors · igniter plugs: wide gap at low pressure, fouling resistance, annular vs constrained gap, firing-end families · turbine ignition maintenance: inspection list, snapping-noise check, the one-minute stored-energy rule, igniter replacement criteria) — and **Chapter 5, "Engine Starting Systems"** — read in full (introduction: starter defined, recip short duty vs turbine assist-to-self-sustaining duty, hand-propping history · inertia starters: hand/electric/combination, flywheel kinetic energy, overload release clutch · direct cranking: series-wound motor, 100–350 A, solenoid control · large-engine starter: series interpole motor, planetary gear section, steel/bronze clutch pack slip, traveling nut and jaw action (5/16 in in ≈12°, 6× shaft speed), no-retract-on-failed-start, overrun disengagement, starter control circuit · starter limits: 1 min/1 min/5 min · small-aircraft systems: manually engaged lever and overrunning clutch, automatic adapter with worm drive and clutch spring, propeller-hub ring gear starters · recip maintenance: brushes at half length, commutator care, never emery · small-aircraft troubleshooting table · turbine starters: HP compressor rotation, the Figure 5-14 sequence, assist considerably above self-accelerating speed, hot/hung false start · air impingement · cartridge/pneumatic starter with relief valve and sprag clutch · air-fuel combustion starter · hydraulic starters · electric starting: direct cranking for small turbines · starter-generators: permanent engagement, four field windings, C field starting at 24 V/1,500 peak A, shunt-field generating, undercurrent controller sequence with the 200 A opening point, stop switch · starter-generator troubleshooting table · air turbine starters: weight and torque advantage, sources at 30–50 psi (min ≈30 psi), axial turbine, sprag clutch, containment ring, transmission oil reservoir with sight gauge and magnetic plug, QAD mounting · pressure-regulating & shutoff valve: butterfly, servo piston and cam, bellows feedback loop, start valve · overrunning jaw clutch and rotor-switch cutout · ATS maintenance: oil level, magnetic plug, leaks · ATS troubleshooting table). Both chapters were read in full from the project's official FAA-H-8083-32B PDF (`editorial-content/references/FAA-H-8083-32B_AMT-Powerplant_2023.pdf`; extractions `~/workspace/.scratch/p05/ch04.txt` and `ch05.txt`).
- Listing anchors: v2 listing §4.1 (P05, Class A, A/A/A · L2, FAA-H-8083-32B Ch. 4 + Ch. 5, TC PP 33.0 · FAA AMP · ANAC GMP.05/06) and §6.3 disposition table (32B Ch. 4 → P05 (+ P07 electrical part), "Exame"; Ch. 5 → P05, "Exame"). No discrepancy between the brief and the listing was found for this wave.
- Bank traceability: confrontation report `confronto-engine-ignition-starting.md` — 37 items with verdicts (CONFERE 32 · DIVERGE 0 · SEM LASTRO 5), the anchor set read item by item (PP-330 ×34, of which 32 received a P05 verdict and 2 were assessed as grounded in Ch. 2/Ch. 1), five routed items confronted (PP-310-017/031/044 from the reciprocating deck + AV-269-001/002 from the E-rating set), the SPX-180/SPX-210 draft programmes registered, and the remaining keyword-net hits triaged to their owning waves/phases.
- **Read the original in the Library: FAA-H-8083-32B, Chapters 4 and 5.**

**Three-review gate:** ① Technical fidelity — every teaching statement traced to Chapters 4–5 above; all worked numbers in §3 checked against the chapter text (45° neutral · ≈13,000 secondary turns · 20,000 V · ½ crankshaft distributor speed · 17 sparks/s at 2,100 rpm · 3,000 °F / 2,000 psi · ≈80 rpm cranking · S-200 10° and 0.018 ± 0.006 in · mag check 25–75 rpm · switch check 700 rpm / 200–300 rpm · 1/16 in point spread · ≈4 joules · ≥1 minute stored-energy wait · 100–350 A · 5/16 in jaw travel in ≈12° · 6× shaft speed · 1 min/1 min/5 min starter limits · brushes at half length · 24 V / 1,500 peak A · 200 A undercurrent opening · 30–50 psi ATS supply · ATS weight ¼–½); the flags (F-1, N-1, N-2, N-3) record exactly where the chapters end and legacy course knowledge, neighbouring chapters, or the electrical half of Chapter 4 begin. ② Curricular — scope, depth A and badges match listing §4.1 (Class A sheet); EASA withheld per the listing rule. ③ Examiner — traps section built from the confronted bank's actual distractor patterns (E-gap as position vs opening, P-lead inversion, distributor speed and numbering, booster vs vibrator vs impulse roles, retard direction, hot/cold plug logic, fouling signatures, condenser→points, mag/switch check arithmetic, joules and the triggering transformer, igniter gap logic, self-sustaining cutout, series-motor torque, permanent engagement, ATS air pressure and HP spool, starter duty limits, commutator abrasives). **Gate: PASS WITH FLAGS** (F-1, N-1, N-2, N-3 as recorded).
