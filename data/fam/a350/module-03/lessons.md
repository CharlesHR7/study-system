# FAM One · A350 — Module 3: Landing Gear & Brakes

*Familiarization level. Ten wheels hold the A350 up, and a lot of machinery hides behind that simple fact: oleo-pneumatic legs that fold away in a strict sequence, a gravity extension system that works when the normal one cannot, carbon brakes fed by two hydraulic systems, and a steer-by-wire nose gear. This module walks through all of it at ramp level.*

*Start-from-zero brief: a landing gear supports the aircraft on the ground and absorbs the energy of taxi, take-off and landing. It must also disappear into the airframe for flight, come back down every time — even with failures — and then stop the aircraft and steer it. Extension/retraction, braking and steering are therefore three systems sharing one set of legs.*

---

## Lesson 3.1 — Gear Architecture: MLG, NLG, Doors and Shock Absorbers

Each **Main Landing Gear (MLG)** is an **oleo-pneumatic shock-absorber leg** — a main fitting and a sliding tube — carrying a **four-wheel bogie beam**. The shock absorber is **single-stage, with oil and high-pressure nitrogen not separated**; the gas filling port is at the top of the main fitting and the oil filling port at the bottom. Forward and aft **side stays** hold the leg extended, and their lock links are kept over-center and locked by **down-lock springs and lock stay actuators**; a lock pin can be fitted in the center of the lock link with the gear down. **Torque links** keep the main fitting and sliding tube aligned, brake tie rods pass braking loads from the brakes into the bogie beam, and a hydraulic **bogie pitch trimmer** holds the bogie in the right attitude for retraction and absorbs bogie pitch oscillations in landing and taxi. On the bogie axles, temperature-sensitive paint shows if an axle overheated after high-energy braking.

The MLG bay is closed by **three doors per side**: a main door moved by a hydraulic actuator, plus a fixed fairing door and a hinged door that are mechanically attached to the leg. With the doors closed, maintenance personnel may stand on the MLG doors to work in the bay — but only with the **safety pin installed in the door uplock assembly**, and the manual warns that **no aircraft system monitors whether that pin is installed**.

The **Nose Landing Gear (NLG)** follows the same recipe in miniature: main fitting and sliding tube shock absorber, torque link, a two-part **drag stay** instead of side stays, lock links with down-lock springs and a lock stay actuator, a retraction actuator, and the twin steering actuators covered in Lesson 3.5. Its bay is closed by **four doors in two pairs** — the forward pair hydraulically operated, the rear pair driven mechanically by the gear movement. Both gears have free-fall ramps (and, on the MLG, rods) that help the gear slide during alternate extension.

**On the ramp:** the gear is where weight, pressure and stored energy meet. Down-lock pins, door safety pins and actuator collars are the physical proof a gear is safe to work around — and on this aircraft the door pin has no electronic guardian, so the check is yours.

**Key terms:** *MLG / NLG* — Main / Nose Landing Gear. *Bogie beam* — the beam carrying the MLG's four wheels. *Side stay / drag stay* — braces holding a gear leg extended. *Down-lock springs* — springs driving the lock links over-center.

---

## Lesson 3.2 — Normal Extension and Retraction: the LGCIS Sequence

In normal operation the gear is worked from the cockpit **landing gear lever**. The system is **electrically controlled and hydraulically operated**, and the sequence is run by the **Landing Gear Control and Indication System (LGCIS)**, which has **two redundant sides, LGCIS 1 and 2, operating independently** — only one side controls at a time while the other monitors, and control passes to a side when the lever is selected UP or when the active side fails, which keeps dormant failures from hiding.

Hydraulic supply is split: the **Yellow system operates the NLG and the Green system operates the MLG**, through separate manifolds, valves and actuators, so the nose and main sequences run independently. The valve set — isolation, gear uplock, door uplock, gear selector and door selector valves — times everything. A lever **baulk** prevents selecting UP on the ground, and air data closes the isolation valves at high speed, above **260 knots**.

