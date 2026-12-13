# FAM One · ATR 72 — Module 9: Fire Protection & Safety (ATA 26)

*Familiarization level. This module teaches the ATR 72-202 the way a ramp and transit mechanic meets it: what it is, where things are, what you check, what you service, and what you never touch without the current data. It is NOT a type course and it does NOT certify you on the type. The anchor variant is the ATR 72-202.*

*Start-from-zero brief: fire protection is three layers that must agree — detection that cannot be fooled, extinguishing that is already plumbed to the fire zone, and people who know what the handles do. On the ATR the pattern repeats by zone: continuous loops watch the engines, smoke detectors watch the enclosed spaces, fixed bottles serve the engines, an automatic bottle guards the lavatory bin, and portable extinguishers cover everything else.*

---

## Lesson 9.1 — Engine Fire Detection

Each engine is protected by a **continuous-loop detection system: two sensing loops, A and B, installed in parallel** around the fire zone and connected to a **fire detection control unit (FDCU)** — one unit per engine, installed in the electronics rack (90VU; ENG 1 on shelf 93VU, ENG 2 on shelf 94VU). Each detection circuit is powered from the **28 VDC emergency bus**.

The sensing principle is electrical, not mechanical: the loop is a coaxial element whose **resistance falls and capacitance rises as it heats**. The FDCU recognises a **fire** by that combined signature — **resistance down with capacitance up** — and recognises a **fault** when the signature is wrong, for example a **short circuit, or a rapid fall in resistance without the matching rise in capacitance** (contamination at a connector can do this). A single break in a loop does not kill it; the loop still detects from the unbroken path.

Normally **both loops must sense the fire** to raise the warning. One special case matters for Lesson 9.4: if one loop is in **FAULT**, the FDCU **inhibits the fire signal until the faulty loop's pushbutton is selected OFF** — only then can the healthy loop warn on its own.

Separately from the fire loops, the **right-hand nacelle has overheat detection** (a thermal switch) giving a **NAC OVHT alert on the CAP** — protection that matters most for the **hotel-mode engine**, which can heat-soak on the ground with its propeller braked (the powerplant module covers hotel mode itself).

**On the ramp:** a loop FAULT is not "the fire system crying wolf" — it is the system telling you its own sensing is degraded, and until it is dealt with, fire detection on that engine is not what it should be. Report it as a protection defect, not a nuisance light.

**Key terms:** *Loop A / B* — the two parallel continuous sensing elements per engine. *FDCU* — Fire Detection Control Unit. *NAC OVHT* — right nacelle overheat alert. *Fire zone* — the sensed volume around an engine.

---

## Lesson 9.2 — Extinguishing: Bottles and Logic

The fixed engine extinguishing system is deliberately simple and shared: **two extinguisher bottles, one on each side of the fuselage at the wing/fuselage junction, and either bottle can be discharged into either engine**. Both shots can therefore be spent on one engine if a fire persists. The agent (**halon class**) is stored in the bottle **pressurised with nitrogen**.

Each bottle's discharge head carries **dual squibs** — small electrically detonated charges. The discharge sequence is a crew sequence: pulling the fire handle **arms** the squibs (Lesson 9.4), and pressing the **AGENT 1 or AGENT 2 pushbutton** on that engine's fire panel **fires the squib and discharges the bottle**. Indication closes the loop: the **amber DISCH light comes on when the bottle has discharged** — and the corresponding DISCH light on the **opposite engine's fire panel lights as well**, so the bottle state is visible to both pilots. A **white SQUIB light** shows the bottle is armed (handle pulled) but not yet fired. The discharge circuits are fed from the **DC emergency / hot battery** supply, so the system works with the aircraft otherwise unpowered.

**On the ramp:** a DISCH light found lit on a transit is never "just a light": it means a bottle is empty or has been fired, the aircraft's engine fire protection is halved or gone, and the event that discharged it needs finding before anything is reset or replaced.

**Key terms:** *Squib* — electrically detonated charge that opens a bottle. *AGENT 1 / 2* — the discharge pushbuttons. *DISCH* — amber indication that a bottle has discharged. *Cross-connected bottles* — either bottle usable for either engine.

---

## Lesson 9.3 — Cargo and Lavatory Smoke

Enclosed spaces are protected by **smoke detectors**, matched by type to the space. The course source maps the -202 fit: **photoelectric detectors in the forward and aft cargo compartments**, and **ionisation detectors in the lavatory and the electronics racks**; the cockpit electrical panels are also smoke-protected. A smoke warning presents as a **red SMOKE light on the CAP** with its aural alert — and, as Lesson 7.2 noted, **SMOKE is one of the alerts driven directly by its system, not processed through the MFCs**.

The **lavatory waste bin** has the one automatic extinguisher outside the engines: a **fixed extinguisher that discharges by itself when the bin temperature reaches its trigger point — about 77 °C (170 °F)**. (The course source prints "170°" without a unit; read as Fahrenheit it matches the standard waste-bin trigger, and this course teaches it that way — see the confrontation workpaper.) **All other areas** — cabin, cargo compartments — are fought **by a crew member with the portable extinguishers**: the aircraft carries **portable extinguishers in the cockpit and cabin, plus a portable water extinguisher in the cabin** (the source inventory is two fixed engine bottles, one fixed lavatory bottle, three portables and one portable water extinguisher). The fire panel also carries the smoke-system test and ventilation controls: **SMK TEST tests all four smoke detectors** (and stops the extract fan until its pushbutton is reset), and the **AFT COMP/LAV DET FANS** indication watches the detector ventilation fans, with an alternate fan available.

