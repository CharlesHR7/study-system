# EASA One · Module 14 — Module 7: 14.3 Propeller Systems (Level 2)

*This module teaches 14.3 Propeller Systems (Level 2) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 7.1 — Propeller Fundamentals: Blade Elements, Angles and Forces

A propeller blade is a rotating wing, and **blade element theory** is the honest way to understand it: divide the blade into sections, and at each section combine the rotational speed and the aircraft's forward speed into the relative airflow that section actually meets. That vector sum defines the section's **angle of attack** — the angle between its chord line and the relative airflow — while the **blade angle** is the geometric angle the section is set to, measured at a reference station. The difference between the two angles is the whole story of propeller operation: change forward speed or rpm and the angle of attack changes even though the blade angle has not moved — which is why fixed-pitch propellers are efficient at only one combination of speed and rpm, and why variable pitch exists.

<img src="/figures/originals/blade-elements-fig7-6-easa-m14-7-1.jpg" alt="Typical propeller blade elements" width="720" loading="lazy" decoding="async">

*Figure — Typical propeller blade elements — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-6 (U.S. Government work, public domain).*


<img src="/figures/originals/blade-angle-fig7-35-easa-m14-7-1.jpg" alt="Blade angle measurement" width="720" loading="lazy" decoding="async">

*Figure — Blade angle measurement — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-35 (U.S. Government work, public domain).*


The **forces** on the blade complete the picture: the aerodynamic force whose forward component is thrust and whose backward component is torque load; **centrifugal force**, enormous and constant in character, trying to pull the blades from the hub; and **thrust bending force**, flexing the blades forward under load. Add centrifugal twisting moment, which tries to twist the blades toward fine pitch, and the design problem is clear — the hub, the pitch-change mechanism and the control system of the next lessons all exist to work against, or with, these named forces.

**On the ramp:** when a propeller behaves strangely, decompose it: is the complaint in blade angle, in rpm, or in forward speed? Blade element thinking separates the three before any unit is changed.

**Key terms:** *Blade element theory* — The analysis of a propeller blade as a series of aerofoil sections, each meeting a relative airflow from rotation and forward speed combined. *Blade angle* — The angle between a blade section's chord line and the plane of rotation, measured at a reference station. *Angle of attack (propeller)* — The angle between a blade section's chord line and its relative airflow. *Centrifugal twisting moment* — The tendency of centrifugal force to twist a propeller blade toward fine (low) pitch. *Thrust bending force* — The forward bending load on a propeller blade produced by the thrust it generates.


---

## Lesson 7.2 — Speed Control and Pitch Change: The Electrical/Electronic Heart

The syllabus's centre of gravity in 14.3 is explicit: **propeller speed control and pitch change methods — electrical/electronic**. The governing idea is the constant-speed unit: a governor senses rpm and changes blade angle to hold it — coarsening pitch when rpm rises, fining it when rpm falls — so the pilot selects rpm and the propeller absorbs whatever power the engine delivers at that speed. **Propeller speed indication**, from its own tachometer channel, is the governing system's sense organ and the crew's primary propeller instrument, and on turboprops the propeller control is integrated with the engine control: the power lever's range divides into flight (beta-plus) operation governed by the propeller control unit and ground (beta) operation in which the lever schedules blade angle directly.

<img src="/figures/originals/propeller-control-fig7-48-easa-m14-7-2.jpg" alt="Propeller control system schematic" width="720" loading="lazy" decoding="async">

*Figure — Propeller control system schematic — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-48 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-25-easa-m14-7-2.jpg" alt="Constant-speed feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-25 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-24-easa-m14-7-2.jpg" alt="Constant speed non-feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant speed non-feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-24 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig9-78-easa-m14-7-2.jpg" alt="Constant-speed drive (top) and integrated drive generator (bottom)" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed drive (top) and integrated drive generator (bottom) — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-78 (U.S. Government work, public domain).*


The **pitch change mechanisms** divide by their energy source: hydraulic mechanisms using engine oil pressure — single-acting against centrifugal force or feathering springs, double-acting with pressure both ways — and **electrical/electronic mechanisms**, in which an electric motor in or behind the hub drives the blades through gearing, commanded by an electronic propeller control unit. The electronic systems are this licence's territory entire: brush or contactless transfer of power and signals across the rotating interface, blade-angle feedback sensors, and control laws that schedule pitch for governing, feathering, reverse and synchronising alike.

<img src="/figures/originals/feathering-installation-fig7-57-easa-m14-7-2.jpg" alt="Typical feathering installation" width="720" loading="lazy" decoding="async">

