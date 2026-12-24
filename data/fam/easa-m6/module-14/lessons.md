# EASA One · Module 6 — Module 14: 6.9 Transmissions

*Sub-module 6.9 closes Module 6 with the transmission of power: gears, belts and pulleys, chains and sprockets — the hardware that takes rotation from where it is made to where it is needed, changing its speed, its torque and sometimes its direction on the way. The AMC1 topics are gear types and their application; gear ratios, reduction and multiplication systems, driven and driving gears, idler gears and mesh patterns; and belts, pulleys, chains and sprockets. Every accessory on an engine, every rotor on a helicopter and every jack in a flap system is driven through a transmission of one of these kinds, and the technician who understands what a ratio does to torque — and what a mesh pattern says about alignment — can reason about all of them.*

---

## Lesson 14.1 — Gear Types and Their Application

A gear is a toothed wheel that transmits rotation by positive meshing: tooth drives tooth, with no slip, so the speed relationship between two meshed gears is exact and stays exact under load. That single property — positive drive — is why gears carry the aircraft's most critical transmissions. The types differ in the shape of the teeth and the arrangement of the shafts, and each shape is an answer to a particular problem.

The **spur gear** is the foundation: straight teeth cut parallel to the shaft axis, meshing between parallel shafts. It is simple to make, efficient, and imposes no axial load on its bearings. Its weakness is manners — each tooth pair takes up the load abruptly, so spur gears are noisier and less smooth than their helical cousins, especially at speed. Spur gears fill gearboxes, accessory drives, starter drives and reduction gears wherever parallel shafts and honest, efficient transmission are what the duty asks.

<img src="/figures/originals/spur-gears-fig5-13-easa-m6-14-1.jpg" alt="Spur gears" width="720" loading="lazy" decoding="async">

*Figure — Spur gears — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-13 (U.S. Government work, public domain).*


The **helical gear** cuts its teeth at an angle to the axis, so engagement is progressive: tooth contact begins at one end of the tooth and sweeps across, with more than one pair sharing the load. The result is smoother, quieter running and higher load capacity at speed — the choice for main gearboxes and high-speed drives. The price is **axial thrust**: the angled teeth push the gear along its shaft, and the bearings and housing must be built to take that thrust. Herringbone gears, with opposed helices on one blank, cancel the thrust within the gear itself where the design justifies their cost.

Where shafts meet at an angle — most often at right angles — the **bevel gear** answers: teeth cut on a cone, transmitting between intersecting shafts. Bevel pairs turn the drive around corners in accessory gearboxes, in tail-rotor drives and in countless right-angle drives; their spiral-toothed form runs smoother than the straight form, on the same principle as the helical gear.

<img src="/figures/originals/bevel-gears-fig5-14-easa-m6-14-1.jpg" alt="Bevel gears" width="720" loading="lazy" decoding="async">

*Figure — Bevel gears — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-14 (U.S. Government work, public domain).*


The **worm gear** pairs a screw-like worm with a toothed wheel. One turn of the worm advances the wheel by one tooth, so a single stage gives a very large reduction in a compact space — and the sliding contact that produces it usually means the drive **cannot be back-driven**: the wheel cannot drive the worm. That irreversibility is a defect in a gearbox and a virtue in a jack or a hoist, where the load must not run back when the drive stops. Worm drives serve actuators, jacks and winches on exactly that basis, accepting lower efficiency as the price.

<img src="/figures/originals/worm-gear-fig5-15-easa-m6-14-1.jpg" alt="Worm gear" width="720" loading="lazy" decoding="async">

*Figure — Worm gear — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-15 (U.S. Government work, public domain).*


Finally, the **rack and pinion** converts between rotation and straight-line motion: a pinion gear meshing with a straight toothed bar, the rack. Turn the pinion and the rack travels; push the rack and the pinion turns. Steering systems, control runs and actuator outputs use it wherever rotary drive must end as a push or a pull.

**On the ramp:** name a gear by its teeth and its shafts — straight or angled teeth, parallel or intersecting shafts — and you have named both its type and the duty it was chosen for.

