# V05 — Autoflight, Flight Director, FMS & Autoland

**Layer 1 — Avionics · Class C · Depth A/A/A · L3**
Curriculum anchors: **TC Airframe 30.0 / Avionics E · FAA AMA · ANAC AVI.06**

> **Fonte workbook:** FAA-H-8083-31B *AMT Airframe* (2023), **Chapter 10 — Aircraft Systems**, the chapter's autoflight span: "Autopilot Systems", "Basis for Autopilot Operation", "Autopilot Components" (Sensing Elements; Computer & Amplifier; Output Elements; Command Elements; Feedback or Follow-up Element), "Autopilot Functions", "Yaw Dampening", "Automatic Flight Control System (AFCS)", "Flight Director Systems", "Flight Management System (FMS)", and "Autopilot System Maintenance" — **plus** the supporting passages of **Chapter 11 — Aircraft Communication and Navigation Systems** (the INS/IRS integration passage and the GPS position passage) for the FMS sensor web, and the **Chapter 2** definition of Dutch roll for the yaw damper unit. Co-source where the bank items themselves cite it: AC 43.13-1B Ch. 12, **¶12-18** (autopilot systems — verified verbatim), **¶12-17** (GPS database updating — verified verbatim), **¶12-16** (area navigation waypoints — verified verbatim) and **¶12-27** (data bus — verified verbatim in wave 38). Chapter 10 is shared: its instrument blocks feed V01, its recorder/ELT blocks feed V06 — those blocks are **flagged as boundaries, not taught here** (see §1).

> 📖 **Read the original:** this sheet is a study summary, not a substitute for the manuals. The full texts are in the Hangar 101 **Library** — FAA-H-8083-31B, Chapters 10 and 11. Exam answers and shop decisions come from the manuals and the aircraft documentation, never from this page alone.

**Badges:** TC · FAA · ANAC — EASA badge withheld (Part-66 Appendix I not imported; no EASA scope/depth demonstrated for this sheet). Class C per the listing: same subject, different approach — the workbook teaches autoflight as an **element architecture** (sensing, computing, output, command, feedback) that grows into the AFCS and the FMS, while the TC course register organises the same systems by **loop structure and guidance modes** (inner/outer loop, LNAV/VNAV, fail classes). The trunk common to both registers is what this sheet teaches; the course-only register is flagged, not filled (F-2).

> ⚑ **Gate flags carried by this sheet:**
> - **F-1 (curricular):** the TC anchor question sets confronted for V05 (AF-300 in the Airframe file, AV-25× in the E-rating file) are **all draft** in the bank; the verdicts in the confrontation rest on the workbooks and on the AC paragraphs the items themselves cite.
> - **F-2 (scope — the course-register gap):** five pieces of standard course vocabulary are **absent from both workbooks**. Verified by full-text search of FAA-H-8083-31B Chapters 10 and 11 (and, where marked, of the whole handbook and of AC 43.13-1B): **LNAV / VNAV** — 0 occurrences in the whole 31B · **inner loop / outer loop** — 0 in the whole 31B · **AIRAC / 28-day database cycle** — 0 in the 31B and in the AC · **fail-passive / fail-operational** — 0 in the 31B and in the AC · **Mach trim** — 0 in the whole 31B and in the AC. The workbooks teach the same systems in their own words — error correction, position-based vs rate-based control, the five elements, the FMC and its data buses. This sheet teaches exactly that and flags the rest as a gap — it does not reconstruct LNAV/VNAV guidance, loop taxonomy, autoland fail classes or Mach trim scheduling from memory (fidelity law). Fourteen bank items are keyed on the absent register; they are recorded as SEM LASTRO in the confrontation and are the natural candidates for named imported sources in the §9 enrichment phase.
> - **F-3 (scope — autothrottle and autoland depth):** the chapter **names** the autothrottle ("an auto-throttle function that automatically controls engine thrust"; a "thrust management computer that controls the autothrottle functions") and states that AFCS integration makes "auto landings possible"; its mode names — IAS HOLD, MACH HOLD, SPEED SELECT, AUTOLAND — exist only as **labels on the AFCS panel figure**. Behaviour in speed mode, the flare law, rollout guidance and the fail-passive/fail-operational taxonomy are **not taught** in the workbooks. This sheet teaches the naming and flags the depth as a gap.
> - **F-4 (scope):** *coupled approach* is an **AC ¶12-18 kind** ("three axes with coupled approach capability"), not a chapter term — the chapter's own approach doctrine lives in the flight director and AFCS passages (ILS signals presented as commands; glideslope modes integrated so autolandings are possible). The sheet teaches both layers and says which is which.

---

## 1. Topic map — what this sheet covers, and where it stops

