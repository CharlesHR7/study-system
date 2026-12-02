# A11 — Airframe Fuel: Storage, Distribution, Quantity & Safety

**Compass sheet · Layer 1 (universal core) · Class B · Depth A/A/A · L2**

> **Fonte workbook: FAA-H-8083-31B, *Aviation Maintenance Technician Handbook — Airframe*, Chapter 14, "Aircraft Fuel System".** Every statement below is drawn from that chapter. Where the chapter is silent, the gap is flagged — nothing is filled in from memory or from another book.
>
> **Read the original:** this sheet is a study summary, not a substitute. Read FAA-H-8083-31B Chapter 14 in full in the Library before relying on it — the original carries the figures, the procedures and the cautions in their full form.

**Badges:** Transport Canada **A ✓** (Airframe 25.0) · FAA **A ✓** (AMA — Airframe) · ANAC **A ✓** (BAS.09/CEL.13) · EASA — none (Part-66 Appendix I not yet imported; no badge claimed).

**Gate flags carried with this sheet:**
- **F-1 — the bank's TC 25.0 set is draft material.** All 15 AF-250 items carry draft status (the same structural finding as A08, A09 and A10). The sheet is built from the workbook alone; the confrontation ran against the drafts as they stand.
- **F-2 — the AVGAS standard weight is not printed in this chapter.** Chapter 14 gives a turbine-fuel density figure in its transport example (6.7 lb per U.S. gallon) but nowhere states the 6 lb/gal aviation-gasoline standard that AF-250-001/005 are built on; that standard lives in FAA-H-8083-30B Chapter 6 (Weight & Balance), which is exactly the reference AF-250-001 cites and the anchor verified in the C09 wave. The sheet does not teach the 6 lb/gal figure as Chapter 14 content — the gap is flagged, not filled.
- **N-1 — the expansion-space rule is absent from the chapter.** AF-250-015 keys the familiar doctrine that a tank is not filled to the brim because fuel expands when warm. Chapter 14 discusses venting, vapor space and condensation at length, but it never states an expansion-space (ullage) fill rule. The item is recorded as SEM LASTRO in the confrontation (dossier candidate D-A11-02); the sheet does not import the rule.
- **N-2 — "strainer" and "filter" are not interchangeable in the chapter.** Chapter 14 is precise: coarse **strainers** trap large debris and **do not inhibit the flow of water**; fine **filters** trap fine sediment and **also help trap water**; the main strainer's sediment bowl (the gascolator) collects water so it can be drained. Bank item AF-250-006 says "strainer (filter)" — the sheet teaches the chapter's distinction, and the confrontation records the nuance.

---

## 1 · Topic map

| Unit | Subtopic | Workbook | TC | FAA | ANAC | Status |
|---|---|---|---|---|---|---|
| 14.1 | Basic requirements — independence, lightning protection, flow, storage, jettison | 31B Ch. 14, "Basic Fuel System Requirements" | A | A | A | Taught |
| 14.2 | AVGAS — volatility, vapor lock, carburetor icing, detonation, octane | 31B Ch. 14, "Reciprocating Engine Fuel—AVGAS" and its subsections | A | A | A | Taught |
| 14.3 | Fuel identification & purity — dye colours, unknown fuel, water entry | 31B Ch. 14, "Fuel Identification" / "Color of Fuel" / "Purity" | A | A | A | Taught |
| 14.4 | Turbine fuels — Jet A, A-1, B; water, microbes, additives | 31B Ch. 14, "Turbine Engine Fuel Types" / "Turbine Engine Fuel Issues" | A | A | A | Taught |
| 14.5 | System layouts — gravity feed, pump feed, twins, transports, helicopter | 31B Ch. 14, "Aircraft Fuel Systems" and its system subsections | A | A | A | Taught |
| 14.6 | Tanks — vent, sump, baffles; rigid, bladder, integral; fuel lines | 31B Ch. 14, "Fuel Tanks" and its subsections / "Fuel Lines and Fittings" | A | A | A | Taught |
| 14.7 | Valves — position identification; cone, poppet, gate, motor, solenoid | 31B Ch. 14, "Fuel Valves" and its subsections | A | A | A | Taught |
| 14.8 | Pumps — auxiliary roles; hand/wobble, primer, boost, ejector, pulsating, vane | 31B Ch. 14, "Fuel Pumps" and its subsections | A | A | A | Taught |
| 14.9 | Filters & strainers — finger screens, gascolator, micronic filters | 31B Ch. 14, "Fuel Filters" | A | A | A | Taught |
| 14.10 | Quantity & monitoring — sight/float, electric, capacitance, flow, gauges, warnings | 31B Ch. 14, "Fuel Quantity Indicating Systems" and its subsections | A | A | A | Taught |
| 14.11 | Repair — leak location & classification; tank repairs; fire safety | 31B Ch. 14, "Fuel System Repair" and its subsections | A | A | A | Taught |
| 14.12 | Contamination — water, solids, surfactants, microbes, foreign fuel; detection & control | 31B Ch. 14, "Fuel System Servicing" and its subsections | A | A | A | Taught |
| 14.13 | Fueling & defueling — over-wing vs pressure, bonding, fire hazards | 31B Ch. 14, "Fueling and Defueling Procedures" | A | A | A | Taught |