**Key terms:** *Spur gear* — a gear with straight teeth parallel to its axis, meshing between parallel shafts with no axial thrust. *Helical gear* — a gear with teeth cut at an angle to its axis, running smoother and quieter than a spur gear but producing axial thrust. *Bevel gear* — a gear with teeth cut on a cone, transmitting between shafts that meet at an angle. *Worm gear* — a screw-like gear meshing with a toothed wheel, giving a large single-stage reduction and usually resisting back-driving. *Rack and pinion* — a gear meshing with a straight toothed bar, converting between rotation and linear motion.


---

## Lesson 14.2 — Gear Ratios: Reduction and Multiplication

Two meshed gears trade speed for torque, and the exchange rate is fixed by one thing only: the number of teeth. The gear that brings power in is the **driving gear**; the gear that takes power out is the **driven gear**. Because the teeth must pass the mesh point one for one, the driven gear's speed is set by the tooth counts: **gear ratio = teeth on the driven gear ÷ teeth on the driving gear**, and the output speed is the input speed divided by that ratio.

Work it once with real numbers and the idea is yours for life. A driving pinion of **20 teeth** drives a gear of **60 teeth**. The ratio is 60 ÷ 20 = **3:1** — a **reduction gearing**, because the output turns slower than the input. If the pinion turns at 3,000 rpm, the driven gear turns at 3,000 ÷ 3 = **1,000 rpm**. What the transmission loses in speed it gains in **torque**: neglecting friction losses, power in equals power out, so one third of the speed means **three times the torque** at the output shaft. That trade is the whole reason reduction gears exist. A turbine or a piston engine makes its power at speeds far too high for a propeller, so a reduction gearbox trades the surplus speed for the torque that turns a large propeller efficiently. Helicopter rotors, winches and flap jacks all live on the same exchange: the load needs force, not speed, and the gearbox is where force is bought with speed.

See it in the manual's own figure: reduction gears.

<img src="/figures/originals/reduction-gears-fig1-34-easa-m6-14-2.jpg" alt="Reduction gears" width="720" loading="lazy" decoding="async">

*Figure — Reduction gears — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-34 (U.S. Government work, public domain).*


Reverse the tooth counts and the trade reverses. A driving gear of 60 teeth driving a pinion of 20 gives a ratio of 20 ÷ 60 = **1:3** — a **multiplication gearing**, or step-up drive. The output turns at three times the input speed and delivers one third of the torque. Multiplication serves the accessories that must spin faster than the shaft that drives them: certain generators, pumps, governors and supercharger drives are stepped up in exactly this way, accepting less torque because their loads are light and their need is speed.

Two cautions complete the principle. First, meshed external gears **reverse the direction of rotation**: input clockwise, output anticlockwise — a fact that matters whenever a drive's rotation is specified, and the reason for the idler gear of the next lesson. Second, real transmissions are built in stages: ratios multiply stage by stage, so a 3:1 stage followed by a 4:1 stage gives 12:1 overall. When the approved data states a ratio, it states the whole train's ratio, and checking an output speed against an input speed is a legitimate first test of a drive's health: a ratio that does not match the tooth counts means something in the train is slipping, broken or wrongly assembled — gears, unlike belts, do not slip politely.

**On the ramp:** count teeth, divide, and you know the output speed before you ever turn the shaft. If the measured speed disagrees with the tooth counts, the transmission is telling you it has a defect — believe it.

**Key terms:** *Gear ratio* — the ratio of teeth on the driven gear to teeth on the driving gear, fixing the speed relationship between them. *Driving gear* — the gear that brings power into a mesh or gear train. *Driven gear* — the gear that takes power out of a mesh or gear train. *Reduction gearing* — a gear arrangement whose output turns slower than its input, with correspondingly increased torque. *Torque multiplication* — the increase in output torque produced by a reduction gearing, in inverse proportion to the speed reduction, less friction losses.

---

## Lesson 14.3 — Idler Gears and Mesh Patterns

Between a driving gear and a driven gear there is sometimes a third wheel that seems to do nothing: it takes no power off, delivers none to a shaft of its own, and changes nothing about the speed ratio. That wheel is the **idler gear**, and it earns its place twice over.