| # | Unit | Workbook section | Depth | Status |
|---|------|------------------|-------|--------|
| 1 | What an autopilot is — and its primary purpose | 31B Ch. 10, Autopilot Systems | A | ✅ Covered |
| 2 | One, two, three axes — and the wing leveler | 31B Ch. 10, Autopilot Systems | A | ✅ Covered |
| 3 | Error correction — position-based vs rate-based | 31B Ch. 10, Basis for Autopilot Operation | A · L3 | ✅ Covered |
| 4 | Sensing elements — gyros, turn coordinator, altitude control | 31B Ch. 10, Autopilot Components — Sensing Elements | A | ✅ Covered |
| 5 | The computing element — channels, analog and digital | 31B Ch. 10, Autopilot Components — Computer & Amplifier | A | ✅ Covered |
| 6 | Output elements — servos, capstans and bridle cables | 31B Ch. 10, Autopilot Components — Output Elements | A | ✅ Covered |
| 7 | Command elements — the flight controller | 31B Ch. 10, Autopilot Components — Command Elements | A | ✅ Covered |
| 8 | Feedback / follow-up — the closed loop that stops overcorrection | 31B Ch. 10, Autopilot Components — Feedback or Follow-up Element | A · L3 | ✅ Covered |
| 9 | A channel at work — rudder, aileron, elevator; altitude hold and altitude select | 31B Ch. 10, Autopilot Functions | A | ✅ Covered |
| 10 | Yaw dampening — and the Dutch roll it suppresses | 31B Ch. 10, Yaw Dampening; Ch. 2, Dutch Roll | A | ✅ Covered |
| 11 | AFCS — the integration level: flight director, autothrottle, autoland | 31B Ch. 10, Automatic Flight Control System (AFCS) | A | ✅ Covered |
| 12 | Flight director — an autopilot without the servos | 31B Ch. 10, Flight Director Systems | A · L3 | ✅ Covered |
| 13 | The flight director on approach — ILS commands | 31B Ch. 10, Flight Director Systems | A | ✅ Covered |
| 14 | The FMS — a master computer over the whole flight | 31B Ch. 10, Autopilot Systems (introduction) + Flight Management System (FMS) | A · L3 | ✅ Covered |
| 15 | The FMC and its data-bus web | 31B Ch. 10, Flight Management System (FMS) | A · L3 | ✅ Covered |
| 16 | The CDU — the crew's interface with the FMS | 31B Ch. 10, Flight Management System (FMS) | A | ✅ Covered |
| 17 | The FMS database and BITE — stored flight plans, monitored inputs | 31B Ch. 10, Flight Management System (FMS) | A | ✅ Covered (BITE named; the fault-isolation method is V06) |
| 18 | Autopilot maintenance — inspection, cable tension, the operational check, override and disconnect | 31B Ch. 10, Autopilot System Maintenance | A | ✅ Covered |
| 19 | The AC inspection list — kinds of autopilot and the items that demand attention | AC 43.13-1B ¶12-18; ¶12-17; ¶12-16 (co-source) | A | ✅ Covered |

**Boundaries — in the source chapters but NOT in this sheet (flagged, not taught):**
- **Flight instruments and gyros as instruments** (attitude, heading, turn coordinator, air data) — the sensing elements' own sheet is **V01**; this sheet takes them only as autopilot inputs.
- **Displays** — EADI, EHSI, EFIS as display systems — routed to **V04**. The flight director's command bars are taught here as a *function*; the display hardware is V04's.
- **Navigation sensors as systems** (VOR, ILS, GPS, INS/IRS doctrine) — routed to **V02**; this sheet takes only their role as FMS/AFCS inputs.
- **Radio altimeter, transponder, TCAS** — routed to **V03**. The radio altimeter is the autoland system's height source in course doctrine — but the flare law built on it is **not in the workbooks** (F-3).
- **Recorders, ELT, BITE depth and fault-isolation method** — routed to **V06**. BITE is *named* here (unit 2.17) because the FMS section names it, including fault messages and maintenance pages; the isolation trade belongs to V06.
- **EICAS/ECAM depth** — the FMC talks to them (unit 2.15); their own doctrine is **P07** (engine indication) and **V04** (displays).
- **Avionics wiring, bonding, power distribution** — routed to **V07** (31B Ch. 9).
- **LNAV/VNAV guidance, inner/outer loop taxonomy, AIRAC cycle, fail-passive/fail-operational autoland classes, Mach trim** — not a boundary inside the chapters: they are **not in the workbooks at all** (F-2). No sheet of this wave teaches them; the gap is registered for the source-enrichment phase.

---

## 2. The concepts

<details>
<summary><strong>2.1 What an autopilot is — and its primary purpose</strong></summary>

An **autopilot** (automatic pilot system) controls the aircraft **without the pilot directly maneuvering the controls**. It maintains the aircraft's attitude and/or direction and **returns the aircraft to that condition when it is displaced from it**, keeping the aircraft stabilized laterally, vertically and longitudinally.

"The **primary purpose** of an autopilot system is to **reduce the work strain and fatigue of controlling the aircraft during long flights**." Most autopilots have **manual and automatic modes**: in manual mode the pilot selects each maneuver and makes small inputs into the controller, and the system moves the control surfaces to perform it; in automatic mode the pilot selects the attitude and direction desired for a flight segment, and the autopilot attains and maintains those parameters. The pilot selects and supervises — the system flies what was selected.

</details>

<details>
<summary><strong>2.2 One, two, three axes — and the wing leveler</strong></summary>

Autopilot systems provide for **one-, two-, or three-axis control** of an aircraft:

