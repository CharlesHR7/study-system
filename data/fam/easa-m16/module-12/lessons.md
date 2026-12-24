# EASA One · Module 16 — Module 12: 16.10 Engine Indication Systems

*This module teaches 16.10 Engine Indication Systems of the current Part-66 Module 16 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 12.1 — Engine Speed: Tachometers Mechanical and Electronic

The **tachometer** reports crankshaft speed — the piston engine's primary control variable, since the fixed-pitch propeller makes rpm the power gauge and the variable-pitch installation still limits by it. Mechanical tachometers are driven by a flexible cable from the accessory case, turning a magnetic drag cup against a hairspring; electronic tachometers count ignition or alternator pulses, or read a dedicated sensor, and drive a stepper or digital display. Dual-needle and recording variants exist, but the syllabus's point is the chain: drive, transmission, indication — each with its failure.

Tachometer honesty matters beyond the cockpit: engine life is counted in hours derived from it, limits are observed by it, and the magneto check's rpm drop is read on it. A cable that whips, a drive that slips or a sensor that miscounts falsifies all three. Where a **tachometer generator** or pulse system is fitted, its calibration is a maintenance item, checked against a calibrated reference at inspection.

**On the ramp:** an inaccurate tachometer corrupts limits, life records and diagnosis at once — it is an instrument of the engine, not of the panel's decoration.

**Key terms:** *Tachometer* — The instrument indicating engine crankshaft speed in revolutions per minute. *Mechanical tachometer* — A cable-driven tachometer using magnetic drag on a cup against a hairspring to position the needle. *Electronic tachometer* — A tachometer counting electrical pulses from ignition, alternator or a sensor to derive rpm. *Tachometer drive* — The geared take-off, usually on the accessory case, driving the tachometer cable or generator. *RPM drop (mag check)* — The speed fall observed when one magneto is switched off, read on the tachometer and compared with limits.

---

## Lesson 12.2 — Temperatures: CHT, Coolant and EGT

Three temperatures watch three different things. **Cylinder head temperature** reads the head metal itself, from a thermocouple bayonet or gasket sensor under a plug — usually on the cylinder expected hottest — and judges the cooling system's work. **Coolant temperature**, on liquid-cooled engines, reads the coolant leaving the engine and judges the liquid circuit. **Exhaust gas temperature** reads the gas stream at one or more cylinders through a fast thermocouple probe, and its real use is mixture: leaned toward peak EGT and set rich or lean of it by the book, it is the leaning instrument of the fleet.

<img src="/figures/originals/valve-guide-fig1-21-easa-m16-12-2.jpg" alt="View of valve guide installed on a cylinder head" width="720" loading="lazy" decoding="async">

*Figure — View of valve guide installed on a cylinder head — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-21 (U.S. Government work, public domain).*


<img src="/figures/originals/cylinder-head-fig6-57-easa-m16-12-2.jpg" alt="Cylinder head baffle and deflector system" width="720" loading="lazy" decoding="async">

*Figure — Cylinder head baffle and deflector system — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 6-57 (U.S. Government work, public domain).*


<img src="/figures/originals/cylinder-head-fig10-39-easa-m16-12-2.jpg" alt="Cylinder head temperature gauge" width="720" loading="lazy" decoding="async">

*Figure — Cylinder head temperature gauge — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-39 (U.S. Government work, public domain).*


<img src="/figures/originals/cylinder-head-fig1-18-easa-m16-12-2.jpg" alt="The aluminum head and steel barrel of a cylinder" width="720" loading="lazy" decoding="async">

*Figure — The aluminum head and steel barrel of a cylinder — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-18 (U.S. Government work, public domain).*


The distinctions are the examinable core: CHT is slow and structural — it limits how hard you may work the cooling; EGT is fast and chemical — it reports combustion within seconds. A full **engine monitoring system** gathering every cylinder's EGT and CHT turns these single gauges into per-cylinder diagnosis — the rough engine's guilty cylinder names itself by its traces, as Lesson 14.2 will use.

**On the ramp:** CHT tells you about the metal's afternoon; EGT tells you about the last five seconds of combustion — never ask one to do the other's job.

**Key terms:** *Cylinder head temperature (CHT) gauge* — The instrument reading head metal temperature from a thermocouple, judging cooling health. *Exhaust gas temperature (EGT) gauge* — The instrument reading exhaust gas temperature, used primarily for mixture leaning and per-cylinder diagnosis. *Peak EGT* — The highest EGT reached as mixture is leaned, the reference point for setting rich-of-peak or lean-of-peak operation. *Thermocouple* — A junction of dissimilar metals producing a voltage proportional to temperature, the sensor of CHT and EGT systems. *Engine monitor* — An electronic system displaying and recording all cylinders' EGT and CHT and other parameters for diagnosis and trend.


