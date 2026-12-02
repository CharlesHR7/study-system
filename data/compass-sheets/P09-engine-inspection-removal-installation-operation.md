# P09 — Engine Inspection, Removal, Installation & Operation

**Layer 1 — Powerplant (Motopropulsor) · Class B · Depth A/A/A · L2–3**
**Curriculum anchors (listing §4.1): TC PP 31.0/36.0 · FAA AMP · ANAC GMP.09/10**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 8, "Engine Removal & Replacement"** — read in full for this sheet: reasons for removal (lifespan/TBO, sudden stoppage & propeller strike, sudden reduction in speed, metal particles in the oil, spectrometric oil analysis, turbine engine condition monitoring programs, operational problems) · general removal & installation procedures · QECA buildup · depreservation of engines and accessories · inspection of the nacelle and external units · preparing, draining and disconnecting the engine · hoisting and mounting · connections, adjustments and control rigging · pre-oiling · fuel system bleeding · propeller check · post-runup checks · power-control rigging and fuel-control trimming · turboprop and helicopter QECA removal & installation · engine mounts · preservation & storage (corrosion-preventive compounds, dehydrating agents, preservation & return to service, shipping containers, inspection of stored engines, gas turbine preservation) — **and Chapter 10, "Engine Maintenance & Operation"**, the overhaul / inspection / operation portion only: reciprocating engine overhaul (receiving inspection, disassembly, the three inspection categories, defect terminology, cleaning & degreasing, structural and dimensional inspection, reassembly) · engine operation (starting, pre-oiling, hydraulic lock, warm-up, magneto safety check, ground & power checks, idle checks) · cylinder compression tests · cylinder replacement, removal & installation · cold cylinder check · turbine engine maintenance & inspection (compressor, combustion section, fuel nozzles, turbine disc & blades, nozzle guide vanes, exhaust) · turbine engine operation & troubleshooting. Chapter disposition per listing §6.3: 32B Ch. 8 → P09, "Exame"; 32B Ch. 10 → P09 (+ P07 trend/indicação — the indication slice of Ch. 10 is P07's, see flag N-2).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapters are in the Library (FAA-H-8083-32B, Chapters 8 and 10) — study them there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2–3 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — every TC anchor item confronted for this sheet is **draft** status (PP-310 routed items, PP-340-009, PP-360-018, PP-420-036, PP-400-014/016 — the same structural finding as waves 19–31). **N-1** — four bank items test standard course knowledge that is **not in Chapters 8/10** (the floating-cam-ring valve adjustment procedure; the 100-hour compression check *as a workbook requirement* — its real source is FAR Part 43 Appendix D, a regulation text; the ≈2 psi storage-container pressure-loss tolerance; layout dye/chalk used *to track cracks* — the chapter authorizes dye/chalk only as temporary marking material) — see the confrontation report (SEM LASTRO ×4). This sheet does not teach them (fidelity law); the gaps are flagged, not filled. **N-2** — boundaries inside Chapter 10: the **indication** blocks (engine instruments, engine ratings, turbine instruments, calibration & testing, takeoff-thrust checking, EGT/tachometer circuit troubleshooting) belong to **P07** and are not repeated here; SOAP also lives in Chapter 6 (**P06** keeps the oil-system depth; Ch. 8's SOAP section is the removal-decision programme, unit 2.4); NDT *method* depth is **C07**'s (30B Ch. 10 + AC 43.13-1B Ch. 5) — this sheet uses the methods at engine-overhaul level only. **N-3** — Chapter 10's "Basic Engine Operating Principles" restates Chapter 1 theory (detonation, pre-ignition, compression, fuel metering) at operation level; the theory depth stays with **P01/P02** and is not duplicated here.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | Why engines come off: lifespan, TBO and life-limited parts (Ch. 8, "Engine or Component Lifespan Exceeded") | A | ✅ Covered |
| 2 | Sudden stoppage and propeller strike (Ch. 8, "Engine Sudden Stoppage or Propeller Strike") | A | ✅ Covered |
| 3 | Sudden reduction in speed: the inspection sequence (Ch. 8, "Sudden Reduction in Speed") | A | ✅ Covered |
| 4 | Metal particles in the oil (Ch. 8, "Metal Particles in the Oil") | A | ✅ Covered |
| 5 | Spectrometric oil analysis — SOAP (Ch. 8, "Spectrometric Oil Analysis Engine Inspection Program") | A | ✅ Covered |
| 6 | Turbine engine condition monitoring — trend analysis (Ch. 8, "Turbine Engine Condition Monitoring Programs") | A | ✅ Covered |
| 7 | Operational problems that ground an engine (Ch. 8, "Engine Operational Problems") | A | ✅ Covered |
| 8 | The QECA / power package and the nacelle (Ch. 8, "QECA Buildup Method") | A | ✅ Covered |
| 9 | Depreservation of a stored engine (Ch. 8, "Depreservation of an Engine") | A | ✅ Covered |
| 10 | Accessories: depreservation and inspection rules (Ch. 8, "Inspection & Depreservation of Accessories") | A | ✅ Covered |
| 11 | Inspecting the nacelle and external units (Ch. 8, "Inspection & Replacement of Powerplant External Units & Systems") | A | ✅ Covered |
| 12 | The oil system after an internal failure (Ch. 8, idem) | A | ✅ Covered |
| 13 | Preparing the engine for removal — safety first (Ch. 8, "Preparing the Engine for Removal") | A | ✅ Covered |
| 14 | Draining the engine (Ch. 8, "Draining the Engine") | A | ✅ Covered |
| 15 | Electrical disconnects (Ch. 8, "Electrical Disconnects") | A | ✅ Covered |
| 16 | Disconnecting controls and lines (Ch. 8, "Disconnection of Engine Controls" / "Disconnection of Lines") | A | ✅ Covered |
| 17 | Removing the engine: sling, hoist, CG (Ch. 8, "Removing the Engine" / "Hoisting the Engine") | A | ✅ Covered |
| 18 | Mounting the engine for installation (Ch. 8, "Hoisting & Mounting the Engine for Installation") | A | ✅ Covered |
| 19 | Connections: ducts, exhaust, hoses, tubing, electrics (Ch. 8, "Connections & Adjustments") | A | ✅ Covered |
| 20 | Rigging the engine controls: length, tension, cushion (Ch. 8, idem) | A | ✅ Covered |
| 21 | Cowl flaps and oil cooler doors (Ch. 8, idem) | A | ✅ Covered |
| 22 | Pre-oiling a newly installed engine (Ch. 8, "Pre-Oiling") | A | ✅ Covered |
| 23 | Fuel system bleeding (Ch. 8, "Fuel System Bleeding") | A | ✅ Covered |
| 24 | The propeller check around the first run (Ch. 8, "Propeller Check") | A | ✅ Covered |
| 25 | Checks after runup and after flight test (Ch. 8, "Checks & Adjustments After Engine Runup & Operation") | A | ✅ Covered |
| 26 | Rigging inspections: bellcranks, rod ends, cable drums (Ch. 8, "Rigging, Inspections, & Adjustments") | A | ✅ Covered |
| 27 | Rigging turbofan power controls (Ch. 8, "Rigging Power Controls") | A | ✅ Covered |
| 28 | Trimming the fuel control (Ch. 8, "Adjusting the Fuel Control") | A | ✅ Covered |
| 29 | Turboprop QECA removal & installation (Ch. 8, "Turboprop Powerplant Removal & Installation") | A | ✅ Covered |
| 30 | Helicopter QECA removal & installation (Ch. 8, "Reciprocating Helicopter Engine & QECA") | A | ✅ Covered |
| 31 | Engine mounts: reciprocating, dynafocal, shock mounts (Ch. 8, "Engine Mounts") | A | ✅ Covered |
| 32 | Turbofan mounts and vibration isolators (Ch. 8, idem) | A | ✅ Covered |
| 33 | Preservation & storage: the three storage classes (Ch. 8, "Preservation & Storage of Engines") | A | ✅ Covered |
| 34 | Corrosion-preventive compounds (Ch. 8, "Corrosion-Preventive Compounds") | A | ✅ Covered |
| 35 | Dehydrating agents and the colour code (Ch. 8, "Dehydrating Agents") | A | ✅ Covered |
| 36 | Preserving an engine, step by step (Ch. 8, "Engine Preservation & Return to Service") | A | ✅ Covered |
| 37 | Returning a preserved engine to service (Ch. 8, idem) | A | ✅ Covered |
| 38 | Shipping containers (Ch. 8, "Engine Shipping Containers") | A | ✅ Covered |
| 39 | Inspecting engines in storage (Ch. 8, "Inspection of Stored Engines") | A | ✅ Covered |
| 40 | Preserving gas turbine engines (Ch. 8, "Preservation & Depreservation of Gas Turbine Engines") | A | ✅ Covered |
| 41 | Overhaul: the manual, tolerances, serviceable / repairable / reject (Ch. 10, "Reciprocating Engine Overhaul") | A | ✅ Covered |
| 42 | First step of overhaul: the runout check (Ch. 10, "General Overhaul Procedures") | A | ✅ Covered |
| 43 | Service bulletins vs airworthiness directives (Ch. 10, idem) | A | ✅ Covered |
| 44 | Receiving inspection (Ch. 10, "Receiving Inspection") | A | ✅ Covered |
| 45 | Disassembly practices (Ch. 10, "Disassembly") | A | ✅ Covered |
| 46 | The three inspection categories; visual first, before cleaning (Ch. 10, "Inspection Process" / "Visual Inspection") | A | ✅ Covered |
| 47 | Defect terminology (Ch. 10, "Visual Inspection") | A | ✅ Covered |
| 48 | Cleaning: degreasing and the soap warning (Ch. 10, "Cleaning" / "Degreasing") | A | ✅ Covered |
| 49 | Removing hard carbon; grit blasting; sludge chambers (Ch. 10, idem) | A | ✅ Covered |
| 50 | Structural inspection methods at overhaul (Ch. 10, "Structural Inspection") | A | ✅ Covered |
| 51 | Dimensional inspection: crankshaft, rods, cylinders, valves, pistons (Ch. 10, idem) | A | ✅ Covered |
| 52 | Starting a reciprocating engine (Ch. 10, "Engine Starting") | A | ✅ Covered |
| 53 | Pre-oiling after overhaul (Ch. 10, "Pre-Oiling") | A | ✅ Covered |
| 54 | Hydraulic lock: cause, damage, clearing (Ch. 10, "Hydraulic Lock") | A | ✅ Covered |
| 55 | Engine warm-up (Ch. 10, "Engine Warm-Up") | A | ✅ Covered |
| 56 | The magneto safety check (Ch. 10, idem) | A | ✅ Covered |
| 57 | Ground check and power check (Ch. 10, "Ground Check" / "Power Check") | A | ✅ Covered |
| 58 | Idle speed & idle mixture checks; fuel/oil pressure and pitch checks (Ch. 10, idem) | A | ✅ Covered |
| 59 | Cylinder compression tests — the differential method (Ch. 10, "Cylinder Compression Tests") | A | ✅ Covered |
| 60 | Reading the leaks: exhaust, intake, breather (Ch. 10, idem) | A | ✅ Covered |
| 61 | Cylinder replacement: when and as what (Ch. 10, "Cylinder Replacement") | A | ✅ Covered |
| 62 | Cylinder removal & installation (Ch. 10, idem) | A | ✅ Covered |
| 63 | The cold cylinder check (Ch. 10, "Cold Cylinder Check") | A | ✅ Covered |
| 64 | Turbine maintenance: cold section, compressor, FOD blending (Ch. 10, "Turbine Engine Maintenance") | A | ✅ Covered |
| 65 | Combustion section inspection; marking materials (Ch. 10, "Combustion Section Inspection") | A | ✅ Covered |
| 66 | Fuel nozzles, turbine disc & blades, guide vanes, exhaust (Ch. 10, idem) | A | ✅ Covered |
| 67 | Turbine engine operation: start, checks, shutdown (Ch. 10, "Turbine Engine Operation") | A | ✅ Covered |
| 68 | Troubleshooting turbine engines (Ch. 10, "Troubleshooting Turbine Engines") | A | ✅ Covered |