Depth key: **A** = the agency examines the subject in depth (per the v2 listing). EASA depth is not shown: no EASA badge is claimed for this sheet.

---

## 2 · Concepts — the ideas, in plain language

<details>
<summary><strong>14.1 · Basic requirements — what every fuel system must do</strong> (Ch. 14, "Basic Fuel System Requirements")</summary>

- A **fuel system** is the whole chain — storage tanks, pumps, filters, valves, fuel lines, metering devices and monitoring devices — and it must deliver an **uninterrupted flow of contaminant-free fuel at the rate and pressure the engine needs, in every attitude and every maneuver** for which the aircraft is certified. No fuel pump may draw from more than one tank at a time, and there must be a means to prevent air entering the system.
- **Fuel system independence:** multiple storage/supply systems are arranged so that the failure of one component in one system cannot cause the loss of another system.
- **Lightning protection:** the system must be arranged so lightning — a direct strike, a swept stroke, or **corona/streamering** at a vent outlet — cannot ignite the fuel. A *corona* is a luminous discharge from a potential difference between aircraft and air; *streamering* is the branch-like ionized path that forms when a strike is imminent.
- **Storage:** each tank must withstand the loads of likely operating conditions, be isolated from personnel compartments and protected from unintended temperature influences, and hold at least one-half hour of fuel at maximum continuous power. Fuel must be retained under all likely conditions, with hazards to occupants minimized in a survivable emergency landing.
- **Jettisoning (dumping):** the storage system must be able to **jettison fuel safely when required for landing** — dump systems are part of the design, not an afterthought, and the crew must be able to determine total usable fuel and to remove or isolate the stored fuel safely.

</details>

<details>
<summary><strong>14.2 · AVGAS — the reciprocating-engine fuel</strong> (Ch. 14, "Reciprocating Engine Fuel—AVGAS")</summary>

- **AVGAS** is gasoline formulated for aircraft piston engines — a hydrocarbon compound refined from crude oil by fractional distillation. It is **very volatile and extremely flammable, with a low flash point**; turbine fuel is a kerosene type with a much higher flash point. Use only the fuel the manufacturer specifies; **mixing fuels is not permitted**.
- **Volatility** is how readily a liquid changes into vapor. Reciprocating engines want highly volatile fuel (it must vaporize in the carburetor), but the balance is narrow: too little volatility → hard starting, slow warm-up, poor acceleration, uneven distribution, oil dilution; too much → **detonation and vapor lock**. Aircraft gasoline is refined to a vapor pressure between **5.5 and 7.0 psi at 100 °F**.
- **Vapor lock** is AVGAS vaporizing inside a fuel line or component between tank and carburetor, so vapor blocks the flow of liquid fuel. Causes: excessively hot fuel, low pressure, excessive turbulence. It typically strikes on warm days in systems where an engine-driven pump *sucks* fuel from the tank, and on rapid climbs (tank pressure falls while the fuel is still warm). The most common prevention: **boost pumps in the tank pushing pressurized liquid fuel to the engine**.
- **Carburetor icing:** vaporizing fuel draws energy from its surroundings; moisture in the fuel-air mixture can freeze onto the discharge nozzle, throttle valve, venturi or induction walls, restricting flow until the engine loses power or stops. Most common at ambient temperatures of **30–40 °F**, possible much warmer in humidity; carburetor heat is the countermeasure.
- **Detonation** is the rapid, uncontrolled explosion of the fuel-air charge instead of a smooth directional burn — a shock wave hammering piston, pin, rod and crankshaft. Signs: pinging/knocking (hard to hear over propeller noise) and rising cylinder head temperature. Causes include **incorrect fuel**, high engine temperature at high power, preignition, extremely lean operation, and high rpm at low airspeed. Ignored, it leads to engine failure.
- **Preignition / surface ignition:** a sharp deposit or incandescent hot spot ignites the charge before the spark; the extended burn raises temperature and pressure until detonation follows. Maintenance duty: correct fuel, correct operation, plugs and valves checked, deposits investigated.
- **Octane rating** measures resistance to detonation against reference mixtures of iso-octane and heptane: an 80-octane fuel matches an 80/20 iso-octane/heptane blend. **Tetraethyl lead (TEL)** raises the anti-detonation quality beyond 100 (ratings above 100 are referenced to iso-octane + TEL mixtures) and also lubricates the valves. **Performance numbers** (e.g., 100/130) give lean-mixture and rich-mixture ratings. 100LL contains **2 milliliters of TEL per gallon**.

</details>

<details>
<summary><strong>14.3 · Fuel identification &amp; purity</strong> (Ch. 14, "Fuel Identification" / "Color of Fuel" / "Purity")</summary>

- With more than one fuel in the world, fuel must be **positively identified** and never put into a system not designed for it. Dyes do the quick identification work:
  - **100LL AVGAS — dyed blue** (the AVGAS most readily available in the United States);
  - **100 / 100-130 AVGAS — dyed green**;
  - **80/87 AVGAS — was dyed red** (no longer available);
  - **82UL and 115/145 — dyed purple**;
  - **all jet fuels — colorless or straw colored**, which distinguishes them from any dyed AVGAS.
