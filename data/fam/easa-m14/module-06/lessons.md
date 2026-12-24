# EASA One · Module 14 — Module 6: 14.2 Electric/Electronic Engine Indication Systems (Level 2)

*This module teaches 14.2 Electric/Electronic Engine Indication Systems (Level 2) of the current Part-66 Module 14 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989 and, for sub-module 14.1, amended by Regulation (EU) 2025/111), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 6.1 — Temperature Indication: EGT, ITT and the Thermocouple

The hottest truth about an engine is told by a junction of two wires. A **thermocouple** — two dissimilar metal conductors joined at a measuring junction — generates a small voltage proportional to the temperature difference between that junction and a reference junction; it needs no power supply, survives where little else does, and is therefore the sensor of **exhaust gas temperature (EGT)** and **interstage turbine temperature (ITT)** systems. In the engine, several probes around the exhaust or turbine are wired in parallel into a harness whose output is the average of their voltages, so the indication represents the whole annulus rather than one hot or cold streak. The indicating circuit completes the chain: the millivolt signal is amplified and displayed, in older systems by a servo-driven indicator, in modern ones digitised by the EEC and the display system — with **cold-junction compensation** correcting for the temperature at the reference end of the circuit.

The same thermoelectric principle, in different alloys and ranges, measures **cylinder head temperature** on piston engines — a probe under a spark plug or in the head of the hottest cylinder — while **engine coolant temperature** on liquid-cooled engines uses resistance sensors. For the B2 the fault physics is the lesson: the thermocouple circuit is a *loop of specific metals from probe to indicator*, and any wrong wire, corroded junction or reversed connection in that loop falsifies the reading — an EGT that reads low is not a cool engine, it is an engine whose limit protection is lying.

<img src="/figures/originals/cylinder-head-fig10-39-easa-m14-6-1.jpg" alt="Cylinder head temperature gauge" width="720" loading="lazy" decoding="async">

*Figure — Cylinder head temperature gauge — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-39 (U.S. Government work, public domain).*


**On the ramp:** EGT harness work is indication work at its purest: the metals are the message. A repair with the wrong extension wire does not fix a gauge — it recalibrates it, wrongly, in secret.

**Key terms:** *Thermocouple* — A temperature sensor of two dissimilar conductors joined at a measuring junction, generating a voltage proportional to the temperature difference along it. *Exhaust gas temperature (EGT)* — The temperature of the exhaust gas measured downstream of the turbine, the primary hot-section limit and health parameter. *Interstage turbine temperature (ITT)* — Turbine temperature measured between turbine stages, used as the limiting temperature on many turboprops and turboshafts. *Cold-junction compensation* — Correction of a thermocouple reading for the temperature at the circuit's reference junction. *Cylinder head temperature (CHT)* — The temperature of a piston engine's cylinder head, measured by thermocouple or resistance probe, indicating cooling and mixture health.


---

## Lesson 6.2 — Speed and Thrust Indication: N1, N2, EPR

Speed is the engine's pulse, and it is sensed magnetically. A **tachometer system** counts passing teeth: a **pulse probe** — a variable-reluctance sensor — sits over a phonic wheel or the compressor blades themselves, generating a pulse for each tooth, and the frequency of that pulse train *is* the speed, expressed as a percentage of a datum: **N1** for the low-pressure spool and fan, **N2** for the high-pressure spool, N3 on three-spool engines. Older systems used a tachometer generator — a small engine-driven alternator whose output frequency and voltage follow speed — feeding a synchronous indicator; the principle survives in the frequency-based logic of the modern digital chain, where the EEC counts pulses and publishes speed to the displays.

Thrust itself cannot be weighed in flight, so it is indicated by proxy. On the turbofan the proxy is usually **N1** — fan speed tracks thrust closely. On other engines it is **engine pressure ratio (EPR)**: the ratio of **engine turbine discharge pressure** (or jet pipe pressure) to intake pressure, sensed by two pressure transmitters and computed in the indicator or EEC. EPR reads the engine's own pressure bookkeeping — what the jet pipe holds against what the intake offered — and it is set, limited and cross-checked as a thrust number in its own right on the types that use it.

<img src="/figures/originals/engine-pressure-fig10-72-easa-m14-6-2.jpg" alt="Engine pressure ratio indications" width="720" loading="lazy" decoding="async">

*Figure — Engine pressure ratio indications — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-72 (U.S. Government work, public domain).*


**On the ramp:** a speed indication fault is a frequency fault until proven otherwise: probe gap, harness screening and connector condition are the suspects, in that order, before any LRU is condemned.