*Figure — Typical feathering installation — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-57 (U.S. Government work, public domain).*


**On the ramp:** the rotating interface is where propeller electronics earn their keep: every signal and every watt for pitch change crosses from still airframe to spinning hub. Intermittent faults live exactly there.

**Key terms:** *Constant-speed unit* — A governor that holds selected rpm by varying blade angle as power and flight conditions change. *Propeller control unit* — The (electronic) unit that schedules blade angle for governing, feathering, reverse and protection on modern turboprops. *Beta range* — The ground operating range in which the power lever schedules blade angle directly, including reverse. *Feathering* — Rotating the blades to the angle of minimum drag and rotation, used after engine failure or shutdown. *Slip rings / rotating transfer* — The brush-and-ring or contactless means of passing electrical power and signals between airframe and rotating propeller hub.


---

## Lesson 7.3 — Feathering, Reverse Pitch and Overspeed Protection

Three functions protect the aircraft from its own propeller. **Feathering** turns the blades edge-on to the airflow after an engine failure, stopping the windmilling drag that would otherwise yaw the aircraft and exhaust the crew; on many turboprops an **autofeather** system does it without waiting to be asked, sensing the torque collapse of a failing engine and feathering its propeller within seconds — with the arming, sensing and indicating of that system squarely in the electrical domain. **Reverse pitch** turns the blades through fine pitch to a negative angle, so the propeller's thrust pushes backwards for landing roll and ground manoeuvre; its interlocks — weight-on-wheels, lever position, blade-angle feedback — are a small logic system of their own, because reverse in flight is catastrophic and must be made impossible by design.

<img src="/figures/originals/feathering-installation-fig7-57-easa-m14-7-3.jpg" alt="Typical feathering installation" width="720" loading="lazy" decoding="async">

*Figure — Typical feathering installation — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-57 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-25-easa-m14-7-3.jpg" alt="Constant-speed feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant-speed feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-25 (U.S. Government work, public domain).*


<img src="/figures/originals/constant-speed-fig7-24-easa-m14-7-3.jpg" alt="Constant speed non-feathering propeller" width="720" loading="lazy" decoding="async">

*Figure — Constant speed non-feathering propeller — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-24 (U.S. Government work, public domain).*


**Overspeed protection** guards the opposite failure: a governor or pitch mechanism failure that lets rpm run away. Independent overspeed governors, pitch locks that freeze blade angle if oil pressure is lost, and overspeed trips that drive the blades toward feather are layered so no single failure spins the propeller to destruction. The syllabus places all three functions at Level 2 for the B2 because their sensing, logic and actuation are electrical/electronic — and because their *indications* (feathering pump running, autofeather armed, reverse selected and achieved) are how the crew and the engineer know the protection is real.

**On the ramp:** test what protects you. Feathering, reverse interlocks and overspeed trips sit idle for years; their functional tests at maintenance are the only proof they would work on the one day they are needed.

**Key terms:** *Autofeather* — An automatic system that feathers the propeller of an engine sensed to have failed, without crew action. *Reverse pitch* — A negative blade angle producing rearward thrust for braking and ground manoeuvre. *Overspeed governor* — An independent governor that limits propeller rpm if the primary governing fails. *Pitch lock* — A mechanical lock that freezes blade angle on loss of pitch-change pressure, preventing a runaway to fine pitch. *Windmilling* — The rotation of a propeller (and engine) driven by the airflow alone, producing drag after engine failure.


---

## Lesson 7.4 — Synchronising, Synchrophasing and Propeller Ice Protection

On multi-engine aircraft, unsynchronised propellers beat against each other — a throbbing noise and vibration that fatigues passengers and airframe alike. **Propeller synchronising** makes one engine's propeller the master and trims the others to exactly its rpm; **synchrophasing** goes further, holding not just equal speed but a chosen *phase relationship* between the blades of different propellers, so their pressure pulses arrive at the fuselage in the least objectionable order — a measurable reduction in cabin noise bought purely with control precision. Both are electronic functions: speed and blade-position sensing, a control unit, and small, continuous authority over the governors.

<img src="/figures/originals/blade-airfoil-fig7-2-easa-m14-7-4.jpg" alt="Cross-sectional area of a propeller blade airfoil" width="720" loading="lazy" decoding="async">

*Figure — Cross-sectional area of a propeller blade airfoil — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-2 (U.S. Government work, public domain).*


<img src="/figures/originals/blade-elements-fig7-6-easa-m14-7-4.jpg" alt="Typical propeller blade elements" width="720" loading="lazy" decoding="async">

