# FAM One · ATR 72 — Module 10: Propellers & Propeller Control (ATA 61)

*Familiarization level. This module teaches you the propeller system of the ATR 72 the way a ramp and transit mechanic meets it: which propeller is actually fitted to the anchor variant of this course, how its speed is governed, how it feathers, how the two propellers are kept in phase, and where you must never stand. It is NOT a type course and it does NOT certify you on the type.*

*Start-from-zero brief: this module carries the course's sharpest variant trap, so read this first. The ATR 72 family has flown with three different propellers, and the training deck behind this module teaches all three side by side. The anchor variant of this course, the **ATR 72-202**, carries the **Hamilton Standard 14SF-11**. The **568F** — the propeller this module's first lesson is named after — belongs to the later **ATR 72-212A (the -500)** standard, and the **247F** belongs to the **ATR 72-212**. Everything the deck teaches about control logic — governor, PCU, feathering, synchrophasing — is the shared hydromechanical system of the -202 course; everything about blade count, construction and diameter is scoped, item by item, to the variant it belongs to. Never carry a -212A fact onto a -202 airframe.*

---

## Lesson 10.1 — The 568F Propeller

Start with the family picture, because the deck opens with it: **three propeller types are used across the ATR 72 family — the 247F on the ATR 72-212, the 568F on the ATR 72-212A, and the 14SF-11 on the ATR 72-202**. The propeller fitted to the aircraft this course is anchored on is therefore the **14SF-11**, and that is the propeller whose hardware the rest of this module describes.

The **14SF-11** is a **four-bladed**, constant-speed, variable-pitch, flange-mounted propeller, driven through the reduction gearbox by the engine's free power turbine. One figure this lesson deliberately does **not** give you is its diameter: published secondary sources disagree (3.93 m versus 3.96 m), so until the FAA propeller type certificate data sheet (P7NE) settles it, the diameter stays parked as VALIDAR in the module workpapers — the confrontation rule of Module 0, working exactly as intended. It can work in **reverse** and it can **feather**. Its designation decodes the way the deck presents it: **"14" is the model family, "4" is the number of blades, "S" is the blade shank size, "F" means flange-mounted, and "11" is the ATR application/model number**. The assembly weighs about 156.5 kg complete with hub, spinner and blades (a course-source figure — see the module workpapers), rotates **clockwise**, and its pitch range, measured at the yellow reference mark at the 42-inch blade station, runs from **feather — the coarse end, blades edge-on to the airflow — down through flight idle to reverse, a negative angle below flight idle** (the installation's exact blade angles are parked as VALIDAR in the module workpapers: no public source publishes them for the 14SF-11, so this course teaches the range qualitatively).

Construction follows the classic Hamilton Standard pattern the deck describes. The **barrel** is a one-piece aluminium housing that carries the blades, the pitch-change mechanism and the spinner bulkhead, and it doubles as the propeller's oil reservoir, holding **6.6 litres** of oil that can be topped up through the relief valve with an adaptor. Each **blade** has a main structure of **forged light-alloy**, a secondary structure of **glass-fibre airfoil shell** completed with polyurethane, erosion protection by polyurethane paint and tape, and a **nickel leading-edge sheath**; an external electrical heater mat provides blade de-icing, fed through slip rings on the bulkhead. With the spinner removed, **four red marks painted on the barrel — FEA (feather), REV (reverse) and FI (flight idle)** — let you check the relative blade position against the marking stamped on the blade retention ring.

Now the lesson's namesake, scoped honestly. The **568F** is the propeller of the **later standard**: a **six-bladed** propeller of **3.93 m diameter** with **composite blades**, fitted to the ATR 72-212A (marketed as the ATR 72-500) and carried into the -600. It is **not fitted to the ATR 72-202**, and none of its figures — six blades, composite construction, 3.93 m — may ever be quoted as -202 data. It appears in this course so that you recognise the family, and its deltas are examined properly in Module 12.

**On the ramp:** before you quote any propeller figure, name the variant. Four blades is the -202 in front of you; six composite blades means you are looking at a -212A or later, and a different data set applies.

**Key terms:** *14SF-11* — the four-bladed Hamilton Standard propeller of the ATR 72-202. *568F* — the six-bladed composite propeller of the ATR 72-212A/-500 and -600 (NOT the -202). *247F* — the four-bladed propeller of the ATR 72-212. *Barrel* — the aluminium hub housing that carries the blades and holds the propeller oil. *Blade station* — the reference radius (here the 42-inch station) at which pitch angles are measured.

