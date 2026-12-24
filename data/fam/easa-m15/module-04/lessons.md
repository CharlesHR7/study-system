# EASA One · Module 15 — Module 4: 15.4 Compressors

*This module teaches 15.4 Compressors of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 4.1 — Axial and Centrifugal Compressors: Two Ways to Squeeze Air

The **axial compressor** squeezes air through many successive stages — each a row of rotating blades followed by a row of stationary stator vanes — every stage adding a modest pressure rise (typically 1.1 to 1.3:1) while the flow stays essentially parallel to the shaft. Stages add up: ten or more stages reach overall ratios beyond 30:1 in a frontal area small enough for a flight engine. Its blades grow shorter towards the rear as the air, now denser, needs less annulus area. The **centrifugal compressor** does the work in essentially one component: an **impeller** that slings the air outward at high velocity, and a **diffuser** that slows it and converts velocity into pressure — a large ratio per stage (4:1 or more) at the price of a large diameter.

Applications follow the physics. Axial machines dominate wherever frontal area and high ratio matter — every large turbofan core. Centrifugal stages survive where robustness, simplicity and compact length matter more: small turboprops and turboshafts, APUs, and as the final stage behind axial front stages in some small engines. Construction features the examiner names: rotor drums or discs, blades fixed by dovetail or fir-tree roots, stator vanes fixed to the case, and the seals that stop each stage leaking back. **Fan balancing** belongs to this sub-module too: the fan and compressor rotors are balanced as assemblies, and a blade replacement follows the manufacturer's moment-weight and distribution rules so the balance is preserved.

**On the ramp:** a compressor is a precision air pump spinning at five-figure rpm with clearances measured in tenths of millimetres. Treat blade nicks, tip rubs and case damage as the aerodynamic events they are, not as cosmetics.

**Key terms:** *Axial compressor* — A compressor of successive rows of rotating and stationary blades, each stage adding a modest pressure rise along the axis. *Centrifugal compressor* — A compressor in which an impeller accelerates air outward and a diffuser converts velocity into pressure. *Impeller* — The rotating component of a centrifugal compressor that accelerates the air outward. *Diffuser* — The passage that slows the air leaving an impeller or stage, converting velocity into pressure. *Fan balancing* — The matching of fan blade weights and positions so the rotating assembly runs without unacceptable vibration.

<img 

<img src="/figures/originals/centrifugal-compressor-fig1-46-easa-m15-4-1.jpg" alt="(A) Components of a centrifugal-flow compressor. (B) Air outlet elbow with turning vanes for reducing air pressure losses. (C) Components of a double-entry centrifugal-flow compressor" width="720" loading="lazy" decoding="async">

*Figure — (A) Components of a centrifugal-flow compressor. (B) Air outlet elbow with turning vanes for reducing air pressure losses. (C) Components of a double-entry centrifugal-flow compressor — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-46 (U.S. Government work, public domain).*
src="/figures/originals/axial-compressor-fig1-48-easa-m15-4-1.jpg" alt="Rotor and stator elements of a typical axial-flow compressor" width="720" loading="lazy" decoding="async">

*Figure — Rotor and stator elements of a typical axial-flow compressor — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-48 (U.S. Government work, public domain).*


---

## Lesson 4.2 — Compressor Ratio and the Stage Picture

**Compressor ratio** — delivery pressure divided by inlet pressure — is the compressor's headline number, quoted for the whole machine and per stage. Behind it sits the stage picture: in each stage the rotor adds energy, raising both pressure and velocity, and the stator removes the swirl and diffuses the flow further, preparing it for the next stage at the right angle. The annulus narrows stage by stage because the air is being squeezed into a smaller volume; blade heights shrink accordingly, which is why the rear stages of a high-ratio compressor have tiny blades whose tip clearances are proportionally far more critical.