The sequence itself is a strict order, the same in both directions. For retraction: the isolation valve opens the supply; the door uplocks release; the doors open; only when the doors are **fully open** is the gear moved; once the gears are uplocked, the doors close; and when the doors are closed and uplocked the isolation valve closes and the sequence ends. Extension runs the same steps to end with the gears **extended and downlocked**. Retraction may only start when its initial conditions are met: **nose wheel steering centered, the NLG shock absorber fully extended, both MLG shock absorbers fully extended, and both MLG bogies in the dip position**. Proximity sensors — two at each location, one per LGCIS side — feed gear, door, uplock, downlock, shock-absorber and bogie positions back to the system.

**On the ramp:** a gear that stops mid-sequence is telling a sequence story — doors not fully open, a bogie not in dip, a shock absorber not extended. Read the ECAM wheel page and the sensor story before reaching for conclusions.

**Key terms:** *LGCIS* — Landing Gear Control and Indication System. *LGERS* — Landing Gear Extension and Retraction System (the CPIOM application). *Baulk* — device blocking gear-lever UP selection on the ground. *Dip position* — the bogie attitude required before retraction.

---

## Lesson 3.3 — Alternate (Gravity) Extension, Ground Door Opening and Indicating

If the normal system fails electrically or hydraulically, the **alternate extension system** gets the gear down another way: it releases the gear and door uplocks and lets **gravity and the down-lock springs** do the work. It is deliberately independent — it does **not use the AFDX network**, so a normal-control failure cannot take it down, and it is driven from the **L/G GRAVITY EXTENSION panel** by two Alternate Extension Control Modules (AECM A and B) and **two alternate power packs, one for the NLG and one for the two MLGs**. The power packs pressurize the circuit to work the vent valves — which connect all actuator chambers together and to return so no hydraulic lock can block the fall — and then release first the door uplocks, then the gear uplocks. At least **two of the three gravity switches** (RESET / OFF / DOWN, linked together) must agree to start the sequence.

After an alternate extension **all gear doors stay open**, which is a hazard around the aircraft: before any reset or work near the gear, the manual's precautions are to **install the L/G safety pins, move the Ground Door Opening handles to open, and fit all the safety collars on the door actuators**. For ordinary ground access there is a separate **Ground Door Opening (GDO)** system: a handle outside the aircraft works a bypass valve and the door uplock so the door falls open by gravity for bay access, with actuator collars installed every time the doors are open.

Indication ties the module together. Gear position shows on the **ECAM wheel page** and as a symbol on the lower PFD. A "downlocked" indication is not one sensor's opinion: it is a consolidated logic from LGCIS 1, LGCIS 2 and the independent sensors, and **a minimum of two sources must confirm downlock for each gear**. A green triangle on the lower PFD shows all gears down and locked on that same voting logic. The same sensor family produces the Weight on Wheels data other systems use to know whether the aircraft is on the ground.

**On the ramp:** after any gravity extension, treat open gear doors as loaded traps until pins and collars are on. And a single disagreeing gear indication is a voting problem to report precisely — which gear, which symbol, what colour.

**Key terms:** *AECM* — Alternate Extension Control Module. *Vent valve* — valve connecting actuator chambers to return during alternate extension. *GDO* — Ground Door Opening system. *Weight on Wheels (WoW)* — ground/flight signal derived from gear sensors.

---

## Lesson 3.4 — Wheels and Braking Systems

The A350 runs on **ten wheels: two on the NLG and eight on the MLGs — and only the MLG wheels are braked**. Each wheel is two halves joined by tie bolts, with an inflation valve and an over-pressure relief valve that, if it opens, deflates the tire completely. A **fusible plug** in each main wheel melts at a set temperature to deflate the tire in a controlled way rather than let a hot wheel burst — which is why the manual says, after a rejected take-off, to **stay away from the wheels for about an hour and approach only from front or rear, never from the side**. The brakes themselves are **multi-disc carbon** units, each with two wear indicator pins. The braked wheels form two groups: the **forward group (brakes 1 to 4) is supplied by the Yellow hydraulic system and the rear group (brakes 5 to 8) by the Green system**.

The Braking Control System (BCS) has **four modes: Normal, Alternate (with or without anti-skid), Emergency, and Parking/Ultimate** — and each wheel group can be in a different mode from the other. **Normal braking** uses the main hydraulic systems and includes pedal braking, auto-brake (including Brake to Vacate) and retraction braking; the CPIOMs' BCS application and the Remote Braking Control Units (RBCUs) control it together, and the RBCUs alone can run every braking mode if the CPIOMs or the AFDX network fail. Anti-skid protection compares wheel tachometer speeds against ADIRS ground speed and meters pressure at the servo valves.

