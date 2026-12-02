# P01 — Reciprocating Engines: Theory, Construction & Performance

**Layer 1 — Powerplant (Motopropulsor) · Class B · Depth A/A/A · L2–3**
**Curriculum anchors (listing §4.1): TC PP 31.0 · FAA AMP · ANAC GMP.02**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 1, "Aircraft Engines"** — the reciprocating-engine portion read in full for this sheet (general requirements for engines; power and weight; fuel economy; durability and reliability; operating flexibility; compactness; powerplant selection; types of reciprocating engines; crankcase, crankshafts, connecting rods, pistons, cylinders and firing orders; valves and the valve operating mechanism; bearings; propeller reduction gearing and propeller shafts; operating principles and valve timing; work and horsepower; piston displacement; compression ratio and manifold pressure; horsepower ratings; efficiencies). The chapter's gas-turbine portion belongs to sheet **P02** (listing §6.3: Chapter 1 → P01 + P02).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapter is in the Library (FAA-H-8083-32B) — study it there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2–3 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC bank set for this sheet (PP-310 ×71, TC PP 31.0) is **all draft** (flashcard conversions of the owner's study deck awaiting in-app validation; same structural finding as waves 19–24). **N-1** — four bank items test legacy course knowledge that is **not in Chapter 1** (valve-stem safety circlet, piston maximum velocity, pushrod-length lash setting on hydraulic-lifter engines, the gas-inertia rationale for greater valve lead/lag at BDC) — see the confrontation report (SEM LASTRO ×4). This sheet does not teach them (fidelity law); the gap is flagged, not filled. **N-2** — one bank item's key conflicts with the chapter's own heat-distribution numbers (PP-310-062: keyed ≈75% rejected through cooling + exhaust; the workbook's split sums to 55–65% for those two paths) — CONTENT dossier D-P01-01 in the confrontation report, owner's decision pending; this sheet teaches the workbook's numbers. **N-3** — Chapter 1 is shared: its second half introduces gas turbine engines and belongs to **P02**; this sheet teaches the reciprocating portion and the shared introduction only, and says so wherever the chapter crosses the boundary.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | What an engine must do: the general requirements (Ch. 1, "General Requirements for Engines" / "Power and Weight" / "Fuel Economy" / "Durability and Reliability" / "Operating Flexibility" / "Compactness" / "Powerplant Selection") | A | ✅ Covered |
| 2 | Engine types and how they are classified (Ch. 1, "Types of Reciprocating Engines") | A | ✅ Covered |
| 3 | The crankcase: sections, pads and drives (Ch. 1, "Crankcase") | A | ✅ Covered |
| 4 | Crankshafts: throws, balance and dampers (Ch. 1, "Crankshafts") | A | ✅ Covered |
| 5 | Connecting rods: plain, fork-and-blade, master-and-articulated, split-type (Ch. 1, "Connecting Rods") | A | ✅ Covered |
| 6 | Pistons and piston rings (Ch. 1, "Pistons" / piston rings) | A | ✅ Covered |
| 7 | Cylinders: head, barrel, fins, numbering (Ch. 1, "Cylinders" / "Cylinder Numbering") | A | ✅ Covered |
| 8 | Firing orders (Ch. 1, "Firing Order") | A | ✅ Covered |
| 9 | Valves: faces, materials and sodium cooling (Ch. 1, "Valves") | A | ✅ Covered |
| 10 | The valve operating mechanism: cams, tappets, lifters, springs (Ch. 1, "Valve Operating Mechanism") | A | ✅ Covered |
| 11 | Bearings: plain, ball and roller (Ch. 1, "Bearings") | A | ✅ Covered |
| 12 | Propeller reduction gearing and propeller shafts (Ch. 1, "Propeller Reduction Gearing" / "Propeller Shafts") | A | ✅ Covered |
| 13 | The four-stroke cycle and valve timing (Ch. 1, "Operating Principles" / stroke events / valve timing) | A | ✅ Covered |
| 14 | Work, horsepower and piston displacement (Ch. 1, "Work and Horsepower" / "Piston Displacement") | A | ✅ Covered |
| 15 | Compression ratio and manifold pressure (Ch. 1, "Compression Ratio") | A | ✅ Covered |
| 16 | Horsepower ratings and the four efficiencies (Ch. 1, "Horsepower Ratings" / "Efficiencies") | A | ✅ Covered |

---

## 2. The concepts

<details>
<summary><strong>1.1 — What an engine must do: the general requirements</strong> (Ch. 1, "General Requirements for Engines")</summary>

- An aircraft engine converts **heat energy into mechanical energy**; the propeller converts that shaft power into **thrust**, the force that moves the aircraft. By **Newton's third law**, thrust comes from accelerating a mass of air backward — the reaction pushes the aircraft forward.
- **Power and weight.** The useful output at the propeller is **thrust horsepower (thp)**: thp = thrust (lb) × aircraft speed (mph) ÷ **375**. The constant comes from the definition of horsepower: **1 hp = 33,000 ft-lb of work per minute = 375 mile-pounds per hour**. A propeller at rest produces roughly **2.6 lb of static thrust per horsepower** (a rule of thumb, not an exact conversion).
- **Specific weight** is the engine's weight divided by the power it develops (lb per hp) — the figure that lets you compare how "heavy" two engines are for the power they give.
- **Fuel economy** is measured as **specific fuel consumption**: for a reciprocating engine, **brake specific fuel consumption (BSFC)** = pounds of fuel burned per hour ÷ brake horsepower. (Turbine engines use **TSFC**, thrust specific fuel consumption — fuel per hour per pound of thrust; that belongs to P02.) Lower is better.
- **Durability and reliability** are related but different: **reliability** is how seldom the engine fails (measured against mean time between failures, MTBF); **durability** is how long it lasts before overhaul — the **TBO (time between overhauls)**.
- **Operating flexibility** is the ability of an engine to **run smoothly and give the desired performance at all speeds**, from idle to full power.
- **Compactness** matters because the engine must fit the airframe and present a small frontal area (streamlining and ground clearance).
- **Powerplant selection** (the chapter's guide): reciprocating engines suit cruise speeds up to about **250 mph**; turbo-supercharged reciprocating engines work above **30,000 ft**; turboprops cover roughly **180–350 mph**; turbofans cover **350 mph to about Mach 0.8–0.9**. The turbine side of this comparison is developed in P02.

</details>

<details>
<summary><strong>1.2 — Engine types and how they are classified</strong> (Ch. 1, "Types of Reciprocating Engines")</summary>

- Reciprocating engines are classified by **cylinder arrangement** relative to the crankshaft, and by cooling method (air or liquid).
- **Inline engines** have the cylinders in a single row; an **inverted inline** hangs the cylinders below the crankcase, improving pilot visibility and shortening the landing gear.
- **Opposed (flat, O-type) engines** have two banks of cylinders opposite each other — the standard light-aircraft layout: compact, low vibration, good cooling airflow over every cylinder.
- **V-type engines** have two banks forming a V (60° in the classic liquid-cooled designs). The designation tells the story: in **V-1710**, V is the arrangement and 1710 is the displacement in cubic inches.
- **Radial engines** arrange the cylinders in a circle around the crankshaft — always an **odd number per row (3, 5, 7, or 9)**, because an even firing interval needs an odd count. Large radials stack two rows (**double-row**); the designation **R-3350** reads: R = radial, 3350 = displacement in cubic inches.
- The designation pattern generalises: a letter for the arrangement (R radial, O opposed, V V-type, I inline) followed by the displacement in cubic inches.

</details>

<details>
<summary><strong>1.3 — The crankcase: sections, pads and drives</strong> (Ch. 1, "Crankcase")</summary>

- The **crankcase** is the engine's foundation: it holds the crankshaft bearings, keeps everything aligned, contains the oil, and carries the cylinders and accessories.
- On a radial, the crankcase is built in sections: a **nose (front) section**, the main section carrying the cylinders, and the **accessory (rear) section**. Machined mounting faces for accessories and equipment are called **pads** — each pad is drilled and tapped (or studded) for the unit it carries.
- **Mounting lugs** are the reinforced points where the engine mount attaches. The crankcase also carries the propeller shaft bearing at the front and the gear trains that drive the accessories.
- Accessory and cam drives use two gear forms: **spur gears** (teeth parallel to the shaft axis) and **bevel gears** (teeth cut on a cone, used where the drive must turn a corner).

</details>

<details>
<summary><strong>1.4 — Crankshafts: throws, balance and dampers</strong> (Ch. 1, "Crankshafts")</summary>

- A crankshaft has three main parts: the **main journal** (the bearing surface on the shaft's centreline), the **crankpin** (the offset bearing surface the connecting rod rides on), and the **crank cheek (web)** that joins them. One pin plus its two cheeks is a **throw**.
- Throws follow the layout: a **single-throw** crankshaft (360°) serves a single-row radial; a **double-throw** (180° apart) serves a double-row radial; **four-throw and six-throw** shafts serve inline, V and opposed engines. Crankshafts are forged from **chromium-nickel-molybdenum steel**, and the bearing surfaces are **nitrided** (hardened by nitrogen diffused into the surface — see unit 1.7).
- Balance comes in two kinds: **static balance** (the shaft does not roll to a heavy side at rest) and **dynamic balance** (no vibration couple when running). A bent or sprung shaft shows up as **runout** when checked between centres with a dial indicator.
- The **dynamic damper** is a pendulum counterweight hung in a flyweight: it swings in opposition to the firing impulses and cancels **torsional vibration** in the crankshaft. Movable counterweights on an aircraft crankshaft are there to reduce torsional vibration — not to balance the propeller.
- On early engines the **hollow crankpin also served as a sludge chamber**, trapping sludge and sediment thrown outward by centrifugal force; with modern **ashless dispersant oils** the sludge chamber is no longer used, because the oil keeps contaminants in suspension until the filter removes them.

</details>

<details>
<summary><strong>1.5 — Connecting rods: four kinds, and the master rod</strong> (Ch. 1, "Connecting Rods")</summary>

- The **connecting rod** joins piston to crankpin and converts the piston's straight-line motion into rotation. There are four types: **plain**, **fork-and-blade**, **master-and-articulated**, and **split-type**.
- **Plain rods** are used in inline and opposed engines — one rod per crankpin, side by side. **Fork-and-blade** rods pair on one crankpin in V-type engines: the forked rod straddles the blade rod.
- **Master-and-articulated** is the radial system: one **master rod** carries the crankpin bearing, and the other cylinders' **articulating (link) rods** hinge on **knuckle pins** set in flanges at the master rod's big end. The master rod bearing itself is a **plain bearing** (unit 1.11).
- Because the knuckle pins sit off the crankpin centre, the articulated pistons do **not** move in a simple sinusoid — their pins describe **elliptical paths**, so the cylinders do not all reach TDC at perfectly even crank angles. Radial engines compensate in the ignition system with a **compensated magneto**, whose breaker cam lobes are unevenly spaced to match.

</details>

<details>
<summary><strong>1.6 — Pistons and piston rings</strong> (Ch. 1, "Pistons")</summary>

- Aircraft pistons are **aluminum alloy forgings**. Two forms: the **trunk-type** (full cylindrical skirt) and the **slipper-type** (skirt cut away where guidance is not needed, saving weight).
- A **cam-ground piston** is ground slightly **oval when cold**; at operating temperature it expands into a **round** shape, so it fits the bore correctly when hot — its purpose is a better fit at operating temperatures.
- The **piston pin (wrist pin)** is **full-floating** in most aircraft engines: it is free to move in **both** the piston bosses and the small end of the connecting rod, made of **nickel steel**, and kept from migrating sideways by **circlips, spring rings or plugs** — the retainers exist primarily so the pin cannot score the cylinder wall.
- **Piston rings** are usually of **gray cast iron** and come in three functional types: **compression rings** (usually two, at the top of the piston; rectangular section, or wedge/tapered-face in high-output engines) seal the combustion pressure; the **oil control ring** meters the oil film on the wall; the **oil scraper ring** (beveled edge, at the base of the skirt) scrapes excess oil back down.
- **The chrome rule:** chrome-plated rings must **never** run in a chrome-plated cylinder (chrome on chrome galls). The approved pairings are **cast iron rings in chrome-plated cylinders**, or **chrome-plated rings in plain steel cylinders**.

</details>

<details>
<summary><strong>1.7 — Cylinders: head, barrel, fins, numbering</strong> (Ch. 1, "Cylinders" / "Cylinder Numbering")</summary>

- A cylinder assembly is two materials joined into one: a cast **aluminum alloy head** (light, and an excellent heat conductor) and a **steel barrel** (the bore the piston runs in). The joint is made by heating the head and chilling the barrel, then **screwing the head onto the barrel**; when both reach the same temperature the shrink fit makes a **gastight joint**.
- The barrel bore is **nitrided** — hardened a few thousandths of an inch deep by nitrogen diffused into the steel — to resist ring wear. Worn barrels can be restored by **chroming** (and chrome barrels take cast iron rings, unit 1.6). Some barrels are **choked at the top** — smaller in diameter when cold — so that the hotter top end expands into a **straight bore at operating temperature**.
- Cooling fins are machined into the barrel and cast into the head; they **taper from about 0.090 in at the base to 0.060 in at the tip**, and the greatest fin area is around the **exhaust-valve region**, the hottest part. Spark plugs screw into **Heli-Coil** thread inserts in the head, so a damaged thread is repaired by replacing the insert, not the head.
- **Cylinder numbering:** the propeller end of the engine is the **front**, and numbering is read **viewed from the rear (accessory end)**. Inline and V engines number from the rear. On a **single-row radial, No. 1 is the top cylinder**, numbering then proceeds **clockwise** (viewed from the rear). On a **double-row radial, the odd numbers are the rear row and the even numbers the front row**. Opposed-engine numbering is **not standardised** — manufacturers differ, so the engine's manual governs.

</details>

<details>
<summary><strong>1.8 — Firing orders</strong> (Ch. 1, "Firing Order")</summary>

- The **firing order** is the sequence in which the cylinders deliver their power strokes; it is chosen to space the impulses evenly and minimise vibration. Learn the chapter's set:
- **Six-cylinder inline: 1-5-3-6-2-4.**
- **Six-cylinder opposed: 1-4-5-2-3-6.** **Four-cylinder opposed: 1-4-2-3 or 1-3-2-4** (both orders exist, by manufacturer).
- **Single-row radials** fire on the odd-then-even pattern: **5-cylinder 1-3-5-2-4 · 7-cylinder 1-3-5-7-2-4-6 · 9-cylinder 1-3-5-7-9-2-4-6-8** — every other cylinder around the circle, which is exactly why a radial row always has an odd number of cylinders.
- **Double-row radials** are numbered by the single-row pattern applied to the combined circle: for a **14-cylinder**, take the front-row firing number and **add 9 or subtract 5** to get the next cylinder to fire; for an **18-cylinder**, **add 11 or subtract 7**.

</details>

<details>
<summary><strong>1.9 — Valves: faces, materials and sodium cooling</strong> (Ch. 1, "Valves")</summary>

- Aircraft engines use **poppet valves**; the head shape is **mushroom** or **tulip**. The **valve face** is ground at **30° or 45°** — the intake face is often 30°, the exhaust face 45°.
- Exhaust valves live in the hottest, most corrosive stream, so their faces get a **Stellite facing** about **1/16 in** thick — a hard, corrosion-resistant cobalt alloy welded onto the face.
- Materials follow the temperature: **intake valves** are **chromic-nickel steel**; **exhaust valves** are **nichrome, silchrome or cobalt-chromium** alloys.
- High-output exhaust valves are **sodium-filled**: the stem is hollow and partly filled with **metallic sodium**, an excellent heat conductor. The sodium **melts at about 208 °F**; as the valve moves, the liquid sodium circulates and carries heat from the head to the stem and guide, cutting valve operating temperature by some **300–400 °F**. **Never cut a sodium-filled valve open** — exposed sodium can ignite or explode on contact with air or moisture.

</details>

<details>
<summary><strong>1.10 — The valve operating mechanism: cams, tappets, lifters, springs</strong> (Ch. 1, "Valve Operating Mechanism")</summary>

- **Valve overlap** is the period, in crankshaft degrees, when **both the intake and the exhaust valves are off their seats at the same time**, around TDC between the exhaust and intake strokes. Proper valve timing and overlap exist to obtain the **best volumetric efficiency and lower cylinder operating temperatures**: the incoming charge helps scavenge the exhaust and cools the cylinder internally.
- Timing is always specified in **degrees of crankshaft travel**, and the specified figure is the **start of opening**, not full open — the cam has **ramps** that take up clearance gently before the lobe lifts the valve.
- **Radial engines** use a **cam ring**: a single-row radial has one ring with **two tracks** (intake and exhaust). Cam rings may have **four or five lobes** per track. Direction follows the drive: teeth on the outside periphery → the ring turns **with** the crankshaft; driven from the inside → **opposite**. The chapter's worked cases: a **four-lobe cam on a seven-cylinder engine rotates in the same direction as the crankshaft (at crankshaft speed)**; on a **nine-cylinder engine it rotates opposite, at 1/8 crankshaft speed** — because the 90° lobe spacing is greater than the 80° firing spacing, the ring must run backwards to meet the lifters in firing order.
- **Opposed and inline engines** use a **camshaft**, which **always rotates at one-half crankshaft speed** — each valve must open once per two crankshaft revolutions.
- The **tappet assembly** has four parts: the **tappet body**, the **tappet roller** (which follows the cam), a **ball/push-rod socket**, and a **tappet spring** (which takes up the clearance between rocker arm and valve tip to reduce shock). A drilled passage feeds engine oil through the tappet to the hollow push rods and the rocker assemblies.
- **Solid lifters** require the valve clearance to be **adjusted manually** (screw and lock nut). Clearance exists to guarantee the valve can **close completely** when hot. **Hydraulic (zero-lash) lifters** remove the adjustment: engine **pressure oil** fills the lifter's pressure chamber, a light plunger spring holds the linkage in contact, and the lifter **automatically keeps the valve clearance at zero** — the operating clearance of a hydraulic-lifter engine is **0.00 in**.
- **Push rods** are hollow tubes (the oil passage to the rocker arms); **rocker arms** pivot to transfer the motion to the valve tip.
- Each valve carries **two or three concentric springs** with different natural frequencies: a single spring would **surge** (vibrate) at certain speeds; nested springs cancel each other's surge, so multiple springs exist primarily to **eliminate valve float (valve surge)** — and to keep the valve controlled if one spring breaks.

</details>

<details>
<summary><strong>1.11 — Bearings: plain, ball and roller</strong> (Ch. 1, "Bearings")</summary>

- Bearing surfaces move by **sliding** (sliding friction) or **rolling** (rolling friction); the three types in general use are **plain, roller and ball**.
- **Plain bearings** are nonferrous (silver, bronze, aluminum, copper/tin/lead alloys) and carry the heaviest sliding loads: they are generally used for the **crankshaft, cam ring, camshaft, connecting rods** and accessory drive shafts, and are usually subjected to **radial loads only**. The master rod (crankpin) bearing is a plain bearing — in some engines a thin steel shell plated with silver and lead-tin.
- **Ball bearings**: a **deep-groove ball bearing can accept both radial and thrust loads** — special deep-groove ball bearings **transmit propeller thrust and radial loads to the nose section of radial engines**, which is why the radial's thrust bearing is characteristically a deep-groove ball bearing.
- **Roller bearings**: **straight rollers take radial loads only**; **tapered rollers** (cone-shaped races) take **both radial and thrust** loads. Straight roller bearings serve as crankshaft main bearings in high-power reciprocating engines.

</details>

<details>
<summary><strong>1.12 — Propeller reduction gearing and propeller shafts</strong> (Ch. 1, "Propeller Reduction Gearing" / "Propeller Shafts")</summary>

- High power comes with high crankshaft rpm, but a propeller loses efficiency fast as its blade tips approach the speed of sound. **Reduction gearing lets the engine operate at a higher rpm, developing more power, while slowing down the propeller rpm** — that is its principal advantage.
- The three common systems: **spur planetary** (a sun gear on the crankshaft drives planetary pinions that walk around a stationary bell/ring gear; the pinion carrier turns the propeller shaft in the **same direction** at reduced speed — or, with the bell gear on the propeller shaft and the cage held, in the **opposite direction**), **bevel planetary** (more compact, for smaller step-downs; a thrust ball bearing absorbs the pinion thrust), and **spur-and-pinion**.
- **Propeller shafts** come in three forms: **tapered** shafts (identified by **taper numbers**), **splined or flanged** shafts (identified by **SAE numbers**); on low-power engines the shaft may simply be **forged as part of the crankshaft**.

</details>

<details>
<summary><strong>1.13 — The four-stroke cycle and valve timing</strong> (Ch. 1, "Operating Principles")</summary>

- A **stroke** is the piston's travel from **top dead centre (TDC)** to **bottom dead centre (BDC)**; the **bore** is the cylinder diameter and the **stroke** is twice the crankpin offset. The four-stroke cycle has **five events** in order: **intake → compression → ignition → power → exhaust**, completed in **four strokes = two crankshaft revolutions (720°)** — so each cylinder **fires once every two revolutions** (at 400 rpm, each cylinder fires 200 times per minute).
- **Intake:** the intake valve opens **before TDC** (valve lead) on the exhaust stroke; both valves are off their seats at TDC (**overlap**, unit 1.10). The intake valve closes **50° to 75° after BDC**, using the momentum of the incoming gases to charge the cylinder more completely.
- **Compression:** with both valves closed, the charge is compressed; **ignition occurs 20° to 35° before TDC**, so that combustion is complete and peak pressure arrives **just after TDC**. If fuel/air ratio and timing are correct, combustion should be **completed just after top dead centre** — not before it, not halfway down the stroke.
- **Power:** the burning gases reach **3,000–4,000 °F** and drive the piston down with a force that can exceed **15 tons** on the piston crown.
- **Exhaust:** the exhaust valve opens **50° to 75° before BDC** on some engines, so blowdown starts before the piston rises; it closes after TDC (valve lag), completing the overlap.
- The chapter's example timing chart (Figure 1-37) is **one engine's example**, not a standard: intake opens 50° BTC, exhaust closes 25° ATC — 75° of overlap. Always use the specific engine's specified timing.
- The chapter also introduces, briefly: the **two-stroke** engine (a power stroke every revolution; used in ultra-light, light-sport and experimental aircraft), the **rotary** engine (three-sided rotor), and the **diesel** (compression ignition, including Jet A-burning aircraft diesels) — reference coverage; the four-stroke spark-ignition engine is this sheet's subject.

</details>

<details>
<summary><strong>1.14 — Work, horsepower and piston displacement</strong> (Ch. 1, "Work and Horsepower" / "Piston Displacement")</summary>

- **Work = force × distance** (ft-lb). **Power** is the rate of doing work; **horsepower = ft-lb per minute ÷ 33,000**. Worked example from the chapter's method: dragging a 90-lb load 660 ft in 2 minutes is 90 × 660 ÷ 2 = 29,700 ft-lb/min ≈ **0.9 hp**.
- **Torque is not work**: torque = force × distance from the axis (lb-ft) — a twisting effort; it becomes work only when the shaft turns. (The Prony brake in unit 1.16 turns torque into a bhp measurement.)
- **Piston displacement** of one cylinder = piston area × stroke = **πr² × stroke**; total displacement multiplies by the number of cylinders. The chapter's worked example (14-cylinder engine, 5.5 in bore × 5.5 in stroke): area = 23.7584 in², one cylinder = 130.6712 in³, total ≈ **1,829 in³**.

</details>

<details>
<summary><strong>1.15 — Compression ratio and manifold pressure</strong> (Ch. 1, "Compression Ratio")</summary>

- **Compression ratio = cylinder volume with the piston at BDC ÷ volume with the piston at TDC** (the clearance volume). Chapter example: 140 in³ ÷ 20 in³ = **7:1**. It is a ratio of **volumes** — never of pressures, and never bore ÷ stroke.
- **Manifold pressure (MAP)** is the **absolute** pressure of the fuel/air mixture in the intake manifold (just outside the cylinder intake ports), measured in **inches of mercury absolute** — at rest, a MAP gauge reads ambient pressure, not zero. Together, **compression ratio and manifold pressure set the pressure in the cylinder just before ignition: pre-ignition pressure ≈ MAP × compression ratio** (30 "Hg × 7 = 210; 60 "Hg × 7 = 420).
- If that pressure becomes too high, two different failures threaten, and the chapter separates them precisely: **pre-ignition** is the charge starting to burn **before the spark plug fires** (a hot spot — overheated plug electrode, glowing carbon — ignites it early, independent of timing); **detonation** is the charge being ignited by the spark but then **exploding instead of burning at a controlled rate**, spiking temperature and pressure. High-compression engines suppress detonation at high manifold pressures with **high-octane fuel** and by **limiting maximum manifold pressure**.

</details>

<details>
<summary><strong>1.16 — Horsepower ratings and the four efficiencies</strong> (Ch. 1, "Horsepower Ratings" / "Efficiencies")</summary>

- **Indicated horsepower (ihp)** is the theoretical power developed **inside the cylinders**, computed from cylinder pressure with the memory aid **PLANK**: ihp = **P** (mean effective pressure) × **L** (stroke, ft) × **A** (piston area, in²) × **N** (power strokes per minute) × **K** (number of cylinders) ÷ **33,000**. The chapter's worked example gives ≈ **1,069 ihp**.
- **Brake horsepower (bhp)** is the power **actually delivered to the propeller shaft**, measured with a brake (dynamometer): **bhp = ihp − friction horsepower**, and friction consumes **10–15% of ihp**. On a **Prony brake**, bhp = 2π × torque × rpm ÷ 33,000 (chapter example: 200 lb on a 3.18-ft arm = 636 lb-ft of torque → ≈ **363 bhp**).
- The pressures form a family: **IMEP** (indicated mean effective pressure, from the cylinder), **FMEP** (friction), **BMEP** (brake — the effective pressure that would produce the bhp). The chapter's BMEP worked example: a 1,000-bhp engine (6 in stroke, 5.5 in bore, 3,000 rpm, 12 cylinders) works at **BMEP ≈ 154.32 psi**.
- **Thrust horsepower (thp) = bhp × propeller efficiency** (chapter example: 1,000 bhp × 85% = **850 thp**). Of all the ratings, thp is the one that determines the performance of the engine-propeller combination.
- **Thermal efficiency** compares heat turned into work with heat supplied: 1 BTU = **778 ft-lb**, and aviation gasoline carries roughly **20,000 BTU/lb** (the worked example uses 18,800). The chapter's heat split of the fuel's energy: **25–30% becomes useful power · 40–45% is lost through the exhaust · 15–20% is lost in cooling (heat radiated from the cylinder head fins) · 5–10% is lost overcoming friction**. Reciprocating engines are only about **34%** thermally efficient overall; the worked brake-thermal example (85 bhp, 50 lb of fuel/hr, 18,800 BTU/lb) gives ≈ **23%**.
- **Mechanical efficiency = bhp ÷ ihp** — about **90%**, and highest at the rpm of maximum bhp.
- **Volumetric efficiency** = the volume of charge actually taken in (corrected to standard conditions) ÷ piston displacement; standard atmosphere is **59 °F, 29.92 "Hg, 14.69 psi**. A supercharged engine can exceed **100%**. The chapter's seven depressors: **part-throttle operation, long intake pipes of small diameter, sharp bends in the intake system, high carburetor air temperature, high cylinder head temperature, incomplete scavenging, and improper valve timing**.
- **Propulsive efficiency = thp ÷ bhp** — about **80%** for a propeller; it is controlled by blade angle, and the **constant-speed propeller** exists to hold the propeller at its efficient angle across the speed range.

</details>

---

## 3. Formulas and worked numbers

Every worked example below was recomputed for this sheet and matches the workbook.

| Formula / value | Where it belongs |
|---|---|
| thp = thrust (lb) × speed (mph) ÷ 375; 1 hp = 33,000 ft-lb/min = 375 mile-lb/hr; static thrust ≈ 2.6 lb per hp | Ch. 1, "Power and Weight" |
| BSFC = fuel (lb/hr) ÷ bhp | Ch. 1, "Fuel Economy" |
| Specific weight = engine weight ÷ power developed | Ch. 1, "Power and Weight" |
| Work = force × distance; hp = ft-lb/min ÷ 33,000 (drag example: 90 lb × 660 ft in 2 min ≈ 0.9 hp) | Ch. 1, "Work and Horsepower" |
| Piston displacement = πr² × stroke × cylinders (5.5 × 5.5 in, 14 cyl → 23.7584 in² · 130.6712 in³ · ≈1,829 in³ total) | Ch. 1, "Piston Displacement" |
| Compression ratio = volume at BDC ÷ volume at TDC (140 ÷ 20 = 7:1) | Ch. 1, "Compression Ratio" |
| Pre-ignition pressure ≈ MAP × compression ratio (30 × 7 = 210; 60 × 7 = 420, in "Hg) | Ch. 1, "Compression Ratio" |
| ihp = PLANK ÷ 33,000 (worked example ≈ 1,069 ihp: P 165 psi · L 0.5 ft · A 23.76 in² · N 1,500 · K 12) | Ch. 1, "Horsepower Ratings" |
| bhp = ihp − friction hp; friction = 10–15% of ihp | Ch. 1, "Horsepower Ratings" |
| Prony brake: bhp = 2π × torque × rpm ÷ 33,000 (200 lb × 3.18 ft = 636 lb-ft → ≈363 bhp) | Ch. 1, "Horsepower Ratings" |
| BMEP worked example: 1,000 bhp, 6 in stroke, 5.5 in bore, 3,000 rpm, 12 cyl → 154.32 psi | Ch. 1, "Horsepower Ratings" |
| thp = bhp × propeller efficiency (1,000 × 85% = 850 thp) | Ch. 1, "Horsepower Ratings" |
| 1 BTU = 778 ft-lb; fuel ≈ 20,000 BTU/lb; brake thermal example ≈ 23% (85 bhp, 50 lb/hr, 18,800 BTU/lb) | Ch. 1, "Thermal Efficiency" |
| Heat split: 25–30% useful · 40–45% exhaust · 15–20% cooling fins · 5–10% friction; recip engines ≈ 34% thermally efficient | Ch. 1, "Thermal Efficiency" |
| Mechanical efficiency = bhp ÷ ihp ≈ 90%; volumetric efficiency vs standard atmosphere 59 °F / 29.92 "Hg / 14.69 psi (supercharging can exceed 100%); propulsive efficiency = thp ÷ bhp ≈ 80% | Ch. 1, "Efficiencies" |
| Ignition 20–35° before TDC; exhaust opens 50–75° before BDC (some engines); intake closes 50–75° after BDC; four-stroke cycle = 720°, one firing per cylinder per 2 revolutions | Ch. 1, "Operating Principles" |
| Camshaft = ½ crankshaft speed; 4-lobe cam ring: 7-cylinder same direction at crankshaft speed, 9-cylinder opposite at 1/8 speed | Ch. 1, "Valve Operating Mechanism" |
| Sodium melts ≈ 208 °F; sodium filling cuts valve temperature 300–400 °F; Stellite facing ≈ 1/16 in; fin taper 0.090 in (base) → 0.060 in (tip) | Ch. 1, "Valves" / "Cylinders" |
| Powerplant selection: recip ≤ ~250 mph cruise; turbo-supercharged recip above 30,000 ft; turboprop 180–350 mph; turbofan 350 mph–Mach 0.8–0.9 | Ch. 1, "Powerplant Selection" |

---

## 4. One-screen summary

- An engine is judged by thrust horsepower per pound (specific weight), fuel per horsepower-hour (BSFC), reliability (MTBF), durability (TBO), flexibility across the speed range, and compactness. Newton's third law is the whole business: accelerate air backward, get pushed forward.
- Layouts: inline/inverted, opposed (O), V (60°), radial (odd count per row, R-3350 = radial, 3,350 in³). The crankcase carries crankshaft, cylinders and accessories on machined pads; the accessory section sits at the rear.
- The crankshaft (journal–crankpin–cheek, Cr-Ni-Mo steel, nitrided) turns reciprocating motion into rotation; pendulum dynamic dampers cancel torsional vibration; hollow crankpins once trapped sludge, a job ashless dispersant oils made obsolete.
- Rods: plain (inline/opposed), fork-and-blade (V), master-and-articulated (radial — knuckle pins, elliptical pin paths, compensated magneto), split-type. Pistons are aluminum forgings, cam-ground oval-to-round; pins are full-floating and retained against the cylinder wall; rings are gray cast iron — compression, oil control, scraper — and chrome never runs on chrome.
- Cylinders: aluminum head screwed onto a chilled steel barrel (gastight shrink joint), nitrided bore, choked top for a straight hot bore, fins tapered 0.090→0.060 in with the most area at the exhaust valve. Numbering is read from the rear: radial No. 1 at the top, clockwise; double-row odd = rear row.
- Firing orders: inline-6 1-5-3-6-2-4; opposed-6 1-4-5-2-3-6; radial 9: 1-3-5-7-9-2-4-6-8; double-row by +9/−5 (14 cyl) or +11/−7 (18 cyl).
- Valves: poppet, 30°/45° faces, Stellite on the exhaust face, sodium-filled stems (melts ≈208 °F, −300–400 °F, never cut one open). Overlap — both valves off their seats at TDC — buys volumetric efficiency and internal cooling. Cam rings (4–5 lobes; 7-cyl with crankshaft, 9-cyl opposite at 1/8) or a camshaft at exactly half crankshaft speed; hydraulic lifters hold clearance at 0.00 in on engine pressure oil; two or three springs per valve kill surge.
- Bearings: plain (nonferrous) for crankshaft, cam and rods; deep-groove ball takes radial + thrust (the radial's propeller-thrust bearing); straight rollers radial only, tapered rollers both.
- Reduction gearing lets the engine rev for power while the propeller turns slowly for efficiency (spur planetary, bevel planetary, spur-and-pinion); shafts are tapered (taper numbers), splined/flanged (SAE numbers), or forged with the crankshaft.
- The cycle: intake → compression → ignition (20–35° BTC) → power → exhaust, in 720°. Displacement = πr² × stroke × cylinders. Compression ratio = BDC volume ÷ TDC volume; pre-ignition pressure ≈ MAP × CR. Pre-ignition = burning before the spark (hot spot); detonation = explosion after the spark.
- Ratings: ihp (PLANK ÷ 33,000) − friction (10–15%) = bhp at the shaft; × propeller efficiency = thp. Efficiencies: thermal (heat split 25–30 / 40–45 / 15–20 / 5–10; ≈34% overall), mechanical ≈90%, volumetric (seven depressors; supercharging can pass 100%), propulsive ≈80%.

---

## 5. Application & exam traps

Built from the confronted bank's actual distractor patterns (see the confrontation report):

1. **The heat-split trap (live dossier).** "About 75% of the fuel's heat is rejected through cooling and exhaust together" is a legacy figure the workbook does **not** support: Chapter 1's split is exhaust 40–45% + cooling 15–20% = **55–65%** for those two paths (the remaining rejection is the 5–10% friction share). One bank item keys 75% — flagged as CONTENT dossier D-P01-01; learn the workbook's numbers.
2. **Chrome on chrome.** Chrome-plated rings in a chrome-plated cylinder is the one prohibited pairing. Cast iron rings in chrome cylinders ✓; chrome rings in plain steel ✓.
3. **Cam ring vs camshaft speeds.** Camshaft (opposed/inline) = **½ crankshaft speed, always**. Cam ring (radial) is a different animal: 4-lobe on a 9-cylinder = **1/8 speed, opposite direction**; on a 7-cylinder = **crankshaft speed, same direction**. Do not lend the camshaft's ½ to the ring.
4. **Compression ratio is volumes, BDC over TDC.** The inverted ratio (TDC ÷ BDC) gives a fraction less than 1; bore ÷ stroke is geometry, not compression; and (BDC + TDC) ÷ TDC is a classic wrong turn (180 + 20) ÷ 20 = 10:1 ✗ — the answer is 180 ÷ 20 = **9:1**.
5. **Displacement: radius, not bore.** Area = π**r**². Using the bore as the radius multiplies the answer by four (678.6 in³ for a 6 × 6 in cylinder instead of **169.6 in³**); forgetting the stroke leaves you with an area (28.3 in²), not a displacement.
6. **ihp, bhp, thp — three different powers.** ihp is inside the cylinders (PLANK); bhp is what reaches the propeller shaft (ihp minus 10–15% friction); thp is what the propeller turns into thrust (bhp × propeller efficiency). "Power before friction losses" is ihp, never bhp.
7. **Manifold pressure is absolute.** A MAP gauge reads absolute pressure in "Hg — ambient at rest, never zero, never "gauge above atmospheric", and it exists on normally aspirated engines too, not only supercharged ones.
8. **Pre-ignition ≠ detonation.** Pre-ignition: burning starts **before** the spark, from a hot spot — timing cannot cause it. Detonation: the spark fires normally, then the remaining charge **explodes**. The two definitions are each other's favourite distractor.
9. **Sodium valves: cooling, not strength.** The sodium fill lowers operating temperature 300–400 °F; it does not strengthen the valve, adjust clearance, or stop guide wear — and a sodium valve is never cut open.
10. **Hydraulic lifters: zero is the spec.** Operating clearance with hydraulic lifters is **0.00 in**, maintained automatically by engine pressure oil. Any measurable clearance option (0.05, 0.10, 0.25) is wrong by construction.
11. **Five events, in order.** Intake, compression, **ignition**, power, exhaust — ignition is an event of the cycle and sits between compression and power; and with one firing per two revolutions, 200 firings per minute per cylinder means **400 rpm**, not 200.
12. **Overlap direction under excess clearance.** Excess clearance is consumed before the valve starts to move: valves open **late**, close **early**, duration and overlap **shrink**. "Increased overlap" and "open earlier" are the reversed traps. (The bank's items on this mechanism are grounded in the chapter's timing and clearance teaching by consequence — see the confrontation report's OBS notes.)
13. **BSFC vs TSFC, specific weight vs specific fuel consumption.** Reciprocating economy is **brake** specific fuel consumption (fuel/hr ÷ bhp); thrust specific fuel consumption belongs to turbines (P02). Specific **weight** is lb per hp of engine; the two "specifics" swap as distractors.
14. **Master rod bearing is plain.** Ball and roller bearings tempt, but the master rod rides on a **plain** bearing; the deep-groove **ball** bearing's starring role is propeller **thrust** at the radial's nose.

---

## 6. Agency complements — what each curriculum does with this topic

- **TC (AME M):** Powerplant **31.0** (reciprocating engine theory and construction) in TP 14038E. The bank set PP-310 is a draft conversion of the owner's own study deck — broad and mostly faithful to this chapter (49 of 54 confronted items CONFERE), with a legacy layer inherited from older handbook doctrine (see the confrontation report's SEM LASTRO group and dossier D-P01-01).
- **FAA (AMP):** the same workbook chapter is the AMP source; the FAA bank carries its own reciprocating-engine set (FAA-PWR-01, 55 keyword hits in triage) — confronted in the FAA phase, listing §9.
- **ANAC:** GMP.02 (teoria e construção de motores convencionais) covers the same ground in Portuguese; the ANAC set is confronted in the ANAC phase (listing §9).
- **EASA:** no badge — Part-66 Appendix I map not yet imported (listing §2.3).

---

## 7. References & traceability

- **Fonte workbook: FAA-H-8083-32B, Chapter 1, "Aircraft Engines"** (reciprocating portion) — read in full for this sheet (general requirements: power and weight, fuel economy, durability and reliability, operating flexibility, compactness, powerplant selection · types of reciprocating engines · crankcase · crankshafts · connecting rods · pistons and rings · cylinders and cylinder numbering · firing order · valves · valve operating mechanism · bearings · propeller reduction gearing · propeller shafts · operating principles and valve timing · work and horsepower · piston displacement · compression ratio and manifold pressure · horsepower ratings · efficiencies: thermal, mechanical, volumetric, propulsive). The chapter's gas-turbine portion is the source of sheet P02.
- Listing anchors: v2 listing §4.1 (P01, Class B, A/A/A · L2–3, FAA-H-8083-32B Ch. 1, TC PP 31.0 · FAA AMP · ANAC GMP.02) and §6.3 disposition table (32B Ch. 1 → P01 + P02, "Exame").
- Bank traceability: confrontation report `confronto-reciprocating-engines.md` — 54 items confronted, 27 triaged to later P waves, proposed `sheetIds` per item.
- **Read the original in the Library: FAA-H-8083-32B, Chapter 1.**

**Three-review gate:** ① Technical fidelity — every teaching statement traced to Chapter 1 above; all worked numbers in §3 recomputed and matching (displacement 1,829 in³ · ihp ≈1,069 · Prony ≈363 bhp · BMEP 154.32 psi · thermal ≈23% · MAP×CR 210/420); the flags (F-1, N-1, N-2, N-3) record exactly where the chapter ends and legacy course knowledge begins. ② Curricular — scope, depth A and badges match listing §4.1; EASA withheld per the listing rule. ③ Examiner — traps section built from the confronted bank's actual distractor patterns (heat-split legacy figure, chrome-on-chrome, cam-ring vs camshaft speeds, inverted compression ratio, bore-as-radius, ihp/bhp/thp swaps, absolute MAP, pre-ignition vs detonation). **Gate: PASS WITH FLAGS** (F-1, N-1, N-2, N-3 as recorded).
