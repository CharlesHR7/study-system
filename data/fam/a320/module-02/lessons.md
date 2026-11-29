# FAM One · A320 — Module 2: Electrical Power

*Familiarization level — ramp & transit refreshment. This module is part of the A320 Familiarization course: orientation and refreshment only, NOT a type course and NOT certification training. Always work to the AMM, TSM and MEL.*

## Lesson 2.1 — Electrical Power From Zero: Seven Sources, One Priority Logic

The A320 has seven electrical power sources. The main sources in normal operation are the two engine-driven Integrated Drive Generators (IDGs), each rated 115/200 V, 400 Hz, 90 kVA. On the ground the priority changes with the situation: with engines running, IDG 1 and IDG 2 supply the aircraft; with engines shut down, the ground power unit (GPU) is the priority source, and then the APU generator. The main buses are AC BUS 1, AC BUS 2 and the AC ESS BUS. In the normal flight configuration, generator 1 feeds AC BUS 1, the AC ESS bus and AC ESS SHED, and through TR1 the DC BUS 1 and HOT BUS 1; generator 2 feeds AC BUS 2 and, through TR2, DC BUS 2. A ground service arrangement can feed the AC ground service bus and, through TR2, the DC ground flight bus.

**On the ramp:** Before you connect or disconnect ground power, know which source the aircraft expects next - the priority logic, not habit, decides a smooth transfer.

**Key terms:** IDG - Integrated Drive Generator. GPU - ground power unit. TR - transformer rectifier. ESS - essential.

## Lesson 2.2 — The RAT and the Batteries: The Last Layers

If both generators are lost, the batteries carry the essential network until the emergency generator takes over. Batteries 1 and 2 feed the DC ESS bus, the DC ESS SHED bus and the static inverter. The emergency generator is driven by the Ram Air Turbine (RAT) and supplies 115/200 V, 400 Hz at 5 kVA, feeding the AC ESS SHED, AC ESS and the ESS TR. It works above about 100 knots, and its priority job includes keeping the pilots' primary flight displays powered. The batteries themselves are each 23 ampere-hour units, kept charged from the DC BAT bus by their Battery Charge Limiters, BCL 1 and BCL 2.

**On the ramp:** A RAT deployment on the ramp is never a curiosity - it means the aircraft went through a serious electrical event. Check the tech log and the CFDS before you treat the transit as routine.

**Key terms:** RAT - Ram Air Turbine, the wind-driven emergency generator source. BCL - Battery Charge Limiter. Static inverter - converts battery DC to AC for essential loads.

## Lesson 2.3 — Inside the IDG: Speed, Oil and Protection

An IDG combines a constant-speed drive and a generator in one unit. Its operating speed range is about 4,500 to 9,200 rpm. The drive oil is cooled by fuel passing through the IDG oil cooler. If the oil filter clogs, a differential pressure indicator (the pop-out DPI) is triggered and the oil bypasses the filter so the generator keeps running while it tells you it needs attention. The IDG protects itself by shutting down on overheat - oil temperature above about 185 degrees C - or on low oil pressure, below about 140 psi.

**On the ramp:** A popped DPI found on the walk-around is a servicing message, not a defect to push back in and forget: record it and follow the AMM task for the IDG.

**Key terms:** DPI - differential pressure indicator, the pop-out that signals a clogged filter. CSD - constant speed drive, the drive half of the IDG.

## Lesson 2.4 — Control and Indication: GAPCU, EGIU and the Smoke Configuration

The Ground and Auxiliary Power Control Unit (GAPCU) controls and monitors external power and the APU generator; the contactors it works with include the ground power contactor (GLC) and the APU contactor (EPC). Electrical data reaches the SDAC through the EGIUs: EGIU channel 1 reports on the IDGs, channel 2 reports on the APU and external power. Normally AC BUS 1 feeds the AC ESS bus, with AC BUS 2 as the alternate feed. In an emergency electrical (smoke) configuration there is a special protection for fuel pumps: if generator 1 is lost at its AC BUS 1 contactor, a relay closes so generator 1 directly feeds fuel pump 1 - and likewise generator 2 feeds fuel pump 2 - keeping fuel flowing in a degraded configuration.

**On the ramp:** The EMER ELEC PWR panel (21VU) is where the smoke configuration lives. On a transit, a fuel pump snag plus an electrical snag may be one story, not two - check the configuration logic before splitting the write-up.

**Key terms:** GAPCU - Ground and Auxiliary Power Control Unit. EGIU - Electrical Generator Interface Unit. GLC/EPC - ground / APU power contactors.

## Lesson 2.5 — Ground Service Power

A dedicated ground service arrangement lets ground crews power the services they need - cargo loading, refuelling support, cleaning and servicing lights - without energising the whole aircraft network. In the source's description, ground service feeds the AC ground service bus and, through TR2, the DC ground flight bus. Used correctly, it keeps a parked aircraft workable while limiting what is live.

**On the ramp:** Use ground service mode for ground jobs when the operator's procedure calls for it, and confirm what is NOT powered before you assume a system is unserviceable - it may simply not be fed in this configuration.

**Key terms:** Ground service bus - the limited network powered for ground servicing. Live - electrically energised.

## Licence bridge — Module 2

ATA 24 generation, TRs, batteries and emergency power are central to both the E licence and the M licence powerplant/systems papers. The A320's priority logic is a clean model of the source-hierarchy thinking examiners love.

## Module 2 Glossary (entry layer)

| Term | Meaning |
|---|---|
| BCL | Battery Charge Limiter |
| DPI | Differential pressure indicator (pop-out) |
| EGIU | Electrical Generator Interface Unit |
| GAPCU | Ground and Auxiliary Power Control Unit |
| GPU | Ground power unit |
| IDG | Integrated Drive Generator, 90 kVA |
| RAT | Ram Air Turbine |
| TR | Transformer rectifier (AC to DC) |
