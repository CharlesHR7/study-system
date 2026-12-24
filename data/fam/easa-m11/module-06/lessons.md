# EASA One · Module 11 — Module 06: 11.5 Instruments and Avionic Systems (ATA 31/22/23/34)

*Sub-module 11.5 gives the mechanical candidate the flight deck's instruments and the layout of the avionic systems. The depth is deliberate: Level 2 for the instrument systems a B1 technician services around — pitot-static, gyros, air data, warnings — and Level 1 for the fundamentals of the autoflight, communications and navigation layouts whose boxes he will meet, power and cool.*

---

## Lesson 6.1 — Pitot-Static Systems and the Air Data Instruments

Most of the flight instruments are pressure instruments, and 11.5.1 begins with their supply: the **pitot-static system**. The **pitot tube** faces the airflow and delivers **total (pitot) pressure** — static pressure plus the dynamic pressure of motion. **Static ports**, flush with the skin where the airflow is undisturbed, deliver **static pressure**. The difference between the two is the raw material of airspeed; static pressure alone drives altitude and vertical speed. The syllabus asks for the system's instruments by name: **altimeters, vertical speed indicators, airspeed indicators and Machmeters**, together with the **pressure measuring devices** behind them — capsules, diaphragms and bellows that turn pressure into pointer movement or into digital data.

The **altimeter** is an aneroid barometer graduated in feet: it senses static pressure and displays it against the subscale setting the crew selects — QNH for altitude above sea level, QFE for height above the field, 1013.25 hPa for flight levels. The **vertical speed indicator** compares static pressure with a delayed (metered-leak) reference and shows the rate of change. The **airspeed indicator** compares pitot with static and shows indicated airspeed, from which the crew's world of calibrated, equivalent and true airspeed is derived. The **Machmeter** compares the two pressures as a ratio and shows Mach number, the speed measure that matters at altitude. On modern aircraft these functions are computed by **air data computers**, which take the same two pressures (and total temperature) and distribute digital air data to displays, autopilots and recorders — with the same vulnerability: block or ice the ports and every consumer is wrong together.

Hence the servicing discipline: pitot and static lines are leak-tested with specialised test sets at controlled rates (a careless test bursts capsules), ports and drains are kept clear, pitot covers come off before flight — and a static leak inside the fuselage makes every instrument read the cabin's pressure instead of the sky's.

**On the ramp:** a pitot-static test set is a pressure source connected to the most delicate capsules on the aircraft. Rates and limits from the manual, every time — the instruments you are testing are the ones you can destroy.

**Key terms:** *Pitot pressure* — Total pressure sensed by the pitot tube: static pressure plus dynamic pressure. *Static port* — A flush opening in the skin sensing the undisturbed atmospheric (static) pressure. *Altimeter* — An aneroid instrument displaying static pressure as altitude against a selected subscale setting. *Air data computer* — A computer that converts pitot, static and temperature inputs into digital air data for displays and systems. *Machmeter* — An instrument showing Mach number from the ratio of pitot to static pressure.

---

## Lesson 6.2 — Gyroscopic Instruments, Compasses and Direct-Reading Gauges

The second family of 11.5.1 flies on a different principle: the **gyroscope**. A spinning rotor resists changes to its axis in space (**rigidity**) and reacts to applied forces by moving at right angles to them (**precession**). From those two properties come the **artificial horizon (attitude indicator)**, whose gyro holds the reference against which the aircraft's pitch and roll are shown; the **directional gyro**, a free gyro the crew aligns with the compass and reads heading from; the **turn and slip indicators**, whose rate gyro and ball show the rate and quality of a turn; and the standby instruments that keep these indications alive when the main systems fail. Gyros are driven by air (vacuum or pressure) on light aircraft or electrically on larger ones — which is why the vacuum pumps of Module 11.16 exist.

<img src="/figures/originals/vertical-magnetic-fig10-81-easa-m11-6-2.jpg" alt="A vertical magnetic direction indicator provides a realistic reference of headings" width="720" loading="lazy" decoding="async">

*Figure — A vertical magnetic direction indicator provides a realistic reference of headings — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-81 (U.S. Government work, public domain).*


