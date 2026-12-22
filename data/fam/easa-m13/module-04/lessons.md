# EASA One · Module 13 — Module 4: 13.4(a) Communication and Navigation Systems (ATA 23/34)

*Sub-module 13.4(a) is the B2L Communication/Navigation rating's own sub-module, at Level 3: the fundamentals of the aircraft's voice and data radios and of the navigation systems that tell the crew where they are — from VHF and HF through satellite communication, and from VOR and ILS through inertial and satellite navigation to the flight management system that binds them into one path.*

---

## Lesson 4.1 — Radio Fundamentals and VHF/HF Communication

Every radio in this module obeys the same physics: a carrier modulated with information, propagated as a wave whose behaviour follows its frequency. **VHF (118–137 MHz for airband voice)** travels by line of sight — the air-ground voice of controlled flight, channelled at 8.33 kHz spacing in European airspace — with range set by height and horizon. **HF (roughly 3–30 MHz)** bends in the ionosphere and reaches oceans and poles where VHF cannot, at the price of variable quality, which is why HF works in **single sideband (SSB)** to spend its power on information rather than carrier, and why **SELCAL** lets a ground station ring one aircraft out of the listening watch so crews need not monitor HF noise for hours.

The maintenance fundamentals follow the physics: the **antenna** is half the system — its position, bonding and condition set the range — and the transmitter/receiver pair is tested for power, modulation, frequency accuracy and receiver sensitivity, with the standing rule of all radio work: a transmission test is coordinated, on the right frequency, at the right power, because the ramp's test call is a real emission in real airspace. The audio system that gathers the radios — the **audio integrating system / audio management** with its control panels, interphone and observer positions — is the crew's single ear and mouth, and its failure modes (a dead sidetone, a stuck microphone) ground aircraft as surely as a dead transmitter.

**On the ramp:** a stuck microphone blocks a frequency for everyone. When a VHF defect is reported as 'frequency unusable', check for the simplest transmitter of all: one that never stopped.

**Key terms:** *VHF communication* — Airband voice radio in the 118–137 MHz band, propagated by line of sight, channelled at 8.33 kHz in Europe. *HF communication* — Long-range radio (approx. 3–30 MHz) using ionospheric reflection, worked in single sideband for oceanic and polar communication. *Single sideband (SSB)* — A modulation that transmits one sideband only, concentrating HF power in the information and suppressing the carrier. *SELCAL* — The selective calling system that alerts a specific aircraft on HF/VHF by coded tones, freeing the crew from a continuous listening watch. *Audio integrating system* — The system gathering all audio sources — radios, interphone, warnings — to the crew's headsets and speakers, controlled from the audio control panels.

---

## Lesson 4.2 — SATCOM, Interphone, Passenger Address and the Recorders of ATA 23

**SATCOM** carries voice and data beyond every horizon through geostationary (and newer constellation) satellites: the aircraft's satellite data unit drives a steerable or electronically steered antenna in the crown of the fuselage, and the system delivers cockpit voice, ACARS data and passenger connectivity on the same physics of link budgets and satellite handover. Around it, ATA 23 gathers the aircraft's internal voices: the **flight interphone** (crew to crew and crew to ground mechanic — the headset jack at the nose gear is part of this system), the **cabin interphone and passenger address** by which the cabin is managed and, in emergency, commanded.

Two ATA 23 functions are evidence and rescue. The **cockpit voice recorder (CVR)** captures the flight deck's audio — area microphone and crew channels — on a crash-protected loop (two hours in current standards), with an underwater locator beacon on its casing. The **emergency locator transmitter (ELT)** — fixed automatic, or portable/survival types — transmits on 406 MHz to the Cospas-Sarsat satellites (with the 121.5 MHz homing signal), activated by crash g-switch or manually, and registered to its aircraft so a rescue centre knows whose beacon is calling. Both are tested to strict rules: an ELT test is a scheduled, coordinated, seconds-long event in the approved test window, never a casual switch-flick on the ramp.

