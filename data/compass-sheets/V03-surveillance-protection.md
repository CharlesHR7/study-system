# V03 — Surveillance & Protection: Radar, Transponder, TCAS, GPWS, Radio Altimeter

**Layer 1 — Avionics · Class B · Depth A/A/A · L2–3**
Curriculum anchors: **TC Avionics E · FAA AMA · ANAC AVI.04/06**

> **Fonte workbook:** FAA-H-8083-31B *AMT Airframe Vol. 2* (2023), **Chapter 11 — Aircraft Communication and Navigation Systems**, the chapter's surveillance and protection span: "Radar Beacon Transponder", "Transponder Tests & Inspections", "Altitude Encoders", "Collision Avoidance Systems", "Traffic Collision Avoidance Systems (TCAS)", "ADS-B", "Radio Altimeter", "Weather Radar" (on-board radar, lightning detection, satellite/uplink weather). Co-source where the bank items themselves cite it: AC 43.13-1B Ch. 12, ¶12-20 (transponders), ¶12-25 (weather radar), ¶12-26 (radome inspection) — verified verbatim in the confrontation. Chapter 11 is shared: its comm/nav span feeds V02, its electronics/digital blocks feed V04/C10/D-TC02, and its ELT/recorder blocks feed V06 — those blocks are **flagged as boundaries, not taught here** (see §1).

> 📖 **Read the original:** this sheet is a study summary, not a substitute for the manual. The full text is in the Hangar 101 **Library** — FAA-H-8083-31B, Chapter 11. Exam answers and shop decisions come from the manual and the aircraft documentation, never from this page alone.

**Badges:** TC · FAA · ANAC — EASA badge withheld (Part-66 Appendix I not imported; no EASA scope/depth demonstrated for this sheet).

> ⚑ **Gate flags carried by this sheet:**
> - **F-1 (curricular):** the TC anchor question sets confronted for V03 (the AV-24x family in `data/e/e-rating/24.json` and AF-290/AF-280 in `data/m/airframe/`) are **all draft** in the bank; the verdicts in the confrontation rest on the workbook and on the AC paragraphs the items themselves cite.
> - **F-2 (scope — the GPWS gap):** the listing names **GPWS** in this sheet's title, but the workbook gives GPWS exactly **one sentence** — large aircraft may feed radio altimeter information into a GPWS that aurally alerts the crew to dangerous proximity to the terrain below. The GPWS **mode structure** (Modes 1–7), EGPWS and TAWS are **absent from the chapter** (verified by full-text search: *GPWS* 1 occurrence; *EGPWS*, *TAWS*, *Mode 5*, *pull up* 0 occurrences). This sheet teaches the one sentence the source has and flags the rest as a gap — it does not teach GPWS modes from memory (fidelity law). The bank's one GPWS item (AV-248-001) is SEM LASTRO in the confrontation (D-V03-01).
> - **F-3 (scope):** the chapter's weather-radar span covers three things the flight deck calls "weather radar" — the on-board radar, lightning detectors, and satellite/uplink weather. All three are taught here at the depth the chapter gives them; the third is awareness depth in the source itself.

---

## 1. Topic map — what this sheet covers, and where it stops

