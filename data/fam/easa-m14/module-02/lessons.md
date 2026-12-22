# EASA One · Module 14 — Module 2: 14.1(b) Auxiliary Power Units (Level 1)

*This module teaches 14.1(b) Auxiliary Power Units (Level 1) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 2.1 — The APU: Purpose and Function

The **auxiliary power unit** is a small gas turbine, usually installed in the tail cone, whose job is to make the aircraft self-sufficient on the ground: it supplies **electrical power** from its generator and **pneumatic power** — bleed air — for air conditioning and, above all, for starting the main engines. With the APU running, an aircraft at a stand with no ground equipment can be powered, cooled and started. On many types it is also an in-flight back-up source of electrical and pneumatic power, and on twin-engine types certified for extended-range operations it is part of the redundancy case — it must start reliably at altitude, and its reliability is monitored accordingly.

For the B2 the APU is disproportionately important for its size: it is a concentrated package of exactly this module's subjects — a turbine engine, an electronic control unit, its own indication (EGT, speed, oil), an electric starting system and protective shutdown logic. The syllabus places it at Level 1: know what it does, how it is arranged, how it is operated and how it protects itself.

**On the ramp:** the APU is often the first engine running and the last stopped in a turnaround. When it will not start, the whole departure chain feels it — ground power, air cart, delayed pushback.

**Key terms:** *Auxiliary power unit (APU)* — A small gas turbine, usually in the tail cone, supplying electrical and pneumatic power on the ground and as an in-flight back-up. *Bleed air* — Compressed air taken from a compressor stage of an engine or APU to power pneumatic services. *APU generator* — The generator driven by the APU that supplies aircraft electrical power when the APU runs. *Load compressor* — The compressor section of an APU dedicated to supplying pneumatic power. *ETOPS/EDTO* — Extended-range operations by twin-engine aircraft, for which APU in-flight start reliability forms part of the redundancy case.

---

## Lesson 2.2 — APU Design and Constructional Arrangement

An APU is a complete small gas turbine in one package: an intake, a **compressor** — frequently centrifugal, often in two parts, one feeding the core and a load compressor feeding the pneumatic system — a combustor, a turbine, and an exhaust that leaves through the tail cone. A single shaft usually carries compressor and turbine together, turning at a governed constant speed so that the generator it drives delivers constant frequency. The **gearbox** on that shaft carries the accessories the unit needs: fuel pump and control, oil pump, cooling fan, the generator itself and the starter motor that gets it turning.

Around the core sit the systems that make it an aircraft unit rather than a bench engine: an electronic **APU control unit** that sequences starting, governs speed and watches limits; an oil system of its own; a fuel feed taken from the aircraft fuel system; fire detection in its compartment and a fire shut-off; and an intake door or flap that opens for operation and closes to protect the unit in flight when it is shut down.

**On the ramp:** an APU compartment check is a miniature engine check: leaks, harness security, intake door operation and exhaust condition. Small engine, same discipline.

**Key terms:** *APU control unit* — The electronic unit that sequences APU starting, governs its speed, monitors limits and commands protective shutdowns. *Governed speed* — The constant rotational speed at which an APU is controlled so its generator output frequency stays constant. *APU intake door* — The door or flap that opens to admit air when the APU operates and closes when it is shut down. *Fire shut-off* — The valve and logic that cut fuel and air to an APU compartment in response to a fire warning. *Tail cone* — The aft fuselage section in which the APU is usually installed, with its exhaust outlet.

---

## Lesson 2.3 — APU Operation: Starting, Running, Shutdown

An APU start is a sequenced, supervised event. Selecting the APU master and start switches opens the intake door and fuel shut-off valve and engages the **electric starter**; the control unit admits fuel and ignition at the scheduled speed, lights the combustor, and accelerates the unit under its own control, withdrawing the starter at the scheduled point. The operator's part is to watch it happen: rotation, ignition, EGT rising within limits, and the ready indications — APU generator available, bleed available — that say the unit is on speed and on governance. Abnormal starts have names the syllabus expects you to know: a **hung start**, where acceleration stagnates below governed speed, and a **hot start**, where EGT exceeds its limit — both end in shutdown, automatic or manual.

In running, the unit is loaded in the order the type prescribes — electrical load and pneumatic load each change the EGT the control unit must respect, and heavy bleed extraction at high ambient temperature is where an APU works hardest. Shutdown reverses the sequence with a **cool-down** period on many types: load is removed and the unit runs unloaded briefly so temperatures stabilise before it stops, extending the life of its hot section.

**On the ramp:** never treat an APU start as a switch-and-forget event. The indications during the first thirty seconds — speed, EGT, oil pressure — are the unit's health report, read live.

