# V06 — Recorders, ELT, BITE & Fault Isolation

**Layer 1 — Avionics · Class B · Depth A/A/A · L2–3**
Curriculum anchors: **TC Avionics E 27.0 · FAA AMA · ANAC AVI.07**

> **Fonte workbook:** FAA-H-8083-31B *AMT Airframe* (2023), **Chapter 10 — Aircraft Systems**, the chapter's monitoring span: "Electronic Centralized Aircraft Monitor (ECAM)", "Engine Indicating & Crew Alerting System (EICAS)", "Warnings & Cautions" (Annunciator Panels; Aural Warning Systems) and the BITE passages of "Flight Management System (FMS)" — **plus** **Chapter 11 — Aircraft Communication and Navigation Systems**, "Emergency Locator Transmitter (ELT)" (with "Testing Considerations for 406 MHz ELTs" and "406 MHz Testing") and the BITE sentence of "Digital Aircraft Systems". Co-source where the bank items themselves cite it: AC 43.13-1B Ch. 12, **¶12-23** (flight data recorder — verified verbatim), **¶12-24** (cockpit voice recorders — verified verbatim) and **¶12-22** (ELT inspection record). Chapter 10 is shared: its instrument blocks feed V01, its autoflight span feeds V05 — those blocks are **flagged as boundaries, not taught here** (see §1). The recorder gap is this sheet's central honesty fact: **the workbooks contain no FDR, CVR or underwater-locator doctrine at all** (F-2) — what recorder teaching exists in the corpus lives in the AC layer, taught here labelled as such (units 2.18–2.19).

> 📖 **Read the original:** this sheet is a study summary, not a substitute for the manuals. The full texts are in the Hangar 101 **Library** — FAA-H-8083-31B, Chapters 10 and 11, and AC 43.13-1B, Chapter 12. Exam answers and shop decisions come from the manuals and the aircraft documentation, never from this page alone.

**Badges:** TC · FAA · ANAC — EASA badge withheld (Part-66 Appendix I not imported; no EASA scope/depth demonstrated for this sheet). The seal is sustained on the demonstrated trunk: the ELT doctrine of Ch. 11 (scope and depth complete), the monitoring/BITE doctrine of Ch. 10, and the recorder doctrine of the AC layer the bank itself cites. The course-register recorder depth of TC 27.1/27.2/27.4 (retention times, acquisition units, beacon lives) is beyond every corpus source and is flagged, not filled (F-2, F-4).

> ⚑ **Gate flags carried by this sheet:**
> - **F-1 (curricular):** the TC anchor question sets confronted for V06 (AV-27× in the E-rating file, AF-290 in the Airframe file, AV-267, PP-400) are **all draft** in the bank; the verdicts in the confrontation rest on the workbooks and on the AC paragraphs the items themselves cite.
> - **F-2 (scope — the recorder gap):** the listing's title names Recorders first, but the declared workbooks carry **no recorder doctrine**. Verified by full-text search of the complete FAA-H-8083-31B: *flight data recorder* — **0 occurrences** in the whole handbook · *underwater locator / ULB* — **0** · the CVR exists only as a **label inside a Chapter 16 figure** ("FLIGHT DECK VOICE RECORDER — 800 OHMS") and the FDR only as a **label in Chapter 10's ADC figure** ("Flight recorder/locator", Figure 10-29). The one recorder behaviour the workbook *does* teach is the EICAS failure-event recording (unit 2.5). Everything else the bank tests about CVR/FDR/ULD lives on two other layers: the **AC layer** (¶12-23 FDR housing and inspection checks; ¶12-24 CVR function, test/erase panel, ULB — verified verbatim, taught in units 2.18–2.19 labelled as AC doctrine) and **TC course doctrine** with no corpus home (16 items recorded SEM LASTRO in the confrontation). This sheet does not reconstruct recorder theory from memory (fidelity law); the AV-27× family is, with the GPWS of wave 37 and the course register of wave 39, a leading candidate for a named imported source in the §9 enrichment phase.
> - **F-3 (scope — fault isolation as a named method):** *half-split* — **0 occurrences in the whole 31B and in AC 43.13-1B**; *fault isolation* as a method name — likewise absent. The workbooks practise isolation without naming a method: BITE self-test, maintenance panels, retrievable fault messages, maintenance pages that call out the LRU, recorded event history — always closed by "follow the manufacturer's guidelines/procedures". This sheet teaches exactly that practice (unit 2.20) and flags the named techniques as course doctrine.
> - **F-4 (scope — ungrounded key values):** four values in the bank's keys are stated by **no corpus source**: the ULB's **37.5 kHz** pulse · the FDR's **25-hour** retention · the ULB's **30-day** operating life · the ELT battery rule (**>1 cumulative hour / 50 % of useful life** — FAR 91.207 doctrine; Ch. 11 grounds battery *corrosion inspection* and *expiry-date recording*, not the rule). All four are standard doctrine, uncontradicted by any source; they are flagged here and recorded item by item in the confrontation — never silently absorbed into this sheet.

---

## 1. Topic map — what this sheet covers, and where it stops

| # | Unit | Workbook section | Depth | Status |
|---|------|------------------|-------|--------|
| 1 | The monitoring idea — systems that watch the aircraft and themselves | 31B Ch. 10, ECAM (basic concept) | A | ✅ Covered |
| 2 | ECAM — flight warning computers, four modes, fault listing | 31B Ch. 10, Electronic Centralized Aircraft Monitor (ECAM) | A | ✅ Covered |
| 3 | ECAM self-test, the maintenance panel — and the definition of BITE | 31B Ch. 10, ECAM | A · L3 | ✅ Covered |
| 4 | EICAS — continuous monitoring, two computers, the standby | 31B Ch. 10, Engine Indicating & Crew Alerting System (EICAS) | A | ✅ Covered |
| 5 | EICAS event recording — the workbook's only recorder doctrine | 31B Ch. 10, EICAS | A | ✅ Covered |
| 6 | The EICAS maintenance panel — BITE test switch, event read, manual record, erase | 31B Ch. 10, EICAS (Figure 10-125) | A | ✅ Covered |
| 7 | FMS BITE — continuous fault monitoring, messages, maintenance pages, LRU callouts | 31B Ch. 10, Flight Management System (FMS) | A | ✅ Covered |
| 8 | BITE in digital aircraft systems — self-monitoring and data links | 31B Ch. 11, Digital Aircraft Systems | A | ✅ Covered |
| 9 | Warnings & cautions — annunciator panels, the colour code, master caution, press-to-test | 31B Ch. 10, Warnings & Cautions | A | ✅ Covered (shared block — see boundaries) |
| 10 | Aural warning systems | 31B Ch. 10, Warnings & Cautions — Aural Warning Systems | A | ✅ Covered |
| 11 | The ELT — a crash-activated beacon on 406.025 MHz and the Cospas-Sarsat chain | 31B Ch. 11, Emergency Locator Transmitter (ELT) | A | ✅ Covered |
| 12 | Finding the crash site — Doppler fix, GPS-loaded signals, registration data | 31B Ch. 11, ELT | A | ✅ Covered |
| 13 | ELT installation — far aft, the G-sensor on the longitudinal axis, the flight-deck panel | 31B Ch. 11, ELT | A | ✅ Covered |
| 14 | ELT inspection — the 12-month FAR 91.207 check and its record | 31B Ch. 11, ELT | A | ✅ Covered |
| 15 | The 121.5 MHz generation — analog homing, 243.0 MHz, TSO C-126, the dummy-load test | 31B Ch. 11, ELT | A | ✅ Covered |
| 16 | Testing a 406 MHz ELT — never wake the SAR system by accident | 31B Ch. 11, Testing Considerations for 406 MHz ELTs; 406 MHz Testing | A · L3 | ✅ Covered |
| 17 | The recorder gap — what the workbooks do not teach | Full-text absence verification, whole 31B | — | ⚑ Flagged (F-2) |
| 18 | The FDR in the AC layer — crush-proof housing at the tail, the inspection checks | AC 43.13-1B ¶12-23 (co-source) | A | ✅ Covered (AC doctrine, labelled) |
| 19 | The CVR in the AC layer — the last 30 minutes, the test/erase panel, the ULB | AC 43.13-1B ¶12-24 (co-source) | A | ✅ Covered (AC doctrine, labelled) |
| 20 | Fault isolation as the workbooks practise it — BITE first, history as evidence, the manual decides | 31B Ch. 10, ECAM/EICAS/FMS passages (synthesis, labelled) | A · L3 | ✅ Covered |