**Key terms:** *N1* — The rotational speed of the low-pressure spool and fan, expressed as a percentage of its reference value; the usual thrust-setting parameter on turbofans. *N2* — The rotational speed of the high-pressure (core) spool, expressed as a percentage of its reference value. *Pulse probe (speed sensor)* — A magnetic sensor generating a pulse for each passing tooth or blade, whose frequency is proportional to rotational speed. *Engine pressure ratio (EPR)* — The ratio of turbine discharge (jet pipe) pressure to intake pressure, used as a thrust indication on engines so equipped. *Tachometer generator* — An engine-driven generator whose output frequency is proportional to shaft speed, used in classic tachometer systems.


---

## Lesson 6.3 — Pressures, Flows and Torque: Oil, Fuel, Manifold Pressure

The supporting parameters each have their sensor, and the syllabus lists them as one family. **Oil pressure and temperature**: pressure by a transmitter — a variable-resistance or capacitive element in a bridge, or a direct-reading Bourdon gauge on light aircraft — temperature by a resistance bulb whose changing resistance the indicator reads. **Fuel pressure, temperature and flow**: flow is the worked example — a transmitter in the fuel line, classically an impeller or turbine whose rotation is sensed and converted to a flow rate, integrated by the system into fuel used. Each of these indications guards a limit the engine control also watches; a disagreement between the cockpit indication and the EEC's own value is itself a diagnosis, pointing at the sensor or circuit that one chain has and the other has not.

<img src="/figures/originals/psig-fuel-fig5-34-easa-m14-6-3.jpg" alt="Psig read on a fuel pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Psig read on a fuel pressure gauge — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-34 (U.S. Government work, public domain).*


Two parameters belong to the shaft and piston worlds. **Manifold pressure** on the piston engine is a simple aneroid gauge reading induction pressure against a sealed vacuum reference — the power gauge of 14.1(c), electrical only in its lighting. **Engine torque** on turboprops and turboshafts is measured where the power leaves: **torquemeters** read the twist of a shaft under load — by phase displacement between two toothed wheels, or by the pressure of oil metered to resist the reaction torque of the reduction gearbox — and display it as percentage torque or shaft horsepower, the primary power indication of the propeller and rotor worlds.

<img src="/figures/originals/turbofan-torsion-fig5-21-easa-m14-6-3.jpg" alt="Turbofan engine, torque creating torsion in the shaft" width="720" loading="lazy" decoding="async">

*Figure — Turbofan engine, torque creating torsion in the shaft — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-21 (U.S. Government work, public domain).*


<img src="/figures/originals/piston-engine-fig5-6-easa-m14-6-3.jpg" alt="Piston engine and torque" width="720" loading="lazy" decoding="async">

*Figure — Piston engine and torque — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-6 (U.S. Government work, public domain).*


<img src="/figures/originals/manifold-pressure-fig10-37-easa-m14-6-3.jpg" alt="Manifold pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Manifold pressure gauge — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-37 (U.S. Government work, public domain).*


<img src="/figures/originals/manifold-pressure-fig5-35-easa-m14-6-3.jpg" alt="Manifold pressure gauge indicating absolute pressure" width="720" loading="lazy" decoding="async">

*Figure — Manifold pressure gauge indicating absolute pressure — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-35 (U.S. Government work, public domain).*


**On the ramp:** torque and manifold pressure are the power gauges of their worlds, as N1 is of the fan's. Know which parameter a type sets power by, and you know which indication failure grounds it.

**Key terms:** *Fuel flow transmitter* — A sensor in the fuel feed line that converts fuel flow into an electrical signal for indication and totalising. *Manifold pressure gauge* — An aneroid instrument indicating induction manifold pressure, the piston engine's primary power reference. *Torquemeter* — A system measuring shaft torque — by shaft twist (phase displacement) or gearbox reaction oil pressure — for power indication. *Resistance bulb* — A temperature sensor whose electrical resistance changes predictably with temperature, used for oil and coolant temperature. *Pressure transmitter* — A sensor converting fluid pressure into an electrical signal, by variable resistance, capacitance or strain effect.


---

## Lesson 6.4 — Vibration, Nacelle Temperature and the Electronic Displays

**Vibration measurement** is the engine's stethoscope made permanent. Accelerometers — piezoelectric sensors bolted at the bearing housings and fan frame — produce signals proportional to vibration velocity or displacement at each spool's frequency; the monitoring unit separates the N1 and N2 components, displays them in the cockpit in units the type defines, and trends them ashore. A rising fan vibration after a bird strike, a core vibration creeping over months: the system exists to make both visible before metal makes them audible. **Nacelle temperature monitoring** — fire and overheat detection around the engine and its bleed ducts — belongs to the same watching brief, as do the temperature and pressure warnings integrated with it.