- **Single-axis** — controls the **ailerons** only. These are **wing leveler** systems, usually found on light aircraft (the chapter's example is vacuum-operated, with the turn coordinator as its sensing element and a diaphragm cable servo moving the ailerons).
- **Two-axis** — controls the **ailerons and elevators**.
- **Three-axis** — controls the **ailerons, elevators and the rudder**.

Two- and three-axis systems are found on aircraft of all sizes. The acceptable-methods layer states the same classification as the **kinds of autopilot** and adds the capability step the bank tests: "There are three kinds of autopilot; **two axes, three axes, and three axes with coupled approach capability**" (AC 43.13-1B ¶12-18 — see unit 2.19).

</details>

<details>
<summary><strong>2.3 Error correction — position-based vs rate-based</strong></summary>

"**The basis for autopilot system operation is error correction.**" When an aircraft fails to meet the conditions selected, an **error** is said to have occurred; the autopilot automatically corrects that error and restores the aircraft to the flight attitude desired by the pilot. Two basic ways of doing it:

- **Position-based** — the system memorizes the desired aircraft attitude and manipulates the controls so that **any deviation from that attitude** is corrected; the aircraft is returned to the attitude itself.
- **Rate-based** — the system uses information about the **rate of movement** of the aircraft and moves the control surfaces to **counter the rate of change** that causes the error.

"**Most large aircraft use rate-based autopilot systems.** Small aircraft may use either." Every other unit of this sheet is this one idea with hardware attached: sense the error, compute the correction, move the surface, and feed back the progress.

</details>

<details>
<summary><strong>2.4 Sensing elements — gyros, turn coordinator, altitude control</strong></summary>

Most autopilot systems consist of **four basic elements** — sensing, computing, output and command — plus switches and auxiliary units; many advanced systems add a **fifth element: feedback or follow-up** (unit 2.8).

The **sensing elements** are "the **attitude (or vertical) and directional gyros, the turn coordinator, and an altitude control**". These units sense the movements of the aircraft and generate electric signals the autopilot uses to take the corrective action needed. The sensing gyros may live in the flight-deck instruments or be remotely mounted — remote gyro sensors drive the panel displays *and* provide the input signals to the autopilot computer. Modern digital autopilots may use MEMS gyros, solid-state accelerometers and magnetometers; rate-based systems may use no gyros at all; and navigation information is integrated via **digital data bus** connection to avionics computers. The altitude control is a pressure-sensing unit — an **altitude pressure diaphragm** — that generates error signals when the aircraft moves from a preselected altitude (unit 2.9).

</details>

<details>
<summary><strong>2.5 The computing element — channels, analog and digital</strong></summary>

The **computing element** interprets the sensing-element data, integrates commands and navigational input, and sends signals to the output elements to move the flight controls as required. An **amplifier** strengthens the signal for processing, if needed, and for the output devices such as servo motors; in an analog autopilot, the amplifier and its associated circuitry **are** the computer.

Information is handled in **channels** corresponding to the axis of control — **pitch channel, roll channel, yaw channel**. Digital systems use solid-state microprocessor computers and typically amplify only the signals sent to the output elements. In a modern distributed AFCS there may be **no central autopilot computer** at all: functionality is distributed across interrelated computers, with **intelligent servos** handling some of the error-correction calculations (unit 2.11).

</details>

<details>
<summary><strong>2.6 Output elements — servos, capstans and bridle cables</strong></summary>

The **output elements** are **the servos that cause actuation of the flight control surfaces** — independent devices for each control channel, integrated into the regular flight control system. The actuation follows the aircraft's own control technology:

- **Cable-actuated systems** — electric servo motors or electro-pneumatic servos. Of the electric types, one drives the output shaft through **reduction gears**, starting, stopping and reversing with the computer's commands; the other uses a **constantly running motor** geared to the shaft through **two magnetic clutches** — energizing one clutch turns the shaft one way, the other clutch the opposite way. The motor drives the control run through a **capstan and bridle cable** (Figure 10-109).
- **Hydraulically actuated systems** — **electro-hydraulic servos**: control valves that direct fluid pressure to the surface actuators; when the autopilot is not engaged they let fluid flow unrestricted for normal operation, and they can incorporate **feedback transducers**.
- **Digital fly-by-wire aircraft** — the **same actuators** carry out manual and autopilot maneuvers; engaged, they respond to the autopilot rather than exclusively to the pilot.

One rule covers all of them: "**autopilot servos must allow unimpeded control surface movement when the autopilot is not operating.**"

</details>

<details>
<summary><strong>2.7 Command elements — the flight controller</strong></summary>

The **command unit, called a flight controller, is the human interface of the autopilot**: it lets the pilot tell the autopilot what to do. Pressing the desired function buttons sends instruction signals to the autopilot computer, enabling it to activate the proper servos. Level flight, climbs, descents, turning to a heading, or flying a desired heading are among the choices on most autopilots — and radio navigational aids can be selected to issue commands **directly** to the autopilot computer.

In addition to the on/off switch on the controller, most autopilots have a **disconnect switch on the control wheel(s)**, operated by thumb pressure, to disengage the system should a malfunction occur or any time the pilot wishes to take manual control (the maintenance side of the disconnect is unit 2.18; the AC's alert requirements are unit 2.19).

</details>

<details>
<summary><strong>2.8 Feedback / follow-up — the closed loop that stops overcorrection</strong></summary>

As the autopilot maneuvers the controls toward a desired attitude, it must **reduce the correction as the attitude is nearly attained**, so the controls and the aircraft come to rest on course. Without that reduction, "the system would **continuously overcorrect**": the surface would stay deflected until the attitude is reached, momentum would carry the aircraft past it, the sensor would detect a new error, and the correction process would begin all over again.

The mechanism is the **feedback (follow-up) signal**: transducers on the surface actuators or in the servo units generate signals that **progressively reduce the error message** as the correction proceeds. In a rate system, follow-up signals of **opposite polarity and increasing magnitude** counter the error signal until the correct attitude is restored; a **displacement follow-up** system uses control-surface pickups to cancel the error message when the surface has been moved to the correct position. "Feedback completes a loop… **This is called a closed-loop system.**" A failed or degraded feedback path is therefore the chapter's own explanation of an autopilot that **hunts** — oscillating around the selected value instead of settling on it.

</details>

<details>
<summary><strong>2.9 A channel at work — and altitude hold vs altitude select</strong></summary>

The chapter walks one simple analog system channel by channel; the pattern is the same in all three:

- **Rudder channel** — receives **two** signals: a **course signal** from the compass system, proportional to the angular displacement from the preset heading, and a **rate signal** from the turn-and-bank indicator gyro, proportional to the rate of turn. Combined and amplified, they drive the rudder servo; as the rudder moves, the follow-up signal builds in opposition, and when the two signals are equal the servo stops; on course, the course signal falls to zero and the follow-up returns the rudder to streamline.
- **Aileron channel** — input from a transmitter in the gyro horizon indicator; any movement about the longitudinal axis develops a correcting signal, amplified and phase-detected, driving the aileron servo under the same follow-up discipline.
- **Elevator channel** — the same circuits, detecting and correcting **pitch attitude** changes.

Altitude adds the pressure-sensing element: the remotely mounted **altitude pressure diaphragm** generates error signals when the aircraft moves from a preselected altitude — the **altitude hold** function — and those signals control the **pitch servos**. An **altitude select** function sends signals continuously to the pitch servos until the preselected altitude is reached; the aircraft then maintains it on altitude hold signals.

</details>

<details>
<summary><strong>2.10 Yaw dampening — and the Dutch roll it suppresses</strong></summary>

"Many aircraft have a tendency to **oscillate around their vertical axis** while flying a fixed heading. Near continuous rudder input is needed to counteract this effect. **A yaw damper is used to correct this motion.**" The yaw damper may be part of an autopilot system or a **completely independent unit**. It receives error signals from the **turn coordinator rate gyro**, and the oscillating yaw motion is counteracted by **rudder movement made automatically by the rudder servo(s)** in response to the polarity and magnitude of the error signal.

The motion it counters has a name the Airframe handbook gives in its aerodynamics chapter: "**A Dutch Roll is an aircraft motion consisting of an out-of-phase combination of yaw and roll. Dutch roll stability can be artificially increased by the installation of a yaw damper**" (Chapter 2, Dutch Roll). The yaw damper works the **yaw axis through the rudder** — it does not steer headings (that is the roll channel flying a course signal) and it does not level wings.

</details>

<details>
<summary><strong>2.11 AFCS — the integration level: flight director, autothrottle, autoland</strong></summary>

"An aircraft autopilot with many features and various autopilot related systems integrated into a single system is called an **automatic flight control system (AFCS)**." Once found only on high-performance aircraft, AFCS now appears on modern aircraft of any size. What integration adds beyond an ordinary autopilot: the extent of **programmability**, the level of **integration of navigational aids**, the integration of **flight director and autothrottle systems**, and the combining of the command elements of all of them into **a single integrated flight control human interface** — one panel commanding flight directors, autopilots, autothrottles, autoland and navigational aids, with mode selections for many features made from that single interface (Figure 10-112; its labels include IAS HOLD, MACH HOLD, SPEED SELECT and AUTOLAND).

Two sentences carry the autothrottle and the autoland in the workbook, and they are taught here at exactly their own weight: elaborate autopilot systems integrate "**an auto-throttle function that automatically controls engine thrust** that makes auto landings possible", and "it is at the AFCS level of integration that an autothrottle system is integrated into the flight director and autopilot systems with glide scope modes so that **auto landings are possible**." Modern general-aviation AFCS are fully integrated with digital AHRS and navigational aids including glideslope, with distributed computer architecture and intelligent servos; small GA aircraft produced with AFCS may lack the throttle-dependent features. How the autothrottle behaves mode by mode, and how an autoland flares, rolls out and tolerates failures, the workbooks do **not** teach (F-3).

</details>

<details>
<summary><strong>2.12 Flight director — an autopilot without the servos</strong></summary>

A **flight director system** computes and indicates **the aircraft attitude required to attain and maintain a preselected flight condition**. A **command bar** on the attitude indicator shows the pilot **how much and in what direction** the attitude must be changed to achieve the desired result — relieving the pilot of the mental calculations of instrument flight: interception angles, wind-drift correction, rates of climb and descent.

The chapter's definition is the bank's tested sentence: "**Essentially, a flight director system is an autopilot system without the servos.** All of the same sensing and computations are made, but **the pilot controls the airplane** and makes maneuvers by following the commands displayed on the instrument panel." The display technique is a visual reference: a symbol representing the aircraft is **flown into the command bar** positioned by the flight director. The displaying instrument is the flight director indicator (FDI), attitude director indicator (ADI) or electronic attitude director indicator (EADI). Flight director systems can be part of an autopilot system or exist on aircraft with no full autopilot at all, and many autopilot systems allow the flight director display to be engaged or disengaged independently — so **director on, autopilot off** is a normal configuration: the bars command, the pilot's hands execute.

</details>

<details>
<summary><strong>2.13 The flight director on approach — ILS commands</strong></summary>

Flight director systems are designed to offer their greatest assistance during the **instrument approach** phase. Selection of the VOR function on the flight director control panel links the computer to the omnirange receiver: the pilot selects a desired course and the director displays the **bank attitude necessary to intercept and maintain** it, with wind-drift allocations and intercept-angle calculation performed automatically.

On the ILS, **localizer and glideslope signals are transmitted through the receivers to the computer and presented as command indications**, letting the pilot fly the optimum approach path on the director. With **altitude hold** engaged, level flight is maintained during maneuvering and the procedure turn — and "**altitude hold automatically disengages when the glideslope is intercepted**." Once inbound on the localizer, the command signals are maintained in a centered, zero condition; interception of the glideslope causes a **downward indication of the command pitch indicator**, and any deviation from the proper glideslope path causes a **fly-up or fly-down** command. The pilot needs only to keep the airplane symbol fitted into the command bar. (The autopilot flying this same coupled path is the AC's "coupled approach capability", unit 2.19; the localizer/glideslope systems themselves are V02's sheet.)

</details>

<details>
<summary><strong>2.14 The FMS — a master computer over the whole flight</strong></summary>

The **flight management system (FMS)** is "the highest level of automated flight system". It exists for results a human pilot alone cannot match in precision: on-time performance, fuel conservation, long engine and component life. "**A FMS can be thought of as a master computer system that has control over all other systems**, computerized and otherwise. As such, it coordinates the adjustment of flight, engine, and airframe parameters either automatically or by instructing the pilot how to do so." Literally all aspects of the flight are considered, "from preflight planning to pulling up to the jet-way upon landing, including in-flight amendments to planned courses of action."

The autopilot chapter's introduction says the same thing from below: "Through the use of computers, **an entire flight profile can be programmed ahead of time** allowing the pilot to supervise its execution. An FMS computer coordinates nearly every aspect of a flight, including the **autopilot and auto throttle systems, navigation route selection, fuel management schemes**, and more." The FMS is therefore not a bigger autopilot: it is the **planning and coordination layer** that the autopilot, the autothrottle and the navigation systems all serve.

</details>

<details>
<summary><strong>2.15 The FMC and its data-bus web</strong></summary>

"The main component of an FMS is the **flight management computer (FMC)**." Its reach is defined by its connections: "It communicates with the EICAS or ECAM, the **ADC**, the **thrust management computer** that controls the autothrottle functions, the EFIS symbol generators, the **automatic flight control system**, the **inertial reference system**, collision avoidance systems, and **all of the radio navigational aids via data busses**."

Each flight has vertical, horizontal and navigational components, maintained by manipulating engine and airframe controls; carriers use the FMC to establish the guidelines — rates of climb, thrust settings, EPR levels, airspeed, descent rates — by which flights are flown, usually promoting fuel and equipment conservation. "The pilot need only enter variables as requested and respond to suggested alternatives as the FMC presents them." The typical installation uses **two FMCs** operating independently as the pilot's and copilot's units, crosstalking through the data buses, workload divided by crew preference; if a main component fails — an FMC or a CDU — "**the remaining operational units continue to operate with full control and without system compromise**."

</details>

<details>
<summary><strong>2.16 The CDU — the crew's interface with the FMS</strong></summary>

"**The interface to the system is a control display unit (CDU)**" — normally located forward on the center pedestal in the flight deck. It contains a **full alphanumeric keypad**, a **CRT or LCD display/work screen**, **status and condition annunciators**, and **specialized function keys**.

Through the CDU the FMS "communicates… to present its planned action, gain consensus, or ask for an input or decision": the crew enters variables, routes and amendments; the system shows what it intends. The CDU is an **interface**, not a control path — it moves no control surface and steers nothing by itself; the guidance it helps program is executed by the flight control systems of units 2.1–2.13.

</details>

<details>
<summary><strong>2.17 The FMS database and BITE — stored flight plans, monitored inputs</strong></summary>

"**The FMC has stored in its database literally hundreds of flight plans** with predetermined operational parameters that can be selected and implemented." Integration with NAV-COM aids lets the FMS **change radio frequencies as the flight plan is enacted**; internal computations using direct input from fuel flow and fuel quantity systems let it carry out lean operations or pursue high-performance objectives when making up time is paramount; weather and traffic considerations are also integrated.

"**As with the monitoring systems, FMS includes BITE.** The FMC **continuously monitors its entire systems and inputs for faults** during operation. Maintenance personnel can retrieve system-generated and pilot-recorded fault messages, and may also access **maintenance pages that call out line replaceable units (LRUs)** to which faults have been traced by the BITE system" — always following the manufacturers' procedures for interfacing with maintenance data. (That the FMC *monitors its inputs* is stated; a doctrine of **cross-checking the computed position against raw navigation data** is not — the distinction matters in the confrontation. The fault-isolation method built on BITE is V06's sheet.)

</details>

<details>
<summary><strong>2.18 Autopilot maintenance — inspection, cable tension, the operational check</strong></summary>

The chapter's maintenance section is general information for all autopilot systems; the manufacturer's maintenance manual governs every specific procedure. Maintenance consists of **visual inspection, replacement of components, cleaning, lubrication, and an operational checkout** of the system. The standing checks:

- **Disengaged behaviour** — with the autopilot disengaged, the flight controls should function smoothly; "the resistance offered by the autopilot servos should not affect the control of the aircraft"; interconnecting mechanisms correctly aligned and smooth; "**when applicable, the operating cables should be checked for tension**."
- **When to check** — an operational check is performed on **new installations, after replacement of an autopilot component, or whenever a malfunction is suspected**; gyros up to speed and amplifier warmed up before engaging.
- **The operational check itself** — engage while holding the control column in the normal flight position, then work the commands: turn knob left/right (rudder pedal forward on that side, wheel to that side and slightly aft, controls returning to level-flight position at center), pitch-trim knob forward/aft (column follows), with the pitch-trim system adding down-trim as the column moves forward and up-trim as it moves aft, in automatic mode.
- **The override check** — "**Check to see if it is possible to manually override or overpower the autopilot system in all control positions.**"
- **The disconnect check** — center all controls, disengage, check freedom of the control surfaces, reengage, and "**check the emergency disconnect release circuit. The autopilot should disengage each time the release button on the control yoke is actuated.**"

</details>

<details>
<summary><strong>2.19 The AC inspection list — kinds of autopilot and the items that demand attention</strong></summary>

The acceptable-methods layer compresses autopilot inspection into one paragraph the bank quotes almost item for item (AC 43.13-1B **¶12-18**): "There are **three kinds of autopilot; two axes, three axes, and three axes with coupled approach capability**. **Attention must be given to** the **disconnect switch operation**, **aural and visual alerts of automatic and intentional autopilot disconnects**, **override forces** and **mode annunciation**, **servo operation, rigging and bridle cable tension, and condition**. In all cases the manufacturer's inspection and maintenance instructions must be followed."

Each named item is a check with a safety reason the chapter's own doctrine supplies: the crew must **know** when the autopilot has disconnected (alerts) and **what** it is controlling (mode annunciation); the pilot must always be able to **overpower** it (override forces — the chapter's maintenance section tests exactly that ability in all control positions); and the servos move the controls **through** the bridle cables, so their tension, rigging and condition are the autopilot's mechanical truth (units 2.6, 2.18). Two neighbouring paragraphs complete the FMS side: **¶12-17** makes "**database updating** and antenna maintenance… **of primary concern** to the GPS user" — the AC's whole database doctrine, with **no cycle stated** (the 28-day AIRAC rhythm is course doctrine, F-2) — and **¶12-16** records that area-navigation systems "require **waypoint designation in terms of latitude and longitude**, unlike [VOR/DME-based systems] which define waypoints in terms of distance" — the coordinate basis on which every FMS flight plan is built.

