# FAM One · B737 — Module 6: Fuel

*Familiarization level. This module is a training aid for orientation on the Boeing 737NG — it is not a type course and does not qualify you to certify work on the aircraft. Always work from the current Aircraft Maintenance Manual. The anchor variant for this course is the 737NG (-600/-700/-800/-900/-900ER). The fuel system is the classic three-tank Boeing arrangement — two wing mains and a center tank — worked by electric boost pumps, with single-point pressure refuelling in the right wing and a capacitance quantity system. Depths are line and ramp depth: architecture, normal use, and the warnings a transit check has to recognise.*

*Start-from-zero brief: an aircraft fuel system has four jobs — store the fuel safely, feed it to the engines (and the APU) at a pressure they can use, measure how much is on board, and let the ground crew put fuel in and take it out again without spilling or igniting it. On the 737NG, electric pumps do the feeding, a processor does the measuring, and one panel in the right wing does the loading.*

---

## Lesson 6.1 — Tanks and Capacity (NG)

The 737NG stores its fuel in **three tanks: main tank No. 1 in the left wing, main tank No. 2 in the right wing, and a center tank in the wing center section** between them. There is no auxiliary or aft tank on the NG. The center tank is the big one of the three — a fact that drives the feed logic of Lesson 6.2, because fuel loaded for a long sector sits mostly in the middle of the aircraft.

Capacity is a per-variant figure on the type certificate. The most common NG, the **737-800, has a total fuel capacity in the 26,020 litre class — that is the total for all three tanks together**, not a per-tank number. Per-tank capacities differ between sub-variants and are maintenance-manual figures; this course teaches the total and the arrangement, and parks the per-tank split in its VALIDAR log rather than serve numbers it cannot anchor publicly.

Every tank must breathe. The **vent system connects each tank to the outside air**, so tank pressure stays close to ambient while fuel is burned, loaded, or carried through climbs and descents — an unvented tank would be crushed or burst by the pressure difference. **Surge tanks, outboard in each wing**, catch fuel that finds its way into the vent lines in manoeuvres or thermal expansion and return it to the main tanks.

**On the ramp:** three tanks, one total. When someone quotes 26,020 litres they are talking about a full -800, all tanks together — a figure worth having when a load sheet and a refuel panel disagree.

**Key terms:** *Main tanks No. 1 / No. 2* — the wing tanks, left and right. *Center tank* — the tank in the wing center section. *Vent system* — the air path keeping tank pressure near ambient. *Surge tank* — outboard wing space collecting vent-system fuel.

---

## Lesson 6.2 — Feed, Pumps and Crossfeed

In normal operation, feed on the NG is pumped, never gravity. If the boost pumps fail, the engine-driven pump can suction-feed from a main tank — a back-up mode, not the normal arrangement. **Each main tank has two electric boost pumps — a forward and an aft pump — and the center tank has two electric boost pumps of its own.** Tank boost pumps deliver fuel into a common feed manifold from which each engine draws through its own feed line.

The center pumps are the strong ones: **the center tank pumps deliver a higher output pressure than the main tank pumps**. So **with all pumps switched on, center tank fuel reaches the engines first** — its pressure holds the main tank pumps' check valves shut — and the mains stay full until the center tank is empty. That is deliberate: the big central load is burned first and the wing tanks, which also feed the APU, keep their reserve.

Two valves complete the feed picture. The **crossfeed valve** joins the left and right sides of the feed manifold: opened by the crew, it lets **any tank feed either engine**, which is how a fuel imbalance between the mains is corrected and how one side's fuel can feed both engines. Each engine feed line also has a **spar shutoff valve where the line leaves the tank at the front spar** — the **engine fuel spar valve, closed by moving the engine start lever to CUTOFF or by pulling the engine fire handle**, stopping fuel at the tank boundary in an emergency.

