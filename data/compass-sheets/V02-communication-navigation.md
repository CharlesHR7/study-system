# V02 — Communication & Navigation: Antennas, VOR, DME, ILS, GNSS

**Layer 1 — Systems · Class B · Depth A/A/A · L2–3**
Curriculum anchors: **TC Avionics E 24.0–28.0 · FAA AMA · ANAC AVI.06**

> **Fonte workbook:** FAA-H-8083-31B *AMT Airframe Vol. 2* (2023), **Chapter 11 — Aircraft Communication and Navigation Systems**, the chapter's communication and radio-navigation span: "Radio Communication", "Antennas", "Radio Navigation" (VOR, ADF, RMI, ILS, DME, RNAV, LORAN, GPS/WAAS, INS/IRS, ACARS), "Installation of Communication & Navigation Equipment", "Reducing Radio Interference", "Installation of Aircraft Antenna Systems", "Transmission Lines", "Maintenance Procedures". Co-source where the bank items themselves cite it: AC 43.13-1B Ch. 12, ¶¶12-9–12-14 and Ch. 11, ¶11-194 (verified verbatim in the confrontation). Chapter 11 is shared: its electronics-fundamentals and digital/displays blocks feed V04/C10/D-TC02, its surveillance and protection blocks feed V03, and its ELT/recorder blocks feed V06 — those blocks are **flagged as boundaries, not taught here** (see §1).

> 📖 **Read the original:** this sheet is a study summary, not a substitute for the manual. The full text is in the Hangar 101 **Library** — FAA-H-8083-31B, Chapter 11. Exam answers and shop decisions come from the manual and the aircraft documentation, never from this page alone.

**Badges:** TC · FAA · ANAC — EASA badge withheld (Part-66 Appendix I not imported; no EASA scope/depth demonstrated for this sheet).

