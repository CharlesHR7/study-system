# FAM One · B737 — Module 5: Navigation

*Familiarization level. This module teaches you the navigation systems of the Boeing 737NG — the anchor variant of this course — the way a ramp and transit mechanic meets them: where the aircraft gets its attitude, position and guidance, which sensors live where on the skin, and what ground handling can silently corrupt. It is NOT a type course and it does NOT certify you on the type.*

*Start-from-zero brief: navigation answers three questions — where am I, which way am I pointing, and how do I get to the runway or the next waypoint? The 737NG answers them by blending several independent sources: inertial sensors that feel motion, air data sensors that feel the air, ground radio beacons, satellites, and a flight management computer that combines them all. Around that core sit the safety systems that watch other traffic (TCAS), the ground (EGPWS) and the weather ahead (weather radar). This module walks the set in that order.*

---

## Lesson 5.1 — IRS/ADIRS: Air Data and Inertial Reference

The reference heart of the NG is the **ADIRS — air data inertial reference system**. Each **ADIRU (air data inertial reference unit)** combines two classic functions in one unit: **air data computation** and **inertial reference** — attitude, heading and an inertial position/velocity solution. Its inertial side works from **ring laser gyros and accelerometers**: it feels every rotation and acceleration of the aircraft and integrates them into attitude, heading and movement. It needs no outside signal, which is its great strength — and it must be **aligned** before it can be trusted.

Alignment is the ADIRU measuring the earth's rotation and gravity while the aircraft sits still, to establish its reference. The line rule follows directly: **during alignment the aircraft must not be moved** — no towing, no pushback, no rocking the airframe — and alignment must be allowed to complete before the aircraft moves. A disturbed alignment is a corrupted reference, and the system will say so.

Air data reaches the ADIRU pneumatically first. **Pitot probes and static ports** sense the pressures; **air data modules (ADMs)**, mounted close to the pressure sources, **convert those pressures into digital data** for the ADIRUs. Angle-of-attack vanes and the total air temperature probe complete the input set. From these, the ADIRUs supply airspeed, altitude, attitude, heading and position data to the displays, the FMC, the transponder and many other users — which is why air data and inertial faults echo across the whole flight deck.

**On the ramp:** respect alignment as you would a running engine: if the IRS is aligning, the aircraft does not move, and refuelling or loading activity that rocks the airframe is coordinated, not casual. Note the alignment state you find and the state you leave.

**Key terms:** *ADIRU* — air data inertial reference unit: air data plus inertial reference in one LRU. *ADM* — air data module: converts pitot/static pressures to digital data. *Alignment* — ground process establishing the inertial reference from earth rotation and gravity. *Ring laser gyro* — the rotation sensor at the heart of the inertial unit.

---

## Lesson 5.2 — Radio Navigation: VOR, ILS, DME, ADF

Before satellites, aircraft navigated by ground radio beacons, and the NG still carries the full set. The **VOR** (VHF omnidirectional range) transmits a signal from which the aircraft derives its **bearing (radial) from the station** — a line of position radiating from the beacon. The **DME** (distance measuring equipment) works by timing pulse exchanges with a ground transponder and gives the **slant-range distance to the station, in nautical miles**. Bearing plus distance is a complete fix, and VOR/DME stations are usually co-located for exactly that reason.

The **ADF** (automatic direction finder) is the oldest of the set: it receives a **non-directional beacon (NDB)** and drives a pointer showing the **relative bearing to the station** — the direction of the beacon relative to the aircraft's nose. Simple and long-ranged, but a bearing only: no distance, no precision path.

The precision member of the family is the **ILS (instrument landing system)**. It provides two guidance signals: the **localizer, giving lateral guidance** along the runway centreline, and the **glideslope, giving vertical guidance** along the descent path. Displayed on the PFD and ND, they are the reference for a precision approach. **Marker beacons** along the approach path give the crew position checkpoints as they pass overhead, with light and tone indications. All of these receivers are tuned through the navigation control panels, and their outputs feed the displays and the FMC's radio updating.

**On the ramp:** radio navigation antennas are skin items — VOR/ILS and DME/ADF antennas have their places on the fuselage and tail, and damage, looseness or unapproved paint/sealant over them is a defect to report with the system it serves.

**Key terms:** *VOR* — beacon giving bearing (radial) from the station. *DME* — distance measuring equipment: slant-range distance by pulse timing. *ADF/NDB* — direction finder giving relative bearing to a non-directional beacon. *Localizer / glideslope* — ILS lateral and vertical guidance signals.

---

## Lesson 5.3 — GNSS and the Navigation Database Idea