Its first service is **direction**. Two external gears in mesh rotate in opposite directions. Insert an idler between them and the driven gear turns the same way as the driver — the idler reverses the reversal. Wherever a driven accessory must turn in a particular sense and the direct mesh would turn it backwards, an idler is the simplest answer. Its second service is **distance**: an idler bridges a gap too wide for the driver and driven gears to mesh directly, carrying the drive across the inside of a gearbox to a shaft placed where the design needs it, not where the mesh allows. Accessory gearboxes are full of idlers doing both jobs at once.

The point the examination loves, and the point worth fixing firmly, is what the idler does **not** do: it does not change the overall ratio. The ratio of a train is set by the first driving gear and the last driven gear alone; the idler's tooth count cancels out of the calculation, because it is driven by one and drives the other at the same tooth-for-tooth rate. Fit an idler of 15 teeth or of 50 between the same pair and the output speed is identical — only the direction and the geometry change. An idler does, however, carry full transmitted load on its own bearing, and its teeth work on both flanks in turn; a worn idler bearing or damaged idler teeth are real defects, not cosmetic ones, however "idle" the name sounds.

The second half of this lesson reads the evidence gears leave on themselves. When two gears mesh, their teeth meet in a **mesh pattern** — the contact area across each tooth face, visible when a marking compound is applied and the gears are turned under light load, as the approved data directs for setting up a gear pair. The pattern is a report on alignment. **A correct pattern sits centred on the tooth**, spread over the working face as the data specifies. A pattern crowded to one end of the tooth tells of shafts not parallel or a gear not square on its shaft; a pattern riding high or low on the tooth profile tells of centre distance wrong — gears too far apart or jammed too close. Too close also shows in the **backlash**: the small clearance that must exist between meshing teeth, without which the teeth bind, overheat and cannot hold a lubricant film; too much backlash, from wear or wrong set-up, gives lost motion, noise and hammering tooth contacts.

The technician does not redesign gear set-ups on the ramp — adjustments follow the approved data exactly — but he must be able to **read** a pattern and a backlash figure and recognise what they are saying, because a drive that was set up wrong wears its teeth into the evidence of it.

**On the ramp:** an idler changes direction and distance, never ratio — and a mesh pattern is the gear's own testimony about its alignment. Read it before you condemn the gear.

**Key terms:** *Idler gear* — an intermediate gear that changes the direction of rotation and bridges distance without changing the overall gear ratio. *Mesh pattern* — the contact area shown on gear teeth, usually with marking compound, revealing the alignment of the meshing pair. *Backlash* — the small clearance between meshing gear teeth, necessary for lubrication and free running. *Tooth contact pattern* — the position and spread of contact on a tooth face, centred when the gears are correctly aligned and set. *Gear mesh* — the engagement of the teeth of two gears, through which power is transmitted tooth to tooth.

---

## Lesson 14.4 — Belts and Pulleys, Chains and Sprockets

Not every transmission can be a gear pair. Where shafts are far apart, where a little give in the drive is acceptable — or even desirable — and where cost and simplicity matter, the drive is a belt or a chain. Both work on the same layout: two wheels and a flexible loop. They differ in how the loop drives the wheel, and that difference decides their service.

A **belt** drives by friction against its **pulleys**. The flat belt, the oldest form, runs on flat or slightly crowned pulleys and survives in light workshop and older machinery drives. The **V-belt** wedges into a grooved pulley, its flanks gripping the groove sides, so it transmits far more power for its size and tension; V-belts drive generators, pumps, fans and compressors across general aviation and ground equipment alike. The **toothed belt** — the timing belt — replaces friction with teeth moulded into the belt that engage matching grooves in its pulleys: a positive drive like a gear's, with no slip, light and quiet, used where the driven shaft must stay in exact step with the driver. Every belt drive shares two maintenance truths. **Tension** is a specification, not a feel: too slack and the belt slips, glazes, squeals and fails to drive; too tight and it overloads the bearings of both shafts — measured and set as the approved data directs. And a belt's condition is read on its surface: cracks, fraying, glazing and contamination by oil each condemn it on their own terms, and a belt is replaced, never dressed back to health.