---

## 2. The concepts

<details>
<summary><strong>2.1 — Why engines come off: lifespan, TBO and life-limited parts</strong> (Ch. 8, "Engine or Component Lifespan Exceeded")</summary>

- Engine life depends on operational use, quality of manufacture or overhaul, the aircraft and operation type, and how well maintenance is done — so the **manufacturer sets the removal times**.
- **TBO (time between overhauls)** is the maximum expected time before an engine needs overhaul.
- Some turbine parts — turbine blades, discs, combustion liners — have **shorter life limits** than the engine itself, and the FAA requires the manufacturer to identify which parts have **mandatory replacement times**.
- Whatever the schedule says, the manufacturer's instructions are the final authority for a removal decision.

</details>

<details>
<summary><strong>2.2 — Sudden stoppage and propeller strike</strong> (Ch. 8, "Engine Sudden Stoppage or Propeller Strike")</summary>

- **Sudden stoppage** = the engine stops very rapidly and completely: rpm goes to zero in **less than one complete revolution** of the propeller. Causes: engine seizure, a blade striking an object, gear collapse, nosing over, crash landing.
- The hidden damage is internal: cracked propeller gear teeth, gear-train damage, **detuned or misaligned crankshaft flyweights (counterweights)**, damaged propeller bearings.
- After a sudden stoppage the engine usually requires **replacement, or disassembly and inspection** per the manufacturer's instructions.

</details>

<details>
<summary><strong>2.3 — Sudden reduction in speed: the inspection sequence</strong> (Ch. 8, "Sudden Reduction in Speed")</summary>

- A **sudden reduction** is a blade strike at low rpm after which the engine recovers and keeps running (taxiing strikes: raised runway sections, tool boxes, another airplane). At high rpm the shock is much more severe.
- General sequence: thorough **external inspection** of mount, crankcase and nose section — damage beyond line maintenance means the engine comes off.
- Remove the **oil screens/filters and sump plugs**; drain the oil into a clean container, strain it through a clean cloth, and check for metal (unit 2.4).
- Remove the propeller and check **crankshaft runout** with a dial indicator graduated in **1/1,000 inch**, spark plugs removed, turning the crankshaft by hand. Excessive runout → the engine is removed.
- If runout is within limits: fit a serviceable propeller, check blade track, ground-run the engine, then **re-inspect the oil screens and chip detectors**. No further foreign material → the engine may continue in service, closely observed.

</details>

<details>
<summary><strong>2.4 — Metal particles in the oil</strong> (Ch. 8, "Metal Particles in the Oil")</summary>

- Metal in the oil screens or on the magnetic chip detectors generally means **partial internal failure** — metal in the screens is a sign the bearings have been compromised and are failing.
- Not everything that looks like metal is metal: **carbon** breaks loose in rock-like pieces that resemble metal.
- The test is a **magnet**: ferrous metal is attracted; non-magnetic material is not. **Any ferrous metal in the oil screens is cause for concern.**
- Judgement matters: heavy particles = definite failure, engine removed. Particles like fine filings → keep inspecting. Very small amounts of nonferrous metal, especially after major maintenance, can sometimes be normal.

</details>

<details>
<summary><strong>2.5 — Spectrometric oil analysis — SOAP</strong> (Ch. 8, "Spectrometric Oil Analysis Engine Inspection Program")</summary>

