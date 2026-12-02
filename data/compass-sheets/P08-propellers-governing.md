# P08 — Propellers & Constant-Speed Governing

**Layer 1 — Powerplant (Motopropulsor) · Class B · Depth A/A/A · L2–3**
**Curriculum anchors (listing §4.1): TC PP 42.0 · FAA AMP · ANAC GMP.08**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 7, "Propellers"** — read in full for this sheet: "Basic Propeller Principles" · "Propeller Aerodynamic Process" (thrust, efficiency, geometric/effective pitch, blade angle, blade elements and stations, the five forces, aerodynamic factors, pitch distribution) · "Propeller Controls & Instruments" · "Propeller Location" (tractor, pusher) · "Types of Propellers" (fixed-pitch, test club, ground-adjustable, controllable-pitch, constant-speed, feathering, reverse-pitch) · "Propeller Governor" (the seven control forces, governor mechanism, underspeed/overspeed/on-speed, governor system operation) · "Propellers Used on General Aviation Aircraft" (wood fixed-pitch and its hubs, metal fixed-pitch, Hartzell constant-speed nonfeathering and feathering, unfeathering) · "Propeller Auxiliary Systems" (fluid anti-icing, electric deicing, synchronization & synchrophasing, autofeathering/NTS, pitch lock) · "Propeller Inspection & Maintenance" (wood/metal/aluminum/composite inspection, vibration, blade tracking, blade-angle checking, the universal protractor, balancing, removal & installation, servicing, lubrication, overhaul) · "Troubleshooting Propellers" · "Turboprop Engines & Propeller Control Systems" (alpha/beta ranges, reduction gear assembly, turbo-propeller assembly, the PT6 Hartzell system, Hamilton Standard hydromatic propellers, setting the propeller governor). Chapter disposition per listing §6.3: 32B Ch. 7 → P08, "Exame".
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapter is in the Library (FAA-H-8083-32B, Chapter 7) — study it there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2–3 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC bank set for this sheet (PP-420 ×45, TC PP 42.0) is **mixed status: 15 approved + 30 draft** (flashcard conversions of the owner's study decks; unlike waves 19–31, the set is *not* all draft — recorded exactly). **N-1** — nine bank items test standard course knowledge that is **not in Chapter 7** (horizontal storage position, Prussian-blue contact percentage, the 0.1° blade-matching tolerance as a stated limit, the spinner's cooling-air function, fixed-pitch static-rpm diagnosis, the descent high-pitch-stop mechanism, blade cuffs' purpose, torsional stress ∝ rpm², the two-year storage cylinder rule) — see the confrontation report (SEM LASTRO ×9). This sheet does not teach them (fidelity law); the gaps are flagged, not filled. **N-2** — one bank item's key is **contradicted by the chapter** (PP-420-043, shank repairs — Chapter 7 permits *no* repairs to the shanks of aluminum-alloy adjustable-pitch blades) → **CONTENT dossier D-P08-01**, held for the owner's decision; the sheet teaches the chapter's rule (unit 2.43). **N-3** — boundaries: *brake horsepower* and *propeller reduction gearing* are defined in **Chapter 1** (P01/P02 ground — Chapter 7 uses both, and states the reduction gear's function again inside the turboprop block, unit 2.55); cylinder leakage diagnosis heard through the propeller (pull-through hiss) is engine-operation doctrine → **P09** (Chapter 10); propeller *indication* (tachometer/torquemeter systems) is **P07**'s slice of Chapters 10/4 — this sheet covers the propeller-side controls only.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | The propeller and its nomenclature (Ch. 7, "General" / Fig. 7-1) | A | ✅ Covered |
| 2 | The blade as a rotating wing; brake hp in, thrust hp out (Ch. 7, "Basic Propeller Principles") | A | ✅ Covered |
| 3 | Propeller efficiency: thrust hp ÷ brake hp; 50–87% (Ch. 7, "Propeller Aerodynamic Process") | A | ✅ Covered |
| 4 | Geometric pitch, effective pitch, slip; the GP formula (Ch. 7, idem) | A | ✅ Covered |
| 5 | Blade angle, chordline, blade elements and stations (Ch. 7, idem) | A | ✅ Covered |
| 6 | Blade cross-section: back, face, camber, edges (Ch. 7, idem / Fig. 7-7) | A | ✅ Covered |
| 7 | Forces I: centrifugal, torque bending, thrust bending (Ch. 7, idem / Fig. 7-8) | A | ✅ Covered |
| 8 | Forces II: aerodynamic vs centrifugal twisting; flutter (Ch. 7, idem) | A | ✅ Covered |
| 9 | Angle of attack and where thrust comes from; the 80/20 split (Ch. 7, "Aerodynamic Factors") | A | ✅ Covered |
| 10 | Blade angle as the engine-load control; the efficient AOA, 2–4° (Ch. 7, idem) | A | ✅ Covered |
| 11 | The constant-speed propeller through takeoff, climb and cruise (Ch. 7, idem) | A | ✅ Covered |
| 12 | Pitch distribution — the blade's built-in twist (Ch. 7, idem) | A | ✅ Covered |
| 13 | Propeller controls & instruments on the flight deck (Ch. 7, "Propeller Controls & Instruments") | A | ✅ Covered |
| 14 | Tractor propellers (Ch. 7, "Tractor Propeller") | A | ✅ Covered |
| 15 | Pusher propellers (Ch. 7, "Pusher Propellers") | A | ✅ Covered |
| 16 | Fixed-pitch propellers (Ch. 7, "Fixed-Pitch Propeller") | A | ✅ Covered |
| 17 | The test club (Ch. 7, "Test Club Propeller") | A | ✅ Covered |
| 18 | Ground-adjustable propellers (Ch. 7, "Ground-Adjustable Propeller") | A | ✅ Covered |
| 19 | Controllable-pitch propellers (Ch. 7, "Controllable-Pitch Propeller") | A | ✅ Covered |
| 20 | Constant-speed propellers: the governing idea (Ch. 7, "Constant-Speed Propellers") | A | ✅ Covered |
| 21 | The hydraulic pitch-changing mechanism; boosted oil ≈300 psi (Ch. 7, idem) | A | ✅ Covered |
| 22 | Feathering propellers and the start latches (Ch. 7, "Feathering Propellers") | A | ✅ Covered |
| 23 | Reverse-pitch propellers (Ch. 7, "Reverse-Pitch Propellers") | A | ✅ Covered |
| 24 | The governor and the seven control forces (Ch. 7, "Propeller Governor") | A | ✅ Covered |
| 25 | Governor mechanism: pump, pilot valve, relief valve, speeder spring (Ch. 7, "Governor Mechanism") | A | ✅ Covered |
| 26 | Underspeed condition (Ch. 7, idem) | A | ✅ Covered |
| 27 | Overspeed condition (Ch. 7, idem) | A | ✅ Covered |
| 28 | On-speed condition; the ≈200 rpm governing range (Ch. 7, idem) | A | ✅ Covered |
| 29 | Wood fixed-pitch propellers: construction (Ch. 7, "Fixed-Pitch Wooden Propellers") | A | ✅ Covered |
| 30 | Hubs for wooden propellers: tapered, splined, flange (Ch. 7, idem) | A | ✅ Covered |
| 31 | Metal fixed-pitch propellers; the model number (Ch. 7, "Metal Fixed-Pitch Propellers") | A | ✅ Covered |
| 32 | Hartzell constant-speed, nonfeathering (Ch. 7, "Constant-Speed Propellers" — GA) | A | ✅ Covered |
| 33 | The steel hub: spider, clamps, bearings (Ch. 7, idem) | A | ✅ Covered |
| 34 | Constant-speed feathering (Hartzell pattern): forces, oil loss, timing (Ch. 7, "Constant-Speed Feathering Propeller") | A | ✅ Covered |
| 35 | Unfeathering: engine start, accumulator, pump (Ch. 7, "Unfeathering") | A | ✅ Covered |
| 36 | Fluid anti-icing: slinger ring and feed shoes (Ch. 7, "Anti-Icing Systems") | A | ✅ Covered |
| 37 | Electric deicing: slip rings, boots, timers, runback (Ch. 7, "Deicing Systems") | A | ✅ Covered |
| 38 | Synchronization & synchrophasing (Ch. 7, idem) | A | ✅ Covered |
| 39 | Autofeather, NTS and the pitch lock (Ch. 7, "Autofeathering System") | A | ✅ Covered |
| 40 | Inspection: the daily and periodic checks; ADs, SBs, the logbook (Ch. 7, "Propeller Inspection & Maintenance") | A | ✅ Covered |
| 41 | Wood propeller inspection (Ch. 7, "Wood Propeller Inspection") | A | ✅ Covered |
| 42 | Metal propeller inspection; the tachometer check (Ch. 7, "Metal Propeller Inspection") | A | ✅ Covered |
| 43 | Aluminum propeller inspection: rejection rules; **no shank repairs** (Ch. 7, "Aluminum Propeller Inspection") | A | ✅ Covered |
| 44 | Composite propeller inspection: the coin tap (Ch. 7, "Composite Propeller Inspection") | A | ✅ Covered |
| 45 | Propeller vibration: reading the rpm range; the hub-orbit test (Ch. 7, "Propeller Vibration") | A | ✅ Covered |
| 46 | Blade tracking: method and the ±1⁄16 in tolerance (Ch. 7, "Blade Tracking") | A | ✅ Covered |
| 47 | Checking and adjusting blade angles; the no-scribe rule (Ch. 7, idem) | A | ✅ Covered |
| 48 | The universal propeller protractor (Ch. 7, idem) | A | ✅ Covered |
| 49 | Balancing: static, dynamic, aerodynamic (Ch. 7, "Propeller Balancing") | A | ✅ Covered |
| 50 | Removal & installation (Ch. 7, idem) | A | ✅ Covered |
| 51 | Servicing: cleaning by material; charging the air dome (Ch. 7, "Servicing Propellers") | A | ✅ Covered |
| 52 | Propeller lubrication: intervals and quantity (Ch. 7, "Propeller Lubrication") | A | ✅ Covered |
| 53 | Overhaul: who may do what; hub and blade processes (Ch. 7, "Propeller Overhaul") | A | ✅ Covered |
| 54 | Troubleshooting: hunting/surging, speed vs attitude, failure to feather (Ch. 7, "Troubleshooting Propellers") | A | ✅ Covered |
| 55 | Turboprop propeller control: alpha and beta ranges; the reduction gear (Ch. 7, "Turboprop Engines & Propeller Control Systems") | A | ✅ Covered |
| 56 | The turbo-propeller assembly; dual-acting systems; FADEC (Ch. 7, "Turbo-Propeller Assembly") | A | ✅ Covered |
| 57 | The PT6 Hartzell system: PBA, beta valve, overspeed protection (Ch. 7, idem) | A | ✅ Covered |
| 58 | Hamilton Standard hydromatic propellers (Ch. 7, idem) | A | ✅ Covered |
| 59 | Setting the propeller governor (Ch. 7, idem) | A | ✅ Covered |

---

## 2. The concepts

<details>
<summary><strong>2.1 — The propeller and its nomenclature</strong> (Ch. 7, "General")</summary>

- The **propeller** is the unit that must absorb the power output of the engine. Most propellers are two-bladed, but rising power has produced four- and six-bladed propellers of large diameter.
- All propeller-driven aircraft are limited by the rpm at which propellers can be turned: excessive **tip speed** brings poor efficiency, flutter and vibration. This caps propeller-driven aircraft at approximately **400 mph**.
- The parts (Figure 7-1): **hub** (the centre the blades attach to), **blade**, **blade tip**, **leading edge** (the thick edge that meets the air), **trailing edge**, **blade back** (the cambered side) and **blade face** (the flat side).
- **Centrifugal force** — the force that tries to pull the blades out of the hub as they rotate — is a major design force, which is why blade weight matters so much.

</details>

<details>
<summary><strong>2.2 — The blade as a rotating wing; brake hp in, thrust hp out</strong> (Ch. 7, "Basic Propeller Principles")</summary>

- A propeller consists of **two or more blades** and a **central hub**. Each blade is essentially a **rotating wing**: its airfoil sections produce the force that pulls or pushes the aircraft through the air — that forward force is **thrust**.
- The engine furnishes the power to rotate the blades. On low-horsepower engines the propeller mounts on an extension of the **crankshaft**; on high-horsepower engines, on a **propeller shaft geared to the crankshaft**.
- The propeller transforms the engine's rotary power into thrust. **Work = thrust × distance**; **power = thrust × velocity**; power measured in horsepower this way is **thrust horsepower**. (The *definition* of brake horsepower itself is Chapter 1 doctrine → P01; Chapter 7 uses it as the input side of the conversion.)

</details>

<details>
<summary><strong>2.3 — Propeller efficiency: thrust hp ÷ brake hp; 50–87%</strong> (Ch. 7, "Propeller Aerodynamic Process")</summary>

- The engine supplies **brake horsepower** through the rotating shaft; the propeller converts it into **thrust horsepower**. Some power is always wasted in the conversion.
- **Propeller efficiency (η, eta) = thrust horsepower ÷ brake horsepower** — useful power out over power in.
- Efficiency varies from **50 percent to 87 percent**, depending on how much the propeller **slips** (unit 2.4).

</details>

<details>
<summary><strong>2.4 — Geometric pitch, effective pitch, slip; the GP formula</strong> (Ch. 7, "Propeller Aerodynamic Process")</summary>

- **Pitch** is not the same as blade angle, but the two are closely linked: a change in one usually means a change in the other.
- **Geometric pitch** is the distance the propeller *should* advance in one revolution with no slippage. **Effective pitch** is the distance it *actually* advances.
- **Slip = geometric pitch − effective pitch.** Worked check from the bank: GP 62 in − slip 12 in = **effective pitch 50 in**; and slip as a percentage: (58 − 46) ÷ 58 × 100 ≈ **21%**.
- Geometric pitch is expressed in pitch inches and calculated at the **75 percent station**: **GP = 2 × π × R × tan (blade angle at the 75% station)**, with π = 3.14 and R the radius at that station.

</details>

<details>
<summary><strong>2.5 — Blade angle, chordline, blade elements and stations</strong> (Ch. 7, "Propeller Aerodynamic Process")</summary>

- **Blade angle** is the angle between the **chordline** (or face) of a blade section and the **plane of rotation**, measured in degrees. It is *not* the angle to the relative wind — that angle is the angle of attack (unit 2.9).
- A blade can be analysed as an infinite number of thin **blade elements**, each a miniature airfoil. Elements are located by **station numbers in inches from the center of the blade hub** — stations are measured from the hub centre, never from the tip or the root.
- The **blade shank** is the thick, rounded portion near the hub, shaped to give strength. The **blade butt** (base, root) is the end that fits into the hub. The **blade tip** is the part farthest from the hub — generally the last **6 inches** of the blade.

</details>

<details>
<summary><strong>2.6 — Blade cross-section: back, face, camber, edges</strong> (Ch. 7, "Propeller Aerodynamic Process" / Fig. 7-7)</summary>

- The **blade back** is the cambered, curved side of the blade — like the upper surface of a wing.
- The **blade face** is the **flat side** of the blade. Because most blades have a flat face, the chordline is often drawn along the face.
- The **chordline** is the imaginary line through the section from leading edge to trailing edge; the **leading edge** is the thick edge that meets the air as the propeller rotates.

</details>

<details>
<summary><strong>2.7 — Forces I: centrifugal, torque bending, thrust bending</strong> (Ch. 7, "Propeller Aerodynamic Process" / Fig. 7-8)</summary>

- **Centrifugal force** tends to throw the rotating blades away from the hub. It is the **most dominant force** on the propeller.
- **Torque bending force** — air resistance — tends to bend the blades in the direction **opposite to rotation**.
- **Thrust bending force** is the thrust load, tending to bend the blades **forward** as the aircraft is pulled through the air.
- Stresses are greater near the hub and increase with rpm — which is why **nicks and scratches can lead to cracks and blade failure**, and why blade rigidity matters: **flutter** is a high-frequency twisting vibration of the blade ends, with a distinctive noise often mistaken for exhaust noise, that weakens the blade until it fails.

</details>

<details>
<summary><strong>2.8 — Forces II: aerodynamic vs centrifugal twisting</strong> (Ch. 7, "Propeller Aerodynamic Process")</summary>

- **Aerodynamic twisting force** tends to turn the blades toward a **high** blade angle.
- **Centrifugal twisting force** is the greater of the two and tends to force the blades toward a **low** blade angle.
- Controllable-pitch designs put these forces to work: centrifugal twisting force is sometimes used to move blades to low pitch, aerodynamic twisting force to move them to high pitch — as primary or secondary pitch-changing forces.

</details>

<details>
<summary><strong>2.9 — Angle of attack and where thrust comes from; the 80/20 split</strong> (Ch. 7, "Aerodynamic Factors")</summary>

- The blade section moves **downward and forward**; the air strikes it from the opposite direction. The angle at which this **relative wind** strikes the blade is the **angle of attack (AOA)**.
- Thrust comes from the blade's **shape** (the pressure is lower in front of the blade, as it is above a wing) and from the **AOA** (air deflection raises the dynamic pressure on the engine side of the blade).
- In mass terms: thrust = mass of air handled × (slipstream velocity − aircraft velocity). On average, **thrust is about 80 percent of the torque** (total horsepower absorbed); the other **20 percent is lost in friction and slippage**.

</details>

<details>
<summary><strong>2.10 — Blade angle as the engine-load control; the efficient AOA, 2–4°</strong> (Ch. 7, "Aerodynamic Factors")</summary>

- The amount of air displaced per revolution depends on the **blade angle** — so blade angle is the means of adjusting the load on the propeller to **control engine rpm**. Increase blade angle → more load → the propeller slows unless more power is applied. Decrease it → the propeller speeds up.
- Lift-versus-drag curves show the **most efficient AOA is a small one, from 2° to 4° positive**. The blade angle needed to hold that AOA changes with forward speed, because the relative wind direction changes with aircraft speed — the whole reason constant-speed propellers exist (unit 2.20).

</details>

<details>
<summary><strong>2.11 — The constant-speed propeller through takeoff, climb and cruise</strong> (Ch. 7, "Aerodynamic Factors")</summary>

- **Takeoff:** low blade angle — AOA stays small and efficient, each revolution handles a small mass of air, the light load lets the engine turn at **high rpm** and produce maximum thrust.
- **After liftoff:** as aircraft speed rises, blade angle **increases** — AOA stays small, more air is handled per revolution, rpm falls, fuel consumption and engine wear drop, thrust stays at maximum.
- **Climb and cruise:** power is reduced by **decreasing manifold pressure** and **increasing blade angle to lower the rpm**, in that order in the chapter's narrative — torque is reduced to match the reduced engine power while the AOA stays small.

</details>

<details>
<summary><strong>2.12 — Pitch distribution — the blade's built-in twist</strong> (Ch. 7, "Aerodynamic Factors")</summary>

- **Pitch distribution** is the twist in the blade from shank to tip. It exists because each section travels at a different speed — the tip travels much faster than the inner portion — so the blade angle must vary along the blade to keep each section at an efficient AOA.

</details>

<details>
<summary><strong>2.13 — Propeller controls & instruments on the flight deck</strong> (Ch. 7, "Propeller Controls & Instruments")</summary>

- Fixed-pitch propellers have **no controls** and need no in-flight adjustment.
- The constant-speed propeller control sits in the centre pedestal **between the throttle and the mixture control**: full forward = **increase rpm**, pulled aft = **decrease rpm**. It connects to the propeller governor and adjusts the tension on the governor **speeder spring**. On some aircraft, moving it to full decrease rpm also feathers the propeller.
- The two main instruments: the **tachometer** (rpm — set by the propeller control) and the **manifold pressure gauge** (set by the throttle).

</details>

<details>
<summary><strong>2.14 — Tractor propellers</strong> (Ch. 7, "Tractor Propeller")</summary>

- A **tractor propeller** is mounted on the upstream end of the drive shaft, **in front of** the supporting structure, and pulls the aircraft. Most aircraft use this type, in all propeller classes.
- Its major advantage: **lower stresses**, because it rotates in relatively undisturbed air.

</details>

<details>
<summary><strong>2.15 — Pusher propellers</strong> (Ch. 7, "Pusher Propellers")</summary>

- A **pusher propeller** is mounted on the downstream end of the drive shaft, **behind** the supporting structure. Seaplanes and amphibious aircraft have used pushers more than other types.
- On land aircraft, pushers suffer more damage: rocks and gravel thrown up by the wheels, and water spray from the hull on watercraft. That is why the pusher is mounted **above and behind the wings**.

</details>

<details>
<summary><strong>2.16 — Fixed-pitch propellers</strong> (Ch. 7, "Fixed-Pitch Propeller")</summary>

- In a **fixed-pitch propeller**, the blade angle is **built in** and cannot be changed after manufacture. The propeller is generally one piece, of wood or aluminum alloy.
- It is designed for best efficiency at **one** rotational and forward speed, for one aircraft/engine combination; any change of conditions reduces the efficiency of both propeller and engine. It suits aircraft of low power, speed, range or altitude — its advantages are **low cost and simple operation**, with no pilot control inputs.

</details>

<details>
<summary><strong>2.17 — The test club</strong> (Ch. 7, "Test Club Propeller")</summary>

- A **test club** is a multi-blade propeller used to **test and break in reciprocating engines** on the test stand. It provides the correct load on the engine during the break-in period, and its multi-blade design gives extra cooling airflow during testing.

</details>

<details>
<summary><strong>2.18 — Ground-adjustable propellers</strong> (Ch. 7, "Ground-Adjustable Propeller")</summary>

- A **ground-adjustable propeller** flies as a fixed-pitch propeller: its blade angle can be changed **only when the propeller is not turning**, by loosening the clamping mechanism that holds the blades.
- Once the clamping is tightened, the angle cannot be changed in flight. The type is not often used on present-day aircraft.

</details>

<details>
<summary><strong>2.19 — Controllable-pitch propellers</strong> (Ch. 7, "Controllable-Pitch Propeller")</summary>

- A **controllable-pitch propeller** lets the blade angle be changed **while the propeller is rotating**, to the angle that gives the best performance for the flight condition — either a limited set of positions (e.g., a two-position propeller) or any angle between the minimum and maximum settings.
- Do not confuse it with constant-speed: here the **pilot changes the blade angle directly**, and it stays there until the pilot changes it again. Adding a **governor** is the next step — the constant-speed propeller.

</details>

<details>
<summary><strong>2.20 — Constant-speed propellers: the governing idea</strong> (Ch. 7, "Constant-Speed Propellers")</summary>

- Left alone, a propeller tends to **slow down in a climb** and **speed up in a dive**, because the load varies. The constant-speed system uses a **governor** to change pitch and hold engine speed constant.
- In a climb, blade angle **decreases** just enough to keep rpm from falling; in a dive, blade angle **increases** enough to prevent overspeed. If the throttle changes instead, blade angle follows so that **rpm stays constant while power output changes** with the throttle.
- A good constant-speed control system responds to such small rpm variations that, for practical purposes, rpm is constant.

</details>

<details>
<summary><strong>2.21 — The hydraulic pitch-changing mechanism; boosted oil ≈300 psi</strong> (Ch. 7, "Constant-Speed Propellers")</summary>

- One common pitch-changing mechanism is **hydraulic**: a piston-and-cylinder arrangement (the piston moves, or the cylinder moves over a fixed piston) whose linear motion is converted by linkage or gears into the rotary motion that turns each blade in its bearing.
- The oil usually comes from the **engine lubricating system**, with its pressure **boosted by a pump integral with the governor to approximately 300 psi** — the higher pressure gives a quicker blade-angle change. The governor directs this pressurised oil.
- Each constant-speed propeller also has an **opposing force** working against governor oil pressure: blade flyweights, air pressure in the front dome, springs, or the aerodynamic twisting moment — these drive the blades toward high pitch.

</details>

<details>
<summary><strong>2.22 — Feathering propellers and the start latches</strong> (Ch. 7, "Feathering Propellers")</summary>

- A **feathering propeller** is a constant-speed propeller (used on multi-engine aircraft) that can turn its blades to approximately **90°** — chord line parallel to the line of flight. Drag falls to a minimum, the propeller stops turning, and windmilling is at most minimal. The blades are held in feather by aerodynamic forces.
- Feathering exists for **engine failure**: a windmilling propeller on a dead engine produces very high drag; feathering removes it.
- Almost all small feathering propellers use **oil pressure toward low pitch**, and **flyweights, springs and compressed air toward high pitch/feather**. Because the blades would drift to feather at shutdown, **latches** lock the propeller in low pitch as it slows: in flight, centrifugal force holds the latches off their seats so feathering stays available; at start, the latches keep the engine from facing the excessive load of a feathered propeller.

</details>

<details>
<summary><strong>2.23 — Reverse-pitch propellers</strong> (Ch. 7, "Reverse-Pitch Propellers")</summary>

- A **reverse-pitch propeller** (mainly on turboprops, almost always of the feathering type) can change its blade angles to a **negative value** in operation, producing thrust opposite to the normal forward direction.
- Used after touchdown, with engine power applied, it **aerodynamically brakes the aircraft**, shortens the landing roll and reduces brake wear.
- The chapter's range diagram (Figure 7-3) orders the full travel: **feather (85–90°) → high pitch (20–35°) → low pitch → locks/ground idle (1–2° / 0°) → reverse (−2 to −8°)**. Fixed turboprops are shut down **on the locks** to prevent load on the engine at restart.

</details>

<details>
<summary><strong>2.24 — The governor and the seven control forces</strong> (Ch. 7, "Propeller Governor")</summary>

- A **governor** is an **engine rpm-sensing device and a high-pressure oil pump**. It responds to rpm changes by directing oil under pressure **to** the propeller hydraulic cylinder, or releasing oil **from** it; the oil volume change moves the blades and restores the set rpm. The flight-deck propeller control sets the rpm by compressing or releasing the **speeder spring**.
- The governor controls rpm **by controlling the flow of oil to and from the pitch-changing mechanism** — not the throttle, not the fuel flow, not the ignition timing.
- The seven fundamental forces used to control blade angle: **(1)** centrifugal twisting moment → low pitch · **(2)** governor oil on the piston → balances the blade flyweights · **(3)** blade flyweights → high pitch · **(4)** air pressure against the piston → high pitch · **(5)** large springs → high pitch and feather · **(6)** centrifugal twisting force → low pitch · **(7)** aerodynamic twisting force → high pitch.
- The **most powerful force is governor oil pressure** on the piston. Remove it, and the other forces expel the oil and drive the blades the other way.

</details>

<details>
<summary><strong>2.25 — Governor mechanism: pump, pilot valve, relief valve, speeder spring</strong> (Ch. 7, "Governor Mechanism")</summary>

- The engine-driven, single-acting governor has three working parts: a **gear pump** that boosts engine oil pressure, a **pilot valve** controlled by the governor **flyweights** that meters oil to and from the propeller, and a **relief valve system** that regulates the governor's operating pressures (the chapter's example governor relief is set at **275 psi**).
- The **speeder spring** opposes the flyweights' outward movement. Its tension — set by the propeller control — sets the maximum governed rpm: turn faster than the set point and the flyweights overcome the spring, move outward, and shift the pilot valve.
- The governor is **driven by the engine** (geared to the crankshaft), so flyweight speed always represents true engine rpm.

</details>

<details>
<summary><strong>2.26 — Underspeed condition</strong> (Ch. 7, "Governor Mechanism")</summary>

- **Underspeed** = the engine runs **below** the rpm set on the flight-deck control. Centrifugal force on the flyweights is too weak to overcome the speeder spring, so the flyweights tilt **inward**.
- The speeder spring forces the pilot valve **down**, metering oil **to** the propeller: blade angle **decreases**, the load lightens, and rpm rises back toward the set value.

</details>

<details>
<summary><strong>2.27 — Overspeed condition</strong> (Ch. 7, "Governor Mechanism")</summary>

- **Overspeed** = the engine runs **above** the set rpm. Centrifugal force beats the speeder spring; the flyweights tilt **outward** and **raise** the pilot valve.
- Oil is allowed to flow **away from** the propeller piston, and the blade flyweights increase blade pitch — load rises and the engine slows back to the set speed.
- This is why a **broken speeder spring** behaves as a permanent overspeed: with the spring's force gone, the flyweights fly out and the governor drives blade angle up and rpm down.

</details>

<details>
<summary><strong>2.28 — On-speed condition; the ≈200 rpm governing range</strong> (Ch. 7, "Governor Mechanism")</summary>

- **On speed** = the engine runs exactly at the set rpm: the centrifugal force on the flyweights is **balanced by the speeder spring**, and the pilot valve neither supplies oil to nor drains oil from the propeller — blade angle does not change.
- The balance is disturbed by a climb or dive, or by the pilot selecting a new rpm (changing speeder-spring tension) — producing an underspeed or overspeed correction.
- The speeder-spring governing range is limited to **about 200 rpm**; beyond that range the governor cannot maintain the set rpm.

</details>

<details>
<summary><strong>2.29 — Wood fixed-pitch propellers: construction</strong> (Ch. 7, "Fixed-Pitch Wooden Propellers")</summary>

- A wooden propeller is **not** carved from a solid block: it is built up of **five to nine layers** of carefully selected, well-seasoned hardwood, each about **¾ inch** thick — **birch** is the most widely used (also mahogany, cherry, black walnut, oak) — glued with waterproof, resinous glue.
- The roughed blank seasons for about **one week** so the layers' moisture content equalises; carving it immediately would invite warping and cracking. Templates and bench protractors set the contour and blade angle at all stations.
- A **fabric covering** is cemented over the outer **12 to 15 inches** of each blade. **Metal tipping** (terneplate, Monel, brass, sometimes stainless steel) protects most of the leading edge and tip, fastened with countersunk wood screws and rivets whose heads are soldered so they cannot loosen. Small **drain holes** near the tip let condensed moisture escape — they must be kept open at all times.
- The finish is several coats of water-repellent **clear varnish**, slowing moisture change in the wood; the finished propeller is then mounted on a spindle and carefully **balanced**.

</details>

<details>
<summary><strong>2.30 — Hubs for wooden propellers: tapered, splined, flange</strong> (Ch. 7, "Fixed-Pitch Wooden Propellers")</summary>

- Wooden propellers mount by a forged steel hub on a **splined** crankshaft, a tapered hub on a **tapered** crankshaft, or bolts to a **steel flange** forged on the crankshaft.
- On tapered shafts, a **retaining nut** holds the hub; on one model a **locknut** safeties it and doubles as a **puller** for removal; the two nuts are safetied together with lockwire or a cotter pin.
- On splined shafts, **front and rear cones** seat the propeller: the rear cone is a one-piece bronze cone; the front cone is a two-piece split steel cone fitted over a flange of the retaining nut. A **snap ring** in a groove in front of the front cone is the removal aid: unscrewing the retaining nut makes the front cone act against the snap ring and **pull the propeller off the shaft**. (One hub type uses a bronze bushing instead of a front cone and may need a puller.)
- The faceplate/flange-plate hub: the **flange plate** bore has a **15° cone seat** at the rear and a **30° cone seat** forward, centring the hub accurately on the shaft.

</details>

<details>
<summary><strong>2.31 — Metal fixed-pitch propellers; the model number</strong> (Ch. 7, "Metal Fixed-Pitch Propellers")</summary>

- Metal fixed-pitch propellers look like wooden ones but with **thinner sections**. The earliest were one-piece forged **Duralumin**; today's are one-piece **anodized aluminum alloy**.
- Versus wood: lighter (no blade-clamping devices), lower maintenance cost (one piece), better cooling from effective pitch nearer the hub — and, having no blade/hub joint, the pitch can be changed **within limits** by twisting the blade slightly, at a propeller repair station.
- The hub is stamped with the **serial number, model number, FAA type certificate number, production certificate number, and the number of times the propeller has been reconditioned**. The complete model number combines the basic model with suffixes for **diameter and pitch** (the chapter decodes a McCauley 1B90/CM 71 44: 71 = diameter in inches, 44 = pitch in inches at the 0.75 radius).

</details>

<details>
<summary><strong>2.32 — Hartzell constant-speed, nonfeathering</strong> (Ch. 7, "Constant-Speed Propellers" — GA aircraft)</summary>

- Hartzell constant-speed propellers divide into **aluminum hub (compact)** and **steel hub** families, in two- to six-bladed versions, nonfeathering or capable of feathering and reversing. The compact hub shell is made in **two halves bolted together along the plane of rotation**, carrying the pitch-change mechanism and blade roots inside; the hydraulic cylinder sits at the front of the hub. These propellers install only on engines with **flanged** mounting.
- Two oil-direction families exist: **most** models use **blade flyweights (centrifugal force) toward high pitch** and **governor oil pressure toward low pitch**. One nonfeathering aluminum-hub model is the exception — governor oil drives it toward **high pitch**, and the blades' centrifugal twisting moment returns it toward low pitch when oil pressure is absent.

</details>

<details>
<summary><strong>2.33 — The steel hub: spider, clamps, bearings</strong> (Ch. 7, "Constant-Speed Propellers" — GA aircraft)</summary>

- The steel hub centres on a **spider** that supports the aluminum blades; **blade clamps** connect the blade shanks to the spider through **blade retention (ball) bearings**, and a tube extends inside the blade roots.
- The blades' centrifugal force — as much as **25 tons** — passes to the spider through the clamps and bearings; thrust and engine torque pass through a bushing inside the blade shank.
- A hydraulic piston-cylinder on the front of the spider drives the clamps through a **sliding rod and fork** (nonfeathering) or a **link system** (feathering). Hartzell and McCauley light-aircraft propellers work similarly; the manufacturer's instructions govern each model.

</details>

<details>
<summary><strong>2.34 — Constant-speed feathering (Hartzell pattern): forces, oil loss, timing</strong> (Ch. 7, "Constant-Speed Feathering Propeller")</summary>

- The feathering propeller uses a **single oil supply** from the governor to actuate blade-angle change hydraulically; a cylinder on the hub holds a **feathering spring and piston**, driving each blade through a pitch-change rod and fork.
- Four forces are always present: **spring force**, **flyweight force**, **centrifugal twisting moment** (toward lower blade angle), and the small **aerodynamic twisting force**. The spring and flyweights push toward **higher** pitch; the summation of the propeller's own forces is toward high pitch/feather, opposed only by governor oil pressure pushing toward low pitch.
- Consequence: **if governor oil is lost in operation, the propeller increases pitch and feathers** — including automatically if the engine runs out of oil or oil pressure fails, which can save the engine from further damage. Normal feathering: the pilot pulls the condition lever past the feather detent, control oil drains back to the sump, and feathering takes **between 3 and 10 seconds** (bigger drain passage and heavier spring = faster).
- Spring-loaded **high-pitch stops (latches)** stop the spring from feathering the propeller on the ground: centrifugal force disengages them above **600–800 rpm**; below that, or stopped, they engage and cap the pitch. Before shutdown the propeller is normally placed in **full high pitch** to protect the pitch-change mechanism from exposure and corrosion.

</details>

<details>
<summary><strong>2.35 — Unfeathering: engine start, accumulator, pump</strong> (Ch. 7, "Unfeathering")</summary>

- Three methods: **(1)** start the engine so the governor can pump oil back and reduce pitch (adequate for most light twins; some vibration as the propeller comes out of feather) · **(2)** an **accumulator** — a trapped air/oil charge released when the rpm control returns to normal, unfeathering quickly and starting the engine windmilling (used on training aircraft) · **(3)** an **unfeathering pump** that forces the propeller back to low pitch with engine oil.
- Normal in-flight unfeathering: condition lever back into the governing range, restart the engine; as speed rises the governor supplies oil and blade angle decreases, and windmilling then speeds the process.

</details>

<details>
<summary><strong>2.36 — Fluid anti-icing: slinger ring and feed shoes</strong> (Ch. 7, "Anti-Icing Systems")</summary>

- Ice on a blade distorts its airfoil: efficiency falls, and ice collecting **asymmetrically** unbalances the propeller and vibrates destructively.
- The fluid system: tank, pump and a control that varies the pumping rate with icing severity. Fluid is sprayed from a stationary nozzle on the engine nose case into a U-shaped **slinger ring** behind the propeller; centrifugal force carries it through nozzles to each blade shank.
- **Feed shoes** (boots) — narrow rubber strips on the leading edge from the shank out to about the **75 percent station**, moulded with parallel channels — spread the fluid along the leading edge instead of letting the airflow disperse it.
- The fluid is usually **isopropyl alcohol** (available, cheap); phosphate compounds perform comparably with less flammability but cost more. The system's limits: extra weight, and protection only while fluid lasts. It is **not used on modern aircraft** — electric deicing replaced it.

</details>

<details>
<summary><strong>2.37 — Electric deicing: slip rings, boots, timers, runback</strong> (Ch. 7, "Deicing Systems")</summary>

- An electric system = energy source, **resistance heating elements** (in or on the spinner and blades), controls and wiring. Power reaches the rotating hub through leads ending in **slip rings and brushes**; a **brush block** on the engine, just behind the propeller, bears on the slip ring that rotates with the propeller. Flexible connectors carry power from hub to blade elements.
- A **deice boot** containing heating elements is bonded to each blade's leading edge. Controls: a master switch, per-propeller switches, sometimes a light/heavy selector; a **timer or cycling unit** decides which blades or segments are heated, and for how long — typical cycles energise elements for **15 to 30 seconds** within a **2-minute** complete cycle.
- Ice must shed **balanced** from all blades, or vibration follows — heating current is matched between opposite blades. Power is applied **intermittently**, just long enough to melt the ice face touching the blade: too much heat without full evaporation makes water **run back** and freeze on unheated areas. Use the system **only while the propellers are rotating** (short test periods on the takeoff checklist excepted), and monitor it with the ammeters/loadmeters and current limiters or circuit breakers.

</details>

<details>
<summary><strong>2.38 — Synchronization & synchrophasing</strong> (Ch. 7, "Propeller Synchronization & Synchrophasing")</summary>

- **Synchronization** controls and matches the rpm of all engines on a multi-engine aircraft — it removes the unpleasant **beat** of unsynchronized propellers and reduces vibration. It is accomplished through the **propeller governors**.
- **Synchrophasing** goes one step further: it also holds a **preset angular (phase) relationship** between the master propeller and the slave propellers, reducing cabin noise.
- The typical synchrophasing system is electronic: magnetic pickups sense each propeller's rpm; the control box corrects the slow engine by a command signal to a **rpm trimming coil on its governor**.

</details>

<details>
<summary><strong>2.39 — Autofeather, NTS and the pitch lock</strong> (Ch. 7, "Autofeathering System")</summary>

- An **autofeather system** is armed (test-off-arm switch) for **takeoff, approach and landing** only. If power is lost, two torque switches sensing low torque fire a solenoid valve that **dumps oil pressure from the propeller cylinder**, and the propeller feathers automatically; it can function only with the power lever near the takeoff position.
- The **NTS (negative torque sensing)** device works mechanically: when the propeller starts driving the engine (negative torque past a set value), the NTS plunger shifts the feather valve toward feather; as blade angle rises the negative torque falls, the signal clears, and the cycle repeats — rpm settles slightly below the sensing point.
- The **pitch lock** engages on **loss of propeller oil pressure or an overspeed**: flyweight-valve action dissipates the oil pressure holding its ratchets apart, the ratchets engage and hold blade angle; restoring pressure and rpm disengages them.

</details>

<details>
<summary><strong>2.40 — Inspection: the daily and periodic checks; ADs, SBs, the logbook</strong> (Ch. 7, "Propeller Inspection & Maintenance")</summary>

- Propellers are inspected regularly, at intervals the **manufacturer** specifies. The daily inspection is a **meticulous** visual check of blades, hub, controls and accessories for security, safety and general condition — not a casual glance.
- The periodic (25/50/100-hour) visual check covers: **(1)** blades, spinners and surfaces for excessive oil or grease deposits · **(2)** weld and braze sections for failure · **(3)** blades, spinner and hubs for nicks, scratches and flaws (magnifying glass if necessary) · **(4)** spinner/dome attaching screws for tightness · **(5)** lubrication requirements and oil levels.
- After an **accident, ground strike or sudden stoppage** with possible internal damage, follow the engine and propeller manufacturers' manuals: the propeller is **disassembled and inspected**. Whenever a propeller is removed, examine hub cone seats, cones and contact parts for wear, galling and corrosion.
- Keep **airworthiness directives (ADs)** current — compliance is legally required for airworthiness — and follow **service bulletins (SBs)**; record **all** work, including AD/SB compliance, in the **propeller logbook**. The chapter's procedures are representative and illustrative: for a specific propeller, always use the manufacturer's instructions.

</details>

<details>
<summary><strong>2.41 — Wood propeller inspection</strong> (Ch. 7, "Wood Propeller Inspection")</summary>

- Inspect wood propellers frequently for: cracks, dents, warpage, **glue failure**, delamination, defects in the finish, and **charring** of the wood between propeller and flange from loose mounting bolts.
- Check the wood near the metal sleeve for cracks running outward — they can start at the threaded ends of the **lag screws** and signal internal cracking; check lag-screw tightness per the manufacturer.
- Inspect the metal cap and leading-edge strip for looseness, slipping, separated solder joints, loose screws or rivets, breaks, cracks, erosion and corrosion; separation of the leading edge from the cap — with discoloration and loose rivets — means the cap is moving outward under centrifugal force. Test the tip by grasping and slightly twisting and bending it; cracks usually start at the **leading edge**. Keep the **moisture (drain) holes open**, watch the trailing edge for bonding separation, and treat a fine line in the fabric or plastic as a possible crack in the wood.

</details>

<details>
<summary><strong>2.42 — Metal propeller inspection; the tachometer check</strong> (Ch. 7, "Metal Propeller Inspection")</summary>

- Metal blades fail by **fatigue** starting at the bottoms of sharp nicks, cuts and scratches — inspect frequently and carefully, and repair promptly. Steel blades may be inspected visually, by **fluorescent penetrant**, or by **magnetic particle** inspection; examine the full leading edge (especially near the tip), the full trailing edge, shank grooves and shoulders, and all dents and scars with a magnifying glass to separate scratches from cracks.
- The **tachometer check** is part of propeller inspection: an inaccurate tachometer can hide an overspeed that over-stresses the blades. Verify tachometer accuracy at **100-hour intervals or at the annual inspection, whichever occurs first**; Hartzell recommends a tachometer accurate within **±10 rpm** on a calibration schedule.

</details>

<details>
<summary><strong>2.43 — Aluminum propeller inspection: rejection rules; no shank repairs</strong> (Ch. 7, "Aluminum Propeller Inspection")</summary>

- Inspect aluminum propellers and blades carefully for cracks and flaws. A **transverse crack or flaw of any size is cause for rejection**.
- **No repairs are permitted to the shanks** (roots or hub ends) of aluminum-alloy, adjustable-pitch blades — the shanks must simply be within the manufacturer's limits. (This is the chapter's rule; bank item PP-420-043 teaches a different permission — see CONTENT dossier **D-P08-01** in the confrontation report.)
- **Multiple deep nicks and gouges** on the leading edge and face are also cause for rejection. Confirm suspected cracks with **dye penetrant or fluorescent dye penetrant**, and refer any unusual condition to the manufacturer.
- General limit for everyone: repairs to propellers are often limited to minor repairs — **certificated mechanics may not perform major repairs**; those belong to a certificated propeller repair station.

