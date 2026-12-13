# FAM One · ATR 72 — Module 2: Air Conditioning & Ice/Rain Protection (ATA 21+30)

*Familiarization level. This module covers the ATR 72-202 the way a ramp and transit mechanic meets it: two bleed-fed air conditioning packs that also pressurize the cabin, and an ice protection system built in three levels — permanent electric heating, electric anti-icing, and pneumatic de-icing boots. It is NOT a type course and it does NOT certify you on the type. All values below are for the ATR 72-202 baseline of this course.*

*Start-from-zero brief: a turboprop has no separate air pump for the cabin — it borrows hot, compressed air from its own engines (bleed air), cools it in packs, and lets a controlled amount escape through outflow valves; that controlled leak is what pressurizes the cabin. Ice protection follows the opposite logic in two flavours: anti-ice keeps ice from forming (heat, switched on before icing), while de-ice removes ice that has already formed (inflatable boots, working in cycles).*

---

## Lesson 2.1 — Air Conditioning Architecture

The air that conditions and pressurizes the ATR 72-202 is **bleed air taken from both the low-pressure and the high-pressure compressor ports of each engine** — at low engine power the high-pressure port keeps the supply up, at higher power the low-pressure port does most of the work. The air is conditioned by **two packs, installed in the main landing gear fairing area**, and **each engine normally feeds the pack on its own side**.

The gatekeeper of each pack is its **pack valve: a butterfly valve that is pneumatically operated and electrically controlled**. It is also a pressure-regulating and shut-off valve: it regulates the flow to **22 psi in normal flow**, and selecting the **FLOW pushbutton** raises the regulation to **30 psi in high flow**, used when more cooling or ventilation is needed. The pack valve is **spring-loaded closed**: with no pneumatic pressure, or with no electrical command, it goes closed — a pack cannot blow open uncommanded.

Inside each pack, an **air cycle machine (a compressor and a turbine on one shaft)** does the cooling work, helped by **heat exchangers** cooled by outside air and by a **water extractor** that removes moisture from the conditioned air before it reaches the cabin. A **ground cooling turbo-fan**, driven by bleed air, pushes cooling air through the heat exchangers **on the ground and at low speed**, when there is not enough ram airflow; in faster flight, ram air takes over. If a pack overheats, its pack valve closes automatically and a FAULT caption appears.

**On the ramp:** with engines running, the packs are live and the ducts are hot and pressurized. On a transit, a pack FAULT, a burning smell or a duct leak report is an ATA 21 story until proven otherwise — and remember that a ground air-conditioning cart can also feed the cabin through the external conditioned-air connection, with no engine running at all.

**Key terms:** *Bleed air* — hot compressed air tapped from the engine compressors. *Pack* — one air conditioning unit (pack valve, heat exchangers, air cycle machine, water extractor). *Pack valve* — pneumatically operated, electrically controlled regulating and shut-off valve at each pack inlet. *ACM* — Air Cycle Machine, the compressor/turbine unit that cools the air. *High flow* — pack regulation raised from 22 psi to 30 psi by the FLOW pushbutton.

---

## Lesson 2.2 — Pressurization Control and Limits

Pressurization is controlled leakage. Conditioned air flows in through the packs, and **two outflow valves in the aft fuselage** modulate how much of it escapes overboard. In **automatic mode, a digital electronic controller** positions the outflow valves using, among its inputs, the **landing elevation selected by the crew**; a **manual pneumatic controller** is the back-up, driven by the crew with a rate knob.

The structure sets the hard limits, and each outflow valve carries its own protective devices so a controller failure cannot over-pressurize the aircraft: the **maximum positive differential pressure is 6.35 psi**, limited by a manometric capsule, and the **negative differential pressure is limited to −0.5 psi** by a non-return device. For landing, the differential must be down to **0.35 psi maximum**. In manual mode the crew can command cabin rates between **−1,500 ft/min and +2,500 ft/min**. If the **cabin altitude exceeds 10,000 ft**, the crew gets the red **EXCESS CAB ALT** master warning; a differential above the limit brings **EXCESS CAB DP**.

**On the ramp:** pressurization is why doors feel "stuck" if any differential remains — never force a door against residual pressure, and treat a reported pressurization fault as a reason to check the outflow valves and the controller, not just the gauge. On the ground the cabin must be fully depressurized before doors are opened normally.

**Key terms:** *Outflow valve* — valve (two fitted, aft fuselage) that controls cabin pressure by metering air overboard. *Differential pressure (DP)* — cabin pressure minus outside pressure. *Landing elevation* — destination field elevation selected for the automatic controller. *Manometric capsule* — pressure-sensing device in the outflow valve that caps positive DP at 6.35 psi.