- If AVGAS is **not of a recognizable color**, investigate: fuels may have been mixed or contaminated. **Do not release an aircraft for flight with unknown fuel onboard.**
- **Purity:** the contaminant that compromises AVGAS most often is **water**. Water is not removed by filters and strainers as easily as solid particles. It enters even with the caps in place: air in the tank's vapor space carries water vapor, temperature swings condense it on the tank walls, and it settles into the fuel and down to the **sump**. The chapter's countermeasure procedure: **fill the aircraft fuel tanks immediately after each flight**, which minimizes the vapor space where condensation forms.

</details>

<details>
<summary><strong>14.4 · Turbine fuels</strong> (Ch. 14, "Turbine Engine Fuel Types" / "Turbine Engine Fuel Issues")</summary>

- Three basic types, all fractionally distilled in the kerosene range, with **low volatility and low vapor pressure**; flash points range between **110 °F and 150 °F**:
  - **Jet A** — the most common turbine fuel in the continental United States; freezes at **–40 °F**.
  - **Jet A-1** — the most popular globally; freezes at **–52.6 °F**.
  - **Jet B** — a **wide-cut** blend of kerosene and gasoline; volatility and vapor pressure between Jet A and AVGAS; freezing point about **–58 °F**; found mainly in Alaska and Canada, where its higher volatility gives better cold-weather performance.
- **Water is the standing problem.** Turbine fuels always contain water — some dissolved, some **entrained** (held in suspension; jet fuel's greater viscosity keeps it suspended longer than in AVGAS).
- **Microbes live on that water.** Microorganisms gather where water rests at the bottom of the tanks, at the fuel-water interface, and form a **bio-film** that can clog filters, corrode tank coatings and degrade the fuel. Controls: **biocides** added to the fuel; **anti-ice additives** (such as FSII) also inhibit bacterial growth; and discipline — keep water to a minimum, drain sumps, monitor for settled water, investigate every water finding. Water in jet fuel is also an **icing** threat at the filters.

</details>

<details>
<summary><strong>14.5 · System layouts — how real systems are arranged</strong> (Ch. 14, "Aircraft Fuel Systems")</summary>

- **Gravity feed** — the simplest system, possible only when the tanks sit **above the engine** (the classic high-wing layout): gravity delivers the fuel, there is **no fuel pump at all**. The space above the fuel is **vented to maintain atmospheric pressure on the fuel as the tank empties**; with two wing tanks feeding together, the tanks are also vented to each other for equal pressure. Fuel runs from a screened tank outlet through a shutoff or multi-position selector valve, then through the **main strainer** (which often has a drain for sediment and water), to the carburetor or the primer.
- **Pump feed** — low- and mid-wing aircraft **cannot use gravity feed because the tanks are not above the engine**; pumps must move the fuel. The typical light system pairs **one electric and one engine-driven pump in parallel**: the engine-driven pump is primary; **the electric pump can supply fuel should the other fail, supplies fuel pressure while starting, and helps prevent vapor lock at high altitude**. Fuel is *not* drawn from both tanks at once (an emptied tank would feed air), so the vent spaces need not be interconnected.
- **High-wing with fuel injection** — gravity delivers fuel from the wing tanks to small **reservoir (accumulator) tanks** that consolidate liquid fuel; an electric auxiliary pump draws through the selector valve and strainer to the primer and the engine-driven pump; separated air/vapor is returned to the selected reservoir tank's vent space.
- **Twins** — two selector valves, one per engine, each able to receive fuel from a main tank on **either side**: this is **crossfeed** — an engine fed from the opposite side's tanks. On the large-reciprocating pattern (the chapter's DC-3 example), each engine's pump outlet can feed **either engine through a crossfeed line with cockpit-controlled valves**; hand wobble pumps (later, electric pumps) prime the system.
- **Jet transports** — a **distribution subsystem** (pressure fueling, defueling, transfer, jettison) plus a **feed subsystem**: usually **two in-tank boost pumps per tank** pump fuel through an engine shutoff valve; a manifold with **crossfeed valves lets any tank supply any engine**; boost-pump bypasses keep fuel flowing if a pump fails (engines are designed to run with no boost pump operating). Dedicated **transfer boost pumps** move fuel between tanks and, with the dump valves open, **jettison** it. **Surge tanks** outboard in the wings catch overflow and serve venting; venting must work in any attitude and quantity, sometimes needing check valves, float valves and multiple vent points in one tank. Fuel is usually **heated** (e.g., a fuel-cooled oil cooler) against icing. **Single-point pressure fueling** fills all tanks from one station.
- **Helicopters** — fundamentally the same systems: one or two tanks near the CG/main rotor mast, sometimes above the engine (gravity feed with vented tank, outlet strainer, shutoff valve, main filter), sometimes pump-fed with in-tank boost pumps, an electrically operated sump drain valve, and probes for quantity.

</details>

<details>
<summary><strong>14.6 · Tanks &amp; fuel lines</strong> (Ch. 14, "Fuel Tanks" / "Fuel Lines and Fittings")</summary>