- **SOAP** analyses an oil sample for minute metallic elements. Because oil circulates everywhere, the oil in service carries microscopic **wear-metal** particles in suspension.
- The analysis identifies the elements and measures them in **parts per million (PPM) by weight**, grouped into categories such as wear metals and additives.
- Each sample is recorded and compared with the previous ones: wear metals rising **beyond a normal rate** warns of component wear or pending failure, and the operator can be notified quickly so a repair, a specific maintenance procedure, or an inspection can be ordered.
- Value: safety (catching a problem before failure) and money (small problems found before they become complete failures). It works for **turbine and reciprocating** engines, and a SOAP diagnosis of impending failure is itself a reason to remove the engine for overhaul. (The oil-system side of SOAP is P06's ground, Ch. 6.)

</details>

<details>
<summary><strong>2.6 — Turbine engine condition monitoring — trend analysis</strong> (Ch. 8, "Turbine Engine Condition Monitoring Programs")</summary>

- Many turbine engines are monitored by an **engine condition program**, also called **trend analysis performance monitoring**.
- It consists of monitoring certain engine parameters **daily** and watching for **trend shifts** — changes over time.
- A shift in key parameters can warn that the engine has **serious internal deterioration and should be overhauled** — the trend speaks before any single limit is exceeded.

</details>

<details>
<summary><strong>2.7 — Operational problems that ground an engine</strong> (Ch. 8, "Engine Operational Problems")</summary>

- Engines are usually removed when operational problems are **consistent**. The chapter's list:
  1. **Excessive vibration** — especially true of turbine engines.
  2. **Backfiring or misfiring**, consistent or intermittent, from a valve-train or other mechanical defect (reciprocating).
  3. Turbine engines **exceeding normal operating parameters**, or life-limited components exceeding maximum time or cycles.
  4. **Low power output** — low compression in reciprocating engines; internal deterioration or damage in turbines.

</details>

<details>
<summary><strong>2.8 — The QECA / power package and the nacelle</strong> (Ch. 8, "QECA Buildup Method for Changing of Engines")</summary>

- Commercial operators change engines with a **QECA (quick-engine-change assembly)**, also called the **engine power package**: the powerplant with its necessary accessories already installed.
- Nacelles divide into the **wing nacelle** (attached to the wing; carries oil, fuel and hydraulic lines and the control linkages) and the **engine nacelle** (built separately).
- The **firewall** is the foremost bulkhead of the engine nacelle, made of stainless steel or other fire-resistant material. It confines an engine fire to the nacelle, carries mounted units, and is the disconnect point for lines, linkages and wiring. **All unused openings in it must be sealed** — an unsealed firewall gives a fire ready access to the aircraft interior.
- Reciprocating operators often build the replacement up only when needed, from engines stored in packing boxes, cases or cans.

</details>

<details>
<summary><strong>2.9 — Depreservation of a stored engine</strong> (Ch. 8, "Depreservation of an Engine")</summary>

- A stored engine is **depreserved and inspected** before installation — never just uncrated and bolted on. From a pressurized metal container, open the air valve first and let the pressure bleed off (somewhat less than 30 minutes).
- Remove all covers from breathers, exhaust outlets and accessory pads; as each cover comes off, inspect the uncovered part for **corrosion**. Remove the **dehydrator plugs** from each cylinder and check the cylinder walls carefully where a plug's colour indicates an unsafe condition — remove a cylinder if necessary.
- On radials, check the **lower cylinders and intake pipes** for pooled corrosion-preventive compound: excess compound can cause a **hydraulic lock** on the first start (unit 2.54).
- Remove the **oil screens**, wash them thoroughly in approved solvent, immerse them in clean oil, and reinstall. Remove the silica-gel desiccant bags from the intake area; strip the propeller shaft's protective covering, wash off the compound inside and out, and coat the shaft lightly with engine oil. Finish by spraying the exterior clean with approved solvent.

</details>

<details>
<summary><strong>2.10 — Accessories: depreservation and inspection rules</strong> (Ch. 8, "Inspection & Depreservation of Accessories")</summary>

- An engine performs no better than its accessories: an oversight in installing them can cause improper operation or irreparable damage.
- Check the **storage data** (stencilled on the container or in the enclosed records): some accessories are **unsafe if their storage time has exceeded the manufacturer's limit**.
- An accessory moved from the old engine gets a thorough inspection: general condition, cleanliness, no corrosion, no excessive play in moving parts.
- If the engine is being changed because of **internal failure**, some accessories **must be replaced regardless of operating time** — metal particles carried in the oil may have contaminated their mechanisms.
- Before mounting any replacement accessory: wipe the mounting pad, flange and coupling clean, fit the **proper gasket**, and lubricate the drive shaft if the manufacturer requires it.

</details>

<details>
<summary><strong>2.11 — Inspecting the nacelle and external units</strong> (Ch. 8, "Inspection & Replacement of Powerplant External Units & Systems")</summary>

- Clean the nacelle thoroughly before inspecting it. Check the framework and the mount assembly for **distortion: bends, dents, flat spots, corrosion, cracks** (dye penetrant reveals cracks and porous areas); check mounting bolts by **magnetic particle inspection** and bolt holes for elongation.
- **Tubing:** dents, nicks, scratches, chafing, corrosion, fatigue, flatness from bad bending. **Hoses:** weather checking that reaches the reinforcement, peeling or flaking cover, exposed fabric, and **cold flow** (deep permanent impressions from clamp pressure) all mean replacement.
- **Control rods:** replace any rod nicked or corroded deeply enough to affect strength; corrosion that cannot be removed by rubbing with steel wool is too deep. **Pulleys:** a pulley not turning freely shows wear on itself and the cable; **cables** are checked for corrosion and broken strands by wiping with a cloth. **Bonding:** no fraying, tight attachment, clean terminals, resistance within the manufacturer's values. **Exhaust:** security, cracks, excessive corrosion.

</details>

<details>
<summary><strong>2.12 — The oil system after an internal failure</strong> (Ch. 8, idem)</summary>

- Before a replacement engine goes in, the oil system is inspected and serviced. At a normal end-of-service change, **flushing** the system is usually enough.
- After an **internal failure** the standard is higher: the **oil tank** is generally removed for thorough cleaning; the **oil cooler and temperature regulator** are removed and sent for overhaul; the vacuum pump pressure line and oil separator are removed, cleaned and inspected.
- Units operated by engine oil pressure — the **propeller governor and feathering pump mechanism** — must be **replaced**, because the oil that feeds them carried the failure's metal.

</details>

<details>
<summary><strong>2.13 — Preparing the engine for removal — safety first</strong> (Ch. 8, "Preparing the Engine for Removal")</summary>

- First: the **magneto switch OFF** — an engine can be started accidentally by turning the propeller with the switch on.
- Close all **fuel selectors / solenoid shutoff valves** (solenoid valves may need the battery switch on before they can close). Then **disconnect the battery** so no hot wire can start a fire. If the aircraft will be out of service more than **6 days**, the battery is usually removed to the battery shop and put on charge.
- Have enough **fire extinguishers** at hand and check their seals. Set the **wheel chocks**. On a tricycle-gear aircraft, **support the tail** so the aircraft cannot tip back when the engine's weight comes off the nose (some multiengine aircraft do not need it for a single engine change); struts can be deflated so they do not extend as the weight comes off.
- Then remove the cowling — cleaning and crack-checking it as it comes off — and remove the propeller for inspection or repair.

</details>

<details>
<summary><strong>2.14 — Draining the engine</strong> (Ch. 8, "Draining the Engine")</summary>

- Put a large drip pan under the engine and a clean container under the drain; open the drain valve and let the oil (or corrosion-preventive mixture) drain.
- Typical drain points include the **oil cooler, the oil return line and the engine sumps**, besides the main drain.
- **All** valves, drains and lines stay open until the system has **completely** drained; then reinstall the plugs, close the valves, and wipe the excess oil from around the drain points.

</details>

<details>
<summary><strong>2.15 — Electrical disconnects</strong> (Ch. 8, "Electrical Disconnects")</summary>

- Electrical disconnections are usually made **at the firewall**; leads to units such as the starter and generator are disconnected at the units themselves.
- Safety habit: **disconnect the magnetos first and ground them immediately** on the engine or the assembly being removed.
- Firewall connectors are typically **AN or MS** plug-and-receptacle assemblies with a knurled sleeve nut, safetied with wire. Break the safety wire and remove **all** of it; tape the exposed connector ends with moisture-proof tape against dirt and moisture.
- Never leave long cables hanging loose to tangle during the hoist: **coil them neatly and tie them** to the assembly being removed.

</details>

<details>
<summary><strong>2.16 — Disconnecting controls and lines</strong> (Ch. 8, "Disconnection of Engine Controls" / "Disconnection of Lines")</summary>

- Control rods and cables run from the flight-deck controls to the throttle and mixture valves; cables are often split at a **turnbuckle**. A rod's length is set by its two **rod-end assemblies** screwed onto the rod and locked with **check nuts**.
- Most rod ends have a **test hole** in the shank: if safety wire can be inserted through it, the terminal is **not held by the required number of threads**.
- After disconnecting, put the nuts and bolts back in the rod ends or bellcrank arms so they are not lost, and remove the rods completely or tie them back so the incoming engine cannot bend them.
- Lines are flexible hose or aluminum-alloy tube (stainless steel for high-pressure hydraulics), disconnected at firewall sleeve-nut fittings, unit fittings, or hose-clamped joints; quick-disconnects may carry a check valve. Drain what comes out into a container, then **plug or tape every open line at once** — against foreign matter getting in and fluid dripping out. Air ducts and the exhaust come off last, and only when every connection is clear does hoisting begin.

</details>

<details>
<summary><strong>2.17 — Removing the engine: sling, hoist, CG</strong> (Ch. 8, "Removing the Engine" / "Hoisting the Engine")</summary>

- If a **QECA** is removed, the mount goes with the engine; if only the engine, the mount stays on the aircraft.
- Fit the **sling** at the engine's marked lifting points and inspect the sling's condition first. Confirm the hoist has **sufficient capacity**, and take the engine's **centre of gravity** into account. Power-operated hoists are used with care — an inexperienced operator can overrun one and do considerable damage.
- Recheck tail supports and chocks; tie **control lines** to the sides or rear of the engine. Hoist just enough to take the weight off the mount attachments, remove the nuts **in the manufacturer's order**, steady the engine with the lines, and ease it gently **forward, away from the aircraft**. If it binds, manoeuvre with the hoist until it slips free — never force it. Lower it onto a stand and fasten it there.

</details>

<details>
<summary><strong>2.18 — Mounting the engine for installation</strong> (Ch. 8, "Hoisting & Mounting the Engine for Installation")</summary>

- Guide the engine into the nacelle and mate it with the mount bolt holes and the exhaust tailpipe **without** leaving broken or bent parts, scratched paint or crushed fingers — nacelles are not bare walls.
- Start **all** the nuts, using only the bolt and nut types the manufacturer prescribes — **never an unauthorized substitution**. Tighten to the manufacturer's torque **in the prescribed sequence**, with the **hoist still supporting the engine's weight** so the bolts align: if the engine hangs on the bolts, the nuts can reach torque without actually clamping the engine securely.
- After the nuts are safetied and the sling and hoist are removed, connect **bonding strips** across each engine mount to give an electrical path from mount to airframe.

</details>

<details>
<summary><strong>2.19 — Connections: ducts, exhaust, hoses, tubing, electrics</strong> (Ch. 8, "Connections & Adjustments")</summary>

- There is no universal order for reconnecting; each organization works from a worksheet/checklist built on past installations of that aircraft.
- **Ducts** must fit closely at every disconnect so air does not escape its path; some duct systems are pressure-checked by blocking one end and feeding compressed air at a specified pressure at the other. Induction **filters** are cleaned by the method for their material.
- **Exhaust:** assemble to keep hot gases out of the nacelle; tighten nuts **gradually and progressively**, tapping clamps with a **rawhide mallet** as they tighten to prevent binding. A **ball joint** absorbs normal engine movement and must be installed with the specified clearance so it does not bind when hot.
- **Hose clamps:** inspect before use (weld/rivet security, smooth screw action); reject distorted or brittle/soft clamps; support installed hoses with rubber-lined clamps at regular intervals. **Tubing:** clean threads, correct-specification sealing compound, care against cross-threading. **Electrical leads:** clean, secured, lock washer under terminal nuts, connector plugs safetied where required; conduit anchored and bonded as required.

</details>

<details>
<summary><strong>2.20 — Rigging the engine controls: length, tension, cushion</strong> (Ch. 8, idem)</summary>

- All engine controls must be adjusted for **instantaneous response**, exactly by the manufacturer's procedure for that aircraft model. The basic pattern is the same on all aircraft:
  1. Adjust the **linkage to a predetermined length** with the controlled unit at a specified setting (e.g., lock the cable drum and the quadrant with locking pins; set the throttle arm on its serrations so the rod connects with the valve fully closed).
  2. Adjust the **cables to a specified tension**, measured with a **tensiometer**, with the system locked.
  3. Establish **cushion**: a slight cushion movement at **both** ends of travel — full-open and idle — adjusted by turning the turnbuckles equally in opposite directions. The cushion proves the valve's travel is limited by the **throttle-arm stops**, not by the quadrant stops, so the valve opens fully and closes to the correct idle.
- On multiengine aircraft the cushion of **all engines on each quadrant must be equal**, so the levers stay aligned at any setting. When rigging is done: safety the turnbuckles and castle nuts, and tighten every jam nut.

</details>

<details>
<summary><strong>2.21 — Cowl flaps and oil cooler doors</strong> (Ch. 8, idem)</summary>

- After installation, adjust the **cowl flaps** — the doors at the bottom rear of the cowling that regulate cooling airflow — through their opening and closing limits, and check that their **position indicators** (if fitted) read the true position.
- **Oil cooler doors** are adjusted similarly; on some installations the order reverses — retract limit switch set first, then the jackscrew set so the door opens only the specified distance, then the open limit switch set to stop the motor there.

</details>

<details>
<summary><strong>2.22 — Pre-oiling a newly installed engine</strong> (Ch. 8, "Pre-Oiling")</summary>

- Before the ground check, the new engine must be **pre-oiled**: after standing idle, bearing surfaces dry out where the corrosion-preventive mixture has dried or drained away, and dry bearings are destroyed by friction at high rpm **before the engine-driven pump can reach them**.
- Setup: remove **one spark plug from each cylinder** so the engine turns over more easily, and connect an **external power source** to spare the aircraft battery.
- With a pre-oiler tank: connect it at the inlet side of the engine-driven oil pump, open a line (or an opening) at the **nose** of the engine, apply air pressure to the tank while cranking with the starter — oil flowing out at the nose proves it has passed through the **entire system**. A motor-driven pump can do the same job.
- With no external equipment: fill the oil tank/crankcase, mixture in **idle cutoff**, fuel shutoff and ignition **off**, throttles fully open, and crank with the starter until the panel gauge **indicates oil pressure**.
- Afterwards, replace the plugs and connect the oil system. **Operate the engine within 4 hours of pre-oiling** — otherwise the procedure normally must be repeated.

</details>

<details>
<summary><strong>2.23 — Fuel system bleeding</strong> (Ch. 8, "Fuel System Bleeding")</summary>

- Bleeding purges **air locks** and flushes traces of preservative oil from a pressure carburetor, injector unit or turbine fuel control.
- Remove the drain plug in the fuel-unit chamber **farthest from the fuel inlet**, fit a threaded fitting and hose into a container, set the fuel control to flow, open the shutoff and tank valves, and run the **boost pump**.
- Air shows as air mixed in the fuel at the hose end — not to be confused with the many small bubbles from ejection velocity. After **approximately a gallon** of fuel has been bled off, the system can be considered safe for operation. Then return every switch and control to normal/off and replace and safety every disturbed connection.

</details>

<details>
<summary><strong>2.24 — The propeller check around the first run</strong> (Ch. 8, "Propeller Check")</summary>

- The propeller is checked **before, during and after** ground operation: mounting-bolt torque, leaks, vibration, correct safetying.
- An **electrically** actuated pitch mechanism can be checked before the engine runs. An **oil-actuated** one is checked during operation, after normal operating oil temperature is reached — checking increase and decrease of rpm and the **feathering cycle**.

</details>

<details>
<summary><strong>2.25 — Checks after runup and after flight test</strong> (Ch. 8, "Checks & Adjustments After Engine Runup & Operation")</summary>

- After ground operation, and again after the flight test, adjust what needs adjusting — fuel pressure, oil pressure — and recheck, as performance indicates: ignition timing, valve clearances, idle speed and mixture. Then give the whole installation a **thorough visual inspection**.
- After both the initial ground run and the test flight: remove the **sump plugs and screens** and inspect for metal particles; clean the screens before reinstalling.
- Check all lines for leakage and security — especially oil-system hose clamps. Inspect the **cylinder holddown nuts or cap screws** for security and safety — and repeat that check after the flight following the test flight.

</details>

<details>
<summary><strong>2.26 — Rigging inspections: bellcranks, rod ends, cable drums</strong> (Ch. 8, "Rigging, Inspections, & Adjustments")</summary>

- Three basic inspections while rigging fuel controls, selectors and shutoff valves:
  1. **Bellcranks** — looseness, cracks, corrosion.
  2. **Rod ends** — damaged threads, and the number of threads remaining after final adjustment.
  3. **Cable drums** — wear; **cable guards** — proper position and tension.
- Rig with the **rigging pins installed** and cables at proper tension: the pins must come out **freely, without binding** — a pin that is hard to remove means the cables are not rigged properly. The power lever needs its proper **cushion** at idle and full power; fuel-control pointers within limits; selectors rigged for full travel without restricting fuel flow.

</details>

<details>
<summary><strong>2.27 — Rigging turbofan power controls</strong> (Ch. 8, "Rigging Power Controls")</summary>

- Older conventional turbofans use cable-and-rod power-lever systems (bellcranks, push-pull rods, drums, fairleads, cables, pulleys); the requirement is **desired travel at the power lever and correct travel at the fuel control**, and on multiengine aircraft the levers must be **aligned at all power settings**.
- **Computer-controlled engines** have an electronic connection from flight deck to engine — **no cables or linkages, and no rigging** of that path.
- The airframe-side system (console to pylon/nacelle) is usually not disturbed at an engine change; the **pylon-to-engine** system must be rigged after **each engine change and each fuel control change**. Before rigging at the engine, confirm the power lever is free of binding with full throw on the console; after adjustment, run the levers through their full range checking clearances, and secure all locknuts, cotter pins and safetying.

</details>

<details>
<summary><strong>2.28 — Trimming the fuel control</strong> (Ch. 8, "Adjusting the Fuel Control")</summary>

- The hydromechanical fuel control **schedules fuel flow** so the engine delivers the thrust the power lever asks for. **Trimming** adjusts it for maximum desired thrust.
- Retrim when: the fuel control is replaced, the engine does not develop maximum thrust, after an **engine change**, or with excessive throttle stagger. After trimming, set idle rpm with the **INC. IDLE** screw — **an eighth of a turn at a time**, letting rpm stabilize between adjustments.
- Conditions decide accuracy: head the aircraft **into the wind**; never trim with a **tailwind** (hot exhaust can be reingested) and **never in icing conditions**. Verify the exhaust area is clear, fit the trim gauge, start and **stabilize 5 minutes**, compensate for temperature and pressure, and turn the **INC. MAX** screw about **one-eighth turn** at a time until the target value is reached. Electronic fuel controls trim by checking parameters (minimum/approach idle %N2, 2.5 bleed open/closed %N1, takeoff and part-power EPR) against the chart for the day's temperature and pressure.

</details>

<details>
<summary><strong>2.29 — Turboprop QECA removal & installation</strong> (Ch. 8, "Turboprop Powerplant Removal & Installation")</summary>

- Removal pattern: open side and nacelle panels; disconnect thermocouple leads at the terminal board; **close all fuel, oil and hydraulic valves before disconnecting any line**, and plug every line as it is disconnected.
- Disconnect the bleed-air duct clamps at the firewall, the electrical connectors, breather/vent lines and the fuel, oil and hydraulic lines; disconnect the power-lever and propeller control rods/cables.
- Fit the sling at the QECA lift points and take the slack with the hoist — the sling must position the hoisting eye **over the QECA CG**, or the engine can be damaged. Remove the mount bolts, recheck **every** disconnect point, move the engine forward clear of the nacelle, and lower it onto the QECA stand before removing the sling.
- Installation is essentially the reverse: start **all** bolts before torquing, torque with the correct adapter, reconnect in reverse order, and use **new O-ring seals**.

</details>

<details>
<summary><strong>2.30 — Helicopter QECA removal & installation</strong> (Ch. 8, "Reciprocating Helicopter Engine & QECA")</summary>

- The helicopter engine sits **facing aft**, propeller shaft about **39° above horizontal**, in a QECA that contains engine, mount, accessories, controls, fuel, lubrication, ignition and cooling systems and the hydromechanical clutch and fan assembly.
- Before removal, **preserve the engine if possible**; then shut off the fuel and drain the oil.
- Removal: attach the lifting sling to a hoist of **at least two-ton capacity**; apply a slight lift; loosen **both lower** mount attachment bolt nuts **before** the upper bolts; remove the sway-brace bolts and both upper attachment bolts, then both lower bolts; lift the QECA out, mount it in a workstand, remove the sling.
- Installation is the reverse of removal, following the manufacturer's instructions for which parts interchange between old and new engine, and the maintenance manual for throttle and mixture rigging and cable tensions. Normal run-in and a flight test follow.

</details>

<details>
<summary><strong>2.31 — Engine mounts: reciprocating, dynafocal, shock mounts</strong> (Ch. 8, "Engine Mounts")</summary>

- Reciprocating mounts are usually **welded steel tubing** structures with an engine mount ring, V-strut bracing and airframe fittings. The **mount ring** — larger-diameter tubing, circular, near the engine's balance point — is where the engine attaches, usually by **dynafocal mounts** fitted forward of the ring.
- Mount bolts are **special heat-treated steel**: they alone support the engine's whole weight and every stress of flight — the upper bolts carry the weight on the ground, and torsional stress in flight loads **all** the bolts.
- **Shock mounts** (flexible/elastic vibration isolators) combine rubber and steel to permit restricted movement in all directions; metal **snubbers** limit excessive movement under abnormal shocks, so under normal conditions the rubber alone supports the engine.
- **Dynafocal mounts** are vibration isolators that give **directional support**: the mounting pad is **angled to point to the CG of the engine's mass**.

</details>

<details>
<summary><strong>2.32 — Turbofan mounts and vibration isolators</strong> (Ch. 8, idem)</summary>

- Turbofan mounts do the same job — support the engine and transmit its loads to the structure — and are typically **stainless steel**; some systems use **two mounts at the forward end and one at the rear**.
- **Vibration isolator mounts** enclose a resilient material permanently in a metal case; the material deforms slightly and dampens vibration before it reaches the structure. If the resilient material fails completely, **the isolators still support the engine**.
- Load split: the **forward** isolators carry vertical, side **and axial (thrust)** loads and allow thermal growth; the **aft** mounts take only vertical and side loads, while still accommodating thermal expansion without applying axial loads to the engine flanges.

</details>

<details>
<summary><strong>2.33 — Preservation & storage: the three storage classes</strong> (Ch. 8, "Preservation & Storage of Engines")</summary>

- An engine out of service does not get daily care, so corrosion starts early and unseen; engines not flown regularly may never reach normal service life because of corrosion around the cylinders. Combustion leaves moisture and corrosive by-products that attack unprotected cylinder walls and valves; engines with 50+ hours in a short period carry a protective varnish, and engines near oceans, lakes, rivers and humid regions need preservation most.
- The three classes of storage:
  - **Active storage** — at least **one continuous hour** of operation with oil temperature at least **165 °F to 200 °F**, and storage time **not over 30 days**.
  - **Temporary storage** — not flown for **30 to 90 days**.
  - **Indefinite storage** — not flown for **over 90 days**, or removed from the aircraft for an extended time.
- The extent of preservation depends on which class the engine falls into.

</details>

<details>
<summary><strong>2.34 — Corrosion-preventive compounds</strong> (Ch. 8, "Corrosion-Preventive Compounds")</summary>

- Corrosion-preventive compounds are **petroleum-based** products that form a **wax-like film** over the metal.
- The **light mixture** (compound mixed with engine oil) comes in three forms: **MIL-C-6529C Type I** — a concentrate, blended **three parts oil to one part concentrate**; **Type II** — ready-mixed with oil; **Type III** — ready-mixed with grade 1010 oil, **for turbine engines only**. The light mixture is for engines inactive **less than 30 days**, and for spraying cylinders and designated areas.
- Proportions are never made by adding compound to the oil already in the engine — the mixture is **prepared separately** first.
- The **heavy compound** is for dip-treating metal parts and must be heated until liquid enough to coat. Compounds are removed with a commercial solvent or kerosene spray. They eventually break down: the oil base evaporates, moisture reaches the metal — which is why stored engines also need dehydrating agents (unit 2.35).

</details>

<details>
<summary><strong>2.35 — Dehydrating agents and the colour code</strong> (Ch. 8, "Dehydrating Agents")</summary>

- **Desiccants** absorb atmospheric moisture; **silica gel** is ideal because it does not dissolve when saturated. Bags of it are placed around and inside the stored engine.
- **Dehydrator plugs** — clear plastic plugs screwed into openings such as spark plug holes — carry silica gel treated with **cobalt chloride**, which shows the relative humidity of the air inside:
  - **Bright blue** — low humidity.
  - **Lavender at 30 percent** relative humidity.
  - Fading through shades of **pink** to **natural/white at 60 percent**.
- Below **30 percent** relative humidity, corrosion does not normally take place — bright blue plugs mean internal corrosion is held to a minimum. The same treated gel fills **humidity indicator envelopes** that can be read through a window in the case or container.
- Saturated plugs can be restored: remove the gel and **heat it until it returns to its original blue**. Desiccants are kept sealed until use — never leave the container open.

</details>

<details>
<summary><strong>2.36 — Preserving an engine, step by step</strong> (Ch. 8, "Engine Preservation & Return to Service")</summary>

- Run the engine, drain the normal oil, fill with the **corrosion-preventive oil mixture**, and operate until normal operating temperatures are reached for **at least one hour**, so the mixture coats the internal parts.
- Remove the spark plug leads and the top spark plugs. Spray each cylinder's interior with the mixture, nozzle in the spark plug hole, with the piston at **bottom dead centre** and the oil at room temperature, so the whole wall is coated. Then **respray each cylinder with the crankshaft stationary and no piston at top dead centre**.
- After the final spraying, **the crankshaft must not be moved** — moving it breaks the mixture's seal between piston and wall and scrapes the coating off. Attach a sign: **"DO NOT TURN CRANKSHAFT — ENGINE PRESERVED"** with the preservation date.
- Screw **dehydrator plugs** into every spark plug hole (ventilatory plugs if the engine will be stored horizontally in a metal container). Spray the **exhaust ports** thoroughly — exhaust residue is very corrosive — and seal them with an oil-proof, moisture-proof gasket backed by a metal or wooden plate on the stack studs. Seal the intake (throttle wired open with a seal over the inlet, or a gasketed plate at the carburetor pad) with silica gel bags suspended from the cover plate so they cannot be forgotten. Coat the propeller shaft, fit a sleeve and a threaded protector cap. Seal every remaining opening.
- Before containerizing, remove the accessories that are not part of the basic engine: spark plugs and thermocouples, starters, generators, vacuum and hydraulic pumps, propeller governors, engine-driven fuel pumps, and the like.

</details>

<details>
<summary><strong>2.37 — Returning a preserved engine to service</strong> (Ch. 8, idem)</summary>

- The chapter's return-to-service sequence, in order: remove seals and desiccant bags → remove cylinder dehydrators/plugs → drain the preservative mixture, refit the drain plug (torque and safety), fit a **new oil filter**, and service with oil per the manufacturer.
- **Before moving the propeller**, the safety block: disconnect all spark plug leads; verify magneto switches connected, **OFF**, and P-leads grounded; throttle **CLOSED**; mixture **IDLE-CUT-OFF**; brakes set, wheels blocked, tiedowns installed, cabin door latch open; and never stand within the arc of the blades.
- Then: rotate the propeller by hand several revolutions to remove preservative oil → service and install spark plugs and leads → service engine and aircraft → clean thoroughly and inspect visually → correct discrepancies → normal engine start → operational test per the maintenance manual → correct discrepancies → **test flight** → correct discrepancies before return to service → **change oil and filter after 25 hours** of operation.

</details>

<details>
<summary><strong>2.38 — Shipping containers</strong> (Ch. 8, "Engine Shipping Containers")</summary>

- Engines are sealed in **plastic or foil envelopes** and packed in a **wooden shipping case** or a **pressurized metal container**; some metal containers take the engine horizontally, eliminating an extra hoist.
- Silica gel goes around the engine before the envelope is sealed — the amount depends on engine size, and a metal container needs **more**, because its air volume is greater and its gel must also dehydrate the engine's interior through the ventilatory plugs.
- Air is exhausted from the envelope as far as possible (a vacuum helps, and also reveals leaks) before it is heat-sealed. **All engine records** travel inside the container or accessible outside it; a **humidity indicator** is fastened inside where it can be seen through an inspection window.
- The metal container is charged with dehydrated air at approximately **5 psi**. Check it for leaks by rechecking the pressure — temperature changes affect it.

</details>

<details>
<summary><strong>2.39 — Inspecting engines in storage</strong> (Ch. 8, "Inspection of Stored Engines")</summary>

- Storage is monitored on a schedule: humidity indicators in **wooden cases every 30 days** (the period may extend to **90 days** if the envelope must be opened to read the indicator and local conditions permit); in **metal containers every 180 days**.
- Wooden case, indicator above **30 percent** relative humidity → **replace all desiccants**. If **more than half** the dehydrator plugs show excessive moisture → **respray the cylinders' interiors**.
- Metal container: indicator **safe blue** but pressure **below 1 psi** → only bring the container back to proper pressure with dehydrated air. Indicator **unsafe (pink)** → the engine must be **represerved**.

</details>

<details>
<summary><strong>2.40 — Preserving gas turbine engines</strong> (Ch. 8, "Preservation & Depreservation of Gas Turbine Engines")</summary>

- Turbine preservation varies with the length of inactivity, the preservative type, and whether the engine may be rotated while inactive; much of the reciprocating corrosion doctrine carries over, but the preservatives and their use differ.
- The lubrication system is usually **drained** and may or may not be flushed with preservative oil. The **fuel system is generally filled with preservative oil, including the fuel control**.
- Before return to service, the preservative oil must be **completely flushed** from the fuel system by **motoring the engine and bleeding the fuel system**. Always follow the manufacturer's instructions for turbine preservation and depreservation.

</details>

<details>
<summary><strong>2.41 — Overhaul: the manual, tolerances, serviceable / repairable / reject</strong> (Ch. 10, "Reciprocating Engine Overhaul")</summary>

- Overhaul is done to the **overhaul manual's** instructions and tolerances; the manual states the standards each part must conform to and helps determine the part's airworthiness — but in many cases the **final determination is the technician's**: every part is judged **serviceable, repairable, or rejected**.
- For dimensions, the manufacturer publishes a **new minimum** and a **serviceable dimension** for all critical parts.
- Sound overhaul demands knowledge of operating principles, the strength of materials, and the stresses in engine parts.

</details>

<details>
<summary><strong>2.42 — First step of overhaul: the runout check</strong> (Ch. 10, "General Overhaul Procedures")</summary>

- Any engine to be overhauled completely receives a **runout check of its crankshaft or propeller shaft as the first step**.
- The question of shaft replacement is settled there: a shaft whose runout is **beyond limits must be replaced** — no point overhauling around it.

</details>

<details>
<summary><strong>2.43 — Service bulletins vs airworthiness directives</strong> (Ch. 10, idem)</summary>

- Through a product's life, the OEM distributes manufacturing-defect, service-change and design-improvement information in **service bulletins (SBs)**. SBs are good information and should be strongly considered.
- But an SB is **not mandatory** unless it is **referred to in an airworthiness directive (AD)** or compliance is required as part of the authorized inspection program (the chapter cites 14 CFR part 39, §39.27).

</details>

<details>
<summary><strong>2.44 — Receiving inspection</strong> (Ch. 10, "Receiving Inspection")</summary>

- The receiving inspection determines the **general condition of the engine as received** and takes an **inventory** of its components.
- Record accessory information (model and serial numbers) and send accessories to overhaul if needed. Organize the overhaul records, obtain and review the appropriate manuals, review the engine's **history (log books)**, and check **service bulletin, airworthiness directive and type certificate compliance**.
- Clean the engine's exterior after mounting it on the overhaul stand.

</details>

<details>
<summary><strong>2.45 — Disassembly practices</strong> (Ch. 10, "Disassembly")</summary>

- Lay every part out **in order** on the workbench as it comes off, with suitable containers for small parts (nuts, bolts) so nothing is damaged or lost.
- **Drain the oil sumps and remove the oil filter first**: drain into a suitable container, **strain the oil through a clean cloth, and check the oil and the cloth for metal particles**.
- **Dispose of all safety devices** — safety wire, cotter pins — as they are removed. **Never use them a second time**; always fit new ones.
- Tag all loose studs and loose or damaged fittings so they are not overlooked at inspection. Use the proper tool for the job — sockets and box-end wrenches wherever possible; special tools where required, never improvisation.

</details>

<details>
<summary><strong>2.46 — The three inspection categories; visual first, before cleaning</strong> (Ch. 10, "Inspection Process" / "Visual Inspection")</summary>

- Overhaul inspection divides into three categories: **visual, structural, dimensional**.
- **Visual inspection precedes all others** — and parts are **not cleaned before** the preliminary visual inspection, because failure evidence (metallic deposits in recesses) may be visible only in the dirt.
- A part judged unairworthy visually is **rejected on the spot**; no further inspection or repair is required for it.

</details>

<details>
<summary><strong>2.47 — Defect terminology</strong> (Ch. 10, "Visual Inspection")</summary>

- The chapter's defect vocabulary — each term names a specific damage pattern:
  - **Abrasion** — roughened scratches or marks, usually from foreign matter between moving surfaces.
  - **Brinelling** — indentations on bearing races from high static loads or force during installation/removal; rounded, from the ball's impression.
  - **Flaking** — small pieces of metal or coating breaking loose, from defective plating or excessive loading.
  - **Fretting** — surface erosion from minute movement between parts clamped together under considerable pressure.
  - **Galling** — a severe form of chafing/fretting with **transfer of metal** from one part to another, under high loads with limited relative motion.
  - **Gouging** — a furrowing, torn displacement of metal, usually from a piece of metal or foreign material between close moving parts.

</details>

<details>
<summary><strong>2.48 — Cleaning: degreasing and the soap warning</strong> (Ch. 10, "Cleaning" / "Degreasing")</summary>

- Cleaning has two processes: **degreasing** (dirt, sludge, soft carbon) and **removal of hard carbon** (unit 2.49). Degreasing is done by immersing or spraying the part in a suitable commercial solvent.
- **Extreme care** with water-mixed degreasing solutions: caustic compounds or **soap** can be **potentially corrosive to aluminum and magnesium** and — the insidious part — **may become impregnated in the pores of the metal and cause oil foaming when the engine is returned to service**.
- If water-mixed solutions are used, rinse the parts **thoroughly and completely in clear boiling water** afterwards. Whatever the method, **coat or spray all parts with lubricating oil immediately after cleaning** to prevent corrosion.

</details>

<details>
<summary><strong>2.49 — Removing hard carbon; grit blasting; sludge chambers</strong> (Ch. 10, idem)</summary>

- Hard carbon is loosened by immersion in a (usually heated) **decarbonizing solution**, then removed by brushing, scraping or **grit blasting**. Blasting media include sand, rice, baked wheat, plastic pellets, glass beads and crushed walnut shells.
- Before blasting: **mask all machined surfaces** and **plug all openings** tightly — the exception is the valve seats, which may be left exposed (blasting cuts the glaze, especially on exhaust seats, and helps seat reconditioning). Ring grooves may be blasted with extreme caution against removing metal from the groove bottom and sides; housings get rubber plugs in every drilled oil passage.
- Finish every cleaning by rinsing in petroleum solvent, air-blasting loose particles away, and applying a liberal coat of preservative oil.
- Magnesium parts get a **dichromate treatment** before painting (neutral degrease, rinse, then at least 45 minutes in hot dichromate solution).
- Some older crankshafts have **sludge chambers** in hollow crankpins: they must be removed and cleaned at overhaul — loosened sludge left inside can clog oil passages and cause bearing failures. Modern engines no longer use them.

</details>

<details>
<summary><strong>2.50 — Structural inspection methods at overhaul</strong> (Ch. 10, "Structural Inspection")</summary>

- Structural inspection double-checks the visual findings with nondestructive testing: **magnetic particle, dye penetrant, eddy current, ultrasound and X-ray**.
- **Magnetic particle** works only on **magnetic (ferrous)** materials; the other methods also cover nonmagnetic parts such as aluminum.
- **Dye penetrant** finds defects **open to the surface** in any nonporous material — aluminum, magnesium, brass, copper, cast iron, stainless steel, titanium: the penetrating liquid enters the opening and stays there, making the defect clearly visible. (Method depth is C07's ground; here the methods serve the overhaul decision.)

</details>

<details>
<summary><strong>2.51 — Dimensional inspection: crankshaft, rods, cylinders, valves, pistons</strong> (Ch. 10, idem)</summary>

- **Crankshaft:** extreme care; measure main and rod journal diameters; check alignment. **Connecting rods:** alignment checked several ways — squareness/twist with arbors, bushing/bearing parallelism (convergence).
- **Cylinders:** heads inspected inside and out for cracks with bright light and magnification, carbon cleaned and paint removed first; some cylinders are built with an intentional **choke**. **Pistons:** head flatness with straightedge and thickness gauge (a depression suggests detonation and inside cracks); scores on the top ring land are not by themselves cause for rejection, deep side scores usually are; cracked skirts, broken ring lands, scored pin holes reject. Most pistons are replaced at major overhaul — cleaning and inspecting an old one costs more labour than a new one.
- **Valves:** the face and tip are critical; check for stretch and wear with a micrometer; valve springs are tested on a **valve spring compression tester**. Valve and seat reconditioning (grinding, the interference fit for a positive seal, tip grinding limits) follows the manual.
- Every measurement is compared against the manufacturer's **service limits and tolerances** (unit 2.41).

</details>

<details>
<summary><strong>2.52 — Starting a reciprocating engine</strong> (Ch. 10, "Engine Starting")</summary>

- Before start, read the gauges with the engine off: the **manifold pressure gauge should read approximately atmospheric (barometric) pressure** — about **30 "Hg at sea level**, less at altitude.
- **Correct starting technique is part of engine operation**: improper procedures persist because basic principles are misunderstood. (Typical starting procedures themselves are in the General handbook; this chapter builds the checks around the start — units 2.53–2.58.)

</details>

<details>
<summary><strong>2.53 — Pre-oiling after overhaul</strong> (Ch. 10, "Pre-Oiling")</summary>

- Engines that have undergone **overhaul or major maintenance** can have **air trapped in the oil passages**, which must be removed before the first start.
- Method one: **pre-oil by cranking** — with the spark plugs removed, crank with the starter or by hand until **oil pressure is indicated**.
- Method two: **pump oil under pressure** through the system with an external pump until oil comes out of the engine's oil outlet. (The installation-side pre-oiling of a new engine is Ch. 8's, unit 2.22.)

</details>

<details>
<summary><strong>2.54 — Hydraulic lock: cause, damage, clearing</strong> (Ch. 10, "Hydraulic Lock")</summary>

- Whenever a **radial engine remains shut down for any length of time beyond a few minutes**, oil or fuel may drain into the combustion chambers of the **lower cylinders**, or accumulate in the lower intake pipes ready to be drawn in at the start.
- Liquid is **incompressible**: as the piston approaches top centre with both valves closed, it stops the piston. If the crankshaft keeps rotating, something must give — the cylinder blows out or, more likely, a **connecting rod bends or breaks**.
- The same lock can come from **overpriming** before the initial start.
- **Clearing it:** remove either the front or rear spark plug of the lower cylinders and **pull the propeller through in the direction of rotation** — the piston expels the liquid. For an overpriming lock, remove one plug and rotate the crankshaft through **two turns**.
- **Never** try to clear a lock by pulling the propeller **opposite to normal rotation**: that injects the liquid into the intake pipe and can produce a complete or partial lock on the next start.

</details>

<details>
<summary><strong>2.55 — Engine warm-up</strong> (Ch. 10, "Engine Warm-Up")</summary>

- Warm up at the speed of **maximum engine stability** — experience shows **1,000 to 1,600 rpm**; the smoothest speed is the right one, because smoothness means every phase of operation is stable. Engines with temperature-compensated oil pressure relief valves start at about 1,000 rpm (oil pressure reads high when cold) and move up as oil temperature rises.
- Watch the instruments: **oil pressure should be indicated within 30 seconds** of the start; if it is not up to or above normal **within 1 minute**, shut the engine down. Keep cylinder head / coolant temperatures under their limits throughout.
- **A lean mixture does not hasten warm-up**: at warm-up rpm, metering is governed by throttle position, so rich or lean makes very little difference.

</details>

<details>
<summary><strong>2.56 — The magneto safety check</strong> (Ch. 10, idem)</summary>

- The check is made with the propeller in **high rpm (low pitch)** at approximately **1,000 rpm**: switch BOTH → RIGHT → BOTH → LEFT → BOTH → OFF momentarily → BOTH.
- On a single magneto, **a slight but noticeable drop in rpm should occur** — it proves the opposite magneto has been properly grounded out. **Complete cutting out** on one magneto = that side of the ignition system is **not functioning**. **No drop at all** (or the engine not cutting out at OFF) = **faulty grounding** — a safety problem: the magnetos are not secured at shutdown and may fire if the propeller is turned.
- An excessive **difference** between the left and right drops can indicate a timing difference between the magnetos. On coarse tachometer scales, the **torquemeter** supplements the rpm reading — a loss of torquemeter pressure **not to exceed 10 percent** is expected on a single magneto. Give each position time to stabilize; up to **1 minute** on a single ignition system is not excessive. Tap a sticking tachometer needle — sticking has hidden as much as 100 rpm of a 200 rpm drop.
- Reading the drop: a **fast** drop points to faulty spark plugs or a faulty ignition harness (the cylinder dies the instant the switch moves); a **slow** drop points to **incorrect ignition timing or faulty valve adjustment**. Record the fast and slow components separately — the breakdown pinpoints the trouble.

</details>

<details>
<summary><strong>2.57 — Ground check and power check</strong> (Ch. 10, "Ground Check" / "Power Check")</summary>

- The **ground check** evaluates the powerplant by ear, by visual inspection, and by interpreting instruments, controls and switch reactions — with the aircraft headed **into the wind** where possible, after the engine is thoroughly warm.
- The **power check** compares **power input** (manifold pressure) with **power output** (rpm or torque) against a known standard, at the run-up with the governor in full low pitch so the propeller behaves as fixed-pitch. The original calibration is made on a dynamometer in a test cell; on the aircraft, the propeller is the measuring instrument — at fixed pitch and constant air density, the same rpm always absorbs the same horsepower.
- Why it matters: an engine can reach even rated takeoff power and still be functioning improperly — only the comparison against the standard discloses it. With one or more dead or intermittent cylinders, the working cylinders must produce more power for a given rpm, so the engine needs **higher manifold pressure for that rpm**.

</details>

<details>
<summary><strong>2.58 — Idle speed & idle mixture checks; fuel/oil pressure and pitch checks</strong> (Ch. 10, idem)</summary>

- **Idle mixture check** during the ground check (if wind is not too strong): close the throttle, move the mixture control to **idle cutoff** and observe the **change in rpm**, returning the control to rich before the engine cuts out.
- **Fuel pressure and oil pressure** must be within their established tolerance (green arc).
- **Propeller pitch check:** move the governor control and read the tachometer and manifold pressure responses to confirm the pitch control and pitch-change mechanism work; each propeller type has its own procedure in the manufacturer's instructions.

</details>

<details>
<summary><strong>2.59 — Cylinder compression tests — the differential method</strong> (Ch. 10, "Cylinder Compression Tests")</summary>

- The compression test determines whether the **valves, piston rings and pistons** are sealing the combustion chamber. Excessive leakage means the cylinder cannot develop full power; testing decides whether **cylinder replacement** is necessary — and catching a defective cylinder prevents a complete engine change later. Low compression traces mostly to **leaky valves**.
- Conditions that affect compression: incorrect valve clearances; worn, scuffed or damaged piston; excessive ring and cylinder-wall wear; burned or warped valves; carbon particles between valve face and seat.
- The **differential pressure tester** feeds air to the cylinder with the piston at **top-centre compression stroke**: regulated pressure is set to **80 psi** (air supply 100–150 psi). Procedure anchors: test as soon as possible after shutdown (uniform lubrication); remove the most accessible spark plug and fit the adapter; with the shutoff valve open the cylinder holds **15 to 20 psi** with both valves closed; turn the propeller by hand in the direction of rotation until the piston comes up against that pressure and reaches TDC — detected by the **decrease in force** needed to move the propeller.
- **If the engine is rotated past TDC, the 15–20 psi tends to move the propeller in the direction of rotation** — back the propeller up at least one blade and come up again, to eliminate valve-mechanism backlash.
- If a reading is below the specified minimum: first move the propeller in the direction of rotation to **seat the rings**; if still low, turn the engine with the starter (or run it to takeoff power) and re-check; then check **valve clearance**; then **stake the valve** — a fiber drift on the rocker arm over the valve stem, tapped with a **1 to 2 pound hammer** to dislodge material lodged between valve and seat (only if the manufacturer approves), rotating the engine afterwards to re-seat the valve before re-checking.

</details>

<details>
<summary><strong>2.60 — Reading the leaks: exhaust, intake, breather</strong> (Ch. 10, idem)</summary>

- A cylinder below minimum is checked further to locate the leakage — by **listening**, during the compression check:
  1. **Exhaust valve** — air leakage heard at the **exhaust outlet**.
  2. **Intake valve** — escaping air at the **air intake**.
  3. **Past the piston rings** — escaping air at the engine **breather outlets**.
- Next to valve blow-by, the most frequent cause is leakage past the piston, sometimes only from **lack of oil**: squirt engine oil into the cylinder and re-check — if compression rises to or above the minimum, the cylinder continues in service. If it still fails, the cylinder is replaced, and the cylinder number and the new cylinder's compression value are recorded on the compression check sheet.

</details>

<details>
<summary><strong>2.61 — Cylinder replacement: when and as what</strong> (Ch. 10, "Cylinder Replacement")</summary>

- Reasons for cylinder replacement: **low compression; high oil consumption in one or more cylinders; excessive valve guide clearance; loose intake pipe flanges; loose or defective spark plug inserts; external damage such as cracks.**
- The cylinder is always replaced **as a complete assembly** — piston, rings, valves and valve springs included — ordered by the part number in the engine parts catalog. Valve springs, rocker arms and rocker box covers may be replaced individually.
- All cylinders on an engine match: all standard size or all the same oversize, all steel bore or all chrome-plated. The size is shown by a **color code** around the barrel between the attaching flange and the lower cooling fin; chrome-plated cylinders usually carry a paint band in the same place — and chrome bores take **chrome-plated rings**, matched to the cylinder marking.

</details>

<details>
<summary><strong>2.62 — Cylinder removal & installation</strong> (Ch. 10, idem)</summary>

- Removal: intake and exhaust pipes off first, openings plugged; deflectors and brackets off; spark plugs loosened but **not removed until the cylinder is ready to come off**; rocker covers tapped off with a rawhide mallet or plastic hammer — **never pried with a screwdriver**. Turn the crankshaft to **TDC compression** before removing pushrods (pressure off both rocker arms), back the adjusting nuts off for clearance, mark the pushrods for their original positions, and be ready to catch tappets and springs from lower cylinders. Leave **two holddown nuts 180° apart** until last, support the cylinder while they come off, guard the crankcase opening with a cloth against broken ring pieces, and support the connecting rod afterwards.
- Installation: wash all preservative oil off and dry with compressed air; piston number toward the **front** of the engine; pin a push fit (support the rod if a drift is used). Oil the piston assembly generously, forcing oil around the rings — and **stagger the ring gaps around the piston**, checking rings are in the correct grooves and correctly oriented. Coat the barrel with oil, confirm exactly **one** cylinder oil-seal ring, compress the rings with a ring compressor with the piston at TDC, and ease the cylinder straight down — **do not rock it**, or a ring can escape the compressor.
- Careless work here is expensive: wrong tools damage the replacement cylinder, bad rocker-cover procedure makes oil leaks, and improper holddown torque can cause cylinder malfunction and subsequent engine failure.

</details>

<details>
<summary><strong>2.63 — The cold cylinder check</strong> (Ch. 10, "Cold Cylinder Check")</summary>

- The **cold cylinder check** determines the operating characteristics of each cylinder of an air-cooled engine: a cylinder that is cold, or only slightly warm, shows **lack of combustion or incomplete combustion** — and that must be corrected for best power.
- It is made with a **cold cylinder indicator** applied to each cylinder head in numerical order, as fast as possible, at the same relative location with firm contact, right after shutdown on each magneto position. The readings are **relative** — a temperature alone means little; compared across the engine, it is valuable diagnostic information, allowing for the cooling that happens during the check and normal cylinder-to-cylinder variation.
- What it analyzes: rough operation; **excessive rpm drop during the ignition check**; high manifold pressure for a given rpm in full low pitch; faulty mixture from improper valve clearance.
- Causes of a dead cylinder on one magneto: defective spark plugs, incorrect valve clearances, leaking intake pipes, lack of compression, defective spark plug lead, defective fuel-injection nozzle. Within the ignition system: both plugs inoperative, both leads grounded/leaking/open, or a combination.
- The check's signature strength: a cylinder dead on **both** magnetos is **invisible to the ignition system operational check** — the cold cylinder check finds it. A dead cylinder also shows during run-up as higher-than-normal manifold pressure for the rpm (unit 2.57).

</details>

<details>
<summary><strong>2.64 — Turbine maintenance: cold section, compressor, FOD blending</strong> (Ch. 10, "Turbine Engine Maintenance" / "Compressor Section")</summary>

- For inspection, the turbine engine divides into two sections: the **cold section** and the **hot section**. Manufacturer procedures govern; the chapter conveys the general pattern.
- Compressor damage comes mostly from **foreign matter** drawn into the intakes — the air near the ground is full of dirt, oil, soot and other particles, and centrifugal force throws them outward; **inducers** are normally the parts damaged.
- Blending repair: compressor inducer nicks and dents are **stoned out and blended** in the **critical band (1½ to 2½ inches from the outside edge)**, if their depth does not exceed the manufacturer's limit.

</details>

<details>
<summary><strong>2.65 — Combustion section inspection; marking materials</strong> (Ch. 10, "Combustion Section Inspection")</summary>

- The combustion liner's service life is controlled by its crack condition. The chapter's pattern of rules: cracks **in the cone** or **in the swirl vanes** reject the liner; **separate cracks in the baffle** are acceptable, but baffle cracks connecting **more than two holes** must be repaired; front-liner cracks from air holes are acceptable within limits **provided they do not fork or link** with others; two cracks progressing from a free edge whose meeting is imminent reject or repair — a piece could break loose and damage the turbine.
- Fretting on the external liner location pads is acceptable without resultant cracks or perforation. Buckling from local overheating is acceptable within limits (and moderate buckling can be straightened); severe buckling that shortens or tilts the liner rejects it. Any dropped or mishandled chamber gets a thorough inspection for minute cracks.
- **Marking materials:** for **temporary marking during assembly and disassembly** — always per the manufacturer's information — **layout dye (lightly applied), a felt tip marker, or chalk** may be used to mark parts. (That is the chapter's whole doctrine on dye/chalk: marking, not crack detection.)

