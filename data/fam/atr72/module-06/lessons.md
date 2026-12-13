# FAM One · ATR 72 — Module 6: Hydraulics & Pneumatics (ATA 29+36)

*Familiarization level. This module is a training aid for orientation on the ATR 72-202 — it is not a type course and does not qualify you to certify work on the aircraft. Always work from the current Aircraft Maintenance Manual. The ATR's hydraulics hold a surprise for anyone arriving from larger types: there are no engine driven pumps. Two independent systems, Blue and Green, are pressurised electrically to 3,000 psi, and the pneumatic system bleeds air from the engine compressors — normally the low pressure stage, with the high pressure stage helping at low power.*

*Start-from-zero brief: a hydraulic system uses pressurised liquid to do heavy work at a distance — a pump makes pressure, pipes carry it, and an actuator turns it back into movement. A pneumatic system does the same distribution job with compressed air instead of liquid: air is bled from the engine compressors, regulated, and piped to users such as the air conditioning packs. On the ATR 72 the hydraulic pumps are electric, driven by wild-frequency AC generators turned by the propellers — so hydraulic pressure and propeller speed are directly linked, and a stopped propeller means the main pumps have stopped too.*

---

## Lesson 6.1 — Hydraulic Architecture

The ATR 72-202 has **two main hydraulic systems, identified as Blue and Green**. They are **independent systems in normal operation**, each with its own pump, its own compartment of the common reservoir and its own list of users. Both work at the same pressure: **a nominal 3,000 psi**, produced not by engine driven pumps but by **an AC electric pump per system, powered by a frequency-wild AC (ACW) generator mounted on the propeller reduction gearbox** — Blue from ACW bus 1, Green from ACW bus 2. Because the ACW generators only deliver when the propellers turn fast enough, hydraulic pressure on this aircraft follows propeller speed.

The two circuits are normally isolated, but they can be joined: a **cross-feed valve (X FEED)**, controlled by a pushbutton on the hydraulic panel, **connects the two hydraulic circuits**. Its purpose is failure management — **if one main pump fails and there is no low-level warning, the remaining pump can supply all the hydraulic services through the open cross-feed valve**. A third element completes the architecture: an **auxiliary system built around a DC auxiliary pump for the Blue circuit**, covered in Lesson 6.2.

**On the ramp:** colour is identity, exactly as on larger types — but remember the source. No propeller turning means no ACW power and no main pump pressure; what pressure remains on the ground comes from the auxiliary pump and the accumulators, which is Lesson 6.6's safety story.

**Key terms:** *Blue / Green* — the two independent ATR hydraulic systems, both at 3,000 psi. *ACW* — wild-frequency AC power from the propeller gearbox generators. *X FEED* — the cross-feed valve connecting the two hydraulic circuits.

---

## Lesson 6.2 — Pumps, Reservoirs and Accumulators

Each system is pressurised by **one main AC electric pump** fed from its ACW bus. The **Blue system also has an auxiliary DC electric pump** — a conventional axial-piston unit that **belongs to Blue only**. It can **run automatically under defined conditions** (including Blue pressure falling, with the gear down and an engine running), can be **selected by its pushbutton**, and can be **run manually for a timed period from a momentary button on the pedestal** — the classic way to charge the Blue system and the brake accumulator when no ACW power is available, from a ground supply or directly from the battery bus.

Fluid lives in **a single common reservoir located in the left main landing gear fairing**, serving both systems. Inside the tank, **a partition extending to about two thirds of its height separates the Green side from the Blue side**, with **a sight glass and a fill line positioned above the top of the partition**: if one system leaks, the level first falls to the top of the partition, and only then does the leaking side continue to empty — the other side keeps its fluid below the partition line.

Energy storage is by accumulators. **Each system has a 0.2 litre power accumulator**, which **damps out pressure surges and compensates for pump response time when demand is suddenly high**. In addition there is a **separate, larger 1.2 litre parking/emergency braking accumulator**, which **maintains brake pressure when the aircraft is parked and provides emergency braking pressure if the main system fails**. Separate pressure gauges in the hydraulic bay show the pressure of each accumulator.

**On the ramp:** the sight glass is your quantity reference and the bay gauges are your accumulator reference. If the Blue side needs pressure with the propellers stopped, think DC pump and pedestal button — not an engine start.

**Key terms:** *Auxiliary DC pump* — Blue-only electric back-up pump, automatic, pushbutton or pedestal control. *Partitioned reservoir* — one common tank, divided so one leak cannot immediately drain both systems. *Power accumulator* — 0.2 litre per system, for surges and pump response. *Brake accumulator* — 1.2 litre, for parking and emergency braking.

---

## Lesson 6.3 — Hydraulic Users and Priorities