- **Features common to most tanks:** made of noncorrosive material; **vented** through a vent cap or vent line; a low area called a **sump** where contaminants and water settle, fitted with a **drain valve** used to remove the impurities during the preflight walk-around; **baffling** to subdue fuel movement in maneuvers; and a **scupper** around the filler opening to drain away spilled fuel.
- **Rigid removable tanks** — a separate metal tank (typically 3003 or 5052 aluminium alloy or stainless steel; early tanks were terneplate — lead/tin-coated steel with folded, soldered seams), riveted and seam-welded against leaks, strapped into the airframe with padded straps. The airframe's structural integrity does **not** depend on the tank — which is exactly what makes it *not* integral.
- **Bladder tanks (fuel cells)** — a reinforced flexible tank that can be rolled up and installed through a small opening into a prepared structural bay, then unfurled and clipped smooth. **No wrinkles on the bottom surface** — they would block contaminants from reaching the sump. Seams exist only around installed features (vents, sump drain, filler). Bladders must **remain wet**: for extended dry storage, wipe the inside with clean engine oil per the manufacturer.
- **Integral tanks** — part of the wing or fuselage **structure itself is sealed** with a fuel-resistant two-part sealant to form the tank ("wet wing"): the highest volume for the lowest weight. Wing ribs and box members baffle the fuel; **baffle check valves** let fuel flow inboard to the boost pumps at the low points but not back outboard. Access panels (transport wings have more than a dozen) are sealed with an O-ring and an aluminium gasket **for electrostatic bonding**. Tank entry is a safety procedure: tank emptied, vapors purged, respiratory equipment, a full-time spotter outside.
- **Fuel lines** — rigid (aluminium alloy; stainless steel where debris, abrasion and heat threaten) with AN or MS fittings, or flexible synthetic-rubber hose with fiber braid (stainless braid outside on some). Lines and components are **electrically bonded and grounded** — flowing fuel generates static that must have a path to ground — and rigid lines ride in bonded cushion clamps at specified support intervals. Install hoses untwisted (the printed lay line shows twist), keep fuel lines separated from wiring (fuel line *below* wiring when separation is impossible), and never draw fittings together by threading — leave a small bend in a straight rigid run to absorb vibration and temperature strain.

</details>

<details>
<summary><strong>14.7 · Valves</strong> (Ch. 14, "Fuel Valves")</summary>

- Fuel valves shut off flow or route it where it is wanted. Light aircraft may have only one — the **selector valve**, which combines shutoff and selection in a single valve. Large aircraft have many, named by location and function (shutoff, transfer, crossfeed…), operated manually, by solenoid, or by electric motor.
- **Every fuel valve must positively identify its position at all times:** hand valves by **detents** (a spring-loaded pin locating in each position) plus labels and a directional handle — identifiable by feel and by sight; motor- and solenoid-operated valves by **position annunciator lights**, with FMS fuel pages showing valve positions graphically.
- **Cone (plug) valves** — a rotatable brass or nylon cone in a machined housing; passageways bored through the cone align with the chosen inlet port to flow, or with no port for OFF. A common light-aircraft selector.
- **Poppet valves** — rotating the handle turns a cam that lifts the poppet of the selected port off its seat while spring-assisted poppets close the unselected ports; detents lock each position, including the all-closed OFF.
- **Gate valves** — a sealed gate/blade slides across the flow path. Hand-operated gate valves serve transport aircraft as shutoff valves — notably **fire control valves** (no electrical power needed when the fire handle is pulled), defuel valves and boost-pump isolation valves; a thermal relief bypass relieves pressure trapped against the closed gate by temperature rise. **Motor-operated** gate (and plug) valves put a geared reversible motor on the same mechanisms for remote operation, with a manual override lever that also shows position. **Solenoid-operated** poppet valves snap open and closed very quickly: an opening solenoid's magnetic pull lifts the poppet and a spring locking stem holds it open; the closing solenoid releases the lock and a spring seats the poppet.

</details>

<details>
<summary><strong>14.8 · Pumps</strong> (Ch. 14, "Fuel Pumps")</summary>

- Other than gravity-feed aircraft, **every aircraft has at least one fuel pump per engine**. The **engine-driven pump is the primary delivery device**. **Auxiliary (boost) pumps** provide fuel under positive pressure to the engine-driven pump, deliver **during starting** (when the engine-driven pump is not yet up to speed), **back up the engine-driven pump during takeoff and at high altitude against vapor lock**, and on many large aircraft **move fuel from tank to tank**.
- **Hand-operated (wobble) pumps** — older aircraft: double-acting vane-type pumps that deliver on **each stroke** of the handle; they back up the engine-driven pump, transfer fuel tank to tank, and prime the system for starting.
- **Primer pumps** — simple single-acting piston pumps (pull the knob aft to draw fuel in, push forward to pump it **through lines to the engine cylinders**) used to prime the engine for starting; modern light aircraft often pair an electric auxiliary pump with a hand primer.
- **Centrifugal boost pumps** — the most common auxiliary pump, especially on large and high-performance aircraft: an electric-motor-driven impeller, usually **submerged in the tank** (or just outside its bottom, with a pump-removal valve so it can be changed without draining the tank). It is a variable-displacement pump — fuel enters at the impeller's center and is expelled outward; an outlet check valve prevents backflow, and a bypass lets the engine-driven pump draw fuel if the boost pump is off. In-tank placement keeps **positive pressure throughout the system regardless of temperature, altitude or attitude — preventing vapor lock**.
- **Ejector pumps** — a small line recirculates boost-pump outflow through a **venturi**; the low pressure formed draws fuel from outside the pump's baffled tank section into it. Together with baffle (flapper) check valves, ejectors keep a **positive head of fuel at the pump inlet** so the pump cannot cavitate and stays cooled by fuel.
- **Pulsating electric (plunger) pumps** — the small, inexpensive auxiliary pump of general aviation: a solenoid-driven plunger cycles to draw and discharge fuel in pulses.
- **Vane-type pumps** — the engine-driven primary pump on many installations: rotating vanes move a fixed volume per revolution; a relief valve bypasses excess delivery, and **compensated** versions let inlet-air pressure assist or resist the relief mechanism so delivery stays correct with altitude and turbocharger pressure.