</details>

<details>
<summary><strong>2.66 — Fuel nozzles, turbine disc & blades, guide vanes, exhaust</strong> (Ch. 10, idem)</summary>

- **Fuel nozzle & support assemblies:** clean all carbon deposits from the nozzles by washing.
- **Turbine disc & blade inspection:** crack inspection is critical — cracks are the great danger in the disc. **Turbine blades** are inspected and cleaned like compressor blades but are more susceptible to damage from extreme heat: use a strong light and magnifying glass for **stress rupture cracks** — minute hairline cracks on or across the leading or trailing edge, at right angles to the edge, from **1/16 inch** upward — and for **leading-edge deformation** (waviness, varying airfoil thickness) from over-temperature. Do not confuse stress rupture or deformation with foreign-material impingement damage.
- **Nozzle inlet guide vanes** and the **exhaust section** are inspected to the same pattern: the exhaust is susceptible to heat damage, and hot-section inspection/repair follows the manufacturer's procedures.

</details>

<details>
<summary><strong>2.67 — Turbine engine operation: start, checks, shutdown</strong> (Ch. 10, "Turbine Engine Operation")</summary>

- Before start: inspect the **air inlet**, the visual condition and **free movement** of the compressor/turbine assembly, and the ramp fore and aft. Start air comes from an **external air source, the APU, or an already operating engine** (on multiengine aircraft, usually the onboard APU feeding each pneumatic starter).
- The normal start sequence: **1) rotate the compressor with the starter; 2) turn the ignition on; 3) open the fuel valve** (throttle to idle, fuel shutoff lever, or switch). During the start, monitor **tachometer, oil pressure and EGT**. A successful start shows first as a **rise in EGT**; if the engine does not light within the prescribed period, or the starting EGT limit is exceeded (a **hot start**), **abort the start** — caught in time, a hot start can be stopped before excessive temperature does damage. (Starting-system hardware depth is P05's, Ch. 5.)
- After start and stabilization at idle, compare oil pressure, tachometer and EGT readings with their allowable ranges.
- **Shutdown:** after extended operation at high power, allow a **cool-down — preferably 5 minutes at idle** (or below a low power setting) — before shutting down, to prevent possible **seizure of the rotors**; this matters especially after prolonged high-rpm ground running such as trimming.

</details>

<details>
<summary><strong>2.68 — Troubleshooting turbine engines</strong> (Ch. 10, "Troubleshooting Turbine Engines")</summary>

- The chapter closes its operation portion with systematic **troubleshooting tables** for turbine engines (Figures 10-75/10-76): symptom → probable cause → remedy, worked from the engine's indications.
- The method matches the rest of the sheet: read the indication against the standard, isolate by system, and let the manufacturer's table — not guesswork — name the cause. (The indication instruments behind the symptoms are P07's ground.)