</details>

---

## 3. Formulas, values and relations

| Relation / value | Statement | Trap |
|---|---|---|
| The control law | **Error** = failure to meet the selected condition → the autopilot corrects the error and restores the selected attitude; follow-up **opposes** the input signal, and the servo stops when the two are **equal** | Without follow-up the system does not settle — it **continuously overcorrects** (hunting) |
| Axes ↔ surfaces | 1 axis = **ailerons** · 2 axes = ailerons + **elevators** · 3 axes = ailerons + elevators + **rudder** | The rudder is what makes a system three-axis; a wing leveler is **single-axis** |
| AC kinds | **Two axes · three axes · three axes with coupled approach capability** (¶12-18) | "Single/dual/tri" wording is not the AC's classification |
| Position-based vs rate-based | Position: corrects **deviation from the memorized attitude** · Rate: counters the **rate of change** causing the error | **Most large aircraft are rate-based**; small aircraft may be either |
| Altitude hold vs altitude select | Hold: error signals when the aircraft **moves from** the preselected altitude · Select: signals sent **continuously until** the preselected altitude is reached, then hold | Both work through the **pitch servos** and the altitude pressure diaphragm |
| Rudder channel inputs | **Course signal** (∝ angular displacement from heading) + **rate signal** (∝ rate of turn) | One signal is displacement, the other is rate — the channel needs both |
| Flight director vs autopilot | Same sensing and computations; **FD has no servos** — the pilot flies the bars | FD engaged with AP disengaged is normal, not a fault state |
| Altitude hold on the ILS | Altitude hold **automatically disengages when the glideslope is intercepted** | Leaving altitude hold engaged through the intercept is not an option the system offers |
| FMC connections | FMC ↔ EICAS/ECAM, **ADC**, **thrust management computer**, EFIS symbol generators, **AFCS**, **inertial reference system**, collision avoidance, **all radio nav aids** — **via data buses** | The FMS steers nothing directly: it coordinates; the AFCS/autothrottle execute |
| FMS redundancy | **Two FMCs**, independent, crosstalking; one FMC or CDU failed → the rest operate **with full control and without system compromise** | Redundancy here is full-function, not degraded-mode |
| Waypoints (AC ¶12-16) | Area navigation requires waypoint designation in **latitude and longitude** | Heading-and-distance describes legs, not the FMS waypoint definition |
| Database (AC ¶12-17) | Database updating is **of primary concern** to the GPS user | The AC states **no update cycle** — the 28-day AIRAC cycle is course doctrine, absent from both workbooks (F-2) |