---

## Lesson 12.3 — Oil Pressure and Temperature; Fuel Pressure and Flow

Oil indication repeats Module 15's grammar in miniature. **Oil pressure** is sensed at the gallery — by a direct Bourdon gauge on simple aircraft or an electrical transmitter on most — and **oil temperature** at the sump or cooler inlet by a resistance bulb or thermocouple. Together they are the lubrication system's report: pressure without temperature lies on a cold morning, temperature without pressure lies never — it just arrives too late. Limits for both are red lines, not advice.

<img src="/figures/originals/bellows-differential-fig10-12-easa-m16-12-3.jpg" alt="A bellows unit in a differential pressure gauge compares two different pressure values…" width="720" loading="lazy" decoding="async">

*Figure — A bellows unit in a differential pressure gauge compares two different pressure values… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-12 (U.S. Government work, public domain).*


<img src="/figures/originals/differential-pressure-fig5-36-easa-m16-12-3.jpg" alt="Differential pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Differential pressure gauge — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-36 (U.S. Government work, public domain).*


<img src="/figures/originals/analog-oil-fig10-13-easa-m16-12-3.jpg" alt="An analog oil pressure gauge is driven by a Bourdon tube…" width="720" loading="lazy" decoding="async">

*Figure — An analog oil pressure gauge is driven by a Bourdon tube… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-13 (U.S. Government work, public domain).*


**Fuel pressure** guards the metering system's supply — critical on injected engines, where pump pressure drives the servo, and monitored on carburetted engines with engine-driven pumps. **Fuel flow**, on injected engines, is read from divider pressure calibrated as flow (Lesson 5.2's paradox included); on FADEC diesels it is computed and displayed digitally. The four indications together — oil P, oil T, fuel P, fuel flow — are the systems-health panel of the piston engine, and their cross-reading is a diagnostic method in itself.

<img src="/figures/originals/analog-fuel-fig10-17-easa-m16-12-3.jpg" alt="A typical analog fuel pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — A typical analog fuel pressure gauge — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-17 (U.S. Government work, public domain).*


<img src="/figures/originals/psig-fuel-fig5-34-easa-m16-12-3.jpg" alt="Psig read on a fuel pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Psig read on a fuel pressure gauge — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-34 (U.S. Government work, public domain).*


**On the ramp:** read oil pressure and temperature as a sentence, not two words: cold-thick, hot-thin and worn-wide each write a different pair of numbers.

**Key terms:** *Oil pressure gauge* — The instrument indicating gallery oil pressure, by direct Bourdon tube or electrical transmitter. *Oil temperature gauge* — The instrument indicating oil temperature from a resistance bulb or thermocouple at the sump or cooler. *Fuel pressure gauge* — The instrument indicating fuel supply pressure to the carburettor or injection servo. *Fuel flowmeter* — The instrument indicating fuel consumption rate, in injected systems derived from flow-divider pressure. *Transmitter (pressure)* — A sensor converting pressure into an electrical signal for a remote cockpit indicator.


---

## Lesson 12.4 — Manifold Pressure and the Indication System as a Whole

**Manifold pressure** is the boosted and constant-speed engine's power instrument: an absolute-pressure gauge, in inches of mercury, reading the induction manifold through a sensing line. At rest it reads the day's ambient pressure — a free barometer check of its honesty. With a fixed-pitch propeller, rpm alone suffices and manifold pressure is informational; with a constant-speed propeller, rpm is set by the governor and manifold pressure becomes *the* power lever reading, the pair of them defining the engine's operating point against the power chart.

<img src="/figures/originals/analog-oil-fig10-13-easa-m16-12-4.jpg" alt="An analog oil pressure gauge is driven by a Bourdon tube…" width="720" loading="lazy" decoding="async">

*Figure — An analog oil pressure gauge is driven by a Bourdon tube… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-13 (U.S. Government work, public domain).*


<img src="/figures/originals/manifold-pressure-fig5-35-easa-m16-12-4.jpg" alt="Manifold pressure gauge indicating absolute pressure" width="720" loading="lazy" decoding="async">

*Figure — Manifold pressure gauge indicating absolute pressure — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-35 (U.S. Government work, public domain).*


<img src="/figures/originals/manifold-pressure-fig10-37-easa-m16-12-4.jpg" alt="Manifold pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Manifold pressure gauge — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-37 (U.S. Government work, public domain).*


