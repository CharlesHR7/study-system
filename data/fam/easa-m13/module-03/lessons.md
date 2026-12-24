# EASA One · Module 13 — Module 3: 13.3 Autoflight (ATA 22)

*Sub-module 13.3 is the first of the module's Level 3 avionics cores — and the B2L Autoflight rating's own sub-module. It covers the fundamentals of automatic flight control: the loops, modes and servos by which the autopilot flies the aircraft, the flight director that displays its intentions, the yaw damper and stability augmentation that assist it, and then autothrottle and the automatic landing systems that bring the aircraft to the runway by themselves.*

---

## Lesson 3.1 — Fundamentals of Automatic Flight Control

An autopilot is a **closed control loop** flown by machine: sensors measure the aircraft's state, a computer compares it with what was commanded, and **servomotors** move the controls until the error is nulled — then keep nulling it against every gust. The syllabus's architecture separates the **inner loop** (fast, holding attitude against disturbances, through the servos) from the **outer loop** (slow, steering the flight path — heading, altitude, navigation — by commanding the inner). **Command signal processing** turns the pilot's selections and the navigation data into those commands, limited and monitored so the machine's authority is always less than the pilot's ability to overpower or disconnect it.

<img src="/figures/originals/analog-autopilot-fig10-111-easa-m13-3-1.jpg" alt="Basic function of an analog autopilot system including follow-up or feedback signal" width="720" loading="lazy" decoding="async">

*Figure — Basic function of an analog autopilot system including follow-up or feedback signal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-111 (U.S. Government work, public domain).*


The channels are named by the axis they serve — **roll, pitch and yaw** — and the modes by what they hold: heading, altitude, vertical speed, airspeed/Mach, and the navigation modes that couple the autopilot to the flight management system's path. Engagement is interlocked (power, validity, hydraulic and sensor health), disengagement is instant and annunciated — the quick-release on the control wheel, the instinctive disconnect, exists because the first rule of autoflight is that the human can always take the aircraft back. **Autopilot BITE and monitoring** watch the watchers: comparators between duplicate channels vote a failed lane out before it can command a hardover.

**On the ramp:** an autopilot defect is never 'just a box'. Trace the loop — sensor, computer, servo, surface — and test the disconnects first: a system that cannot be trusted to let go must not be allowed to hold on.

**Key terms:** *Closed loop* — A control system that measures its own output and corrects itself toward the commanded state. *Inner loop* — The fast attitude-holding loop of the autopilot, acting through the control servos. *Outer loop* — The slower guidance loop that commands the inner loop to follow a flight path (heading, altitude, navigation). *Servomotor* — The actuator — electric or hydraulic — by which the autopilot moves a flight control. *Comparator monitoring* — The continuous comparison of duplicate autopilot channels that disconnects or isolates a channel that disagrees.


---

## Lesson 3.2 — Flight Director, Modes and the Navigation Interface

The **flight director** is the autopilot's visible intention: it computes the same commands and displays them as **command bars** (or a flight-path symbol) on the attitude display, so that the pilot flying manually steers the aircraft to centre the bars — flying the computer's solution by hand. Director and autopilot share modes and logic; the difference is only whose hands close the loop. The syllabus pairs the director with the **autopilot–navigation aids interface**: in NAV/LNAV and VNAV the commands come not from knobs but from the flight management system, following the programmed route and profile, with the mode annunciation — the flight mode annunciator — as the crew's only window into which law is flying them.

Mode confusion is the human-factors lesson inside the technical one: a mode that reverts silently (speed mode dropping to a default, a capture missed) has caused real accidents, which is why annunciation, mode logic and their testing fill so much of this sub-module's maintenance practice. **Automatic trim** belongs here too: the autopilot trims the stabiliser or elevator so that at disconnect the aircraft is in trim — a system that hands back an out-of-trim aircraft has failed its second contract.

**On the ramp:** after any autoflight work, the mode annunciations are part of the test — not just 'the bars move'. A director that commands correctly in a mode it does not announce is a trap, not a tool.

**Key terms:** *Flight director* — The system that displays computed steering commands (command bars) for the pilot to follow manually. *Flight mode annunciator* — The display of the active and armed autoflight modes, the crew's window into the system's logic. *Command bars* — The director's steering symbols on the attitude display, centred when the aircraft follows the computed command. *Automatic trim* — The autopilot's trimming of the aircraft so it remains in trim at autopilot disconnect. *Mode reversion* — The automatic change of an autoflight mode to a more basic mode, which must be annunciated to the crew.

---

## Lesson 3.3 — Yaw Damper, Stability Augmentation and Helicopter Autoflight

Some axes the pilot cannot stabilise alone. The **yaw damper** senses yaw rate and feeds small, washed-out rudder movements that kill the **Dutch roll** — the coupled roll-yaw oscillation of swept-wing aircraft — without fighting the pilot's own rudder or turns: its authority is small, its rate gyro is its heart, and its failure is annunciated because an aircraft with Dutch roll unsuppressed is fatiguing to fly and, at altitude, worse. **Automatic trim systems** beyond the autopilot's own — Mach trim that tucks the nose as Mach rises, and the rudder limiter of 13.7 — share the pattern: sense a flight condition, apply a small correction, never surprise the crew.

