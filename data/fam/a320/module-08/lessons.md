# FAM One · A320 — Module 8: Fire Protection, Doors, Equipment and the Neo Powerplant

*Familiarization level — ramp & transit refreshment. This module is part of the A320 Familiarization course: orientation and refreshment only, NOT a type course and NOT certification training. Always work to the AMM, TSM and MEL.*

## Lesson 8.1 — Fire Protection From Zero: Detection Zones and Automatic Shots

Fire protection covers the APU, both engines, the lavatories, the avionics bays and the cargo compartments. Some shots are automatic: on the ground, an APU fire triggers automatic extinguishing, and lavatory extinguishing is also automatic. Detection is organised through Fire Detection Units (FDUs): each FDU is a control module with two channels, and two FDUs are installed. Cargo smoke detection uses two sensors in the forward cargo compartment, two in the aft cargo compartment and two in the bulk cargo compartment.

**On the ramp:** Automatic on the ground for the APU is the fact that changes ramp behaviour: an APU fire on stand does not wait for a human to decide. Know where the external indications are and keep the area clear.

**Key terms:** FDU - Fire Detection Unit (2 channels each, 2 installed). Shot - one discharge of extinguishing agent.

## Lesson 8.2 — Engine and APU Fire Detection: Loops That Must Agree

On the A320neo described in the source, each engine has four pairs of fire detection loops, with detection elements installed at the fan case and forward section - one in the nacelle area and three on each engine in the source's layout - and each engine has two extinguisher bottles. The APU has one pair of detection loops and its own separate FDU, with automatic discharge on the ground; its loop is an NTC thermistor type (negative temperature coefficient). The fire indication logic normally requires both loops (A and B) to sense the temperature change - but if one loop is broken and the other senses fire, the indication is still given as fire. One operational trap: if you run the APU automatic extinguishing test with the APU running, the APU will shut down.

**On the ramp:** Never run the APU auto-extinguishing test as a casual check with the APU turning - the test does what it is designed to do and shuts it down. Brief it as a shutdown, or do not run it.

**Key terms:** NTC thermistor - a temperature sensor whose resistance falls as temperature rises. Loop A / Loop B - the two independent detection circuits per zone.

## Lesson 8.3 — Avionics Ventilation: The Skin Temperature Logic

The avionics ventilation system cools the electrical and electronic bays, and its inlet and outlet valves behave according to the aircraft skin temperature measured at the airframe. Below about 9 degrees C the valves stay closed; between 9 and 12 degrees they cycle between closed and open; between 12 and 31 degrees they are fully open; above 31 degrees they cycle again; and above about 35 degrees they close completely. On the ground the normal configuration is inlet open, outlet open, isolation valve closed, blower fan ON and extract fan ON. In normal flight the inlet and outlet are closed, the isolation valve is open, and both fans remain ON. With smoke in flight, the BLOWER and EXTRACT pushbuttons show FAULT, both fans go OFF when the crew selects OVERRIDE on both, the isolation valve stays open, and the inlet and outlet go partially open.

**On the ramp:** Ventilation valve behaviour that looks random is usually the skin-temperature schedule doing its job. Check the temperature band before you write up a cycling valve.

**Key terms:** Isolation valve - the valve that separates the ventilation circuit in its flight configuration. OVERRIDE - the manual smoke configuration selection for the fans.

## Lesson 8.4 — Doors and Equipment at Refreshment Level - and an Honest Thin Spot

The backbone document's ATA 52 and ATA 25 pages are mostly diagrams: they establish that Type 3 doors are considered emergency exits, they cover cargo doors and the electronics (avionics) compartment doors, and they note the REPCU fitted on newer A320s to remove residual pressure from the aircraft. The ATA 25 material shows the escape slides for the A319/A320 and the different A321 arrangement, and cockpit equipment. That is all the source supports at text level - so this lesson teaches only those points and deliberately does NOT invent door operating procedures, slide pressures or cargo door sequences. For door operation on the day, the AMM and the operator's training are the source, not this course.

**On the ramp:** Knowing the boundary of your source is a maintenance skill. 'The refreshment notes are diagram-only here' is a complete and honest answer - guessing a door sequence is not.

**Key terms:** REPCU - unit fitted on newer A320s to eliminate residual pressure in the aircraft. Type 3 exit - an emergency exit classification (overwing type on this family).

## Lesson 8.5 — The Neo Powerplant: CFM LEAP-1A and the Fan Cowl Trap

The neo section of the source describes the CFM LEAP-1A. Most of its thrust comes from the secondary (bypass) airflow - a bypass ratio of about 11:1 - which is why it is described as a clean-thrust engine. The fan has 18 blades made of carbon-fibre composite with a titanium-alloy leading edge for impact resistance. There are four EEC channels in total - channels A and B for each engine. The N1 shaft carries the 18-blade fan, 3 booster (low-pressure compressor) stages and 7 low-pressure turbine stages; the N2 shaft carries 10 high-pressure compressor stages and 2 high-pressure turbine stages. The engine has 19 fuel nozzles, 5 bearings grouped into 3 sumps (bearings 1-2-3 in sump A, bearing 4 in sump B, bearing 5 in sump C), and the first five HPC stages are blisks - single machined pieces. The fan cowl is the air intake cowl, and on the LEAP the thrust reverser doors are blow-out doors. The cowl latch sequence in the source is L1 to L3, with L2 left loose during the sequence - and the separate Airbus safety material is blunt about why latch discipline matters: a fan cowl weighs about 40 kg, most cowl losses happen at take-off after maintenance opened the cowls, and an unlatched cowl can perforate structure and stabilizers and ground the aircraft for weeks. Latches on open cowl doors must be left in the not-engaged position so they hang visibly when the door is closed unlatched, and if you are called away before latching, you do not leave the job after just closing the cowls.

**On the ramp:** The fan cowl rule that saves aircraft: close it, latch it, check it - in one visit, or leave it obviously open. An 'engaged-looking' unlatched cowl is the exact failure the safety magazine describes.

**Key terms:** EEC - Electronic Engine Control (2 channels per engine). Blisk - a blade/disk machined as one piece. Blow-out door - the LEAP thrust reverser door type in the source. PDA - parts departing aircraft.

## Licence bridge — Module 8

Fire detection logic, ventilation scheduling and engine architecture are classic M-licence powerplant/systems material. The fan-cowl case study is also a human-factors lesson every licence holder is examined on in principle: unfinished tasks must stay visible.

## Module 8 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Blisk | Blade + disk in one machined piece |
| EEC | Electronic Engine Control |
| FDU | Fire Detection Unit |
| LEAP-1A | CFM engine of the A320neo in the source |
| NTC | Negative temperature coefficient (sensor type) |
| REPCU | Residual pressure control unit (newer A320s) |