**On the ramp:** the ELT test window and the CVR's erase discipline are not pedantry: a beacon tested at the wrong moment launches a rescue, and a CVR mishandled after an incident destroys evidence. These boxes are maintained like the safety systems they are.

**Key terms:** *SATCOM* — Satellite communication providing voice and data services beyond line of sight, via an aircraft satellite data unit and antenna. *Flight interphone* — The internal communication system between flight crew positions and ground mechanic stations. *Passenger address* — The system by which crew announcements are made to the cabin, with priority over entertainment audio. *Cockpit voice recorder (CVR)* — The crash-protected recorder of flight-deck audio, recording on a continuous loop with an underwater locator beacon. *Emergency locator transmitter (ELT)* — The beacon transmitting a distress signal on 406 MHz (with 121.5 MHz homing) after a crash or manual activation, located via the Cospas-Sarsat system.

---

## Lesson 4.3 — Radio Navigation: VOR, ADF, ILS and DME

The classic radio navigation aids are ground beacons read by airborne receivers, and the syllabus asks their principles, not just their names. The **VOR** radiates a signal whose phase comparison — reference against variable — gives the aircraft its **bearing from the station**, displayed as radials and flown with a course deviation indicator; Doppler VOR (DVOR) and conventional VOR (CVOR) differ in how they generate the signal and resist site errors. The **ADF** points a loop-and-sense antenna combination at a **non-directional beacon (NDB)** and shows relative bearing — the simplest aid, and the most error-prone (night effect, coastal refraction, thunderstorms pointing back at themselves).

The **ILS** lands the aircraft: a **localiser** beam defining the centreline in azimuth, a **glideslope** beam defining the descent path (conventionally 3°), and **marker beacons** (or DME) fixing distance along the path — the signals the autoland of 13.3 couples to, with integrity and continuity requirements that rise with the category. The **DME** answers interrogations from a ground transponder with timed reply pulses, giving **slant-range distance** — and, paired in frequency with VOR and ILS channels so one selection tunes both, it turns bearing into a fix. Frequency pairing, ident monitoring and the flight inspection of ground aids complete the lesson: the airborne box can only be as honest as the signal in space.

**On the ramp:** an ILS defect is guilty in three courts — the receiver, the antenna installation, or the ground aid itself. Check the NOTAMs and the other aircraft's reports before you change a serviceable receiver.

**Key terms:** *VOR* — The VHF omnidirectional range: a ground beacon from which the aircraft derives its bearing (radial) by phase comparison. *ADF* — The automatic direction finder, pointing to a non-directional beacon and displaying relative bearing. *ILS localiser* — The ILS beam defining the runway centreline in azimuth for approach guidance. *ILS glideslope* — The ILS beam defining the approach descent path, conventionally 3°. *DME* — Distance measuring equipment: an interrogation/reply system giving slant-range distance to a ground transponder, frequency-paired with VOR/ILS.

---

## Lesson 4.4 — Area, Inertial and Satellite Navigation; FMS, Weather Radar and Radio Altimeter

Modern navigation is computed, not tuned. **Inertial reference (INS/IRS)** integrates accelerations from laser-ring or fibre-optic gyros and accelerometers into position, velocity and attitude — self-contained, drift-limited, and the attitude source of the glass cockpit. **GNSS** — GPS and its sibling constellations, corrected by **SBAS/GBAS** augmentation and protected by **RAIM** integrity monitoring — gives position of startling accuracy, which **area navigation (RNAV)** turns into defined paths between waypoints anywhere, and the **flight management system (FMS)** turns into the whole flight: route, performance, predictions and the guidance the autoflight of 13.3 follows.

Two ATA 34 systems sense the world directly. The **weather radar** pulses energy ahead and paints precipitation returns — its tilt discipline deciding whether it sees the storm's heart or its harmless top — with windshear detection modes on modern types watching the approach path. The **radio altimeter** measures height above the ground directly (FM/CW or pulsed), in the low range where approaches are decided, feeding autoland, GPWS and the callouts — its antennas' installation and the airframe's delay calibration making it an installation-sensitive system, not a box to swap casually. The lesson's maintenance thread: navigation accuracy is a system property — antennas, alignment, databases within their AIRAC cycle, and software standards all certify together.