All of it converges on the **engine instrument displays**: the analogue dials of the classic panel, and their electronic successors — the engine pages of **EICAS and ECAM**, where primary parameters stand permanently displayed and secondary ones appear by selection or by need, colour-coded green, amber and red against their limits, with exceedances captured automatically for maintenance. The B2's maintenance share is the whole chain this module has walked: sensor, harness, signal conditioning, display. An indication fault is located by asking, in order, whether the engine, the sensor, the wiring or the display is the liar — and this module's systems knowledge is what makes that question answerable.

**On the ramp:** vibration trending is the clearest case for the defence of this whole sub-module: the indication system does not merely report the engine, it predicts it. Read the trend before the trend becomes a removal.

**Key terms:** *Vibration monitoring* — The continuous measurement, display and trending of engine vibration by accelerometers and a monitoring unit, separated by spool. *Accelerometer (engine)* — A piezoelectric sensor converting mechanical vibration at its mounting into a proportional electrical signal. *EICAS/ECAM* — The electronic engine-indicating and crew-alerting display systems (Boeing/Airbus philosophies) presenting engine parameters and warnings. *Exceedance* — An excursion of a parameter beyond a limit, captured by the monitoring system with its value and duration for maintenance action. *Nacelle temperature monitoring* — Detection of overheat and fire conditions in the engine nacelle and around hot-air ducts.

**Licence bridge:** sub-module **14.2 Electric/electronic engine indication systems** is examined at **Level 2** for **Category B2** (general knowledge, applicable — the level of this module of the course). The Module 14 examination, under Appendix II to Part-66, is **32 multiple-choice questions in 40 minutes** at a pass mark of **75 percent**, with **no essay questions**. Module 14 exists only in the Category B2 track. The Module 14 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 6 Glossary

| Term | Meaning |
|---|---|
| Thermocouple | A temperature sensor of two dissimilar conductors joined at a measuring junction, generating a voltage proportional to the temperature difference along it. |
| Exhaust gas temperature (EGT) | The temperature of the exhaust gas measured downstream of the turbine, the primary hot-section limit and health parameter. |
| Interstage turbine temperature (ITT) | Turbine temperature measured between turbine stages, used as the limiting temperature on many turboprops and turboshafts. |
| Cold-junction compensation | Correction of a thermocouple reading for the temperature at the circuit's reference junction. |
| Cylinder head temperature (CHT) | The temperature of a piston engine's cylinder head, measured by thermocouple or resistance probe, indicating cooling and mixture health. |
| N1 | The rotational speed of the low-pressure spool and fan, expressed as a percentage of its reference value; the usual thrust-setting parameter on turbofans. |
| N2 | The rotational speed of the high-pressure (core) spool, expressed as a percentage of its reference value. |
| Pulse probe (speed sensor) | A magnetic sensor generating a pulse for each passing tooth or blade, whose frequency is proportional to rotational speed. |
| Engine pressure ratio (EPR) | The ratio of turbine discharge (jet pipe) pressure to intake pressure, used as a thrust indication on engines so equipped. |
| Tachometer generator | An engine-driven generator whose output frequency is proportional to shaft speed, used in classic tachometer systems. |
| Fuel flow transmitter | A sensor in the fuel feed line that converts fuel flow into an electrical signal for indication and totalising. |
| Manifold pressure gauge | An aneroid instrument indicating induction manifold pressure, the piston engine's primary power reference. |
| Torquemeter | A system measuring shaft torque — by shaft twist (phase displacement) or gearbox reaction oil pressure — for power indication. |
| Resistance bulb | A temperature sensor whose electrical resistance changes predictably with temperature, used for oil and coolant temperature. |
| Pressure transmitter | A sensor converting fluid pressure into an electrical signal, by variable resistance, capacitance or strain effect. |
| Vibration monitoring | The continuous measurement, display and trending of engine vibration by accelerometers and a monitoring unit, separated by spool. |
| Accelerometer (engine) | A piezoelectric sensor converting mechanical vibration at its mounting into a proportional electrical signal. |
| EICAS/ECAM | The electronic engine-indicating and crew-alerting display systems (Boeing/Airbus philosophies) presenting engine parameters and warnings. |
| Exceedance | An excursion of a parameter beyond a limit, captured by the monitoring system with its value and duration for maintenance action. |
| Nacelle temperature monitoring | Detection of overheat and fire conditions in the engine nacelle and around hot-air ducts. |