---

## Lesson 10.2 — Governor and NP Control

Propeller speed is shown as **NP, in percent: 100% NP is 1,200 rpm**, and the NP indicator reads from **0% to 125%**, analogue and digital, fed by a dual magnetic pulse generator that also supplies the flight data acquisition unit. In flight the propeller is a constant-speed unit: the **condition lever** selects the governed speed, and the governing system holds NP constant at the value selected within the governing range. The condition lever has four positions — **MAX RPM, MIN RPM, FTR and FUEL SO** — and besides setting the governor it works microswitches in the pedestal unit (901VU) that, among other things, cancel NP governing at the EEC and carry the feathering control signal.

The heart of the system is the **PCU (Propeller Control Unit)**, mounted on the back of the reduction gearbox, driven directly by the propeller shaft, and receiving the mechanical inputs of both cockpit levers. Inside the PCU, a **speed-sensitive governor** — flyweights driven by the propeller shaft working against a spring whose load is set by the condition lever — produces a **metered oil pressure**. That pressure acts on one side of the **servo piston**; the other side receives a **constant pressure** straight from the engine-driven high-pressure pump. The two sides are arranged so the piston sits still only when the forces balance; any change in metered pressure unbalances them, the piston moves, and its motion drives the pitch-change mechanism, feeding the increase-pitch or decrease-pitch chamber. (The PCU's internal pressures and piston geometry are parked as VALIDAR in the workpapers — no public source publishes 14SF-11 PCU internals — so this lesson teaches the balance principle, not the figures.) When NP rises, the governor reduces metered pressure and the piston drives the blades coarser; when NP falls, metered pressure rises and the blades go finer. No signal, no movement: with the metering valve centred, the pitch is hydraulically locked.

Behind the governor stands the overspeed guard. An **overspeed governor**, mounted on the reduction gearbox and geared so that it keeps turning even if the HP pump drive fails, stands ready to take over: if the speed-sensitive governor fails and NP runs away, the overspeed governor takes control of the pitch and drives the blades coarser, so the propeller is governed back under control instead of running away. A PROP OVSPD test switch on the engine test panel lets maintenance simulate the condition and prove the protection at a test setting well below a real overspeed. (The exact trip point is parked as VALIDAR in the workpapers.)

**On the ramp:** NP percent is the only language the system speaks — learn that 100% is 1,200 rpm and that in flight the governor holds whatever governed speed the condition lever selects. A propeller that will not hold its selected NP is telling you about the governor/PCU chain, not about the engine.

**Key terms:** *NP* — propeller speed as a percentage of 1,200 rpm. *PCU* — Propeller Control Unit, the gearbox-mounted control heart of the system. *Metered pressure* — the governor-controlled oil pressure that positions the servo piston. *Least selector valve* — the valve that lets the overspeed governor take over when its pressure is the lower. *Overspeed governor* — the independent speed guard, hydraulic and pneumatic.

---

## Lesson 10.3 — Feathering and Unfeathering

Feathering turns the blades to the **feather angle**, edge-on to the airflow, so a dead engine stops dragging. The propeller can be feathered **four ways: by the condition lever, by the fire handle, automatically during take-off, and manually for maintenance**. In every case the mechanism is the same — the control chamber of the PCU servo piston is depressurised and the pitch-increase chamber of the pitch-change mechanism is saturated, and once feathered the propeller sits locked at its feather angle.

Selecting **FTR** with the condition lever works a **mechanical feather valve** in the PCU through the linkage, and a microswitch that starts the **feathering pump** and energises the **feathering solenoid**. The feathering pump is a **dedicated electric pump mounted on the front-right of the reduction gearbox**; it exists because a stopped or windmilling engine's own HP pump cannot be relied on to move the blades. The pump is temperature-sensitive: the **MFC limits each run, after which a cooling period is required** before it runs again. (Its delivery pressure and exact run/cooling times are parked as VALIDAR in the workpapers.) The fire handle feathers by the same solenoid path, differing only in that it does not move the mechanical feather valve. Unfeathering is the reverse journey: the feathering pump drives the blades back out of feather so the engine can be restarted.

The automatic path is the **ATPCS (Automatic Take-off Power Control System)**, designed to feather a failed engine during take-off without waiting for the crew. It is armed when the **PWR MGT selector is at TO**, the **ATPCS pushbutton is pressed in**, and **both power levers are above 49° of power lever angle** (with both engines' torque above the arming threshold); the **ARM** legend then lights. If an engine's torque then collapses, the system first applies **UPTRIM** — reserve take-off power — to the live engine, and after a **2.15-second delay** (which preserves the option of rejecting the take-off with reverse available) it feathers the failed engine and inhibits auto-feather on the live one. The logic is executed by the **Auto-Feather Unit (AFU)** beside the EEC, working with the MFC. Moving the PWR MGT selector away from TO disarms the system; returning it to TO on approach re-arms the auto-feather function for the go-around, though uptrim is then inhibited.

**On the ramp:** feathering on the ground is a maintenance event, not a curiosity — the feathering pump's run limit is real, and a propeller that feathers or unfeathers moves with hydraulic force. Hands off, and nobody in the disc plane (Lesson 10.5).

**Key terms:** *Feather* — the coarse blade angle at which the propeller produces minimum drag. *Feathering pump* — the dedicated electric pump that supplies feathering/unfeathering oil pressure. *ATPCS* — Automatic Take-off Power Control System. *AFU* — Auto-Feather Unit. *UPTRIM* — the automatic application of reserve take-off power to the live engine.

---

## Lesson 10.4 — Synchrophasing and Ground Logic

Two big propellers turning at slightly different speeds — or at the same speed but out of phase — beat against each other, and the cabin hears it. The ATR answers with **synchrophasing**: a system that synchronises the two propellers in **both speed and blade phase**, which considerably reduces cabin noise. Each propeller has a **pulse generator** — a sensor on the bulkhead passing a target on the de-icing brush block — sending a pulse per revolution to the **synchrophaser**, a microprocessor unit on the electronics rack (94VU), **one per aircraft**. The synchrophaser works at **governed flight speeds**, and it can pull the two propellers together across the **small speed differences** that produce the cabin beat. (Its exact engagement threshold and trim authority are parked as VALIDAR in the workpapers.)

The master/slave arrangement matters. **Engine 1 is the master; engine 2 is the slave.** Only the engine 2 PCU accepts synchrophaser trim, which adjusts its governor setting and trims engine 2's speed and phase onto engine 1's. The system is selected with the **SYNCHRO PHASER pushbutton**, and it is active with the **PWR MGT selector at CLB, MCT or CRZ** at governed flight speeds — in other words, it is a cruise-system, not a take-off one. A related automatic function protects the go-around: an electro-pneumatic actuator at each nacelle/wing junction, fed with de-icing air and triggered by a power-lever microswitch, drives the propeller control to **MAX RPM automatically when go-around conditions are met**.

On the ground and on approach, governing gives way to **beta mode**. When propeller speed falls below what the governor is trying to hold, the governor drops out and the **power lever controls blade angle directly** through the PCU's **beta valve**: for each power lever position there is one blade angle, from flight idle down through ground idle to **reverse**, selected by pushing the lever below the flight idle gate. In reverse the PCU's **reverse valve isolates the speed-sensitive and overspeed governors** from the servo piston, so no governor can fight the selection by trying to increase pitch. Standing guard over the bottom of the range is the **low pitch protection**: a microswitch in the PCU, worked by the servo piston, lights the **LO PITCH caution light when blade angle falls below the flight-idle pitch** — finer than the nominal flight idle angle — and, in flight, the feathering solenoid is energised to drive the pitch back up. (The exact threshold angle is parked as VALIDAR in the workpapers.). On the ground the same light comes on legitimately when reverse is selected. Power lever positions, for reference, are **MAX PWR, TO, FI (flight idle), GI (ground idle) and REV**.

**On the ramp:** beta mode is why a power lever moved on the ground moves blades immediately and exactly — there is no governor smoothing the demand. And a LO PITCH light with reverse selected is the system telling the truth, not a fault.

**Key terms:** *Synchrophasing* — synchronisation of the two propellers in speed and blade phase. *Synchrophaser* — the single microprocessor unit that compares the pulse generators and trims the slave engine. *Beta mode* — direct power-lever control of blade angle below the governing range. *Low pitch protection* — the guard that warns when blade angle falls below the flight-idle pitch in flight.

---

## Lesson 10.5 — Propeller Safety: the Danger Zone

A large four-bladed propeller turning at up to 1,200 rpm is the most dangerous object on the ramp, and it is dangerous in ways that are easy to forget. A turning propeller disc is **practically invisible** — you see a blur, or in poor light nothing at all — and at ground idle the blades are at fine pitch, already able to pull the aircraft and to strike with lethal force. The rule that follows is absolute: **never cross the plane of the propeller disc, and never walk through the disc area to reach the other side of the aircraft**. Approach and leave along paths that keep you clear of the disc plane, treat every propeller as live whenever its engine is running or can be started, and remember that the danger extends ahead of and behind the disc, not just inside it.

The system's own failure design is built around the same respect. Aerodynamic and centrifugal forces on the blades **continuously tend to drive the pitch finer** — towards overspeed. So the protections fail towards coarse pitch: **loss of metered pressure in the PCU drives the propeller towards feather**, because the constant HP pressure is kept applied to the servo piston in all operations. And if pressure is lost in the pitch-increase chamber of the actuator with the blades at a positive angle, a **pitchlock** device stops the mechanism against a fixed sleeve, limiting the unintended pitch decrease to a **small, bounded amount** instead of letting the propeller run away fine (the exact arrested travel is parked as VALIDAR in the workpapers). Overspeed itself is guarded twice, hydraulically and pneumatically (Lesson 10.2).

Two ground states deserve special care. In **hotel mode** (Module 11) the right propeller is held still by its brake while its engine runs — a stationary propeller next to a live engine invites exactly the wrong instinct, so treat the disc as live and obey the hotel-mode restrictions. And a feathered or stopped propeller can still be moved by the feathering pump during maintenance: before any propeller work, confirm the system state, and use the **barrel FEA/REV/FI red marks** with the spinner off to verify where the blades actually are rather than assuming. Blade condition is ramp business too: the **nickel sheath and polyurethane tape** on the leading edge are the erosion protection — sheath damage, deep erosion or a bent blade is a no-go defect, not a cosmetic one.

**On the ramp:** the disc plane is a wall. You do not cross it, you do not lean through it, you do not pass tools across it — and you assume every propeller can start turning until the aircraft state proves otherwise.

**Key terms:** *Danger zone* — the propeller disc plane and the area immediately ahead of and behind it. *Pitchlock* — the device that limits unintended pitch decrease to 1° after a hydraulic loss. *Fail-safe direction* — the design rule that hydraulic failures drive this propeller towards coarse pitch/feather, never towards fine.

---

## Licence bridge — Module 10

Propeller governing, feathering and synchronising are core Part-66 / TC powerplant subjects (Module 17 territory in EASA terms): the constant-speed governor, the beta range, feathering pumps and overspeed protection you meet here on the ATR are the same mechanisms the licence syllabus examines generically — here you have seen them as one real, integrated installation, including the variant discipline that licence questions assume you already have.

## Module 10 Glossary (entry layer)

| Term | Meaning |
|---|---|
| 14SF-11 | Four-bladed Hamilton Standard propeller fitted to the ATR 72-202 |
| 568F | Six-bladed composite propeller of the ATR 72-212A/-500 and -600 — NOT the -202 |
| 247F | Four-bladed propeller fitted to the ATR 72-212 |
| AFU | Auto-Feather Unit — ATPCS logic unit beside the EEC |
| ATPCS | Automatic Take-off Power Control System (auto-feather + uptrim) |
| Barrel | Aluminium hub housing carrying the blades; holds 6.6 L of propeller oil |
| Beta mode | Direct power-lever control of blade angle below the governing range |
| Feather | The coarse blade angle of minimum drag, blades edge-on to the airflow |
| Feathering pump | Dedicated electric pump supplying feathering/unfeathering oil pressure |
| Least selector valve | Valve that hands control to the overspeed governor on governor failure |
| NP | Propeller speed in percent — 100% NP = 1,200 rpm |
| PCU | Propeller Control Unit — gearbox-mounted propeller control heart |
| Pitchlock | Device that arrests the pitch mechanism after a small unintended decrease following hydraulic loss |
| Reverse | Negative blade angle below flight idle, selected with the power lever below the flight idle gate |
| Synchrophaser | Single unit synchronising both propellers in speed and phase at governed flight speeds |
| UPTRIM | Automatic reserve take-off power applied to the live engine by ATPCS |
