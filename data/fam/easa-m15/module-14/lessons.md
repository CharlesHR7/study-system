# EASA One · Module 15 — Module 14: 15.14 Engine Indication Systems

*This module teaches 15.14 Engine Indication Systems of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 14.1 — Temperature and Thrust Indication: EGT, ITT and EPR

The engine speaks first in temperature. **Exhaust gas temperature (EGT)** — measured by a harness of **chromel–alumel thermocouples** in the exhaust or low-pressure turbine, wired in parallel so the instrument reads their average — is the universal hot-section gauge; **interstage turbine temperature (ITT)** measures between turbine stages on engines arranged so, and means the same thing to the crew: how close the hot end is to its limit, and, trended, how healthy it is. Thermocouple systems are millivolt systems — their accuracy lives in harness resistance, junction condition and compensating leads, all of them maintenance items with test procedures.

Thrust is indicated by proxy. On fan engines the proxy is **N1**, fan speed, which correlates tightly with thrust. On engines so designed, the proxy is **engine pressure ratio (EPR)**: the ratio of total pressure at the turbine discharge (or **jet pipe pressure**) to total pressure at the inlet, sensed by probes and rakes and computed or pneumatically compared in the indicator. EPR reads the engine's whole pressure work in one number; its failure modes are sensing failures — blocked or leaking probe lines, iced rakes — which is why EPR systems carry comparison checks against N1 and fuel flow.

<img src="/figures/originals/engine-pressure-fig10-72-easa-m15-14-1.jpg" alt="Engine pressure ratio indications" width="720" loading="lazy" decoding="async">

*Figure — Engine pressure ratio indications — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-72 (U.S. Government work, public domain).*


**On the ramp:** an EGT that disagrees with its stablemate is a finding, whether the cause is in the engine or in the harness. Test the measuring system with the same respect you test the engine — the gauge is part of the machine.

**Key terms:** *Exhaust gas temperature (EGT)* — The temperature of the gas in the exhaust or low-pressure turbine, the primary hot-section indication. *Interstage turbine temperature (ITT)* — Temperature measured between turbine stages, used as the primary temperature indication on some engines. *Thermocouple* — A junction of dissimilar metals (chromel–alumel in EGT systems) that generates a voltage proportional to temperature. *Engine pressure ratio (EPR)* — The ratio of total pressure at the turbine exhaust to total pressure at the engine inlet, used as a thrust-setting parameter on engines so fitted. *Jet pipe pressure* — The total pressure in the exhaust jet pipe, the numerator of the EPR measurement.


---

## Lesson 14.2 — Speed, Torque and Power Indication

**Engine speed** is indicated per spool — **N1** for the fan/LP spool, **N2** (and N3 where fitted) for the higher spools — as a percentage of a reference speed, because percentages compare across engine types where raw rpm cannot. Sensing is by **phonic wheel and magnetic probe**, by tachometer generator, or from the FADEC's alternator frequency: a toothed wheel passing a probe generates the pulses the system counts. Speed is the control's primary feedback and the crew's primary handling parameter on most fan engines — its accuracy is flight-critical, and its sensing is duplicated accordingly.

Shaft engines speak in **torque**: the turboprop's and turboshaft's output is measured as shaft torque — by a **torquemeter** that senses the twist of a shaft section (phase-shift or strain systems) or, in geared installations, the reaction torque of the gearbox mounting — and indicated in percent, or as shaft power computed from torque and speed. **Power** indication completes the syllabus list: the number the shaft engine is actually delivering, derived and displayed for the crew and the trend system alike.

**On the ramp:** a speed indication fault is a control fault, not a display fault, until proved otherwise — the FADEC believes its probes. Interrogate the sensing chain before you condemn a gauge.

**Key terms:** *N1* — The rotational speed of the fan or low-pressure spool, expressed as a percentage of its reference speed. *N2* — The rotational speed of the intermediate or high-pressure spool, expressed as a percentage of its reference speed. *Phonic wheel* — A toothed wheel whose passing teeth generate the pulses by which a magnetic probe senses shaft speed. *Torquemeter* — A device that measures shaft torque by sensing the twist of a shaft section or the reaction of a gearbox mounting. *Torque indication* — The display of shaft output torque, the primary power parameter of turboprop and turboshaft engines.

---

## Lesson 14.3 — Oil, Fuel and Vibration Indication

The supporting parameters complete the picture the crew flies by. **Oil pressure and temperature** — sensed at the delivery line and in the tank or scavenge — carry the warnings and the limits of sub-module 15.10, with low-pressure warning switches independent of the indicating system. **Fuel pressure and flow**: delivery pressure confirms the pumping chain; **fuel flow**, measured by a mass-flow transmitter in the high-pressure line, is both a handling parameter and the raw material of SFC trending — a rising flow for the same thrust is the engine's economy deteriorating in plain figures.

<img src="/figures/originals/analog-fuel-fig10-17-easa-m15-14-3.jpg" alt="A typical analog fuel pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — A typical analog fuel pressure gauge — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-17 (U.S. Government work, public domain).*


<img src="/figures/originals/psig-fuel-fig5-34-easa-m15-14-3.jpg" alt="Psig read on a fuel pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Psig read on a fuel pressure gauge — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-34 (U.S. Government work, public domain).*


