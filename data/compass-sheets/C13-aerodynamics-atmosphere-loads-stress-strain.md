# C13 — Aerodynamics, Atmosphere, Loads & Stress/Strain

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **C13** (Layer 1 — universal technical core, General / Standard Practices family) |
| Workbook anchor | **FAA-H-8083-30B, Chapter 5 — Physics for Aviation** (atmosphere spans, fluid mechanics, stress/strain, and the "Aircraft Theory of Flight" block) + **FAA-H-8083-31B, Chapter 2 — Aerodynamics, Aircraft Assembly, & Rigging** (aerodynamics span only: Basic Aerodynamics, The Atmosphere, Aerodynamics & the Laws of Physics, Airfoil, Thrust & Drag, Stability & Control, auxiliary devices, high-speed overview) — both read in full for this sheet |
| Declared support (NOT read — no statement in this sheet rests on it) | FAA-H-8083-25C (PHAK) Ch. 4 / 5 / 12 — the PHAK PDF is not in the local corpus; see flag F-C13-4 |
| Listing v2 anchors | TC SP-M 1.0, Airframe 11.0 · FAA AMG/AMA · ANAC BAS.05, CEL.02 |
| Class / depth | Class B · C/C/C · L2 |
| Agency coverage (listing v2) | TC: covered · FAA: covered · ANAC: covered · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA badge is claimed) |
| Gate verdict | **PASS WITH FLAGS** — flags F-C13-1 to F-C13-4 and notes N-C13-1 to N-C13-3 in §6 |

## 2. What this sheet is — and is not