---

## 4. Summary — one fact per line

- An autopilot controls the aircraft without the pilot directly maneuvering the controls, maintaining attitude and/or direction and restoring them when displaced.
- The primary purpose of an autopilot is to reduce the work strain and fatigue of controlling the aircraft during long flights.
- Autopilots work in manual mode (pilot selects each maneuver) and automatic mode (pilot selects the parameters for a flight segment).
- Single-axis autopilots control the ailerons only and are called wing levelers; two-axis add the elevators; three-axis add the rudder.
- The basis of autopilot operation is error correction: a failure to meet the selected condition is an error, and the system corrects it automatically.
- Position-based autopilots correct deviation from a memorized desired attitude; rate-based autopilots counter the rate of change causing the error.
- Most large aircraft use rate-based systems; small aircraft may use either.
- The four basic autopilot elements are sensing, computing, output and command; advanced systems add a fifth — feedback or follow-up.
- The sensing elements are the attitude and directional gyros, the turn coordinator and an altitude control; they generate the electric signals the autopilot acts on.
- Modern sensing may use MEMS gyros, solid-state accelerometers and magnetometers; navigation information arrives via digital data bus.
- The computing element interprets sensing data, integrates commands and navigation input, and signals the output elements — by pitch, roll and yaw channels.
- The output elements are the servos: electric (gear-driven or constant-motor with magnetic clutches, through capstan and bridle cable), electro-pneumatic, or electro-hydraulic, by control technology.
- Autopilot servos must allow unimpeded control surface movement when the autopilot is not operating.
- The command element — the flight controller — is the human interface; a disconnect switch on the control wheel lets the pilot disengage at any time.
- Feedback signals progressively reduce the error message as the correction proceeds; without them the system would continuously overcorrect.
- Feedback completes a closed loop; a displacement follow-up cancels the error when the surface reaches the correct position.
- The rudder channel combines a course signal (displacement) and a rate signal (rate of turn); the servo stops when follow-up equals input.
- Altitude hold works from an altitude pressure diaphragm through the pitch servos; altitude select drives the pitch servos until the preselected altitude is reached.
- A yaw damper corrects the aircraft's oscillation about the vertical axis with automatic rudder movement, from turn-coordinator rate-gyro signals; it can be independent of the autopilot.
- Dutch roll is an out-of-phase combination of yaw and roll, and its stability can be artificially increased by a yaw damper (Ch. 2).
- An AFCS integrates many autopilot-related systems — flight director, autothrottle, navigational aids — under a single integrated human interface.
- At the AFCS level, an autothrottle that automatically controls engine thrust makes autolandings possible; small GA AFCS may lack the throttle-dependent features.
- A flight director computes and indicates the attitude required for a preselected flight condition, through command bars on the attitude indicator.
- A flight director is an autopilot without the servos: same sensing and computations, but the pilot flies the aircraft symbol into the command bar.
- On approach, the flight director presents localizer and glideslope commands; altitude hold automatically disengages when the glideslope is intercepted.
- The FMS is the highest level of automated flight: a master computer coordinating flight, engine and airframe parameters across the whole flight, from preflight to the jet-way.
- An FMS lets an entire flight profile be programmed ahead of time, with the pilot supervising its execution; it coordinates the autopilot, the autothrottle, navigation route selection and fuel management.
- The FMC communicates via data buses with the ADC, the thrust management computer, the AFCS, the inertial reference system, collision avoidance and all radio navigational aids.
- The typical FMS has two FMCs crosstalking through the data buses; failure of one FMC or a CDU leaves the rest in full control without system compromise.
- The CDU — alphanumeric keypad, display screen, annunciators, function keys, on the center pedestal — is the interface to the FMS; it steers nothing itself.
- The FMC's database stores literally hundreds of flight plans with predetermined operational parameters.
- FMS includes BITE: the FMC continuously monitors its systems and inputs for faults, and maintenance pages call out the LRUs to which faults were traced.
- Autopilot maintenance is visual inspection, component replacement, cleaning, lubrication and an operational checkout, always per the manufacturer's manual.
- With the autopilot disengaged the controls must be smooth and servo resistance must not affect control; operating cables are checked for tension.
- The operational check is required on new installations, after component replacement, or whenever a malfunction is suspected.
- The maintenance check includes manually overriding or overpowering the autopilot in all control positions, and the emergency disconnect releasing every time the yoke button is actuated.
- AC ¶12-18 lists three kinds of autopilot — two axes, three axes, three axes with coupled approach capability — and demands attention to disconnect switch operation, aural and visual disconnect alerts, override forces, mode annunciation, servo operation, rigging and bridle cable tension and condition.
- AC ¶12-17 makes database updating a primary concern of the GPS user; AC ¶12-16 puts area-navigation waypoints in latitude and longitude.
- LNAV/VNAV, inner/outer loop, the AIRAC cycle, fail-passive/fail-operational classes and Mach trim are **not in the workbooks** — flagged as gaps, not taught (F-2).