A **chain** drives by positive engagement: the links of a **roller chain** — built from pins, bushes and rollers between side plates — engage the teeth of **sprockets**, giving an exact ratio like a gear train's, over distances gears cannot span, with no slip and no great tension needed to make it grip. Chains drive where belts would slip and gears cannot reach: in some engine accessory and timing drives, in control runs on older and simpler types, and throughout ground equipment. A chain's wear shows as **elongation**: the pins and bushes wear, each pitch grows slightly, and the chain measures long over a span of links — checked as the approved data specifies, because an elongated chain rides up its sprocket teeth, jumps and destroys both itself and the sprockets. Sprocket teeth wear hooked and sharp in sympathy. Lubrication, alignment of the sprockets in one plane, and correct slack — a chain needs a little, neither drum-tight nor flapping — complete the care picture.

Set the three transmissions side by side and the module's logic is complete: **gears for exact, heavy, close-coupled drive; belts for distance, quietness and cheap compliance; chains for distance with exactness**. Each is chosen by the duty, specified in the approved data, and maintained by the principles of its own kind.


**On the ramp:** belt or chain, the checks are the same family — tension or slack to the book, surfaces read honestly, alignment true, and replacement rather than rescue when wear has spoken.

**Key terms:** *V-belt* — a belt of trapezoidal section that drives by wedging into a grooved pulley, transmitting high power for its size. *Timing belt* — a toothed belt engaging grooved pulleys, giving a positive, slip-free drive that keeps shafts in exact step. *Pulley* — a wheel, flat, grooved or toothed, around which a belt runs to transmit drive. *Roller chain* — a chain of pins, bushes and rollers between side plates, engaging sprocket teeth for a positive drive. *Sprocket* — a toothed wheel whose teeth engage a chain to transmit drive.

**Licence bridge:** sub-module 6.9 is examined at **Level 1 for Category A, Level 2 for Categories B1 and B3, and Level 2 for Categories B2 and B2L** in this syllabus's assignment for this course (tags A:1, B1:2, B2:2, B3:2). The Module 6 examination, under Appendix II to Part-66, is: **Category A — 52 multiple-choice questions in 65 minutes; Category B1 — 80 in 100 minutes; Category B2 — 60 in 75 minutes; Category B3 — 80 in 100 minutes**, at a pass mark of **75 percent**, with **no essays in Module 6**. The Module 6 bank on this site is preparation, not the official examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 14 Glossary

| Term | Meaning |
|---|---|
| Spur gear | A gear with straight teeth parallel to its axis, meshing between parallel shafts with no axial thrust |
| Helical gear | A gear with teeth cut at an angle to its axis, running smoother than a spur gear but producing axial thrust |
| Bevel gear | A gear with teeth cut on a cone, transmitting between shafts that meet at an angle |
| Worm gear | A screw-like gear meshing with a toothed wheel, giving a large single-stage reduction and usually resisting back-driving |
| Rack and pinion | A gear meshing with a straight toothed bar, converting between rotation and linear motion |
| Gear ratio | The ratio of teeth on the driven gear to teeth on the driving gear, fixing the speed relationship |
| Driving gear | The gear that brings power into a mesh or gear train |
| Driven gear | The gear that takes power out of a mesh or gear train |
| Reduction gearing | A gear arrangement whose output turns slower than its input, with increased torque |
| Torque multiplication | The increase in output torque from a reduction gearing, in inverse proportion to the speed reduction |
| Idler gear | An intermediate gear that changes direction and bridges distance without changing the overall ratio |
| Mesh pattern | The contact area shown on gear teeth, revealing the alignment of the meshing pair |
| Backlash | The small clearance between meshing gear teeth, necessary for lubrication and free running |
| V-belt | A belt of trapezoidal section driving by wedging into a grooved pulley |
| Roller chain | A chain of pins, bushes and rollers between side plates, engaging sprocket teeth for a positive drive |
| Sprocket | A toothed wheel whose teeth engage a chain to transmit drive |