</details>

<details>
<summary><strong>2.44 — Composite propeller inspection: the coin tap</strong> (Ch. 7, "Composite Propeller Inspection")</summary>

- Composite blades (carbon/glass envelope, carbon spars, foam core, nickel leading-edge protection) are inspected visually for nicks, gouges, loose material, erosion, cracks, debonds and lightning strike.
- Delaminations and debonds are found by **tapping the blade with a metal coin**: a hollow or dead sound, different from the solid area, signals a debond or delamination. Coin-tap the **cuff** area and the cuff-to-blade transition separately — they sound different by design. Phased-array and ultrasound inspections give more detail when needed.

</details>

<details>
<summary><strong>2.45 — Propeller vibration: reading the rpm range; the hub-orbit test</strong> (Ch. 7, "Propeller Vibration")</summary>

- A propeller-caused vibration (balance, angle or track) usually runs through the **entire rpm range**, varying in intensity. Vibration at **one rpm or a narrow band** (the chapter's example: 2,200–2,350 rpm) is normally **not** the propeller — it is a poor engine-propeller match.
- The decisive test: substitute a propeller known to be airworthy and test fly. **Blade shake is not a vibration source** — once running, centrifugal force holds the blades against their bearings with roughly **30,000–40,000 lb**. Cabin vibration can sometimes be improved by **reindexing** the propeller 180° on the crankshaft; a wobbling spinner (poor front-support shimming, cracked or deformed spinner) points at the spinner.
- Engine or propeller? Watch the hub/dome/spinner while running at **1,200–1,500 rpm**: if the hub swings in a slight **orbit**, blame the propeller; if it rotates true, blame the engine. Propeller-side causes: **blade imbalance, blades not tracking, blade-angle variation** — check tracking first, then the low-pitch blade angle; if both are right, the propeller is statically or dynamically unbalanced.

</details>

<details>
<summary><strong>2.46 — Blade tracking: method and the ±1⁄16 in tolerance</strong> (Ch. 7, "Blade Tracking")</summary>

- **Tracking** determines the positions of the blade tips relative to each other — whether all blades rotate in the same plane. It shows relative position only, not the actual path.
- Method: chock the aircraft; **remove one spark plug from each cylinder** (the propeller turns easier and safer); rotate one blade down; set a solid block or pointer so it just touches that tip; rotate slowly and check each following blade against the same point.
- Each blade must track within **1⁄16 inch (±)** of the opposite blade's track. An out-of-track propeller may have a bent blade, a bent propeller flange, or over-/under-torqued mounting bolts — and it causes vibration, airframe and engine stress, and possible premature propeller failure.

</details>

<details>
<summary><strong>2.47 — Checking and adjusting blade angles; the no-scribe rule</strong> (Ch. 7, "Checking & Adjusting Propeller Blade Angles")</summary>

- Get the blade angle setting **and the station at which it is checked** from the manufacturer's instructions.
- **Never use metal scribes or sharp instruments** to mark stations or reference lines on blades — surface scratches are stress concentrators that can induce blade failure.
- Use a **bench-top protractor** with the propeller removed; a **handheld protractor** (a digital one reads easily) with the propeller installed or on the knife-edge stand.

</details>

<details>
<summary><strong>2.48 — The universal propeller protractor</strong> (Ch. 7, "Universal Propeller Protractor")</summary>

- The universal protractor checks blade angles on the balancing stand or on the aircraft. Its parts: degree scale on the **disc**, **vernier scale** on the **ring**, disc-to-ring and ring-to-frame locks, disc and ring adjusters, and centre and corner **spirit levels**.
- Procedure in brief: blade horizontal, leading edge up → set the protractor's zero against a surface in the **plane of rotation** (e.g., the end of the hub nut), levelling with the corner spirit level → move the measuring edge to the blade **at the specified station**, level again, and read the angle between the two zeros.
- Reading: **ten vernier divisions equal nine degree-scale divisions**; the vernier gives **tenths of a degree**. After adjusting a blade, lock it and repeat for every blade.

</details>

<details>
<summary><strong>2.49 — Balancing: static, dynamic, aerodynamic</strong> (Ch. 7, "Propeller Balancing")</summary>

- **Static unbalance**: the propeller's CG does not coincide with the axis of rotation. **Dynamic unbalance**: the CG of similar elements (blades, flyweights) does not follow in the same plane of rotation — small in practice when track tolerance is met, because the assembly is short compared with its diameter. **Aerodynamic unbalance**: unequal thrust between blades — largely eliminated by checking blade contour and blade angle.
- **Static check** on the **knife-edge stand**, in a room free of air motion and heavy vibration: bushing and mandrel through the shaft hole, assembly free to rotate on the knife edges. A balanced propeller **stays in any position**: check two-blade assemblies vertical, then horizontal, then vertical with blades reversed; three-blade assemblies with each blade down in turn. **All blades must be at the same blade angle** before the check. Corrections: add permanent weights at approved locations (if under the weight limit) or remove weight (if at the limit) — locations and method per the manufacturer's drawings.
- **Dynamic balancing** (spin balancing) uses a vibration sensor on the engine near the propeller and an analyser (optical pickup on reflective tape for rpm; accelerometer reading **inches per second, ips**). Face the aircraft into the wind (**maximum 20 knots**), chock it, run at low cruise rpm, fit the calculated weights, and repeat until satisfactory. Hartzell recommends **0.2 ips or less**; remove reflective tape immediately afterwards, and **record the number and location of all balance weights in the propeller logbook**. Dynamic balancing only fixes mass unbalance of the rotating assembly — it cannot cure an engine or aircraft in poor mechanical condition.

</details>

<details>
<summary><strong>2.50 — Removal & installation</strong> (Ch. 7, "Propeller Removal & Installation")</summary>

- The chapter's procedure is **for demonstration only — always use the current manufacturer's information**.
- Removal: remove the spinner dome; cut and remove safety wire on the mounting studs; **support the assembly with a sling**; if the propeller was dynamically balanced, mark hub and engine flange with a **felt-tipped pen only** so it goes back in the same orientation; unscrew the mounting bolts/nuts; lift the propeller clear with care for the studs; place it on a cart.
- Installation: a flange propeller has **six studs in a four-inch circle**, two of them **dowel studs** that transfer torque and index the propeller to the crankshaft (their locations are in the model stamped on the hub). Clean both flanges (quick-dry Stoddard solvent or MEK), fit the O-ring, align the dowels — the propeller may sit in one position or 180° from it, per the manuals. Mounting hardware must be **clean and dry**; install the nuts **dry**, tighten **evenly** to specification, and safety-wire the studs in pairs if the manual requires.

</details>

<details>
<summary><strong>2.51 — Servicing: cleaning by material; charging the air dome</strong> (Ch. 7, "Servicing Propellers")</summary>

- Servicing = cleaning, lubricating, and replenishing operating supplies. **Aluminum and steel** blades and hubs: wash with a suitable cleaning solvent with brush or cloth. **Never** acid or caustic materials, power buffers, steel wool or steel brushes — nothing that scratches or mars the blade. After polishing (commercial metal polish is allowed), remove all traces of polish and coat the blades with a clean film of engine oil.
- **Wooden** propellers: warm water and **mild soap**, with brushes or cloth. Any propeller splashed with **salt water** is flushed with fresh water as soon as possible until all salt traces are gone, dried thoroughly, and metal parts coated with clean engine oil. Grease and oil come off with Stoddard solvent on a clean cloth.
- **Charging the air dome:** confirm the propeller is on the **start locks**, then charge the cylinder through its air charge valve with **dry air or nitrogen** — nitrogen is preferred. The correct pressure comes from the **temperature/pressure chart** for the ambient temperature. (General instructions only — always check the correct manual.)

</details>

<details>
<summary><strong>2.52 — Propeller lubrication: intervals and quantity</strong> (Ch. 7, "Propeller Lubrication")</summary>

- Hydromatic propellers (engine-oil operated) and some sealed propellers need **no** lubrication; electric propellers need oils and greases for hub and pitch-change drive. Water does get into blade bearing assemblies — follow the manufacturer's greasing schedule, and respect overhaul periods: most defects are **internal corrosion**, invisible outside, and dissimilar metals in prop and hub make corrosion likely.
- The chapter's example schedule: lubricate at intervals **not exceeding 100 hours or 12 calendar months**, whichever comes first; if annual operation is well under 100 hours, or the aircraft lives in high humidity or salt air, cut the calendar interval to **6 months**. New or newly overhauled propellers are lubricated again after the **first 1 or 2 hours** of operation, because centrifugal loads pack and redistribute the grease (which can also unbalance the propeller and leave voids where moisture collects).
- The example quantity: pump **1 fluid ounce (30 ml)** of grease — about **six pumps** of a hand grease gun — into the fitting nearest the leading edge (tractor) or trailing edge (pusher), until grease emerges from the removed opposite fitting, whichever comes first.

</details>

<details>
<summary><strong>2.53 — Overhaul: who may do what; hub and blade processes</strong> (Ch. 7, "Propeller Overhaul")</summary>

- Overhaul falls due at the **maximum hours or calendar limit, whichever occurs first**. On receipt: raise a tracking document, research all applicable **ADs, specifications and SBs**, verify the serial number, and record the as-received condition. Threaded fasteners are discarded at disassembly and replaced new, with few manufacturer-permitted exceptions.
- **The hub:** strip paint/anodize from nonferrous parts and crack-check by **liquid penetrant inspection (LPI)** — etch, soak in fluorescent penetrant, develop, and read under ultraviolet light. Critical high-stress areas may also get **eddy-current** inspection (it finds flaws below the surface). Steel parts are checked by **magnetic particle inspection (MPI)** — magnetise, spread fluorescent iron-oxide suspension, and read the bright fluorescent lines under black light.
- **The blades:** first measure width, thickness, face alignment, angles and length precisely against the minimum overhaul specifications. Overhaul = surface grinding and repitching if necessary, occasional cold straightening within the manufacturer's limits, precision hand grinding to remove **all** corrosion, scratches and stress risers — with pitch corrections of **less than one-tenth of one degree** possible. Finish: final measurements recorded, blades balanced and matched, anodized and painted.
- **Reassembly:** recheck part numbers, lubricate and install per the overhaul manual, then cycle constant-speed propellers with air pressure through the blade-angle range checking high- and low-pitch angles and leaks; check **static balance** (hub weights on light sockets are part of the basic assembly — do not move them in later dynamic balancing). Safety-wire all hardware unless self-locking. Authority: **minor** repairs/alterations — certificated repair station, A&P, or a person under an A&P's direct supervision, or an appropriately rated air carrier; **major** repairs/alterations, including overhaul of controllable-pitch propellers — an appropriately rated **repair station, the manufacturer, or an air carrier** only.

</details>

<details>
<summary><strong>2.54 — Troubleshooting: hunting/surging, speed vs attitude, failure to feather</strong> (Ch. 7, "Troubleshooting Propellers")</summary>

- **Hunting** = cyclic variation of engine speed above and below the desired speed. **Surging** = one or two large excursions, then a return to the set speed. For hunting, an appropriately licensed repair facility checks: **(1)** the governor, **(2)** the fuel control, **(3)** the synchrophaser or synchronizer.
- **Engine speed varies with flight attitude (airspeed):** small variances are normal. Speed rising in a descent or with airspeed, on a nonfeathering propeller, points to: the governor not increasing oil volume in the propeller · an excessively leaking engine transfer bearing · excessive friction in the blade bearings or pitch-change mechanism.
- **Failure to feather, or slow feathering:** refer to the air-charge section if the charge is lost or low · check propeller/governor control linkage function and rigging · check the governor drain function · check for misadjustment or internal corrosion causing excessive friction — that last check belongs to an appropriately licensed propeller repair facility.

</details>

<details>
<summary><strong>2.55 — Turboprop propeller control: alpha and beta ranges; the reduction gear</strong> (Ch. 7, "Turboprop Engines & Propeller Control Systems")</summary>

- A **turboprop** = turbine engine + **reduction-gear assembly** + propeller; the turbine furnishes **torque** to the propeller, which produces the major portion of the propulsive force (unlike a turbofan, which produces thrust directly). The fuel control and the propeller governor are **connected and coordinated**: the power lever asks the fuel control for power, and together they establish the combination of rpm, fuel flow and blade angle.
- **Flight range (alpha):** for any power-lever setting, blade angle and fuel flow are governed automatically to a schedule. **Ground range (beta):** below flight idle the schedule can no longer handle the engine efficiently, so in beta the **blade angle is controlled directly by the power lever position** — not by the governor — down through zero into **reverse** for rapid deceleration after landing.
- On a turboprop, power changes are **not** related to engine speed but to **turbine inlet temperature**: the propeller holds the engine at a constant **100 percent rated speed**, and more fuel flow simply means more turbine energy, more torque, and a larger blade angle absorbing it at the same rpm.
- The **reduction gear assembly** reduces the engine's high rpm to a propeller rpm that stays below the maximum tip speed (speed of sound); most use **planetary** gearing, with takeoffs for the governor, oil pump and accessories. A **propeller brake** is often incorporated: it stops windmilling of a feathered propeller in flight and shortens the stop time after shutdown.

</details>

<details>
<summary><strong>2.56 — The turbo-propeller assembly; dual-acting systems; FADEC</strong> (Ch. 7, "Turbo-Propeller Assembly")</summary>

- The major subassemblies: barrel, dome, low-pitch stop assembly, **overspeed governor**, pitch control unit, auxiliary pump, feather and unfeather valves, torque motor, spinner, deice timer, beta feedback assembly, and propeller electronic control. The **spinner** is the cone that encloses dome and barrel to reduce drag.
- Control runs from the power lever and the emergency shutdown handle through a **coordinator** to the propeller control input lever; newer designs use electronic throttle control linked to a **dual FADEC** that controls both engine and propeller.
- Small turboprop systems are typically **single-acting**; **large** turboprop propeller control systems are **dual-acting** — hydraulic pressure is used to **both increase and decrease** blade angle.

</details>

<details>
<summary><strong>2.57 — The PT6 Hartzell system: PBA, beta valve, overspeed protection</strong> (Ch. 7, "Pratt & Whitney PT6 Hartzell Propeller System")</summary>

- The PT6 (500–2,000 shp class; large commuters such as the PW150/AE2100 reach 5,000 shp) drives three-, four- or six-bladed aluminum or composite Hartzell propellers: **constant-speed, feathering, reversing, single-acting**. Governor oil feeds through the propeller shaft and an oil transfer sleeve to the **servo piston**; rising oil pressure pushes the piston forward against the feather spring and drives the blades toward **low pitch**; falling pressure lets the spring and flyweights expel the oil toward high pitch.
- At low power the flyweights cannot compress the speeder spring, the valve drives the blades down to the **primary blade angle (PBA)** — the minimum blade angle allowed for flight — where the **beta valve**, moved by the slip ring, beta lever and carbon block, cuts the oil supply and stops further decrease. Below PBA the propeller is in **beta mode**: moving the power lever back works the reversing cam and beta valve to meter oil for reverse, the slip-ring feedback stopping blade movement until the lever is moved again.
- In reverse, the reset mechanism holds propeller speed at **95 percent** of the selected speed (the speeder-spring cup meets the reset lever early, bleeding Py air from the fuel control to limit power) — in reverse, speed is controlled by **limiting engine power**, not blade angle. Bringing the propeller lever to feather pushes the feathering valve plunger and dumps servo oil into the gearbox sump; spring and flyweights feather the propeller.
- Overspeed protection is layered: the **overspeed governor** (its own flyweights on the propeller shaft) acts at **4 percent over maximum propeller speed**, bleeding servo oil to the sump so blade angle increases; if that fails, the governor's reset lever bleeds Py and limits fuel so the propeller/power turbines cannot exceed **106 percent** rpm. On twins, a second solenoid on the overspeed governor serves the **autofeather** system.

</details>

<details>
<summary><strong>2.58 — Hamilton Standard hydromatic propellers</strong> (Ch. 7, "Hamilton Standard Hydromatic Propellers")</summary>

- The hydromatic propeller (older aircraft, much cargo work; the pattern also lives on in large turboprops) uses a **double-acting governor**: oil pressure works on **both sides** of the propeller piston. No blade flyweights are used, and the mechanism is completely enclosed. Its advantages: a **large blade-angle range**, plus feathering and reversing.
- Four major components: **(1)** hub assembly (blades on the spider, retained by the barrel, each free to turn on its axis) · **(2)** dome assembly (the pitch-changing mechanism: **rotating cam, fixed cam, piston, dome shell** — the piston's linear motion becomes blade twist through the cams and bevel gears on the blade butts) · **(3)** distributor valve assembly (feathering/single-acting) or engine-shaft-extension assembly (nonfeathering/double-acting) · **(4)** anti-icing assembly.
- The force balance: **centrifugal twisting moment + engine oil pressure** on the outboard side of the piston push toward **low pitch**; **governor oil pressure** on the inboard side is the counterforce toward **high pitch**. The constant-speed unit meters the governor oil to hold the selected rpm. Engine oil at supply pressure never enters the propeller directly — it feeds only the governor.
- **Feathering:** pressing the feathering button (held in by its holding coil) starts the **electrically driven feathering pump** — so feathering works with the engine dead. Auxiliary oil shifts the governor transfer valve, disconnects the governor, and drives the piston outboard to full feather. At a set pressure the **electric cutout switch** opens, drops the holding coil, releases the button and stops the pump; with both piston ends at zero pressure, the blades stay feathered. **Unfeathering:** hold the button in; auxiliary pressure shifts the distributor valve, reversing the passages so oil drives the piston inboard; when engine speed reaches approximately **1,000 rpm**, shut the pump off and the governor reconnects.

</details>

<details>
<summary><strong>2.59 — Setting the propeller governor</strong> (Ch. 7, "Setting the Propeller Governor")</summary>

- The governor carries an **adjustable stop** that limits the maximum engine speed. At installation of the propeller, governor or engine: run the engine to takeoff power on the ground and note the rpm and manifold pressure; if the rpm obtained is higher or lower than the manufacturer's prescribed takeoff rpm, **reset the adjustable stop** on the governor until the prescribed rpm is obtained. As soon as takeoff rpm is reached in operation, the propeller moves off the low-pitch stop and the larger blade angle holds the maximum speed.

</details>

---

## 3. Formulas & worked numbers — every value from Chapter 7

| Quantity / rule | Value (workbook) | Where it applies |
|---|---|---|
| Work of thrust | **Work = thrust × distance** | Aerodynamic process |
| Power of thrust | **Power = thrust × velocity** (= thrust horsepower in hp units) | Aerodynamic process |
| Propeller efficiency | **η = thrust hp ÷ brake hp**; ranges **50–87%** with slip | Aerodynamic process |
| Geometric pitch | **GP = 2 × π × R × tan(blade angle at the 75% station)**, π = 3.14 | Pitch calculation |
| Slip | **Slip = GP − EP** (e.g., 62 − 12 = EP 50 in; (58−46)/58 ≈ 21%) | Pitch calculation |
| Thrust share of absorbed power | ≈ **80%** thrust · ≈ **20%** friction and slippage | Aerodynamic factors |
| Most efficient blade AOA | **2° to 4° positive** | Aerodynamic factors |
| Propeller aircraft speed limit | ≈ **400 mph** (tip-speed limit) | General |
| Blade tip definition | last **6 in** of the blade; elements in **6-in** segments | Blade elements |
| Blade-angle range diagram (Fig. 7-3) | feather **85–90°** · high pitch **20–35°** · flight idle **10–12°** · ground idle **0°** · locks **1–2°** · reverse **−2 to −8°** | Range positions |
| Governor-boosted oil pressure | ≈ **300 psi** to the pitch-changing mechanism | Constant-speed mechanism |
| Example governor relief valve | **275 psi** | Governor (Fig. 7-16) |
| Governing range of the speeder spring | ≈ **200 rpm** | On-speed condition |
| Blade centrifugal load at the steel hub | up to **25 tons** through clamps and bearings | Hartzell steel hub |
| Blade shake holding force | ≈ **30,000–40,000 lb** against the bearings | Vibration |
| Feathering time (Hartzell pattern) | **3–10 s** | Feathering propeller |
| High-pitch stop (latch) disengagement | above **600–800 rpm** | Feathering propeller |
| Electric deice timing | elements on **15–30 s** · full cycle **2 min** | Deicing systems |
| Anti-icing feed shoe extent | shank to ≈ **75% station** | Anti-icing systems |
| Tachometer verification | every **100 h or annual**, first reached; accuracy within **±10 rpm** (Hartzell) | Metal propeller inspection |
| Blade tracking tolerance | within **1⁄16 in (±)** blade to blade | Blade tracking |
| Dynamic balance target | **0.2 ips or less** (Hartzell); wind max **20 knots** for the run | Dynamic balancing |
| Lubrication interval (example) | ≤ **100 h or 12 months** (6 months if low-use or adverse conditions); relube after first **1–2 h** when new/overhauled | Propeller lubrication |
| Lubrication quantity (example) | **1 fl oz (30 ml)** ≈ **six pumps** of a hand grease gun | Propeller lubrication |
| Wood propeller construction | **5–9 layers** × ≈ **¾ in**; fabric over outer **12–15 in** | Wood propellers |
| Flange installation | **six studs** in a **4-in** circle, two of them dowels | Removal & installation |
| Hub-orbit vibration test band | **1,200–1,500 rpm** | Propeller vibration |
| Narrow-band vibration example | **2,200–2,350 rpm** = engine-propeller mismatch, not the propeller | Propeller vibration |
| Hydromatic unfeathering pump-off | at ≈ **1,000 rpm** engine speed | Hydromatic unfeathering |
| PT6-class power | **500–2,000 shp**; large commuters up to **5,000 shp** | Turboprop systems |
| Reverse governing (PT6) | **95%** of selected speed; overspeed governor at **+4%**; Py protection caps at **106%** | PT6 Hartzell system |

---

## 4. One-screen summary

- **The propeller turns brake horsepower into thrust horsepower** (η = THP ÷ BHP, 50–87% with slip). Each blade is a rotating wing: **blade angle** is measured from the chordline to the **plane of rotation**; the angle to the relative wind is the **AOA**, and the efficient AOA is only **2–4°**. **Geometric pitch** is the no-slip distance per revolution (GP = 2πR·tan β at the 75% station); **effective pitch** is what the aircraft actually gets; **slip = GP − EP**. Stations are inches **from the hub centre**; the flat side is the **face**, the cambered side the **back**.
- **Five forces run the blade:** centrifugal (dominant, pulls blades out of the hub), torque bending (against rotation), thrust bending (forward), **aerodynamic twisting → high pitch**, **centrifugal twisting → low pitch** (the stronger of the twisting pair). Stresses peak near the hub — nicks and scratches are crack starters.
- **Blade angle is the load control:** more angle = more load = lower rpm at the same power. Fixed-pitch props freeze that choice at build (best at one speed only); ground-adjustable resets it on the ground; controllable-pitch lets the pilot move it in flight; **constant-speed** gives the job to a **governor**, which holds rpm by metering oil to or from the pitch-changing piston (≈300 psi boosted oil).
- **The governor is a balance:** flyweights (centrifugal force) against the **speeder spring** (pilot-set tension). Flyweights in = **underspeed** → oil to the propeller, pitch down, rpm up. Flyweights out = **overspeed** → oil drains, blade flyweights raise pitch, rpm down. Balanced = **on speed**, pilot valve centred, nothing moves. Governing range ≈200 rpm.
- **Feathering** turns blades to ≈90° so a dead engine's propeller stops windmilling and dragging; latches keep it out of feather for starting. On the Hartzell pattern, oil pushes to low pitch while spring + flyweights + air push to feather — **lose the oil and it feathers** (3–10 s). **Reverse** is negative pitch for braking after touchdown. Turboprops add the **beta range**, where the power lever — not the governor — sets blade angle directly, and a reduction gear (usually planetary) keeps tip speed subsonic while the engine holds 100% rated speed.
- **Auxiliary systems:** fluid anti-icing (isopropyl alcohol, slinger ring, feed shoes) prevents ice; electric deicing (slip rings and brushes, timed boots, 15–30 s in a 2-min cycle) sheds it; **synchronization** matches rpm through the governors, **synchrophasing** also fixes the phase angle; **autofeather/NTS** feather a failed engine automatically; the **pitch lock** freezes blade angle if oil pressure is lost or overspeed strikes.
- **Maintenance is inspection discipline:** daily meticulous visual; periodic checks of deposits, welds, nicks, screws, lubrication; wood (glue, lag screws, tipping, drain holes), metal (fatigue at nicks; tachometer verified at 100 h/annual), aluminum (**transverse crack = rejection; no shank repairs**), composite (coin tap). **Tracking within ±1⁄16 in**; blade angles read with a protractor to tenths of a degree — never mark a blade with a metal scribe. Balance statically on knife edges and dynamically to 0.2 ips; record weights in the logbook. Major repairs and controllable-pitch overhauls belong to a repair station, the manufacturer, or an air carrier.

---

## 5. Application & exam traps

*Built from the confronted bank's distractor patterns (PP-420 ×45 and AF-210-009) — every trap below is a wrong option the bank actually offers, answered from Chapter 7.*

1. **"Blade angle is measured to the relative wind."** — No: that angle is the **angle of attack**. Blade angle is chordline to **plane of rotation** (PP-420-001).
2. **"The flat side is the back / camber side."** — The flat side is the **face**; the back is the cambered side (PP-420-002).
3. **"Effective pitch = geometric pitch + slip."** — Inverted: **GP = EP + slip**, so EP = GP − slip (62 − 12 = 50 in) and slip % divides by GP ((58−46)/58 ≈ 21%, not the 12 inches, not the 79% that is EP/GP) (PP-420-003/012/029).
4. **"Brake horsepower is what the cylinders develop / what becomes thrust."** — Before friction losses = **indicated** hp; converted to thrust = **thrust** hp; BHP is what arrives at the **shaft** — a Chapter 1 definition (P01), used by Chapter 7's efficiency ratio (PP-420-004).
5. **"Takeoff wants high pitch."** — Takeoff wants **low pitch, high rpm**: maximum power and thrust (PP-420-010). High pitch/low rpm is the cruise direction; feather is for a dead engine; beta is a turboprop ground range.
6. **"Lose governor oil and a counterweight propeller goes fine."** — It goes **coarse**: oil drives counterweight blades toward low pitch; the counterweights/flyweights drive them toward **high pitch** when oil is gone (PP-420-022; and unit 2.34 for the feathering pattern).
7. **"A broken speeder spring acts like underspeed."** — The opposite: with the spring's force gone the flyweights fly **out** — permanent **overspeed** behaviour; blade angle increases and rpm falls (PP-420-032).
8. **"On speed means the pilot valve is fully open."** — On speed the valve is **centred**: flyweight centrifugal force exactly balances speeder-spring force and **no oil flows** (PP-420-038).
9. **"The governor controls rpm through the throttle / fuel flow / timing."** — The governor controls **oil flow to and from the pitch-changing mechanism**; the pilot owns the throttle, the fuel control owns fuel flow (PP-420-037).
10. **"The aerodynamic twisting moment drives blades to low pitch."** — Aerodynamic twisting drives toward **high** pitch; **centrifugal** twisting drives toward low pitch and is the stronger (PP-420-045).
11. **"Feathered means zero degrees."** — Feathered is ≈**90°**, chord parallel to the airflow; zero/flat pitch would maximise drag (PP-420-019).
12. **"Syncrophasing = same rpm."** — Same rpm alone is **synchronization**; synchrophasing adds the **fixed phase angle** to the master (PP-420-015). And automatic synchronization works through the **governors**, not the throttles (PP-420-041).
13. **"Beta is where the governor holds rpm."** — Beta is where the **power lever controls blade angle directly**, including reverse (PP-420-024).
14. **"The snap ring locks the retaining nut / holds the cone."** — The snap ring is a **removal aid**: the front cone bears on it as the nut is unscrewed and pulls the propeller off the shaft (PP-420-035).
15. **"Stations are measured from the tip / the root / the 75% station."** — From the **centre of the hub**, in inches (PP-420-028).
16. **"A fixed-pitch propeller is optimised for takeoff."** — It is efficient at **one** condition only; the chapter's anchor is the blade angle chosen for **level flight** at maximum engine efficiency (PP-420-033).
17. **"Best AOA is 8–10° / about 15°."** — The efficient AOA is **2–4° positive**; the larger angles are drag and stall territory (PP-420-034).
18. **"The pitch lock locks the blades in feather after shutdown."** — That is the **feathering latch/start lock**. The pitch lock **holds blade angle against overspeed** when oil pressure is lost or overspeed occurs (PP-420-040).
19. **"Clean a blade with caustic soda / gasoline / a wire brush."** — All three are prohibited directions: no caustics, no scratching tools; the chapter's cleaning agents are solvent wash for metal and **warm water with mild soap** for wood (PP-420-042).
20. **"Power reaches a de-iced propeller through the governor oil / a cable."** — Through **brushes riding on slip rings** on the hub (AF-210-009); a cable would wind up and fail, and governor oil carries no electricity.

---

## 6. Agency complements

- **TC (PP 42.0):** the 42.0 set (Propellers, PP-420 ×45) is the sheet's spine — **15 approved + 30 draft** (flag F-1), the first anchor set in the Powerplant family that is not uniformly draft. The confrontation found the set overwhelmingly chapter-true: CONFERE 33 of 45, one CONTENT dossier, nine SEM LASTRO (see the confrontation report).
- **FAA (AMP):** the FAA bank carries its own propellers set (`data/faa-powerplant/09_propellers.json`), which belongs to the **FAA bank confrontation phase** (§9 of the listing), not to this wave's AME confrontation. The chapter is shared; the verdicts will be recorded there.
- **ANAC (GMP.08):** the ANAC GMP.08 set (Hélices, `data/anac-gmp/08_helices.json`, in PT) exists in the bank and belongs to the **ANAC confrontation phase**. No ANAC verdict is recorded in this wave.
- **Cross-sheet boundaries:** BHP/indicated-hp definitions and reduction gearing in depth → **P01/P02** (Chapter 1). Propeller ice protection is dual-grounded: the airframe treatment lives in **A13** (31B Ch. 15) — AF-210-009 carries both grounds. Cylinder leakage diagnosis (pull-through hiss, differential compression) → **P09** (Chapter 10's operation portion). Tachometer and torquemeter *indicating systems* → **P07**. Water injection (PP-410 set) → **R-TC06**. Propeller-adjacent airframe items in the 31B sets (AF-210 family) stay with their A13 wave except where Chapter 7 is the direct ground (AF-210-009).

---

## 7. References & traceability

- **Primary source:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant* (2023), **Chapter 7, "Propellers"** — the project's official full PDF (`editorial-content/references/FAA-H-8083-32B_AMT-Powerplant_2023.pdf`), read in full for this sheet. All citations are by document + chapter + section + paragraph (owner's citation standard, Dec 1, 2026) — never page numbers.
- **Bank confrontation:** `confronto-propellers-governing.md` (this wave) — 46 items in perimeter (PP-420 ×45 read item by item + AF-210-009 confronted from the keyword net): **44 with verdict — CONFERE 34 · DIVERGE 1 · SEM LASTRO 9** — plus 2 assessed without a P08 verdict (PP-420-004 stays [P01]; PP-420-036 routed to P09) and AF-210-004 assessed without a P08 leg (general principle, A13's ground). Dossiers: **D-P08-01 (CONTENT ×1: PP-420-043)** and **D-P08-02 (routine — SEM LASTRO pattern ×9)**. No reference-reattribution dossier: the set's references name the correct document and chapter throughout (topic-level locators — OBS-8 in the confrontation report). sheetIds **[P08]** proposed: new ×40 + append legs ×3 (PP-420-013 and PP-420-020 [P01→+P08]; AF-210-009 [A13→+P08]). PP-420-043's [P08] leg is **held** with D-P08-01 (precedent D-P01-01/D-P04-01).
- **Routed in from earlier waves:** wave 31 (P07) triage sent the whole **PP-420 set → P08**; wave 25 (P01) had already grounded PP-420-004/013/020 in Chapter 1 — all three re-assessed here against Chapter 7 (004 stays [P01] only; 013 and 020 gain [P08] append legs on Chapter 7's own statements).
- **Reverse coverage:** chapter blocks with **no AME-bank items** — wood-propeller construction in depth (laminations, tipping metals, drain holes), the cone/faceplate hub hardware, the universal protractor procedure, static and dynamic balancing procedures, removal/installation procedure, overhaul internal inspection (LPI/eddy current/MPI), PT6 beta/reverse and overspeed detail, hydromatic cam mechanics, the test club. The sheet teaches them anyway (completeness law); the bank simply does not test them yet.
- **Three-review gate:**
  - *Technical fidelity* — every statement above traces to Chapter 7 as read from the project's official PDF; the nine topics the bank tests but the chapter does not carry are flagged (N-1), not taught; the one contradicted key is flagged as a CONTENT dossier (N-2), and the sheet teaches the chapter's rule instead.
  - *Curricular* — scope, depth A/A/A · L2–3 and anchors match listing §4.1 exactly (TC PP 42.0 · FAA AMP · ANAC GMP.08; workbook FAA-H-8083-32B Ch. 7 per §4.1/§6.3); EASA withheld per §2.3.
  - *Examiner* — §5's traps are the bank's real distractor patterns (blade angle vs AOA, GP/EP/slip direction, counterweight oil-loss direction, speeder-spring failure direction, on-speed valve state, feather angle, beta definition, snap-ring function, station origin), each answered from the chapter.
  - **Gate verdict: PASS with flags F-1, N-1, N-2, N-3 carried.**