Helicopters complete the sub-module's (a) part, as the syllabus requires: **stability augmentation systems (SAS)** give the inherently unstable helicopter artificial stability in pitch, roll and yaw through series actuators that move a fraction of the control travel, and **automatic stabilisation equipment (ASE)** adds attitude holding on top. The architecture lesson is the same as the aeroplane's — sense, compute, actuate a limited authority, monitor — with the helicopter's urgency: remove the augmentation and the workload does not rise, it explodes.

**On the ramp:** a yaw damper fault that 'only' removes damping is a handling defect, not a nuisance: check what the MEL really permits, at what altitudes and speeds, before you sign.

**Key terms:** *Yaw damper* — The system that damps Dutch roll by applying small rudder movements from a yaw-rate sensor, without opposing the pilot. *Dutch roll* — The coupled rolling and yawing oscillation characteristic of swept-wing aircraft. *Stability augmentation system (SAS)* — A system giving an aircraft (typically a helicopter) artificial stability through limited-authority series actuators. *Series actuator* — An actuator in series with the pilot's control that adds its movement to the pilot's without moving the pilot's controls. *Mach trim* — Automatic pitch trim compensation for the nose-down tendency (Mach tuck) at high Mach numbers.

---

## Lesson 3.4 — Autothrottle and Automatic Landing Systems

Sub-module 13.3(b) joins the two systems that close the flight by themselves. The **autothrottle** holds speed or thrust through the thrust levers — sensing air data and engine parameters, moving the levers through its own servos, with modes for take-off, climb, cruise speed/Mach holding and approach, and the same contract as the autopilot: limited authority, instant disconnect, honest annunciation. Coupled to the autopilot and flight director it completes the guidance triangle — pitch, roll and thrust — that the flight management system conducts.

The **automatic landing system** flies the approach, flare and touchdown (and, on equipped types, the roll-out) on coupled ILS or satellite guidance, and it is certified by **failure philosophy**: **fail-passive** systems (a failure leaves the aircraft in trim, pilot takes over — the basis of CAT II and basic CAT III) and **fail-operational** systems (a failure below alert height still lands the aircraft — the multi-channel architecture of CAT III with no decision height). The categories name the weather minima — **CAT I, II, III** — and every element, from the radio altimeters' agreement to the runway's protected area, is part of the system the B2 maintains and tests. **Go-around mode** and windshear guidance close the lesson: the automation must also know how to leave.

**On the ramp:** autoland status is a maintenance product: the aircraft lands itself only as well as its last alignment, its radio altimeters agree, and its recorded status allows. The logbook entry 'autoland satisfactory' is a certification, not a comment.

**Key terms:** *Autothrottle* — The system that controls thrust automatically to hold a selected speed, Mach or thrust rating. *Fail-passive* — An automatic landing philosophy in which a failure causes no significant out-of-trim condition and the pilot takes over. *Fail-operational* — An automatic landing philosophy in which the landing is completed automatically despite a failure below alert height. *Alert height* — The height below which a fail-operational autoland continues despite a failure, rather than going around. *CAT III* — The approach category permitting operations with very low (or no) decision height and reduced runway visual range, requiring fail-operational autoland.

**Licence bridge:** Appendix I assigns **sub-module 13.3, Autoflight (ATA 22) — (a) fundamentals of automatic flight control and (b) autothrottle systems and automatic landing systems, Level 3 for Category B2 and Level 3 in the B2L Autoflight rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Autoflight paper (sub-modules 13.3 and 13.7) is **28 questions in 35 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 3 Glossary

| Term | Meaning |
|---|---|
| Closed loop | A control system that measures its own output and corrects itself toward the commanded state. |
| Inner loop | The fast attitude-holding loop of the autopilot, acting through the control servos. |
| Outer loop | The slower guidance loop that commands the inner loop to follow a flight path (heading, altitude, navigation). |
| Servomotor | The actuator — electric or hydraulic — by which the autopilot moves a flight control. |
| Comparator monitoring | The continuous comparison of duplicate autopilot channels that disconnects or isolates a channel that disagrees. |
| Flight director | The system that displays computed steering commands (command bars) for the pilot to follow manually. |
| Flight mode annunciator | The display of the active and armed autoflight modes, the crew's window into the system's logic. |
| Command bars | The director's steering symbols on the attitude display, centred when the aircraft follows the computed command. |
| Automatic trim | The autopilot's trimming of the aircraft so it remains in trim at autopilot disconnect. |
| Mode reversion | The automatic change of an autoflight mode to a more basic mode, which must be annunciated to the crew. |
| Yaw damper | The system that damps Dutch roll by applying small rudder movements from a yaw-rate sensor, without opposing the pilot. |
| Dutch roll | The coupled rolling and yawing oscillation characteristic of swept-wing aircraft. |
| Stability augmentation system (SAS) | A system giving an aircraft (typically a helicopter) artificial stability through limited-authority series actuators. |
| Series actuator | An actuator in series with the pilot's control that adds its movement to the pilot's without moving the pilot's controls. |
| Mach trim | Automatic pitch trim compensation for the nose-down tendency (Mach tuck) at high Mach numbers. |
| Autothrottle | The system that controls thrust automatically to hold a selected speed, Mach or thrust rating. |
| Fail-passive | An automatic landing philosophy in which a failure causes no significant out-of-trim condition and the pilot takes over. |
| Fail-operational | An automatic landing philosophy in which the landing is completed automatically despite a failure below alert height. |
| Alert height | The height below which a fail-operational autoland continues despite a failure, rather than going around. |
| CAT III | The approach category permitting operations with very low (or no) decision height and reduced runway visual range, requiring fail-operational autoland. |
