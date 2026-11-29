# FAM One · A330 — Module 4: Avionics Equipment Ventilation

*Start from zero: avionics computers only stay reliable if cooling air keeps moving across them. The A330 blows conditioned air across the flight-deck panels and the electronics racks, extracts the warmed air with a fan, and sends it overboard on the ground or under the cargo floor in flight. One computer — the AEVC — runs the valves, and a detector watches that the cooling is actually working.*

*Source: A330 Technical Training Manual — Avionics Equipment Ventilation description and operation.*

---

## Lesson 4.1 — Three Subsystems, One Job

The ventilation system exists to guarantee a high reliability level for the avionics equipment, in compliance with ARINC 600 requirements. It has **three subsystems**:

- the **blowing system**,
- the **battery ventilation system**,
- the **extraction system**.

What gets ventilated in the **cockpit**: the display units, the Flight Control Unit (FCU), the pedestal, the overhead panel and the cockpit temperature sensor. In the **avionics compartment**: the electronics racks, the weather radar shelf, the AC/DC power centre, the forward shelf, the ADIRUs — and the batteries.

**The blowing system** takes its air from the **cabin air recirculation system**: under normal conditions the recirculation fans supply the required blowing airflow. A **Cooling Effect Detector (CED)** permanently monitors the cooling capacity of that airflow — it is the watchdog that will raise "insufficient cooling" in Lesson 4.4.

**The battery ventilation system** is separate by design: the batteries are ventilated by an **independent sealed circuit**, with extraction provided by a **venturi**, and the ventilation is only effective with **cabin differential pressure**.

**On the ramp:** "the avionics are hot" is not one system — blowing, extraction and battery ventilation fail differently and are checked differently. Name the subsystem before you troubleshoot.

**Key terms:** *AEVC* — Avionics Equipment Ventilation Computer, the system controller. *CED* — Cooling Effect Detector. *ARINC 600* — the standard governing the equipment/cooling installation. *Venturi* — a restriction that uses airflow to draw extraction air, with no fan.

---

## Lesson 4.2 — The Extraction System and Its Components

Used air is extracted by the **extract fan** and discharged in one of two directions: to the **forward cargo compartment underfloor** through the **underfloor valve**, or **overboard** through the **overboard valve**. The AEVC controls the system.

Main components:

- **Extract fan** — runs **as soon as the aircraft electrical network is powered** and keeps running as long as electrical supply is available to the motor. It is a **single-speed, three-phase 115/200 V AC** fan.
- **Overboard valve** — **skin-mounted**. An electrical actuator moves its flap; microswitches detect **three positions: fully open, partially open, fully closed**. A **crank** on the valve lets you set it manually.
- **Underfloor valve** — **butterfly type**, electrically actuated, with **two positions: fully open and fully closed**, detected by microswitches. A **manual lever and visual indicator** allow manual operation.
- **Extract pressure switch** — senses the **differential pressure between the cabin and the extraction system** and so monitors whether extraction is really working.

**On the ramp:** both valves can be positioned by hand — the overboard valve by its crank, the underfloor valve by its lever — but manual positioning is a dispatched/maintenance configuration, not a normal state. Record it, placard it, and tell the next shift.

**Key terms:** *Skin-mounted valve* — a valve mounted in the fuselage skin, discharging directly overboard. *Butterfly valve* — a disc that rotates inside a duct to open or close it.

---

## Lesson 4.3 — Normal Operation: Ground vs Flight

With the aircraft electrically supplied **on the ground**, the sequence is: the fan starts, the **overboard valve is fully open**, the **underfloor valve is fully closed** — air is extracted **overboard**.

**As soon as one engine is running** (the text notes: inboard engines for the A340) **or in flight**, the configuration flips: the **overboard valve closes** and the **underfloor valve opens** — air is extracted **underneath the forward cargo floor**.

One interlock to remember: the underfloor extract valve can **close only if the overboard valve is fully open**.

**Override (OVRD).** Selecting override defeats the automatic operation: the **overboard valve opens partially**, the **underfloor valve closes**, and the **extract fan runs if serviceable**. Extraction then works by **cabin-to-outside differential pressure**. Override exists for real cases: extract fan failure, dispatch with the overboard valve manually placed partially open — and it is also used for the **avionics smoke procedure**.

**On the ramp:** on a ground power-only aircraft, "extract overboard" is correct, not a fault. The configuration follows engine running/flight status — check the phase before you judge the valves.

**Key terms:** *OVRD* — override selection on the ventilation panel. *Differential pressure* — cabin pressure minus outside pressure, the force that drives extraction in override.

---

## Lesson 4.4 — Abnormal Operation: Four Failures, Four Signatures

**Insufficient cooling.** Detected by the **CED**. **On the ground** it activates the **mechanics call horn**, the **AVNCS VENT caution light** and an **ECAM message**. **In flight**, the CED signals the AEVC, and the AEVC signals ECAM.

**Extract fan failure.** The low-airflow condition is detected by the **pressure switch**, which signals the AEVC. **On the ground with no engine running**: mechanics call horn, AVNCS VENT caution light, ECAM, **CMC** message, and the **FAULT legend on the EXTRACT pushbutton**. **Once an engine is running**: FAULT legend on the EXTRACT pushbutton, ECAM and CMC — the horn and caution light drop out of the list. Separately, if the fan motor overheats, **thermal switches cut off its electrical supply**.

**Overboard valve failure.** Detected by the valve **microswitches**. If the valve is jammed **open**, detected at **first engine start**: FAULT legend on the EXTRACT pushbutton, mechanics call horn, ECAM and CMC. If it is jammed **closed**, detected at **both engines shutdown**, a warning message goes to the **CMC only**.

**Underfloor valve failure.** If jammed **closed**, detected at **first engine start** by the **pressure switch and the microswitches**: FAULT legend, ECAM and CMC. If jammed **open**, detected at **both engines shutdown** by the microswitches: a message to the **CMC only**. And if a valve fails to position at engine start, the manual fallback exists: the overboard valve can be **partially opened** and the underfloor valve **closed manually**.

**On the ramp:** the same failed valve announces itself loudly at engine start but only whispers to the CMC at shutdown. A CMC-only message after shutdown is still a defect entry — read it before the aircraft leaves your hands.

**Licence bridge:** this module is the licence air-conditioning/ventilation subject at system level: air sources, distribution, control and warning — and a clean example of how phase of operation changes both system configuration and failure indication.

## Module 4 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AEVC | Avionics Equipment Ventilation Computer |
| AVNCS VENT | The caution legend for avionics ventilation |
| CED | Cooling Effect Detector — monitors blowing-air cooling capacity |
| EXTRACT P/B | The extraction pushbutton, with a FAULT legend |
| OVRD | Override — manual ventilation configuration using differential pressure |
| Underfloor valve | Butterfly valve discharging extraction air under the forward cargo floor |
| Overboard valve | Skin valve discharging extraction air outside the aircraft |