**Key terms:** *Hung start* — A start in which the engine or APU stagnates below self-sustaining or governed speed and fails to accelerate normally. *Hot start* — A start in which exhaust gas temperature exceeds its limit, requiring shutdown. *Cool-down period* — A period of unloaded running before APU shutdown that allows hot-section temperatures to stabilise. *Self-sustaining speed* — The rotational speed at which a turbine can continue accelerating without starter assistance. *APU bleed* — Pneumatic air supplied by the APU for air conditioning and main-engine starting.

---

## Lesson 2.4 — APU Safety, Protection and Performance Monitoring

Because an APU runs unattended — including, on the ground, with nobody on the flight deck — its protection is automatic. The control unit commands a **protective shutdown** for the conditions that would damage the unit or endanger the aircraft: overspeed, excessive EGT, low oil pressure, high oil temperature, fire in the compartment, and failures of its own control. Some shutdowns lock the unit out until investigated; a fire shutdown also closes the fuel shut-off valve and intake door and arms the extinguishing for the compartment. The distinction the engineer must know is between a shutdown that protects and a shutdown that merely reports — the fault history in the control unit's memory tells which, and when, and at what speed and temperature.

**Performance monitoring** closes the lesson: APU EGT at a given load and ambient temperature, start times and oil consumption are trended — by the control unit, the aircraft's maintenance system, or the operator's programme — so that a unit drifting toward its limits is removed on plan rather than failing at the stand. For extended-range twin operations the monitoring has regulatory weight: the APU's demonstrated start reliability is part of the type's case, and unscheduled failures are reportable events in that programme.

**On the ramp:** after any protective shutdown, the fault history is the first document. Resetting without reading it erases the evidence the unit deliberately saved for you.

**Key terms:** *Protective shutdown* — An automatic shutdown commanded by the control unit on reaching a limit — overspeed, over-temperature, low oil pressure or fire. *Fault history* — The recorded log of faults, shutdowns and exceedances stored by an electronic control unit for maintenance interrogation. *EGT margin* — The difference between an engine's exhaust gas temperature and its limit at reference conditions; the standard measure of hot-section health. *Trend monitoring* — The periodic recording and comparison of engine parameters to detect deterioration before limits are reached. *Lockout* — A state in which a protective system prevents restart until the cause has been investigated and cleared.

**Licence bridge:** sub-module **14.1(b) Auxiliary power units (APUs)** is examined at **Level 1** for **Category B2** (familiarisation — the level of this module of the course). The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 2 Glossary

| Term | Meaning |
|---|---|
| Auxiliary power unit (APU) | A small gas turbine, usually in the tail cone, supplying electrical and pneumatic power on the ground and as an in-flight back-up. |
| Bleed air | Compressed air taken from a compressor stage of an engine or APU to power pneumatic services. |
| APU generator | The generator driven by the APU that supplies aircraft electrical power when the APU runs. |
| Load compressor | The compressor section of an APU dedicated to supplying pneumatic power. |
| ETOPS/EDTO | Extended-range operations by twin-engine aircraft, for which APU in-flight start reliability forms part of the redundancy case. |
| APU control unit | The electronic unit that sequences APU starting, governs its speed, monitors limits and commands protective shutdowns. |
| Governed speed | The constant rotational speed at which an APU is controlled so its generator output frequency stays constant. |
| APU intake door | The door or flap that opens to admit air when the APU operates and closes when it is shut down. |
| Fire shut-off | The valve and logic that cut fuel and air to an APU compartment in response to a fire warning. |
| Tail cone | The aft fuselage section in which the APU is usually installed, with its exhaust outlet. |
| Hung start | A start in which the engine or APU stagnates below self-sustaining or governed speed and fails to accelerate normally. |
| Hot start | A start in which exhaust gas temperature exceeds its limit, requiring shutdown. |
| Cool-down period | A period of unloaded running before APU shutdown that allows hot-section temperatures to stabilise. |
| Self-sustaining speed | The rotational speed at which a turbine can continue accelerating without starter assistance. |
| APU bleed | Pneumatic air supplied by the APU for air conditioning and main-engine starting. |
| Protective shutdown | An automatic shutdown commanded by the control unit on reaching a limit — overspeed, over-temperature, low oil pressure or fire. |
| Fault history | The recorded log of faults, shutdowns and exceedances stored by an electronic control unit for maintenance interrogation. |
| EGT margin | The difference between an engine's exhaust gas temperature and its limit at reference conditions; the standard measure of hot-section health. |
| Trend monitoring | The periodic recording and comparison of engine parameters to detect deterioration before limits are reached. |
| Lockout | A state in which a protective system prevents restart until the cause has been investigated and cleared. |
