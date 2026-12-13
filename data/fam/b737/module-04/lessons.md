# FAM One · B737 — Module 4: Communications

*Familiarization level. This module teaches you the communication systems of the Boeing 737NG — the anchor variant of this course — the way a ramp and transit mechanic meets them: which radios talk where, how the crew's audio is selected, how data moves between the aircraft and the ground, and what you may and may not touch on the line. It is NOT a type course and it does NOT certify you on the type.*

*Start-from-zero brief: an airliner carries several different "conversations" at once. The pilots talk to air traffic control by radio (VHF for nearby, HF for far away). The crew talk to each other through interphones. The passengers are spoken to through the passenger address system. And the aircraft itself "talks" to the operator's computers through a data link called ACARS. Each conversation has its own equipment, its own antennas on the fuselage, and its own failure behaviour — this module keeps them separate and simple.*

---

## Lesson 4.1 — VHF/HF Voice Systems

The voice link between the aircraft and the outside world is carried by two radio systems that complement each other. The **VHF communication system** is the everyday workhorse: it works between aircraft and ground stations, and between aircraft, over **line-of-sight distances**. VHF signals travel in essentially straight lines, so range grows with altitude and is ultimately limited by the horizon and by terrain. The aeronautical voice band is **118.000 MHz to 136.975 MHz**, and the aircraft's VHF transceivers are tuned across it from the flight deck.

The **HF communication system** exists for the places VHF cannot reach — above all, oceanic and remote routes. HF uses the band from **2 MHz to 30 MHz**, and its signals are **refracted by the ionosphere back toward the earth** (skywave propagation), returning to the surface far beyond the horizon. That is the whole reason two systems are fitted: VHF for clear, local, line-of-sight work; HF for long range, at the price of noise and variability.

Because the HF band is so wide, the fixed HF antenna cannot match the transceiver naturally at every frequency. An **HF antenna coupler** does that job: it **tunes and matches the antenna to the transceiver at each selected frequency**, so transmitter power is radiated efficiently instead of being reflected back. Both systems are selected and tuned through the **radio tuning panels (RCPs)** in the flight deck, and their antennas are part of the set of communication antennas distributed over the fuselage — blade antennas for VHF, and the HF antenna installation associated with the tail area on the NG.

**On the ramp:** a VHF complaint of "weak and unreadable at low altitude" may be geometry, not a defect — line of sight is short near the ground. An HF complaint is different: check the coupler's role before condemning the transceiver, because a coupler that cannot tune presents exactly like a dead radio.

**Key terms:** *Line of sight* — the straight-line radio path limiting VHF range. *Skywave* — HF energy returned to earth by the ionosphere. *Antenna coupler* — unit matching the HF antenna to the transceiver across the 2–30 MHz band. *RCP* — radio tuning panel, where frequencies are selected.

---

## Lesson 4.2 — Audio Control and Interphone

Radios are useless if the crew cannot choose what to hear and where to speak. At each crew position, the **audio control panel (ACP)** is that selector: it controls **which receivers are monitored, at what volume, and which transmitter the microphone keys**. Tuning and audio selection are deliberately separate jobs — the **RCP tunes the radios; the ACP routes the audio**. Mixing the two panels up is the classic beginner's error in this chapter.

Crew members talk to each other through interphone systems, and the 737 keeps them distinct. The **flight interphone** connects the flight crew stations for pilot-to-pilot and crew coordination traffic. It also reaches outside the aircraft: a headset plugged into the **external flight interphone jack near the nose gear** puts the **ground crew in direct conversation with the flight deck** — the link used for pushback, engine start and maintenance checks. A ground crew call arrangement lets the ground crew alert the flight deck (a call signal, with the **ground crew call horn** available to attract attention in the other direction) before a word is spoken.

The **service interphone** is a separate network for the cabin: it links the **handsets at the attendant stations throughout the cabin**, so cabin crew can talk to each other — and reach the flight deck — without using the passenger address system. Alongside it sits the **cabin interphone / crew call signalling**: chimes and lights that say "call", "alert" or "emergency" between the flight deck and the cabin with a single button press, before any handset is lifted.