The work is divided asymmetrically, and the split is worth memorising. The **Blue system supplies: nose wheel steering, flap extension and retraction, the spoilers, the right-hand propeller brake, and the emergency and parking brakes — the brakes being fed through their own specific brake accumulator**. Blue is therefore the system you feel on every taxi: steering, flaps for departure, and the brake that holds you on stand.

The **Green system supplies: landing gear extension and retraction, and the normal brakes** of the main landing gear wheels. Green's list is short but heavy — gear transit is the largest single hydraulic demand on the aircraft, and normal braking is Green's job on every landing.

The priority logic is protective rather than elaborate. The **cross-feed valve lets one pump carry both systems after a pump failure** — but quantity protection overrides it: **both systems have a LO LVL low-quantity warning, and if LO LVL appears while the cross-feed valve is open, the valve closes automatically**, so that a leaking side cannot drain the fluid the healthy side still has. Cross-feed is for a pump failure with fluid intact, never for a leak.

**On the ramp:** read the symptom against the user list. No steering and no flaps points at Blue; gear and normal brake trouble points at Green; a parking brake that will not hold points at the Blue-fed brake accumulator. Report the colour and the user together.

**Key terms:** *Blue users* — steering, flaps, spoilers, propeller brake, emergency/parking brakes. *Green users* — landing gear, normal brakes. *LO LVL protection* — automatic cross-feed closure on low quantity.

---

## Lesson 6.4 — Pneumatic Sources and Users

The pneumatic system supplies pressurised air to the systems that work with air: **air conditioning, ventilation, pressurisation and de-icing**. The air is **bled from the engine compressors** — the system consists of **two separate bleed subsystems, left and right**, each fed by its own engine, with the LP and HP ducts joining into a single duct per side.

The normal source is the **low pressure (LP) compressor stage**. **At low engine power, when LP pressure falls below about 22 psi, the source switches automatically to the high pressure (HP) stage**: the **HP bleed valve opens and regulates downstream pressure to 22 ± 2 psi in flight and 35 ± 3.5 psi on the ground**, the higher ground reference suiting ground air conditioning demand. Check valves at the LP compressor outlets **prevent reverse flow into the LP stage while HP air is in use**. Flow-limiting venturis just downstream of the compressor outlets protect the nacelle against excessive flow if a duct fails.

Downstream, a **bleed air shut-off valve at the firewall between the nacelle and the wing** admits air to the aircraft systems; **one ENG BLEED pushbutton per engine controls both that side's shut-off valve and its HP valve together**. A **transfer (cross-feed) valve under the floor can interconnect the left and right bleed subsystems so one side feeds both air conditioning packs — but it can only open on the ground**. The **de-icing system is fed separately with air bled from the HP compressor stage**. A check valve in the left duct prevents reverse flow toward the left engine bleed during Hotel Mode operation, when only the right engine runs.

**On the ramp:** bleed air is hot, pressurised air in ducts that run through the wing and under the floor. On the ground with one engine running, expect the cross-feed open and both packs fed from one side — that is normal Hotel Mode and single-engine taxi behaviour, not a defect.

**Key terms:** *LP / HP bleed* — low pressure stage (normal source) / high pressure stage (low power source). *HP bleed valve* — regulates downstream pressure to 22 ± 2 psi in flight, 35 ± 3.5 psi on the ground. *Bleed shut-off valve* — firewall valve admitting bleed air to the aircraft. *Transfer valve* — ground-only interconnection of the two bleed subsystems.

---

## Lesson 6.5 — Indications and Abnormal Logic

Hydraulic pressure is read on a **triple indicator showing Green system pressure, Blue system pressure and brake accumulator pressure — normally 3,000 psi on all three**. The hydraulic panel carries three warnings. **LO PR lights, with the central alerting system, when the associated pump's pressure falls below 1,500 psi** (the auxiliary pump has the same threshold when its running conditions are met). **OVHT lights when an overheat is detected in a pump case drain line**. **LO LVL lights when the fluid quantity in the associated reservoir compartment falls below 2.5 litres** — and, as Lesson 6.3 showed, it also closes an open cross-feed valve automatically.

The pneumatic panel has its own logic. The bleed valves **close automatically on overheat, on a leak detection, when the fire handle is pulled, when the propeller brake is selected ON (right engine), and during engine starting**. An **OVHT light** shows when duct temperature exceeds its limit, closing that side's shut-off and HP valves; a **LEAK light** shows when the continuous leak-detection sensing elements along the ducts — running from the shut-off valves to the pack valves, through the wing leading edges, the fuselage above and below the floor and the pack area — sense hot escaping air, again closing the affected side's valves after a short delay and closing the ground cross-feed if it is in use. The **ENG BLEED pushbutton FAULT light** shows a disagreement between the shut-off valve position and the pushbutton selection, or an overheat, leak or valve failure. The **X VALVE OPEN light** confirms the pneumatic cross-feed is open — ground only, and it opens automatically when a single engine is running, as in Hotel Mode or single-engine taxi. Both leak loops can be tested together with the **AIR BL LEAK TEST pushbutton on the right maintenance panel**.