This sheet teaches the physics of flight an AMT is examined on: the atmosphere the aircraft flies in (composition, pressure, density, humidity, the standard atmosphere), the laws that govern flight (Newton's laws, Bernoulli, fluid pressure, the gas laws), the loads the airframe carries (stress in its five forms, strain), and the theory of flight itself (the four forces, lift, the airfoil, the boundary layer, stability, high-lift devices, high-speed flight) — read in the two workbooks the listing assigns: FAA-H-8083-30B Chapter 5 and the aerodynamics span of FAA-H-8083-31B Chapter 2.

It is **not** a mathematics sheet, **not** a rigging sheet, and **not** a structures sheet. Chapter 5 is shared with **C01** (listing §6.1: Ch. 5 → C01 + C13): C01 teaches the chapter's calculation core (shop mathematics, measurement, and the physics formulas as calculation), and C01's own agency-complements section assigns this sheet the deepening of its stress/strain and atmosphere units "toward flight loads". This sheet therefore teaches the chapter's atmosphere, fluid, stress/strain and theory-of-flight spans at flight depth, and dispositions the pure calculation spans to C01 (§6, N-C13-1) instead of re-teaching them. Chapter 2 of the 31B is shared three ways: its **assembly and rigging** spans are **A07**, its **rotary-wing block** is **A08**, and only the aerodynamics span is taught here. Hydraulic *application* of Pascal's law is **A09**; materials behaviour under stress is **C03 / A01**; the weighing and CG *method* is **C09**.

One honest limit belongs in this section, not buried: the word **"Loads"** in this sheet's title is covered by the workbooks only as force equilibrium, the five forms of stress, strain, and the G figures inside the acceleration and circular-motion examples. **Load-factor doctrine** — limit load factor, the V-n diagram, maneuvering and gust loads — appears **nowhere** in either workbook (verified by full-text search: *load factor* = 0 occurrences in both chapters). Its curricular home is the declared support, PHAK Chapter 5, which is not in the local corpus and was not read. The gap is flagged (F-C13-2), never filled.

> **Read the original.** This sheet is a study summary. The complete, authoritative texts are FAA-H-8083-30B, Chapter 5 and FAA-H-8083-31B, Chapter 2, available in the Hangar 101 Library. Where this summary and the handbooks differ, the handbooks govern — always study the original chapters before the exam.

## 3. The chapters at a glance

FAA-H-8083-30B Chapter 5, "Physics for Aviation", is the handbook's physics chapter: matter, density and specific gravity; energy; force, work, power and torque; simple machines; stress and strain; motion and Newton's laws; circular motion; heat; pressure and the gas laws; fluid mechanics (buoyancy, fluid pressure, Pascal, Bernoulli); sound; then a full atmosphere block (composition and layers, pressure, density and density altitude, water content, the standard atmosphere); and finally the "Aircraft Theory of Flight" block — four forces, lift by Bernoulli and by Newton, airfoils, boundary layer, vortices, axes, stability, flight controls, tabs, high-lift devices, high-speed aerodynamics, and closing spans on helicopter, weight-shift and powered-parachute flight. C01 takes the chapter's mathematics and calculation core; this sheet takes the atmosphere, the flight-facing laws, stress/strain, and the whole theory-of-flight block.

FAA-H-8083-31B Chapter 2, "Aerodynamics, Aircraft Assembly, & Rigging", opens with the aerodynamics span this sheet teaches: basic aerodynamics and the atmosphere (pressure as F = AP, the density rules, humidity), the laws of physics applied to flight (conservation of energy, relative wind, Newton's three laws, Bernoulli), the airfoil (shape, fineness ratio, L/D, camber, aspect ratio, angle of incidence vs. angle of attack, center of pressure travel, the burble point), thrust and drag (the four forces; parasite, profile and induced drag; wingtip vortices), center of gravity, the axes, stability and control (static and dynamic; longitudinal, directional and lateral; Dutch roll), primary and trim controls, auxiliary lift devices (augmenting and decreasing), winglets, canard wings, wing fences, control systems for large aircraft in awareness depth, and a high-speed aerodynamics overview closing on the Mach bands. The chapter then turns to rotary-wing assembly and rigging (A08) and fixed-wing assembly and rigging (A07) — outside this sheet.

## 4. Units

<details>
<summary><strong>Unit 1 — The atmosphere: composition and layers</strong> — the ocean of air the aircraft operates in (30B Ch. 5).</summary>

- The atmosphere is a mixture of gases plus foreign matter (pollen, dust, bacteria, soot, volcanic ash, spores). Its composition stays almost constant with height, but its **density diminishes rapidly with altitude**: about six miles up the air is too thin to support respiration, and at about twelve miles there is not enough oxygen to support combustion except in specially designed turbine airplanes.
- Temperature does **not** decrease uniformly with altitude: it falls steadily to about 7 miles, stays almost constant near **−55 °C** to about 20 miles, then rises again. Between 12 and 30 miles, solar ultraviolet acting on oxygen produces the thin **ozone** layer that filters out part of the sun's lethal ultraviolet.
- The atmosphere is divided into layers with gradual transitions. The one sharply defined boundary is the **tropopause** — the point at which the decrease of temperature with altitude abruptly ceases — between the first and second layers.
- The four layers, as the chapter names them: **troposphere** (surface to about 35,000 ft at middle latitudes; 28,000 ft at the poles to about 54,000 ft at the equator; large changes in temperature and humidity, generally turbulent, nearly all cloud formations, and about **three-fourths of the total weight of the atmosphere**), **stratosphere** (to an average of 60 miles), **ionosphere** (about 50 to 300–600 miles, characterised by ions and free electrons), and **exosphere** (from about 600 miles outward; the chapter also calls this outer layer the mesosphere).
</details>

<details>
<summary><strong>Unit 2 — Atmospheric pressure</strong> — the weight of the air above (30B Ch. 5).</summary>

- Atmospheric pressure is the weight of the air above a point. On a standard day at sea level, a 1-in² column of air extending to the top of the atmosphere weighs **14.7 lb** — so standard sea-level pressure is **14.7 psi = 29.92 "Hg = 760 mm Hg = 1013.2 millibars**.
- Because pressure at any altitude is the weight of the air above it, **pressure decreases as altitude increases**: the air above an area at 15,000 ft weighs less than the air above an area at 10,000 ft.
- Two instruments measure it. The **mercury barometer**: gravity tries to run the mercury out of the inverted tube, atmospheric pressure on the dish tries to keep it in; the column stabilises where the two balance (29.92 in under standard conditions). The **aneroid barometer** is the practical aircraft instrument — aircraft **altimeters are aneroid barometers** calibrated in feet: at 10,000 ft the standard pressure is 20.58 "Hg (10.10 psi), and an altimeter sensing 10.10 psi points to 10,000 ft.
- Pressure relations the chapter fixes: 1 psi = 2.04 "Hg = 51.7 mm Hg = 68.9 millibars.
</details>

<details>
<summary><strong>Unit 3 — Atmospheric density and density altitude</strong> — why thin air costs performance (30B Ch. 5).</summary>

- Both temperature and pressure decrease with altitude, but **pressure drops more rapidly than temperature** — so **density decreases with increased altitude**. (This is the exact sentence the bank's AF-110-007 tests.)
- By the general gas law, pressure and temperature determine a gas's density; since standard pressure and temperature are associated with each altitude, a standard density is associated with each altitude too.
- **Density altitude** (symbol Hd) is the altitude at which the density is the same as the standard density for that altitude. It is **not** necessarily true altitude: on a day of higher-than-standard pressure and lower-than-standard temperature, the density that is standard at 10,000 ft may occur at an actual 12,000 ft. **Density altitude is a calculated altitude obtained by correcting pressure altitude for temperature** — the definition AF-110-008 tests verbatim.
- The 31B states the same physics as two rules (Unit 29): density varies **directly** with pressure and **inversely** with temperature — and adds the performance consequence: an aircraft flies faster at high altitude on the same horsepower because thin air offers less resistance.
</details>

<details>
<summary><strong>Unit 4 — Water content: humidity, dew point, and engine power</strong> (30B Ch. 5).</summary>

- The air is rarely completely dry. **Fog** is minute droplets of water held in suspension (clouds are composed of fog); **humidity** is water vapour — an invisible gas truly mixed with the air, not suspended liquid.
- **Absolute humidity** is the actual amount of water vapour in a mixture of air and water (grams per cubic metre or pounds per cubic foot). The higher the temperature, the more vapour air can hold; air holding all it can at the prevailing temperature and pressure is **saturated**.
- **Relative humidity** is the ratio of the vapour actually present to the amount at saturation, at the same temperature and pressure, expressed as a percentage. If temperature drops while absolute humidity stays constant, relative humidity **increases** (less vapour is needed to saturate colder air).
- **Dew point** is the temperature to which humid air must be cooled, at constant pressure, to become saturated; below it, condensation occurs. **Vapour pressure** is the portion of atmospheric pressure exerted by the moisture, and it is directly related to the dew point.
- Humidity costs performance, mainly at takeoff. **Humid air is less dense than dry air**, so allowable takeoff gross weight is generally reduced in consistently humid areas. A reciprocating engine loses power: water vapour is incombustible, displaces air (loss of volumetric efficiency) and enriches the effective mixture — manifold pressure may need to be increased above the dry-air recommendation to restore takeoff power. Fog droplets absorb tremendous heat vaporising in the cylinders, which lowers temperature enough to **suppress detonation** — but fog still decreases horsepower output.
</details>

<details>
<summary><strong>Unit 5 — The standard atmosphere</strong> — the reference every performance figure assumes (30B Ch. 5).</summary>

- Performance computed from flight tests or wind-tunnel tests needs a fixed reference, because real conditions never repeat exactly. The reference in use in the United States is the **U.S. Standard Atmosphere**, approximating average conditions at 40° latitude.
- Standard sea-level conditions: **pressure P0 = 29.92 "Hg · temperature T0 = 15 °C (59 °F) · gravity G0 = 32.174 fps/s**. (AF-110-006 tests exactly this pair — note the trap: 59 is the Fahrenheit value, not a Celsius one.)
- The U.S. Standard Atmosphere agrees with the **ICAO Standard Atmosphere** over their common altitude range, and the ICAO standard has been adopted by most of the principal nations.
- The chapter's altitude table (Fig. 5-75) ties the three together: as altitude rises, temperature falls (59 °F at sea level to −69.7 °F at 36,089 ft, then constant) and the speed of sound falls with it (761 mph at sea level to 660 mph) — temperature, not pressure, is what the speed of sound follows.
</details>

<details>
<summary><strong>Unit 6 — Newton's laws are the laws of flight</strong> (30B Ch. 5; the same three laws open the 31B span).</summary>

- **First law (inertia):** objects at rest tend to remain at rest and objects in motion tend to remain in motion at the same speed and in the same direction, unless acted on by an external force. An aircraft in steady, unaccelerated flight continues in that state for the same reason (AF-110-001).
- **Second law:** when a force acts on a body, the rate of change of momentum is proportional to the applied force — **F = MA**, with mass = weight ÷ gravity. The chapter derives the thrust formula from it: **Force = W (Vf − Vi) ÷ (G × t)**. Worked example, recomputed: 150 lb of air per second accelerated from 100 fps to 1,200 fps gives 150 × 1,100 ÷ 32.2 = **5,124 lb of thrust**.
- **Third law (action and reaction):** for every action there is an equal and opposite reaction; forces always occur in pairs. A propeller pushing air backward with 500 lb is pushed forward by the air with 500 lb; a turbofan accelerating air to the rear produces thrust as the reaction. The 31B illustrates the same law with the recoil of a fired gun.
- The unit of force is the pound in the English system and the **newton** in the metric (1 lb = 4.448 N). A metric F = MA calculation from the bank, recomputed: 10 kg × 3 m/s² = **30 N** (AV-SP-01-005).
</details>

<details>
<summary><strong>Unit 7 — Motion for flight: speed, velocity, acceleration, G</strong> (30B Ch. 5).</summary>

- **Speed** is how fast an object moves — distance divided by elapsed time — and says nothing about direction. **Velocity** is speed in a particular direction; it is a **vector** quantity (a line whose length is the value and whose arrow is the direction), and it must be recalculated every time direction changes. An aircraft flying a circular pattern at constant speed is constantly changing velocity.
- Velocity vectors add by **vector analysis**: the aircraft's velocity vector and the wind's velocity vector combine into the resultant vector actually flown.
- **Acceleration** is the rate of change of velocity: **A = (Vf − Vi) ÷ t**. Worked example, recomputed: an F-15 accelerating from 400 to 1,200 mph in 20 s averages 40 mph/s = **58.7 fps/s** (× 1.467); divided by gravity's 32.2 fps/s, the pilot experiences **1.82 G**. To convert mph to fps, divide by 1.467.
- Speed/velocity and acceleration as *calculation* are C01's core (its Unit 1.3); this unit keeps the flight meaning — velocity is what the relative wind answers to, and acceleration is what G measures.
</details>

<details>
<summary><strong>Unit 8 — Circular motion: centripetal force and rotating-machinery loads</strong> (30B Ch. 5).</summary>

- An object swung on a string is constantly deflected from its straight (inertia) path by the string's pull. The string exerts **centripetal force** on the object; the object exerts an equal and opposite force on the string, called **centrifugal force** (Newton's third law again).
- Centripetal force is **directly proportional to the mass**, **inversely proportional to the radius**, and **directly proportional to the square of the velocity**: **Centripetal Force = Mass × Velocity² ÷ Radius**.
- Worked example, recomputed: a 10-lb weight at 500 fps on a 3-ft radius pulls with 10 × 500² ÷ (32.2 × 3) = **25,880 lb** — it acts as if it weighed 2,588 times more, i.e., it experiences **2,588 G**. The chapter's application is direct: the fan blades of a large turbofan at maximum rpm experience **many thousands of G** for the same reason. This is the "loads" face of rotating machinery: the force grows with the *square* of rotational speed.
</details>

<details>
<summary><strong>Unit 9 — Bernoulli's principle and the venturi</strong> (30B Ch. 5).</summary>

- A **venturi** is a tube whose cross-section narrows to a minimum at the centre: the narrowing part is a **converging duct**, the spreading part a **diverging duct**.
- **Bernoulli's principle:** the static pressure of a fluid **decreases at points where the velocity of the fluid increases**, provided no energy is added to or taken from the fluid. The velocity of the air is kinetic energy; its static pressure is potential energy — the total does not change, the form does.
- In the wide sections the fluid moves slowly at high static pressure; in the throat it must move faster (the same volume passes), and its static pressure falls. Application the chapter names first: the **float-type carburetor** — air through the venturi drops in pressure, and fuel under higher pressure flows into the low-pressure area and mixes.
- The same principle explains the wing (Unit 18) and why the inlet duct of a subsonic turbine airplane is **diverging** in shape. AF-110-012 tests the bare statement: velocity up → static pressure **decreases**.
</details>

<details>
<summary><strong>Unit 10 — Fluid pressure and Pascal's law</strong> — the shared foundation of lift measurement and hydraulics (30B Ch. 5).</summary>

- A **fluid** is any substance that can flow when not confined; liquids and gases are both fluids. The key difference under force: liquids tend to be **incompressible**, gases highly compressible.
- The pressure a liquid exerts on the bottom of a container is determined by the **height of the liquid, not the shape of the container**: three different-shaped containers filled to 231 inches each exert 8.34 psi at the bottom. Pressure due to column height is **static pressure** (with liquids, a "head of pressure"); when a moving fluid's velocity is converted to pressure, that is **ram** pressure; **total pressure = ram + static** — the quantity measured in a turbine inlet to signal the fuel metering device or a flight-deck gauge.
- **Pascal's law** (1653): pressure set up in a fluid **acts equally in all directions** and at right angles to containing surfaces, transmitted **undiminished**. The working relations: **Force = Pressure × Area · Pressure = Force ÷ Area · Area = Force ÷ Pressure** (the F/A/P triangle).
- Worked example, recomputed from the chapter: 5 lb on a ½-in² piston makes 10 psi everywhere in the fluid; that 10 psi on a 5-in² piston produces **50 lb** out — a mechanical advantage of 10. A fuller example: 50 lb on a ¼-in² input piston → 200 psi → **3,000 lb** on a 15-in² output piston (MA 60), and the output piston moves only ½ in for the input's 30 in — **volume in = volume out**: Input Area × Distance = Output Area × Distance. No hydraulic system gives out more work than is put in; force gained is distance lost.
- Application depth — sizing, actuating cylinders, system behaviour — is **A09**; this unit is the law itself, which is Chapter 5 doctrine (AV-SP-05-004's home sheet is A09; the law it names is stated here).
</details>

<details>
<summary><strong>Unit 11 — Buoyancy and Archimedes' principle</strong> (30B Ch. 5).</summary>

- A body submerged in a fluid is pushed up by a **buoyant force** and weighs less than in free space; it floats if the buoyant force exceeds its weight, and sinks (weighing less by the displaced fluid's weight) if it does not.
- **Archimedes' principle:** the buoyant force equals **the weight of the fluid the body displaces**. **Buoyant Force = Volume of Object × Density of Fluid Displaced.**
- Worked example, recomputed: a 10-ft³ object weighing 700 lb in pure water gets 10 × 62.4 = 624 lb of buoyancy — it sinks, with a measurable submerged weight of 700 − 624 = **76 lb**.
- Seaplane floats, worked from the chapter: a 12,500-lb Twin Otter needs floats displacing at least 12,500 ÷ 62.4 = 200.3 ft³ — and 14 CFR part 23 requires floats **80 percent larger** than the minimum, so 200.3 + 160.2 = **360.5 ft³**. The same principle in air: a 230,000-ft³ Goodyear airship displaces 230,000 × 0.07651 = **17,597 lb** of buoyancy; its ballonets pump air in or out to control weight, and the airship is in fact flown slightly **heavier than air**.
</details>

<details>
<summary><strong>Unit 12 — The gas laws: the atmosphere's machinery</strong> (30B Ch. 5).</summary>

- Gases are the chapter's compressible fluid, and their behaviour is the kinetic theory: identical molecules, far apart, in continuous motion; more temperature → more molecular motion → more collisions → more pressure.
- **Boyle's law:** at constant temperature, the volume of an enclosed dry gas varies **inversely with its absolute pressure** — **V1P1 = V2P2**, and the pressure **must be absolute**. Worked example, recomputed: 10 ft³ of nitrogen at 500 psia compressed to 7 ft³ reaches 10 × 500 ÷ 7 = **714.29 psia**. Aviation uses: CO₂ bottles for rafts and vests, welding oxygen/acetylene, air brakes and shock absorbers, oxygen tanks.
- **Charles's law:** at constant pressure, gases expand and contract in **direct proportion to the absolute temperature** — **V1T2 = V2T1**; at constant volume the same form holds for pressure, **P1T2 = P2T1** (pressure and temperature both absolute). Worked example, recomputed: an oxygen cylinder at 750 psig and 70 °F (530 °R; 764.7 psia) heated to 140 °F (600 °R) reaches 865.7 psia = **851 psig**.
- **General gas law** (Boyle + Charles combined): **P1V1T2 = P2V2T1**, absolutes throughout. Worked example, recomputed: 20 ft³ of argon at 1,000 psig and 60 °F compressed to 15 ft³ at 90 °F reaches 1,431 psia = **1,416.3 psig**. This is the law behind Unit 3: pressure and temperature together fix density.
- **Dalton's law:** in a mixture of gases that do not react chemically, the total pressure equals **the sum of the partial pressures** — each gas exerts the pressure it would exert alone in the whole space at that temperature.
</details>

<details>
<summary><strong>Unit 13 — Three kinds of pressure reading</strong> (30B Ch. 5).</summary>

- **Gauge pressure (psig)** reads pressure **over and above ambient**: with the pump stopped, an oil, fuel or hydraulic gauge reads zero.
- **Absolute pressure (psia)** includes atmospheric pressure: **psia = psig + atmospheric**. A psia gauge on a stopped engine would read atmospheric pressure — useless for oil, but the right instrument for **manifold pressure**, which ranges below atmospheric (unsupercharged) to above it (supercharged); the manifold gauge reads in "Hg (10 to 35 "Hg against the 29.92 "Hg standard).
- **Differential pressure (psid)** is the difference between two points in a system: across an oil filter (a growing drop warns of clogging, via a flight-deck light) or across the pressure hull of a Boeing 737 — if that difference grows too great, **the structure could become overstressed**. Pressure as a structural load is the bridge to Unit 14.
</details>

<details>
<summary><strong>Unit 14 — Stress: the five forms</strong> — the "loads" core of this sheet (30B Ch. 5).</summary>

- Whenever an external force is applied to an object, a reaction occurs inside the object: that reaction is **stress**, typically measured in **pounds per square inch (psi)**. Stress manifests in **five forms**, or combinations of them: **tension, compression, torsion, bending, and shear**.
- **Tension** tries to pull an object apart — the ropes and blocks of a block and tackle under the hanging weight, which will break the rope if the weight is too great.
- **Compression** tries to crush an object — the rivet between rivet gun and bucking bar, crushed so it expands to fill the hole and hold the sheets.
- **Torsion** is the stress of twisting, what torque applied to a shaft produces. It is itself made of two stresses: **tension at a diagonal** to the shaft and **compression at 90 degrees to the tension**. The turbofan's turbine shaft, driving the compressor, works under torsion.
- **Bending:** in flight, lift bends the wing upward — the **top skin is in compression and the bottom skin in tension**. On the ground, gravity bends the wing downward and the skins swap: bottom in compression, top in tension. Before certification the manufacturer deliberately bends the wing up and down to prove it takes the stress without failing. (This flight/ground reversal is the single most examinable stress picture in the chapter.)
- **Shear** tries to cut or slice through — the clevis bolt securing a cable fork to an airframe eye, designed to take very high shear loads because the fork tries to slide off by cutting through the bolt.
- Stress as *calculation* (unit stress = load ÷ area) sits in C01's core; the bank's worked item, recomputed: 9,000 lb over 2.5 in² = **3,600 psi** (SP-010-009, which carries this sheet as a secondary leg for exactly this doctrine).
</details>

<details>
<summary><strong>Unit 15 — Strain: distortion under stress</strong> (30B Ch. 5).</summary>

- Matter is **elastic**: forced out of shape by an applied force, it returns to its original shape when the force is removed. When stress is great enough to distort an object, the object is **strained**.
- Strain is *measured* distortion, and the chapter's two instruments are maintenance hardware: **strain gages** on turbine-engine test cells translate the distortion produced by the engine's thrust pull into the thrust reading; a **deflecting-beam torque wrench** uses the strain — the distortion of its beam — to indicate the torque on a bolt or nut.
- Honest limit, carried from C01's gate (its flag F-1): the chapter defines strain **qualitatively** — it nowhere prints the strain ratio (change in length ÷ original length). The bank's ratio item (SP-010-010: 0.06 in over 30 in = **0.002**, a pure number without units — recomputed) is grounded in TC scope (TP 14038E 1.4), and its reference already says so. This sheet teaches the chapter's strain; the ratio is flagged, not invented (F-C13-3's companion note in §6).
</details>

<details>
<summary><strong>Unit 16 — Heat and temperature where flight touches them</strong> (30B Ch. 5, flight-facing spans only).</summary>

- Heat is a form of energy — the total kinetic energy of a substance's molecules. Its aviation unit is the **BTU** (the heat to raise 1 lb of water 1 °F); **1 BTU = 778 ft-lb of work**, and 1 lb of aviation gasoline holds 18,900 BTU — 14,704,200 ft-lb of potential work. **Thermal efficiency** = horsepower produced ÷ potential horsepower in the fuel; the chapter's worked piston example, recomputed, gives 200 ÷ 744 = **26.88%** — more than 70% of the fuel's energy leaves as friction and heat. (Engine-side depth is the P family's; here it is the energy bookkeeping of flight.)
- Heat moves three ways: **conduction** (contact — silver best, lead poorest of the chapter's metals; gases are the poorest conductors), **convection** (movement of a heated fluid — the air-cooled piston engine: heat conducts to the fins, forced air from the propeller carries it away by convection), and **radiation** (electromagnetic waves at the speed of light, in straight lines, through vacuum — how the sun's heat arrives).
- Temperature scales and conversions (Celsius, Fahrenheit, Kelvin, Rankine; °F = 1.8 × °C + 32; K = °C + 273; °R = °F + 460) are C01's calculation core. What flight adds is **thermal expansion**: solids expand when heated by **Expansion = coefficient × length × temperature rise**; the chapter's steel rod, recomputed (11 × 10⁻⁶ × 9 ft × 34°) grows only 0.003366 ft — but a part that **cannot** expand freely exerts a tremendous force, which is why thermal expansion must be considered in designing airframes and powerplants. Aerodynamic heating at high speed is Unit 27.
</details>

<details>
<summary><strong>Unit 17 — The four forces of flight and their balance</strong> (30B Ch. 5, Theory of Flight; the 31B states the same four).</summary>

- In flight, four forces act on an airplane, all measured in pounds: **lift** (the upward force created by the wing), **weight** (the pull of gravity on the mass), **thrust** (created by the propeller or turbine engine), and **drag** (the friction of the air flowing around the airplane).
- Any time the forces are not in balance, something about the airplane's condition is changing. The chapter's six cases: **accelerating** — thrust greater than drag · **decelerating** — thrust less than drag · **constant velocity** — thrust and drag **equal** · **climbing** — lift greater than weight · **descending** — weight greater than lift · **constant altitude** — lift and weight **equal**.
- The bank tests the steady case directly (AF-110-002: lift equals weight and thrust equals drag) and the vertical pairing (ST-020-001: lift and weight are the two vertical forces; thrust and drag are the horizontal pair).
</details>

<details>
<summary><strong>Unit 18 — Lift, two ways of saying the same thing</strong> (30B Ch. 5).</summary>

- **By Bernoulli:** in the venturi picture, the wing sits in the converging recess — air over the curved top speeds up and its static pressure decreases; air below is slower at higher pressure; the pressure difference is lift. Worked example, recomputed: a 75-ft² wing (10,800 in²) with a pressure difference of just 0.1 psi produces 0.1 × 10,800 = **1,080 lb of lift** — small pressure differences over large areas are large forces (Pascal's F = P × A again).
- **By Newton:** air leaving the trailing edge is forced **downward** (downwash, Unit 21); forcing it to change direction requires a force, and the equal and opposite reaction is lift. Calculating it uses F = MA on the mass of air flowing over the wing each second.
- The chapter is explicit: Bernoulli lift and Newton lift are **not separate or independent** — they are two descriptions of the same lift.
- An **airfoil** is any device that creates a force by these principles when air flows over it: the wing, a propeller blade, a helicopter rotor blade, a turbofan fan blade. Rotating blades are rotating wings — a device that creates lift, or just as correctly, thrust.
</details>

<details>
<summary><strong>Unit 19 — Airfoil and wing geometry</strong> (30B Ch. 5).</summary>

- **Camber** is the curvature of the surfaces — the top's camber is much more pronounced (unless the airfoil is **symmetrical**, same camber top and bottom); the bottom is usually relatively flat. The increased top camber is what speeds the air and drops the pressure.
- The **chord line** is the imaginary straight line from leading edge to trailing edge. The angle between the chord line and the aircraft's longitudinal axis is the **angle of incidence**.
- **Relative wind** is parallel to the flightpath and travels in the **opposite** direction: flightpath forward → relative wind backward; forward and up → backward and down; forward and down → backward and up.
- **Angle of attack** is the angle between the chord line and the relative wind. As it increases, lift increases — **until it becomes too great**: then the airflow separates from the wing, lift is destroyed, and a **stall** occurs. The bank tests both halves (AF-110-013: lift rises to the critical angle, then falls sharply; AF-110-003: a stall is the critical angle exceeded, at any airspeed or attitude).
- **Planforms:** rectangular (common on small GA airplanes), elliptical or tapered (less desirable stall characteristics), sweptback (high subsonic), delta (supersonic).
- **Aspect ratio** is span compared to chord: long span and narrow chord = high aspect ratio = **less drag** for a given speed — the glider's wing.
- **Washout:** many airplanes are built with a greater angle of incidence at the root than at the tip, so the inboard wing stalls first and the ailerons stay effective in the initial stages of a stall.
</details>

<details>
<summary><strong>Unit 20 — The boundary layer and its control</strong> (30B Ch. 5).</summary>

- The **boundary layer** is the very thin layer of air lying over the wing's surface (and every other surface). Because air has viscosity, it adheres to the surface.
- At first it flows smoothly — the **laminar layer**. Approaching the centre of the wing it loses speed to skin friction, thickens and becomes turbulent — the **turbulent layer**, where skin-friction drag is relatively high. The change point is the **transition point**, which moves **forward** as speed increases and as angle of attack increases.
- With still higher angle of attack the layer thickens until the air **breaks away from the surface** — lift is destroyed: the stall, seen from the boundary layer's side.
- Control starts with housekeeping: **the smoothest, cleanest surface possible**. Ice is so serious largely because of what it does to the boundary layer; on a high-speed airplane even a few bugs on the leading edge degrade it.
- Devices: **leading-edge slots** (a duct feeding high-velocity air from below onto the top surface to keep the layer attached), **suction** through many small holes in the upper surface (drawing the slow turbulent air away), and **vortex generators** — short airfoils in pairs on the upper surface that pull high-energy air down into the boundary layer to prevent separation where the airflow reaches Mach 1 and a shock wave forms (Unit 27).
</details>

<details>
<summary><strong>Unit 21 — Wingtip vortices, upwash and downwash</strong> (30B Ch. 5).</summary>

- Air beneath the wing is at the higher pressure and flows **over the wingtip** toward the low-pressure top, trailing behind the tip as a spiral **vortex** any time lift is being produced. This vortex is **wake turbulence** — it can throw a smaller airplane following too closely on approach out of control.
- **Upwash** is the deflection of the oncoming airstream up and over the wing; **downwash** is its downward deflection after the trailing edge — the very deflection that Newton's third law answers with lift (Unit 18).
- The 31B adds the drag accounting (Unit 31): the vortices are turbulence, and turbulence is **induced drag**, growing with angle of attack.
</details>

<details>
<summary><strong>Unit 22 — The three axes and the controls that move the aircraft</strong> (30B Ch. 5 — awareness depth; systems and rigging depth are A07).</summary>

- An airplane is controlled around three axes of rotation — **longitudinal, lateral, and vertical** — and **all three intersect at the center of gravity**, which is also the center of rotation.
- **Rudder → vertical axis → yaw. Elevator → lateral axis → pitch. Ailerons → longitudinal axis → roll.**
- Around the lateral axis: pulling back deflects the elevator's trailing edge up, increasing the downward force at the tail and raising the nose. A **stabilator** (fully moving horizontal stabilizer, Piper Cherokee) does the same job with the whole surface, and its **anti-servo tab** keeps it from being too easy to move. On a V-tail (Beechcraft Bonanza), **ruddervators** do pitch and yaw together.
- Around the longitudinal axis: turning the wheel raises one aileron and lowers the other; lift increases on the down-aileron wing and decreases on the up-aileron wing, and the aircraft banks toward the raised aileron. Spoilers aid roll on jet transports.
- Around the vertical axis: the rudder pedals move the rudder and yaw the nose — but **the rudder does not turn the airplane**. A **coordinated turn** needs ailerons to bank and a touch of rudder against the yaw from the high-lift wing's increased induced drag (**adverse yaw** in effect, described in the chapter's own words).
</details>

<details>
<summary><strong>Unit 23 — Stability: static and dynamic</strong> (30B Ch. 5).</summary>

- **Stability** is what brings an airplane back to equilibrium after a disturbance (wake turbulence pitching it up or down, yawing it, rolling it) goes away.
- **Static stability** is the **initial response** to displacement: **positive** — tends to return to the original position · **negative** — continues to move away from it · **neutral** — remains in the displaced position without continuing.
- **Dynamic stability** is about **time**: the oscillations as the airplane recovers. Oscillations that **lessen** over time = positive dynamic stability; **increase** = negative; **remain the same** = neutral. An airplane can have positive static stability and any of the three dynamic kinds.
</details>

<details>
<summary><strong>Unit 24 — Longitudinal, lateral and directional stability; Dutch roll</strong> (30B Ch. 5).</summary>

- **Longitudinal stability** is pitch behaviour around the lateral axis: the airplane returns to a properly trimmed angle of attack after the upsetting force is removed. Its major factor is **weight and balance**. The **center of lift (center of pressure)** is where the lifting forces concentrate; the **center of gravity** is where the weight concentrates. For good longitudinal stability the **CG is typically forward of the center of lift**, giving a nose-down tendency that the horizontal stabilizer and elevator balance with a downward tail force.
- CG limits are hard edges: too far **forward**, the tail may not compensate and the nose cannot be kept from pitching down; **behind the aft limit** the airplane tends to pitch nose-up, toward a stall and possible loss of control — highly unstable, especially at low speed on landing. (AF-110-005 tests exactly this: CG aft of the aft limit → reduced longitudinal stability and possible inability to recover from a stall or spin. The loading *method* that keeps the CG inside the limits is C09.)
- **Lateral stability** is roll behaviour around the longitudinal axis, and its design feature is **dihedral** — the upward angle of the wings, usually a few degrees. Drop the left wing and the airplane sideslips toward it; the low wing meets the air at a higher angle of attack, makes more lift, and rises back to level.
- **Directional stability** is yaw behaviour around the vertical axis, given by the **vertical fin**: the airplane weathervanes into the relative wind because the distance from the CG (the pivot) to the vertical stabilizer is greater than from the CG to the nose, so the tail gets the greater torque.
- **Dutch roll:** dihedral rolls the airplane against the slip while the fin yaws it into the slip; combined, they oscillate around **both** the longitudinal and vertical axes. Not dangerous, but uncomfortable — commercial airliners carry **yaw dampers** that sense and cancel it. (The yaw damper as a *system* is V05; the phenomenon it cancels is this unit's.)
</details>

<details>
<summary><strong>Unit 25 — Tabs</strong> (30B Ch. 5).</summary>

- **Trim tabs** are small movable surfaces on a primary control's trailing edge, controlled from the flight deck; they create an aerodynamic force that **holds the control in a deflected position** so the pilot need not hold pressure — the elevator trim tab holding the elevator up against the nose-heavy condition of Unit 24 is the standard picture.
- **Anti-servo tab** (on a stabilator): moves **with** the surface's trailing edge and creates a force opposing the movement, reducing sensitivity — without it the pilot could overcontrol.
- **Balance tab:** moves **opposite** to the control's trailing edge, generating a force that **assists** moving the control — for airplanes where control forces would otherwise be excessive.
- **Servo tab:** like a balance tab in motion (opposite the trailing edge), but on large airplanes it is the **sole** force that moves the control when hydraulics fail — the Boeing 727's servo tabs back up the hydraulic system and act as balance tabs in normal flight.
</details>

<details>
<summary><strong>Unit 26 — High-lift devices: flaps, slots and slats</strong> (30B Ch. 5).</summary>

- A wing designed for maximum low-speed lift would produce enormous drag at speed; **retractable high-lift devices** give it both lives. **Flaps** change the wing's camber and **increase both lift and drag** at any given angle of attack.
- The four trailing-edge flap types: **plain** (hinged surface; increases effective camber and the chord line) · **split** (deflects from the bottom surface only; more drag than plain, from turbulence) · **slotted** (the leading edge drops slightly, opening a slot that lets high-pressure air from below flow over the flap's top, producing additional lift) · **Fowler** (moves **aft** on tracks and rollers as it deflects, increasing wing **area** as well as camber and chord — the most effective of the four, and the type on commercial airliners and business jets).
- **Leading-edge slots** are fixed ducts in the leading edge passing high-pressure air from below to the top, keeping the boundary layer attached (Unit 20); placed ahead of the ailerons, they keep the ailerons effective while the inboard wing stalls first.
- **Leading-edge slats** do the same job movably — retracted when not needed, sometimes automatic at high angle of attack, on most airliners deployed with the trailing-edge flaps.
</details>

<details>
<summary><strong>Unit 27 — High-speed aerodynamics</strong> (30B Ch. 5).</summary>

- At subsonic speed air behaves as an **incompressible** fluid: through a converging passage it speeds up and its pressure and density behaviour follows Unit 9. At **supersonic** speed air is **compressible**: through a converging passage its velocity **decreases** while pressure and density **increase** — the rules invert, and supersonic wings need different shapes.
- The **speed of sound** at standard sea-level temperature (59 °F) is **761 mph**, and it changes with **temperature** — increasing as temperature increases (Unit 5's table). **Mach number** is the ratio of the aircraft's speed to the speed of sound: Mach 1.2 at sea level = 761 × 1.2 = **913 mph**.
- Regimes, as the chapter bounds them: **subsonic** — all airflow below Mach 1 (local flow over the wing is faster than the flight speed; subsonic flight typically ends just over Mach 0.8) · **transonic** — part subsonic, part supersonic; the speed at which the flow over the wing first reaches Mach 1 and a shock wave forms is the **critical Mach number**; transonic is typically **Mach 0.80 to 1.20** · **supersonic** — the whole aircraft in supersonic flow, **Mach 1.20 to 5.0** · **hypersonic** — above Mach 5.
- A **shock wave** is sound energy piling up: at the speed of sound the pressure waves cannot get away from the airplane, so they attach to the structure; reaching the ground, they are heard as a **sonic boom**. The **normal shock wave** forms at 90° to the airflow on the wing in transonic flight; behind it the flow is subsonic and pressure and density are higher; it also causes separation and shifts the center of lift **aft**, pitching the nose down. **Oblique shock waves** attach to the sharp edges of supersonic airfoils (flow behind stays supersonic); an **expansion wave** — not a shock wave — forms where a supersonic surface turns away from the flow (velocity up, pressure and density down).
- The **aerodynamic center** sits at about **25% chord** subsonically and moves back to **50% chord** supersonically — significant changes in control and stability. Supersonic shapes: **double wedge** and **biconvex**.
- **Aerodynamic heating** is structural: the SR-71 at Mach 3.5 sees skin temperatures from 450 °F to over 1,000 °F and is built of **titanium alloy**; the Concorde's cruise was reduced from Mach 2.2 to Mach 2.0 because of heating-driven structural problems.
- The 31B's overview prints its own Mach bands (Unit 34) — they differ from these bounds and are recorded, not harmonised (N-C13-2).
</details>

<details>
<summary><strong>Unit 28 — The chapter's other flight: rotary, weight-shift, powered parachute</strong> — awareness spans, with their homes named (30B Ch. 5).</summary>

- **Helicopter aerodynamics** closes the chapter's fixed-wing theory: rotor systems (fully articulated, semi-rigid, rigid), anti-torque systems (tail rotor, fenestron, NOTAR with its Coanda-effect boom), the three axes and the collective/cyclic/anti-torque controls, hovering (lift = weight; **ground effect** typically below half a rotor diameter — being in ground effect lets a helicopter hover at a higher gross weight), forward flight's **dissymmetry of lift** answered by **blade flapping**, advancing/retreating blade stalls (control is lost when about 25% of the rotor system is stalled), and **autorotation** — the rotor driven by the relative wind, altitude (potential energy) traded for the kinetic energy that keeps the blades turning. **Depth home: A08** (the 31B rotary block); this unit is the awareness record that Chapter 5 carries the span.
- **Weight-shift (trike) and powered-parachute aerodynamics** end the chapter: control by shifting the hanging weight (billow shift), pendulum stability, foot-pedal drag turns on the parachute, flare by trailing-edge deflection. No AME bank anchor in this wave's perimeter tests them; they are recorded here so the chapter is not silently truncated — reference-depth awareness, like the listing's D-reference pattern.
</details>

<details>
<summary><strong>Unit 29 — The Airframe handbook's atmosphere</strong> (31B Ch. 2, The Atmosphere).</summary>

- Air is mostly nitrogen and oxygen, and it is a **fluid** — it flows and assumes the shape of its container. If the container is heated, pressure increases; if cooled, pressure decreases. The weight of air is heaviest at sea level, compressed by all the air above: that compression is atmospheric pressure.
- **Pressure:** atmospheric pressure is the force exerted against the earth's surface by the weight of the air above it. **F = AP**, so **P = F/A** — a 1-in² column of air from sea level to the top of the atmosphere weighs about 14.7 lb, hence **14.7 psi** at sea level; measured by barometer as **29.92 "Hg**, or **1013.25 mb** worldwide.
- Pressure **varies with altitude**: as an aircraft ascends, pressure drops, oxygen content decreases and temperature drops — affecting lift and engine horsepower.
- **Density** is weight per unit of volume, governed by two rules: **density varies in direct proportion with the pressure** (air under twice the pressure weighs twice as much in the same volume) and **inversely with the temperature**. Air at high altitude is less dense than at low altitude; a mass of hot air is less dense than a mass of cool air.
- **Humidity:** the maximum water vapour air can hold rises with temperature. Absolute and relative humidity carry the same definitions as Unit 4. At the same temperature and pressure, **density varies inversely with humidity** — damp air is less dense, so takeoff needs a longer runway on damp days. The reason, in the chapter's number: water vapour weighs approximately **five-eighths** as much as an equal amount of perfectly dry air.
</details>

<details>
<summary><strong>Unit 30 — Bernoulli and the airfoil in the 31B's register</strong> (31B Ch. 2).</summary>

- **Bernoulli in the tube:** when a fluid flowing through a tube reaches a constriction, its speed increases and its pressure decreases. The cambered surface of an airfoil affects the airflow exactly as the constriction does.
- The chapter's lift accounting: air over the upper surface speeds up, pressure falls, and the greater pressure below tends to move the wing upward. **Three-fourths of the total lift is the result of the decrease in pressure over the upper surface; the impact of air on the under surface produces the other one-fourth.** (The 30B prints no such split — the two chapters are recorded as they stand, N-C13-2's companion.)
- Within limits, lift increases with **angle of attack, wing area, velocity, density of the air, or a change in the airfoil's shape**; when lift equals the force of gravity, the aircraft maintains level flight.
- **Fineness ratio** — the ratio of the chord to the maximum thickness — controls turbulence and skin friction: a high fineness ratio (thin wing) produces much skin friction; a low one (thick wing) much turbulence; the best wing compromises. Wing **efficiency is the lift/drag ratio (L/D)**, which peaks at one particular AOA for each airfoil; the most efficient airfoils for general use have maximum thickness about **one-third of the way back** from the leading edge.
- **Camber** is curvature above and below the chord line (upper, lower, and mean camber; positive when the departure from the chord line is outward). More camber, more lift; flaps make an ordinary wing approximate the high-lift shape by increasing upper camber and creating negative lower camber. **Aspect ratio:** the larger the wingspan compared to the chord, the greater the lift — limited by structural and drag considerations.
</details>

<details>
<summary><strong>Unit 31 — Incidence, angle of attack, the center of pressure, and the burble point</strong> (31B Ch. 2).</summary>

- **Angle of incidence** (angle of wing setting) is the **acute angle the wing chord makes with the longitudinal axis** — in most cases a **fixed, built-in** angle; positive when the leading edge is higher than the trailing edge. It is **not** the angle of attack: AOA is the angle between the **chord line and the direction of the relative wind**, and it changes as the aircraft's attitude changes.
- Every small force on the airfoil sums to a single **resultant force**, which has magnitude, direction and location and can be drawn as a vector. Where the resultant's line crosses the chord line is the **center of pressure (CP)**.
- **The CP travels:** as AOA increases, the CP **moves forward**; as AOA decreases, it moves back. This unstable travel is characteristic of almost all airfoils.
- As AOA grows, lift increases rapidly, then suddenly drops; drag grows slowly at first, then rapidly. The AOA of maximum lift is the **burble point**, the **critical angle**: the air ceases to flow smoothly over the top surface, burbles and breaks away, the low-pressure area fills with burbling air, lift drops, drag becomes excessive, gravity asserts itself and the nose drops. **That is a stall — the burble point is the stalling angle.** (AF-110-003 and AF-110-013, in this chapter's own vocabulary.)
</details>

<details>
<summary><strong>Unit 32 — Thrust and drag in the 31B: the three drags</strong> (31B Ch. 2).</summary>

- The four forces again, with directions fixed: **lift always acts perpendicular to the relative wind; drag always acts parallel to and in the same direction as the relative wind** — lift and drag are the components of the resultant force on the wing. Weight acts downward through the **CG**, the point where all the aircraft's weight is considered concentrated; lift equal to weight = no altitude change.
- **Wing area** includes the part blanked out by the fuselage ("the shadow cast by the wing at high noon"); lift and drag are roughly **proportional to wing area** — double the area, double the forces, all else equal.
- Thrust comes from jet propulsion (Newton's third law: air moved backward at high velocity, reaction forward) or from the propeller — two or more **revolving airfoils** whose lift acts horizontally, pulling the aircraft forward. Steady speed needs thrust = drag exactly as steady level flight needs lift = weight; rpm down → thrust below drag → the aircraft slows until speed can no longer support it.
- The total drag is three drags here: **parasite drag** — every exposed object resists the air; its hardest part to reduce is **skin friction** (no surface is perfectly smooth; glossy finishes and eliminating protruding rivet heads and roughness are the remedies) · **profile drag** — the parasite drag of the airfoil itself · **induced drag** — the price of lift: high-pressure air below spills around the tip toward the low pressure above, setting up a **vortex**; air on top also curls inward off the trailing edge into a second vortex; the turbulence is drag. **Induced drag increases as AOA increases**, because the greater pressure difference drives more violent vortices. (AF-110-015: induced drag is greatest at low speed and high AOA — the flight condition where the wing must work at high AOA to make its lift.)
</details>

<details>
<summary><strong>Unit 33 — CG, axes, and stability in the 31B's register</strong> (31B Ch. 2).</summary>

- **CG:** if the aircraft were supported at its exact CG it would balance in any position; CG position has a great bearing on stability. The design logic is stated plainly: designers estimate how far the CP travels, then **fix the CG in front of the CP** for the corresponding flight speed, to provide an adequate restoring moment.
- **Axes** are imaginary axles the aircraft turns about like a wheel, all intersecting at the center, each perpendicular to the other two: **longitudinal** (nose to tail — roll, by the ailerons), **lateral/pitch** (wing tip to wing tip — pitch, by the elevators), **vertical/yaw** (top to bottom — yaw, by the rudder).
- **Equilibrium** is the state where the sum of all forces and all moments is zero — no accelerations, a steady condition of flight; a gust or a control deflection disturbs it.
- **Static stability** is defined by the character of movement after the disturbance: positive (tends to return), negative (tends to continue in the direction of disturbance), neutral (remains, with neither tendency). **Dynamic stability** is the time history: amplitude of motion **decreasing** with time is positive dynamic stability; **increasing** is dynamic instability. Positive dynamic stability is usually required, to prevent objectionable continued oscillations.
- The three stabilities and their primary surfaces: **longitudinal** — the tendency to keep a constant AOA with reference to the relative wind; primary surface, the **horizontal stabilizer** · **directional** — about the vertical axis; the **vertical stabilizer** is primary, and a well-designed aircraft recovers from a skid hands-off; dorsal fin, long fuselage and sweptback wings are design contributors · **lateral** — the tendency to return to the original attitude from rolling motion about the longitudinal axis.
- **Dutch roll** here too: an out-of-phase combination of yaw and roll, whose stability can be artificially increased by a **yaw damper**.
- Three words the chapter separates: **stability** (tends to fly hands-off in a straight-and-level flightpath), **maneuverability** (can be directed along a desired flightpath and withstand the stresses imposed), **controllability** (the quality of response to the pilot's commands).
</details>

<details>
<summary><strong>Unit 34 — Surfaces, devices, and the high-speed overview in the 31B</strong> (31B Ch. 2).</summary>

- **Primary controls** — ailerons, elevator, rudder — are hinged or movable airfoils that change the airflow and so the balance of forces; stick/wheel/yoke work the ailerons and elevator, pedals the rudder. Control itself is defined as the pilot action that provides the aerodynamic force inducing the aircraft to follow a desired flightpath.
- **Trim controls** here are four: **trim tabs** (small airfoils recessed into the trailing edges; they trim out an unbalanced condition without pressure on the primary controls), **servo tabs** (only the tab moves in response to the pilot; it aids moving and holding the large surface), **balance tabs** (move **opposite** the primary control, so aerodynamic force assists the movement), and **spring tabs** (similar in appearance to trim tabs, entirely different purpose — they serve the same purpose as hydraulic actuators, the airflow moving the primary surface).
- **Auxiliary lift devices** divide by purpose: **lift augmenting** — flaps (trailing edge: plain, split, slotted, Fowler, slotted Fowler; they increase wing area and lift on takeoff and decrease speed on landing), leading-edge flaps/slats, and slots (fixed slots built into the leading edge, or the slot created when a slat extends; at low airspeeds the slot increases lift and improves handling below normal landing speed) · **lift decreasing** — **spoilers/speed brakes**: ground spoilers extend only on the ground to assist braking; flight spoilers rise with the up-going aileron for lateral control, and panels on both wings rise together as speed brakes.
- **Winglets** — the near-vertical wingtip extension — reduce the drag of the wingtip vortices, cutting fuel consumption and extending range. **Canard** configurations put the small horizontal airfoil **ahead** of the main lifting surfaces (Rutan VariEze, Beechcraft 2000 Starship). **Wing fences** are flat vertical plates on the upper surface that obstruct spanwise flow and prevent the entire wing stalling at once — often on swept-wing aircraft, for better slow-speed handling and stall characteristics.
- **Control systems in awareness depth:** mechanical (cables — most widely used, because structural deflections do not affect their operation — push-pull tubes, torque tubes; gust locks protect parked surfaces), hydromechanical (mechanical links open servo valves feeding hydraulic actuators; because the pilot cannot feel the aerodynamic forces, **artificial feel** is built in, and some aircraft add a **stick shaker**), and **fly-by-wire** (electrical signals through a computer to the actuators; lighter, cheaper to maintain, more reliable; computers can be programmed to prevent stalling and spinning, and some military aircraft are deliberately aerodynamically unstable for maneuverability and depend on the computers). Actuation and rigging depth are A07.
- **High-speed overview:** compressibility is characterised by **Mach number**, the ratio of the aircraft's speed to the **local** speed of sound. Below about 250 mph air density stays effectively constant; near and beyond the speed of sound (about 760 mph at sea level) the shockwave forms a cone of pressurised air extending to the ground, heard as the **sonic boom**. The chapter's bands, as printed: **subsonic** M < 1 (100–350 mph), compressibility ignored at the lowest conditions · **transonic** M ≈ 1 (350–760 mph), local flow exceeding the speed of sound in places, compressibility most important · **supersonic** M 1–3 (760–2,280 mph); **high supersonic** M 3–5 (2,280–3,600 mph), aerodynamic heating a major design factor · **hypersonic** above M 5 (space-shuttle re-entry near Mach 25, the heated air an ionised plasma).
</details>

<details>
<summary><strong>Unit 35 — Exam traps</strong> — the confusions this sheet's bank items are built on, each settled by the units above.</summary>

- **Speed is not velocity.** Speed is distance over time; velocity adds direction and is a vector — constant speed around a circle is changing velocity (Units 6–7). The bank's SP-010-007 was corrected on exactly this point in wave 1.
- **Angle of incidence is not angle of attack.** Incidence is built in, chord against the longitudinal axis; AOA is chord against the relative wind and changes with attitude (Units 19, 31).
- **Boyle needs absolute pressure; Charles needs absolute temperature.** Gauge readings and Fahrenheit degrees are the two planted errors in every gas-law item (Unit 12).
- **59 is Fahrenheit.** The standard sea-level pair is 29.92 "Hg and **15 °C** — the distractor "59 °C" is the Fahrenheit value wearing the wrong unit (Unit 5; AF-110-006).
- **Density falls with altitude because pressure falls faster than temperature** — not because "both fall so it stays the same", and not because cold air is denser at altitude (Unit 3; AF-110-007).
- **Induced drag lives at low speed and high AOA; parasite drag grows with speed.** Swapping them is the standard drag error (Units 21, 32; AF-110-015).
- **The wing's skins swap stresses between flight and ground:** flight — top compression, bottom tension; ground — top tension, bottom compression (Unit 14).
- **Balance tabs and servo tabs move opposite the surface; the anti-servo tab moves with it.** Direction of tab motion is the whole question in tab items (Units 25, 34).
- **The CP moves forward as AOA increases** — and designers park the CG ahead of it for a restoring moment (Units 31, 33).
- **A stall is an angle, not a speed:** the critical AOA exceeded, at any airspeed, in any attitude (Units 19, 31; AF-110-003).
- **Static stability is the first tendency; dynamic stability is what happens over time.** Positive static with growing oscillations is still dynamically unstable (Units 23, 33).
</details>

## 5. Source map

| Unit | Workbook source |
|---|---|
| 1 | FAA-H-8083-30B Ch. 5 — The Atmosphere: Composition of the Atmosphere (layers, tropopause, ozone) |
| 2 | Ch. 5 — Atmospheric Pressure (barometers; standard values; unit relations) |
| 3 | Ch. 5 — Atmospheric Density; Density Altitude (Hd) |
| 4 | Ch. 5 — Water Content of the Atmosphere (fog/humidity; Absolute Humidity; Relative Humidity; Dew Point; Vapor Pressure) |
| 5 | Ch. 5 — Standard Atmosphere (U.S. Standard Atmosphere assumptions; ICAO agreement; Fig. 5-75 table) |
| 6 | Ch. 5 — Newton's Law of Motion (First, Second — thrust formula and worked example; Third) + 31B Ch. 2 — Newton's Laws of Motion (gun recoil illustration) |
| 7 | Ch. 5 — Motion (Uniform Motion; Speed and Velocity; vector analysis; Acceleration — F-15 worked example) |
| 8 | Ch. 5 — Circular Motion (centripetal/centrifugal; worked example; fan-blade G) |
| 9 | Ch. 5 — Bernoulli's Principle (venturi; converging/diverging ducts; carburetor application) |
| 10 | Ch. 5 — Fluid Mechanics (Fluid Pressure — static/ram/total; Pascal's Law — F = P × A and the worked hydraulic examples) |
| 11 | Ch. 5 — Buoyancy (Archimedes' principle; worked examples — submerged object, Twin Otter floats, Goodyear airship) |
| 12 | Ch. 5 — Gas Laws (Boyle's Law; Charles' Law; General Gas Law; Dalton's Law — worked examples) |
| 13 | Ch. 5 — Pressure (Gauge Pressure; Absolute Pressure; Differential Pressure) |
| 14 | Ch. 5 — Stress (Tension; Compression; Torsion; Bending; Shear) |
| 15 | Ch. 5 — Strain (elasticity; strain gages; deflecting-beam torque wrench) |
| 16 | Ch. 5 — Heat (Heat Energy Units; Heat Energy and Thermal Efficiency); Heat Transfer (Conduction; Convection; Radiation); Specific Heat; Temperature; Thermal Expansion/Contraction (worked example) |
| 17 | Ch. 5 — Aircraft Theory of Flight: Four Forces of Flight (the six balance cases) |
| 18 | Ch. 5 — Bernoulli's Principle and Subsonic Flow (worked lift example); Lift and Newton's Third Law; Airfoils |
| 19 | Ch. 5 — Airfoils (Camber; Chord Line; Relative Wind; Angle of Attack; planforms; aspect ratio; washout) |
| 20 | Ch. 5 — Boundary Layer Airflow; Boundary Layer Control (slots, suction, vortex generators) |
| 21 | Ch. 5 — Wingtip Vortices; upwash and downwash |
| 22 | Ch. 5 — Axes of an Aircraft; Flight Control Surfaces (lateral/longitudinal/vertical axis spans; coordinated turn) |
| 23 | Ch. 5 — Aircraft Stability (Static Stability; Dynamic Stability) |
| 24 | Ch. 5 — Longitudinal Stability; Lateral Stability (dihedral); Directional Stability; Dutch Roll |
| 25 | Ch. 5 — Tabs (Trim Tabs; Anti-servo Tab; Balance Tab; Servo Tab) |
| 26 | Ch. 5 — Supplemental Lift-Modifying Devices (Flaps — plain/split/slotted/Fowler; Leading Edge Slots; Leading Edge Slats) |
| 27 | Ch. 5 — High-Speed Aerodynamics (Compressibility Effects; The Speed of Sound; Subsonic, Transonic, and Supersonic Flight; Shock Waves — normal/oblique/expansion; High-Speed Airfoils; Aerodynamic Heating) |
| 28 | Ch. 5 — Helicopter Aerodynamics (structures/airfoils; rotor systems; anti-torque; axes and controls; hovering and ground effect; forward flight and dissymmetry of lift; blade flapping; autorotation) + Weight-Shift Control, Flexible Wing Aircraft Aerodynamics + Powered Parachute Aerodynamics — awareness record; depth home A08 |
| 29 | FAA-H-8083-31B Ch. 2 — Basic Aerodynamics; The Atmosphere (Pressure — F = AP; Density rules; Humidity) |
| 30 | Ch. 2 — Bernoulli's Principle & Subsonic Flow; Airfoil (fineness ratio; L/D; camber; aspect ratio) |
| 31 | Ch. 2 — Angle of Incidence; Angle of Attack (AOA) (resultant force; Center of Pressure travel; burble point) |
| 32 | Ch. 2 — Thrust & Drag (four forces; wing area; parasite/profile/induced drag; wingtip vortex) |
| 33 | Ch. 2 — Center of Gravity (CG); The Axes of an Aircraft; Stability & Control (Static Stability; Dynamic Stability; Longitudinal Stability; Directional Stability; Lateral Stability; Dutch Roll) |
| 34 | Ch. 2 — Primary Flight Controls; Trim Controls (trim/servo/balance/spring tabs); Auxiliary Lift Devices (Lift Augmenting; Lift Decreasing); Winglets; Canard Wings; Wing Fences; Control Systems for Large Aircraft (Mechanical; Hydromechanical; Fly-By-Wire); High-Speed Aerodynamics (Mach bands as printed) |
| 35 | Drawn from the confrontation report for this sheet (producao/confronto-aerodynamics-atmosphere-loads-stress-strain.md) |

**Figure list for the integration batch** (branch 1 — FAA public domain, extracted from the PDFs at integration, never embedded as scans in production): 30B Ch. 5 — Fig. 5-46 (venturi), 5-53 (four forces), 5-56/5-57 (wing in venturi; wing terminology), 5-58 (boundary-layer separation), 5-59 (MD-11 vortices), 5-60 (three axes at the CG), 5-61 (dynamic stability), 5-62 (longitudinal stability and CG limits), 5-63 (dihedral), 5-73 (four flap types), 5-75 (altitude/temperature/speed-of-sound table), 5-79 (airflow at increasing Mach); 31B Ch. 2 — Fig. 2-2 (Bernoulli), 2-5/2-6 (resultant, CP, AOA effect), 2-7/2-8 (four forces; resultant of lift and drag), 2-9 (wingtip vortices), 2-10 (motion about the axes), 2-11 (three types of stability), 2-14/2-15 (flap types; slots).

## 6. Coverage & fidelity flags

- **F-C13-1 — TC anchor set is all draft.** The AF-110 set confronted for this sheet (TC Airframe 11.0) is 15/15 draft status, like every TC anchor set before it; verdicts rest on the workbook texts, and the set awaits the owner's editorial pass. Programme-wide flag, carried.
- **F-C13-2 — The "Loads" gap (title word, honestly bounded).** Neither workbook contains load-factor doctrine: *load factor* = 0 occurrences in 30B Ch. 5 and in the 31B Ch. 2 aerodynamics span (full-text search before any claim). There is no V-n diagram, no limit/ultimate load factor, no maneuvering speed, no gust-load treatment in either source. What the workbooks *do* carry — and what Units 14–15 and 8 teach — is force equilibrium, the five forms of stress, strain, and G as it appears inside the acceleration (1.82 G) and centripetal (2,588 G; fan blades at "many thousands of G") examples. The missing doctrine's curricular home is the declared support PHAK Ch. 5 (Aerodynamics of Flight), which is not in the local corpus — see F-C13-4. Flagged, never filled: this sheet's "Loads" is exactly the workbooks' loads, no more.
- **F-C13-3 — Two values the workbooks do not print.** (a) **Lapse rate:** the term does not occur in 30B Ch. 5 (the only "lapse" in the chapter is inside "elapsed time") nor in the 31B span; the chapter shows temperature falling with altitude only as the Fig. 5-75 table. The bank's value (1.98 °C/1,000 ft, SP-010-015) is TC scope, and the item's own reference note already splits the attribution honestly (sea level 15 °C → workbook; lapse value → TC). Carried from C01's flag F-2. (b) **Strain ratio:** Ch. 5 defines strain qualitatively and never prints ΔL/L; SP-010-010's reference was already reattributed to TP 14038E 1.4 in wave 1 (C01's flag F-1). Both values are taught in this sheet only as flagged absences (Units 5 and 15), never as workbook fact.
- **F-C13-4 — Declared support not read.** The listing declares PHAK Ch. 4/5/12 as support for this sheet; the PHAK PDF is not in the local corpus (programme-standing fact since wave 4), so it was not read and **no statement in this sheet rests on it**. Where the workbooks are thin and PHAK would be the natural source — fixed-wing ground effect (see the confrontation report, AF-110-014) and load factors (F-C13-2) — the sheet flags the gap instead of importing PHAK content from memory.
- **N-C13-1 — Boundaries and dispositions.** Chapter 5's remaining spans are dispositioned, not silently dropped: shop mathematics, measurement and conversions, and the physics **calculation core** (matter/density arithmetic, energy/work/power/torque arithmetic, machines and mechanical advantage, friction arithmetic, heat arithmetic, acoustics — speed/frequency/loudness/Doppler/resonance) are **C01**'s production from this same chapter (its Units 1.1–1.7), referenced here where flight uses them (Units 6–16 keep the flight-facing statements and the worked examples the bank tests). The Mach/speed-of-sound doctrine is taught in Unit 27 from the theory-of-flight block, which carries its own treatment. Chapter 2's assembly/rigging spans are **A07**; its rotary block and Chapter 5's helicopter span are **A08** (Unit 28 is awareness only). Pascal's law is taught as law here (Unit 10); its hydraulic application is **A09**. Stress/strain as *material behaviour* is **C03/A01**; CG *calculation method* is **C09** (AF-110-005's dual [C13, C09] leg reflects both homes). Flight-control *systems* (cables, actuators, rigging checks) are **A07**; the yaw damper as a system is **V05**.
- **N-C13-2 — Cross-source variances, recorded, not harmonised.** (a) **Mach bands:** 30B Ch. 5 bounds transonic at Mach 0.80–1.20 and supersonic at 1.20–5.0; the 31B overview prints subsonic M < 1 (100–350 mph), transonic M ≈ 1 (350–760 mph), supersonic M 1–3, high supersonic M 3–5, hypersonic > M 5. Each unit teaches its own chapter's bands (Units 27 and 34). (b) **Lift accounting:** the 31B splits lift ¾ (upper-surface pressure decrease) / ¼ (under-surface impact); the 30B prints no split. (c) **Atmosphere layers:** the 30B's four-layer scheme (troposphere/stratosphere/ionosphere/exosphere, the outer layer "also known as mesosphere") is dated terminology; the bank's AF-110-009 tests only the troposphere, which both schemes share. None of the three variances touches a bank key.
- **N-C13-3 — Figure-dependent content.** Statements depending on figures (the Fig. 5-75 altitude table, stability diagrams, flap-type drawings) are summarised from the chapters' text and tables only; the figures themselves are listed in §5 for the integration batch's figure pass (public domain, branch 1).

## 7. Read the original

This sheet is a study summary of **FAA-H-8083-30B, Chapter 5 — Physics for Aviation** and **FAA-H-8083-31B, Chapter 2 — Aerodynamics, Aircraft Assembly, & Rigging** (aerodynamics span). It does not replace the handbooks. Read the original chapters in the Hangar 101 Library before the exam — the summary points you there; the knowledge is there.