**Boundaries — in the source chapters but NOT in this sheet (flagged, not taught):**
- **Flight instruments and air data** — the sensing half of Ch. 10 is **V01**; the "Flight recorder/locator" label sits in V01's ADC figure (Figure 10-29) and is recorded here only as evidence of the gap (F-2).
- **Autopilot / FMS as flight systems** — **V05**; this sheet takes the FMS only at its BITE passage, which V05 already names (its unit 2.17) and whose method is this sheet's.
- **Display hardware** (EADI/EHSI/EFIS as display systems) — **V04**. The ECAM/EICAS monitors are taught here as *monitoring* systems; their display technology is V04's.
- **EICAS as engine indication** — the engine-parameter depth (EPR, N1, EGT presentation) is **P07**; this sheet takes the alerting, recording and maintenance functions.
- **Avionics wiring, bonding, power distribution** — **V07** (31B Ch. 9). AV-267-002's common-point suspicion touches that territory; its verdict is recorded in the confrontation as a fault-isolation item, and the wiring doctrine itself stays V07's.
- **The "Isolation Procedure" of Ch. 10** — a vacuum-system leak table inside the instruments span: **V01/C07** territory, not fault isolation of avionics. The shared word is a trap (§5).
- **CVR/FDR/ULD theory beyond the AC layer** — retention times, acquisition units, beacon frequencies and lives: **not in the corpus at all** (F-2, F-4). No sheet of this programme teaches them until a source is imported.

---

## 2. The concepts

<details>
<summary><strong>2.1 The monitoring idea — systems that watch the aircraft and themselves</strong></summary>

"The basic concept behind ECAM (and other monitoring systems) is **automatic performance of monitoring duties for the pilot**. When a problem is detected, or a failure occurs, the primary display, along with an aural and visual cue, alerts the pilot. Corrective action that needs to be taken is displayed, as well as suggested action due to the failure. By performing system monitoring automatically, the pilot is free to fly the aircraft until a problem occurs."

That one paragraph is the root of everything in this sheet: a monitoring system watches the aircraft's systems continuously, announces what it finds, and — the maintenance half — **records and reports faults so they can be isolated on the ground**. BITE (unit 2.3) is the name the chapter gives to the self-watching part.

</details>

<details>
<summary><strong>2.2 ECAM — flight warning computers, four modes, fault listing</strong></summary>

The **electronic centralized aircraft monitor (ECAM)** assists the pilot's duty of monitoring numerous engine and airframe systems on transport aircraft. It has **two monitors** (CRT, or LCD in newer aircraft): the left or upper monitor displays system status and warnings with their associated corrective actions; the right or lower monitor displays accompanying system information in pictorial form, such as a diagram of the system referred to.

Aircraft data inputs are fed into **two flight warning computers**; analog inputs pass first through a **system data analog converter**. The warning computers process the information and forward it to the **signal generators** that illuminate the monitors; the ECAM monitors are typically powered by separate signal generators. There are **four basic modes**: **flight phase** (normally used — preflight, takeoff, climb, cruise, descent, approach, post landing), **advisory**, **failure related**, and **manual**. Advisory and failure-related modes appear automatically as the situation requires; when an advisory shows on the primary monitor, the secondary monitor automatically displays the system schematic with numerical values; the **failure-related mode takes precedence over all other modes** regardless of the mode selected. **Color coding** draws attention to matters in order of importance. Display modes are selected via a separate ECAM control panel; the manual mode (system-diagram buttons) is cancelled by a failure warning or advisory event.

"**Any individual system faults will be listed on the primary display** as normal." Faults in the flight warning computers and signal generators themselves annunciate on the maintenance panel (unit 2.3).

</details>

<details>
<summary><strong>2.3 ECAM self-test, the maintenance panel — and the definition of BITE</strong></summary>

"**ECAM flight warning computers self-test upon startup.** The signal generators are also tested. A **maintenance panel** allows for testing annunciation and further testing upon demand."

Then the chapter's definition, the sentence this whole sheet hangs on: "**BITE stands for built-in test equipment. It is standard for monitoring systems to monitor themselves as well as the aircraft systems.** All of the system inputs to the flight warning computers can also be tested for continuity from this panel, as well as inputs and outputs of the system data analog converter."

Two ideas must not be merged: BITE is **built into the system** (it is not a box the technician connects), and it watches **two directions** — the monitored aircraft systems *and* the monitoring system itself. The chapter closes the passage with the rule that governs every BITE use in this sheet: "**Follow the manufacturer's guidelines when testing ECAM and related systems.**"

</details>

<details>
<summary><strong>2.4 EICAS — continuous monitoring, two computers, the standby</strong></summary>

An **engine indicating and crew alerting system (EICAS)** "performs many of the same functions as an ECAM system. The objective is still to monitor the aircraft systems for the pilot. All EICASs display engine, as well as airframe, parameters." Traditional gauges are not used, other than a standby combination engine gauge in case of total system failure.

EICAS is "a **two-monitor, two-computer system** with a display select panel. Both monitors receive information from the same computer. The second computer serves as a standby. Digital and analog inputs from the engine and airframe systems are **continuously monitored**. Caution and warning lights, as well as aural tones, are incorporated." The display select panel lets the pilot choose which computer is actively supplying information, and controls the display of secondary engine information and system status displays on the lower monitor. EICAS provides full-time primary engine parameters (EPR, N1, EGT) on the top monitor, where advisories and warnings also show; secondary engine parameters and non-engine system status go to the bottom screen — which is also used for maintenance diagnosis when the aircraft is on the ground (units 2.5–2.6).