</details>

<details>
<summary><strong>14.9 · Filters &amp; strainers</strong> (Ch. 14, "Fuel Filters")</summary>

- **All aircraft fuel systems have filters and strainers** so the fuel reaching the engine is free of contaminants. **Strainers** are relatively coarse wire mesh: they trap large pieces of debris — and **do not inhibit the flow of water**. **Filters** are fine mesh: they trap fine sediment (thousandths of an inch) and **also help trap water**. The terms are sometimes used interchangeably; the chapter's distinction stands. **Micronic filters** (turbine aircraft) capture particles of **10–25 microns** (a micron is 1/1,000 of a millimeter).
- The **first** cleaning device is at the **tank outlet**: the outlet sits above the sump, and a screen — **finger screens** on light aircraft — traps contaminants trying to leave the tank; with in-tank boost pumps the strainer sits at the pump inlet. Large screen area lets debris accumulate while fuel still flows; scheduled inspection and cleaning are required.
- An **additional main strainer** is required between the tank outlet and the metering device, at the **low point** of the system, **equipped with a drain for preflight sampling and draining**. On light aircraft it is the **gascolator** — a strainer/filter with a sediment bowl (traditionally glass for quick visual checks) whose trapped debris and water can be inspected and discarded.
- Downstream filtration separates water too: **water, which is heavier than fuel, becomes trapped** in the separator element and settles in the strainer bowl — the same density fact that puts water in the tank sump.

</details>

<details>
<summary><strong>14.10 · Quantity &amp; monitoring</strong> (Ch. 14, "Fuel Quantity Indicating Systems" and its subsections)</summary>

- Every fuel system must have a quantity indicator. The simple end needs no electrical power: a **sight glass** (a tube open to the tank, filling to tank level) and **float-and-rod** gauges through the filler cap. Mechanical gauges keep the float but drive a pointer through a crank-and-pinion or a **magnetic coupling**.
- **DC electric indicators** — the float moves an arm across a **variable resistor (tank unit)** wired in series with one coil of a **ratiometer** indicator; the current change moves the pointer. Digital indicators read the same resistance signal electronically.
- **Capacitance systems** — the large/high-performance standard, with **no moving parts in the tank**. Probes (tank units) of two concentric plates extend top to bottom of the tank, several per tank wired in parallel. The plates are a fixed distance apart, so capacitance can change only through the **dielectric constant of what separates them — fuel, air, or a ratio of the two** as the level changes. A bridge circuit with a **reference capacitor** totals the probes' capacitance and translates the difference into quantity, **calibrated in pounds**; because probes sit in different fuel depths as the aircraft maneuvers, the *total* stays steady. A **compensator unit**, mounted low so it is always covered, corrects for temperature-driven changes in fuel density and dielectric constant. A **summation unit** adds all tanks for total quantity (used by the crew and the flight management computer), and **drip sticks** give a mechanical cross-check with no electrical power at all.
- **Fuel flowmeters** show real-time fuel use: on injected light aircraft, a pressure gauge calibrated in gallons or pounds per hour reads injector pressure drop — with a trap: a **clogged injector raises the pressure (and the indicated flow) while real flow falls**; check against EGT. Large recips use vane-type volume meters; turbine systems use mass-flow sensing (with temperature compensation).
- **Fuel temperature gauges** warn when fuel temperature approaches the point where **ice can form in the system, especially at the filter**. **Fuel pressure gauges** verify delivery to the metering device (direct Bourdon-tube on light aircraft; differential types compare fuel pressure with inlet air pressure). **Pressure warning signals** close the loop: a pressure switch whose contacts close when pressure falls too low lights the annunciator — turbine aircraft put a **low-pressure warning switch at the outlet of each boost pump**, so a failing pump announces itself. **Valve-in-transit lights** (contacts in the valve, lit while it travels, out at fully open or closed) and OPEN/CLOSED annunciators on the fuel panel complete the monitoring picture.

</details>

<details>
<summary><strong>14.11 · Repair</strong> (Ch. 14, "Fuel System Repair")</summary>

- Any evidence of malfunction or leak is addressed **before release for flight** — fire, explosion and in-flight fuel starvation give fuel-system irregularities top priority. Troubleshooting traces the fuel flow logically from tank to engine, ruling out each component in sequence, guided by the manufacturer's diagrams and charts.
- **Locating leaks:** close visual inspection; leaks usually trace to a connection point or an internal component leak. Leaking fuel leaves a mark where it travels and a stronger odor; gasoline may show its dye or a dirt-free washed area; jet fuel evaporates slowly and becomes visible as dirt settles into it. A leak where vapors can collect must be repaired before flight; some external leaks may be deferred, with the source determined and monitored.
- **Leak classification** — by the size of the wetted area the leak forms in **30 minutes**:
  - **Stain** — less than **¾ inch** in diameter;
  - **Seep** — **¾ to 1½ inches**;
  - **Heavy seep** — **1½ to 4 inches**;
  - **Running leak** — fuel pools and actually **drips** from the aircraft.