**On the ramp:** smoke in a cargo compartment on the ground is a closed-door problem: the compartment's protection assumes it stays shut and starved of air. Your job is alarm, people clear, extinguishers ready — opening is a directed decision, never a reflex (Lesson 9.5).

**Key terms:** *Photoelectric detector* — smoke sensing by light scatter (cargo compartments). *Ionisation detector* — smoke sensing by ionised air conductivity (lavatory, racks). *Waste-bin extinguisher* — automatic lavatory bottle, ≈77 °C trigger. *SMK TEST* — test of all four smoke detectors from the fire panel.

---

## Lesson 9.4 — Fire Handles, Tests and Indications

Each engine has a **fire handle** on its fire panel, lit red by its own detection system when a fire is warned. **Pulling the handle isolates the engine completely.** With the engine running, pulling it: **feathers the propeller, closes the fuel LP (shut-off) valve, closes the bleed valves, closes the de-icing shut-off valve, and disconnects the engine's DC and ACW generators** — and lights the **white SQUIB light**, showing the bottles are armed and waiting for an AGENT pushbutton (Lesson 9.2). Nothing about the handle discharges a bottle by itself: isolation first, then the crew's deliberate AGENT press.

The panel's other controls complete the picture. The **LOOP A / B pushbuttons** show **amber FAULT** when the FDCU has found that loop faulty, and **white OFF** when the loop has been selected out of the parallel circuit — the action Lesson 9.1 described: **select a faulty loop OFF, or the healthy loop cannot raise a fire warning through the inhibited circuit**. The **three-position test selector** (spring-loaded back to neutral) runs the system's own tests: in the **FIRE position** a correct test produces the **continuous repetitive chime, Master Warning, the CAP fire light, and the red fuel shut-off light on the condition lever** (if the lever is not already at fuel shut-off); the **FAULT position** simulates loop faults, producing a **single chime, Master Caution, the amber LOOP light on the CAP and the FAULT legends**. Each loop can also be tested individually at the FDCU itself, whose front face carries push-to-test lamps for loops A and B and its BITE instructions.

**On the ramp:** the fire test is one of the few transit tests that exercises a whole warning chain end to end — chime, master light, CAP, condition lever. If any link is missing during a test, the chain, not the test, is what gets reported.

**Key terms:** *Fire handle* — pull to isolate the engine and arm the bottles. *SQUIB light* — white indication that the bottles are armed. *LP valve* — low-pressure fuel shut-off valve closed by the handle. *Test selector* — FIRE / FAULT test positions, spring-returning to neutral.

---

## Lesson 9.5 — Fire Safety on the Ramp

The fixed systems of Lessons 9.1–9.4 only work if the ramp around the aircraft does not create the fire first. The turnaround discipline is unglamorous and absolute: **bond the aircraft before refuelling; no smoking and no naked flames anywhere near the aircraft; portable extinguishers in their places and accessible; engines and propellers treated as live — arc, intake, exhaust and hot nacelle — until the aircraft is shut down and secured.** Fire handles are flight-crew controls for an emergency or a scheduled test; ground staff never pull one as a "check".

Two scenarios deserve rehearsed answers. **Hot brakes or a wheel fire after parking:** the danger is a tyre bursting sideways along the axle line — **keep clear, approach only from fore or aft if approach is essential, warn the crew and call the fire service**, and let the fusible plugs of Lesson 8.6 do their designed job. **Smoke from a cargo compartment on the ground:** **raise the alarm, keep people clear, and do not open the compartment into fresh air until the crew or fire service direct it**, with extinguishers ready — a closed compartment starves a fire; an opened one feeds it, and nobody enters a smoke-filled hold alone.

Finally, remember the architectural point from Lesson 7.2: **ENG FIRE and SMOKE alerts are not processed by the MFCs — their CAP lights are driven directly by the detecting systems**. Fire warning on this aircraft does not wait for, or depend on, the alerting computers: it is the most independent warning the aircraft has, which is exactly right for the hazard it covers.

**On the ramp:** fire safety is mostly decided before anything burns — bonding done, ignition sources absent, extinguishers present, arcs respected. The emergency actions above are short because the preparation was long.

**Key terms:** *Bonding* — electrical connection of aircraft and fuelling equipment before refuelling. *Propeller arc* — the danger disc of a turning or windmilling propeller. *Fore-or-aft approach* — the only safe approach line to a hot wheel.

---

## Licence bridge — Module 9

ATA 26 in the licence syllabus turns on exactly the distinctions drilled here: continuous-loop versus spot detection, AND-logic dual loops and their fault behaviour, fixed versus portable extinguishing, and the fire handle as an isolation control that also arms the bottles. The ATR's shared two-bottle logic and its direct-to-CAP fire warnings are type colour on top of that universal skeleton — learn the skeleton here and the examination theory has somewhere to live.

## Module 9 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AGENT 1 / 2 | Pushbuttons that fire a bottle's squib and discharge it |
| Continuous loop | Sensing element detecting heat along its whole length |
| DISCH | Amber light: the bottle has discharged |
| FDCU | Fire Detection Control Unit — one per engine |
| Fire handle | Pull: isolate the engine (fuel, bleed, de-ice, generators, feather) and arm the bottles |
| Halon-class agent | Gaseous extinguishing agent stored pressurised with nitrogen |
| NAC OVHT | Right nacelle overheat alert on the CAP |
| Photoelectric / ionisation | The two smoke detector types fitted (cargo / lavatory & racks) |
| Squib | Electrically detonated charge opening a fire bottle |
| Waste-bin extinguisher | Automatic lavatory bottle, trigger ≈77 °C (170 °F) |