</details>

<details>
<summary><strong>2.5 EICAS event recording — the workbook's only recorder doctrine</strong></summary>

"EICAS has a unique feature that **automatically records the parameters of a failure event to be reviewed afterwards by maintenance personnel**. Pilots that suspect a problem may be occurring during flight can **press the event record button** on the display select panel. This also records the parameters for that flight period to be studied later by maintenance. Hydraulic, electrical, environmental, performance, and APU data are examples of what may be recorded."

This is the only recording *behaviour* the Airframe handbook teaches: not a crash recorder, but a **maintenance recorder** — failure events captured automatically, and flight periods captured on crew demand, so that the evidence exists when the aircraft is back on the ground. It is the workbook's bridge between monitoring and fault isolation (unit 2.20): what BITE cannot catch live, the recorded history still testifies to. The crash recorders themselves — CVR and FDR — have no section in the handbook (unit 2.17).

</details>

<details>
<summary><strong>2.6 The EICAS maintenance panel — BITE test switch, event read, manual record, erase</strong></summary>

"**EICAS uses BITE for systems and components. A maintenance panel is included for technicians.** From this panel, when the aircraft is on the ground, push-button switches display information pertinent to various systems for analysis."

The panel of Figure 10-125 — the configuration and maintenance control/display panel (MCDP) — is labelled "**for the exclusive use of technicians**", and its controls name the whole maintenance-recording cycle: a **BITE test switch for self-test routine** · **EVENT READ** (selects data from an auto or manual event in memory) · **MANUAL REC** (records real-time data currently displayed, in a manual event) · **ERASE** (erases stored data currently displayed) · **TEST**. Around them sit the format selectors (ECS, electrical and hydraulic systems formats, performance and APU formats, engine exceedances, EICAS maintenance messages). Read the panel as a workflow: run the self-test, read what the events recorded, record live data if needed — and erase only as the manual directs, because the stored events are evidence (unit 2.20).

</details>

<details>
<summary><strong>2.7 FMS BITE — continuous fault monitoring, messages, maintenance pages, LRU callouts</strong></summary>

"**As with the monitoring systems, FMS includes BITE.** The FMC **continuously monitors its entire systems and inputs for faults** during operation. Maintenance personnel can **retrieve system-generated and pilot-recorded fault messages**, and may also access **maintenance pages that call out line replaceable units (LRUs) to which faults have been traced by the BITE system**."

This is the most complete fault-isolation statement in the workbooks, and its last step is the discipline's: "**Follow manufacturers' procedures for interfacing with maintenance data information.**" BITE *traces* a fault to an LRU and *calls it out* on a maintenance page — it does not authorise the repair; the manufacturer's procedure does. (The FMS as a flight system is V05's sheet; this passage is its maintenance face.)

</details>

<details>
<summary><strong>2.8 BITE in digital aircraft systems — self-monitoring and data links</strong></summary>

Chapter 11 states the same idea at the level of the whole digital aircraft: digital systems exist "for monitoring, control, and safety. Integration of information from different systems is simplified. **Self-monitoring, built-in test equipment (BITE) and air-to-ground data links increase maintenance efficiency.** Digital bus networking allows aircraft system computers to interact for a coordinated comprehensive approach to flight operations."

Three efficiency tools, one sentence: the system **monitors itself** (BITE), and what it learns can **leave the aircraft** by data link. That is the workbook's whole doctrine of centralised fault reporting beyond the flight deck — the named systems built on it (CMC correlation, ACARS fault reporting) are course/manufacturer doctrine, not handbook text (F-3).

</details>

<details>
<summary><strong>2.9 Warnings & cautions — annunciator panels, the colour code, master caution, press-to-test</strong></summary>

"An **annunciator panel** is a panel of warning lights in plain sight of the pilot", identified by the name of the system they represent, installed "to display current conditions and to notify of unsatisfactory conditions". The **standardized colors**: "**green** indicates a satisfactory condition. **Yellow** is used to caution of a serious condition that requires further monitoring. **Red** is the color for an unsatisfactory condition which needs immediate attention or action." Words label each light, or are part of the light itself, "to identify any problem quickly and plainly". On complex aircraft, centralized warning systems annunciate critical messages about a multitude of systems "in a simplified, organized manner", usually on a single panel; EFIS provides annunciation of advisory and warning messages on the primary display unit.

"**Master caution lights** are used to draw the attention of the crew to a critical situation in addition to an annunciator that describes the problem." They are centrally wired and illuminate whenever any participating system requires attention. The logic is precise: "Once notified, the pilot may cancel the master caution, but **a dedicated system or component annunciator light stays illuminated until the situation that caused the warning is rectified**. Cancelling **resets** the master caution lights to warn of a subsequent fault event even before the initial fault is corrected."

And the test: "**Press to test** is available for the entire annunciator system, which energizes all warning circuitry and lights to confirm readiness. Often, this test exposes the need to replace the tiny light bulbs that are used in the system." (This block is the crew-facing half of the monitoring story; the mode-annunciation of the autopilot itself was confronted in wave 39 via AC ¶12-18.)

</details>

<details>
<summary><strong>2.10 Aural warning systems</strong></summary>

"Aircraft aural warning systems work in conjunction with illuminated annunciator systems. They audibly inform the pilot of a situation requiring attention. Various tones and phrases sound in the flight deck to alert the crew when certain conditions exist." The chapter's example: "an aircraft with retractable landing gear uses an aural warning system to alert the crew to an unsafe condition. **A bell sounds if the throttle is retarded and the landing gear is not in a down and locked condition.**" A typical transport-category aircraft alerts with audio signals for "abnormal takeoff, landing, pressurization, mach airspeed conditions, an engine or wheel well fire, calls from the crew call system, collision avoidance recommendations, and more."

</details>

<details>
<summary><strong>2.11 The ELT — a crash-activated beacon on 406.025 MHz and the Cospas-Sarsat chain</strong></summary>

"An **emergency locator transmitter (ELT)** is an **independent battery powered transmitter activated by the excessive G-forces experienced during a crash**. It transmits a **digital signal every 50 seconds on a frequency of 406.025 MHz at 5 watts for at least 24 hours**."

The signal is received anywhere in the world by the **Cospas-Sarsat** satellite system, which uses two satellite types "with different, complimentary capability": **low earth orbiting satellites (LEOSATs)** and **geostationary satellites (GEOSATs)**. "The signal is partially processed and stored in the satellites and then relayed to ground stations known as **local user terminals (LUTs)**. Further deciphering of a signal takes place at the LUTs, and appropriate search and rescue operations are notified through **mission control centers (MCCs)**." The United States portion of the system is maintained and operated by NOAA. The chapter's note extends the family: maritime **EPIRBs** and personal **PLBs** "use the exact same system".