---

## 5. Application & exam traps

1. **Count the surfaces, not the marketing.** One axis = ailerons (wing leveler); the **rudder** is the third axis. An item that gives a "three-axis" system ailerons, elevators and *throttles* has swapped the rudder for the autothrottle — a different system (AF-300-001, AV-251-002 test the boundaries from both sides).
2. **The flight director has no servos.** That single sentence (Ch. 10) answers the whole FD family: bars show **steering commands for the pilot's hands**, they are not servo positions, not deviation needles, and not a warning to engage the autopilot (AV-251-003). FD on + AP off is a designed configuration.
3. **Hunting is a feedback story.** The chapter's closed loop exists precisely to stop continuous overcorrection; an autopilot porpoising around a held altitude points at the **feedback signal or the pitch servo loop** — the roll servo, the yaw damper and the annunciator cannot produce a pitch oscillation (AV-251-004).
4. **Two signals in the rudder channel.** Course (displacement) + rate (rate of turn). Items that give the yaw damper a heading-hold job, or the roll channel a rudder job, have crossed the channels (AV-251-002).
5. **The AC list is quoted, not paraphrased.** ¶12-18's attention list — disconnect switch operation, **aural and visual alerts**, override forces, mode annunciation, servo operation, **rigging and bridle cable tension** — is the stem of five AF-300 items in a row. The reasons differ per item (crew awareness, pilot authority, mechanical truth) even though the list is one.
6. **Override is checked in all control positions.** The maintenance section's wording is the key of AF-300-005 and the reason override *forces* are specified: enough authority for normal control, never enough to defeat the pilot.
7. **Know the course register — and know it is course register.** LNAV/VNAV, inner/outer loop, the 28-day AIRAC cycle, fail-passive vs fail-operational and Mach trim are real, examinable TC doctrine — and **none of it is in the FAA workbooks** (F-2). Answer the exam from the key; do not let any summary — including this one — pretend the handbook teaches it. The confrontation records those items as SEM LASTRO for exactly this reason.
8. **The autothrottle in the workbook is a function, not a behaviour course.** It "automatically controls engine thrust" under a thrust management computer, integrated at AFCS level; speed/thrust modes exist as panel labels (IAS HOLD, MACH HOLD, SPEED SELECT). Scenario items about drag changes and essential inputs go beyond the text (AV-253-002/003 — SEM LASTRO, partial ground recorded).
9. **Autoland: possible is all the workbook says.** AFCS integration with glideslope modes makes autolandings possible — flare on radio altitude, localizer rollout and fail classes are **not** in the workbooks (AV-254-001/002/003 — SEM LASTRO). The radio altimeter's own doctrine (height above terrain below 2,500 ft) is V03's ground.
10. **The CDU is an interface.** It programs and displays; it does not steer, and it is not the annunciator panel, however similar the pedestal geography (AV-252-002). The FMS guides through the **flight guidance system** — the autopilot flies, the director shows, the CDU talks.
11. **Waypoints are coordinates.** Latitude and longitude, stored in the database or entered by the crew (AC ¶12-16 + Ch. 10 FMS/CDU). Heading-and-distance is how a leg is described, not how a waypoint is defined (AF-300-013).
12. **A computer position can be wrong.** The FMC monitors its inputs for faults (BITE) — but the workbooks state **no** raw-data cross-check doctrine for the computed position (AF-300-014 — SEM LASTRO, partial ground recorded). Do not upgrade BITE monitoring into a position-checking procedure the source never wrote.