**On the ramp:** if the ground headset is dead at the nose jack, work the chain in order — headset, jack, flight interphone selection on the ACP — before reporting a system failure. And remember that a service interphone fault is a cabin-crew problem, not a flight interphone problem: they are different systems with different stations.

**Key terms:** *ACP* — audio control panel: audio selection and microphone/transmitter keying. *RCP* — radio tuning panel: frequency selection. *Flight interphone* — crew stations plus the external ground headset jack. *Service interphone* — cabin crew handset network. *Ground crew call* — call signalling between ground crew and flight deck.

---

## Lesson 4.3 — ACARS and Data Link Essentials

Not every message is spoken. **ACARS — Aircraft Communications Addressing and Reporting System** — is a **digital data link** between the aircraft and the operator's ground network. Its heart on board is the **ACARS management unit (MU)**, which **formats and routes the messages**: out-times and in-times, fuel figures, position and maintenance reports going down; flight plans, weather and dispatch messages coming up. Uplink messages are shown to the crew and can be printed on the **flight deck printer**.

The normal bearer is the **VHF data link** — the same band family as VHF voice, used as a data channel — with other bearers (such as satellite communication) where fitted. The distinction matters on the line: ACARS can be healthy while a voice radio is unserviceable, and the reverse. When the MU cannot establish or keep the link with the ground network, the crew see a **"NO COMM" type indication**: it is a statement about the **data link itself**, not about the voice radios, the printer paper or the SELCAL code.

The second system in this lesson works in the opposite direction — it lets the ground call the aircraft. **SELCAL (selective calling)** continuously watches the tuned HF/VHF receivers for the aircraft's **unique assigned tone code**. When a ground station sends that code, SELCAL gives the crew a **light and chime alert**. The crew therefore do **not** have to listen continuously to a crackling HF frequency for hours: they can turn the volume down and still be called. SELCAL neither encrypts anything nor selects frequencies — it is purely a doorbell.

**On the ramp:** an ACARS NO COMM report is a data-link defect: note whether voice communication is normal (it usually is), check the MU and the data link path, and record the exact message shown — "ACARS fault" alone gives the next shift nothing to work with.

**Key terms:** *ACARS* — digital data link between aircraft and operator ground systems. *Management unit (MU)* — the ACARS computer formatting and routing messages. *NO COMM* — ACARS indication: data link with the ground network not established. *SELCAL* — selective calling: tone-code alerting so the crew need not monitor audio continuously.

---

## Lesson 4.4 — Passenger Address and Cabin Systems at Line Depth

The **passenger address (PA) system** is the one-way voice path into the cabin: announcements from the flight deck and the cabin crew, plus recorded material, are amplified by the **PA amplifier** and distributed to the loudspeakers throughout the passenger compartment. Several sources can want the cabin at once, so the system works to a fixed **priority logic**: **flight deck announcements override everything**, cabin crew announcements come next, and **pre-recorded announcements and entertainment audio sit at the bottom** and are interrupted by any live announcement. The logic exists because a flight deck message may be safety-critical.

Routine material does not need a crew member holding a handset. The **pre-recorded announcement function** stores standard announcements — safety briefings and routine information — and **plays them back consistently, in the right language, at the right moment**. It is a library played by a machine, not something the crew records fresh each flight.

The cabin also talks back, in small signals. A passenger pressing the **call button at the passenger service unit (PSU)** produces a **chime and a call light at the associated attendant station** (with the indication at the seat), telling the cabin crew exactly where to go. Crew call signals between the cabin stations and the flight deck — chimes and lights with agreed meanings — ride on the interphone/call system covered in Lesson 4.2, keeping routine calls off the PA entirely.

**On the ramp:** a PA complaint needs the source identified: "PA u/s" is not a report. Was it the flight deck handset, a cabin handset, the recorded announcements, or all sources? Priority logic means one dead source and a dead system present very differently.