Every element of the definition is testable and each has a reason: *independent* (its own battery — it must work when the aircraft's power is gone), *G-activated* (no crew action survives a crash), *digital* (it carries identity, unit 2.12), *satellite* (the crash site is unknown — that is the point).

</details>

<details>
<summary><strong>2.12 Finding the crash site — Doppler fix, GPS-loaded signals, registration data</strong></summary>

"Use of **Doppler technology** enables the origin of the 406 MHz ELT signal to be calculated **within 2 to 5 kilometers**." The second generation does better: "406 MHz ELT digital signals are loaded with **GPS location coordinates** from a receiver inside the ELT unit or integrated from an outside unit. This **reduces the location accuracy of the crash site to within 100 meters**."

"The digital signal is also loaded with **unique registration information**. It identifies the aircraft, the owner, and contact information, etc. When a signal is received, this is used to immediately research the validity of the alert to ensure it is a true emergency transmission so that rescue resources are not deployed needlessly." Registration is therefore not paperwork: it is what separates a rescue launch from a false-alarm phone call — and it is why the testing rules of unit 2.16 exist.

</details>

<details>
<summary><strong>2.13 ELT installation — far aft, the G-sensor on the longitudinal axis, the flight-deck panel</strong></summary>

"ELTs are typically installed **as far aft in the fuselage** of an aircraft as is practicable just forward of the empennage. The **built-in G-force sensor is aligned with the longitudinal axis** of the aircraft. Helicopter ELTs may be located elsewhere on the airframe. They are equipped with **multidirectional activation devices**. Follow ELT and airframe manufacturer's instructions for proper installation, inspection, and maintenance of all ELTs."

The aft position is a survivability choice (the tail is the part most likely to remain intact — the same logic the AC states for the FDR, unit 2.18), and the sensor alignment is an activation choice: the G-switch senses deceleration **along the flight direction**, so a unit mounted across the axis may never trigger. "ELTs with automatic G-force activation mounted in aircraft are **easily removable**. They often contain a **portable antenna** so that crash victims may leave the site and carry the operating ELT with them. A **flight deck mounted panel** is required to alert the pilot if the ELT is activated. It also allows the ELT to be **armed, tested, and manually activated** if needed."

</details>

<details>
<summary><strong>2.14 ELT inspection — the 12-month FAR 91.207 check and its record</strong></summary>

"ELTs are required to be installed in aircraft according to **FAR 91.207**. This encompasses most general aviation aircraft not operating under parts 135 or 121. **ELTs must be inspected within 12 months of previous inspection** for **proper installation, battery corrosion, operation of the controls and crash sensor, and the presence of a sufficient signal at the antenna**."

Two sentences carry the maintenance discipline: "**Built-in test equipment facilitates testing without transmission of an emergency signal.** The remainder of the inspection is visual. Technicians are cautioned to **not activate the ELT and transmit an emergency distress signal**." And the record: "**Inspection must be recorded in maintenance records including the new expiration date of the battery. This must also be recorded on the outside of the ELT.**" (The battery *replacement rule* itself — cumulative use and the 50 % life point — is FAR text, not chapter text: F-4.)

</details>

<details>
<summary><strong>2.15 The 121.5 MHz generation — analog homing, 243.0 MHz, TSO C-126, the dummy-load test</strong></summary>

"Modern ELTs may also transmit a signal on **121.5 MHz**. This is an **analog** transmission that can be used for **homing**." Before 2009, 121.5 MHz was monitored by the Cospas-Sarsat satellites; "it has been replaced by the 406 MHz standard. Transmissions on 121.5 MHz are **no longer received and relayed via satellite**." The FAA has not mandated 406 MHz: "An older 121.5 MHz ELT satisfies the requirements of FAR Part 91.207 in all except new aircraft", and thousands of US aircraft still carry ELTs transmitting "a **.75 watt analog** 121.5 MHz emergency signal". 121.5 MHz "is still an emergency frequency" — but it is not monitored by overflying aircraft and control towers as the satellite system once did. Older units "often also transmit an emergency signal on a frequency of **243.0 MHz**. This has long been the military emergency frequency. Its use is being phased out in favor of digital ELT signals and satellite monitoring."

The inspection burden is the same — "within 12 months of the previous one", the same integrity items — with one practical difference: "older ELTs often **lack the built-in test circuitry** of modern ELTs certified to **TSO C-126**. Therefore, a true operational test may include activating the signal. This can be done by **removing the antenna and installing a dummy load**. Any activation of an ELT signal is required to only be done **between the top of each hour and 5 minutes after the hour**. The duration of activation must be **no longer than three audible sweeps**. Contact of the local control tower or flight service station before testing is recommended."

</details>

<details>
<summary><strong>2.16 Testing a 406 MHz ELT — never wake the SAR system by accident</strong></summary>

"**Care should be taken to prevent accidentally triggering a SAR (search and rescue) response.** Accidental activation of an ELT will generate an emergency signal that **cannot be distinguished from that of an actual emergency** and could lead to expensive and frustrating searches. Moreover, the unwarranted ELT signal could tie up the emergency frequencies such that a genuine emergency signal would not be picked up." Geography does not protect you: "Regardless of where the ELT is, or the duration of activation, a 406 MHz beacon broadcast **will be detected** by at least one Geostationary Local User Terminal (GEOLUT) and possibly every Low Earth Orbit Local User Terminal (LEOLUT)… a response will be made (unless prior coordination is made with Cospas-Sarsat and local authorities)." And a metal hangar is not a shield: "Testing an ELT system in a metal hangar will not guarantee the radiated signal will not be detected… treat the test as if they were testing outside."

The method follows from the danger: "**Direct connect testing is preferred** to prevent inadvertent activation of the SAR response system. **Over-air testing should always be avoided if possible.**" Use "an antenna boot or a direct connection from test equipment to the antenna port"; "a **50-ohm dummy load or antenna boot** should be used to prevent the signal from being radiated into space. The signal must be attenuated to **less than −51 dBW**." If over-air testing is unavoidable: use the ELT's **built-in test message** (different from an emergency message, but still detectable), contact **Cospas-Sarsat and the local ATC facility in advance**, and place the test set "a minimum of **12 meters (39.4 feet)** from the ELT antenna", testing "in each mode and frequency the ELT unit transmits".

The 406 MHz checks themselves: "Verify the device is outputting a signal of **not less than 17 dBm (50 mW) and not greater than 26 dBm (400 mW)**. Verify the device is transmitting on the correct frequency… by running the ELT self-test and detecting the signal with an ELT test set. Receiving and decoding a test message is an indication the unit is transmitting on a correct frequency." Then: "note the ELT code transmitted and **verify that the ELT code is registered with Cospas-Sarsat**" and that the information on file is accurate; "determine that the ELT **aural indicator can be heard** in the flight deck with the aircraft engine(s) off, and that the **visual indicator can be seen** from the crew's normal sitting position" — with a dummy load installed so no SAR response follows. Finally the activation chain itself: "**Perform an operational check of the g switch**… **Replace if the g switch fails to activate**", and for water-activated circuits, activate by shorting the water-sensing leads into a test set and confirm a strong 406 MHz signal, resetting the system afterwards.

</details>

<details>
<summary><strong>2.17 The recorder gap — what the workbooks do not teach</strong></summary>

This unit teaches an absence, deliberately. The Airframe handbook has **no section** on the cockpit voice recorder, none on the flight data recorder, and none on the underwater locator beacon: full-text search of the complete handbook finds *flight data recorder* **zero times** and *underwater locator* **zero times**; the CVR survives only as a component label inside a Chapter 16 panel figure, and the FDR only as a destination label — "Flight recorder/locator" — in Chapter 10's air-data figure, where the pilot's altimeter "provides altitude signal to flight recorder/locator if in reset mode".

What the workbook *does* give the recorder topic is three things, all taught in this sheet: the **EICAS maintenance event recording** (unit 2.5 — parameters of a failure event, recorded automatically or by the crew's event button, for later maintenance review), the **recording functions of the EICAS maintenance panel** (unit 2.6 — EVENT READ, MANUAL REC), and the **ELT's own built-in test** (units 2.14–2.16). The crash recorders' theory — what a CVR captures and for how long, how an FDR is fed and how long it retains, how a beacon survives and sings underwater — is supplied in this programme by the AC layer (units 2.18–2.19) and, beyond it, only by course doctrine the corpus does not hold (F-2, F-4). A summary that invented the missing chapters would be lying about its source; this one marks the shelf where they should be.

</details>

<details>
<summary><strong>2.18 The FDR in the AC layer — crush-proof housing at the tail, the inspection checks</strong></summary>

The acceptable-methods layer carries the recorder doctrine the handbook omits, and the bank's own AF-290 items cite it. AC 43.13-1B **¶12-23**: "**The flight data recorder is housed in a crush-proof container located near the tail section of the aircraft. The tape unit is fire resistant, and contains a radio transmitter to help crash investigators locate the unit under water.**"

Its inspection/operational checks are a list, and the list is the doctrine: "**a.** Check special sticker on front of the flight data recorder for the **date of the next tape replacement**, if applicable. **b.** Remove recorder magazine and inspect tape for the following: (1) broken or torn tape, (2) proper feed of tape, and (3) **all scribes were recording properly for approximately the last hour of flight**." Tape replacement conditions: "less than **20 hours** remaining in the magazine… tape has run out… broken tape… **after hard landings and severe air turbulence**… after the same tape has been in use **1 year (12 months)**, it must be replaced", and "ensure that a **correlation test** has been performed and then recorded in the aircraft records" — always referring to "the specific equipment manufacturer's manuals and procedures".

The modern unit closes the paragraph: "The state-of-the art **Solid-State Flight Data Recorder (SSFDR)**… has a **Built-In Test Equipment (BITE) that establishes and monitors the mission fitness of the hardware**. BITE performs verification after storage (**read after write**) of flight data and status condition of the memory. These recorders have an **underwater acoustic beacon** mounted on its front panel which must be returned to their respective manufacturer's for battery servicing." Note what the AC does *not* state: no retention hours, no acquisition-unit architecture, no beacon frequency or life — those numbers in the bank's keys are course doctrine (F-4).

</details>

<details>
<summary><strong>2.19 The CVR in the AC layer — the last 30 minutes, the test/erase panel, the ULB</strong></summary>

AC 43.13-1B **¶12-24**: "CVR's are very similar to flight data recorders. They look nearly identical and operate in almost the same way. **CVR's monitors the last 30 minutes of flight deck conversations and radio communications.** The flight deck conversations are recorded via the **microphone monitor panel** located on the flight deck. **This panel is also used to test the system and erase the tape, if so desired.** Before operating the erase CVR mode, consult the operational manual of the manufacturer for the CVR." Playback discipline: "**Playback is possible only after the recorder is removed from the aircraft.**"

The solid-state system: "The **Solid State Cockpit Voice Recorder** system is composed of three essential components: **a solid state recorder, a control unit (remote mic amplifier), and an area microphone**. Also installed on one end of the recorder is an **Under water Locator Beacon (ULB)**. The recorder accepts **four separate audio inputs: pilot, copilot, public address/third crew member, and cockpit area microphone** and where applicable, rotor speed input and flight data recorder synchronization tone input."

That is the corpus's entire CVR doctrine: a 30-minute window of flight-deck audio, a panel that tests and erases, playback on the bench, a beacon on the recorder. The endless-loop mechanics, the ground-only erase interlock and the test-tone procedure that the bank's AV-271 items test are consistent with it — and are **not written in it**; the confrontation records them item by item (partial ground, SEM LASTRO) rather than letting this sheet pretend otherwise.

</details>

<details>
<summary><strong>2.20 Fault isolation as the workbooks practise it — BITE first, history as evidence, the manual decides</strong></summary>

No workbook names a fault-isolation method (F-3). What the sources *do* describe, assembled in their own words, is a consistent practice:

1. **Let the system speak first.** Monitoring systems monitor themselves as well as the aircraft (unit 2.3); the FMC "continuously monitors its entire systems and inputs for faults" (unit 2.7); the SSFDR's BITE verifies its own memory read-after-write (unit 2.18). The first diagnostic instrument is the system's own test — ECAM/EICAS/FMS BITE — run from the maintenance panel (units 2.3, 2.6).
2. **Read what was recorded.** Faults are *listed* (ECAM primary display), fault *messages* are *retrieved* (FMS), failure-event *parameters* are *recorded automatically* and by the crew's event button (EICAS, unit 2.5) — so an intermittent fault that passes a ground test still leaves its history, and the history is evidence to work from, not noise to erase (the MCDP's ERASE button exists under the manual's discipline, unit 2.6).
3. **Follow the trace to the LRU — then stop and open the manual.** BITE's maintenance pages "call out line replaceable units to which faults have been traced" (unit 2.7); at exactly that point both workbook passages hand over: "Follow the manufacturer's guidelines when testing ECAM and related systems" · "Follow manufacturers' procedures for interfacing with maintenance data information."

Named techniques beyond this — half-split chief among them — are real, examinable course doctrine with **no home in these sources** (F-3); the confrontation records the items that test them as SEM LASTRO, keys uncontradicted.

</details>

---

## 3. Formulas, values and relations

| Relation / value | Statement | Trap |
|---|---|---|
| BITE | **Built-in test equipment** — standard for monitoring systems to monitor **themselves as well as** the aircraft systems (Ch. 10, ECAM) | BITE is built in, not a test box you connect; and it watches the watcher too |
| ECAM modes | **Flight phase · advisory · failure related · manual** — failure-related takes precedence over all others | Advisory/failure modes appear **automatically**; the manual mode is the one the crew selects |
| Master caution logic | Cancel silences the master light; the **dedicated annunciator stays lit until the condition is rectified**; cancelling **resets** the master for the next event | Cancelling does not clear the fault — it re-arms the warning |
| Annunciator colours | **Green** satisfactory · **yellow** caution — serious, monitor · **red** unsatisfactory — immediate attention/action | Yellow is not "satisfactory with notes": it demands further monitoring |
| EICAS recording | Failure-event parameters recorded **automatically**; crew **event record button** records the flight period on demand | This is a *maintenance* recording — not the FDR (which the handbook never describes) |
| ELT signal | **406.025 MHz**, digital, **every 50 seconds**, **5 watts**, **at least 24 hours** (Ch. 11) | 406 is the satellite channel; 121.5 in a modern ELT is the analog **homing** signal |
| Location accuracy | Doppler fix **2–5 km** · GPS-loaded signal **within 100 m** | The improvement comes from coordinates *inside* the signal, not from a better satellite |
| ELT inspection | Within **12 months** of the previous inspection (FAR 91.207): installation, battery corrosion, controls and crash sensor operation, sufficient signal at the antenna; battery expiry recorded **in the records and on the outside of the ELT** | The 12-month check is calendar-based — it is not replaced by the battery date |
| Legacy ELT test window | Activation only **from the top of the hour to 5 minutes past**, max **three audible sweeps**, dummy load fitted | The window belongs to the 121.5 generation that lacks TSO C-126 test circuitry |
| 406 test discipline | Direct-connect preferred · 50-ohm dummy load/antenna boot · radiated signal **< −51 dBW** · test set **≥ 12 m** away · output **17–26 dBm (50–400 mW)** | A metal hangar does **not** shield the signal from the satellites |
| AC FDR checks (¶12-23) | Sticker = next tape replacement date · inspect tape: broken/torn, feed, scribes recording for the **last hour** · replace at **< 20 h** remaining, run out, broken, after hard landing/severe turbulence, **1 year** in use · correlation test recorded | The AC's locator wording is tape-era ("radio transmitter"); the same paragraph's SSFDR has an **underwater acoustic beacon** |
| AC CVR (¶12-24) | Monitors the **last 30 minutes** of conversations and radio communications · panel tests and erases · playback **only after removal** · **four audio inputs** + ULB on the recorder | The 30 minutes is the AC's tape-era figure — the bank's modern CVR depth is course doctrine (F-4) |
| Values with NO corpus source (F-4) | ULB **37.5 kHz** · FDR retention **25 h** · ULB life **30 days** · ELT battery **> 1 h cumulative / 50 % life** | Standard doctrine, uncontradicted — and absent from workbook and AC alike; do not cite this sheet for them |

---

## 4. Summary — one fact per line

- A monitoring system's basic concept is automatic performance of monitoring duties for the pilot: detect, alert with aural and visual cues, display the corrective action.
- ECAM has two flight warning computers, a system data analog converter, separate signal generators and two monitors; its four modes are flight phase, advisory, failure related and manual.
- The failure-related ECAM mode takes precedence over all other modes; individual system faults are listed on the primary display.
- BITE stands for built-in test equipment; it is standard for monitoring systems to monitor themselves as well as the aircraft systems.
- ECAM flight warning computers self-test on startup; the maintenance panel tests annunciation and input/output continuity on demand, per the manufacturer's guidelines.
- EICAS is a two-monitor, two-computer system (second computer standby) that continuously monitors engine and airframe inputs, with caution/warning lights and aural tones.
- EICAS automatically records the parameters of a failure event for later maintenance review; the crew's event record button records a flight period on demand.
- The EICAS maintenance panel (MCDP) is for the exclusive use of technicians: BITE test switch, EVENT READ, MANUAL REC, ERASE and TEST, with system format selectors.
- FMS includes BITE: the FMC continuously monitors its systems and inputs for faults; maintenance retrieves fault messages and maintenance pages that call out the LRUs faults were traced to.
- In digital aircraft systems, self-monitoring, BITE and air-to-ground data links increase maintenance efficiency (Ch. 11).
- Annunciator colours are standardized: green satisfactory, yellow caution requiring further monitoring, red unsatisfactory requiring immediate attention or action.
- A master caution can be cancelled while its dedicated annunciator stays lit until the condition is rectified; cancelling resets the master caution for a subsequent event.
- Press-to-test energizes the whole annunciator system to confirm readiness — and often exposes failed bulbs.
- Aural warnings work with the annunciators: a bell sounds, for example, if the throttle is retarded with the gear not down and locked.
- An ELT is an independent, battery-powered transmitter activated by the excessive G-forces of a crash.
- A modern ELT transmits a digital signal every 50 seconds on 406.025 MHz at 5 watts for at least 24 hours, received worldwide by the Cospas-Sarsat LEOSAT/GEOSAT system and relayed via LUTs to MCCs.
- Doppler location fixes a 406 MHz signal within 2 to 5 kilometers; GPS coordinates loaded into the signal reduce the fix to within 100 meters.
- The 406 MHz signal carries unique registration information identifying the aircraft, owner and contacts, so alerts can be validated before rescue resources are deployed.
- ELTs are installed as far aft in the fuselage as practicable, with the G-force sensor aligned with the longitudinal axis; helicopter ELTs sit elsewhere with multidirectional activation devices.
- ELTs are easily removable with a portable antenna; a flight-deck panel alerts the pilot to activation and allows the ELT to be armed, tested and manually activated.
- ELTs are inspected within 12 months of the previous inspection (FAR 91.207) for installation, battery corrosion, operation of controls and crash sensor, and a sufficient signal at the antenna; built-in test equipment allows testing without transmitting an emergency signal.
- The inspection, with the new battery expiration date, is recorded in the maintenance records and on the outside of the ELT.
- Modern ELTs also transmit an analog 121.5 MHz homing signal; 121.5 MHz is no longer satellite-monitored, and older 121.5-only ELTs (.75 watt, often also 243.0 MHz) still satisfy FAR 91.207 except in new aircraft.
- Older ELTs often lack the built-in test circuitry of TSO C-126 units; their operational test uses a dummy load, only in the first five minutes of the hour, for no more than three audible sweeps.
- A 406 MHz broadcast is detected by the Cospas-Sarsat system regardless of where the ELT is or how briefly it transmits — a metal hangar does not shield it.
- 406 MHz testing prefers direct connection; over-air testing is avoided, uses the built-in test message, and requires prior coordination with Cospas-Sarsat and local ATC.
- 406 MHz test values: output 17–26 dBm (50–400 mW), radiated signal attenuated below −51 dBW with a 50-ohm dummy load or antenna boot, test set at least 12 meters from the antenna, ELT code verified against its Cospas-Sarsat registration, aural and visual indicators checked, g switch operationally checked.
- The Airframe handbook contains no FDR, CVR or underwater-locator section; its only recorder behaviour is the EICAS maintenance event recording.
- In the AC layer, the FDR is housed in a crush-proof, fire-resistant container near the tail, with a locator to help investigators find it under water; its checks are the tape-replacement sticker, magazine/tape inspection (scribes recording for the last hour), the tape replacement conditions and a recorded correlation test.
- In the AC layer, the CVR monitors the last 30 minutes of flight-deck conversations and radio communications; the microphone monitor panel tests the system and erases the tape; playback is possible only after the recorder is removed; the solid-state CVR has a recorder, a control unit (remote mic amplifier), an area microphone, four audio inputs and a ULB.
- Fault isolation in the workbooks is a practice, not a named method: run the system's own BITE first, read the recorded fault history, follow the trace to the LRU — then follow the manufacturer's procedures.
- The ULB's 37.5 kHz pulse, the FDR's 25-hour retention, the ULB's 30-day life and the ELT battery 1-hour/50 % rule are **not in the workbooks or the AC** — flagged as course doctrine (F-4), not taught here.

---

## 5. Application & exam traps

1. **BITE is not a test set.** It is *built-in* test equipment — the system's own self-monitoring (Ch. 10's definition). An answer that has the technician "connect the BITE" has confused it with external test equipment; the technician *runs* BITE from the maintenance panel (PP-400-012).
2. **The handbook's recorder is not the FDR.** The only recording the workbook teaches is EICAS event recording for *maintenance*. Items about crash recorders (AF-290-013/014/015) live on the **AC ¶12-23/¶12-24** layer they themselves cite — tail housing, tape checks, the 30-minute CVR window. Do not let a summary pretend Ch. 10 or 11 describes them (F-2).
3. **406 detects, 121.5 homes.** In a modern ELT the satellite channel is the **digital 406.025 MHz** burst; 121.5 MHz is the analog **homing** signal, no longer satellite-monitored (AV-273-001). 243.0 MHz is the legacy military frequency, being phased out.
4. **The G-switch reads the flight direction.** Activation is by crash deceleration with the sensor **aligned with the longitudinal axis** — which is why mounting orientation is an airworthiness item and why a mis-oriented or faulty G-switch is the first suspect when an ELT fires with no impact (AV-273-002, AV-273-005).
5. **Twelve months, calendar, regardless of the battery.** The ELT inspection interval is 12 months from the previous inspection and covers installation, battery corrosion, controls, crash sensor and antenna signal (AV-273-003). The battery *replacement* rule (1 cumulative hour / 50 % life) is a different fact — and it is FAR doctrine the chapter does not print (F-4).
6. **Testing an ELT is an emergency-signal discipline.** BITE exists so the test does **not** transmit (406 units); the legacy units that lack test circuitry get a dummy load, the first five minutes of the hour, three sweeps maximum. On 406, a hangar is not a shield and any broadcast is detected — direct-connect, attenuate below −51 dBW, coordinate before any over-air test.
7. **Cancelling a master caution clears nothing.** The dedicated annunciator stays lit until the condition is rectified; cancelling only re-arms the master light for the next event. "Cancel = fixed" is the trap the chapter's logic sentence was written against.
8. **Recorded history outranks a passed test.** The workbooks' recording functions exist so intermittent faults leave evidence (EICAS event record, FMS fault messages). A ground BITE that reports no fault does not erase recorded exceedance flags — the flags are data of real events, investigated through the sensing chain (PP-400-019).
9. **"Isolation" in Ch. 10 is a vacuum table.** The chapter's only "Isolation Procedure" isolates *vacuum-system leaks* (V01 territory). Avionics fault isolation in the workbooks is the BITE/maintenance-panel practice of unit 2.20 — and the named **half-split** method, however standard, is in **neither** workbook nor the AC (AV-267-001 — SEM LASTRO, F-3).
10. **Know which layer your fact lives on.** ELT doctrine = Ch. 11 (workbook). FDR housing/inspection and CVR function = AC ¶¶12-23/12-24 (acceptable methods). Retention hours, acquisition units, beacon frequency/life, half-split = course doctrine with no corpus home. The exam keys all four layers alike; an honest summary labels them.

---

## 6. Complements by agency

**TC (Transport Canada).** The listing anchors V06 to **TC Avionics E 27.0** — "Recording and Emergency Systems": 27.1 CVR, 27.2 FDR, 27.3 ELT, 27.4 ULD (the AV-27× set, 18 items, confronted item by item, **all draft** — F-1). The pattern of this wave is the mirror image of wave 39's: there, half the TC set was workbook-faithful and half course register; here, **only the ELT family (27.3) has a workbook home** (Ch. 11's complete section), the AF-290 recorder items live on the AC layer they cite, and the whole CVR/FDR/ULD depth of 27.1/27.2/27.4 — loop mechanics, erase interlocks, 25-hour retention, FDAU architecture, 37.5 kHz, 30-day beacon life — is course doctrine with no source in the corpus (16 SEM LASTRO, dispositions split between reattribution to the AC where the AC genuinely carries the fact and the owner's "Reference pending" pattern where nothing does). AV-267 (26.7, fault isolation) was routed to this sheet by waves 35/38 and is confronted here: the named method is absent from every source (F-3).

**FAA.** The workbook layer is the agency's own: 31B Ch. 11's ELT section is the fullest single-system maintenance text in the avionics family (installation, the FAR 91.207 inspection, two generations of equipment, a complete testing doctrine), and Ch. 10's monitoring blocks define BITE for the whole programme. The acceptable-methods layer the bank itself cites was verified verbatim for this sheet (AC 43.13-1B Ch. 12): **¶12-23** FDR housing, inspection checks, tape replacement conditions, SSFDR BITE and underwater acoustic beacon · **¶12-24** CVR 30-minute monitoring, microphone monitor panel (test and erase), solid-state components, four audio inputs, ULB · **¶12-22** the ELT inspection record under 91.207(d). The FAA bank's own recorder/ELT items (FAA-AIR-09-005/008/009/010 in `data/faa-airframe/09_commNav.json`) belong to the FAA confrontation phase (§9 order) and receive no verdict in this wave.

**ANAC.** The listing anchors this sheet to **ANAC AVI.07** (aviônicos — inspeção de aviônicos). The confronted AME bank carries no ANAC-anchor items for V06, and no RBAC/IS text was imported; the anchor is recorded as the listing states it, at awareness of scope only. ANAC-bank items in V06 territory (ANAC-AVI-07-004/009 in `data/anac-avi/07_inspecao_avionicos.json`) are registered for the ANAC confrontation phase — they receive no verdict in this wave. PT-BR terminology twins for the concepts of this sheet belong to **D-ANAC02** (Layer 2).

**EASA.** No badge: Part-66 Appendix I was not imported, so neither scope nor depth is demonstrated for EASA (Module 5/13 territory by analogy only; analogy is not a badge).

---

## 7. References & traceability

- **Fonte workbook (1):** FAA-H-8083-31B *AMT Airframe* (2023), Chapter 10 — "Aircraft Systems": the EFIS/ECAM lead-in ("The basic concept behind ECAM (and other monitoring systems) is automatic performance of monitoring duties for the pilot…"); "Electronic Centralized Aircraft Monitor (ECAM)" (two monitors; two flight warning computers; system data analog converter; signal generators; four modes — flight phase, advisory, failure related, manual; failure-related precedence; color coding; self-test on startup; the maintenance panel; "BITE stands for built-in test equipment. It is standard for monitoring systems to monitor themselves as well as the aircraft systems"; input continuity testing; faults listed on the primary display; "Follow the manufacturer's guidelines when testing ECAM and related systems"); "Engine Indicating & Crew Alerting System (EICAS)" (same monitoring objective; engine + airframe parameters; two-monitor, two-computer architecture with standby; continuous monitoring; display select panel; "a unique feature that automatically records the parameters of a failure event"; the event record button; recorded data examples; maintenance diagnosis on the lower screen; "EICAS uses BITE for systems and components. A maintenance panel is included for technicians", Figure 10-125 — the MCDP with BITE test switch, EVENT READ, MANUAL REC, ERASE, TEST); "Warnings & Cautions" — Annunciator Panels (purpose; the green/yellow/red code; centralized systems; master caution lights and their cancel/reset logic; press to test) and Aural Warning Systems (tones and phrases; the gear bell; the transport-category alert list); "Flight Management System (FMS)" (the BITE passage only — continuous monitoring of systems and inputs; retrievable system-generated and pilot-recorded fault messages; maintenance pages calling out LRUs; "Follow manufacturers' procedures for interfacing with maintenance data information"; the FMS itself is V05's). Local extraction read in full for waves 35/39/40: `~/workspace/.scratch/v06/ch10-31b.txt`.
- **Fonte workbook (2):** FAA-H-8083-31B, Chapter 11 — "Aircraft Communication and Navigation Systems": "Digital Aircraft Systems" ("Self-monitoring, built-in test equipment (BITE) and air-to-ground data links increase maintenance efficiency"); "Emergency Locator Transmitter (ELT)" (definition — independent, battery powered, G-activated; 406.025 MHz digital every 50 seconds, 5 watts, at least 24 hours; Cospas-Sarsat LEOSAT/GEOSAT, LUT, MCC, NOAA; EPIRB/PLB note; FAR 91.207 requirement and the 12-month inspection list; built-in test equipment facilitating testing without an emergency transmission; the maintenance-record and on-unit battery-date records; installation far aft, G-sensor aligned with the longitudinal axis, helicopter multidirectional devices; Doppler location within 2 to 5 kilometers; GPS-loaded signals within 100 meters; unique registration information; removability and portable antenna; the flight-deck panel — alert, arm, test, manual activation; the 121.5 MHz analog homing signal and the end of satellite monitoring; 406 not FAA-mandated, .75-watt legacy units, 243.0 MHz phase-out; the legacy 12-month inspection/test, TSO C-126 test circuitry, the dummy load and the first-five-minutes/three-sweeps rule); "Testing Considerations for 406 MHz ELTs" (SAR false-alarm danger; detection regardless of place or duration; direct-connect preferred, over-air avoided; antenna boot/direct connection; metal hangars do not shield; 50-ohm dummy load and the −51 dBW attenuation limit; the built-in test message; Cospas-Sarsat and ATC coordination; the 12-meter test-set distance; each mode and frequency); "406 MHz Testing" (17–26 dBm output; correct-frequency verification by self-test and test set; ELT code registration verification; aural/visual indicator checks; the g-switch operational check; water-activated circuit check; reset). Local extraction: `~/workspace/.scratch/v06/ch11-31b.txt`.
- **Co-source (acceptable methods), where the bank items cite it:** AC 43.13-1B (Change 1), Chapter 12 — ¶12-23 "Flight Data Recorder" (crush-proof container near the tail; fire-resistant tape unit; the locator for finding the unit under water; inspection checks a–e: sticker date, magazine/tape inspection with scribes recording for the last hour, tape replacement conditions including <20 hours remaining and 1 year in use, the recorded correlation test; the SSFDR with BITE read-after-write verification and the front-panel underwater acoustic beacon returned to the manufacturer for battery servicing — verified verbatim); ¶12-24 "Cockpit Voice Recorders (CVR)" (monitors the last 30 minutes of flight deck conversations and radio communications; the microphone monitor panel used to test and erase; playback only after removal; the solid-state CVR — recorder, control unit (remote mic amplifier), area microphone, ULB on one end, four audio inputs, rotor-speed and FDR synchronization tone inputs — verified verbatim); ¶12-22 (the ELT inspection record under 14 CFR 91.207(d); the G-switch note; ELT test timing in the first five minutes of the hour, three sweeps). Local copy: `~/workspace/hangar101/fontes/AC-43.13-1B.pdf`.
- **Curriculum anchors:** listing v2 §4.1 (V06 — Class B · A/A/A · L2–3 · TC Avionics E 27.0 · FAA AMA · ANAC AVI.07) and §6.2 (31B Ch. 10 → V01 + V05 + V06; Ch. 11 → V02 + V03 + V04, with the ELT section and the Digital Aircraft Systems BITE sentence read for this sheet as recorded above — the listing's workbook cell for V06 is "8083-31B Cap. 10/11"). No discrepancy between the brief and the listing.
- **Absence verifications (full-text search, this production):** *flight data recorder* — 0 occurrences in the full FAA-H-8083-31B text · *underwater locator / ULB* — 0 in the 31B · *cockpit voice recorder* — only the Figure label in Ch. 16 ("FLIGHT DECK VOICE RECORDER — 800 OHMS") · *half-split / half split* — 0 in the 31B and in AC 43.13-1B · *acquisition unit / FDAU / DFDAU* — 0 in the 31B and in the AC · *37.5* (kHz) — 0 in both (the single 31B hit is a fuselage station number) · the ELT battery cumulative-hour/50 % rule — 0 in Ch. 11 and in the AC. These absences ground flags F-2/F-3/F-4 and the SEM LASTRO verdicts of the confrontation.
- **Three-review gate (recorded):** technical fidelity — **PASS WITH FLAGS** (F-2, F-3, F-4: every absence above confirmed by full-text search before any gap was declared; the sheet teaches the workbook register and the AC layer, each labelled, and nothing else) · curricular — **PASS WITH FLAGS** (F-1: anchor sets all draft; F-2: the seal is sustained on the demonstrated trunk — ELT scope/depth complete in Ch. 11, monitoring/BITE complete in Ch. 10, recorder scope at the AC layer the bank itself cites — with the TC 27.1/27.2/27.4 course depth declared beyond the corpus, per the seal rule) · examiner — **PASS** (unicity checked against the 26 confronted items; §5 traps are the bank's real patterns: BITE-as-test-box, the wrong recorder layer, 406 vs 121.5, G-switch orientation, the 12-month calendar, ELT test discipline, master-caution logic, history vs passed BITE, the vacuum "isolation" namesake, layer awareness). → **Approved for the batch integration** (not published — owner's decision).