</details>

---

## 3. Formulas & worked numbers — every value from Chapters 8 and 10

| Quantity / rule | Value | Conditions / source |
|---|---|---|
| Sudden stoppage definition | rpm to zero in **< 1 revolution** | Ch. 8, "Engine Sudden Stoppage" |
| Runout check instrument | Dial indicator, **1/1,000 in** graduations | Ch. 8, "Sudden Reduction in Speed"; Ch. 10 runout = first overhaul step |
| Active storage | **1 continuous hour** at oil temp **165–200 °F**; ≤ **30 days** | Ch. 8, "Preservation & Storage" |
| Temporary / indefinite storage | **30–90 days** / **> 90 days** (or removed) | Ch. 8, idem |
| Light corrosion-preventive mixture | Type I concentrate **3 parts oil : 1 part concentrate**; Types II ready-mixed; III ready-mixed, **turbines only**; for inactivity **< 30 days** | Ch. 8, "Corrosion-Preventive Compounds" |
| Dehydrator colour scale | **Blue** = low RH · **lavender at 30%** RH · **white at 60%** RH; corrosion normally absent **< 30%** RH | Ch. 8, "Dehydrating Agents" |
| Preservation run | Preventive mixture at normal operating temperature for **≥ 1 hour** | Ch. 8, "Engine Preservation" |
| Metal container charge | Dehydrated air at **≈ 5 psi** | Ch. 8, "Engine Shipping Containers" |
| Storage inspection cycles | Wooden case **30 days** (→ **90** if envelope opened to read) · metal container **180 days** | Ch. 8, "Inspection of Stored Engines" |
| Stored-engine action thresholds | Wooden case: RH **> 30%** → replace desiccants; **> half** the plugs wet → respray cylinders. Metal: blue but **< 1 psi** → repressurize only; pink → represerve | Ch. 8, idem |
| Pre-oiling window | Operate the engine **within 4 hours** of pre-oiling, or repeat | Ch. 8, "Pre-Oiling" |
| Fuel bleeding quantity | **≈ 1 gallon** bled = system safe | Ch. 8, "Fuel System Bleeding" |
| Battery removal threshold | Aircraft out of service **> 6 days** → battery to the shop | Ch. 8, "Preparing the Engine for Removal" |
| Trim adjustments | INC. IDLE / INC. MAX screws: **⅛ turn** at a time; stabilize **5 minutes** before trimming | Ch. 8, "Adjusting the Fuel Control" |
| Helicopter QECA hoist | **≥ 2-ton** capacity; shaft **≈ 39°** above horizontal | Ch. 8, "Reciprocating Helicopter Engine & QECA" |
| Return-to-service oil change | Change oil and filter after **25 hours** | Ch. 8, "Engine Preservation & Return to Service" |
| Warm-up speed | **1,000–1,600 rpm** (smoothest speed); oil pressure indicated **≤ 30 s**, normal **≤ 1 min** or shut down | Ch. 10, "Engine Warm-Up" |
| Magneto safety check | At **≈ 1,000 rpm**, prop in low pitch; torquemeter drop **≤ 10%** on one magneto; up to **1 min** per position | Ch. 10, idem |
| Hydraulic lock clearing | Remove **one** plug of the lower cylinders; pull through **in direction of rotation**; overpriming lock: **two turns** | Ch. 10, "Hydraulic Lock" |
| Differential compression test | Regulated **80 psi**; supply **100–150 psi**; cylinder holds **15–20 psi** with valves closed | Ch. 10, "Cylinder Compression Tests" |
| Valve staking | Fiber drift + **1–2 lb** hammer (manufacturer approval required) | Ch. 10, idem |
| Magnesium dichromate treatment | **¾ lb** sodium dichromate per gallon of water at **180 °F**, **≥ 45 minutes** | Ch. 10, "Cleaning" |
| Compressor blending band | Critical band **1½–2½ in** from the outside edge | Ch. 10, "Compressor Section" |
| Turbine blade stress rupture cracks | From **1/16 in** upward, at right angles to the edge | Ch. 10, "Turbine Blade Inspection" |
| Turbine cool-down | **5 minutes** at idle (or below low power) after high-power operation | Ch. 10, "Engine Shutdown" |