Inside the main tanks, small **water scavenge ejector pumps** work quietly: they are **jet pumps with no moving parts, driven by a jet of fuel from a working boost pump**, and they draw water and fuel from the tank low points and deliver it toward the boost pump inlets, so water cannot pool and freeze in a tank corner. Finally, the **APU is fed from the No. 1 (left) main tank** through its own feed line and shutoff valve; **a DC powered APU fuel pump in that line supplies the APU when the AC boost pumps are not delivering pressure** — the battery-only APU start case.

**On the ramp:** listen for the logic, not just the pumps. Center pumps on and running with fuel in the center tank is normal cruise configuration; a main tank pump low-pressure light with the center tank feeding is a different story from the same light with the center tank empty.

**Key terms:** *Boost pump* — electric in-tank pump feeding the manifold. *Crossfeed valve* — valve joining the left and right feed manifolds. *Spar valve* — engine feed shutoff valve at the front spar, worked by start lever and fire handle. *Scavenge ejector* — jet pump clearing tank low points. *APU fuel pump* — DC pump feeding the APU from the No. 1 tank.

---

## Lesson 6.3 — Refuel/Defuel Panel and Procedures

Pressure refuelling on the NG is a one-person, one-coupling job. The **refuelling station is in the leading edge of the right wing**: behind its access door sit the refuel coupling, a gauge for each tank, and the **refuel panel, which controls a separate refuel valve for each of the three tanks**. The refueller selects the tanks to fill, **presets the quantity wanted in each, and each refuel valve closes automatically when its tank reaches the preset quantity** — the protection against both under-fuelling and over-fuelling is built into the panel logic.

The panel does not need the aircraft powered up: **the refuelling panel can be powered from the aircraft battery, selected at the panel itself**, so a pressure refuel can be carried out with no APU running and no external power connected. The gauges then work and the electrically operated refuel valves open and shut normally.

Fuel comes off the same way it went on. A **defuel valve connects the engine feed manifold to the refuelling station**, so a bowser can draw fuel out of the tanks through the refuel coupling in bulk. Working the boost pumps, the crossfeed and the defuel valve **as the manual directs, fuel can also be transferred between tanks on the ground** — for load correction or maintenance — without any of it leaving the aircraft.

**On the ramp:** the panel is in the right wing leading edge — walk to the correct side. Preset quantities are set per tank, and an auto-shutoff that closes early or late is a defect to report, not a quirk to work around by topping up 'by eye'.

**Key terms:** *Refuelling station* — right wing leading edge panel and coupling. *Refuel valve* — one per tank, panel-controlled, automatic shutoff at preset quantity. *Defuel valve* — valve connecting the feed manifold to the refuel station for offloading and transfer.

---

## Lesson 6.4 — Quantity Indication and Warnings

Quantity on the NG is computed, not floated. The **fuel quantity indicating system (FQIS)** works with **capacitance probes — tank units — distributed in each tank**: the capacitance of each unit changes with the height of fuel around it and with the fuel's electrical properties. A **compensator unit** in the tank measures those fuel properties directly, and the **fuel quantity processor** combines all the signals — allowing for density and aircraft attitude — and **displays the quantity of each tank on the flight deck fuel display and on the refuelling panel gauges**. Stick (dripstick) readings under the wings remain the physical cross-check when the system is in doubt.

Three messages turn quantities into warnings. **IMBAL appears when the quantities in the two main tanks differ by more than the system's set imbalance limit** — a prompt to rebalance with crossfeed and pump selection; the threshold itself is a manual value. **LOW appears against a main tank whose quantity has fallen to the system's low threshold.** And **CONFIG warns that the center tank still holds a significant quantity of fuel while its pumps are not switched on and an engine is running** — usable fuel that the feed logic of Lesson 6.2 should be burning first is being left behind. Separately, the fuel panel carries a **low pressure light for each boost pump**, which is a pump output warning, not a quantity message — confusing the two families of indication is the classic misreport on this system.

