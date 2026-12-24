# EASA One · Module 15 — Module 18: 15.18 Auxiliary Power Units (APUs)

*This module teaches 15.18 Auxiliary Power Units (APUs) of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 18.1 — APU Purpose: The Aircraft's Own Power Station

The **auxiliary power unit** is a small gas turbine — usually in the tail cone — whose job is independence: it supplies **electrical power** through its generator and **pneumatic power** through bleed air when the main engines are shut down, so the aircraft can be powered, air-conditioned and started at stands with no ground equipment. In flight it serves as a backup electrical (and on some types pneumatic) source, startable up to a certified altitude. Its construction is the gas turbine in miniature: a compressor (often a single centrifugal stage, or a small axial set), a combustor, a turbine, and an accessory section — with a **load compressor** on some designs dedicated to the pneumatic supply.

The APU runs at **governed constant speed** so its generator output frequency is constant, and it lives a harder thermal life than a propulsion engine: started and stopped for every turnaround, run at full load on the ground in all weathers, and cooled by an eductor exhaust that draws air through its compartment. Its fuel comes from the aircraft tanks through its own pump and control, and its oil system is a scaled version of the main engines'.

**On the ramp:** the APU is the first engine started and the last stopped in the aircraft's day. Its hours and starts accumulate quietly — record them; its maintenance programme runs on them.

**Key terms:** *Auxiliary power unit (APU)* — A small gas turbine, usually in the tail cone, supplying electrical and pneumatic power on the ground and as an in-flight back-up. *Load compressor* — The compressor section of an APU dedicated to supplying pneumatic power. *Governed speed* — The constant rotational speed at which an APU is controlled so its generator output frequency stays constant. *Eductor exhaust* — An APU exhaust arrangement that uses the exhaust flow to draw cooling air through the APU compartment. *Bleed air* — Compressed air taken from a compressor stage of an engine or APU to power pneumatic services.

---

## Lesson 18.2 — APU Operation: Starting, Loading and Shutdown

APU operation is automatic in a way the main engines' is not: one selection commands the whole sequence. The **electronic control unit** opens the intake door and fuel valve, cranks the APU with its electric starter, introduces fuel and ignition at the right speed, supervises the acceleration to governed speed, and declares the APU **available for load** when speed and temperature are stable — only then may the generator and bleed be taken. Loading is sequenced (electrical load and bleed load change the fuel schedule and the EGT), and a **cool-down period** of unloaded running precedes a normal shutdown so the hot section's temperatures stabilise before the rotation stops.

The operator's part is supervision: fuel supply selected, fire protection armed, exhaust area clear (the APU exhaust has burned and blasted the unwary), and an ear for the abnormal — a slow acceleration, a hot run, a surge at load application. Abnormal starts — hung, hot, no light-up — are handled by the control unit's automatic shutdown logic, and the fault history it stores is the engineer's first read, exactly as with a FADEC main engine.

**On the ramp:** never stand in line with an APU exhaust at start, and never load a fresh-started APU before it declares itself available. The control unit's patience is engineered; yours should match it.

**Key terms:** *APU control unit* — The electronic unit that sequences APU starting, governs its speed, monitors limits and commands protective shutdowns. *Cool-down period* — A period of unloaded running before APU shutdown that allows hot-section temperatures to stabilise. *Hung start* — A start in which the engine or APU stagnates below self-sustaining or governed speed and fails to accelerate normally. *Intake door* — The door or flap that opens to admit air when the APU operates and closes when it is shut down. *Available for load* — The state, declared by the control unit, in which the APU may supply electrical and pneumatic load.

---

## Lesson 18.3 — APU Protective Systems

The APU protects itself because it runs unattended: the **protective shutdown** system monitors the parameters whose exceedance means damage or fire, and shuts the APU down without asking. The classic list: **overspeed, high EGT, low oil pressure, high oil temperature, and fire** — plus, on most types, fault conditions such as loss of speed signal, control failure, or intake/exhaust door disagreement. Fire protection is doubled: detection in the compartment commands shutdown and closes the fuel shut-off, and the extinguishing system can be discharged into the compartment from the cockpit or, on some types, from a ground panel.

Protective shutdowns are **recorded, not just reset**: the control unit stores the cause, and repeated protective shutdowns with the same signature are a defect trend, not bad luck. Some shutdowns are classified as essential (in flight, the APU may be unavailable until landing) and some as non-essential with automatic retry inhibited — the classification lives in the aircraft's manuals and MEL, and the engineer's job is to restore the machine, not to argue with its protection. A protective system that has been inhibited or deferred beyond its authority is an aircraft flying without its fireman.