---

## 4. One-screen summary

- **Removal is a diagnosis before it is a job:** engines come off for lifespan/TBO and life-limited parts, sudden stoppage or speed reduction, metal in the oil, SOAP or trend warnings, and consistent operational problems — the manufacturer's instructions are the final authority (Ch. 8).
- **Metal tells the truth early:** screens, sump plugs and chip detectors, read with a magnet (ferrous = concern; carbon imitates metal), plus SOAP in PPM and daily trend monitoring, catch failure while it is still small (Ch. 8).
- **Removal/installation is a safety ritual:** magneto switch off and magnetos grounded first, fuel shut off, battery disconnected, tail supported, lines plugged the moment they open, sling and hoist checked against weight and CG, mount nuts torqued in sequence with the hoist still carrying the engine (Ch. 8).
- **Rigging has one pattern:** predetermined length → cable tension by tensiometer → cushion at both stops; rigging pins that will not come out freely mean it is not rigged (Ch. 8).
- **First runs are prepared, not improvised:** pre-oil (operate within 4 hours), bleed about a gallon of fuel, check the propeller before/during/after, and re-inspect the screens after the run and after the test flight (Ch. 8).
- **Preservation is a system:** storage class (active ≤30 d · temporary 30–90 d · indefinite >90 d) → preventive mixture run ≥1 hour → cylinders sprayed at BDC → crankshaft never turned again → dehydrator plugs read by colour (blue <30% RH) → containers at ≈5 psi, inspected on the 30/90/180-day cycles (Ch. 8).
- **Overhaul is a judgement process:** receiving inspection → runout check first → disassembly (strained oil tells its story; safety devices are never reused) → visual inspection *before* cleaning → structural (NDT) and dimensional inspection → every part serviceable, repairable or rejected against the manual's dimensions (Ch. 10).
- **Cleaning can plant the next failure:** soap and caustics impregnate aluminum and magnesium and foam the oil in service — rinse in clear boiling water, and oil everything immediately (Ch. 10).
- **Operation checks are comparisons:** warm-up at the smoothest 1,000–1,600 rpm; magneto check (slight drop = healthy, no drop = grounding fault, fast drop = plugs/leads, slow drop = timing/valves); power check = manifold pressure in vs rpm/torque out against the standard (Ch. 10).
- **The differential test locates by listening:** 80 psi regulated, piston at TDC — exhaust leak at the exhaust outlet, intake leak at the intake, ring leak at the breather; aligned ring gaps fake a worn ring, which is why installation staggers them (Ch. 10).
- **The cold cylinder check sees what the mag check cannot:** a cylinder dead on both magnetos is invisible to the ignition check; relative head temperatures expose it (Ch. 10).