**On the ramp:** read the fuel indications as two families — quantities and their messages (IMBAL, LOW, CONFIG) from the FQIS, and pump low-pressure lights from the feed system. Report which family, which tank, and what the pump selection was.

**Key terms:** *FQIS* — fuel quantity indicating system. *Tank unit* — capacitance probe in a tank. *Compensator* — unit sensing fuel electrical properties for the processor. *IMBAL / LOW / CONFIG* — main-tank imbalance / main-tank low quantity / center fuel not being used.

---

## Lesson 6.5 — Fuel Safety on the Ramp

Fuel work is where ramp discipline pays for itself. The first act of any refuelling is electrical: **the aircraft is bonded to the refuelling vehicle with the bonding cable before any cap is opened or hose connected, so both sit at the same electrical potential and no static spark can jump where fuel vapour is present**. Fuel flowing through hoses and filters generates static; bonding removes the spark, and the cable stays on until the coupling is disconnected and caps are closed.

Contamination is checked, not assumed. **Each tank has a sump drain valve at its low point; the transit check drains a sample from each tank into a clean, clear container and checks that the fuel is clear and bright, with no free water** — water is heavier than fuel, sinks to the sumps, and shows in the sample as droplets or a separate layer. A contaminated sample is reported and dealt with before flight, never 'kept an eye on'.

Around those two habits sits the general fuel discipline the FAA handbook teaches for every type: correct fuel grade only (the NG burns turbine fuel of the Jet A family), no refuelling with passengers embarking contrary to the operator's procedure, fire extinguishing equipment at hand during fuelling, no unauthorised electrical switching or radar operation during fuelling, and any fuel leak or spill — however small it looks — reported and contained, because a leak found on the ramp is a defect, not a nuisance.

**On the ramp:** bond first, sample every tank, report every leak. Those three sentences are most of fuel safety; everything else is detail that supports them.

**Key terms:** *Bonding* — equalising aircraft and vehicle electrical potential before fuelling. *Sump drain* — low-point valve for fuel samples. *Clear and bright* — the visual standard for an uncontaminated fuel sample.

---

## Licence bridge — Module 6

Fuel systems are a core licence airframe subject (ATA 28). The 737NG's three-tank layout, electric boost pump feed with center-tank priority, crossfeed balancing, spar shutoff valves, capacitance quantity computation and pressure refuelling with automatic shutoff are worked examples of the storage, feed, indication and servicing principles that licence questions test in general form — and the bonding and sampling discipline of Lesson 6.5 is universal ramp practice on any type.

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| APU fuel pump | DC pump feeding the APU from the No. 1 main tank when boost pressure is unavailable |
| Bonding | Cable connection equalising aircraft/vehicle potential before fuelling |
| Boost pump | Electric in-tank pump (two per tank) feeding the engine manifold |
| Center tank | Tank in the wing center section; its pumps out-pressure the mains, so its fuel is used first |
| Compensator | FQIS unit sensing the fuel's electrical properties |
| CONFIG | Indication: center tank holds significant fuel, its pumps are off, an engine is running |
| Crossfeed valve | Valve joining left and right feed manifolds for balancing and single-source feed |
| Defuel valve | Valve connecting the feed manifold to the refuel station for offloading/transfer |
| FQIS | Fuel quantity indicating system: tank units, compensator and processor |
| IMBAL | Indication: main tank quantities differ beyond the set imbalance limit |
| LOW | Indication: a main tank quantity has reached the low threshold |
| Refuelling station | Right wing leading edge panel controlling one refuel valve per tank, with battery power option |
| Scavenge ejector | Jet pump, driven by boost pump flow, clearing water/fuel from tank low points |
| Spar valve | Engine feed shutoff valve at the front spar; closed by start lever CUTOFF or fire handle |
| Sump drain | Low-point tank valve used to draw contamination-check samples |
| Surge tank | Outboard wing space collecting fuel from the vent system |
| Tank unit | Capacitance probe sensing fuel level in a tank |
| Vent system | Air path keeping tank pressure near ambient in all phases |
