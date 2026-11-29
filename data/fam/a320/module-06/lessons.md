# FAM One · A320 — Module 6: Pneumatics, Oxygen and APU

*Familiarization level — ramp & transit refreshment. This module is part of the A320 Familiarization course: orientation and refreshment only, NOT a type course and NOT certification training. Always work to the AMM, TSM and MEL.*

## Lesson 6.1 — Pneumatics From Zero: Four Sources of Bleed Air

The pneumatic system has four sources: three sources on the aircraft itself - the two engines and the APU - plus one external ground source connection. Engine bleed is taken between the HP4 and HP10 compressor stages on the engine described in the source (the CFM LEAP-1A of the neo section), at a pressure of roughly 45 psi. The hydraulic reservoir pressurisation point is at engine 1 - a detail that links the pneumatic and hydraulic servicing pictures. The Bleed Monitoring Computers (BMCs) monitor the system, but a BMC does not directly control the HP bleed valve.

**On the ramp:** Bleed problems are system problems: air conditioning, wing anti-ice, engine starting and reservoir pressurisation all drink from the same supply. One bleed snag can wear four disguises on a transit.

**Key terms:** BMC - Bleed Monitoring Computer. HP valve - high-pressure bleed valve. Bleed air - hot compressed air tapped from the engines or APU.

## Lesson 6.2 — Bleed Leak Detection and BMC Access

Leak detection is split by side: BMC 1 monitors the left side of the aircraft and the APU - the APU loop being a single loop - while BMC 2 monitors the right side. Maintenance access to bleed information and tests runs through the MCDU menu: CFDS, then System Report / Test. A leak indication therefore arrives with a side already attached to it, which tells the transit mechanic which wing and which duct run to inspect first.

**On the ramp:** Quote the BMC side in the write-up. 'Bleed leak' without a side doubles the inspection; 'BMC 1 leak' starts the job on the left and at the APU.

**Key terms:** Loop - a sensing element run along a duct; a leak is detected when hot air reaches it.

## Lesson 6.3 — Oxygen From Zero: Three Systems, One Job

The oxygen system protects crew and passengers physiologically in case of depressurisation or smoke. It has three parts: the flight crew oxygen system, the passenger oxygen system, and portable oxygen equipment. The crew system works on demand - oxygen flows when the user breathes in through the mask - and the flight deck system serves three people. The crew cylinder's nominal pressure is about 1,850 psi; if cylinder pressure falls below about 1,500 psi, an advisory appears on the lower ECAM. Flow pressure on demand is roughly 65 to 94 psi. A green blow-out disc indicates the system is intact; a yellow disc means a discharge has occurred.

**On the ramp:** The disc check is a walk-around item with a memory: green is normal, yellow means the cylinder discharged - and a discharged crew oxygen cylinder is a servicing and investigation item, not a shrug.

**Key terms:** Blow-out disc - the external indicator showing whether the oxygen cylinder has discharged. Demand system - oxygen delivered only when the mask user inhales.

## Lesson 6.4 — Passenger Oxygen and Portable Bottles

If cabin altitude rises above about 14,000 feet, the passenger masks drop automatically. The passenger system uses chemical generators, which produce oxygen for roughly 20 minutes - long enough for an emergency descent, which is the whole design idea. Portable equipment completes the picture: per the source, one portable oxygen cylinder is installed forward and two are installed aft, each at a nominal pressure of about 1,850 psi, and portable breathing equipment (PBE) protects crew members fighting smoke or fire.

**On the ramp:** Masks dropping is triggered by cabin altitude, not by someone pressing a button for the cabin. On the ground, an unexplained mask deployment is a system event to record precisely - time, phase, indications.

**Key terms:** Chemical generator - a unit that produces oxygen by chemical reaction for a fixed duration. PBE - protective breathing equipment.

## Lesson 6.5 — The APU: APS 3200, ECB and Its Own Systems

The operator's APU in the source is the APIC APS 3200: a single-shaft unit with two centrifugal compressors - one load compressor for the aircraft and one for the APU itself - and a two-stage turbine. The Electronic Control Box (ECB) commands and controls the whole APU and interfaces it with the BMCs for bleed. The Fuel Control Unit (FCU) meters APU fuel on demand; the fuel is also used for performance control and pneumatic system control functions. APU oil provides the heat exchange (cooling) medium, the APU is controlled by the ECB and actuated hydraulically through the FCU, and oil level can be checked via the MCDU or directly on the sight glass at the APU.

**On the ramp:** Two ways to check APU oil - MCDU indication or the sight glass - and they should agree. If they do not, believe the discrepancy, not your preference, and investigate.

**Key terms:** APU - Auxiliary Power Unit. ECB - Electronic Control Box (APU control). APS 3200 - the APIC APU model in the source operator's fleet.

## Licence bridge — Module 6

Pneumatics, oxygen and APU are M-licence systems subjects and E-licence monitoring subjects (BMC/ECB). The 'one supply, many users' idea in this module is the key to half of all transit fault trees.

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| APU | Auxiliary Power Unit |
| BMC | Bleed Monitoring Computer (2: left/APU, right) |
| ECB | Electronic Control Box (APU) |
| FCU (APU) | Fuel Control Unit of the APU - not the flight deck FCU |
| PBE | Protective breathing equipment |
