# EASA One · Module 13 — Module 1: 13.1 Theory of Flight

*Sub-module 13.1 gives the avionics candidate the flight the systems serve: how the aeroplane's controls make and manage lift, what high-speed flight does to the air and the airframe, how stability is built in, and — briefly, at the same familiarisation level — how the helicopter's controls work. Both parts sit at Level 1 for B2 and for the B2L basic requirements: the B2 engineer does not rig the controls, but every system in this module flies on the back of this theory.*

---

## Lesson 1.1 — Aeroplane Aerodynamics: Lift, Drag and the Stall

Flight begins with the **aerofoil**: air flowing over its curved upper surface speeds up and drops in pressure, air below moves slower at higher pressure, and the difference — summed over the wing — is **lift**. Lift grows with the square of speed, with air density and wing area, and with the **angle of attack**, up to the critical angle where the airflow separates from the upper surface and the wing **stalls**: lift collapses and drag surges. The syllabus names the family around that core: **lift coefficient**, the drag pair of **parasite drag** (form, friction, interference — rising with speed) and **induced drag** (the price of lift itself, worst at low speed), and their sum judged by the **lift/drag ratio**.

<img src="/figures/originals/effect-increasing-fig2-6-easa-m13-1-1.jpg" alt="Effect on increasing angle of attack" width="720" loading="lazy" decoding="async">

*Figure — Effect on increasing angle of attack — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-6 (U.S. Government work, public domain).*


The air the wing flies in is standardised as the **International Standard Atmosphere (ISA)** — sea-level 15 °C, 1013.25 hPa, a lapse rate of about 2 °C per 1,000 ft — because performance, altimetry and air data all reference it. **Bernoulli's theorem** ties pressure and velocity in the streamtube, and the **boundary layer** — the thin sheet of air slowed by skin friction, laminar then turbulent — explains both drag and why the wing's surface condition matters. Contamination closes the lesson: **ice, frost and rain** roughen the aerofoil, raise the stall speed and cut maximum lift, which is why the protection systems of sub-module 13.15 exist.

**On the ramp:** a frosted wing that 'looks almost clean' is an aerofoil with a different, worse shape. The de-icing discipline of the ramp is aerodynamics applied with a brush and a fluid type.

**Key terms:** *Aerofoil* — The cross-sectional shape of a wing, designed to produce lift efficiently from the airflow over it. *Angle of attack* — The angle between the aerofoil's chord line and the relative airflow; lift rises with it up to the stall. *Stall* — The breakdown of smooth airflow over the wing beyond the critical angle of attack, with loss of lift and rise in drag. *Induced drag* — The drag that is the by-product of producing lift, greatest at low speed and high angle of attack. *International Standard Atmosphere (ISA)* — The standard atmosphere model — 15 °C and 1013.25 hPa at sea level — to which performance and instruments are referenced.


---

## Lesson 1.2 — Flight Controls: What the Surfaces Do

The pilot commands three rotations, and the syllabus lists the surfaces that answer. **Roll** is commanded by the **ailerons** (and spoilers assisting them), **pitch** by the **elevators** (or the stabilator and trimmable stabiliser), **yaw** by the **rudder**. Around the primary controls sit the secondary family: **trim tabs** that unload the controls, **flaps and slats/slots** — the **lift augmentation** devices that reshape the wing for low speed — and the **drag devices**: **spoilers, lift dumpers and speed brakes** that spoil lift and add drag on command, in the air and decisively on the landing roll.

<img src="/figures/originals/trim-tabs-fig2-12-easa-m13-1-2.jpg" alt="Trim tabs" width="720" loading="lazy" decoding="async">

*Figure — Trim tabs — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-12 (U.S. Government work, public domain).*


<img src="/figures/originals/trim-tab-fig2-82-easa-m13-1-2.jpg" alt="Trim tab cable drum" width="720" loading="lazy" decoding="async">

*Figure — Trim tab cable drum — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-82 (U.S. Government work, public domain).*


<img src="/figures/originals/trim-tab-fig1-70-easa-m13-1-2.jpg" alt="Example of a trim tab" width="720" loading="lazy" decoding="async">