**Key terms:** *PA amplifier* — amplifies and distributes announcements to the cabin speakers. *PA priority* — flight deck first, then cabin crew, then recorded/entertainment audio. *Pre-recorded announcements* — stored standard messages played back by the announcement machine. *PSU call* — passenger call button: chime plus call light at the attendant station.

---

## Lesson 4.5 — Communications Servicing and Safety

Three line items close the module. First, **static dischargers (static wicks)** — the small pointed rods on the trailing edges of the wings, tail and control surfaces. In flight, friction with air and precipitation charges the airframe; if that charge left in sudden sparks it would fill the radios with noise. The dischargers **bleed the charge off gradually at many points**, keeping precipitation static from disturbing radio reception. Missing or damaged wicks are a walk-around finding, reported by position.

Second, the **emergency locator transmitter (ELT)** — the aircraft's independent distress beacon. A modern ELT transmits a **digital distress signal on 406 MHz**, detected by the **COSPAS-SARSAT satellite system**, together with a **121.5 MHz homing signal** that search aircraft and ground teams use to find the site. It runs on its own battery precisely so that it survives the accident that disabled everything else. The servicing consequence is discipline: **an ELT signal is treated as a real distress event**, so **ELT tests are made only per the approved procedure, at the permitted times and for the minimum duration** — an uncontrolled test launches a false alert and a real search-and-rescue response.

Third, antenna care. Communication antennas live on the skin and their condition is the system's condition: **cracked, loose, eroded or incorrectly painted antennas degrade the radios behind them**, and sealant or paint work around antennas follows the approved data, never improvisation. Transmitter safety applies too: a transmitting radio radiates real energy, so transmission tests on the ground respect the approved procedure and the people around the aircraft.

**On the ramp:** count the static wicks you can see and report missing ones by location; never "test" an ELT out of curiosity; and treat any antenna found loose, cracked or freshly painted with unapproved paint as a defect, not a cosmetic note.

**Key terms:** *Static discharger* — wick bleeding airframe static charge gradually to protect radio reception. *ELT* — emergency locator transmitter: 406 MHz satellite distress beacon plus 121.5 MHz homing. *COSPAS-SARSAT* — the satellite system detecting 406 MHz distress beacons. *Precipitation static* — radio noise caused by static charge build-up and discharge in flight.

---

## Licence bridge — Module 4

Communications is a core licence subject (ATA 23). The principles this module teaches in 737NG form — VHF line-of-sight versus HF skywave propagation, antenna matching, audio selection and interphone architecture, data link addressing and reporting, selective calling, PA priority and ELT distress signalling — are exactly the general architecture the licence syllabus describes, and they transfer to any type you will meet afterwards.

## Module 4 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACP | Audio control panel — selects monitored audio and the keyed transmitter |
| ACARS | Aircraft Communications Addressing and Reporting System — digital data link |
| Antenna coupler | HF unit matching the fixed antenna to the transceiver per frequency |
| COSPAS-SARSAT | Satellite system detecting 406 MHz distress beacons |
| ELT | Emergency locator transmitter — independent distress beacon |
| Flight interphone | Interphone between flight crew stations and the external ground jack |
| HF | High frequency, 2–30 MHz — long-range voice via ionospheric refraction |
| Line of sight | Straight-line propagation path that limits VHF range |
| MU | ACARS management unit — formats and routes data link messages |
| NO COMM | ACARS indication: data link with the ground network not established |
| PA | Passenger address — one-way announcement system into the cabin |
| PSU | Passenger service unit — includes the passenger call button |
| RCP | Radio tuning panel — selects radio frequencies |
| SELCAL | Selective calling — tone-code alerting of the crew by a ground station |
| Service interphone | Cabin crew handset network at the attendant stations |
| Static discharger | Wick bleeding static charge gradually, limiting radio interference |
| VHF | Very high frequency — voice band 118.000–136.975 MHz, line-of-sight |