---

## 5. Application & exam traps

*Built from the confronted bank's distractor patterns (the PP-310 routed set, PP-340-009, PP-360-018, PP-400-014/016, PP-420-036) — every trap below is a wrong option the bank actually offers, answered from Chapters 8 and 10.*

1. **"No rpm drop on one magneto is the healthy sign."** — Inverted: a **slight but noticeable drop** is healthy; **no drop** means faulty grounding (the magneto was never cut out) — and an engine that does not cut out at OFF is a safety hazard (PP-310-018; Ch. 10).
2. **"Air at the intake during a differential test = exhaust valve."** — Leak location is by ear: **intake valve → air intake; exhaust valve → exhaust outlet; rings → breather outlets** (PP-310-030; Ch. 10).
3. **"The propeller moving forward under test pressure means worn rings."** — It means the piston was **past TDC**: the 15–20 psi pushes it down the bore. Back up a blade and come up again (PP-310-039; Ch. 10).
4. **"Aligned ring gaps would raise the compression reading / do nothing."** — Aligned gaps are a straight leakage path: the reading drops and **mimics a worn or defective ring** — the reason installation staggers the gaps (PP-310-038, PP-310-029; Ch. 10).
5. **"Clear a hydraulic lock by pulling the propeller backwards, or crank it with the starter."** — Never reverse (it injects liquid into the intake pipe) and never force it with the starter (bent connecting rod). Remove a lower plug and pull through **in the direction of rotation** (PP-310-034; Ch. 10).
6. **"A radial parked for half an hour is safe to start directly."** — Beyond a few minutes shut down, oil or fuel may already sit in the lower cylinders: **pull the propeller through by hand first** to feel for a lock (PP-310-033; Ch. 10).
7. **"A miss on both magnetos is an ignition problem — retime both."** — A fault common to both magnetos points at a **cylinder**, and the **cold cylinder check** finds it; a cylinder dead on both magnetos is exactly what the ignition check cannot see (PP-310-032; Ch. 10).
8. **"Pre-oiling is an oil-change ritual."** — Pre-oiling belongs to **installation and overhaul first starts**, when passages are dry or air-filled; the engine must run **within 4 hours** of it (PP-340-009; Ch. 8 + Ch. 10).
9. **"Spray preservative with the piston at TDC to protect the top of the barrel."** — At **bottom dead centre** the maximum wall is exposed; respray with no piston at TDC, and afterwards **never turn the crankshaft** (PP-310-047; Ch. 8).
10. **"Soap is a gentle, safe cleaner for aluminum and magnesium."** — Soap and caustics **impregnate the pores** of those metals and **foam the oil** in service; degrease in solvent, and rinse water-mixed solutions in clear boiling water (PP-310-048, PP-310-063; Ch. 10).
11. **"Dynafocal mounts are rigid blocks that isolate by mass."** — Dynafocal pads are **angled to point at the engine's CG**, giving directional vibration isolation (PP-310-059; Ch. 8).
12. **"5 psi is the minimum container pressure / 1 psi is the maximum."** — Swapped: containers are **charged to ≈5 psi**, and the action threshold is **below 1 psi** (repressurize if the indicator is still blue) (PP-310-067, PP-310-068; Ch. 8).
13. **"Desiccant is fit-and-forget."** — It is **inspected on schedule** (30-day wooden-case cycle) and its **colour** is the humidity report: blue is dry, pink is unsafe (PP-310-070, PP-310-071; Ch. 8).
14. **"Trend recording replaces borescope inspections / authorizes higher power."** — Trending **complements** inspection and never authorizes exceeding limits: a falling EGT margin schedules the wash, the borescope and closer trending **before** a limit is reached (PP-400-014, PP-400-016; Ch. 8).
15. **"A hiss at the exhaust stacks on pull-through is ring blow-by."** — Rings leak to the **crankcase** (heard at the breather); a hiss at the stacks is an **exhaust valve** leaking (PP-420-036; Ch. 10).