| # | Unit | Workbook section (FAA-H-8083-31B Ch. 11) | Depth | Status |
|---|------|--------------------------------------------|-------|--------|
| 1 | Primary radar and the PPI | Radar Beacon Transponder (primary radar passage) | A | ✅ Covered |
| 2 | SSR and the radar beacon transponder: Mode 3/A, codes, IDENT | Radar Beacon Transponder | A · L3 | ✅ Covered |
| 3 | Altitude reporting: Mode C and the altitude encoder | Radar Beacon Transponder; Altitude Encoders | A · L3 | ✅ Covered |
| 4 | Mode S: unique identity, monopulse, selective interrogation | Radar Beacon Transponder (Mode S passage) | A | ✅ Covered |
| 5 | Transponder codes and ground-operation discipline | Transponder Tests & Inspections (ground-operation passage) | A | ✅ Covered |
| 6 | Transponder tests & inspections | Transponder Tests & Inspections; AC 43.13-1B ¶12-20 (co-source) | A | ✅ Covered |
| 7 | TCAS I: traffic advisories for GA and regional aircraft | Traffic Collision Avoidance Systems (TCAS) | A | ✅ Covered |
| 8 | TCAS II: resolution advisories, vertical only | Traffic Collision Avoidance Systems (TCAS) | A · L3 | ✅ Covered |
| 9 | The TCAS blind spot: no transponder, no protection | Traffic Collision Avoidance Systems (TCAS) | A | ✅ Covered |
| 10 | ADS-B OUT: broadcast position on 1090 ES / 978 UAT | ADS-B | A · L3 | ✅ Covered |
| 11 | ADS-B IN: TIS-B, FIS-B and ADS-B test units | ADS-B | A | ✅ Covered |
| 12 | Radio altimeter: height above terrain below 2,500 ft | Radio Altimeter | A · L3 | ✅ Covered |
| 13 | GPWS as a radio-altimeter consumer — and the workbook gap | Radio Altimeter (final passage) | R | ⚠️ Source-thin — see F-2 |
| 14 | Weather radar: what it sees — precipitation returns and the colour scale | Weather Radar | A · L3 | ✅ Covered |
| 15 | Weather radar: what it cannot see — dry turbulence, hail, windshear | Weather Radar | A | ✅ Covered |
| 16 | Weather radar operation and ground safety | Weather Radar; AC 43.13-1B ¶12-25 (co-source) | A · L3 | ✅ Covered |
| 17 | The radome: the radar's window | Weather Radar (radome passage); AC 43.13-1B ¶12-26 (co-source) | A | ✅ Covered |
| 18 | Lightning detection (Stormscope) | Weather Radar (lightning-detection passage) | A | ✅ Covered |
| 19 | Satellite and uplink weather — the third "weather radar" | Weather Radar (third-type passage); ADS-B (FIS-B) | R | ✅ Covered (awareness — the source's own depth) |

**Boundaries — in Chapter 11 but NOT in this sheet (flagged, not taught):**
- **Radio communication, antennas, VOR/DME/ILS/GNSS, installation and interference** — the chapter's comm/nav span, routed by the listing to **V02**; this sheet starts where the chapter turns to surveillance.
- **Fundamentals of Electronics and digital/displays blocks** — routed to **V04** (and C10/D-TC02).
- **ELT and the flight recorders** — Chapter 11 blocks routed to **V06** (emergency & recording).
- **Autoland and the autoflight use of radio altitude** — the consuming system is Chapter 10's domain, routed to **V05**; this sheet teaches the radio altimeter itself, not the autoflight that lands with it.
- **GPWS modes, EGPWS, TAWS** — not a boundary inside the chapter: they are **not in the workbook at all** (F-2). No sheet of this wave teaches them; the gap is registered for the source-enrichment phase.

---

## 2. The concepts

<details>
<summary><strong>2.1 Primary radar — the ground sees a reflection</strong></summary>

**Primary radar** is the ground side of surveillance. It transmits **directional UHF or SHF radio waves** sequentially in all directions; when the waves encounter an aircraft, part of them **reflect back** to the ground antenna. A receiver computes the **direction and distance** of the aircraft from the transmitter, and a blip (target) is displayed on a radar screen — the **PPI (plan position indicator)** — showing azimuth direction and scaled distance: a **two-dimensional fix**. Primary radar needs nothing from the aircraft: it works on the reflection alone. Its weakness is the mirror image of that strength — it knows where something is, but not **which** aircraft it is, nor its altitude. The transponder (unit 2.2) exists to answer both.

</details>

<details>
<summary><strong>2.2 SSR and the transponder — the aircraft answers back</strong></summary>

A **secondary surveillance radar (SSR)** does not wait for a reflection: it transmits **coded pulse trains** that are **received by the transponder on board the aircraft**, and the transponder **replies**. The system of ground SSR plus airborne transponder is the **ATCRBS (Air Traffic Control Radar Beacon System)**.

The working numbers: the ground station interrogates at **1030 MHz**; the transponder replies at **1090 MHz** with the code the pilot has selected. In **Mode 3/A** the reply carries one of **4,096 discrete codes** — digital **octal** codes dialled on the transponder control head. The reply confirms the aircraft's location, typically by altering its target symbol on the PPI.

**IDENT:** when the screen is full of confirmed aircraft, ATC can ask the pilot to **ident**. Pressing the **IDENT button** makes the transponder transmit so that the aircraft's target symbol is **highlighted** on the PPI, distinguishable from all the others.

A **transponder**, then, is a **radar beacon transponder**: it provides **positive identification and location** of the aircraft on ATC radar screens — and, with an altitude encoder, its pressure altitude as well (unit 2.3). Typical transponder antennas transmit and receive **UHF and SHF** radio waves.

</details>

<details>
<summary><strong>2.3 Altitude reporting — Mode C and the altitude encoder</strong></summary>

SSR gives position and identity; the **third dimension — altitude** — comes from altitude reporting. To gain altitude clarification, the transponder control is placed in the **ALT or Mode C position**. The reply is then modified with a code that places the aircraft's **pressure altitude** next to the target symbol on the radar screen.

The transponder does not measure altitude itself. It gets the pressure altitude from an **altitude encoder** electrically connected to it. The encoder **converts pressure altitude into the code** the transponder sends, usually in **increments of 100 feet**. Encoders vary: some are built into the panel altimeter; others are mounted out of sight on a rack — **blind encoders**; some are completely solid-state, sensing pressure with no static port connection at all.

The code space is exact: there are **1,280 altitude codes — one for each 100 ft of altitude, up to 126,700 ft MSL**. When a Mode C (or Mode S) interrogation arrives, the 4,096 location codes are deactivated and the encoder becomes active; the SSR receiver recognizes the reply as an altitude code.

On modern aircraft the same pressure-altitude data may come from the **air data computer** instead of a separate encoder — the transponder still reports **pressure altitude**, never height above terrain (that is the radio altimeter's number, unit 2.12, and it is never what Mode C sends).

</details>

<details>
<summary><strong>2.4 Mode S — a name, not just a code</strong></summary>

**Mode S** ("mode select") was developed to increase safety beyond ATCRBS. Each aircraft is **pre-assigned a unique identity code** that displays, with its pressure altitude, on ATC radar whenever the transponder responds to SSR interrogation. Because no other aircraft responds with that code, the chance of two pilots selecting the same response code is **eliminated**.

Mode S is a **data packet protocol** — the same protocol used in onboard collision avoidance systems (unit 2.8). Used by ATC, it **interrogates one aircraft at a time**, so transponder workload falls: a Mode S transponder does not have to respond to every interrogation in the airspace. Location is also more accurate: a single reply whose **phase** is used to calculate position — **monopulse** — is sufficient to locate the aircraft. Compatibility with older radar and transponder technology is maintained.

The three modes, as the acceptable-methods layer states them (AC 43.13-1B ¶12-20): **Mode A** — a non-altitude-reporting four-digit coded reply; **Mode C** — a Mode A reply **with** an altitude-reporting signal; **Mode S** — the capabilities of A and C, and it **responds to TCAS-equipped aircraft**.

</details>

<details>
<summary><strong>2.5 Transponder codes and ground-operation discipline</strong></summary>

Some codes are reserved, and ATC takes **every** transponder signal seriously:

- **7500** — hijack situation.
- **7600 and 7700** — reserved for emergency use.
- **0000** — reserved for military use (and it is a transmittable code).
- **1200** — VFR flight not under ATC direction; even its inadvertent transmission could result in evasion action.

Operating a transponder **in a hangar or on the ramp does not immunize it** from interrogation and reply — the ground SSR can still trigger it. So the procedure when selecting a code during ground operation is to do it with the transponder in **OFF or STANDBY**, to avoid inadvertent transmission of a reserved code.

</details>

<details>
<summary><strong>2.6 Transponder tests and inspections — the 24-month rule</strong></summary>

**14 CFR 91.413** requires that all transponders on aircraft flown into controlled airspace be **inspected and tested in accordance with 14 CFR Part 43, Appendix F, every 24 calendar months**. Installation or maintenance that may introduce a transponder error is also cause for inspection and test. Only an **appropriately rated repair station**, the **aircraft manufacturer** (if it installed the transponder), and holders of a **continuous airworthiness program** are approved to conduct the procedures. Test equipment exists to verify airworthy operation (the chapter shows a handheld transponder test unit).

The acceptable-methods layer (AC 43.13-1B ¶12-20) adds the ramp demonstration: ground ramp equipment must be used to demonstrate proper operation — enough codes selected that **each switch position is checked at least once**; **low and high sensitivity** operation checked; **identification** operation checked; **altitude reporting** demonstrated; and it must be shown that the transponder system **does not interfere** with other systems aboard, nor they with it — with special consideration to other pulse equipment such as **DME and weather radar**. The AC states the same interval: all transponders must be tested **every 24 calendar months** (or during an annual inspection, if the owner requests), by an authorized avionics repair facility.

</details>

<details>
<summary><strong>2.7 TCAS I — traffic advisories for the smaller aircraft</strong></summary>

**TCAS (traffic collision avoidance systems)** are **transponder-based, air-to-air** traffic monitoring and alerting systems — they work between aircraft, with no ground radar involved. The chapter's premise: ground-based radar, traffic control and visual vigilance are **no longer adequate** in crowded skies, so the collision-avoidance function moved on board.

**TCAS I** was developed for the **general aviation community and regional airlines**. It identifies traffic in a **35–40 mile range** and issues **Traffic Advisories (TAs)** to assist pilots in **visually acquiring** the intruder aircraft. TCAS I is **mandated on aircraft with 10 to 30 seats**. A TA is information, not a command: the pilot is alerted, and must decide whether to act and what action to take.

</details>

<details>
<summary><strong>2.8 TCAS II — resolution advisories, vertical only</strong></summary>

**TCAS II** is the more sophisticated system, **required internationally in aircraft with more than 30 seats or weighing more than 15,000 kg**. It provides everything TCAS I does, and it also **analyzes the projected flightpath** of approaching aircraft. If a collision or near miss is imminent, the TCAS II computer issues a **Resolution Advisory (RA)** — an **aural command** to take a specific evasive action (for example, **DESCEND**). The computer is programmed so that the pilot of the encroaching aircraft receives an RA for evasive action in the **opposite direction** (if it is TCAS II equipped) — the two aircraft are coordinated apart, not into each other.

The mechanism is the transponder itself: the TCAS aircraft's transponder **interrogates the transponders of other aircraft nearby** using SSR technology (Mode C and Mode S) with a **1030 MHz** signal; the interrogated transponders reply with an encoded **1090 MHz** signal that lets the TCAS computer display each aircraft's **position and altitude**. Targets appear on a flight-deck screen in **different colours and shapes by threat level** (on the chapter's multifunction display: an open diamond is a target; a solid diamond is within 6 NM and 1,200 ft vertically; a **yellow circle** generates a TA, roughly 25–48 seconds before contact; a **red square** generates an RA, contact within about 35 seconds). Some stand-alone TCAS displays are electronic vertical speed indicators — because **RAs are currently limited to vertical evasive maneuvers**. A TCAS installation needs a **control panel and computer** working with a compatible transponder and its antenna(s), interfaced to EFIS or another display.

Two closing facts: TCAS may be called **ACAS** — the international name for the same system (TCAS II with the latest revisions is **Version 7**) — and the information is so reliable that **pilots are required to follow a TCAS RA over an ATC command**.

</details>

<details>
<summary><strong>2.9 The TCAS blind spot — no transponder, no protection</strong></summary>

TCAS has **no primary radar of its own**. It finds traffic only by interrogating transponders and processing their replies (unit 2.8). It follows directly — and the confrontation verifies the bank item that tests it — that an aircraft **without an operating transponder is invisible to TCAS**: no reply, no target, no TA, no RA, at any altitude. TCAS is a cooperative system: it protects against aircraft that cooperate. This limitation is exactly why transponder carriage and operation are required in much controlled airspace.

</details>

<details>
<summary><strong>2.10 ADS-B OUT — the aircraft broadcasts itself</strong></summary>

**ADS-B (Automatic Dependent Surveillance-Broadcast)** is the NextGen surveillance system built on GNSS positioning. "Dependent" is the key word: instead of the ground measuring the aircraft (radar), the **aircraft determines its own position** — from its GPS receiver — and **broadcasts** it.

**ADS-B OUT** combines the positioning information from a GPS receiver with on-board flight status information — **location including altitude, velocity, and time** — and broadcasts it to other ADS-B equipped aircraft and to ground stations. Two links carry the broadcasts: the **1090 MHz Mode S transponder protocol (1090 ES)**, an expanded use of the transponder; and **978 MHz**, a new broadband link for general aviation, using a **978 universal access transceiver (UAT)**. An **omnidirectional antenna** is required, in addition to the GPS antenna and receiver.

The ground side is deliberately cheap: **inexpensive ground stations** can be built in remote and obstructed areas where radar could never go (some run on solar or propane), and they share traffic data with each other through the air traffic management network — data transferred with **no need for human acknowledgement**. The chapter's stated advantages over conventional radar: the whole airspace can be covered at **much lower expense**; the information is **more accurate** because the vector state is generated by the aircraft with GPS; **weather is a greatly reduced factor** (the UHF GPS transmissions are not affected); and collision avoidance expands to **runway incursions** by aircraft and surface vehicles.

</details>

<details>
<summary><strong>2.11 ADS-B IN — traffic and weather flow in</strong></summary>

**ADS-B IN** is the receiving half, and it offers features **not available in TCAS**. Equipped aircraft receive abundant data to enhance situational awareness:

- **TIS-B (traffic information services-broadcast)** supplies traffic information from **non-ADS-B aircraft** and from ADS-B aircraft on a **different frequency** — the ground network fills the gaps so the picture is more complete than air-to-air alone.
- **FIS-B (flight information services-broadcast)** delivers **weather text and graphics, ATIS information and NOTAMs** to aircraft with 978 UAT capability.
- Surface movement monitoring and the whole linked ground-station network feed the same display.

For the technician: **ADS-B test units are available** for trained maintenance personnel to verify proper operation of ADS-B equipment — critical, because close-tolerance traffic separation depends on accurate data from **each aircraft and every component** of the system.

</details>

<details>
<summary><strong>2.12 Radio altimeter — height above the terrain below</strong></summary>

A **radio altimeter** (radar altimeter) measures the **distance from the aircraft to the terrain directly beneath it**. It is used primarily during **instrument approach and low-level or night flight below 2,500 feet**, and it supplies the **primary altitude information for landing decision height**. It incorporates an **adjustable altitude bug** that creates a visual or aural warning when the aircraft reaches that altitude — typically, the pilot aborts the landing if decision height is reached and the runway is not visible.

The hardware: a **transceiver and two antennas**. The altimeter broadcasts a **carrier wave at 4.3 GHz** from the aircraft directly toward the ground, **frequency modulated at 50 MHz**; the wave strikes the surface and bounces back, where a **second antenna** receives the return. The transceiver measures the **elapsed time** the signal travelled and the **frequency modulation** that occurred, and the display indicates **height above the terrain — AGL**.

A radar altimeter is **more accurate and responsive than a pressure altimeter** for AGL information at low altitudes. The transceiver is usually located **remotely** from the indicator; glass flight decks integrate decision-height awareness as a digital number with a bug, light or colour change at the set height. (The bank's keyed band "4.2 to 4.4 GHz" is the standard allocation that contains the chapter's 4.3 GHz carrier — see the confrontation, OBS-2.)

</details>

<details>
<summary><strong>2.13 GPWS — the one sentence the workbook has, and the gap after it</strong></summary>

The chapter's complete GPWS doctrine is this: **large aircraft may incorporate radio altimeter information into a ground proximity warning system (GPWS), which aurally alerts the crew of potentially dangerous proximity to the terrain below the aircraft.**

That is all. The **mode structure** the bank tests (Mode 1 excessive descent rate, Mode 3 altitude loss after takeoff, Mode 5 excessive deviation below the glideslope, Mode 7 windshear), **EGPWS** and **TAWS** do **not appear in the workbook** — verified by full-text search, not assumed. Per the fidelity law, this sheet does not reconstruct the modes from general knowledge. The gap is flagged here (F-2) and in the confrontation (D-V03-01, SEM LASTRO pattern on AV-248-001): the item's key is standard GPWS doctrine and nothing in the workbook contradicts it — but its grounding must come from a named source in the enrichment phase, not from this chapter.

</details>

<details>
<summary><strong>2.14 Weather radar — what it sees: precipitation, in colour</strong></summary>

First, a naming warning the chapter itself gives: **three** different flight-deck aids are commonly called "weather radar" — (1) actual **on-board radar** for detecting and displaying weather, (2) **lightning detectors** (unit 2.18), and (3) **satellite or other-source weather information uploaded** to the aircraft (unit 2.19). This unit is the first.

On-board weather radar works **like ATC primary radar — except the radio waves bounce off precipitation instead of aircraft**. **Dense precipitation creates a stronger return than light precipitation**, and the receiver depicts the returns in colour on the flight-deck display: **heavy returns red, medium yellow, light green**. **Clouds do not create a return.** **Magenta is reserved for intense or extreme precipitation or turbulence.** Some aircraft have a dedicated weather radar screen; most modern aircraft integrate the radar display into the navigation display(s).

The radio facts: weather radar waves are in the **SHF range, such as 5.44 GHz or 9.375 GHz**, transmitted **forward of the aircraft** from a directional antenna usually behind a **non-metallic nose cone** (the radome, unit 2.17). Pulses are approximately **1 microsecond** long; a **duplexer** in the transceiver then switches the antenna to **receive for about 2,500 microseconds** to process any returns, and the cycle repeats, building a two-dimensional image of the precipitation. **Gain adjustments control the range** of the radar, from the control panel.

</details>

<details>
<summary><strong>2.15 Weather radar — what it cannot see</strong></summary>

The radar sees precipitation, and **only** precipitation — everything else is inference:

- **Dry air turbulence is not detectable.** Clear air turbulence (CAT) has no precipitation to reflect the energy, so there is no return and nothing to display. This is the bank's tested point (AV-246-001) and the chapter states it in one line: *"Dry air turbulence is not detectable."*
- **Hail does provide a return** — hail is precipitation-sized and reflects.
- **Windshear and (wet) turbulence must be interpreted from the movement of the precipitation that is detected**; on systems so equipped, an alert is annunciated when the condition is detected.
- **Ground clutter** must be attenuated when the sweep includes terrain features — the control panel facilitates this.

The trap shape: any item that has the weather radar "detecting turbulence" directly, or warning of CAT, has left the workbook. The radar detects the water; the crew infers the weather.

</details>

<details>
<summary><strong>2.16 Weather radar operation and ground safety — concentrated microwave energy</strong></summary>

The chapter's safety doctrine is blunt: **physical harm is possible from the high-energy radiation emitted, especially to the eyes and testes. Do not look into the antenna of a transmitting radar.** Operation of the radar **should not occur in hangars** unless special radio-wave absorption material is used; it should **not take place while the radar is pointed toward a building**, and **not during refueling**. Radar units are maintained and operated **only by qualified personnel**, following all manufacturer instructions.

The acceptable-methods layer (AC 43.13-1B ¶12-25) gives the ground-performance check and the numbered caution. Ground performance shall include **antenna rotation, tilt, indicator brilliance, scan rotation and indication of received echoes**, with no objectionable interference to or from other equipment. The CAUTION, verbatim in substance: **do not turn radar on within 15 feet of ground personnel, or containers holding flammable or explosive materials; the radar should never operate during fueling operations; do not operate when the beam may intercept larger metallic objects closer than 150 feet** (crystal damage may occur); do not operate when cooling fans are inoperative.

</details>

<details>
<summary><strong>2.17 The radome — the radar's window</strong></summary>

The antenna works behind the **radome**, a non-metallic nose cone that must pass the radar's energy **unobstructed**. Two rules follow. First, **the radome must only be painted with approved paint**, so the radio signals pass through undistorted. Second, many radomes contain **grounding strips** to conduct lightning strikes and static away from the dome.

The inspection (AC 43.13-1B ¶12-26, the paragraph the bank cites): inspection of aircraft with weather radar installations should include a **visual check of the radome surface for signs of surface damage, holes, cracks, chipping, and peeling of paint**; attach fittings and fastenings, neoprene erosion caps, and lightning strips, when installed, should also be inspected. The reason the surface matters is unit 2.14's: damage and wrong paint **absorb or distort the beam** and degrade the weather picture the crew is trusting.

</details>

<details>
<summary><strong>2.18 Lightning detection — the Stormscope</strong></summary>

**Lightning detection is a second reliable means of identifying potentially dangerous weather** — independent of precipitation returns. Lightning gives off **its own electromagnetic signal**. A receiver using a **loop-type antenna** — such as the one used in ADF — calculates the **azimuth** of a strike; some lightning detectors make use of the ADF antenna itself. The **range of the strike is closely associated with its intensity**: intense strikes are plotted as being close to the aircraft.

**Stormscope** is a proprietary name often associated with lightning detectors; others work similarly. A dedicated display plots the location of **each strike within a 200-mile range** with a small mark; as time passes, the marks may **change colour to indicate their age**. A number of strikes in a small area indicates a **storm cell**, and the pilot navigates around it. Strikes can also be plotted on a multifunctional navigation display.

Note the division of labour the exam loves: the **radar** finds precipitation (and misses dry turbulence); the **lightning detector** finds electrical activity (storm cells) whether or not the radar paints them.

</details>

<details>
<summary><strong>2.19 Satellite and uplink weather — the third "weather radar"</strong></summary>

The third type is becoming more common in all classes of aircraft: through **orbiting satellite systems and/or ground uplinks** — such as the ADS-B IN path of unit 2.11 — weather information is sent to an aircraft in flight virtually anywhere in the world: **text data and real-time radar information** for overlay on the navigation display(s). Because the data is produced remotely, it is refined by consolidating **radar views from different angles and satellite imagery**, producing more accurate depictions of actual conditions; **terrain databases are integrated to eliminate ground clutter**; and the supplemental data includes the full range of intelligence available from the **National Weather Service (NWS)**. This is awareness depth — the depth the workbook itself gives it.

</details>

---

## 3. Formulas, values and relations

| Relation / value | Statement | Trap |
|---|---|---|
| SSR interrogation / reply | Ground interrogates at **1030 MHz**; transponder replies at **1090 MHz** | TCAS uses the **same pair** air-to-air — do not invent separate TCAS frequencies |
| Mode 3/A code space | **4,096 discrete octal codes**, pilot-selected | Mode C **deactivates** the location codes and sends the altitude code instead |
| Altitude codes | **1,280 codes, one per 100 ft**, up to 126,700 ft MSL; encoder increments usually 100 ft | Mode C reports **pressure altitude** — never radio altitude, never GPS altitude |
| IDENT | Pressing IDENT **highlights the target symbol** on the PPI | IDENT does not change the code; it flags the reply |
| Mode S | Pre-assigned **unique identity code**; **monopulse** single-reply position; interrogates **one aircraft at a time** | Mode S is also the TCAS/ADS-B protocol family — it is not "a stronger Mode A" |
| Reserved codes | **7500** hijack · **7600/7700** emergency · **0000** military · **1200** VFR not under ATC | On the ground, select codes with the transponder **OFF or STANDBY** |
| Transponder test interval | **24 calendar months** — 14 CFR 91.413, per Part 43 Appendix F | Only a rated repair station, the installing manufacturer, or a continuous-airworthiness-program holder may perform it |
| TCAS I | **35–40 mile** range · **TA only** · mandated **10–30 seats** | A TA advises; it never commands a manoeuvre |
| TCAS II | TA **+ RA** · required **>30 seats or >15,000 kg** · RAs **vertical only** | Follow the **RA over an ATC command**; the other aircraft gets the **opposite** RA |
| TCAS symbology | Open diamond = target · solid diamond = within 6 NM / 1,200 ft · **yellow circle = TA** (~25–48 s) · **red square = RA** (~35 s) | TCAS has **no primary radar** — a non-transponder aircraft shows nothing at all |
| ADS-B links | **1090 ES** (Mode S protocol) and **978 MHz UAT** (GA) | ADS-B position comes from the aircraft's **GPS** — "dependent" means the aircraft, not the ground, fixes the position |
| Radio altimeter | **4.3 GHz** carrier, FM at 50 MHz · **two antennas** (transmit/receive) · **below 2,500 ft** · AGL | It measures height above the **terrain below** — not altitude above sea level, not pressure altitude |
| Weather radar | **SHF 5.44 GHz or 9.375 GHz** · pulses ≈**1 µs** · duplexer receive ≈**2,500 µs** · colours: **red heavy / yellow medium / green light / magenta intense** | **Clouds give no return**; **dry air turbulence is not detectable**; hail **does** return |
| Radar ground safety (AC ¶12-25) | Never during **fueling** · not within **15 ft** of personnel or flammable/explosive containers · beam not into large metal objects closer than **150 ft** | Tilting the antenna up does **not** make ground operation during fueling acceptable |
| Radome (AC ¶12-26) | Inspect for **surface damage, holes, cracks, chipping, peeling paint**; only **approved paint** | The radome is a radio window, not a structure — and wrong paint is a radar defect |
| Lightning detector | Azimuth from a **loop antenna**; range ∝ **intensity**; plot range **200 miles** | Stormscope is a **proprietary name**, not the generic system name |

---

## 4. Summary — one fact per line

- Primary radar works on reflections: direction + distance on a PPI — a 2D fix with no identity and no altitude.
- SSR interrogates at 1030 MHz; the transponder replies at 1090 MHz with the selected code.
- Mode 3/A: 4,096 discrete octal codes; IDENT highlights the target symbol on request.
- Mode C: selector in ALT; the reply carries pressure altitude from an altitude encoder, in 100 ft increments.
- There are 1,280 altitude codes, one per 100 ft, up to 126,700 ft MSL.
- Mode S: a pre-assigned unique identity per aircraft; monopulse position from a single reply; one-at-a-time interrogation; no duplicate-code risk.
- Reserved codes: 7500 hijack, 7600/7700 emergency, 0000 military, 1200 VFR not under ATC.
- A transponder on the ramp can still be interrogated — select codes in OFF or STANDBY.
- Transponder test: every 24 calendar months, 14 CFR 91.413 / Part 43 Appendix F, by a rated repair station, the installing manufacturer, or a continuous-airworthiness-program holder.
- AC ¶12-20 ramp check: every switch position, low/high sensitivity, IDENT, altitude reporting, no interference either way.
- TCAS is transponder-based and air-to-air; ground radar plays no part in it.
- TCAS I: 35–40 mile range, traffic advisories only, mandated on 10–30 seat aircraft.
- TCAS II: adds resolution advisories — aural, vertical only, coordinated opposite for the other aircraft; required above 30 seats or 15,000 kg.
- Pilots follow a TCAS RA over an ATC command; TCAS II's international name is ACAS (Version 7).
- No transponder reply means no TCAS target: TCAS cannot detect a non-transponder aircraft at any altitude.
- ADS-B OUT: the aircraft broadcasts GPS position, altitude, velocity and time on 1090 ES or 978 UAT.
- ADS-B IN: TIS-B fills traffic gaps (non-ADS-B and other-frequency aircraft); FIS-B brings weather text/graphics, ATIS and NOTAMs.
- ADS-B ground stations are cheap and can be remote; the vector state comes from the aircraft, so weather degrades it far less than radar.
- Radio altimeter: 4.3 GHz FM carrier, separate transmit and receive antennas, height above terrain, below 2,500 ft, primary source for decision height.
- GPWS in the workbook is one sentence: radio altimeter data may feed a GPWS that aurally alerts the crew to dangerous proximity to the terrain below. The modes are not in the workbook.
- Weather radar returns come from precipitation only: dense = strong return; display red/yellow/green by intensity, magenta for intense or extreme precipitation or turbulence.
- Clouds create no return. Hail does. Dry air turbulence is not detectable; windshear is inferred from precipitation movement.
- Weather radar: SHF (5.44 or 9.375 GHz), ≈1 µs pulses, duplexer receive window ≈2,500 µs, antenna behind a non-metallic radome.
- Radar safety: never during fueling; not in a hangar without absorption material; not pointed at a building; 15 ft from personnel/flammables and 150 ft from large metal objects per AC ¶12-25; never look into a transmitting antenna.
- Radome: approved paint only; inspect the surface for damage, holes, cracks, chipping and peeling paint (AC ¶12-26); grounding strips carry lightning/static away.
- Lightning detectors (Stormscope is the proprietary name) plot strikes by azimuth (loop antenna) and intensity-based range, out to 200 miles; clusters mark storm cells.
- The third "weather radar" is uplinked: satellite/ground weather (incl. via ADS-B IN FIS-B), consolidated from many radar views, terrain databases removing ground clutter.

---

## 5. Application & exam traps

1. **The 1030/1090 pair does triple duty.** SSR interrogation/reply, TCAS air-to-air interrogation/reply, and 1090 ES ADS-B all live on the same pair. Items that offer DME frequencies, GPS frequencies or a "TCAS-only frequency" are bait.
2. **Mode C reports pressure altitude — full stop.** Not radio altitude (the radio altimeter's AGL), not GPS geometric altitude, and not a value the pilot dials in. The source is the encoder or the air data system; the reference is standard pressure. (The bank tests this from both sides: AV-280-005 in V01's set, AV-281-006/AF-280-014 as ADC-user items — all three carry a [V03] leg from this wave.)
3. **TCAS has no radar.** "TCAS detects the intruder by skin reflection" is the classic wrong answer: no transponder reply, no target — the limitation item (AF-290-010) and the principle item (AF-290-009) are the same doctrine from two directions.
4. **TA advises, RA commands.** TCAS I stops at the TA. TCAS II's RA is an aural command, **vertical only**, and it **outranks ATC**. An item giving TCAS II a horizontal RA, or TCAS I any RA, has left the workbook.
5. **The radar sees water, not weather.** Dry air turbulence is not detectable; clouds give no return; hail does. Magenta is not "the worst rain colour" — it is reserved for intense/extreme precipitation **or turbulence** (inferred from precipitation movement).
6. **Ground radar discipline has numbers.** 15 ft (personnel, flammable/explosive containers), 150 ft (large metallic objects, crystal damage), never during fueling, OFF/STANDBY for code selection on the ramp. "Tilt it fully up" fixes none of them.
7. **The radome is part of the radar.** Peeling paint and cracks are radar defects, not cosmetics — and only approved paint goes back on. The inspection list is AC ¶12-26 verbatim: surface damage, holes, cracks, chipping, peeling paint.
8. **GPWS modes are not workbook doctrine.** Mode 5 (glideslope) is the bank's key and standard industry doctrine — but no AMT handbook chapter in the corpus states the modes. Know the key for the exam; know also that this sheet cannot ground it (F-2, D-V03-01). Do not let any summary — including this one — pretend otherwise.
9. **Stormscope ≠ radar.** The lightning detector plots strikes by azimuth and intensity; it detects electrical activity, not precipitation. Items swapping the two instruments' targets are testing unit 2.18 against unit 2.14.
10. **"Dependent" is the ADS-B definition.** If an item has a ground station *measuring* the ADS-B aircraft's position, it is describing radar. In ADS-B the aircraft fixes its own position by GPS and broadcasts it — that is why cheap remote ground stations work.

---

## 6. Complements by agency

**TC (Transport Canada).** The listing anchors V03 to **TC Avionics E** (TP 14038E study-and-reference guide); the confronted TC-anchor sets are the AV-24x topics (24.5 radio altimeter, 24.6 weather radar, 24.8 GPWS, 24.10 TCAS) and the AF-290/AF-280 airframe sets — all draft (F-1). Their references point to the TP 14038E topics and to the FAA sources verified here. The one TC topic whose doctrine the workbook cannot carry is **24.8 (GPWS)** — see F-2 and D-V03-01; the disposition belongs to the source-enrichment phase, not to this sheet.

**FAA.** Beyond the workbook, the acceptable-methods layer the bank itself cites — verified verbatim for this sheet (AC 43.13-1B Ch. 12): **¶12-20** transponders — the three modes defined (A: coded reply, non-altitude; C: plus altitude reporting; S: plus response to TCAS-equipped aircraft), the ramp demonstration (each switch position, low/high sensitivity, IDENT, altitude reporting, mutual non-interference, special consideration to DME and weather radar), and the **24-calendar-month** test by an authorized avionics repair facility; **¶12-25** weather radar — ground performance checks and the CAUTION (15 ft / fueling / 150 ft / cooling fans); **¶12-26** radome inspection — surface damage, holes, cracks, chipping, peeling paint, fittings, erosion caps, lightning strips. The workbook itself carries the regulatory anchor for transponder tests: **14 CFR 91.413** with Part 43 Appendix F. (Altimeter-system tests under 91.411 belong to V01's ground.)

**ANAC.** The listing anchors this sheet to **ANAC AVI.04/06** (aviônicos — instrumentos e comunicação/navegação). The confronted AME bank carries no ANAC-anchor items for V03, and no RBAC/IS text was imported; the anchor is recorded as the listing states it, at awareness of scope only. ANAC-bank items in V03 territory exist (AVI.06/AVI.07 sets) and are registered for the ANAC confrontation phase — they receive no verdict in this wave.

**EASA.** No badge: Part-66 Appendix I was not imported, so neither scope nor depth is demonstrated for EASA (Module 13 territory by analogy only — analogy is not a badge).

---

## 7. References & traceability

- **Fonte workbook:** FAA-H-8083-31B *AMT Airframe Vol. 2* (2023), Chapter 11 — "Aircraft Communication and Navigation Systems": Radar Beacon Transponder (primary radar and the PPI; SSR and Mode 3/A; 4,096 codes; 1030/1090 MHz; IDENT; Mode C altitude; ATCRBS; Mode S, monopulse); Transponder Tests & Inspections (14 CFR 91.413, Part 43 Appendix F, 24 calendar months; ground-operation code discipline; reserved codes); Altitude Encoders (100 ft increments; blind encoders; 1,280 altitude codes); Collision Avoidance Systems (introduction); Traffic Collision Avoidance Systems — TCAS (TCAS I: 35–40 mi, TA, 10–30 seats; TCAS II: RA, vertical only, >30 seats or >15,000 kg, ACAS, Version 7, RA over ATC); ADS-B (OUT: 1090 ES, 978 UAT; IN: TIS-B, FIS-B; ground network; test units); Radio Altimeter (4.3 GHz FM, two antennas, below 2,500 ft, decision height; the GPWS sentence); Weather Radar (on-board radar: precipitation returns, colour scale, SHF, pulse/duplexer timing, safety; lightning detection: Stormscope, loop antenna, 200 mi plot; satellite/uplink weather). Local copy: `~/workspace/hangar101/editorial-content/references/FAA-H-8083-31B_AMT-Airframe_2023.pdf`.
- **Co-source (verified verbatim where the bank cites it):** AC 43.13-1B Ch. 12, ¶12-20 (transponder modes, ramp demonstration, 24-month test), ¶12-25 (weather radar ground performance + CAUTION), ¶12-26 (radome inspection). Local copy: `~/workspace/hangar101/fontes/AC-43.13-1B.pdf`.
- **Citation standard (owner, Dec 1, 2026):** document + chapter + section + paragraph — **no page numbers** anywhere in this sheet or in the bank references it supports.
- **Three-review gate:**
  - *Fidelity review* — **PASS WITH FLAGS.** Every taught fact traced to the chapter sections above (read in full for the surveillance span) or to the AC paragraphs the bank cites. F-2 (GPWS: the chapter's single sentence taught as-is; modes/EGPWS/TAWS absent — verified by full-text search: *GPWS* 1, *EGPWS/TAWS/Mode 5/pull up* 0 — and flagged, never filled). F-3 (uplink weather taught at the source's own awareness depth). Absences verified by full-text search before the SEM LASTRO call in the confrontation: *GPWS modes, EGPWS, TAWS, windshear mode structure* — none appears in Ch. 11.
  - *Curricular review* — **PASS WITH FLAGS.** Scope = listing §4.1/§6.2 V03 exactly (radar, transponder, TCAS, GPWS, radio altimeter — Ch. 11 surveillance span, plus the chapter's weather-radar/lightning blocks that the TC topics 24.5/24.6 and the AF-290 set attach to this sheet's systems); depth A/A/A · L2–3 as listed; F-1 (TC anchor sets all draft); F-2 (the listing's GPWS title word exceeds the workbook's GPWS content — the badge is carried on the demonstrated scope: transponder/TCAS/ADS-B/radio altimeter/weather radar; GPWS is taught at the source's one-sentence depth and flagged, exactly as the listing's seal rule requires honesty about demonstrated depth). EASA withheld; ANAC anchor as listed, no imported text.
  - *Examiner review* — **PASS.** Unicity spot-checks against the confronted bank: each keyed fact in §2/§4 is the only reading the chapter supports (1030/1090; Mode C = pressure altitude from the encoder; TCAS II vertical RA; dry turbulence undetectable; radome transparency); the one SEM LASTRO item is named in §5 trap 8 so no student mistakes GPWS modes for chapter doctrine.
- **Bank traceability:** `producao/confronto-surveillance-protection.md` — 9 items confronted with verdicts (8 CONFERE · 0 DIVERGE · 1 SEM LASTRO), 9 proposed [V03] sheetIds + 3 proposed [V03] append legs on V01-carrying items (AV-280-005, AV-281-006, AF-280-014); routine candidates D-V03-01 (SEM LASTRO pattern ×1) and D-V03-02 (reference reattribution ×1); **no CONTENT dossier in this wave**. Captures routed to V05 (×4) and V06 (×1) assessed without V03 verdicts; drafts and the FAA/ANAC banks registered for their own phases.