*Figure — Example of a trim tab — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 1-70 (U.S. Government work, public domain).*


<img src="/figures/originals/trim-tab-fig2-13-easa-m13-1-2.jpg" alt="Types of trim tabs" width="720" loading="lazy" decoding="async">

*Figure — Types of trim tabs — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-13 (U.S. Government work, public domain).*


For the B2 candidate the point of this lesson is not rigging — it is the vocabulary every later sub-module uses. The autopilot of 13.3 commands these same surfaces through servos; the flight control systems of 13.7 actuate and protect them; the flight director's bars are computed from what they do. A **flaperon** — a surface combining flap and aileron functions — and combined control operation (aileron-rudder mixing, differential ailerons against adverse yaw) complete the official list. Learn the surfaces here as functions: which rotation, which phase of flight, which failure hurts most.

**On the ramp:** when a surface's name is called in a defect report, translate it into its function before you reach for a manual: 'roll spoiler 3' is a lift-dumping, roll-assisting panel, and its failure is judged by both jobs.

**Key terms:** *Aileron* — The primary roll control surface, normally at the wing trailing edge toward the tip. *Spoiler* — A surface that spoils lift and adds drag; used for roll assistance, speed braking and lift dumping on the ground. *Lift augmentation* — Devices — flaps, slats and slots — that increase the wing's maximum lift for take-off and landing. *Trim tab* — A small surface that aerodynamically unloads a primary control, holding it in position without pilot force. *Flaperon* — A surface combining the functions of flap and aileron.


---

## Lesson 1.3 — High-Speed Flight and Stability

**High-speed flight** is measured against the speed of sound: the **Mach number** is the aircraft's true speed divided by the local speed of sound, which falls with temperature — and therefore with altitude. As the airflow over the wing accelerates, local supersonic pockets appear well before the aircraft itself reaches Mach 1; the Mach at which that first happens is the **critical Mach number**. Beyond it come the transonic troubles the syllabus names: shock waves, **compressibility buffet**, Mach tuck, and **aerodynamic heating** at sustained high Mach — and the design answers, from swept wings to the **area rule** that smooths the cross-section changes along the fuselage.

<img src="/figures/originals/f18-vapor-fig5-52-easa-m13-1-3.jpg" alt="F-18 high-speed fly-by and a vapor cloud" width="720" loading="lazy" decoding="async">

*Figure — F-18 high-speed fly-by and a vapor cloud — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-52 (U.S. Government work, public domain).*