<img src="/figures/originals/atmospheric-pressure-fig5-33-easa-m16-12-4.jpg" alt="Atmospheric pressure as inches of mercury" width="720" loading="lazy" decoding="async">

*Figure — Atmospheric pressure as inches of mercury — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-33 (U.S. Government work, public domain).*


<img src="/figures/originals/atmospheric-pressure-fig5-50-easa-m16-12-4.jpg" alt="Atmospheric pressure as inches of mercury" width="720" loading="lazy" decoding="async">

*Figure — Atmospheric pressure as inches of mercury — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-50 (U.S. Government work, public domain).*


Close the module by seeing the indication system whole: speed, manifold pressure, the three temperatures, oil and fuel pressures and flow — a small panel that reports cycle, cooling, lubrication and feeding at once. Its maintenance is calibration, leak-free sensing lines (a manifold-pressure line full of fuel from a ruptured diaphragm is a classic), secure transmitters and honest limits marking. The examiner's favourite remains the rest check: engine stopped, manifold pressure must read ambient — an instrument caught lying at rest will lie in flight.

**On the ramp:** engine off, the manifold pressure gauge should read the field's pressure: the one indication check that needs no equipment but attention.

**Key terms:** *Manifold pressure gauge* — The absolute-pressure instrument indicating induction manifold pressure in inches of mercury. *Inches of mercury* — The customary unit of manifold pressure indication, referenced to absolute pressure. *Power setting* — The combination of rpm and manifold pressure selected to produce a desired power, taken from the power chart. *Sensing line* — The small pipe carrying the measured pressure from engine to gauge or transmitter; its leaks and blockages falsify indication. *Limits marking* — The coloured arcs and red lines on an instrument dial marking the manufacturer's operating limits.

**Licence bridge:** this module teaches sub-module **16.10 Engine Indication Systems** of Appendix I to Part-66, at **Level 1 for Category A (A2/A4)**, **Level 2 for Category B1 (B1.2/B1.4)** and **Level 2 for Category B3**. The Module 16 examinations, under Appendix II to Part-66, are **Category A — 52 multiple-choice questions in 65 minutes, Category B1 — 76 multiple-choice questions in 95 minutes and Category B3 — 76 multiple-choice questions in 95 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 16 exists only in the Category A, Category B1 and Category B3 tracks (piston subcategories). The Module 16 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 12 Glossary

| Term | Meaning |
|---|---|
| Tachometer | The instrument indicating engine crankshaft speed in revolutions per minute. |
| Mechanical tachometer | A cable-driven tachometer using magnetic drag on a cup against a hairspring to position the needle. |
| Electronic tachometer | A tachometer counting electrical pulses from ignition, alternator or a sensor to derive rpm. |
| Tachometer drive | The geared take-off, usually on the accessory case, driving the tachometer cable or generator. |
| RPM drop (mag check) | The speed fall observed when one magneto is switched off, read on the tachometer and compared with limits. |
| Cylinder head temperature (CHT) gauge | The instrument reading head metal temperature from a thermocouple, judging cooling health. |
| Exhaust gas temperature (EGT) gauge | The instrument reading exhaust gas temperature, used primarily for mixture leaning and per-cylinder diagnosis. |
| Peak EGT | The highest EGT reached as mixture is leaned, the reference point for setting rich-of-peak or lean-of-peak operation. |
| Thermocouple | A junction of dissimilar metals producing a voltage proportional to temperature, the sensor of CHT and EGT systems. |
| Engine monitor | An electronic system displaying and recording all cylinders' EGT and CHT and other parameters for diagnosis and trend. |
| Oil pressure gauge | The instrument indicating gallery oil pressure, by direct Bourdon tube or electrical transmitter. |
| Oil temperature gauge | The instrument indicating oil temperature from a resistance bulb or thermocouple at the sump or cooler. |
| Fuel pressure gauge | The instrument indicating fuel supply pressure to the carburettor or injection servo. |
| Fuel flowmeter | The instrument indicating fuel consumption rate, in injected systems derived from flow-divider pressure. |
| Transmitter (pressure) | A sensor converting pressure into an electrical signal for a remote cockpit indicator. |
| Manifold pressure gauge | The absolute-pressure instrument indicating induction manifold pressure in inches of mercury. |
| Inches of mercury | The customary unit of manifold pressure indication, referenced to absolute pressure. |
| Power setting | The combination of rpm and manifold pressure selected to produce a desired power, taken from the power chart. |
| Sensing line | The small pipe carrying the measured pressure from engine to gauge or transmitter; its leaks and blockages falsify indication. |
| Limits marking | The coloured arcs and red lines on an instrument dial marking the manufacturer's operating limits. |