The compressor does not work alone on its shaft: it absorbs exactly the power its turbine delivers, and its operating point is set by the match between the two and by the demands of the combustor and nozzle behind it. Plotted on the compressor map — pressure ratio against mass flow for lines of constant speed — the engine's running line must thread between the limits the next lesson studies: choke at high flow and the surge line at high ratio. Every control device in the next lesson exists to keep that thread on the line.

**On the ramp:** when you read 'compressor ratio' in a manual or a test schedule, read it as the health summary of the whole machine: a compressor that can no longer make its ratio — through fouling, damage or worn clearances — shows it in EGT and fuel flow long before it fails.

**Key terms:** *Compressor ratio* — The ratio of compressor delivery pressure to inlet pressure, for the whole compressor or for one stage. *Stage* — One rotor row and its following stator row in an axial compressor, producing one step of pressure rise. *Stator vanes* — The stationary blade rows that remove swirl and diffuse the flow between rotor stages. *Running line* — The line of operating points an engine's compressor actually follows on its map as power varies. *Tip clearance* — The small gap between rotating blade tips and the casing, critical to compressor efficiency and surge margin.

---

## Lesson 4.3 — Stall and Surge: Causes and Effects

A compressor **stall** is an aerodynamic breakdown at blade level: when a stage is asked for too much pressure rise at too little flow, the angle of attack of its blades exceeds the stalling angle, the flow separates, and the stage stops compressing cleanly. A rotating stall can live in a few blade passages and travel around the annulus, costing pressure rise and shaking the machine. A full **surge** is the violent whole-compressor event: the flow through the whole machine breaks down and momentarily reverses, with a bang, a flame from the inlet in the worst cases, a collapse of delivery pressure and a sharp rise in turbine temperature as fuel continues to burn in air that has stopped moving forward.

Causes cluster into families: **disturbed inlet flow** (distortion, ice, damage), **asking too much** (rapid acceleration schedules, excessive back pressure), **a sick compressor** (fouling, worn or damaged blades, wrong variable-geometry position) and **bleed problems** (a valve shut that should be open). Effects range from a recoverable rumble and vibration to blade failure and engine shutdown. The pilot's and the ground crew's response is the same first move: reduce the demand — close the throttle — let the flow reattach, then investigate. Prevention is designed in, and it is the next lesson.

**On the ramp:** never keep an engine at a power where it is surging 'to see if it clears'. Throttle back first, shut down as the manual directs, and treat every surge as an inspection event — blades have been stressed even when nothing is visible.

**Key terms:** *Compressor stall* — The aerodynamic breakdown of flow over compressor blades when their angle of attack becomes excessive, with loss of pressure rise. *Surge* — The violent, whole-compressor flow breakdown in which delivery collapses and flow momentarily reverses. *Rotating stall* — A stall cell occupying part of the annulus and travelling around the compressor, causing vibration and loss of performance. *Surge margin* — The distance between the compressor's running line and its surge line — the safety reserve against surge. *Fouling* — The build-up of dirt and deposits on compressor blades, degrading efficiency and surge margin until washed off.

---

## Lesson 4.4 — Air-Flow Control: Bleed Valves and Variable Geometry

The compressor's problem is that its stages are matched at the design point and mismatched away from it: at low rotational speeds the front stages want to deliver more air than the rear stages can swallow, and the front stages stall. Four families of devices keep the machine honest across its range, and the syllabus names them all. **Bleed valves** open at low speed and dump interstage air overboard or into the exhaust, unloading the front stages until the engine is fast enough to swallow everything. **Variable inlet guide vanes** adjust the angle at which air meets the first rotor, and **variable stator vanes** re-match the early stages as speed changes, both scheduled by the control against speed and temperature.

**Rotating stator blades** — stators turned by an external actuation ring driven through the case — are the mechanism by which the variable geometry actually moves on many engines; on others, individual vane levers on a unison ring do the same job. The maintenance meaning is direct: a bleed valve stuck shut invites a low-speed surge; a variable stator system out of rigging re-matches the compressor wrongly at every speed; both announce themselves in hung accelerations, stalls and EGT excursions. Rigging and functional checks of these systems are scheduled maintenance, not optional refinements.