**On the ramp:** after any protective shutdown, read the stored cause before you reset anything. The APU has written its defect report; resetting first is shredding it.

**Key terms:** *Protective shutdown* — An automatic shutdown commanded by the control unit on reaching a limit — overspeed, over-temperature, low oil pressure or fire. *Fire shut-off* — The valve and logic that cut fuel and air to an APU compartment in response to a fire warning. *Fault history* — The recorded log of faults, shutdowns and exceedances stored by an electronic control unit for maintenance interrogation. *Essential shutdown* — A protective shutdown whose cause makes the APU unavailable until rectified, by the manual's classification. *Overspeed protection* — The system that shuts the unit down if its rotational speed exceeds the safe limit.

---

## Lesson 18.4 — APU Maintenance in Practice

APU maintenance mirrors main-engine practice at small scale: oil servicing and consumption records, chip and filter findings, borescope inspection of compressor and turbine through its ports, fuel nozzle and igniter servicing, and trend reading of its start times and EGT. Its specialities are its own: the **intake and exhaust doors** and their actuators, the compartment's fire seals and drains (a fuel leak in the tail cone is found by the drain or by the fire loop — aim for the drain), the cooling-air path that keeps the compartment alive, and the starter whose duty cycle is spent in daily starts.

<img src="/figures/originals/chip-detector-fig6-44-easa-m15-18-4.jpg" alt="Chip detector" width="720" loading="lazy" decoding="async">

*Figure — Chip detector — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-44 (U.S. Government work, public domain).*


Because the APU is a gas turbine, every earlier sub-module applies in miniature — combustion faults, bearing debris, fuel control, indication. The engineer who has understood Module 15 owns the APU already; only its scale and its automation are new.

**On the ramp:** treat the tail cone as an engine bay, because it is one: hot, fuelled, oiled and fire-watched. The APU's small size has never reduced a fire's size.

**Key terms:** *Borescope inspection* — The inspection of internal engine parts with a rigid or flexible optical probe through access ports. *Fire seal* — A seal that prevents fire spreading from a fire zone to adjacent structure for the required time. *Start time trend* — The monitoring of APU or engine start duration as an indicator of starter, fuel and control health. *Compartment cooling* — The airflow that keeps an APU or engine compartment within temperature limits in operation. *Chip detector* — A magnetic plug or sensor in the oil system that collects ferrous debris and signals bearing or gear wear.

**Licence bridge:** sub-module **15.18 Auxiliary Power Units (APUs)** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 18 Glossary

| Term | Meaning |
|---|---|
| Auxiliary power unit (APU) | A small gas turbine, usually in the tail cone, supplying electrical and pneumatic power on the ground and as an in-flight back-up. |
| Load compressor | The compressor section of an APU dedicated to supplying pneumatic power. |
| Governed speed | The constant rotational speed at which an APU is controlled so its generator output frequency stays constant. |
| Eductor exhaust | An APU exhaust arrangement that uses the exhaust flow to draw cooling air through the APU compartment. |
| Bleed air | Compressed air taken from a compressor stage of an engine or APU to power pneumatic services. |
| APU control unit | The electronic unit that sequences APU starting, governs its speed, monitors limits and commands protective shutdowns. |
| Cool-down period | A period of unloaded running before APU shutdown that allows hot-section temperatures to stabilise. |
| Hung start | A start in which the engine or APU stagnates below self-sustaining or governed speed and fails to accelerate normally. |
| Intake door | The door or flap that opens to admit air when the APU operates and closes when it is shut down. |
| Available for load | The state, declared by the control unit, in which the APU may supply electrical and pneumatic load. |
| Protective shutdown | An automatic shutdown commanded by the control unit on reaching a limit — overspeed, over-temperature, low oil pressure or fire. |
| Fire shut-off | The valve and logic that cut fuel and air to an APU compartment in response to a fire warning. |
| Fault history | The recorded log of faults, shutdowns and exceedances stored by an electronic control unit for maintenance interrogation. |
| Essential shutdown | A protective shutdown whose cause makes the APU unavailable until rectified, by the manual's classification. |
| Overspeed protection | The system that shuts the unit down if its rotational speed exceeds the safe limit. |
| Borescope inspection | The inspection of internal engine parts with a rigid or flexible optical probe through access ports. |
| Fire seal | A seal that prevents fire spreading from a fire zone to adjacent structure for the required time. |
| Start time trend | The monitoring of APU or engine start duration as an indicator of starter, fuel and control health. |
| Compartment cooling | The airflow that keeps an APU or engine compartment within temperature limits in operation. |
| Chip detector | A magnetic plug or sensor in the oil system that collects ferrous debris and signals bearing or gear wear. |