---

## 6. Agency complements

- **TC (PP 31.0/36.0):** the TC anchors are the owner's study-deck sets behind the PP-310 routed items and the PP-400 trend items — all draft (flag F-1). The 100-hour inspection *requirement* behind PP-310-064 is regulation, not workbook doctrine: it will be carried by the Layer-4 regulation sheets (R-FAA02's FAR Part 43 frame), not by this sheet.
- **FAA (AMP):** the FAA Powerplant bank's removal/installation/operation items are confronted in the §9 FAA phase; this sheet's Chapters 8/10 ground is the same handbook the FAA bank is built from.
- **ANAC (GMP.09/10):** the ANAC GMP inspection/operation items are confronted in the §9 ANAC phase; terminology twins belong to D-ANAC02 (Layer 2).
- **EASA:** no badge — Part-66 Appendix I not yet imported (listing §2.3/§10.1).
- **Sibling sheets:** P07 takes Chapter 10's indication slice (instruments, ratings, calibration, takeoff thrust) and Chapter 8's trend *recording* leg is recorded there; P06 keeps lubrication-system depth (SOAP's oil side, pre-oiling's oil side is shared — units 2.22/2.53); P05 owns starting-system hardware and Chapter 4's ignition checks (the magneto check is dual-ground, Ch. 4 + Ch. 10 — OBS-5 in the confrontation report); P10 owns Chapter 9 (fire protection), including the thermocouple-lead doctrine behind PP-350-007; C07 owns NDT method depth.

---

## 7. References & traceability

- **Primary sources:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant* (2023), **Chapter 8, "Engine Removal & Replacement"** and **Chapter 10, "Engine Maintenance & Operation"** (overhaul/inspection/operation portion) — the project's official full PDF (`editorial-content/references/FAA-H-8083-32B_AMT-Powerplant_2023.pdf`), both chapters read in full for this sheet (extractions `~/workspace/.scratch/p09/ch08.txt` and `~/workspace/.scratch/p07/ch10.txt`). All citations are by document + chapter + section + paragraph (owner's citation standard, Dec 1, 2026) — never page numbers.
- **Bank confrontation:** `confronto-engine-inspection-removal-installation-operation.md` (this wave) — 25 items in perimeter: **22 with verdict — CONFERE 18 · DIVERGE 0 · SEM LASTRO 4** — plus 3 assessed without a new verdict (PP-340-029 dual-ground Ch. 6 + Ch. 8; PP-400-014/016 already carrying [P09] from wave 31). Dossiers: **D-P09-01 (routine — SEM LASTRO pattern ×4: PP-310-026, PP-310-064, PP-310-069, PP-360-018)** and **D-P09-02 (routine — reference reattribution ×2: PP-340-009 → Ch. 8 "Pre-Oiling"; PP-420-036 → Ch. 10 "Cylinder Compression Tests")**. **Zero CONTENT dossiers.** sheetIds **[P09]** proposed: new ×20 + append legs ×3 (PP-340-009 [P06→+P09], PP-360-018 [P02→+P09], PP-340-029 [P06→+P09]).
- **Routed in from earlier waves:** wave 25 (P01) sent 19 PP-310 items here (differential test, hydraulic lock ×2, cold cylinder, preservation, cleaning, mounts, storage containers ×5, the 100-hour item with its false-reference note) · wave 26 (P02) sent PP-360-018 (dye/chalk) · wave 30 (P06) sent PP-340-009 (pre-oiling — SEM LASTRO in Ch. 6, **grounded here in Ch. 8**) and PP-310-047/048 · wave 31 (P07) grounded PP-400-014/016 verbatim in Ch. 8 and applied their [P09] legs, and registered the trend-monitoring doctrine's home as Ch. 8 → P09 · wave 32 (P08) sent PP-420-036 (cylinder-leak diagnosis) and named cylinder-leak diagnosis as P09 doctrine.
- **Reverse coverage:** chapter blocks with **no AME-bank items** — QECA buildup detail, nacelle/external-unit inspection in depth, the disconnection and hoisting procedures, control rigging and fuel-control trimming, turboprop and helicopter QECA procedures, engine-mount construction, overhaul receiving/disassembly/dimensional detail, valve reconditioning, turbine hot-section inspection limits, turbine troubleshooting tables. The sheet teaches them anyway (completeness law); the bank simply does not test them yet.
- **Three-review gate:**
  - *Technical fidelity* — every statement above traces to Chapter 8 or Chapter 10 as read from the project's official PDF; the four topics the bank tests but the chapters do not carry are flagged (N-1), not taught; no key is contradicted by either chapter (zero CONTENT dossiers).
  - *Curricular* — scope, depth A/A/A · L2–3 and anchors match listing §4.1 exactly (TC PP 31.0/36.0 · FAA AMP · ANAC GMP.09/10; workbooks FAA-H-8083-32B Ch. 8 + Ch. 10 per §4.1/§6.3); EASA withheld per §2.3.
  - *Examiner* — §5's traps are the bank's real distractor patterns (mag-check drop direction, leak-location by ear, past-TDC propeller movement, ring-gap alignment, hydraulic-lock clearing direction, both-magneto miss diagnosis, container pressure min/max swap, trend-recording overclaims), each answered from the chapters.
  - **Gate verdict: PASS with flags F-1, N-1, N-2, N-3 carried.**