Satellite navigation changed the accuracy game. A **GNSS/GPS receiver** determines position by **timing signals from several satellites, converting the times into ranges, and solving for its position** (with extremely accurate time as a by-product). The satellites are the reference; the receiver is passive, listening only. That position is among the most accurate the aircraft has, and it feeds the flight management system continuously.

The **FMC does not simply take one source**. Its aircraft position is a **blended solution combining IRS, GNSS and radio navigation (VOR/DME) updating**, weighted by availability and accuracy. The blend is the design's quiet strength: lose GNSS and the inertial and radio sources carry on; the position degrades gracefully instead of vanishing.

All of that navigation flies on data — airways, waypoints, SIDs, STARs, approaches and airport data held in the **FMC navigation database**. Aeronautical data changes worldwide on the **AIRAC cycle of 28 days**, and the database is **loaded as a new version on that cycle**. An expired database is not a paperwork detail: procedures the crew brief may no longer exist in the box, so database validity is a genuine dispatch item, checked and recorded like any other.

**On the ramp:** the GPS antennas sit on the **upper fuselage** — small, and easy to overlook; damage or sealant contamination there degrades the satellite solution. Database loading is a controlled data-loading task: right version, right cycle, verified after loading.

**Key terms:** *GNSS/GPS* — satellite ranging navigation giving position and precise time. *FMC position* — blended IRS/GNSS/radio solution computed by the flight management computer. *AIRAC cycle* — the worldwide 28-day aeronautical data change cycle. *Navigation database* — the FMC's stored airways, waypoints, procedures and airport data.

---

## Lesson 5.4 — ATC Transponder, TCAS and EGPWS

Three systems in this lesson watch the world outside and talk about it. The **ATC transponder** answers ground radar interrogations with the aircraft's identity code — and, for altitude reporting, with its **pressure altitude, supplied by the air data system (ADIRU)**. Pressure altitude is the shared reference of the ATC system: every aircraft reports against the same datum, which is what makes flight levels meaningful. It is not the radio altimeter's height and not GPS altitude.

**TCAS (traffic alert and collision avoidance system)** uses the same transponder world for its own purpose: it **interrogates the transponders of nearby aircraft**, tracks them, first warns with a **traffic advisory (TA)**, and — if a collision risk develops — issues a **resolution advisory (RA)**. The RA is **vertical guidance only: climb or descend, with the vertical speed to fly**, presented on the displays. The crew flies the RA; TCAS does not move the controls and never commands a turn. It is an independent, last-resort safety net that does not wait for ATC.

**GPWS and EGPWS** watch the ground instead of the traffic. Basic GPWS reacts to the present: excessive descent rate, terrain closure from the radio altimeter, wrong configuration. **EGPWS adds a worldwide terrain database and the aircraft's position**, so it can **look ahead along the flight path** and warn of terrain before the reactive modes would trigger — and paint the terrain picture on the navigation display. "TERRAIN" and "PULL UP" from this box are flown first and questioned later.

**On the ramp:** transponder and TCAS share antennas and logic — a transponder defect is never "only ATC's problem", because TCAS protection depends on the same replies, yours and theirs. Test transmissions and mode selections on the ground follow the approved procedure; the ramp is not a place for radiating surveillance energy casually.

**Key terms:** *Altitude reporting* — transponder replies encoding pressure altitude from the air data system. *TA / RA* — TCAS traffic advisory, then resolution advisory (vertical guidance). *GPWS* — reactive ground proximity warnings. *EGPWS* — GPWS plus terrain database and look-ahead alerting.

---

## Lesson 5.5 — Weather Radar and Display Sources

The **weather radar** in the nose looks ahead for the weather that matters: precipitation. It transmits microwave pulses and measures the energy returned by water droplets — **reflectivity**. The rule of thumb follows from the physics: **heavy, wet precipitation — dense rain and wet hail in storm cells — returns the strongest signal** and paints at the highest level. Just as important is what the radar cannot see: **clear-air turbulence has nothing to reflect the beam**, and dry snow or ice crystals reflect weakly. A quiet screen is not a promise of smooth air.

The NG has no separate radar scope. The radar picture is a **display source on the navigation displays (ND)**: with a compatible ND mode and range selected, the weather returns are **superimposed on the navigation picture**, so the crew reads weather against route, waypoints and the EGPWS terrain picture. Selecting the source and the range is part of using the radar — the same storm reads very differently at the wrong range or tilt.