---

## 6. Complements by agency

**TC (Transport Canada).** The listing anchors V05 to **TC Airframe 30.0** (the AF-300 set) and **Avionics E** topic family 25 (the AV-25× set: 25.1 autopilot, 25.2 FMS, 25.3 autothrottle, 25.4 autoland, 25.5 Mach trim) — both sets confronted item by item, **all draft** (F-1). The pattern of this wave is the sharpest in the avionics family: the TC sets split into a workbook-faithful half (the AC ¶12-18 inspection family, the element architecture, the FD definition, the CDU) and a **course-register half** (LNAV/VNAV, loop taxonomy, AIRAC, fail classes, Mach trim) that the FAA workbooks never carry. The register half is recorded SEM LASTRO, not corrected — the keys are standard doctrine, uncontradicted; what they lack is a *named source in the corpus*, which is a §9 enrichment-phase decision for the owner, not an item defect this wave can fix.

**FAA.** The workbook layer is the agency's own: 31B Ch. 10's autoflight span (AMA territory — the Airframe handbook's systems chapter, which is why the listing's FAA anchor for the avionics family is AMA). The acceptable-methods layer the bank itself cites was verified verbatim for this sheet (AC 43.13-1B Ch. 12): **¶12-18** autopilot kinds and the attention list · **¶12-17** GPS database updating as a primary concern · **¶12-16** area-navigation waypoints in latitude/longitude · **¶12-27** data buses as the framework of system integration (wave 38). The FAA bank's own autoflight items belong to the FAA confrontation phase (§9 order) and receive no verdict in this wave.