**On the ramp:** an IRS aligned on the wrong coordinates, or a navigation database one cycle old, is a navigation system lying with confidence. The B2's data discipline — cycle, version, alignment — is navigation integrity on the ground.

**Key terms:** *Inertial reference system (IRS)* — A self-contained navigation and attitude system integrating gyro and accelerometer outputs into position, velocity and attitude. *GNSS* — Global navigation satellite systems (GPS and siblings), providing satellite-based position, augmented by SBAS/GBAS and monitored by RAIM. *RAIM* — Receiver autonomous integrity monitoring: the GNSS receiver's own check that the satellite solution is trustworthy. *Flight management system (FMS)* — The computer system managing route, performance and guidance, integrating the navigation sensors into one flight path solution. *Radio altimeter* — The radar altimeter measuring height above the surface directly, used at low height by autoland, warning and display systems.

**Licence bridge:** Appendix I assigns **sub-module 13.4(a), Communication/navigation (ATA 23/34) — fundamentals of communication and navigation systems, Level 3 for Category B2 and Level 3 in the B2L Communication/Navigation rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L COM/NAV paper (sub-module 13.4(a)) is **24 questions in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| VHF communication | Airband voice radio in the 118–137 MHz band, propagated by line of sight, channelled at 8.33 kHz in Europe. |
| HF communication | Long-range radio (approx. 3–30 MHz) using ionospheric reflection, worked in single sideband for oceanic and polar communication. |
| Single sideband (SSB) | A modulation that transmits one sideband only, concentrating HF power in the information and suppressing the carrier. |
| SELCAL | The selective calling system that alerts a specific aircraft on HF/VHF by coded tones, freeing the crew from a continuous listening watch. |
| Audio integrating system | The system gathering all audio sources — radios, interphone, warnings — to the crew's headsets and speakers, controlled from the audio control panels. |
| SATCOM | Satellite communication providing voice and data services beyond line of sight, via an aircraft satellite data unit and antenna. |
| Flight interphone | The internal communication system between flight crew positions and ground mechanic stations. |
| Passenger address | The system by which crew announcements are made to the cabin, with priority over entertainment audio. |
| Cockpit voice recorder (CVR) | The crash-protected recorder of flight-deck audio, recording on a continuous loop with an underwater locator beacon. |
| Emergency locator transmitter (ELT) | The beacon transmitting a distress signal on 406 MHz (with 121.5 MHz homing) after a crash or manual activation, located via the Cospas-Sarsat system. |
| VOR | The VHF omnidirectional range: a ground beacon from which the aircraft derives its bearing (radial) by phase comparison. |
| ADF | The automatic direction finder, pointing to a non-directional beacon and displaying relative bearing. |
| ILS localiser | The ILS beam defining the runway centreline in azimuth for approach guidance. |
| ILS glideslope | The ILS beam defining the approach descent path, conventionally 3°. |
| DME | Distance measuring equipment: an interrogation/reply system giving slant-range distance to a ground transponder, frequency-paired with VOR/ILS. |
| Inertial reference system (IRS) | A self-contained navigation and attitude system integrating gyro and accelerometer outputs into position, velocity and attitude. |
| GNSS | Global navigation satellite systems (GPS and siblings), providing satellite-based position, augmented by SBAS/GBAS and monitored by RAIM. |
| RAIM | Receiver autonomous integrity monitoring: the GNSS receiver's own check that the satellite solution is trustworthy. |
| Flight management system (FMS) | The computer system managing route, performance and guidance, integrating the navigation sensors into one flight path solution. |
| Radio altimeter | The radar altimeter measuring height above the surface directly, used at low height by autoland, warning and display systems. |