- **Gaskets, seals and packings:** a leak is often cured by replacement — always a **new** gasket/seal/packing, correct by part number, within its stamped shelf life, on completely cleaned mating surfaces, torqued per the manufacturer. Never reuse the old one.
- **Tank repairs match the construction:** welded tanks are welded (tank removed and **purged of vapors first** — steam cleaning, hot water or inert gas — before any welding); riveted tanks are riveted, seams coated with fuel-resistant compound; soldered terneplate tanks are soldered, with flux removed afterwards; bladder tanks are **patched** with manufacturer-approved material and overlap (through-damage gets internal *and* external patches), and a bladder that seeps beyond limits is replaced — it must stay wetted or be oil-coated in storage; integral-tank leaks at access panels are fixed by replacing the panel seal with the proper compound and bolt torque, other integral leaks follow the manufacturer's process and leak checks before refilling. Minor seepage in some metal tanks can be repaired by **sloshing** — an approved fuel-resistant compound coating the whole inner surface — only where the manufacturer approves it as airworthy. Corrosion (including microbial corrosion) found during a repair is identified and treated then, even if it did not cause the leak.
- **Fire safety while repairing:** fuel vapor + air + an ignition source are the three requirements for a fuel fire; the technician's job is to keep them from ever meeting.

</details>

<details>
<summary><strong>14.12 · Contamination &amp; servicing</strong> (Ch. 14, "Fuel System Servicing")</summary>