**Compass systems** answer the heading question the gyro cannot answer alone. The **direct-reading compass** is a magnetised card in a fluid-filled bowl, self-contained and error-prone (acceleration and turning errors, deviation from the aircraft's own magnetism, corrected by a compass swing and recorded on a deviation card). **Remote-reading compass systems** put the magnetic sensor — a flux valve — in a wingtip away from electrical disturbance, and slave the directional gyro to it, so the heading indicator stays aligned with magnetic north without the crew's periodic resetting.

<img src="/figures/originals/flux-gate-fig10-84-easa-m11-6-2.jpg" alt="A simplified schematic of a flux gate, or slaved gyro, compass system" width="720" loading="lazy" decoding="async">

*Figure — A simplified schematic of a flux gate, or slaved gyro, compass system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-84 (U.S. Government work, public domain).*


<img src="/figures/originals/magnetic-compass-fig10-79-easa-m11-6-2.jpg" alt="The parts of a typical magnetic compass" width="720" loading="lazy" decoding="async">

*Figure — The parts of a typical magnetic compass — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-79 (U.S. Government work, public domain).*


The lesson closes with the humble instruments the syllabus lists alongside: **direct-reading pressure and temperature gauges** (bourdon tube and capsule gauges, bimetal and resistance thermometers), **temperature indicating systems** for exhaust gas and cylinder head, and **fuel quantity indicating systems** — capacitance probes in the tanks measuring fuel by its dielectric, the full treatment of which belongs to Module 11.10. The mechanical candidate meets these as line-replaceable instruments with power, lighting and case-bonding to check.

**On the ramp:** a compass swing is done on a surveyed base, engines and electrics in their flight state, and recorded on the deviation card. A compass 'adjusted' on the ramp outside the hangar is a story, not a calibration.

**Key terms:** *Rigidity (gyroscopic)* — The property of a spinning rotor to maintain its axis direction in space. *Precession* — The movement of a gyro's axis at right angles to an applied force. *Artificial horizon* — The attitude indicator, showing pitch and roll against a gyro-held reference. *Flux valve* — A remote magnetic sensor that detects the Earth's field direction for a slaved compass system. *Deviation* — The compass error caused by the aircraft's own magnetism, corrected by swinging and recorded on a deviation card.


---

## Lesson 6.3 — Warning Systems, GPWS, Flight Recorders and EFIS

The third part of 11.5.1 gathers the systems that watch the aircraft and report. **Instrument warning systems** begin with the **master warning and caution system**: failures are classified by urgency — warnings (red, act now), cautions (amber, act soon) and advisories — annunciated centrally with aural alerts, and presented on modern aircraft through **EICAS or ECAM**, where the display not only names the failure but queues the crew's procedure. **Altitude reporting and alerting** connects the air data system to the transponder (Mode C/S altitude reporting) and to the alerting function that warns when the aircraft departs its selected altitude.

The **ground proximity warning system (GPWS)** — and its enhanced form with a terrain database, EGPWS/TAWS — watches radio altitude, configuration and flight path and calls out the classic fatal patterns: excessive descent rate, closure with terrain, descent after take-off, gear or flap not in landing configuration, and glideslope deviation. Its warnings are inhibited intelligently and tested on the ground; a GPWS that cries wolf will be ignored, so its health monitoring is part of its function.

**Flight data recording systems** close the lesson: the **flight data recorder** capturing the mandatory parameters on a crash-protected medium, and the **cockpit voice recorder** capturing the flight deck's sounds — both with underwater locator beacons, both tested by BITE and by the recorder's own monitoring, and both treated by the technician as evidence systems: powered, serviceable and never casually silenced. Around them sits **EFIS** — the electronic flight instrument system of PFD and navigation displays fed by symbol generators — which has absorbed the altimeter, ASI, horizon and compass of the earlier lessons into software-driven screens, with standby instruments retained precisely because the screens share common failure modes.

**On the ramp:** a recorder or warning system deferred as 'minor' is a safety system flying unserviceable. These boxes speak only when everything else has gone wrong — keep them able to speak.

**Key terms:** *Master warning system* — The centralised system classifying and annunciating failures by urgency, with visual and aural alerts. *GPWS* — The ground proximity warning system, warning of dangerous closure with terrain or wrong configuration near the ground. *Flight data recorder* — The crash-protected recorder of mandatory flight parameters, fitted with an underwater locator beacon. *EFIS* — The electronic flight instrument system presenting flight and navigation data on electronic displays. *EICAS/ECAM* — The centralised engine/aircraft monitoring and crew alerting displays of modern flight decks.

---

## Lesson 6.4 — Avionics Systems: The Layouts of Autoflight, Communications and Navigation

Sub-module 11.5.2 asks only for **fundamentals of system layouts** — Level 1 for everyone — of three ATA families. **Autoflight (ATA 22)** is the autopilot and its partners: flight control computers that fly the aircraft through the control servos, the **flight director** that shows the crew the commands the autopilot would make, autothrottle, and the flight management system that supplies the trajectory. The layout idea to carry away is that autoflight is a layer above the flight controls of Module 11.9: it commands them, is limited in its authority over them, and disconnects — loudly — when its commands and the aircraft disagree.

**Communications (ATA 23)** is the aircraft's voice: VHF and HF voice radios, the interphone and public address, SELCAL, the satellite communications that carry voice and data beyond line of sight, and the recording and locating functions (CVR and ELT) that belong to the same chapter family. **Navigation (ATA 34)** is the position-finding suite: air data and inertial references, radio navigation (VOR, DME, ADF, ILS), satellite navigation (GNSS), the weather radar and radio altimeter that share its shelves, and the surveillance systems (transponder, TCAS) that make the aircraft visible to others.

For the mechanical licence the lesson's value is architectural: these systems live in an avionics bay with cooling air that must flow, shock-mounted racks, and power and bonding requirements; their antennas pierce the pressure shell the structures modules taught; and their line-replaceable units are removed and refitted by B1 hands under B2 functional authority. Know the layout, respect the boundaries.

**On the ramp:** avionics cooling is a mechanical system too. A blocked cooling filter or a failed bay fan cooks the boxes the B2 is trying to fault-find — check the air before you condemn the electronics.

**Key terms:** *Autoflight* — The autopilot, flight director, autothrottle and flight management functions that command the flight controls (ATA 22). *Flight director* — The display guidance showing the commands required to follow the selected flight path. *Communications systems* — The voice and data radios, interphone, PA and associated systems of ATA 23. *Navigation systems* — The position-finding systems of ATA 34: inertial, radio and satellite navigation and their displays. *Line-replaceable unit (LRU)* — A unit designed to be removed and replaced on the line, with repair carried out in the workshop.

**Licence bridge:** — **Sub-module 11.5, Instruments/avionic systems** — 11.5.1 Instrument systems (ATA 31) at **Level 1 for A1 and A2, Level 2 for B1.1, B1.2, B1.E and B3**; 11.5.2 Avionics systems at **Level 1 for every subcategory**. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Pitot pressure | Total pressure sensed by the pitot tube: static pressure plus dynamic pressure |
| Static port | A flush opening in the skin sensing the undisturbed atmospheric (static) pressure |
| Altimeter | An aneroid instrument displaying static pressure as altitude against a selected subscale setting |
| Air data computer | A computer that converts pitot, static and temperature inputs into digital air data for displays and systems |
| Machmeter | An instrument showing Mach number from the ratio of pitot to static pressure |
| Rigidity (gyroscopic) | The property of a spinning rotor to maintain its axis direction in space |
| Precession | The movement of a gyro's axis at right angles to an applied force |
| Artificial horizon | The attitude indicator, showing pitch and roll against a gyro-held reference |
| Flux valve | A remote magnetic sensor that detects the Earth's field direction for a slaved compass system |
| Deviation | The compass error caused by the aircraft's own magnetism, corrected by swinging and recorded on a deviation card |
| Master warning system | The centralised system classifying and annunciating failures by urgency, with visual and aural alerts |
| GPWS | The ground proximity warning system, warning of dangerous closure with terrain or wrong configuration near the ground |
| Flight data recorder | The crash-protected recorder of mandatory flight parameters, fitted with an underwater locator beacon |
| EFIS | The electronic flight instrument system presenting flight and navigation data on electronic displays |
| EICAS/ECAM | The centralised engine/aircraft monitoring and crew alerting displays of modern flight decks |
| Autoflight | The autopilot, flight director, autothrottle and flight management functions that command the flight controls (ATA 22) |
| Flight director | The display guidance showing the commands required to follow the selected flight path |
| Communications systems | The voice and data radios, interphone, PA and associated systems of ATA 23 |
| Navigation systems | The position-finding systems of ATA 34: inertial, radio and satellite navigation and their displays |
| Line-replaceable unit (LRU) | A unit designed to be removed and replaced on the line, with repair carried out in the workshop |