**On the ramp:** learn the three hydraulic lights as a set — LO PR is pressure, LO LVL is quantity, OVHT is pump temperature — because each one sends the investigation in a completely different direction, and confusing quantity with pressure is the classic misreport.

**Key terms:** *Triple indicator* — Green, Blue and brake accumulator pressures. *LO PR* — pump pressure below 1,500 psi. *LO LVL* — compartment quantity below 2.5 litres. *OVHT (hydraulic)* — pump case drain overheat. *LEAK / OVHT (pneumatic)* — bleed duct leak detection / duct overtemperature, both closing the side's bleed valves.

---

## Lesson 6.6 — Hydraulic Safety and Servicing

The ATR's ground hydraulic trap is that **engines off does not mean hydraulics dead**. ACW pressure dies with the propellers, but **the Blue system's DC auxiliary pump can run from a ground electrical supply or directly from the battery bus, and the accumulators store pressure after shutdown — the 1.2 litre brake accumulator exists precisely to hold brake pressure on a parked aircraft**. Treat brakes, steering and Blue users as live until you have positively confirmed the pressure is gone, keep clear of the propeller brake and flap travel paths, and chock before you trust any brake state.

Servicing follows the general rules the FAA handbook teaches for every hydraulic aircraft. **An accumulator is a pressure vessel: before opening it or any hydraulic component, relieve the system pressure and discharge the accumulator's gas preload exactly as the maintenance manual directs** — stored pressure injures people on aircraft whose pumps have been off for hours. Use only the fluid the manual specifies, keep it scrupulously clean, and never mix fluid types.

The transit check in the hydraulic bay is a visual story: **read the quantity on the reservoir sight glass above the partition, check the accumulator pressures on the bay gauges, and treat any fluid pooled on the bay floor as a leak to investigate and report**. Hydraulic fuses in the brake lines exist to limit fluid loss from a downstream leak — but a fuse body or line can itself fail, and the official investigation report on a 72-201 describes the system this way: in the event of a leak, the fluid level will drop below the sight glass — which is why a low sight glass together with fluid pooled in the bay is treated as leak evidence to report.

**On the ramp:** your transit routine for this module is short — sight glass, bay gauges, dry floor, brake accumulator pressure healthy, and no work around live users until pressure state is confirmed. Anything else gets reported with its colour: Blue or Green.

**Key terms:** *Stored pressure* — energy held in accumulators after shutdown; relieve before opening anything. *Preload* — the accumulator gas charge, discharged only per the manual. *Sight glass* — reservoir quantity reference, above the partition. *Hydraulic fuse* — brake-line device limiting fluid loss from a downstream leak.

---

## Licence bridge — Module 6

Hydraulic power and pneumatics are core licence airframe subjects (ATA 29 and ATA 36). The ATR 72's electrically pressurised Blue/Green systems with a partitioned reservoir, cross-feed failure logic, gas accumulators and stored-pressure hazards, together with its LP/HP bleed selection, ground-only pneumatic cross-feed and continuous leak detection, are worked examples of the pump, reservoir, accumulator, bleed regulation and protection principles that licence questions test in general form.

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACW | Wild-frequency AC power, from generators on the propeller reduction gearboxes |
| Blue system | Hydraulic system: steering, flaps, spoilers, propeller brake, emergency/parking brakes |
| Brake accumulator | 1.2 litre accumulator holding parking/emergency brake pressure |
| Cross-feed valve (X FEED) | Valve connecting the Blue and Green hydraulic circuits after a pump failure |
| Green system | Hydraulic system: landing gear extension/retraction, normal brakes |
| HP bleed valve | Valve admitting high pressure compressor bleed at low engine power (22 ± 2 psi flight / 35 ± 3.5 psi ground) |
| LO LVL | Low fluid quantity warning — compartment below 2.5 litres; closes an open X FEED |
| LO PR | Low pump pressure warning — below 1,500 psi |
| LP bleed | Normal bleed source: the low pressure compressor stage |
| OVHT (hydraulic) | Overheat detected in a pump case drain line |
| Power accumulator | 0.2 litre accumulator per system, damping surges and covering pump response time |
| Transfer valve | Ground-only pneumatic cross-feed interconnecting the left and right bleed ducts |
| Triple indicator | Cockpit gauge showing Green, Blue and brake accumulator pressures |