---

## Lesson 2.3 — Temperature Control and Distribution

The two packs divide the aircraft between them: **the left pack regulates the flight compartment, and the right pack regulates the passenger cabin** (with any excess from the left pack helping the cabin). Each zone's temperature is set by mixing: cold air from the pack is trimmed with hot bleed air by a **temperature control valve**, and in **automatic mode an electronic temperature controller** positions that valve using the **compartment temperature, the duct temperature, the aircraft skin temperature and the crew's temperature selector setting**. In manual mode the crew drives the temperature control valve directly with the selector knob.

Distribution runs through **mixing chambers under the floor**, where pack air is blended with cabin air moved by **two recirculation fans**, and then out through the cabin distribution ducts. The safety net is thermal: a **pneumatic limiter caps the duct temperature**, and if a duct overheats despite the limiter the crew gets an **OVHT caution** and reverts to manual temperature control. And the architecture is forgiving: **if one pack is inoperative, the other pack supplies both compartments through the mixing chamber**.

**On the ramp:** "cabin too hot" and "flight deck freezing" on the same sector is a distribution or temperature-control story, not two separate pack failures — the zones are regulated independently. A duct OVHT history points at the temperature control valve and its controller, not at the pack itself.

**Key terms:** *Temperature control valve* — valve that adds hot bleed air to cold pack air to set zone temperature. *Mixing chamber* — underfloor chamber where pack air and recirculated cabin air are blended before distribution. *Recirculation fan* — fan (two fitted) that recirculates cabin air through the mixing chambers. *AUTO / MAN* — automatic (electronic controller) and manual temperature control modes.

---

## Lesson 2.4 — Ice Detection and Wing/Engine Anti-Ice

The ATR does not ask the crew to guess about ice. A **vibrating ice detector probe, mounted under the left wing leading edge**, watches for accretion continuously: the probe vibrates along its axis at about **40 kHz**, and **as ice adds mass, its resonant frequency falls** — that frequency drop is the detection, and a heater then sheds the ice from the probe so it can detect again. Beside it, the crew has a purely visual back-up: the **Ice Evidence Probe (IEP), mounted below the captain's side window**, shaped to collect ice early, so the crew can see accretion with their own eyes.

Protection is organized in **three levels**. **Level 1 is permanent**: electric heating of the **windshields and the probes — pitot probes, static ports, temperature probes and angle-of-attack vanes**. **Level 2 is anti-icing**, selected when icing conditions exist: electric heating of the **flight control horns (aileron, elevator and rudder), the propeller blades and the side windows** — the horns and propeller blades powered from the **ACW (wild-frequency AC) system**, the **side windows heated electrically from 28 V DC**. Selecting the horns also arms the **Anti-Icing Advisory System (AAS) logic that lowers the stall-warning angle-of-attack threshold** in icing, because an iced wing stalls earlier. **Level 3 is de-icing** — the pneumatic boots of Lesson 2.5.

**On the ramp:** the ice detector and the IEP are small, exposed and easy to damage or overlook. On a winter transit walkaround, look at them: a bent probe, a blocked static port or ice still clinging to the IEP after landing all belong in the report, exactly as found.

**Key terms:** *Ice detector* — vibrating probe under the left wing leading edge; ice accretion lowers its resonant frequency from about 40 kHz. *IEP* — Ice Evidence Probe, the visual ice indicator below the captain's window. *Level 1 / 2 / 3* — permanent probe and windshield heating / electric anti-icing / pneumatic de-icing. *AAS* — Anti-Icing Advisory System, which also reduces the stall-warning AOA threshold in icing. *Horns* — the balance horns of the ailerons, elevators and rudder, electrically heated at Level 2.

---

## Lesson 2.5 — Propeller and Airframe De-Ice (boots)

Level 3 removes ice that has already formed. **Rubber de-icing boots are bonded to the leading edges of the wings and horizontal stabilizers and to the engine air intakes and gas-path entries**. The boots are fed with **engine bleed air regulated to 20.3 psi** and work in **two alternating chambers, A and B**: one chamber inflates while the other rests, the inflation cracks the ice layer, and the airflow carries the broken ice away. When the system is off, suction holds the boots flat against the leading edge so they do not disturb the airflow. **Dual distributor valves** sequence the pressure to the boot chambers, and the **MultiFunction Computers (MFCs) control and monitor the cycling**.