**ANAC.** The listing anchors this sheet to **ANAC AVI.06** (aviônicos — navegação/comunicação e sistemas integrados). The confronted AME bank carries no ANAC-anchor items for V05, and no RBAC/IS text was imported; the anchor is recorded as the listing states it, at awareness of scope only. ANAC-bank items in V05 territory are registered for the ANAC confrontation phase — they receive no verdict in this wave. PT-BR terminology twins for the concepts of this sheet belong to **D-ANAC02** (Layer 2).

**EASA.** No badge: Part-66 Appendix I was not imported, so neither scope nor depth is demonstrated for EASA (Module 5/14 territory by analogy only; analogy is not a badge).

---

## 7. References & traceability

- **Fonte workbook (1):** FAA-H-8083-31B *AMT Airframe* (2023), Chapter 10 — "Aircraft Systems": "Autopilot Systems" (definition; attitude/direction maintained and restored; primary purpose — work strain and fatigue; manual and automatic modes; one-, two- and three-axis control; wing leveler; AFCS and FMS introduced); "Basis for Autopilot Operation" (error correction; position-based vs rate-based; most large aircraft rate-based); "Autopilot Components" — Sensing Elements (attitude/directional gyros, turn coordinator, altitude control; remote sensors; MEMS and data-bus inputs), Computer & Amplifier (channels; analog amplifier-as-computer; digital microprocessors), Output Elements (servos by control technology; gear-driven and clutch types; capstan and bridle cable, Figure 10-109; electro-pneumatic and electro-hydraulic servos; unimpeded movement when disengaged), Command Elements (flight controller; wheel disconnect switch), Feedback or Follow-up Element (reducing correction near the target; continuous overcorrection without it; displacement follow-up; the closed loop, Figure 10-111); "Autopilot Functions" (rudder channel course + rate signals; aileron channel; elevator channel; altitude pressure diaphragm; altitude hold and altitude select through the pitch servos); "Yaw Dampening" (vertical-axis oscillation; turn-coordinator rate gyro; automatic rudder movement); "Automatic Flight Control System (AFCS)" (integration definition; single integrated interface, Figure 10-112; autothrottle integrated with glideslope modes so autolandings are possible; GA distributed architecture, intelligent servos); "Flight Director Systems" (command bars; an autopilot without the servos; fly the symbol into the bar; FDI/ADI/EADI; VOR course interception; ILS command indications; altitude hold disengaging at glideslope intercept); "Flight Management System (FMS)" (highest level of automated flight; master computer; FMC connections via data buses — ADC, thrust management computer, AFCS, inertial reference system, radio navigational aids; stored flight plans; two FMCs, failure without system compromise; the CDU and its keypad/screen/annunciators/function keys; BITE monitoring, fault messages, maintenance pages and LRU callouts); "Autopilot System Maintenance" (visual inspection, replacement, cleaning, lubrication, operational checkout; cable tension; when an operational check is required; the operational check sequence; manual override in all control positions; emergency disconnect release circuit). Local copy: `~/workspace/hangar101/editorial-content/references/FAA-H-8083-31B_AMT-Airframe_2023.pdf` (full-chapter extraction read for waves 35 and 39).
- **Fonte workbook (2):** FAA-H-8083-31B, Chapter 11 — "Aircraft Communication and Navigation Systems": the INS/IRS passage ("INS is integrated into an airliner's flight management system and automatic flight control system. Waypoints can be entered for a predetermined flightpath…") and the GPS passage (satellite position) — supporting ground for the FMS sensor web only; the systems' own doctrine is V02's.
- **Fonte workbook (3):** FAA-H-8083-31B, Chapter 2 — "Aerodynamics, Aircraft Assembly, & Rigging": "Dutch Roll" (out-of-phase yaw and roll; stability artificially increased by a yaw damper) — the definition behind unit 2.10.
- **Co-source (acceptable methods), where the bank items cite it:** AC 43.13-1B (Change 1), Chapter 12 — ¶12-18 "Autopilot Systems" (three kinds; the attention list — verified verbatim); ¶12-17 "Global Positioning System (GPS)" ("Database updating and antenna maintenance are of primary concern to the GPS user" — verified verbatim); ¶12-16 (area navigation: waypoint designation in latitude and longitude — verified verbatim); ¶12-27 (data bus — verified verbatim in wave 38). Local copy: `~/workspace/hangar101/fontes/AC-43.13-1B.pdf`.
- **Curriculum anchors:** listing v2 §4.1 (V05 — Class C · A/A/A · L3 · TC Airframe 30.0/Avionics E · FAA AMA · ANAC AVI.06) and §6.2 (31B Ch. 10 → V01 + V05 + V06; Ch. 11 → V02 + V03 + V04, with the FMS/INS support passages read for this sheet as recorded above). No discrepancy between the brief and the listing.
- **Absence verifications (full-text search, this production):** *LNAV*, *VNAV*, *inner loop*, *outer loop*, *Mach trim*, *fail-passive/fail-operational* — 0 occurrences in the full FAA-H-8083-31B text; *AIRAC* — 0 in the 31B and in AC 43.13-1B; *flare*, *rollout* — 0 in 31B Ch. 10. These absences ground flags F-2/F-3 and the SEM LASTRO verdicts of the confrontation.
- **Three-review gate (recorded):** technical fidelity — **PASS WITH FLAGS** (F-2, F-3, F-4: every absence above confirmed by full-text search before any gap was declared; the sheet teaches the workbook register only) · curricular — **PASS WITH FLAGS** (F-1: anchor sets all draft; F-2: the seal is sustained on the demonstrated trunk — element architecture, AFCS, flight director, FMS/FMC/CDU, maintenance — with the TC course register declared beyond the workbooks, per the seal rule) · examiner — **PASS** (unicity checked against the 33 confronted items; §5 traps are the bank's real patterns: axis counting, the servo-less director, the feedback story of hunting, the quoted AC list, course register vs workbook register). → **Approved for the batch integration** (not published — owner's decision).