<img src="/figures/originals/analog-oil-fig10-13-easa-m15-14-3.jpg" alt="An analog oil pressure gauge is driven by a Bourdon tube…" width="720" loading="lazy" decoding="async">

*Figure — An analog oil pressure gauge is driven by a Bourdon tube… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-13 (U.S. Government work, public domain).*


**Vibration measurement and indication** closes the list and deserves its weight: **accelerometers (velocity transducers)** mounted on the engine's cases feed a system that indicates vibration by spool — typically fan and core — in the cockpit and to the monitoring unit. Vibration is the rotating machinery's confession: unbalance, bearing distress, blade damage and rubs all raise it, each with its own pattern by spool and by phase of flight. The indicating system's own health — sensor mounting torque, cable condition, connector security — decides whether the confession is heard.

**On the ramp:** never dismiss a vibration step-change as 'indication'. Prove the sensor chain good, and until then treat the engine as having spoken. Rotating machinery rarely lies in that direction.

**Key terms:** *Fuel flow transmitter* — The device that measures the mass flow of fuel to the engine for indication and trending. *Oil pressure warning* — An independent low-oil-pressure warning, separate from the indicating gauge. *Accelerometer* — A vibration sensor mounted on the engine case that converts vibration into an electrical signal. *Vibration indication* — The display of engine vibration level by spool, in the cockpit and to the monitoring system. *Mass flow* — The mass of air (or gas) passing a point in the engine per unit time, the quantity at the heart of the thrust equation.


---

## Lesson 14.4 — Indication as a System: Accuracy, Testing and Faults

Step back and the pattern of this sub-module is a single system: every parameter is **sensed, transmitted, computed and displayed**, and a fault can live in any of the four. The maintenance of indication is therefore a discipline of its own: thermocouple harness resistance checks and insulation tests; pressure-line leak and blockage checks; probe cleaning and torque; indicator and transmitter interchange tests against calibrated equipment; and the FADEC's own built-in test and fault memory, which records sensor disagreements the crew may never have seen. **Redundancy and voting** protect the control: where two sensors disagree, the control's logic decides which to believe and records that it had to choose.

The human discipline matters as much: an indication believed without question has grounded fleets (a blocked probe fleet-wide) and an indication dismissed without proof has lost engines. The house rule is symmetrical — **prove the indication, then judge the engine** — and it is applied with the manual's test procedures and calibrated rigs, not with taps on the glass.

**On the ramp:** when an engine 'misbehaves' on one parameter only, suspect the measurement first and the engine second — then prove it, in writing, either way.

**Key terms:** *Built-in test (BITE)* — The self-test and fault-recording capability built into an electronic control or indicating system. *Sensor voting* — The logic by which a control chooses between redundant sensor signals that disagree. *Harness resistance* — The total resistance of a thermocouple circuit, which must match the calibrated value for accurate EGT reading. *Calibration* — The comparison of an instrument's reading against a known standard, and its adjustment to agree. *Fault memory* — The stored record of faults and exceedances held by an electronic control for maintenance interrogation.

**Licence bridge:** sub-module **15.14 Engine Indication Systems** is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice) and at **Level 1** for **Category A (A1/A3)** (familiarisation). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 14 Glossary

| Term | Meaning |
|---|---|
| Exhaust gas temperature (EGT) | The temperature of the gas in the exhaust or low-pressure turbine, the primary hot-section indication. |
| Interstage turbine temperature (ITT) | Temperature measured between turbine stages, used as the primary temperature indication on some engines. |
| Thermocouple | A junction of dissimilar metals (chromel–alumel in EGT systems) that generates a voltage proportional to temperature. |
| Engine pressure ratio (EPR) | The ratio of total pressure at the turbine exhaust to total pressure at the engine inlet, used as a thrust-setting parameter on engines so fitted. |
| Jet pipe pressure | The total pressure in the exhaust jet pipe, the numerator of the EPR measurement. |
| N1 | The rotational speed of the fan or low-pressure spool, expressed as a percentage of its reference speed. |
| N2 | The rotational speed of the intermediate or high-pressure spool, expressed as a percentage of its reference speed. |
| Phonic wheel | A toothed wheel whose passing teeth generate the pulses by which a magnetic probe senses shaft speed. |
| Torquemeter | A device that measures shaft torque by sensing the twist of a shaft section or the reaction of a gearbox mounting. |
| Torque indication | The display of shaft output torque, the primary power parameter of turboprop and turboshaft engines. |
| Fuel flow transmitter | The device that measures the mass flow of fuel to the engine for indication and trending. |
| Oil pressure warning | An independent low-oil-pressure warning, separate from the indicating gauge. |
| Accelerometer | A vibration sensor mounted on the engine case that converts vibration into an electrical signal. |
| Vibration indication | The display of engine vibration level by spool, in the cockpit and to the monitoring system. |
| Mass flow | The mass of air (or gas) passing a point in the engine per unit time, the quantity at the heart of the thrust equation. |
| Built-in test (BITE) | The self-test and fault-recording capability built into an electronic control or indicating system. |
| Sensor voting | The logic by which a control chooses between redundant sensor signals that disagree. |
| Harness resistance | The total resistance of a thermocouple circuit, which must match the calibrated value for accurate EGT reading. |
| Calibration | The comparison of an instrument's reading against a known standard, and its adjustment to agree. |
| Fault memory | The stored record of faults and exceedances held by an electronic control for maintenance interrogation. |