**Alternate, emergency and parking braking are accumulator-fed.** If normal braking fails, alternate braking with anti-skid takes over automatically; if that fails, or accumulator pressure drops below **1000 psi**, alternate braking continues **without anti-skid, limited to 1000 psi, pedal braking only**. Setting the anti-skid switch OFF puts all brakes in emergency mode — the same 1000 psi, no anti-skid, pedals only. The **parking brake** handle drives its selector valves to apply up to **3400 psi from the accumulators to all brakes**, and those accumulators can hold parking brake power for **12 hours**; if parking pressure runs low, pressing the pedals with a pressurized hydraulic system recovers normal braking.

**On the ramp:** brake wear pins, hot-wheel discipline and accumulator pressure are the transit story. Know which group a brake belongs to — 1 to 4 Yellow, 5 to 8 Green — because a hydraulic loss takes its group with it, not the whole brake system.

**Key terms:** *BCS* — Braking Control System. *RBCU* — Remote Braking Control Unit. *Fusible plug* — plug that melts to deflate an overheated wheel safely. *Anti-skid* — pressure modulation preventing wheel lock and tire damage.

---

## Lesson 3.5 — Nose Wheel Steering

Nose wheel steering is **steer-by-wire**: the Wheel Steering Control System (WSCS) application in the CPIOMs takes commands from the **steering hand wheels (tillers), the rudder pedals** (through the flight control computers) **or the autopilot**, adds them together and drives the nose wheels to the demanded angle. In normal mode the system is supplied by the **Yellow hydraulic system**; twin double-acting actuators on the NLG main fitting turn the wheels, and **Rotary Variable Differential Transducers (RVDTs)** measure the actual nose wheel angle as feedback. Hand wheel authority decreases as aircraft speed rises, and hand wheel demand is limited to **±72 degrees**.

For towing and pushback, the **steering disconnect panel on the NLG** carries the tow switch: selecting it sets the steering to **free-castoring** (actuators in bypass, isolation valve closed), shown by a green light on the panel, and a pin sets the towing position. The manual's warning is exact: operate the tow switch to disconnect or reconnect **only with the aircraft fully stopped** — and for reconnection, with the **parking brake ON**. Two more ground traps are built in. Centering cams in the shock absorber center the wheels for flight, but if they engage on the ground they can be damaged, so the strut dimension "H" must not exceed **385 mm** during towing and pushback. And the steering travel limit in towing is **±77 degrees**: exceed it and the oversteering detection — proximity sensors and deformable brackets that shear — raises cockpit alerts, ground crew indications and ACMS reports, after which **an NLG inspection is necessary**.

**On the ramp:** steering is a towing discipline: tow switch operated only at a full stop, strut dimension checked, angles respected. A sheared oversteer bracket is the aircraft's way of saying the limit was passed — report it, do not just re-rig and forget.

**Key terms:** *NWS* — Nose Wheel Steering. *WSCS* — Wheel Steering Control System. *RVDT* — Rotary Variable Differential Transducer, the angle feedback sensor. *Free-castoring* — steering disconnected so the nose wheels follow the tow.

---

## Licence bridge — Module 3

Landing gear, brakes and steering are core M-licence subjects (ATA 32). The A350 shows the standard principles at airline scale: sequenced hydraulic extension with redundant control, an independent gravity extension path, grouped brake supply with accumulator-backed degraded modes, and steer-by-wire nose gear control — the same architecture licence questions describe in general form.

## Module 3 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AECM | Alternate Extension Control Module |
| BCS | Braking Control System |
| BTV | Brake to Vacate (auto-brake mode) |
| GDO | Ground Door Opening |
| LGCIS | Landing Gear Control and Indication System |
| LGERS | Landing Gear Extension and Retraction System |
| MLG | Main Landing Gear |
| NLG | Nose Landing Gear |
| NSV / ASV | Normal / Alternate Servo Valve (brake pressure control) |
| NWS | Nose Wheel Steering |
| RBCU | Remote Braking Control Unit |
| RVDT | Rotary Variable Differential Transducer |
| WoW | Weight on Wheels |
| WSCS | Wheel Steering Control System |