> ⚑ **Gate flags carried by this sheet:**
> - **F-1 (curricular):** the TC anchor question sets confronted for V02 (the AV-24x family in `data/e/e-rating/24.json` and AF-290 in `data/m/airframe/29.json`) are **all draft** in the bank; the verdicts in the confrontation rest on the workbook and on the AC paragraphs the items themselves cite.
> - **F-2 (fidelity):** the chapter prints the localizer tone pair once as "90 Hz and 150 MHz" — a misprint; the tones are **90 Hz and 150 Hz** (the chapter's own glideslope passage and the whole ILS doctrine confirm Hz). This sheet teaches 150 Hz and flags the misprint instead of copying it.
> - **F-3 (fidelity):** the chapter's band figure (Figure 11-75) and its text differ slightly — HF shown as 2–30 MHz in the figure vs "2 MHz to approximately 25 MHz" in the text; DME shown as 960–1215 MHz in the figure vs 962–1213 MHz in the text (and in AC 43.13-1B ¶12-12). This sheet teaches the text values and records the figure variance here.
> - **F-4 (scope):** the listing title says **GNSS**; the workbook teaches the US system — GPS (NAVSTAR) and its WAAS augmentation — only. Other constellations (GLONASS, Galileo, BeiDou) are **not covered by the source**; the gap is flagged, not filled.

---

## 1. Topic map — what this sheet covers, and where it stops

| # | Unit | Workbook section (FAA-H-8083-31B Ch. 11) | Depth | Status |
|---|------|--------------------------------------------|-------|--------|
| 1 | Radio waves and propagation | Radio Communication — Types of Radio Waves; Figure 11-75 band table | A | ✅ Covered |
| 2 | Modulation: AM, FM, SSB and sidebands | Radio Communication — AM; FM; Single Sideband | A | ✅ Covered |
| 3 | Transmitters, receivers, transceivers | Transmitters and Receivers; Transceivers | A | ✅ Covered |
| 4 | Antenna fundamentals | Antennas — length, polarization, directivity, field pattern | A | ✅ Covered |
| 5 | Antenna types | Dipole; Marconi; Loop | A | ✅ Covered |
| 6 | Transmission lines and coax | Antennas — Transmission Lines; Installation — Transmission Lines | A | ✅ Covered |
| 7 | VOR | Radio Navigation — VOR (incl. VOT and accuracy checks) | A · L3 | ✅ Covered |
| 8 | ADF and the RMI | Radio Navigation — ADF; Radio Magnetic Indicator | A | ✅ Covered |
| 9 | ILS | Radio Navigation — ILS: localizer, glideslope, compass locators, marker beacons | A · L3 | ✅ Covered |
| 10 | DME | Radio Navigation — DME | A | ✅ Covered |
| 11 | RNAV | Radio Navigation — RNAV (phantom waypoints) | A | ✅ Covered |
| 12 | LORAN | Radio Navigation — LORAN | A | ✅ Covered (historical — US support ceased) |
| 13 | GPS / GNSS and WAAS | Radio Navigation — GPS; WAAS | A · L3 | ✅ Covered (GPS/WAAS only — F-4) |
| 14 | INS / IRS | Radio Navigation — Inertial Systems | A | ✅ Covered (navigation role; FMS depth is V05) |
| 15 | ACARS datalink | Radio Navigation — ACARS | A | ✅ Covered (awareness) |
| 16 | Installing comm/nav equipment | Installation of Communication & Navigation Equipment (approval classes, considerations, cooling, vibration) | A | ✅ Covered |
| 17 | Reducing radio interference | Reducing Radio Interference — shielding, isolation, bonding, static discharge wicks | A · L3 | ✅ Covered |
| 18 | Antenna system installation | Installation of Aircraft Antenna Systems; Transmission Lines (installation practice) | A | ✅ Covered |

**Boundaries — in Chapter 11 but NOT in this sheet (flagged, not taught):**
- **Fundamentals of Electronics** (vacuum tubes, semiconductors, amplifiers, oscillators, digital logic) — the chapter's first half; it feeds **V04** (avionics systems/displays/data buses), **C10** and the **D-TC02** depth sheet. This sheet starts where the chapter turns to radio.
- **Transponder, TCAS, ADS-B, radio altimeter, weather radar, lightning detection** — Chapter 11 blocks routed by the listing to **V03** (surveillance & protection).
- **ELT and the flight recorders** — Chapter 11 blocks routed to **V06** (emergency & recording).
- **Autopilot / flight director / FMS operation** — Chapter 10's domain, routed to **V05**; this sheet teaches the navigation signals those systems consume (VOR, ILS, DME, GNSS), not the autoflight that flies them.

---

## 2. The concepts

<details>
<summary><strong>2.1 Radio waves and propagation — ground waves, sky waves, space waves</strong></summary>

A radio signal is an **electromagnetic (EM) wave** — combined electric and magnetic energy radiating from a transmitting antenna — travelling at the speed of light, **186,000 miles per second**. A wave is described by its **wavelength** (the distance of one complete cycle) and its **frequency** (cycles per second, in hertz). The two are inversely proportional: **the higher the frequency, the shorter the wavelength**.

How a wave travels decides which aircraft systems can use it:

- **Ground waves** follow the curvature of the Earth. They dominate the **VLF, LF and MF** bands and are what **ADF/NDB** and **LORAN** reception relies on.
- **Sky waves** travel up to the **ionosphere** — a layer of electrically charged particles from about 40 miles up — and are **refracted (bent) back to Earth**, landing hundreds or thousands of miles away. **HF** signals (the chapter gives 2 MHz to approximately 25 MHz) travel this way, which is why **transoceanic aircraft use HF radio** for long-distance communication beyond line-of-sight.
- **Space waves** travel in a straight line and are **not** returned by the ionosphere: the **VHF, UHF and SHF** bands are **line-of-sight only**. VHF communication, VOR, ILS, DME, transponder and GPS all live inside this limit — range ends at the radio horizon.

The chapter's aviation band table (Figure 11-75) places the systems of this sheet: NDBs 190–535 kHz · ADF 200–1600 kHz · LORAN-C 100 kHz · HF comm 2–30 MHz (figure) · marker beacons 75 MHz · VHF NAV (VOR) 108–118 MHz · VHF comm 118–137 MHz · glideslope 328–336 MHz · DME 960–1215 MHz (figure) · transponder 1030/1090 MHz · GPS 1.6 GHz · radar altimeter 4.3 GHz · weather radar 9.375 GHz.

**VHF communication** occupies **118.0–136.975 MHz** with **720 channels at 25 kHz spacing** (8.33 kHz channel spacing is used in Europe). VHF comm is **simplex**: both stations use the same frequency, so **only one party can transmit at a time** — the fact that shapes the transceiver in unit 2.3.

</details>

<details>
<summary><strong>2.2 Modulation — AM, FM, SSB and sidebands</strong></summary>

**Modulation** impresses the information (voice) onto a radio-frequency **carrier**. The chapter teaches three forms:

- **Amplitude modulation (AM)** varies the **amplitude** of the carrier with the voice signal; the frequency stays constant. AM is simple and is what **VHF communication** uses — but because the information lives in the amplitude, **static and electrical noise corrupt it** directly.
- **Frequency modulation (FM)** holds the amplitude constant and varies the **frequency**. Noise, which mostly disturbs amplitude, is largely rejected — FM gives **better noise performance** at the cost of **wider bandwidth**.
- **Single sideband (SSB)**: modulating a carrier produces the carrier plus two **sidebands** (upper and lower), and **each sideband contains all of the information**. SSB transmits **only one sideband** — using **half the bandwidth** and **less power** for the same information. Much **long-distance HF aviation communication is SSB**.

Two consequences the chapter states plainly: because sidebands spread energy either side of the carrier, **stations too close in frequency interfere through overlapping sidebands** — the reason channel spacing is regulated — and a receiver's job is to recover the sideband information, not the carrier.

</details>

<details>
<summary><strong>2.3 Transmitters, receivers and the transceiver</strong></summary>

A **transmitter** generates the carrier, modulates it with the information and feeds it to the antenna. A **receiver** collects the antenna signal, selects the wanted frequency, and recovers the information. The standard aircraft receiver is the **superheterodyne**: the incoming signal is **mixed** with a local oscillator to a fixed **intermediate frequency (IF)** — **10.8 MHz in VHF comm radios** — where it is amplified and filtered, then **detected** (demodulated) back to audio. Mixing to one fixed IF is what gives the receiver its selectivity and gain in a compact unit.

A **transceiver** combines transmitter and receiver in **one unit sharing circuitry and a single antenna**. In aviation VHF comm the transceiver works **simplex on one frequency**: pressing the **push-to-talk (PTT)** switches the unit to transmit and **blocks the receiver**; releasing it returns to receive. This **half-duplex** behaviour — talk or listen, never both — is a design fact, not a fault.

</details>

<details>
<summary><strong>2.4 Antenna fundamentals — length, polarization, pattern</strong></summary>

An **antenna** converts the transmitter's electrical energy into radiated EM waves, and the receiver's incoming waves back into electrical energy. Four ideas carry the whole subject:

- **Resonant length.** An antenna works best at its resonant length, the **half-wave**: **length in feet = 468 ÷ frequency in MHz**. A half-wave VHF comm antenna is roughly 3.96–3.44 ft across the band — too long for many airframes, which is why the quarter-wave Marconi (unit 2.5) exists.
- **Polarization** is the orientation of the wave's electric field, set by the antenna's orientation: a **vertical** antenna radiates a **vertically polarized** wave. **Transmitting and receiving antennas of the same polarization produce the strongest signal**; a mismatched (canted) installation compromises — it may still receive a weak signal rather than none, but never the full signal.
- **Directivity / field pattern**: antennas do not radiate equally in all directions. The pattern — where the energy goes, and where the nulls are — is a property of the antenna type (unit 2.5) and decides placement on the airframe.
- **The ground plane.** A quarter-wave antenna needs a conductive surface beneath it to act as the missing quarter-wave: on a metal aircraft the **skin itself** is the ground plane; on a non-metallic skin, **foil or wires under the skin** must be provided.

</details>

<details>
<summary><strong>2.5 Antenna types — dipole, Marconi, loop</strong></summary>

- **Dipole** — a **half-wave** antenna, usually mounted **horizontally**. The familiar **V-shaped VOR antenna** is a dipole form: each arm is a quarter-wave, the two arms making the half-wave total.
- **Marconi** — a **quarter-wave vertical** antenna working against a **ground plane** (unit 2.4). **Most aircraft VHF communication antennas are Marconi antennas, vertically polarized** — the short blade or whip on the fuselage.
- **Loop** — a directional receiving antenna. Its response is **maximum for a signal arriving in the plane of the loop** and falls to a **null for a signal broadside to it**. That sharp null is what the ADF (unit 2.8) steers to find a station's bearing.

Whatever the type, the installation rules are the same (unit 2.18): the antenna must be **electrically matched** to its transmitter/receiver, mounted in an **interference-free location** where signals transmit and receive optimally, and given the **same polarization as the ground station**.

</details>

<details>
<summary><strong>2.6 Transmission lines — coax, impedance matching, connectors</strong></summary>

The **transmission line** connects antenna to equipment — almost always **coaxial cable (coax)**: a **centre conductor**, a **dielectric** insulator, a **braided shield**, and a waterproof outer cover. The shield keeps the signal in and interference out.

The governing rule is **impedance matching**: for optimum performance **the impedance of the transmission line must equal the impedance of the antenna** (aircraft coax systems are built around **≈50 Ω**). Where a balanced antenna meets an unbalanced line, a **balun** in the connection provides the proper impedance match for efficient power transfer. A mismatch means power is not transferred efficiently — range and performance suffer.

Installation practice from the chapter: **pulse systems (transponder, DME) require transmission lines precise in length** — the critical length gives minimal attenuation; secure coax firmly along its whole length at intervals of **approximately 2 feet**; do **not** route or tie coax to other wire bundles; bend radius **at least 10 times the cable diameter**; connectors fitted per AC 43.13-1B Ch. 11 §17 (as cited by the chapter). And in maintenance, **loose cable connections and improper bonding are named causes of poor or inoperative avionics** (unit 2.18).

</details>

<details>
<summary><strong>2.7 VOR — bearing from phase difference</strong></summary>

The **VOR (VHF omnidirectional range)** is the VHF navigation backbone. The system is a **receiver, an indicator, a frequency selector and antennas**. It works in **108–117.95 MHz** with **50 kHz** channel separation, **line-of-sight** only.

The ground station radiates two signals: a **reference** signal (the same in all directions) and a **variable** signal (rotating). The airborne receiver measures the **phase difference** between them, and that difference **is the aircraft's bearing (radial) from the station** — the principle behind every VOR question.

In the cockpit: the **CDI (course deviation indicator)** needle shows deviation from the course selected on the **OBS (omni bearing selector)**, each graduation worth **2°**; the **TO/FROM indicator** tells whether the selected course takes the aircraft toward or away from the station; a **NAV warning flag** appears when the signal is weak or interrupted. The **RMI** presentation is covered in unit 2.8.

Checks the chapter prescribes: with a **VOT** test signal, tune **108.0 MHz**, set the OBS to **0° FROM** (or 180° TO) and the RMI to **180°** — the indicated error **must not exceed ±4°**; comparing two independent VOR systems against each other, the tolerance is likewise **±4°**. Note the shared hardware: **VOR and ILS receivers are the same unit** — tuning a localizer uses the VOR receiver, with the VOR circuitry inactive.

</details>

<details>
<summary><strong>2.8 ADF and the RMI — the loop, the sense antenna, and two pointers</strong></summary>

The **ADF (automatic direction finder)** receives **nondirectional beacons (NDBs)** in the **LF band, 190–535 kHz** (the receiver tunes wider, into the MF band, and can use AM broadcast stations). It finds the station's bearing with the **loop antenna** (unit 2.5): rotating the loop to its **null** points at the station.

The loop alone has a problem — it nulls twice, 180° apart, so it cannot tell **to** from **from**. The **sense antenna**, an omnidirectional antenna, combines its signal with the loop's so that only **one null** survives, **removing the to/from ambiguity**. Selecting **ANT mode** uses the sense antenna alone (best audio reception, no bearing). A **BFO (beat frequency oscillator)** makes unmodulated (carrier-only) NDB transmissions audible. Modern ADFs use **two fixed ferrite loops at 90°** to each other with a **goniometer** doing the "rotation" electrically. Because the bearing is measured against the airframe, **alignment of the ADF antenna system with the fuselage axis is critical** at installation and calibration.

The **RMI (radio magnetic indicator)** combines three instruments in one dial: a **compass card slaved to the magnetic compass (via the flux gate)**, so the card always shows magnetic heading, plus two bearing pointers — the **solid (single) pointer shows the VOR bearing TO the station**, and the **double (hollow) pointer shows the ADF bearing**. Pushbuttons on some units let either pointer be switched between VOR and ADF sources.

</details>

<details>
<summary><strong>2.9 ILS — localizer, glideslope, compass locators, marker beacons</strong></summary>

The **ILS (instrument landing system)** gives precision lateral and vertical guidance to a runway from three radio systems plus markers:

- **Localizer (lateral).** VHF, **108–111.95 MHz, odd frequencies only** (the bottom of the VOR band, shared with VOR — unit 2.7), **horizontally polarized**. The antenna sits **beyond the far end of the runway** and radiates a field about **2½° wide** (≈1,500 ft wide at 5 miles, tapering to runway width at the threshold). One side is modulated at **90 Hz**, the other at **150 Hz** (⚑ the chapter misprints this once as "150 MHz" — F-2); the receiver compares the two tones to place the aircraft left or right of centreline.
- **Glideslope (vertical).** UHF, **329.3–335.0 MHz** (the chapter text), **paired with — and automatically tuned by — the localizer frequency**. The antenna stands **about 1,000 ft from the threshold, off to the side of the runway**, radiating a beam about **3°** above horizontal, also using **90/150 Hz** tones, **horizontally polarized**.
- **Compass locators.** Low-power NDBs placed at the marker sites and received on the **ADF**: the **outer locator**, 4–7 miles out, transmits the **first two letters** of the ILS identifier; the **middle locator**, about 3,500 ft out, transmits the **last two letters**.
- **Marker beacons.** **75 MHz** transmitters radiating a **narrow fan straight up**, marking distance along the approach: **outer marker — 400 Hz dashes, blue light; middle marker — 1300 Hz dots-and-dashes, amber light; inner marker — 3000 Hz dots, white light**.

An **ILS test unit** generates localizer, glideslope and marker signals for ground checking the airborne installation.

</details>

<details>
<summary><strong>2.10 DME — distance from pulse timing</strong></summary>

The **DME (distance measuring equipment)** measures distance by **timing pulses**. The airborne unit — a **transceiver, a display, and a small blade antenna under the fuselage** — sends out **interrogation pulse pairs**; the ground station replies with pulse pairs of its own; the airborne unit measures the **elapsed time** between interrogation and reply and converts it to distance in **nautical miles**.

Three exam-critical properties: the distance is **slant range** — the straight line from aircraft to station, not the distance over the ground (some modern units compute ground distance, but the raw measurement is slant); the DME frequency is **paired with the co-located VOR or localizer frequency and tunes automatically** when the NAV frequency is selected (DME works in the UHF band, **962–1213 MHz**); and **DME HOLD** lets the crew keep the DME locked to one station while retuning the VOR to another. The display also derives **groundspeed and time-to-station** from the changing range.

</details>

<details>
<summary><strong>2.11 RNAV — waypoints and phantom waypoints</strong></summary>

**RNAV (area navigation)** frees the route from station-to-station airways: the aircraft navigates to **waypoints** — defined positions that need not sit on a ground station. In **VOR-based RNAV**, a **course-line computer** creates a **phantom waypoint** from a **radial/distance pair** — a VOR radial plus a DME distance (written, for example, **200/25**: the 200° radial at 25 NM) — and the navigation displays treat the phantom point exactly like a real station. RNAV is a method, not one box: **GPS, LORAN, INS and the FMS** are all RNAV bases (units 2.12–2.14).

</details>

<details>
<summary><strong>2.12 LORAN — hyperbolic fixing at 100 kHz</strong></summary>

**LORAN-C** works at **100 kHz** (a ground-wave LF system, unit 2.1). Stations transmit in **chains** — one **master** and several **secondary** stations. The receiver measures the **time difference** between the master's pulse and each secondary's pulse; each time difference defines a **hyperbola** of possible positions, and crossing hyperbolas give the fix. LORAN was a genuine long-range RNAV base — but the chapter records that **support for LORAN ceased in the United States**, GPS having made it redundant at its expense. It remains in the sheet because the workbook teaches it and the syllabus anchors still name it; treat it as **historical awareness**, not a living system.

</details>

<details>
<summary><strong>2.13 GPS / GNSS and WAAS — position from satellite timing</strong></summary>

**GPS** (the US NAVSTAR system — the workbook's GNSS content, F-4) has three segments: the **space segment** (satellites), the **control segment** (ground monitoring) and the **user segment** (the aircraft receivers — the only segment a technician services). The constellation is **24 satellites (21 active + 3 spares)** in **6 orbital planes**, about **12,625 miles** up, arranged so that **at least 4 satellites are in view at least 15° above the horizon** anywhere on Earth (typically 5–8 are visible).

Each satellite broadcasts its position and a precise time signal on **L1, 1575.42 MHz** (the civil signal) and **L2, 1227.60 MHz** (military). The receiver ranges to each satellite by **time of arrival**: **3 satellites give a 2D fix** (latitude/longitude), and a **4th satellite adds altitude — a 3D fix** — and resolves the receiver's clock error. System accuracy is about **20 m horizontal**.

**WAAS (Wide Area Augmentation System)** sharpens GPS for precision approaches: about **25 surveyed ground reference stations** measure the GPS errors, **master stations** compute corrections, and **geostationary satellites** broadcast those corrections to WAAS receivers. Accuracy improves to **7.6 m**, with position errors reduced to the **1–3 m** range — enough for **precision (LPV) approaches with no ground-based approach equipment at the airport**.

</details>

<details>
<summary><strong>2.14 INS / IRS — navigation that carries its own reference</strong></summary>

An **inertial system** is **self-contained**: it needs no radio signal at all. **Accelerometers** sense the aircraft's accelerations from a **known starting point** entered at **initialization**, and the system integrates them continuously into position. Accuracy drifts with time — an error of **less than 1 mile after 1 hour** is achievable. The classic INS used mechanical gyros; the modern **IRS** uses **ring laser gyros** with **no moving parts**. The two worlds meet in the panel: **GPS can initialize and correct the IRS**, and the IRS carries the navigation through any GPS interruption (FMS integration itself is V05's ground).

</details>

<details>
<summary><strong>2.15 ACARS — the datalink to the airline</strong></summary>

**ACARS** is a **two-way datalink** between an airliner and its **airline's ground facilities**: operational and maintenance messages flow down, dispatch and weather information flows up, and replies can be **printed in the cockpit** for the crew. For the technician it is part of the comm/nav installation landscape — another radio system with its own antenna and interfaces — taught here at awareness depth, as the workbook presents it.

</details>

<details>
<summary><strong>2.16 Installing comm/nav equipment — approval, placement, cooling, vibration</strong></summary>

New avionics may only be installed airworthy: the equipment must be a **TSO'd device approved for the aircraft**. Adding equipment **already approved by the airframe manufacturer** is a **minor alteration**, which a certificated airframe technician may perform and return to service. Equipment **not on the aircraft's approved equipment list** is a **major alteration**: it requires **FAA Form 337** and an **inspection authorization (IA)** holder's approval for return to service. Most such installations are performed under an **STC**, whose instructions are the approved data and must be followed; a device with no STC for the model needs a **field approval** plus Form 337.

Planning factors the chapter lists: **space, size and weight, previously accomplished alterations, and the added power consumption** against the aircraft's maximum continuous electrical load — plus access for inspection, maintenance and exchange. Mechanical rules: mount in the area the manufacturer or STC designates; **never cut a panel that is primary structure**; support heavy panel units to structure; secure all mounting bolts with **locking devices**; keep clearance against vibration, chafing and landing shock; keep avionics and wiring away from **combustible fluids** (baffles/shrouds where separation is impractical).

**Cooling and moisture:** heat seriously limits avionics performance and life — installations must **dissipate heat readily** (blower or baffled ram air), and ducted outside air must be baffled so **water cannot reach the electronics**. **Vibration:** avionics are normally **shock mounted**; mounts must suit the equipment weight and the expected frequency range, with sway clearance; inspect mounts for **deterioration, stiffness/resiliency and overall rigidity**. Because shock-mount material is an electrical insulator, **every shock-mounted unit must be bonded across the mount to structure** with a tinned copper braid (unit 2.17).

</details>

<details>
<summary><strong>2.17 Reducing radio interference — shielding, isolation, bonding, static wicks</strong></summary>

**Suppression of unwanted electromagnetic fields and electrostatic interference is essential on all aircraft**: in comm radios it is heard as **noise**; elsewhere it can disturb operation, and a large static discharge can **permanently damage solid-state microelectronics**. Named interference sources: **rotating electrical devices, switching devices, ignition systems, propeller control systems, AC power lines and voltage regulators**. Four countermeasures:

- **Shielding.** Braided conductive shielding over wires and ignition leads **guides unwanted RF current to ground** instead of letting it radiate — the energy is carried away, not broadcast.
- **Isolation.** Separate the noise source from the affected input circuits — sometimes **moving an antenna lead-in wire a few inches** eliminates receiver noise entirely; where shielding and isolation fail, fit a **filter** in the input circuit.
- **Bonding.** Bonding is the electrical connection between the aircraft's metallic parts that **prevents variable resistance in the airframe** (intermittent contact from vibration or moving control surfaces generates noise) and provides a **low-impedance ground return** that minimizes static interference. Practice: jumpers **as short as possible**, finishes removed for **metal-to-metal contact**, resistance **not exceeding 0.003 Ω** (0.01 Ω is satisfactory for a jumper used only against RF noise). Shock-mounted units are bonded across their mounts (unit 2.16).
- **Static discharge wicks.** In flight the airframe charges with **precipitation static**, whose **corona discharge** pulses produce radio-frequency noise. **Static dischargers (wicks)** on the **trailing edges of control surfaces, wingtips and the vertical stabilizer** discharge that static at points a critical distance from the antennas, where the discharge does not couple into them. Check them periodically: mount-to-airframe resistance **not exceeding 0.1 Ω**.

</details>

<details>
<summary><strong>2.18 Antenna installation and maintenance — where the workmanship shows</strong></summary>

The chapter's antenna-installation sequence for a typical rigid antenna: template on the **fore-and-aft centreline**; drill mounting and cable holes; fit a **reinforcing doubler** of sufficient thickness; mount the antenna **drawn tight against its gasket** (or seal the base with a suitable sealer such as zinc chromate paste) so moisture stays out. Transmission-line practice is in unit 2.6.

The maintenance doctrine is blunt: **many avionics troubles are attributed to careless oversights during equipment replacement** — the chapter's list is **loose cable connections, switched cable terminations, improper bonding, worn shock mounts, improper safety wiring, and failure to perform an operational check after installation**. Detailed servicing lives in the manufacturer's manuals and the aircraft maintenance manual; the operational check after any installation or replacement is not optional.

</details>

---

## 3. Formulas, values and relations

| Relation / value | Statement | Trap |
|---|---|---|
| Speed of a radio wave | 186,000 miles per second (speed of light) | Frequency ↑ ⇒ wavelength ↓ — inverse, never direct |
| Half-wave antenna length | **length (ft) = 468 ÷ f (MHz)** | The formula gives the **half**-wave; a Marconi uses **half of that** (quarter-wave) against a ground plane |
| VHF comm band | 118.0–136.975 MHz · 720 channels · 25 kHz spacing (8.33 kHz in Europe) · simplex | Simplex = same frequency both ways, one talker at a time — not a defect |
| Superheterodyne IF | 10.8 MHz (VHF comm radios) | The IF is fixed; tuning changes the mixer oscillator, not the IF |
| VOR band / spacing | 108–117.95 MHz · 50 kHz | The localizer shares 108–111.95 MHz with VOR — odd frequencies only |
| VOR bearing | phase difference, reference vs variable signal | CDI graduations are **2°** each; the OBS selects the course, the station provides the radial |
| VOR accuracy check | VOT 108.0 MHz → 0° FROM / 180° TO, RMI 180°; tolerance **±4°** (dual-system comparison also ±4°) | Any answer looser than ±4° is wrong |
| ADF / NDB band | NDB 190–535 kHz; loop null + sense antenna | Loop alone nulls twice — the **sense antenna** removes the to/from ambiguity |
| RMI pointers | solid pointer = VOR TO bearing; double pointer = ADF bearing; card slaved by flux gate | The card shows **magnetic heading**, not the bearing — the pointers ride on it |
| Localizer | 108–111.95 MHz, odd only · horizontal polarization · antenna beyond the far end · field ≈2½° wide · 90 Hz / **150 Hz** | Chapter misprint "150 MHz" (F-2) — the tones are both in **Hz** |
| Glideslope | 329.3–335.0 MHz · paired/auto-tuned with the localizer · ≈3° path · antenna ≈1,000 ft from threshold, to the side | GS is UHF and never tuned separately |
| Marker beacons | 75 MHz · outer 400 Hz dashes/blue · middle 1300 Hz dots-dashes/amber · inner 3000 Hz dots/white | Compass locators are NDBs read on the **ADF** — not on the marker receiver |
| DME | UHF 962–1213 MHz · interrogation/reply pulse-pair timing → **slant range** NM · paired with VOR/LOC · DME HOLD | Slant range ≠ ground distance; at altitude overhead the station, DME reads altitude, not zero |
| GPS | 24 satellites (21 + 3 spares) · 6 planes · 12,625 mi · L1 1575.42 MHz civil / L2 1227.60 MHz military · ≥4 in view ≥15° above horizon | 3 satellites = 2D only; the **4th** adds altitude (3D) |
| WAAS | ≈25 ground stations → master stations → GEO satellites · accuracy 7.6 m (errors 1–3 m) | WAAS corrections arrive by **satellite**, enabling LPV approaches with no ground approach aid |
| Bonding resistance | ≤ **0.003 Ω** (0.01 Ω acceptable for RF-noise-only jumpers) | Finishes must be removed — paint under a jumper defeats it |
| Static wick check | mount-to-airframe ≤ **0.1 Ω** | Wicks discharge **precipitation static** at points away from antennas — they are not lightning protection |
| Coax installation | secure ≈ every 2 ft · bend radius ≥ 10× cable diameter · not tied to other bundles | Pulse systems (DME, transponder) need **precise line length** |

---

## 4. Summary — one fact per line

- Radio waves are EM energy at 186,000 mi/s; higher frequency means shorter wavelength.
- Ground waves (VLF/LF/MF) follow the Earth — ADF and LORAN live there.
- HF sky waves refract off the ionosphere — that is how HF crosses oceans.
- VHF/UHF/SHF space waves are line-of-sight only — the radio horizon limits VOR, ILS, DME and VHF comm.
- VHF comm: 118.0–136.975 MHz, 720 channels, 25 kHz spacing, simplex.
- AM varies amplitude and suffers static; FM varies frequency and rejects noise; SSB sends one sideband at half the bandwidth and less power.
- The superheterodyne receiver mixes to a fixed IF — 10.8 MHz in VHF comm.
- A transceiver shares circuitry and antenna; PTT transmits and blocks the receiver — half-duplex.
- Half-wave length (ft) = 468 ÷ f (MHz).
- Same polarization at both ends gives the strongest signal.
- Most VHF comm antennas are Marconi: quarter-wave vertical over a ground plane.
- A dipole is a half-wave, usually horizontal; the VOR V-antenna's arms are quarter-waves.
- The loop nulls broadside and peaks in its plane — the ADF steers that null.
- Coax = centre conductor, dielectric, braided shield, cover; line impedance must equal antenna impedance (≈50 Ω systems); a balun matches balanced to unbalanced.
- VOR: 108–117.95 MHz; bearing = phase difference between reference and variable signals.
- CDI graduations are 2°; TO/FROM shows sense along the selected course; NAV flag means weak/interrupted signal.
- VOT check: 108.0 MHz, 0° FROM, RMI 180°, error ≤ ±4°.
- ADF: NDBs 190–535 kHz; the sense antenna kills the loop's second null; ANT mode is sense-only; BFO makes carrier-only NDBs audible.
- RMI: flux-gate-slaved card; solid pointer VOR TO, double pointer ADF.
- Localizer: 108–111.95 MHz odd only, horizontal, 90/150 Hz, antenna beyond the far end, ≈2½° wide.
- Glideslope: 329.3–335.0 MHz, auto-paired, ≈3°, antenna ≈1,000 ft from threshold to the side.
- Compass locators are ADF-read NDBs: outer = first two identifier letters, middle = last two.
- Markers: 75 MHz — outer 400 Hz/blue, middle 1300 Hz/amber, inner 3000 Hz/white.
- DME: pulse-pair timing → slant range in NM; UHF 962–1213 MHz; auto-paired with VOR/LOC; HOLD keeps the DME while the VOR retunes.
- RNAV: waypoints anywhere; a VOR phantom waypoint is a radial/distance pair (200/25).
- LORAN-C: 100 kHz, master/secondary chains, time-difference hyperbolas; US support ceased.
- GPS: 24 satellites, 6 planes, 12,625 mi; L1 1575.42 MHz civil; 3 satellites 2D, 4 satellites 3D; ≈20 m accuracy.
- WAAS: ≈25 ground stations, master stations, GEO broadcast; 7.6 m accuracy; LPV approaches without ground aids.
- INS/IRS: accelerometers from a known start; self-contained; ring laser gyros in modern IRS; GPS can initialize/correct it.
- ACARS: two-way datalink, airliner ↔ airline ground facilities; replies can be printed for the crew.
- New avionics: TSO'd and approved; manufacturer-approved additions are minor alterations; anything off the approved list is a major alteration — Form 337 and an IA.
- Shock-mounted units must be bonded across the mount — the mount material insulates.
- Interference sources: rotating and switching devices, ignition, prop control, AC lines, voltage regulators.
- Countermeasures: shielding (guides RF current to ground), isolation (separation, then filters), bonding (≤0.003 Ω), static wicks (≤0.1 Ω, trailing edges/wingtips/stabilizer).
- Antenna installation: centreline template, doubler, tight gasket/sealer; coax secured ≈2 ft, bend ≥10× diameter, never bundled with other wiring.
- Most avionics troubles after replacement are workmanship: loose connections, switched terminations, improper bonding, worn mounts, missed operational checks.

---

## 5. Application & exam traps

1. **The 121.5 / 243.0 pair.** 121.5 MHz is the civil emergency frequency (the chapter's ELT block: "121.5 MHz is still an emergency frequency"); **243.0 MHz "has long been the military emergency frequency"** — the bank tests them as a pair; swapping them is the classic error.
2. **Sidetone is AC doctrine, not chapter doctrine.** The post-installation comm check — "check system(s) for **side tone, clarity of transmission**, squelch…" — is AC 43.13-1B ¶12-10 verbatim. The chapter demands the operational check; the AC names its contents. (The confrontation verifies the AF-290 items against the paragraphs they cite.)
3. **"SWR" is course vocabulary.** The chapter teaches impedance matching — line impedance equal to antenna impedance, balun, ≈50 Ω — without ever naming standing-wave ratio or reflected power. Know the doctrine; recognize the term as the same doctrine in course dress.
4. **Slant range.** Any DME item offering "ground distance" as the raw measurement is bait: the timer measures the slant line (modern units may *compute* ground distance — the measurement is slant).
5. **The shared band.** VOR and localizer overlap at 108–111.95 MHz: localizers take the **odd** frequencies; a VOR receiver tunes both, and on a localizer the VOR circuitry is inactive.
6. **Loop vs sense.** "Which antenna removes the ADF ambiguity?" — the **sense** antenna. "Which finds the bearing?" — the **loop** (null). Items swap the roles.
7. **Marconi needs its ground plane.** On composite skin the foil/wire ground plane must be provided — a quarter-wave antenna screwed to fibreglass with no ground plane is the installation trap.
8. **Bonding numbers.** 0.003 Ω for bonding jumpers (0.01 Ω RF-only), 0.1 Ω for static-wick mounts and antenna base-to-skin checks (AC ¶12-9). Three numbers, three different checks — do not merge them.
9. **Noise mechanisms have addresses.** Broadband noise tracking engine RPM points at **bonding, grounding and shielding** (interference block, unit 2.17) — not at the receiver. Conversely, receiver-internal terms (noise figure, desensitization) are **not in this workbook** — see the confrontation's SEM LASTRO register before trusting any sheet that teaches them from Ch. 11.
10. **LORAN is closed.** A present-tense LORAN item ("LORAN provides…") is testing whether you know US support **ceased**; the hyperbolic method remains the historical fact.

---

## 6. Complements by agency

**TC (Transport Canada).** TC Avionics E topics **24.0–28.0** are this sheet's curriculum anchor in the listing (TP 14038E study-and-reference guide). The confronted TC-anchor sets (AV-24x, AF-290) are all draft (F-1); their references point to TP 14038E topic 24.1 and to the FAA sources verified here. TC's own acceptable-methods detail for the checks in §5 (VOR ±4°, comm operational checks) follows the same doctrine as the AC paragraphs below; no separate TC text was imported for this sheet.

**FAA.** Beyond the workbook, the acceptable-methods layer the bank itself cites — verified verbatim for this sheet (AC 43.13-1B): **¶12-9** inspection of avionics systems — bonding on the order of **0.003 Ω**, antenna inspection including **antenna base-to-skin bonding ≤ 0.1 Ω**, test equipment (**1502B metallic time domain reflectometer; thruline wattmeter**) for antenna/coax evaluation, radio function check by requesting a radio check, NAV check by OBS needle swing and TO/FROM movement; **¶12-10** communication systems — check for **side tone, clarity of transmission, squelch**, headphones/speakers/hand microphone; **¶12-11** VOR — display of deviation indicator + TO/FROM indicator, operational check per AIM 1-1-4 and 14 CFR 91.171; **¶12-12** DME — paired-pulse interrogation/reply, timing to distance, **962–1213 MHz**, antenna bonding/corrosion checks; **¶12-13** ADF checks (LOOP and sense modes, BFO); **¶12-14** ILS components; **Ch. 11 ¶11-194** — antennas in lightning strike zones need a means to **safely transfer lightning currents to the airframe**, usually provided by the mounting bolts. Transponder/altitude tests (14 CFR 91.411/91.413) belong to V03.

**ANAC.** The listing anchors this sheet to **ANAC AVI.06** (aviônicos — comunicação e navegação). The confronted AME bank carries no ANAC-anchor items for V02, and no RBAC/IS text was imported; the anchor is recorded as the listing states it, at awareness of scope only.

**EASA.** No badge: Part-66 Appendix I was not imported, so neither scope nor depth is demonstrated for EASA (Module 13 territory by analogy only — analogy is not a badge).

---

## 7. References & traceability

- **Fonte workbook:** FAA-H-8083-31B *AMT Airframe Vol. 2* (2023), Chapter 11 — "Aircraft Communication and Navigation Systems": Radio Communication (types of radio waves; AM; FM; single sideband); Transmitters and Receivers; Transceivers; Antennas (length; polarization/directivity/field pattern; dipole; Marconi; loop; transmission lines); Radio Navigation (VOR; ADF; RMI; ILS — localizer, glideslope, compass locators, marker beacons; DME; RNAV; LORAN; GPS; WAAS; INS/IRS; ACARS); Installation of Communication & Navigation Equipment; Reducing Radio Interference (shielding; isolation; bonding; static discharge wicks); Installation of Aircraft Antenna Systems; Transmission Lines; Maintenance Procedures. Local copy: `~/workspace/hangar101/editorial-content/references/FAA-H-8083-31B_AMT-Airframe_2023.pdf`.
- **Co-source (verified verbatim where the bank cites it):** AC 43.13-1B Ch. 12, ¶¶12-9, 12-10, 12-11, 12-12, 12-13, 12-14; Ch. 11, ¶11-194. Local copy: `~/workspace/hangar101/fontes/AC-43.13-1B.pdf`.
- **Citation standard (owner, Dec 1, 2026):** document + chapter + section + paragraph — **no page numbers** anywhere in this sheet or in the bank references it supports.
- **Three-review gate:**
  - *Fidelity review* — **PASS WITH FLAGS.** Every taught fact traced to the chapter sections above (read in full for the comm/nav span); F-2 (the chapter's "150 MHz" misprint — sheet teaches 150 Hz and flags it), F-3 (figure-vs-text band variances recorded, text values taught), F-4 (GNSS = GPS/WAAS in the source; other constellations absent and not filled). Absences verified by full-text search before any SEM LASTRO call in the confrontation: *standing wave/SWR, noise figure, mutual coupling, multipath, desensitization/intermodulation, overmodulation, sidetone, TDR/wattmeter* — none of these terms appears in Ch. 11.
  - *Curricular review* — **PASS WITH FLAGS.** Scope = listing §4.1/§6.2 V02 exactly (antennas, VOR, DME, ILS, GNSS + the chapter's comm/nav span); depth A/A/A · L2–3 as listed; F-1 (TC anchor sets all draft). EASA withheld; ANAC anchor as listed, no imported text.
  - *Examiner review* — **PASS.** Unicity spot-checks against the confronted bank: each keyed fact in §2/§4 is the only reading the chapter supports (VOR phase difference; DME slant timing; Marconi quarter-wave vertical; RMI pointer split; 121.5/243.0 pairing); the five SEM LASTRO scenario items are named in §5 trap 9 so no student mistakes their mechanisms for chapter doctrine.
- **Bank traceability:** `producao/confronto-communication-navigation.md` — 27 items confronted with verdicts (22 CONFERE · 0 DIVERGE · 5 SEM LASTRO), 27 proposed [V02] sheetIds; routine candidates D-V02-01 (reference reattributions) and D-V02-02 (SEM LASTRO pattern ×5); **no CONTENT dossier in this wave**. Captures routed to V03 (×8), V05 (×10) and V06 (×6) assessed without V02 verdicts; the E3 comm/nav drafts programme (60 items) registered for its own phase.