**Stability** is the aircraft's own tendency to return to its trimmed state. **Static stability** is the initial tendency after a disturbance; **dynamic stability** is what happens over time — whether the oscillation dies, holds or grows. The syllabus separates the three axes: **longitudinal** stability (pitch, governed by the centre of gravity against the neutral point), **lateral** stability (roll, dihedral's gift) and **directional** stability (yaw, the fin's gift). Too much stability makes a sluggish aircraft; too little makes an unflyable one — and the yaw damper and Mach trim of later sub-modules exist because natural stability runs out exactly where high-speed flight begins.

**On the ramp:** a centre of gravity loaded aft of the limit does not make the aircraft 'a bit unstable' — it removes the longitudinal stability the flight controls were certified around. Loading discipline is stability, applied on the ramp.

**Key terms:** *Mach number* — The ratio of the aircraft's true airspeed to the local speed of sound. *Critical Mach number* — The flight Mach number at which airflow first reaches sonic speed somewhere on the aircraft. *Compressibility buffet* — The vibration caused by shock-induced airflow separation at high Mach numbers. *Static stability* — The initial tendency of an aircraft to return toward its trimmed condition after a disturbance. *Longitudinal stability* — Stability in pitch, determined mainly by the centre of gravity position relative to the neutral point.


---

## Lesson 1.4 — Rotary Wing Aerodynamics: The Helicopter at Level 1

Sub-module 13.1(b) asks the fixed-wing avionics candidate for the helicopter's essentials — the same familiarisation the B1 world returns in its own module. The rotor is a rotating wing: the **collective** changes the pitch of all blades together to make lift, the **cyclic** tilts the disc to direct that lift, and the pedals command the **anti-torque** device — normally a tail rotor — that counters the fuselage's **torque reaction** to the main rotor's drive. The syllabus's named effects are the ones that make the rotor unlike a propeller: **gyroscopic precession** (a force applied to the disc answers 90° later in the rotation), **dissymmetry of lift** between the advancing and retreating blades, answered by blade flapping, and **ground effect** and **autorotation** as the rotor's gifts at the bottom and the top of its troubles.

Why does the B2 syllabus carry this at all? Because the B2 licence is not limited to aeroplanes: helicopters carry the same autoflight, radios, transponders and electrical systems, and sub-module 13.7(d) will return to rotorcraft flight controls at Level 2. The avionics engineer who understands that the helicopter's controls are a swashplate and a mixing unit — not cables to ailerons — will read a helicopter defect report correctly the first time.

**On the ramp:** on a helicopter, 'the controls' are a mechanical computer at the rotor head. When a helicopter autoflight defect is reported, picture the swashplate first and the servo second.

**Key terms:** *Collective* — The helicopter control that changes the pitch of all main-rotor blades together, controlling lift. *Cyclic* — The helicopter control that tilts the rotor disc, directing the lift vector for horizontal movement. *Torque reaction* — The fuselage's tendency to rotate opposite to the main rotor, countered by the anti-torque system. *Gyroscopic precession* — The property by which a force applied to a rotating disc takes effect 90° later in the plane of rotation. *Autorotation* — The state in which the rotor is driven by upward airflow through the disc, without engine power, allowing a controlled descent.

**Licence bridge:** Appendix I assigns **sub-module 13.1, Theory of flight — (a) aeroplane aerodynamics and flight controls and (b) rotary wing aerodynamics, Level 1 for Category B2 and Level 1 in the B2L basic requirements**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L basic-requirements paper (sub-modules 13.1, 13.2, 13.5 and 13.9) is **32 questions in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 1 Glossary

| Term | Meaning |
|---|---|
| Aerofoil | The cross-sectional shape of a wing, designed to produce lift efficiently from the airflow over it. |
| Angle of attack | The angle between the aerofoil's chord line and the relative airflow; lift rises with it up to the stall. |
| Stall | The breakdown of smooth airflow over the wing beyond the critical angle of attack, with loss of lift and rise in drag. |
| Induced drag | The drag that is the by-product of producing lift, greatest at low speed and high angle of attack. |
| International Standard Atmosphere (ISA) | The standard atmosphere model — 15 °C and 1013.25 hPa at sea level — to which performance and instruments are referenced. |
| Aileron | The primary roll control surface, normally at the wing trailing edge toward the tip. |
| Spoiler | A surface that spoils lift and adds drag; used for roll assistance, speed braking and lift dumping on the ground. |
| Lift augmentation | Devices — flaps, slats and slots — that increase the wing's maximum lift for take-off and landing. |
| Trim tab | A small surface that aerodynamically unloads a primary control, holding it in position without pilot force. |
| Flaperon | A surface combining the functions of flap and aileron. |
| Mach number | The ratio of the aircraft's true airspeed to the local speed of sound. |
| Critical Mach number | The flight Mach number at which airflow first reaches sonic speed somewhere on the aircraft. |
| Compressibility buffet | The vibration caused by shock-induced airflow separation at high Mach numbers. |
| Static stability | The initial tendency of an aircraft to return toward its trimmed condition after a disturbance. |
| Longitudinal stability | Stability in pitch, determined mainly by the centre of gravity position relative to the neutral point. |
| Collective | The helicopter control that changes the pitch of all main-rotor blades together, controlling lift. |
| Cyclic | The helicopter control that tilts the rotor disc, directing the lift vector for horizontal movement. |
| Torque reaction | The fuselage's tendency to rotate opposite to the main rotor, countered by the anti-torque system. |
| Gyroscopic precession | The property by which a force applied to a rotating disc takes effect 90° later in the plane of rotation. |
| Autorotation | The state in which the rotor is driven by upward airflow through the disc, without engine power, allowing a controlled descent. |
