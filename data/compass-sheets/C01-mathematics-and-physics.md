# C01 — Mathematics, Physics, Measurement & Conversions

**Compass sheet · Layer 1 (Universal Technical Core) · Class A**
**Status:** PRODUCTION — Wave 1, 1 Dec 2026. Promoted from the owner-approved, externally reviewed and corrected pilot (`piloto-sp-m-1-0.md`).
**Language:** English only (owner's simplification, 1 Dec 2026 — sheet production is EN; existing live trilingual Compass content is untouched).

**Fonte workbook (mandatory field):** FAA-H-8083-30B, *Aviation Maintenance Technician Handbook — General* (2023) — **Chapter 3, "Mathematics in Aviation Maintenance"** and **Chapter 5, "Physics for Aviation"**.
**Curricular anchors:** TC TP 14038E, Standard Practices (Licence M), Topic 1.0 "Mathematics and Physics", subtopics 1.1–1.8 · FAA AMT-General (ACS FAA-S-ACS-1) · ANAC MMA Básico BAS.01/02/13.

**Agency badges (badge rule — scope AND depth demonstrated):**
- **TC — BADGE.** TP 14038E 1.0 scope (1.1–1.8) maps one-to-one onto the internal subjects of 30B Ch. 3 + Ch. 5 (§1 below); depth C (calculation) confirmed against the AME SP bank.
- **FAA — BADGE.** 30B is the FAA's own AMT-General workbook; its Ch. 3 and Ch. 5 are the reference text behind the General exam's mathematics/physics knowledge. Depth C.
- **ANAC — BADGE.** Básico mathematics/physics subjects (BAS.01/02/13 per the v2 listing) are covered by the same internal subjects; PT-BR terminology and metric worked twins are produced in D-ANAC02 and are not repeated here. Depth C.
- **EASA — NO BADGE (reference only).** Part-66 Appendix I not yet imported; depth L2–3 provisional **[VERIFY]**. This sheet may be read as reference for EASA study; no EASA exam coverage is claimed.

> **Read the original:** FAA-H-8083-30B, Chapters 3 and 5 — available in the Library. This sheet is a study aid and an index into the handbook; it does not replace reading it. (Owner's Law 2 — non-substitution.)

**Presentation contract:** each numbered group in §4 is one click-to-expand unit; this sheet opens as the §1 topic map, never as one long page.

---

## 1. Topic map

Official scope (TP 14038E 1.0), observed frequency (Hangar 101 AME bank, SP section 1.0 — 15 questions, confronted against 30B in this wave; see `confronto-sp-1-0.md`) and study priority (house editorial judgement) are kept separate, per the terminology discipline. Depth: **C** = calculation dominant (R recognition / A application where noted). EASA depth is provisional **[VERIFY]** throughout.

| Subtopic | Internal subjects (from the workbook) | TC | FAA | ANAC | EASA* | Status | In the AME SP 1.0 bank |
|---|---|---|---|---|---|---|---|
| **1.1 Shop mathematics, graphs and charts** | Whole numbers, fractions, ratio & proportion, powers/roots (Ch. 3); percentage; areas & volumes of shop shapes; gear & speed ratios; reading graphs/charts | C | C | C | L2–3 | In curriculum · directly assessed | 3 questions (001–003) |
| **1.2 Measurement systems and conversion** | English/metric systems; the Ch. 3 conversion tables (length, weight, temperature); converting before calculating | C | C | C | L2 | In curriculum · directly assessed | 3 questions (004–006) |
| **1.3 Speed, acceleration and motion** | Speed vs. velocity (vector), uniform motion, acceleration, Newton's laws as they bear on motion (Ch. 5) | C | C | C | L2 | In curriculum · directly assessed | 2 questions (007–008) |
| **1.4 Stress and strain** | Stress as internal reaction (five forms: tension, compression, torsion, bending, shear); strain as distortion (Ch. 5) | C | C | C | L2 | In curriculum · directly assessed | 2 questions (009–010) |
| **1.5 Energy and work** | Work, power, horsepower; potential & kinetic energy; simple machines and the lever (Ch. 5) | C | C | C | L2 | In curriculum · directly assessed | 2 questions (011–012) |
| **1.6 Matter** | Properties of matter, mass, density, specific gravity (Ch. 5) | C | C | C | L2 | In curriculum · directly assessed | 1 question (013) |
| **1.7 Gas laws and fluids** | Boyle's law, Charles's law (absolute pressure/temperature); Pascal's principle and hydraulic force (Ch. 5) | C | C | C | L2–3 | In curriculum · directly assessed | 1 question (014) |
| **1.8 Atmosphere** | U.S. Standard Atmosphere: sea-level standards 15 °C / 29.92 inHg; density vs. altitude (Ch. 5) | R/C | R/C | R/C | L2 | In curriculum · directly assessed | 1 question (015) |
| **Physics core (runs through 1.1–1.8)** | Force, moment/torque, pressure = force ÷ area, the lever and mechanical advantage (Ch. 5) | C | C | C | L2 | In curriculum · indirect application everywhere (torque in C04, moments in C09) | — (assessed inside other topics) |

**Study priority (house judgement, labelled as such):** 1.1–1.2 and the physics core first — they are the arithmetic every other Standard Practices topic spends; 1.7 next, because the absolute-pressure trap is the one conceptual trap in the set; 1.8 last — one standard to memorise, one calculation pattern.

---

## 2. Key concepts

Concept-library entries. C01 **introduces** all 18 concepts below (net-new to the library); later sheets reference them instead of redefining them. Each term is defined where it is introduced, in plain language.

- **CON-RATIO — Ratio.** A comparison of two quantities in the same units, written as a fraction or with a colon. A proportion is two equal ratios.
- **CON-PERCENT — Percentage.** A ratio expressed in hundredths: part ÷ whole × 100.
- **CON-MOMENT — Moment.** The turning effect of a force about a point: moment = force × arm. The multiplication behind torque and every weight-and-balance calculation.
- **CON-ARM — Arm.** The perpendicular distance from the pivot (or the datum) to the line of action of the force.
- **CON-PRESSURE — Pressure.** Force divided by the area it acts on: pressure = force ÷ area, expressed in psi (lb/in²).
- **CON-STRESS — Stress.** The internal force per unit area developed within a material under an applied load, expressed in psi (lb/in²).
- **CON-STRAIN — Strain.** The deformation a load produces, expressed as change in length ÷ original length; a pure ratio with no unit. *(Source note: 30B Ch. 5 defines strain as distortion under load; the ratio form is the TC-scope formulation carried by the validated AME bank — see §7, Flag F-1.)*
- **CON-WORK — Work.** Force multiplied by the distance the force moves its object: work = force × distance, expressed in ft·lb.
- **CON-POWER — Power.** The rate of doing work: power = work ÷ time.
- **CON-HP — Horsepower.** The standard unit of power in this topic: 1 hp = 550 ft·lb per second = 33,000 ft·lb per minute.
- **CON-DENSITY — Density.** Mass per unit volume: density = mass ÷ volume. *(30B Ch. 5 defines density as weight per unit volume and expresses it in lb/ft³ or g/cm³; in the metric units used here the values coincide — see §7, Note N-1.)*
- **CON-SPEED — Speed.** The rate of motion, with no direction implied: average speed = total distance travelled ÷ total time taken.
- **CON-VELOCITY — Velocity.** Speed in a stated direction (a vector quantity): average velocity = displacement ÷ elapsed time. Same number as speed only while the direction never changes.
- **CON-ACCEL — Acceleration.** The rate of change of velocity: acceleration = change in velocity ÷ time taken, expressed in m/s² or ft/s².
- **CON-LEVER — Lever.** A rigid bar turning about a fulcrum; it multiplies force, and its mechanical advantage = effort arm ÷ load arm.
- **CON-BOYLE — Boyle's law.** For a fixed quantity of enclosed gas at constant temperature, the volume varies inversely with its **absolute** pressure: P₁ × V₁ = P₂ × V₂, with the pressures in absolute terms (psia), never gauge.
- **CON-SPGRAV — Specific gravity.** The ratio of a substance's density to the density of water (the standard for liquids and solids); a pure number with no unit.
- **CON-LAPSE — Standard lapse rate.** In the standard atmosphere, temperature falls by about 1.98 °C for every 1,000 ft of altitude gained; an approximation for the standard troposphere, not a rate to extrapolate indefinitely. *(Source note: the value is carried by the validated AME bank's SP 1.0 set; 30B states the sea-level standards it hangs from but does not print the rate — see §7, Flag F-2.)*

---

## 3. Formulas & relations

| Quantity | Relation | Units | Conditions of application | Aeronautical application | Typical error |
|---|---|---|---|---|---|
| Area — rectangle | A = length × width | in², ft², cm² | Flat rectangular surface | Skin patches, sheet stock | Mixing in and ft in one product |
| Area — triangle | A = ½ × base × height | in², ft², cm² | Height measured perpendicular to the base | Gussets, triangular doublers | Using a slanted side as the height |
| Area — circle | A = π × r² (π = 3.1416) | in², ft², cm² | r = radius (half the diameter) | Inspection openings, piston faces | Squaring the diameter instead of the radius |
| Volume — box | V = length × width × height | in³, ft³, cm³ | Rectangular solid | Tank and bay volumes | Dropping one dimension |
| Volume — cylinder | V = π × r² × height | in³, ft³, cm³ | Right circular cylinder | Accumulators, bottles, bores | Using diameter for r |
| Percentage | % = (part ÷ whole) × 100 | % (dimensionless) | Part and whole in the same units | Tolerances, mixtures, charge state | Forgetting the × 100 — or applying it twice |
| Gear pair (directly meshed, external) | driven speed = driver speed × driver teeth ÷ driven teeth | rpm | Speed varies inversely with teeth count | Accessory drives, gearboxes | Inverting the ratio (multiplying by driven ÷ driver) |
| Length conversion | mm = inches × 25.4 | in ↔ mm | 1 in = 25.4 mm exactly | Metric drawings, imported hardware | Dividing instead of multiplying |
| Mass conversion | kg = lb × 0.4536 | lb ↔ kg | 30B Ch. 3 conversion table | Mass-limited parts, foreign manuals | Using 2.2 the wrong way round |
| Temperature conversion | °C = (°F − 32) × 5/9 · °F = (°C × 9/5) + 32 | °C, °F | The −32 / +32 offset comes **before/after** the scaling | Oil and CHT limits, curing temperatures | Scaling first, offsetting second |
| Moment | M = force × arm | lb·in, lb·ft | Arm = perpendicular distance to the line of action | Torque, weight & balance | Measuring the arm between the wrong two points |
| Pressure | P = force ÷ area | psi (lb/in²) | Force spread over the stated area | Hydraulics, pneumatics, cabin pressure | Using diameter where area is needed |
| Force from pressure | F = pressure × area | lb | Same pressure over the whole piston face | Hydraulic actuators, jacks | Forgetting the second piston's area in a ratio |
| Lever | mechanical advantage = effort arm ÷ load arm | ratio (dimensionless) | Rigid bar, fulcrum fixed | Hand tools, rigging leverage | Expecting more force **and** more travel — the lever trades one for the other |
| Speed | speed = distance ÷ time | mph, km/h, ft/s | Distance actually travelled | Performance arithmetic | Calling it velocity when direction matters |
| Velocity | velocity = displacement ÷ time | mph, km/h, ft/s + direction | Straight-line displacement; recompute when direction changes | Wind/vector problems | Using total path distance for displacement |
| Acceleration | a = (vf − vi) ÷ t | m/s², ft/s² | Uniform (constant) acceleration | Motion and load-factor arithmetic | Using vf alone when vi ≠ 0 |
| Final velocity | vf = vi + a × t | m/s, ft/s | Rearrangement of the acceleration formula (30B Ch. 5 prints a = (Vf − Vi) ÷ t) | Motion problems | Dropping vi |
| Stress (unit stress) | stress = load ÷ cross-sectional area | psi | Load spread over the cross-section | Fittings, bolts, structural members | Using surface area instead of cross-sectional area |
| Strain | strain = change in length ÷ original length | none (ratio) | Elastic range; same units top and bottom — see §7 Flag F-1 for sourcing | Stretch measurement, torque-wrench beam | Attaching a unit to a pure ratio |
| Work | W = force × distance | ft·lb | Distance moved in the direction of the force | Lifting, hoisting, towing | Multiplying by a distance the force did not move through |
| Power | P = work ÷ time | ft·lb/min, ft·lb/s | Steady rate | Hoists, engines, pumps | Comparing work (ft·lb) with power (ft·lb/min) |
| Horsepower | 1 hp = 550 ft·lb/s = 33,000 ft·lb/min | hp | — | Engine and hoist ratings | Mixing the per-second and per-minute forms |
| Potential energy | PE = weight × height | ft·lb | Height above a stated reference (30B Ch. 5 form; PE = mgh in mass terms) | Stored energy, raised loads | No reference height stated |
| Kinetic energy | KE = ½ × mass × velocity² | ft·lb (consistent units) | Velocity squared — double speed, four times the energy | Impact and braking energy | Forgetting the square |
| Density | density = mass ÷ volume | g/cm³, lb/ft³ | See §7 Note N-1 (30B defines via weight per unit volume) | Fuel and material identification | Inverting mass and volume |
| Specific gravity | SG = density of substance ÷ density of water | none (pure number) | Water is the standard for liquids and solids | Hydrometer readings, fuel checks | Reporting SG with a unit |
| Boyle's law | P₁ × V₁ = P₂ × V₂ | psia, any consistent volume | Fixed quantity of gas, constant temperature, **absolute** pressure | Gas bottles, accumulators, tyres | Using gauge pressure — the classic trap of this topic |
| Charles's law | V₁ ÷ T₁ = V₂ ÷ T₂ | any consistent volume; K or °R | Constant pressure; temperature **absolute** | Gas expansion with heat | Using °C or °F in the ratio |
| Standard temperature at altitude | T = 15 °C − (altitude ÷ 1,000 ft) × 1.98 °C | °C | Standard troposphere approximation — see §7 Flag F-2 for sourcing | Performance and density-altitude work | Adding the drop instead of subtracting it |

---

## 4. Summary

*Each numbered group is one collapsible unit in the Compass (§0.5 presentation contract). Statements are written from the internal subjects of 30B Ch. 3 and Ch. 5; worked anchors use the handbook's or the validated bank's values.*

### Unit 1.1 — Shop mathematics: areas, volumes, ratios, percentages

- Area of a rectangle = length × width.
- Area of a triangle = ½ × base × height.
- Area of a circle = π × radius².
- Worked anchor: a circular opening of radius 4 in has an area of 3.1416 × 4 × 4 = 50.27 in².
- Volume of a rectangular box = length × width × height.
- Volume of a cylinder = π × radius² × height.
- Percentage = (part ÷ whole) × 100.
- Worked anchor: 36 is 25% of 144, because 36 ÷ 144 = 0.25.
- For a pair of directly meshed external gears, speed varies inversely with the number of teeth: driven speed = driver speed × driver teeth ÷ driven teeth.
- Worked anchor: a 15-tooth gear at 1,800 rpm driving a 45-tooth gear turns it at 1,800 × 15 ÷ 45 = 600 rpm.
- On a graph or chart, the answer is read where the known value meets the curve, then across to the scale.

### Unit 1.2 — Measurement systems and conversion

- 1 inch = 25.4 millimetres.
- Worked anchor: 3.75 in × 25.4 = 95.25 mm.
- 1 pound = 0.4536 kilograms.
- Worked anchor: 200 lb × 0.4536 = 90.72 kg.
- Celsius = (Fahrenheit − 32) × 5/9.
- Worked anchor: (104 − 32) × 5/9 = 40 °C.
- Fahrenheit = (Celsius × 9/5) + 32.
- Convert every value into one system before calculating; never mix systems inside one calculation.

### Unit — Physics core: forces, moments, pressure and the lever

- Moment = force × arm.
- Worked anchor: a 10 lb force on a 12 in arm produces a 120 lb·in moment.
- The arm is the perpendicular distance from the datum or pivot to the line of action of the force — never just any distance between two points.
- Torque is a moment applied to twist; it uses the same multiplication and is expressed in lb·in or lb·ft.
- 1 lb·ft = 12 lb·in.
- A weight-and-balance moment is the same calculation: weight × arm, with the arm measured from the datum.
- Pressure = force ÷ area.
- The same force acting on a smaller area produces a greater pressure.
- Force = pressure × area: the same pressure acting on a larger piston produces a larger force.
- A lever multiplies force: mechanical advantage = effort arm ÷ load arm.
- Moving the fulcrum closer to the load increases the mechanical advantage and decreases the distance the load moves.

### Unit 1.3 — Speed, acceleration and motion

- Speed = distance travelled ÷ time taken.
- Worked anchor: 360 km covered in 4 hours is an average speed of 90 km/h.
- Average velocity = displacement ÷ time taken, and it carries the direction of the displacement.
- Acceleration = change in velocity ÷ time taken: a = (vf − vi) ÷ t.
- Rearranged, final velocity = initial velocity + (acceleration × time): vf = vi + a·t.
- Worked anchor: accelerating from rest to 24 m/s in 8 seconds is an acceleration of 3 m/s².
- A body moving at constant velocity has zero acceleration.

### Unit 1.4 — Stress and strain

- Stress = load ÷ cross-sectional area.
- Worked anchor: a 9,000 lb load over 2.5 in² produces a unit stress of 3,600 psi.
- Unit stress is expressed in psi (pounds per square inch).
- Tensile stress pulls a member apart; compressive stress pushes it together; shear stress slides one part of a member across another.
- Strain = change in length ÷ original length. *(Ratio form sourced per §7 Flag F-1.)*
- Worked anchor: a 30 in tie rod that stretches 0.06 in has a strain of 0.06 ÷ 30 = 0.002.
- Strain is a ratio, so it has no unit.

### Unit 1.5 — Energy, work and power

- Work = force × distance moved in the direction of the force.
- Worked anchor: lifting a 75 lb component 20 ft does 75 × 20 = 1,500 ft·lb of work against gravity.
- Power = work ÷ time.
- 1 horsepower = 550 ft·lb per second = 33,000 ft·lb per minute.
- Worked anchor: 99,000 ft·lb of work done in 3 minutes is 33,000 ft·lb per minute = 1 hp.
- Potential energy = weight × height above a reference (PE = mgh in mass terms, since weight = m × g).
- Kinetic energy = ½ × mass × velocity² (KE = ½·m·v²): it increases with the square of the velocity.

### Unit 1.6 — Matter and density

- Matter is anything that occupies space and has mass.
- The three common states of matter relevant to basic aircraft maintenance studies are solid, liquid and gas.
- Density = mass ÷ volume.
- Worked anchor: 500 g of material occupying 250 cm³ has a density of 2 g/cm³.
- Specific gravity = density of the substance ÷ density of water; water is the standard for liquids and solids, and specific gravity is dimensionless — a pure number, not a measurement in units.

### Unit 1.7 — Gas laws and fluids

- Boyle's law: for a fixed quantity of enclosed gas at constant temperature, volume × absolute pressure remains constant — halving the volume doubles the absolute pressure.
- Worked anchor: a gas at 20 psia occupying 6 litres, compressed to 3 litres at constant temperature, rises to 20 × 6 ÷ 3 = 40 psia. (Gas-law pressures are absolute: add atmospheric pressure to a gauge reading first.)
- Charles's law: at constant pressure, the volume of a gas varies directly with its absolute temperature: V₁ ÷ T₁ = V₂ ÷ T₂.
- When a gas-law formula uses temperature directly, that temperature must be absolute (Kelvin or Rankine).
- Pascal's law: pressure applied to a confined liquid is transmitted equally in all directions.
- In a hydraulic system the same pressure acts on both pistons, so F₁ ÷ A₁ = F₂ ÷ A₂: a small force on a small piston balances a large force on a large piston.
- A liquid is effectively incompressible; a gas is compressible — the difference that makes hydraulics stiff and pneumatics springy.

### Unit 1.8 — The atmosphere

- Standard sea-level temperature is 15 °C.
- Standard sea-level pressure is 29.92 inHg, equal to 14.7 psi.
- In the standard atmosphere, temperature falls by about 1.98 °C per 1,000 ft of altitude gained — an approximation for the standard troposphere, not a rate to extrapolate indefinitely. *(Value sourced per §7 Flag F-2.)*
- Worked anchor: at 6,000 ft, standard temperature = 15 − (6 × 1.98) = 3.12 °C.
- Air density decreases as altitude increases.
- For dry air treated as an ideal gas, air density varies directly with absolute pressure and inversely with absolute temperature.

---

## 5. Application & exam traps

- **Work the units first and the numbers second.** Convert everything into one system before calculating; never mix systems inside one calculation.
- **Unit mixing is the distractor pattern of this topic** (observed in the house banks' SP 1.0 distractors — no claim is made about the board's error statistics): inches with feet, minutes with seconds, pounds with kilograms.
- **Gauge vs. absolute pressure.** A gas law fed with gauge pressure gives a wrong answer that looks clean. Add atmospheric pressure (14.7 psi at sea level) to a gauge reading before using Boyle's or Charles's law.
- **Speed is not velocity.** Distance ÷ time gives speed. The moment a question involves direction — wind, vectors, a change of heading — it is asking about velocity, and displacement, not path length, is what counts.
- **The lever trades travel for force.** Moving the fulcrum closer to the load raises the mechanical advantage and lowers the distance the load moves. Any option promising more of both is wrong.
- **Smaller area, greater pressure.** The same force on half the area doubles the pressure; the same pressure on twice the piston area doubles the force. Cause and effect run through P = F ÷ A in both directions.
- **Kinetic energy punishes speed.** Because velocity is squared, doubling speed quadruples kinetic energy — the reason impact and braking questions escalate so fast.
- **Check what the question asks for.** An area is not a moment, and a moment is not a force. Naming the quantity before computing it kills the most common wrong turn in this topic.

---

## 6. Agency complements

- **C09 — Weight & Balance** takes the moment (CON-MOMENT) and runs the full weighing and CG method on it; this sheet teaches only the multiplication.
- **C13 — Aerodynamics, Atmosphere, Loads & Stress/Strain** deepens Unit 1.4 (stress/strain) and Unit 1.8 (atmosphere) toward flight loads; the SP 1.0 bank questions on stress, strain and atmosphere carry C13 as a secondary sheet for that reason.
- **C04 — Hardware, Fasteners, Safetying & Torque** spends the moment as applied torque.
- **D-FAA04 — FAA Handbook Values & Worked Examples** holds the FAA-tradition worked anchors in imperial units; nothing in this sheet needs re-teaching for the FAA, only re-anchoring.
- **D-ANAC02 — ANAC PT-BR Terminology & Metric Worked Examples** carries the controlled PT-BR terms for the §2 concepts and the metric twins of the worked anchors; the ANAC badge on this sheet depends on that extension existing, and it does (Layer 2).
- **Placement deltas:** D-TC01 (where 1.0 sits in the TC M map), D-FAA02 (this material is the FAA's General trunk, examined before the ratings), D-ANAC01 (Básico as the common base, 20-question subject booklets, pass mark 7).
- **EASA:** no complement is offered and no badge is claimed until the Part-66 Appendix I is imported (§10.1 of the v2 listing).

---

## 7. References & traceability

**Fonte workbook:** FAA-H-8083-30B (2023), Chapter 3 "Mathematics in Aviation Maintenance" and Chapter 5 "Physics for Aviation" — project copy: `editorial-content/references/FAA-H-8083-30B_AMT-General_2023.pdf`. Chapter → sheet disposition (v2 listing §6.1): Ch. 3 → C01; Ch. 5 → C01 + C13.

**Per-block sourcing:**

| Sheet block | Workbook source | Verified wording (short) |
|---|---|---|
| Unit 1.1 — ratio, proportion, gears | 30B Ch. 3 | "the speed ratio of two gears is the inverse (or opposite) of the gear ratio" |
| Unit 1.1 — percentage | 30B Ch. 3 | "Percentage means 'parts out of one hundred'" |
| Unit 1.1 — areas | 30B Ch. 3 | "Area = π × r² = 3.1416 × …" (worked form) |
| Unit 1.2 — conversions | 30B Ch. 3 tables + worked example | "1 inch = 25.4 millimeters"; "1 pound = 0.4536 kilograms"; "20 inches = 20 × 25.4 = 508 mm" |
| Unit 1.2 / 1.7 — temperature conversion & absolute scales | 30B Ch. 5 | "Degrees Celsius = (Degrees Fahrenheit – 32) × 5⁄9" |
| Physics core — pressure | 30B Ch. 5 | "Pressure is the amount of force acting on a specific amount of surface area… (100 ÷ 10), or 10 psi" |
| Unit 1.3 — speed vs. velocity | 30B Ch. 5 | "To calculate the speed of an object, the distance it travels is divided by the elapsed time… Velocity is calculated the same way, the only difference being it must be recalculated every time the direction changes"; velocity "denotes both the speed of an object and the direction in which the object moves" |
| Unit 1.3 — acceleration | 30B Ch. 5 | "Acceleration (A) = (Velocity Final (Vf) − Velocity Initial (Vi)) ÷ Time (t)" |
| Unit 1.4 — stress | 30B Ch. 5 | stress is the internal reaction to an external force, "typically measured in pounds per square inch (psi)"; five forms named |
| Unit 1.5 — work, power, horsepower | 30B Ch. 5 | "Work = Force × Distance"; "1 hp = 33,000 ft-lb/min"; 550 ft-lb/s |
| Unit 1.5 — PE / KE | 30B Ch. 5 | "Potential Energy = Weight × Height"; "Kinetic Energy = ½ Mass × Velocity²" (verified in the pilot correction pass) |
| Unit 1.6 — density, specific gravity | 30B Ch. 5 | "The density of a substance is its weight per unit volume"; "Specific Gravity = Density of the substance / Density of water"; "Specific gravity is not expressed in units, but as pure numbers" |
| Unit 1.7 — Boyle's law | 30B Ch. 5 | "for a constant temperature the product of the volume and absolute pressure of an enclosed gas remains constant… Remember, pressure needs to be in the absolute"; worked example in psia |
| Unit 1.7 — Charles's law | 30B Ch. 5 | law printed as V1T2 = V2T1 at constant pressure, absolute temperature (verified in the pilot correction pass) |
| Unit 1.8 — standard atmosphere | 30B Ch. 5 | "Pressure at 0 altitude (P0) = 29.92 "Hg · Temperature at 0 altitude (T0) = 15 °C or 59 °F" (U.S. Standard Atmosphere) |

**Flags (Owner's Law 1 — gaps are flagged, never filled):**

- **Flag F-1 — Strain ratio.** 30B Ch. 5 defines strain qualitatively (distortion under load; glossary: "a deformity or change in an object due to stress") and nowhere prints strain = ΔL ÷ L. The ratio and its worked anchor are retained because TP 14038E 1.4 assesses strain as a calculation and the AME bank's SP-010-010 carries the ratio (Lista A-validated) — but they are labelled here as **TC-scope/bank-sourced, not 30B-sourced**. If a corpus source printing the ratio is adopted, this flag closes.
- **Flag F-2 — Lapse-rate value.** 30B does not print a temperature lapse rate (the word does not appear in the handbook). The 1.98 °C/1,000 ft value is the one carried by the validated AME bank's SP 1.0 set and is retained, labelled **bank-sourced**; 30B supplies the sea-level standards (15 °C, 29.92 inHg) the calculation hangs from. Same closure condition as F-1.
- **Note N-1 — Density wording.** 30B defines density as *weight* per unit volume; this sheet's concept entry says *mass* per unit volume, matching the bank's metric usage (g/cm³), where the values coincide. Recorded so the difference is a decision on file, not a silent drift.

**Curricular sources per agency:** TC — TP 14038E SP-M Topic 1.0 (subtopics 1.1–1.8) · FAA — ACS FAA-S-ACS-1, AMT-General (mathematics/physics knowledge areas; 30B is the FAA's reference handbook) · ANAC — MMA Básico subject manifests BAS.01/02/13 (per v2 listing §4.1) · EASA — none claimed **[VERIFY]**.

**Bank traceability:** this sheet grounds the AME bank's SP section 1.0 — 15 questions, all mapped `sheetIds = [C01]` (three with C13 secondary). Full per-question confrontation: `confronto-sp-1-0.md` (same production folder).

**Read the original (Law 2):** FAA-H-8083-30B, Chapters 3 and 5 — Library card: AMT Handbook — General (FAA shelf). This sheet summarises; the handbook is the study obligation.

---

## Three-review gate — C01 (recorded 1 Dec 2026, Wave 1 production)

1. **Technical / fidelity review — PASS WITH FLAGS.** Every statement in §4 was checked against the 30B Ch. 3 and Ch. 5 text (project PDF, extracted and read for this production) or against the pilot's correction-note verifications, which were themselves made against the same chapters. Two statements could not be sourced to 30B and are flagged, not hidden (F-1 strain ratio, F-2 lapse-rate value); one wording difference is on record (N-1 density). Nothing was added from general knowledge: the two additions the external review once proposed that 30B does not contain (d = vi·t + ½·a·t²; the force-component refinement of work) remain excluded, as decided in the pilot correction.
2. **Curricular review — PASS.** Badge demonstration per §2.2 of the v2 listing: TC — TP 14038E 1.0 subtopics 1.1–1.8 each map to an enumerated internal subject of Ch. 3/Ch. 5 (§1), depth C matches the bank's calculation questions; FAA — the workbook is the agency's own AMT-General handbook; ANAC — Básico subjects covered, with terminology/metric twins assigned to D-ANAC02 as the v2 architecture requires; EASA — **no badge claimed** (Appendix I pending), depth marked provisional [VERIFY]. No agency is promised coverage that was not demonstrated.
3. **Examiner review — PASS.** §5 traps are drawn from the actual distractor patterns of the SP 1.0 bank set confronted in this same wave (unit mixing; gauge-vs-absolute; speed/velocity naming) and from the pilot's corrected framing; every worked anchor in §4 reproduces a handbook or bank-validated value, and the §3 table names the typical error for each relation, which is the form the agencies' questions exploit.

**Gate outcome: C01 APPROVED FOR INTEGRATION** (integration itself awaits the owner's word, per house rule). Flags F-1/F-2 stay open on the sheet until a corpus source printing the strain ratio and the lapse-rate value is adopted.