That transmitter is powerful, and the ground rule is absolute: **the radar is not operated transmitting on the ground with people or refuelling activity in the beam area ahead of the nose**. The concentrated microwave energy is a **radiation hazard to personnel and an ignition concern around fuel vapours**. Ground radar tests follow the approved procedure, with the area ahead verified clear.

**On the ramp:** treat "radar check" requests with the same respect as an engine run: confirm who authorised it, confirm the area ahead of the radome is clear, and never stand in front of a nose that may be radiating.

**Key terms:** *Reflectivity* — strength of the radar return from precipitation; heavier, wetter weather returns more. *Display source* — the ND mode selection that presents the radar picture over the navigation data. *Radome* — the non-metallic nose cone the radar energy must pass through. *Tilt* — the vertical aiming of the radar beam, part of reading the picture correctly.

---

## Lesson 5.6 — Navigation Servicing and Safety

The navigation systems begin and end at the skin, and most line damage to them is done by handling, not by failure. **Pitot probes and static ports** feed the ADMs and ADIRUs: **covers left fitted, insect blockage, ice, contamination or unapproved paint corrupt the air data** behind a dozen flight deck indications. Port and probe condition — covers on for parking, covers off for flight, ports clean and unobstructed — is a transit-check item with real accident history behind it.

The **radio (radar) altimeter** is the precision height sensor for the last part of flight: it times its own radar signals reflected from the ground and measures **height above the terrain directly below, over a low range of 0 to about 2,500 ft**, feeding approach indications, EGPWS and other low-altitude logic. Its **transmit and receive antennas are on the lower fuselage** — in the world of ramp vehicles, ladders and ground equipment — and must stay clean, undamaged and unobstructed. Above its range it simply has nothing to say; that is normal, not a fault.

The **radome** closes the lesson. It protects the weather radar antenna mechanically, but its material is chosen for the radar: **non-metallic composite, transparent to microwave energy**. A metal repair, metallic paint or an unapproved patch would block or distort the beam and quietly blind the radar — so radome damage and repairs are always per the approved data, and erosion or impact damage is reported, not polished away. Add the standing rules from the earlier lessons — **do not move the aircraft during IRS alignment**, control **radar transmission on the ground**, care for the **GPS antennas on the upper fuselage** — and the navigation servicing picture is complete.

**On the ramp:** walk the sensors, not just the systems: probes and ports, belly antennas for the radio altimeter, the radome's surface, the upper-fuselage GPS antennas. On this aircraft your eyes are the first BITE the navigation system ever gets.

**Key terms:** *Radio altimeter* — low-range radar height sensor, 0 to about 2,500 ft above terrain. *Pitot/static care* — covers, cleanliness and no unapproved paint on air data sensors. *Radome transparency* — the radome must pass radar energy with minimal loss or distortion. *BITE* — built-in test equipment: the systems' self-monitoring, second to your walk-around.

---

## Licence bridge — Module 5

Navigation is a core licence subject (ATA 34, with autoflight interfaces in ATA 22). The architecture taught here — inertial and air data reference, ground-beacon radio navigation, satellite navigation and database discipline, surveillance (transponder/TCAS) and terrain awareness (EGPWS), weather radar and its display sources — is the general framework the licence syllabus examines, shown on the type you are familiarizing with.

## Module 5 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ADF | Automatic direction finder — relative bearing to an NDB |
| ADIRU | Air data inertial reference unit |
| ADM | Air data module — pitot/static pressures converted to digital data |
| AIRAC | 28-day worldwide aeronautical data change cycle |
| Alignment | Ground process establishing the inertial reference; aircraft must not move |
| DME | Distance measuring equipment — slant-range distance to a station |
| EGPWS | Enhanced GPWS — terrain database plus look-ahead alerting |
| Glideslope | ILS vertical guidance signal |
| GNSS/GPS | Satellite ranging navigation — position from satellite signal timing |
| GPWS | Ground proximity warning system — reactive terrain/configuration warnings |
| ILS | Instrument landing system — localizer plus glideslope precision guidance |
| Localizer | ILS lateral guidance signal along the runway centreline |
| Navigation database | FMC data: airways, waypoints, procedures, airports — 28-day cycle |
| RA (TCAS) | Resolution advisory — vertical climb/descend guidance |
| Radio altimeter | Radar height above terrain, 0 to about 2,500 ft |
| Radome | Non-metallic nose cone, transparent to weather radar energy |
| Reflectivity | Strength of weather radar return from precipitation |
| TCAS | Traffic alert and collision avoidance system |
| Transponder | Replies to radar interrogations with identity and pressure altitude |
| VOR | VHF omnidirectional range — bearing (radial) from the station |