*Figure — Typical propeller blade elements — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-6 (U.S. Government work, public domain).*


<img src="/figures/originals/synchrophasing-system-fig7-31-easa-m14-7-4.jpg" alt="Synchrophasing system" width="720" loading="lazy" decoding="async">

*Figure — Synchrophasing system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-31 (U.S. Government work, public domain).*


**Propeller ice protection** closes the sub-module, in the syllabus's own words *electrical*: ice on a blade destroys its aerofoil and unbalances the propeller, so the blades are protected by **electrical anti-icing/de-icing equipment** — heater mats bonded to the blade leading edges, powered across the rotating interface and cycled in zones by a timer or control unit so the available current heats each blade section in turn — with fluid anti-icing, in which alcohol or glycol is slung from the hub over the blade roots, as the older alternative. The construction note completes the picture: blades of wood, metal or, now standard, **composite** construction, whose inspection and repair discipline differs from metal in kind, not just degree.

<img src="/figures/originals/blade-cross-fig7-7-easa-m14-7-4.jpg" alt="Cross-section of a propeller blade" width="720" loading="lazy" decoding="async">

*Figure — Cross-section of a propeller blade — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 7-7 (U.S. Government work, public domain).*


<img src="/figures/originals/starter-ring-fig5-10-easa-m14-7-4.jpg" alt="Starter ring gear mounted on the propeller hub" width="720" loading="lazy" decoding="async">

*Figure — Starter ring gear mounted on the propeller hub — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-10 (U.S. Government work, public domain).*


**On the ramp:** a cycling fault in the propeller de-icing timer shows up as vibration in icing conditions and nothing on the ground in July. Match the complaint to the weather before condemning parts.

**Key terms:** *Synchronising* — The automatic matching of all propellers' rpm to a master engine's propeller speed. *Synchrophasing* — The control of the relative angular phase between propellers, in addition to equal rpm, to minimise cabin noise and vibration. *Propeller de-icing (electrical)* — The shedding of accumulated ice from blades by cyclically heated mats on the blade leading edges. *Propeller anti-icing (fluid)* — The prevention of ice formation by a fluid film distributed over the blade from the hub. *Composite propeller blade* — A blade built of fibre-reinforced composite material, lighter and more damage-tolerant in service, with its own inspection and repair scheme.

**Licence bridge:** sub-module **14.3 Propeller systems** is examined at **Level 2** for **Category B2** (general knowledge, applicable — the level of this module of the course). The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Blade element theory | The analysis of a propeller blade as a series of aerofoil sections, each meeting a relative airflow from rotation and forward speed combined. |
| Blade angle | The angle between a blade section's chord line and the plane of rotation, measured at a reference station. |
| Angle of attack (propeller) | The angle between a blade section's chord line and its relative airflow. |
| Centrifugal twisting moment | The tendency of centrifugal force to twist a propeller blade toward fine (low) pitch. |
| Thrust bending force | The forward bending load on a propeller blade produced by the thrust it generates. |
| Constant-speed unit | A governor that holds selected rpm by varying blade angle as power and flight conditions change. |
| Propeller control unit | The (electronic) unit that schedules blade angle for governing, feathering, reverse and protection on modern turboprops. |
| Beta range | The ground operating range in which the power lever schedules blade angle directly, including reverse. |
| Feathering | Rotating the blades to the angle of minimum drag and rotation, used after engine failure or shutdown. |
| Slip rings / rotating transfer | The brush-and-ring or contactless means of passing electrical power and signals between airframe and rotating propeller hub. |
| Autofeather | An automatic system that feathers the propeller of an engine sensed to have failed, without crew action. |
| Reverse pitch | A negative blade angle producing rearward thrust for braking and ground manoeuvre. |
| Overspeed governor | An independent governor that limits propeller rpm if the primary governing fails. |
| Pitch lock | A mechanical lock that freezes blade angle on loss of pitch-change pressure, preventing a runaway to fine pitch. |
| Windmilling | The rotation of a propeller (and engine) driven by the airflow alone, producing drag after engine failure. |
| Synchronising | The automatic matching of all propellers' rpm to a master engine's propeller speed. |
| Synchrophasing | The control of the relative angular phase between propellers, in addition to equal rpm, to minimise cabin noise and vibration. |
| Propeller de-icing (electrical) | The shedding of accumulated ice from blades by cyclically heated mats on the blade leading edges. |
| Propeller anti-icing (fluid) | The prevention of ice formation by a fluid film distributed over the blade from the hub. |
| Composite propeller blade | A blade built of fibre-reinforced composite material, lighter and more damage-tolerant in service, with its own inspection and repair scheme. |