- Servicing doctrine in one line: **daily draining of strainers and sumps**, periodic filter changes and inspections, and thorough visual inspection — because delivering clean fuel to the engine is the goal and vigilance is continuous.
- **Water** — the most common contaminant. Dissolved water cannot be seen; **entrained** water clouds the fuel, and the cloudiness settles toward the bottom as the water slowly sinks out. Condensation is the steady source: vapor in the tank's air space condenses when temperature changes and **sinks to the bottom of the tank into the sump, where it can be drained off before flight** — though time is needed, and on some aircraft a large quantity must be drained before settled water reaches the valve. Traps to know: an aircraft sitting long with partially full tanks is a concern; fuel below freezing can hold entrained water as ice that only reaches the sump when it melts.
- **Solid particles** — dirt, rust and debris, trapped by the strainer/filter chain (unit 14.9) and settled into sumps.
- **Surfactants** — soap-like contaminants (from fuel handling) that degrade filter/separator performance; clay filter elements in the dispensing chain remove them.
- **Microorganisms** — the jet-fuel problem of unit 14.4: bio-film at the fuel-water interface clogging filters and corroding coatings; controlled by minimizing water and by biocides.
- **Foreign fuel contamination** — contamination with a fuel not intended for the aircraft is **possibly the worst type**: the wrong fuel can destroy an engine (unit 14.3's identification discipline and the misfueling safeguards of unit 14.13 exist to prevent it).
- **Detection:** samples from all drains, taken and inspected regularly — the sump sample in its clear cylinder is **examined for the presence of contaminants**; fuel from a truck is visually checked to be **bright and clean**; particles found in filters are identified and investigated.
- **Contamination control** is a chain that starts long before the aircraft: fuel-farm and truck handling safeguards, filters, testing and treatments — and it is never taken for granted. Onboard: systems maintained to the manufacturer's specifications, samples from all drains on a regular basis, filters changed at the specified intervals, and every potential contamination situation investigated and remedied. Above all: **no one puts fuel into an aircraft tank unless absolutely certain it is the correct fuel.**

</details>

<details>
<summary><strong>14.13 · Fueling &amp; defueling</strong> (Ch. 14, "Fueling and Defueling Procedures")</summary>

- **Always fuel and defuel outside**, never in a hangar where vapors accumulate. Confirm the procedure for an unfamiliar aircraft first — tanks may need a prescribed **sequence** to prevent structural damage.
- Two processes: **over-the-wing refueling** (cap opened on the upper wing/fuselage, nozzle inserted — like refueling an automobile) and **pressure refueling** (a locking nozzle on the fueling station at the bottom/front/rear of the tank; gauges monitored; an automatic shutoff may close the fueling valve when the tanks are full).
- **Correct fuel first.** The fuel type is placarded at the fill port or fueling station; if there is *any* question, consult the pilot in command, knowledgeable personnel or the manual **before proceeding**. A built-in safeguard: a turbine-fuel over-wing nozzle is **too large to fit** the filler opening of a gasoline aircraft.
- **Static discipline:** aviation fuel nozzles carry **static bonding wires that must be attached to the aircraft before the fuel cap is opened**; fueling from a truck, **connect a static bonding cable from the truck to the aircraft** (truck parked parallel to the wings, brake set, wheels chocked, approached slowly, never backed toward the aircraft). Keep the nozzle in constant contact with the filler neck, never leave it unattended in the spout, clean the area around the fill port, protect the surface from the hose — and when finished, double-check every cap secured and the bonding wires removed and stowed.
- **Defueling** follows the **same safety procedures as fueling**: outside, fire extinguishers on hand, **bonding cables attached to guard against static buildup**, experienced personnel only. Pressure-fueled aircraft normally defuel through the pressure fueling port (in-tank boost pumps can pump the fuel out); over-wing aircraft drain through the sump drains. Fuel out for contamination is **never mixed** with other fuel; good defueled fuel is reused only as the manufacturer allows, into clean tanks only.
- **Fire hazards:** the most controllable of fire's three ingredients is the **ignition source** — no open flame, no smoking, avoid operating electrical devices, **radio and radar use is prohibited**; vapors travel well beyond the tank opening and a single spark, **even from static electricity**, can ignite them. Refueling clothing should not promote static (cotton proven safe; avoid synthetics such as nylon). Small spills are wiped up immediately; larger spills flooded with water — **never sweep** spilled fuel. **Class B fire extinguishers**, charged and accessible, with personnel who know where they are and how to use them.

</details>

---

## 3 · Formulas & worked numbers

| Relation | Form | Workbook anchor | Typical error |
|---|---|---|---|
| Leak classification (30-minute wetted area) | stain **< ¾ in** · seep **¾–1½ in** · heavy seep **1½–4 in** · running leak = pools and drips | Ch. 14, "Fuel Leak Classification" | Calling any visible wetness a "running leak" — the classes are measured, not impressionistic |
| Turbine fuel density (chapter's transport example) | **6.7 lb per U.S. gallon** | Ch. 14, jet transport fuel system example | Using the AVGAS figure for jet fuel — or vice versa (see flag F-2: the 6 lb/gal AVGAS standard itself lives in 30B Ch. 6) |
| AVGAS vapor pressure | **5.5–7.0 psi at 100 °F** | Ch. 14, "Vapor Lock" | Treating vapor lock as a fuel-quality defect — it is a temperature/pressure condition of a sound fuel |
| Turbine fuel flash points | **110–150 °F** (vs AVGAS's low flash point) | Ch. 14, "Turbine Engine Fuel Types" | Assuming jet fuel "cannot burn" — it sustains a continuous flame once ignited |
| Freezing points | Jet A **–40 °F** · Jet A-1 **–52.6 °F** · Jet B **≈ –58 °F** | Ch. 14, "Turbine Engine Fuel Types" | Swapping Jet A and Jet A-1 figures |
| 100LL lead content | **2 ml TEL per gallon** | Ch. 14, "Octane and Performance Number Rating" | Reading "low lead" as "no lead" |
| Micronic filter capture | **10–25 microns** (1 micron = 1/1,000 mm) | Ch. 14, "Fuel Filters" | Crediting the coarse tank strainer with micronic performance — strainers pass water and fines by design |
| Engine water-tolerance standard (certification summary) | engine must run on fuel saturated with water at 80 °F **+ 0.75 cm³ free water per gallon**, cooled to the most critical icing condition | Ch. 14, "Basic Fuel System Requirements" | Reading a certification test standard as a servicing allowance — service fuel must be contaminant-free |
| Carburetor-icing band | most common at **30–40 °F** ambient, possible much warmer when humid | Ch. 14, "Carburetor Icing" | Assuming carb ice needs freezing weather |

---

## 4 · Summary — the sheet on one screen

- The fuel system's one job: uninterrupted, contaminant-free fuel at the right pressure and flow in every attitude — with independence between systems, lightning protection, and a safe way to jettison and to isolate the fuel.
- AVGAS is volatile by design; the same volatility gives vapor lock and carburetor icing, and its anti-knock quality is measured in octane/performance numbers built with TEL. Jet fuels are kerosene-range, calmer, and carry water — and microbes — as their standing problem.
- Fuel is identified by dye: 100LL blue, 100 green, 80/87 red, jet fuel colorless/straw. Unknown fuel means the aircraft does not fly.
- Gravity feed works only with the tanks above the engine and has no pump; everywhere else, pumps move the fuel — engine-driven primary, electric boost for starting, backup and vapor-lock suppression. Crossfeed lets an engine drink from the other side's tanks.
- Tanks are rigid removable, bladder, or integral (structure itself, sealed) — all vented, all with a sump at the low point where water and debris settle for draining, because water is heavier than fuel and does not mix with it.
- Strainers stop debris, not water; fine filters also help trap water; the gascolator bowl collects both where you can see and drain them. Quantity is read by float-and-resistor on simple aircraft and by capacitance probes — dielectric changing as fuel replaces air — on large ones.
- Leaks are classified by measured size (stain/seep/heavy seep/running) and repaired by matching the tank's construction; fueling and defueling are static-electricity operations first: bond before the cap opens and before fuel moves, outside, with ignition sources excluded and Class B extinguishers at hand.

## 5 · Application & exam traps

- **Gravity feed is height, not suction.** The tanks sit above the carburetor and the fuel's own weight does the work; the tanks are *vented*, never pressurized, and there is no venturi in the line.
- **The boost pump's job description is starting + backup.** It supplies pressure for starting, backs up the engine-driven pump in flight, and suppresses vapor lock. It does not add power, mix fuel and air, or return excess fuel.
- **Crossfeed ≠ transfer.** Crossfeed lets an *engine* draw from the other side's tanks (balance, engine failure). Moving fuel *tank to tank* is the transfer system's job on transports — the selector position does not do it, and crossfeed never bypasses the strainer.
- **Strainers do not stop water.** Any answer crediting the coarse strainer with water removal is wrong; water is handled by settling (sump), by fine filters/separators that help trap it, and by draining — which is why samples come from the low points, before the first flight.
- **Water sinks; it never floats, dissolves away or evaporates out.** Free water is heavier than fuel and immiscible — sumps and drains exist at low points precisely because of that.
- **Capacitance quantity reads dielectric, not level hardware.** Fuel replacing air between the probe plates changes capacitance. Float + variable resistor is the *DC electric* system; weighing and outlet pressure are not quantity systems at all.
- **Colours are a safety check, not trivia:** blue = 100LL, green = 100, red = 80/87, purple = 82UL/115-145, jet fuel = colorless/straw. An unrecognizable color means mixed or contaminated fuel — investigate, and never release an aircraft with unknown fuel.
- **Bonding comes before the cap and before the flow.** Static builds *as fuel flows*; bonding attached after fuel starts moving leaves the most dangerous moment unprotected — for defueling exactly as for fueling.
- **The three tank types are three different objects:** rigid removable = a separate metal tank strapped in (structure does not need it); bladder = a flexible cell unfurled inside a bay; integral = the structure itself, sealed. Swapping their descriptions is the standard distractor set.
- **A blocked vent starves the engine quietly.** The vent holds atmospheric pressure on the fuel as the tank empties; without it, vacuum builds, flow stops — the vent is not an overflow, an inspection hole, or a vapor path to the engine.
- **Leak classes are measured in 30 minutes.** Stain < ¾ in, seep to 1½ in, heavy seep to 4 in, running = dripping. And a leak where vapors can collect is repaired before flight regardless of class.
- **The primer injects fuel for starting** — into the intake or cylinders. It does not pressurize tanks, drain strainers, or prime the oil pump.

## 6 · Agency complements

- **Transport Canada (25.0):** the TC set in the bank (AF-250, draft conversions) tracks Chapter 14 for system types, pumps, strainers, crossfeed, priming, venting, tank types, water behaviour, quantity and fueling safety. Five SP-080 servicing items (fueling bonding, fuel colour identification, defueling precautions, misfuelling action, sump samples) were also confronted here: their references name the 30B Chapter 1 servicing chapter, but their taught content is Chapter 14 doctrine and each was verified against it — dual-source items, recorded as such in the confrontation. One SPE 15.1 item (AV-SP-05-005, capacitance quantity) completes the perimeter; its 31B locator names a chapter title the manual does not carry and is the subject of dossier candidate D-A11-01 (reference only).
- **FAA (AMA):** identical workbook scope. The FAA bank's own fuel-system set is confronted in the FAA phase of the production plan, not in this wave.
- **ANAC (BAS.09/CEL.13):** the listing anchors A11 to BAS.09 (shared with C11 ground handling) and CEL.13 (shared with A09/A10). The ANAC items are confronted in the ANAC phase, not in this wave.
- **EASA:** no complement claimed — Part-66 Appendix I has not been imported, so no EASA depth or badge is asserted (listing rule).

## 7 · References & traceability

- **Fonte workbook: FAA-H-8083-31B, Chapter 14, "Aircraft Fuel System"** — read in full for this sheet (basic requirements · AVGAS and its behaviour · fuel identification and purity · turbine fuel types and issues · system layouts for single-engine, twin, large reciprocating, jet transport and helicopter aircraft · tanks and fuel lines · valves · pumps · filters · quantity indicating, flowmeters and gauges · repair and leak classification · servicing and contamination · fueling and defueling procedures).
- No co-source was used for this sheet's teaching text. Items in the confrontation whose references name another document (the 30B Chapter 1 servicing chapter for the SP-080 cluster; 30B Chapter 6 for AF-250-001) were judged against Chapter 14 first and the dual-source situation recorded in the confrontation report — nothing was imported into the sheet from those documents.
- Listing anchor: v2 listing §4.1 (A11, Class B, A/A/A · L2, TC Airframe 25.0 · FAA AMA · ANAC BAS.09/CEL.13) and §6.2 disposition table (31B Ch. 14 → A11, "Exame").
- Bank traceability: confrontation report `confronto-airframe-fuel.md` — 21 items confronted, proposed `sheetIds` per item, two dossier candidates (D-A11-01 reference-only; D-A11-02 SEM LASTRO pattern).
- **Read the original in the Library: FAA-H-8083-31B, Chapter 14.**

**Three-review gate:** ① Technical fidelity — every teaching statement traced to Ch. 14 above; the flags (F-1/F-2/N-1/N-2) record exactly where the chapter ends (AVGAS weight figure, expansion-space rule) and where its terminology is finer than the bank's (strainer vs filter). ② Curricular — scope, depth A and badges match listing §4.1; EASA withheld per the listing rule. ③ Examiner — traps section built from the confronted bank's actual distractor patterns (gravity-by-suction, boost-pump power, crossfeed-as-transfer, strainer-stops-water, water floats, capacitance-by-float, bonding-after-flow, tank-type swaps). **Gate: PASS WITH FLAGS** (F-1, F-2, N-1, N-2 as recorded).
