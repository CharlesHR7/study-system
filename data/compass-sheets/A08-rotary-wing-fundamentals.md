# A08 — Rotary-Wing Fundamentals, Controls, Tracking & Drivetrain

**Compass · Layer 1 — Airframe (A)** · Sheet A08 of the v2 listing (§4.1, row A08)
**Class:** C · **Depth:** A / A / — · L2–3 (TC / FAA / ANAC)
**Fonte workbook:** FAA-H-8083-31B, **Chapter 2 — Aerodynamics, Aircraft Assembly, & Rigging**, the chapter's **Rotary-Wing Aircraft Assembly & Rigging** block (pp. 2-15 to 2-36), read in full for this sheet. The listing's A08 row names exactly this source ("8083-31B Cap. 2 (parte rotativa)") and the chapter confirms it: the rotary block opens at p. 2-15 and closes at p. 2-36, where the fixed-wing Airplane Assembly & Rigging block (A07's territory) begins.
**Curricula:** TC Airframe **14.0** (Fundamentals of Rotary-Wing Aircraft) / **15.0** (Rotary Wing Controls & Rigging) · FAA AMA Rotorcraft · ANAC **[VERIFY]** — the listing holds ANAC rotary-wing applicability open; no ANAC badge is claimed (see §6).
**Badges:** TC **A ✓** · FAA **A ✓** · ANAC — none ([VERIFY] in the listing) · EASA — none ([VERIFY]: Part-66 Appendix I not yet imported — no EASA badge is claimed for any sheet until it is; listing records L2–3 provisional)
**Status:** PRODUCED (wave 19) — not yet integrated. Sheets integrate in one batch at the end of production, with the owner's word.

> **Read the original.** This sheet is a study summary. It does not replace the workbook: read FAA-H-8083-31B Chapter 2 (rotary-wing block) in the Library — and remember that every actual rigging, tracking or balancing job is performed to the **helicopter manufacturer's maintenance manual**, never to a handbook summary.

**How to use this sheet:** the topic map (§1) shows every subtopic, which agency examines it, at what depth, and whether it is covered here. §2 defines every technical term in plain language the first time it appears. §3 collects the numbers and relations that decide questions. §4 is the dry summary — one fact per line. §5 is how the subject is applied and where candidates lose marks. §7 traces every unit back to its workbook pages.

**Boundary held (the listing draws it, the chapter confirms it):** Chapter 2 is one chapter shared by three sheets. Its **Basic Aerodynamics / High-Speed Aerodynamics** blocks belong to **C13**; its **fixed-wing flight controls and Airplane Assembly & Rigging** blocks (pp. 2-8–2-14 and 2-36–2-57) belong to **A07**; its closing **Aircraft Inspection** block belongs to **C12 / R-FAA02**. This sheet teaches only the rotary block (pp. 2-15–2-36). Inside that block, the chapter's engine treatment (reciprocating and turbine overviews, pp. 2-32–2-34) is taught here at **reference depth only** — as the drivetrain's power source; engine internals belong to the **P-sheets** (P01/P02). One honesty note belongs here, not in a footnote: the workbook's rotary block is a *fundamentals* treatment. The bank's TC 14.0/15.0 sets were converted from a type-course flashcard deck and reach well beyond the chapter (mast bumping, ground resonance, underslinging, elastomeric bearing ratings, stabilizer-bar damper tuning and more are **not in this workbook**) — the companion confrontation report records every such item as SEM LASTRO; this sheet does not invent the missing teaching (Owner's fidelity law).

---

## 1. Topic map

Depth key: **A** = application/analysis (interpret a situation, decide, verify). Status: ✅ covered in this sheet · 🔶 reference depth · ⛔ gap flagged, never filled.

| Unit | Subtopic | Source (workbook) | TC | FAA | ANAC | EASA | Status |
|---|---|---|---|---|---|---|---|
| 8.1 | Configurations: autogyro, single-rotor, dual-rotor helicopters | 31B Ch. 2, Configurations of Rotary-Wing Aircraft | A | A | — | — | ✅ |
| 8.2 | Rotor systems: fully articulated, semirigid, rigid (elastomeric) | 31B Ch. 2, Types of Rotor Systems | A | A | — | — | ✅ |
| 8.3 | Forces and flight conditions: hover, vertical, forward, sideward, rearward flight | 31B Ch. 2, Forces Acting on the Helicopter / Helicopter Flight Conditions | A | A | — | — | ✅ |
| 8.4 | Torque and its compensation: Newton's third law, tail rotor, Fenestron®, NOTAR®; translating tendency (drift) and inherent sideslip | 31B Ch. 2, Torque Compensation / Translating Tendency or Drift | A | A | — | — | ✅ |
| 8.5 | Ground effect; Coriolis effect and coning | 31B Ch. 2, Ground Effect / Coriolis Effect | A | A | — | — | ✅ |
| 8.6 | Translational lift, effective translational lift (ETL), dissymmetry of lift, blowback, cyclic feathering, retreating blade stall | 31B Ch. 2, Translational Lift / Effective Translational Lift / Dissymmetry of Lift | A | A | — | — | ✅ |
| 8.7 | Gyroscopic precession: the 90° rule and the cyclic | 31B Ch. 2, Gyroscopic Forces | A | A | — | — | ✅ |
| 8.8 | Autorotation and the freewheeling unit (flight side) | 31B Ch. 2, Autorotation | A | A | — | — | ✅ |
| 8.9 | The controls: swash plate assembly, collective, throttle, governor/correlator, cyclic, antitorque pedals, tandem-rotor pedals | 31B Ch. 2, Rotorcraft Controls | A | A | — | — | ✅ |
| 8.10 | Stabilizer systems and stability augmentation: Bell stabilizer bar, offset flapping hinge, SAS | 31B Ch. 2, Stabilizer Systems / Stability Augmentation Systems | A | A | — | — | ✅ |
| 8.11 | Rigging the helicopter: the three steps, the functional checks, safetying | 31B Ch. 2, Rotary-Wing Aircraft Assembly & Rigging (opening) | A | A | — | — | ✅ |
| 8.12 | Helicopter vibration: the four frequency classes and their causes | 31B Ch. 2, Helicopter Vibration | A | A | — | — | ✅ |
| 8.13 | Rotor blade tracking: purpose, flag & pole, electronic tracking (Strobex/Vibrex), the four-step sequence, tail-rotor tracking | 31B Ch. 2, Rotor Blade Tracking / Tail Rotor Tracking | A | A | — | — | ✅ |
| 8.14 | The drivetrain: transmission, reduction, chip detectors, clutch (centrifugal, belt drive), freewheeling unit; dual tachometer | 31B Ch. 2, Transmission System / Main Rotor Transmission / Clutch / Freewheeling Unit | A | A | — | — | ✅ |
| 8.15 | Helicopter power systems (overview only): reciprocating and turbine engines as the drivetrain's source | 31B Ch. 2, Helicopter Power Systems | A | A | — | — | 🔶 |
| 8.16 | Rotor blade preservation & storage | 31B Ch. 2, Rotor Blade Preservation & Storage | A | A | — | — | ✅ |

**Scope honesty (the three kinds of evidence, kept separate):** *Official scope* — TC Airframe 14.0 names the fundamentals territory (theory of flight, rotor systems, vibration analysis, power train, autorotation) and 15.0 names controls & rigging (rigging, tracking/balancing, gearboxes and drive shafts); FAA AMA examines rotorcraft from this same chapter. *Observed frequency* — in **our AME bank**, the A08 perimeter is the complete TC 14.0 set (32 items) and the complete TC 15.0 set (15 items), confronted in this wave's companion report: CONFERE 27 · DIVERGE 1 · SEM LASTRO 19. Both sets are **draft-status** flashcard conversions awaiting in-app validation — they are not live bank items today (see the companion report). *Study priority* (house judgement): units 8.6–8.9 and 8.13–8.14 carry the densest examinable numbers (ETL band, 90° rule, reduction examples, tracking sequence) and are the priority; the SEM LASTRO topics are the priority for the owner's read-through, because the workbook cannot settle them.

---

## 2. Concepts — every term defined where it is introduced

**8.1 — Configurations**

1. **CON-A08-01 Autogyro** — an aircraft whose horizontal rotor spins **freely**, turned only by air passing up through it; the upward airflow comes from forward motion produced by a separate tractor or pusher engine/propeller. The rotor is not engine-driven.
2. **CON-A08-02 Single-rotor helicopter** — one horizontal main rotor provides **both lift and direction of travel**; a secondary rotor mounted vertically on the tail counteracts the main rotor's torque and corrects yaw.
3. **CON-A08-03 Dual-rotor helicopter** — two horizontal rotors provide lift and directional control; the rotors **counterrotate**, balancing aerodynamic torque and eliminating the need for a separate antitorque system.

**8.2 — Rotor systems**

4. **CON-A08-04 Fully articulated rotor** — found on aircraft with **more than two blades**; each blade moves independently in three directions: it rotates about the **pitch axis** (feathering, to change lift), moves back and forth in plane (**lead and lag**), and **flaps** up and down through its own hinge.
5. **CON-A08-05 Semirigid rotor** — found on aircraft with **two blades**; the blades are connected so that as one flaps up, the other flaps down (a seesaw or teetering arrangement).
6. **CON-A08-06 Rigid rotor** — a rare design; the blade roots are **rigidly attached** to the hub, with **no hinges** for lead-lag or flapping. The motions are accommodated by **elastomeric bearings** — molded, rubber-like materials bonded to the parts, which **twist and flex** instead of rotating like conventional bearings.
7. **CON-A08-07 Flapping hinge / drag (lead-lag) hinge / pitch-change axis** — the three hinge directions of an articulated head: the flapping hinge lets the blade rise and fall; the drag hinge lets it hunt forward and back in its plane of rotation; the pitch-change axis lets it feather (twist) to change its angle of incidence.

**8.3 — Forces and flight conditions**

8. **CON-A08-08 Tip-path plane** — the plane traced by the rotor blade tips as they rotate. In a no-wind hover it is horizontal (parallel to the ground); tilting it is how the helicopter moves.
9. **CON-A08-09 The four forces (helicopter form)** — **lift** and **thrust** (the resolved components of the total lift-thrust force), **weight** (down) and **drag** (rearward: induced drag from producing lift plus profile drag of the blades). To hover, lift + thrust must equal weight + drag.
10. **CON-A08-10 Hovering flight** — maintaining a constant position over a selected point, usually a few feet above the ground; lift and thrust act straight up and must equal weight and drag, which act straight down.

**8.4 — Torque and compensation**

11. **CON-A08-11 Torque (reaction)** — Newton's third law: as the engine turns the main rotor one way, the fuselage tends to rotate the **opposite** way. Torque effect is a direct result of engine power: more power, more torque. In **autorotation there is no torque reaction**, because no engine power is being supplied to the main rotor.
12. **CON-A08-12 Tail rotor (antitorque rotor)** — the auxiliary rotor at the end of the tail boom; it produces thrust opposite the torque reaction. Foot pedals increase or decrease its thrust to neutralize torque and control heading.
13. **CON-A08-13 Fenestron®** — an SUD Aviation design: a **ducted fan enclosed by a shroud**, doing the tail rotor's antitorque job.
14. **CON-A08-14 NOTAR®** — a McDonnell Douglas design with **no tail rotor**: air is directed through slots in the tail boom, with the balance exiting through a 90° duct at the rear of the boom.
15. **CON-A08-15 Translating tendency (drift)** — in the hover, a single-main-rotor helicopter tends to **drift in the direction of tail-rotor thrust**. Countered by mounting the transmission at a slight angle, rigging the controls so the disc tilts slightly with the cyclic centred, or accepting a skid-low hang. The tip-path plane ends up tilted slightly toward the compensating side in the hover.
16. **CON-A08-16 Inherent sideslip** — in forward flight the tail rotor keeps pushing sideways, so the helicopter flies at a small angle to the wind even with the rotors level and the slip ball centred.

**8.5 — Ground effect and Coriolis**

17. **CON-A08-17 Ground effect** — near the ground (from the surface to about **one rotor diameter** up), surface friction turns the downwash outward; induced airflow through the disc is reduced, the lift vector increases, and the same lift is available at a **lower blade angle** with less induced drag. Blade tip vortices are also restricted, so a larger portion of the blade produces lift. Maximum in no wind over a firm, smooth surface; tall grass, rough terrain and water increase tip vortices and weaken it.
18. **CON-A08-18 Coriolis effect** — the law of conservation of angular momentum applied to the rotor: a rotating body's angular momentum does not change unless an external force acts. When the disc cones (G-loading), the disc diameter shrinks, the blade mass moves closer to the axis, and rotor rpm tends to **increase**; when the disc flattens, rpm tends to **decrease**. Pilots arrest the rise with collective; the engine control system adds power against the fall.
19. **CON-A08-19 Coning** — the upward bending of the blades under lift, opposed by centrifugal force; the flapping motion itself is the constantly changing balance between **lift, centrifugal and inertial forces**.

**8.6 — Translational lift, dissymmetry, stall**

20. **CON-A08-20 Translational lift** — the improved rotor efficiency that comes with directional flight: as incoming wind (from aircraft movement or surface wind) enters the rotor system, turbulence and vortices are left behind, the airflow becomes more horizontal, and the hovering rotor's efficiency improves with every knot gained. The tail rotor also becomes more efficient in the transition — **translational thrust** — yawing the nose (left, with a counterclockwise main rotor) and calling for opposite pedal.
21. **CON-A08-21 Effective translational lift (ETL)** — at about **16–24 knots** the rotor system completely outruns the recirculation of its old vortices and works in relatively undisturbed air: induced flow and induced drag fall, AOA rises, efficiency increases. Recognized in flight by a transient aerodynamic vibration and increased performance; as it is reached the nose rises and the aircraft rolls, calling for forward and lateral cyclic.
22. **CON-A08-22 Dissymmetry of lift** — the **unequal lift between the advancing and retreating halves** of the disc in forward flight, caused by the different wind-flow velocity across each half: the advancing blade's relative wind is rotor speed **plus** forward speed; the retreating blade's is rotor speed **minus** forward speed. Left alone, a counterclockwise rotor would roll left. Blades **flap and feather automatically** to equalize lift: the advancing blade flaps up (its AOA falls), the retreating blade flaps down (its AOA rises).
23. **CON-A08-23 Blowback** — because flapping equalizes lift, the advancing blade reaches maximum upward flapping **over the nose** and maximum downward flapping **over the tail**, tilting the tip-path plane to the **rear** as speed builds; the pilot compensates by continually moving the cyclic **forward** with increasing airspeed. Blowback is more pronounced at higher airspeeds.
24. **CON-A08-24 Cyclic feathering** — the cyclic's differential change of blade pitch around the disc: at a hover all blades carry equal pitch; forward cyclic reduces pitch on one side and increases it on the other, tilting the disc and the thrust vector to develop horizontal thrust.
25. **CON-A08-25 Retreating blade stall** — the speed limit set by flapping plus slow relative wind on the retreating side: at high forward speed the retreating blade stalls from high AOA and low relative wind. Signs: **nose-up pitch, vibration, and a rolling tendency** (usually left with counterclockwise rotation). Avoided by not exceeding **VNE**.

**8.7 — Gyroscopic precession**

26. **CON-A08-26 Gyroscopic precession** — the spinning main rotor acts like a gyroscope: when a force is applied to a spinning object, the resultant deflection occurs **approximately 90° later, in the direction of rotation**, from the point of application. This is the principle that lets cyclic inputs tilt the tip-path plane: maximum pitch change is applied about 90° before the point where maximum flapping deflection is wanted.

**8.8 — Autorotation**

27. **CON-A08-27 Autorotation** — the state of flight in which the main rotor is turned by **air moving up through the rotor** instead of by engine power: in powered flight air is drawn in from above and exhausted downward; in autorotation the helicopter descends and air moves up from below, the blades effectively "gliding" in their rotational plane. It is permitted mechanically by the freewheeling unit, and every helicopter must demonstrate it to be certificated.

**8.9 — The controls**

28. **CON-A08-28 The helicopter control set** — all helicopters have one or two of each: **collective pitch control, throttle grip, cyclic pitch control, and directional (antitorque) pedals**. The units do the same things on every type; the systems behind them vary greatly by model.
29. **CON-A08-29 Swash plate assembly** — transmits the collective and cyclic inputs to the main rotor blades. Two parts: the **stationary swash plate** (mounted around the mast, connected to the cyclic and collective by pushrods, restrained from rotating by an **antidrive link**, free to tilt in all directions and move vertically) and the **rotating swash plate** (mounted to the stationary plate by a **uniball sleeve**, connected to the mast by **drive links** so it rotates with the mast, and connected to the **pitch horns** by the **pitch links**). Both plates tilt and slide up and down as one unit.
30. **CON-A08-30 Collective pitch control** — at the pilot's left, worked with the left hand; it changes the pitch angle of **all main rotor blades simultaneously and equally**: raise it and every blade's pitch increases together; lower it and all decrease together. An adjustable friction control guards against inadvertent movement. It is the control of vertical flight.
31. **CON-A08-31 Throttle control** — regulates **engine rpm**; a twist grip, usually on the end of the collective lever, worked like a motorcycle throttle: **twist left to increase rpm, right to decrease**. On some turbine helicopters the throttle is on the overhead panel or the floor.
32. **CON-A08-32 Governor** — a sensing device that senses rotor and engine rpm and adjusts to keep rotor rpm **constant**; once set, no throttle adjustments are needed. Common on all turbine helicopters (a function of the fuel control) and on some piston helicopters.
33. **CON-A08-33 Correlator** — a **mechanical connection between the collective lever and the throttle**: raise the collective and power increases automatically; lower it and power decreases. It holds rpm close to the desired value but still needs throttle fine-tuning. Helicopters with neither governor nor correlator require the pilot to coordinate every collective and throttle movement. In piston helicopters the collective is the primary control of **manifold pressure** and the throttle the primary control of **rpm** — each is the secondary control of the other's function.
34. **CON-A08-34 Cyclic pitch control** — mounted from the flight-deck floor between the pilot's legs (or on a teetering bar between the seats); it **tilts the tip-path plane** in the desired direction of horizontal flight and so controls attitude and airspeed. The disc tilts the same way the cyclic moves. Because the rotor acts like a gyro, the linkages are rigged to **decrease a blade's pitch about 90° before** it reaches the direction of displacement and **increase it about 90° after** it passes.
35. **CON-A08-35 Antitorque pedals** — on the cabin floor; they control the **pitch, and therefore the thrust, of the tail rotor blades** through the pitch-change mechanism on the tail rotor gearbox. In forward flight they put the helicopter in longitudinal trim; in the hover they let the pilot turn the helicopter through 360°. Tandem-rotor helicopters have no antitorque rotor — their pedals tilt the forward and aft discs in opposite senses for directional control.

**8.10 — Stabilizer systems and SAS**

36. **CON-A08-36 Bell stabilizer bar system** — a bar mounted **perpendicular to the two blades**, with **weighted ends**, which stays relatively stable in the plane of rotation; linked to the swash plate, it reduces the pitch rate and significantly increases stability. The two blades flap as a unit, so no lead-lag hinges are required; the head uses a single teetering hinge and two coning hinges. Also called the Hiller system, Bell-Hiller system or flybar system.
37. **CON-A08-37 Offset flapping hinge** — a flapping hinge offset from the centre of the hub: **offset × force at the hinge = moment at the hub**, so a larger offset produces a more powerful controlling moment for the same blade force.
38. **CON-A08-38 Stability augmentation system (SAS)** — systems that stabilize the helicopter in flight and hover and reduce pilot workload. The simplest is a **force trim system** (magnetic clutch and springs holding the cyclic where it was released); advanced systems drive electric actuators into the hydraulic servos from a computer sensing attitude (and possibly heading, speed, altitude, navigation) — up to a complete autopilot. The pilot may override or disconnect SAS at any time.

**8.11 — Rigging**

39. **CON-A08-39 Helicopter rigging** — coordinating the movements of the flight controls and establishing the relationship between the main rotor and its controls, and between the tail rotor and its controls. Not difficult, but it demands **great precision**: strict adherence to the manufacturer's maintenance manuals and service instructions, with adjustments, clearances and tolerances **exact**.

**8.12 — Vibration**

40. **CON-A08-40 Vibration classes (per revolution)** — helicopter vibration is classified by frequency relative to rotor revolutions: **extreme low** (less than 1/rev), **low** (1/rev or 2/rev), **medium** (generally 4, 5 or 6/rev), **high** (tail-rotor speed or faster). The class points at the source: the rotor itself for low frequency; high-speed rotating parts for high frequency.

**8.13 — Tracking**

41. **CON-A08-41 Blade tracking** — determining the positions of the blade tips relative to each other while the rotor head is turning, and the corrections needed to hold them within tolerance: the purpose is to bring **all tips into the same tip path** throughout the whole cycle of rotation.
42. **CON-A08-42 Flag and pole method** — the blade tips are marked with **chalk or a grease pencil, a different colour per blade**, and their relative positions are read against a flag/pole target; usable on all helicopters without jet propulsion at the blade tips.
43. **CON-A08-43 Electronic tracking (Strobex / Vibrex)** — the Strobex tracker flashes a highly concentrated light beam in sequence with the rotor so a target at the tips appears stopped; blades are identified by retroreflective numbers taped under each blade, or by tracking tip-cap reflectors. The Vibrex kit (Balancer/Phazor, Strobex, charts, accelerometer) measures vibration amplitude and clock angle and plots the **track or weight change** needed; it also troubleshoots unknown disturbances by level and frequency.

**8.14 — Drivetrain**

44. **CON-A08-44 Transmission system** — transfers power from the engine to the main rotor, tail rotor and accessories. Main components: the **main rotor transmission, the tail rotor drive system, the clutch and the freewheeling unit**. Transmissions are normally lubricated and cooled with their **own oil supply** (sight gauge for level); some have **chip detectors** in the sump, wired to warning lights on the instrument panel that illuminate in the event of an internal problem.
45. **CON-A08-45 Main rotor transmission** — its primary purpose is to **reduce engine output rpm to optimum rotor rpm**; with horizontally mounted engines it also changes the axis of rotation from the engine's horizontal axis to the rotor shaft's vertical axis. Worked example in the chapter: engine 2,700 rpm to rotor 450 rpm is a **6:1** reduction; a **9:1** reduction gives 300 rpm.
46. **CON-A08-46 Dual tachometer** — shows **both engine and rotor rpm** (dual-needle, or vertical scale; sometimes as percentages). The rotor indication is used mainly during clutch engagement, to monitor rotor acceleration, and in autorotation, to keep rpm within limits. When the two needles are **superimposed ("married")**, engine and rotor are synchronized — the clutch is fully engaged.
47. **CON-A08-47 Clutch** — because the rotor is heavy relative to engine power, the rotor must be **disconnected from the engine when the starter is engaged**; the clutch lets the engine start and then gradually pick up the rotor load. Two types on reciprocating helicopters: the **centrifugal clutch** (shoes lined like brake linings, held in by springs at low speed, thrown outward by centrifugal force as speed rises until they drive the drum — the rotor accelerates as friction builds) and the **belt drive clutch** (lower pulley on the engine, upper pulley on the transmission input, V-belts left loose for starting, tension applied gradually; advantages: vibration isolation, simple maintenance, engine warm-up without engaging the rotor). **Free-turbine engines need no clutch** — the gas producer is essentially disconnected from the power turbine.
48. **CON-A08-48 Freewheeling unit** — automatically **disengages the engine from the main rotor when engine rpm is less than main rotor rpm**, letting the main rotor and tail rotor keep turning at normal in-flight speeds. The most common form is a **one-way sprag clutch** between engine and main rotor transmission (in the upper pulley on a piston helicopter, on the accessory gearbox on a turbine): driving, its inclined surfaces force rollers against the outer drum; if the engine fails, the rollers move inward and the drum overruns the inner part — the autorotative state. It also lets the transmission drive the tail rotor shaft during autorotation.

---

## 3. Formulas, relations and the numbers that decide

| # | Relation / rule | Value | Conditions | Typical error |
|---|---|---|---|---|
| N-1 | Gyroscopic precession lag | **≈ 90° later, in the direction of rotation** | Any force applied to the spinning rotor; cyclic linkage rigged on the same rule (pitch change ≈90° before/after the direction of displacement) | Placing the reaction at the point of application, or 90° *against* rotation (AF-140-003) |
| N-2 | Effective translational lift band | **16–24 knots** | Transition from hover to forward flight; rotor outruns its own vortex recirculation | Quoting a miles-per-hour band from course notes against the workbook's knots (AF-140-007 — see the companion report, dossier D-A08-01) |
| N-3 | Advancing / retreating blade relative wind | Advancing = tip speed **+** forward speed · Retreating = tip speed **−** forward speed | Chapter's worked figure: tip speed ≈300 kt at 100 kt forward → **400 kt** advancing, **200 kt** retreating | Reversing the two sides — that inversion *is* dissymmetry of lift (AF-140-001/002) |
| N-4 | Transmission reduction (worked examples) | 2,700 → 450 rpm = **6:1** · 9:1 → **300 rpm** | Main rotor transmission, engine rpm to rotor rpm | Reading the ratio backwards (rotor:engine) |
| N-5 | Ground effect height band | Surface to ≈ **1 rotor diameter** | Strongest: no wind, firm smooth surface | Extending ground effect to any low hover height |
| N-6 | Vibration frequency classes | Extreme low **< 1/rev** (pylon rock, 2–3 cycles/sec) · Low **1/rev, 2/rev** (the rotor itself) · Medium **4, 5 or 6/rev** · High **tail-rotor speed or faster** | Fig. 2-50 classification | Blaming the engine/drivetrain for a 1/rev (rotor) vibration — or the rotor for a high-frequency one |
| N-7 | Tracking sequence | **Four steps: ground tracking → hover verification → forward-flight tracking → autorotation rpm adjustment** | Electronic (Strobex) tracking procedure | Skipping hover verification and going straight to forward flight |
| N-8 | Tail-rotor tracking correction (marking method) | Extend the pitch control link of the **unmarked** blade **½ turn**; marking device ≈ **1 in** from the tip; 6-in soft rubber hose on a ½ × ½-in stick, Prussian blue thinned with oil | After hub/blade/pitch-change replacement; tip clearance set **before** tracking and checked again **after** | Adjusting the marked blade, or tracking before setting tip clearance |
| N-9 | Torque in autorotation | **No torque reaction** — no engine power reaches the rotor | Autorotation, freewheeling unit disengaged | Carrying powered-flight pedal expectations into autorotation (see AF-140-032 in the companion report) |
| N-10 | Twist grip sense | **Left = rpm up · Right = rpm down** | Twist-grip throttle on the collective (motorcycle-type) | Reversing the sense under stress |
| N-11 | Offset flapping hinge moment | **Moment = offset × force at the hinge** | Larger offset → larger hub moment for the same blade force | Treating the offset as a clearance, not a lever arm |

---

## 4. Summary — one fact per line, grouped by unit

**8.1 Configurations**
- An autogyro's rotor is free-spinning, driven by air from below; a separate propeller gives the forward motion.
- A single-rotor helicopter gets lift and travel direction from one main rotor, and anti-torque from a tail rotor.
- A dual-rotor helicopter's counterrotating rotors cancel torque between themselves — no separate antitorque system.

**8.2 Rotor systems**
- Fully articulated: more than two blades, each with its own pitch, lead-lag and flapping freedom.
- Semirigid: two blades on one teetering connection — one flaps up as the other flaps down.
- Rigid: no hinges at all; elastomeric bearings twist and flex to accommodate the motions.

**8.3 Forces and flight conditions**
- The helicopter's lift comes from a rotating airfoil — the rotor — not a fixed wing.
- Hover: tip-path plane horizontal; lift + thrust up, weight + drag down, and the pairs must be equal.
- Vertical flight: more lift/thrust than weight/drag climbs; less descends — pitch (collective) at constant rotor speed is the lever.
- Forward flight: tip-path plane tilted forward; the lift-thrust vector resolves into lift (up) and thrust (forward).
- Straight-and-level unaccelerated flight: lift = weight and thrust = drag.
- Sideward and rearward flight are the same vector tilted sideways or back.

**8.4 Torque and compensation**
- Torque is Newton's third law: engine turns rotor one way, fuselage tends the other way.
- Torque grows and shrinks with engine power; in autorotation there is no torque reaction.
- The tail rotor's thrust opposes torque; the pedals vary that thrust.
- Fenestron® does the job with a shrouded ducted fan; NOTAR® with boom slots and a 90° rear duct — no tail rotor.
- Translating tendency: the hovering helicopter drifts toward tail-rotor thrust; designs counter it with transmission tilt, rigged disc tilt, or a skid-low hang.
- In forward flight the tail rotor's sideways push leaves the helicopter in inherent sideslip, ball centred.

**8.5 Ground effect and Coriolis**
- Ground effect lives between the surface and about one rotor diameter: less induced flow, more lift, lower blade angle for the same lift.
- It is strongest in no wind over a firm, smooth surface; grass, rough ground and water weaken it.
- Coriolis: coning shrinks the disc and rpm tends to rise; flattening stretches it and rpm tends to fall.

**8.6 Translational lift, dissymmetry, stall**
- Translational lift: every knot of incoming wind makes the hovering rotor more efficient; the tail rotor gains too (translational thrust, nose yaws, opposite pedal).
- ETL arrives at about 16–24 knots: the rotor outruns its vortices; expect a transient vibration, a performance gain, nose-up and roll tendencies.
- Dissymmetry of lift: advancing side faster air, retreating side slower air — unequal lift across the disc.
- Flapping and feathering equalize it: advancing blade flaps up and its AOA falls; retreating blade flaps down and its AOA rises.
- Flapping peaks over the nose and tail, tilting the disc rearward — blowback — answered with progressive forward cyclic.
- Retreating blade stall is the forward-speed limit: nose-up pitch, vibration, roll — do not exceed VNE.

**8.7 Gyroscopic precession**
- The rotor is a gyroscope: apply a force and the deflection appears about 90° later in the direction of rotation.
- Cyclic pitch changes are therefore phased about 90° ahead of the flapping result wanted.

**8.8 Autorotation**
- In autorotation the air comes up through the disc from below and keeps the rotor turning at normal speed.
- The freewheeling unit makes it mechanically possible; every helicopter must demonstrate autorotation for certification.
- The transmission still drives the tail rotor during autorotation.

**8.9 The controls**
- Every helicopter has the same four flight-deck units: collective, throttle grip, cyclic, directional pedals.
- The swash plate has two halves: stationary (antidrive link, tilts and slides, does not rotate) and rotating (uniball sleeve, drive links to the mast, pitch links to the pitch horns).
- Collective moves all blades' pitch together and equally — it is the vertical-flight control.
- The throttle regulates engine rpm; the twist grip turns left for more rpm, right for less.
- A governor holds rpm constant automatically; a correlator ties throttle to collective mechanically and still needs fine tuning.
- In piston helicopters: collective is primary for manifold pressure, throttle primary for rpm — each secondary for the other.
- The cyclic tilts the tip-path plane and controls attitude and airspeed; its linkages are phased 90° by precession.
- Antitorque pedals set tail-rotor pitch: trim in forward flight, heading in the hover.
- Tandem-rotor pedals tilt the two discs in opposite senses — there is no tail rotor to command.

**8.10 Stabilizer systems and SAS**
- The Bell stabilizer bar (flybar) sits perpendicular to the blades, weighted at the ends, and steadies the rotor through the swash plate.
- An offset flapping hinge turns blade force into hub moment: moment = offset × force.
- SAS ranges from a force trim (magnetic clutch and springs) to computer-driven autopilot functions; the pilot can always override or disconnect it.

**8.11 Rigging the helicopter**
- Rigging coordinates the controls with the main rotor and with the tail rotor — precision work, exact tolerances, manual in hand.
- Step 1: pin, clamp or jig the control system in a set position and fit the linkages to it.
- Step 2: place the surfaces in a reference position and check angles with a rigging jig, precision bubble protractor or spirit level.
- Step 3: set the maximum range of travel of the components.
- After static rigging, a functional check must confirm: correct direction of blade movement for control movement; interconnected throttle/collective coordination; correct control range and neutral; main-rotor pitch limits (cyclic fore-aft and lateral, and collective); correct tracking; synchronization on multirotor aircraft; blade tabs correctly set; tail-rotor pitch and coning angles; dual controls synchronized.
- On completion, every attaching, securing and pivot point is checked — bolts, nuts and rod ends secured and safetied per the manufacturer.

**8.12 Helicopter vibration**
- Extreme low frequency (under 1/rev) is essentially pylon rock — two to three cycles per second, inherent to rotor, mast and transmission, absorbed by transmission-mount dampening.
- Low frequency (1/rev, 2/rev) comes from the rotor itself: a vertical 1/rev is one blade making more lift than the other at the same point — the out-of-track signature.
- Medium frequency (4, 5 or 6/rev) is inherent in most rotors; a rise means the fuselage absorbs less, or a loose component (e.g. skids) vibrates at that frequency.
- High frequency comes from parts rotating at tail-rotor speed or faster: tail-rotor gears, drive shaft, engine, fan or shaft assemblies.

**8.13 Rotor blade tracking**
- Tracking brings every blade tip into the same tip path for the whole revolution — and finds the corrections that hold them there.
- Flag and pole: each tip marked in a different chalk/grease-pencil colour and read against the target; not for tip-jet helicopters.
- Electronic tracking (Strobex) freezes the tips with sequenced strobe flashes; retroreflective numbers or tip-cap reflectors identify each blade.
- The tracking sequence is ground tracking, hover verification, forward-flight tracking, autorotation rpm adjustment.
- The Vibrex kit measures amplitude and clock angle and plots the track or weight change required; it also identifies unknown vibrations by level and frequency.
- Tail-rotor tracking uses the marking method or the electronic method; set tip clearance before tracking and check it again after.
- Marking method: when the mark crosses to the other blade, extend the unmarked blade's pitch control link half a turn.
- Ground run-ups for tracking are performed by authorized personnel only.

**8.14 The drivetrain**
- The transmission system is main transmission + tail-rotor drive + clutch + freewheeling unit.
- The main transmission cuts engine rpm to rotor rpm (2,700 → 450 is 6:1) and, for horizontal engines, turns the drive axis vertical.
- Transmissions carry their own oil: sight gauge for level, chip detectors in the sump wired to panel warning lights.
- The dual tachometer shows engine and rotor rpm; married needles mean the clutch is fully engaged with no slippage.
- The clutch exists because the rotor is too heavy for the starter: engine starts unloaded, then picks the rotor up gradually.
- Centrifugal clutch: springs hold the shoes in at low speed; centrifugal force drives them out against the drum as rpm rises.
- Belt drive clutch: loose belts to start, tension applied gradually; it isolates vibration and lets the engine warm up unloaded.
- Free-turbine engines need no clutch — gas producer and power turbine are essentially disconnected.
- The freewheeling unit (usually a sprag clutch) disengages the engine whenever engine rpm falls below rotor rpm — that is what makes autorotation possible.

**8.15 Helicopter power systems (reference depth)**
- The two common helicopter engines are the reciprocating (piston) engine — simpler and cheaper, typical of smaller and training helicopters — and the turbine — more power for its size, more expensive to operate.
- The turbine's compressor, combustion section and turbine wheels drive both its own compressor and the accessory gearbox; power reaches the main and tail rotors through the freewheeling unit on the accessory gearbox output.
- Engine internals (four-stroke cycle, turbine theory) are P-sheet territory — this unit is the drivetrain's context, not engine teaching.

**8.16 Rotor blade preservation & storage**
- A blade with nonrepairable damage is condemned, demilitarized and disposed of locally.
- Tape all holes (tree damage, FOD) to keep moisture and corrosion out of the blade interior.
- Wash the whole exterior with mild soap and water to remove foreign matter.
- Protect eroded outboard surfaces and exposed bare metal (bolt-hole bushings, grip and drag pads) with corrosion preventive or primer.
- Store the blade on a shock-mounted support, lid secured; the manufacturer's blade records go in a waterproof bag in the container's record tube.
- Obliterate old container markings; annotate blade model, part number and serial number on the outside.

---

## 5. Application & exam traps

1. **The 90° always points the same way.** Precession displaces the reaction ≈90° **later, in the direction of rotation** — options offering "90° earlier/against rotation" or "180°" are the planted errors (AF-140-003).
2. **ETL is a knots figure in the workbook: 16–24 kt.** A mph band lifted from course notes is not the workbook's number — see dossier D-A08-01 in the companion report before trusting either (AF-140-007).
3. **Which side has the airspeed?** Advancing = tip speed + forward speed; retreating = tip speed − forward speed. Every dissymmetry question collapses if the sides are swapped (AF-140-001/002).
4. **The retreating blade works harder, not less.** It flaps down and its AOA **increases** to hold its lift up — "lower AOA on the retreating blade" reverses the compensation (AF-140-002).
5. **Torque vanishes in autorotation** — in the workbook there is **no torque reaction** without engine power. Any answer that carries powered-flight torque into autorotation contradicts the chapter (AF-140-032 is flagged in the companion report).
6. **Collective = all blades, equally, at once.** An answer that changes one blade, or changes pitch unequally, describes tracking or a defect — never the collective (AF-150-001/010).
7. **Cyclic tilts; collective lifts; pedals yaw.** Direction of travel in forward flight comes from disc tilt (cyclic), vertical flight from collective, heading from tail-rotor pitch. The three are swapped in distractors by design (AF-150-001/002).
8. **Which swash plate rotates?** The **rotating** plate turns with the mast through its **drive links** and carries the pitch links; the **stationary** plate is held by the antidrive link and only tilts and slides (AF-150-004/009).
9. **Track is vertical; balance is lateral.** Out-of-track → **vertical 1/rev**; mass imbalance with good track → **lateral 1/rev**, corrected with balance weights, not pitch links (AF-140-021, AF-150-013).
10. **A low blade is pitched up, not down.** Bring a low-flying blade into track by **increasing** its pitch (pitch link) so it climbs into the common tip path (AF-150-012).
11. **Married needles = clutch engaged.** Separated needles during engagement are normal acceleration; superimposed needles mean synchronization and no further slippage (unit 8.14).
12. **The reduction ratio reads engine → rotor.** 2,700 engine rpm to 450 rotor rpm is 6:1 — not 1:6 (unit 8.14).
13. **Chip detectors warn; they do not filter, sense temperature or drive gauges.** Ferrous debris on the magnet (or a lit warning) is the early sign of internal gear/bearing failure (AF-150-014 — one of the items the workbook supports verbatim).
14. **The freewheeling unit is a one-way device.** It disengages the engine when engine rpm < rotor rpm; it does not disconnect the tail rotor, which keeps turning with the main rotor (AF-140-025/026).
15. **Know what the workbook does not teach.** Mast bumping, ground resonance, underslinging, blade-skin construction, elastomeric load ratings, damper tuning, rotor-brake location, mast load cases, spherical pitch-link bearings, gradient feel units, hanger bearings — all appear in the bank's draft sets and **none is in 31B Ch. 2**. On the real exam they belong to type-course knowledge; in this Compass they are flagged, not faked (companion report, SEM LASTRO group).

---

## 6. Agency complements

- **TC (TP 14038E, Airframe 14.0 / 15.0):** subjects 14.0 and 15.0 *are* this sheet — 14.1 theory of flight, 14.2 rotor systems, 14.4 vibration analysis, 14.5 power train, 14.6 autorotation; 15.1 rigging, 15.2 tracking/balancing, 15.3 gearboxes and drive shafts. All 47 bank items of the two subjects were confronted in this wave's companion report against Chapter 2's rotary block: **CONFERE 27 · DIVERGE 1 · SEM LASTRO 19**. Depth A is demonstrated where the workbook supports it (rigging functional checks, tracking corrections, vibration diagnosis, drivetrain worked examples). The honest limit is recorded in §7: the TC course content behind the draft sets is **deeper than the workbook** — 19 items test knowledge the chapter does not contain, and one item's keyed ETL band contradicts the chapter's figure. Those items are the owner's decision queue, not this sheet's teaching.
- **FAA (AMA Rotorcraft):** 31B Ch. 2 is the FAA's own airframe text for rotorcraft assembly and rigging; the same confrontation supports the FAA depth claim (A) on the workbook-covered territory.
- **ANAC:** **[VERIFY] — no badge claimed.** The listing holds ANAC rotary-wing applicability open ("ANAC [VERIFY]"); until the ANAC Célula rotorcraft scope is verified against the official listing, this sheet asserts no ANAC coverage and no ANAC depth.
- **EASA:** no badge and no depth claimed — [VERIFY] until the Part-66 Appendix I map is imported. Nothing in this sheet asserts EASA coverage.

---

## 7. References, traceability and production record

**Fonte workbook (mandatory field):** FAA-H-8083-31B, Chapter 2 — Aerodynamics, Aircraft Assembly, & Rigging, **Rotary-Wing Aircraft Assembly & Rigging block, pp. 2-15–2-36** (full handbook text in the project corpus; chapter read in full for this sheet). No co-source is declared for A08: the listing names the 31B block alone, and no AC text was needed — the perimeter items cite the 31B generically.

| Unit | Workbook anchor |
|---|---|
| 8.1 | Ch. 2, Configurations of Rotary-Wing Aircraft — Autogyro / Single Rotor Helicopter / Dual Rotor Helicopter (pp. 2-16–2-17, Figs. 2-24–2-26) |
| 8.2 | Ch. 2, Types of Rotor Systems — Fully Articulated / Semirigid / Rigid Rotor (pp. 2-17–2-18, Fig. 2-27) |
| 8.3 | Ch. 2, Forces Acting on the Helicopter (pp. 2-17–2-18) · Helicopter Flight Conditions — Hovering / Vertical / Forward Flight (pp. 2-19–2-23, Figs. 2-31–2-36) |
| 8.4 | Ch. 2, Torque Compensation (pp. 2-18–2-19, Fig. 2-28) · Translating Tendency or Drift (p. 2-21, Fig. 2-32) |
| 8.5 | Ch. 2, Ground Effect (pp. 2-21–2-22, Fig. 2-33) · Coriolis Effect (pp. 2-21–2-22) |
| 8.6 | Ch. 2, Translational Lift (p. 2-23, Figs. 2-37/2-38) · Effective Translational Lift (p. 2-23, Fig. 2-39) · Dissymmetry of Lift (pp. 2-23–2-26, Figs. 2-40–2-42) |
| 8.7 | Ch. 2, Gyroscopic Forces (pp. 2-19–2-20, Figs. 2-29/2-30) |
| 8.8 | Ch. 2, Autorotation (pp. 2-26–2-27, Fig. 2-43) |
| 8.9 | Ch. 2, Rotorcraft Controls — Swash Plate Assembly / Collective / Throttle / Governor-Correlator / Cyclic / Antitorque Pedals (pp. 2-27–2-29, Figs. 2-44–2-49) |
| 8.10 | Ch. 2, Stabilizer Systems — Bell Stabilizer Bar / Offset Flapping Hinge (p. 2-29) · Stability Augmentation Systems (pp. 2-29–2-30) |
| 8.11 | Ch. 2, Rotary-Wing Aircraft Assembly & Rigging — rigging steps and functional checks (pp. 2-15–2-16, Fig. 2-23) |
| 8.12 | Ch. 2, Helicopter Vibration — Extreme Low / Low / Medium / High Frequency Vibration (p. 2-30, Fig. 2-50) |
| 8.13 | Ch. 2, Rotor Blade Tracking — Flag & Pole / Electronic Blade Tracker (pp. 2-30–2-32, Figs. 2-51–2-54) · Tail Rotor Tracking — Marking / Electronic Method (p. 2-32, Fig. 2-55) |
| 8.14 | Ch. 2, Transmission System / Main Rotor Transmission (pp. 2-33–2-34, Figs. 2-58/2-59) · Clutch — Centrifugal / Belt Drive (pp. 2-34–2-35) · Freewheeling Unit (pp. 2-35–2-36) |
| 8.15 | Ch. 2, Helicopter Power Systems — Powerplant / Reciprocating Engine / Turbine Engine (pp. 2-32–2-34, Figs. 2-56/2-57) — reference depth only |
| 8.16 | Ch. 2, Rotor Blade Preservation & Storage (p. 2-32) |

**Figures for the integration batch** (handbook figures are the visual source — FAA handbooks are US-government public domain; figures enter directly, no redraw): Fig. 2-22 (helicopter controls and functions) · Fig. 2-27 (articulated rotor head) · Fig. 2-29/2-30 (gyroscopic precession) · Fig. 2-32 (tail-rotor thrust and drift) · Fig. 2-40 (advancing/retreating relative wind) · Fig. 2-41 (flapping equalizes lift) · Fig. 2-43 (autorotation airflow) · Fig. 2-44 (stationary and rotating swash plate) · Fig. 2-50 (vibration types) · Fig. 2-51 (flag and pole tracking) · Fig. 2-59 (transmission and gearbox). All from 31B Ch. 2.

**Flags recorded (never silently harmonised):**
- **F-1 — The workbook is shallower than the bank's TC sets.** The draft AF-140/AF-150 sets test type-course depth (mast bumping, ground resonance, underslung geometry, blade construction, elastomeric ratings, damper tuning, rotor brake, mast loads, gradient units, hanger bearings) that **31B Ch. 2 does not contain** — 19 of 47 items are SEM LASTRO against the workbook (companion report). The sheet teaches the workbook; the gap is flagged here and in the confrontation, never filled by invention (Owner's Laws 1 and 3).
- **F-2 — The perimeter sets are drafts.** All 47 confronted items carry bank status `draft` (flashcard conversions "for in-app validation"); the live AME bank contains **no** rotary-wing items today. The confrontation is therefore pre-validation evidence for the owner's in-app validation, and the sheetIds proposals in the companion report are metadata proposals on draft items.
- **N-1 — Medium-frequency band printed two ways.** The body text defines medium frequency as **4/rev and 6/rev** caused by airframe absorption changes, while Fig. 2-50's table prints **"Generally 4, 5, or 6/rev"**. The sheet carries the figure's wider band and records the difference; items are judged against neither (no perimeter item tests the band).
- **N-2 — Transverse flow is named, not defined.** The chapter uses "transverse flow effect" once (in the ETL paragraph, as a cause of the nose-rise/roll tendency) without defining the front-to-rear downwash mechanism the bank item AF-140-006 tests. Recorded in the confrontation (SEM LASTRO, light) rather than imported from another handbook.

**Three-review gate (v2 §2.7):**
1. **Technical fidelity** — every statement in §§2–4 checked against 31B Ch. 2's rotary block as tabled above; nothing from outside the block is taught (the engine unit is the chapter's own overview, at reference depth). **PASS WITH FLAGS** (F-1, F-2; N-1, N-2 recorded).
2. **Curricular** — TC 14.0/15.0 scope demonstrated item by item in the companion confrontation, with the depth limit honestly recorded (19 SEM LASTRO, 1 DIVERGE — the workbook does not carry the full TC course depth, and the sheet does not pretend otherwise); FAA AMA inside the workbook; ANAC withheld [VERIFY] per the listing; EASA withheld [VERIFY]. **PASS.**
3. **Examiner** — §5 traps drawn from the confronted bank items themselves (precession direction, ETL units, advancing/retreating swap, collective-vs-cyclic-vs-pedals, swash-plate halves, track-vs-balance vibration axes, married needles, ratio direction) plus the chapter's own swap-pairs (Fenestron® vs NOTAR®, governor vs correlator, centrifugal vs belt clutch). **PASS.**

**→ A08 APPROVED FOR BATCH INTEGRATION** (integration in one batch at the end of production, with the owner's word — not published).