The cycling adapts to temperature: with **SAT above −20 °C the fast cycle of 60 seconds** is used; **below −20 °C the slow cycle of 180 seconds** takes over, because very cold ice needs a different rhythm. A **standby controller** watches the normal system and can run a simple emergency cycle if the MFC control fails. The **propellers are protected electrically, not pneumatically**: a **resistor element embedded in each blade's leading-edge root area is fed with 115 V ACW** through a brush block between the fixed and rotating parts, and the MFC cycles the heating between blade pairs — anti-icing that prevents the build-up rather than shedding it.

**On the ramp:** boots are working rubber, not decoration. Cuts, patches lifting, erosion or a boot that stays inflated are all reportable on a transit — a boot that cannot inflate cleanly cannot crack ice cleanly. And never lean ladders or tools against a leading edge: boot damage is easy to cause and expensive to find late.

**Key terms:** *De-icing boot* — inflatable rubber chamber on a leading edge that cracks and sheds accreted ice. *Distributor valve* — dual valve that alternately pressurizes boot chambers A and B. *MFC* — MultiFunction Computer; controls and monitors de-icing cycles. *SAT* — Static Air Temperature, used to select the 60 s / 180 s boot cycle. *Brush block* — sliding electrical contact that carries propeller anti-ice power to the rotating hub.

---

## Lesson 2.6 — Rain Protection and Ice Operations on the Ramp

Rain protection is simple and mechanical: **two windshield wipers, one for the captain and one for the first officer**, each driven by its own **two-speed electric motor** and controlled by its **own selector on the overhead panel**. The front windshields themselves are **electrically heated** — for anti-icing, for demisting, and because a warm windshield is also a stronger windshield against impact at low temperature. The **side windows are heated electrically only for demisting**, when ice or fog forms on them.

On the ground, ice is a departure decision, not a systems detail. The rule written into the ATR flight manual after hard industry experience is that **the airframe de-icing boots must be activated at the first sign of ice formation, or on ice detector annunciation** — waiting for a thick layer before cycling the boots is exactly what the rule forbids. On the ramp itself, frost, snow or ice on the critical surfaces is removed with **ground de-icing/anti-icing fluid before departure**, and the protection that fluid buys is limited by its **holdover time** — if the holdover expires, the aircraft is de-iced again, not waved off. The transit habit that ties it together: after an icing flight, inspect the boots, the IEP, the probes and the intakes, and report any ice, damage or residual contamination before the next departure.

**On the ramp:** a "clean aircraft" is the standard — no take-off with frost, ice or snow adhering to the wings, tail, control surfaces, propellers or intakes. If you can see contamination on a critical surface during the walkaround, the aircraft is not ready, whatever the schedule says.

**Key terms:** *Wiper* — two-speed electric windshield wiper, one per front windshield, each with its own overhead selector. *Holdover time* — the limited time a de/anti-icing fluid application protects the aircraft before departure. *Clean aircraft* — no frost, ice or snow adhering to critical surfaces at take-off. *Ground de-icing* — removal of frozen contamination with heated fluid, followed by anti-icing protection when precipitation continues.

---

## Licence bridge — Module 2

Air conditioning, pressurization and ice protection are core M-licence airframe subjects (ATA 21 and ATA 30). The ATR 72-202's two-pack bleed system with outflow-valve pressurization, its 6.35 psi differential limit, and its three-level ice protection — electric heating, electric anti-icing and pneumatic boots — are worked examples of the pack, outflow valve, boot-cycle and anti-ice versus de-ice principles that licence questions test in general form (see FAA-H-8083-31B, Ice and Rain Protection / Air Conditioning chapters).

## Module 2 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AAS | Anti-Icing Advisory System; also lowers stall-warning AOA threshold in icing |
| ACM | Air Cycle Machine — compressor and turbine unit inside a pack |
| Bleed air | Hot compressed air tapped from the engine compressor ports |
| Boot | Inflatable rubber de-icing chamber bonded to a leading edge |
| Brush block | Sliding contact carrying power to the rotating propeller |
| Differential pressure | Cabin pressure minus outside pressure (max +6.35 psi on the 72-202) |
| Distributor valve | Dual valve sequencing pressure to boot chambers A and B |
| Ground cooling turbo-fan | Bleed-driven fan cooling the pack heat exchangers on the ground / at low speed |
| Holdover time | Protection time bought by a ground de/anti-icing fluid application |
| IEP | Ice Evidence Probe — visual ice indicator below the captain's window |
| MFC | MultiFunction Computer — controls/monitors de-icing and other systems |
| Mixing chamber | Underfloor chamber blending pack air with recirculated cabin air |
| Outflow valve | One of two aft-fuselage valves metering air overboard to control cabin pressure |
| Pack valve | Pneumatically operated, electrically controlled pack inlet regulating/shut-off valve |
| SAT | Static Air Temperature |
| Water extractor | Pack component removing moisture from conditioned air |