**On the ramp:** after any work on bleed or variable-geometry systems, the functional test is the proof. An engine that accelerates cleanly through the bleed-valve closing range has told you more than any static check can.

**Key terms:** *Bleed valve* — A valve that dumps interstage compressor air at low speeds to prevent front-stage stall. *Variable inlet guide vanes* — Adjustable vanes ahead of the first rotor that set the airflow angle to match operating conditions. *Variable stator vanes* — Stator vanes whose angle is varied in service to keep compressor stages matched across the speed range. *Unison ring* — The ring around the compressor case that moves all variable stator vanes of a stage together. *Rigging* — The adjustment of a control or actuation system so its movement matches the schedule specified in the manual.

**Licence bridge:** sub-module **15.4 Compressors** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

<img src="/figures/originals/turbine-inlet-fig1-60-easa-m15-4-4.jpg" alt="Turbine inlet guide vanes" width="720" loading="lazy" decoding="async">

*Figure — Turbine inlet guide vanes — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-60 (U.S. Government work, public domain).*

<img src="/figures/originals/regulating-and-fig5-23-easa-m15-4-4.jpg" alt="Regulating and shutoff bleed valve" width="720" loading="lazy" decoding="async">

*Figure — Regulating and shutoff bleed valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-23 (U.S. Government work, public domain).*

<img src="/figures/originals/cable-rigging-fig2-89-easa-m15-4-4.jpg" alt="Typical cable rigging chart" width="720" loading="lazy" decoding="async">

*Figure — Typical cable rigging chart — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-89 (U.S. Government work, public domain).*

<img src="/figures/originals/starter-level-fig5-8-easa-m15-4-4.jpg" alt="Starter level controls and adjustment" width="720" loading="lazy" decoding="async">

*Figure — Starter level controls and adjustment — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-8 (U.S. Government work, public domain).*


---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Axial compressor | A compressor of successive rows of rotating and stationary blades, each stage adding a modest pressure rise along the axis. |
| Centrifugal compressor | A compressor in which an impeller accelerates air outward and a diffuser converts velocity into pressure. |
| Impeller | The rotating component of a centrifugal compressor that accelerates the air outward. |
| Diffuser | The passage that slows the air leaving an impeller or stage, converting velocity into pressure. |
| Fan balancing | The matching of fan blade weights and positions so the rotating assembly runs without unacceptable vibration. |
| Compressor ratio | The ratio of compressor delivery pressure to inlet pressure, for the whole compressor or for one stage. |
| Stage | One rotor row and its following stator row in an axial compressor, producing one step of pressure rise. |
| Stator vanes | The stationary blade rows that remove swirl and diffuse the flow between rotor stages. |
| Running line | The line of operating points an engine's compressor actually follows on its map as power varies. |
| Tip clearance | The small gap between rotating blade tips and the casing, critical to compressor efficiency and surge margin. |
| Compressor stall | The aerodynamic breakdown of flow over compressor blades when their angle of attack becomes excessive, with loss of pressure rise. |
| Surge | The violent, whole-compressor flow breakdown in which delivery collapses and flow momentarily reverses. |
| Rotating stall | A stall cell occupying part of the annulus and travelling around the compressor, causing vibration and loss of performance. |
| Surge margin | The distance between the compressor's running line and its surge line — the safety reserve against surge. |
| Fouling | The build-up of dirt and deposits on compressor blades, degrading efficiency and surge margin until washed off. |
| Bleed valve | A valve that dumps interstage compressor air at low speeds to prevent front-stage stall. |
| Variable inlet guide vanes | Adjustable vanes ahead of the first rotor that set the airflow angle to match operating conditions. |
| Variable stator vanes | Stator vanes whose angle is varied in service to keep compressor stages matched across the speed range. |
| Unison ring | The ring around the compressor case that moves all variable stator vanes of a stage together. |
| Rigging | The adjustment of a control or actuation system so its movement matches the schedule specified in the manual. |
