# EASA One · Module 15 — Module 2: 15.2 Engine Performance

*This module teaches 15.2 Engine Performance of the current Part-66 Module 15 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 2.1 — Gross Thrust, Net Thrust and the Choked Nozzle

**Gross thrust** is the force produced by the exhaust jet alone, measured as if the engine were stationary in still air: mass flow multiplied by jet velocity. But an engine in flight is swallowing moving air, and bringing that air aboard costs momentum — the ram drag. **Net thrust**, the force actually available to propel the aircraft, is gross thrust minus ram drag: mass flow multiplied by the *change* of velocity, jet velocity minus flight velocity. This is why the same engine produces its greatest thrust standing still and less as the aircraft accelerates, even though the jet itself has not weakened.

When the pressure ratio across the exhaust nozzle is high enough, the flow at the nozzle throat reaches the speed of sound and can go no faster there — the nozzle is **choked**. A choked nozzle adds a pressure-thrust term, because the gas leaves the nozzle at a pressure above atmospheric and the pressure acting on the exit area produces additional force. **Thrust distribution** accounts for where the total force is actually generated along the engine — on compressor faces, turbine faces, ducts and nozzle — and **resultant thrust** is the single forward force all those contributions sum to.

**On the ramp:** net thrust is why take-off performance falls away on a fast roll and why engine test figures are always quoted with the conditions — static, or at a stated flight speed and altitude.

**Key terms:** *Gross thrust* — The thrust produced by the exhaust jet alone, before the momentum cost of the incoming air is deducted. *Net thrust* — Gross thrust minus ram drag — the force actually available to propel the aircraft in flight. *Ram drag* — The momentum penalty of bringing the incoming air aboard: mass flow multiplied by flight velocity. *Choked nozzle* — An exhaust nozzle whose throat flow has reached sonic velocity, so mass flow no longer rises with pressure ratio and a pressure-thrust term appears. *Thrust distribution* — The accounting of how the total thrust is generated on the engine's internal faces, ducts and nozzle.

---

## Lesson 2.2 — Thrust Horsepower, Equivalent Shaft Horsepower and SFC

Jet thrust only becomes power when the aircraft moves: **thrust horsepower** is net thrust multiplied by flight velocity — which is why a static engine, however mighty its thrust, develops zero thrust horsepower standing on the brakes. For shaft engines the currency is shaft horsepower measured at the output shaft; for the turboprop, which produces shaft power *and* a small jet thrust, the two are combined as **equivalent shaft horsepower (ESHP)** — shaft horsepower plus the jet thrust converted to an equivalent power at a stated flight speed.

**Specific fuel consumption (SFC)** prices all of this: fuel flow divided by the thrust (or power) produced. For jets it is quoted per unit of thrust, for shaft engines per unit of power, and in both cases lower is better and it varies with operating point — rising with altitude conditions and temperature in ways the performance charts capture. SFC is the number by which engines of different sizes and types can be honestly compared for economy.

**On the ramp:** an engine whose SFC has crept up for the same thrust is an engine asking for attention — rising fuel flow at constant rating is one of the oldest trend warnings there is.

**Key terms:** *Thrust horsepower* — Net thrust multiplied by flight velocity — the propulsive power of a jet engine in flight. *Equivalent shaft horsepower (ESHP)* — The turboprop's combined output: shaft horsepower plus its jet thrust expressed as an equivalent power. *Specific fuel consumption (SFC)* — The fuel flow required to produce a unit of thrust (or power) for one hour; the standard measure of engine economy. *Shaft horsepower* — Power measured at an engine's output shaft, the output currency of turboshaft and turboprop engines. *Fuel flow* — The rate at which fuel is delivered to the engine, by mass or volume per hour.

---

## Lesson 2.3 — Efficiencies, Bypass Ratio and Engine Pressure Ratio

Three efficiencies divide the engine's losses between them. **Thermal efficiency** asks how much of the fuel's energy becomes kinetic energy of the gas stream — it rises with compressor pressure ratio and turbine inlet temperature. **Propulsive efficiency** asks how much of that kinetic energy becomes useful propulsive work — it is highest when the jet velocity is only a little above flight velocity, which is the whole argument for the high-bypass fan: accelerate more air, less. **Overall efficiency** is the product of the two, and it is what SFC ultimately measures.

Two ratios summarise an engine's design. The **bypass ratio** — bypass flow divided by core flow — runs from zero in a pure turbojet to ten or more in a modern fan. The **engine pressure ratio (EPR)**, in its performance sense, compares total pressure at the exhaust with total pressure at the inlet: a measure of the whole engine's pressure work, and — on engines so fitted — the cockpit's primary thrust-setting parameter, studied again in sub-module 15.14. Behind both ratios sit the **pressure, temperature and velocity of the gas flow** at each station of the engine, the station-by-station picture every performance calculation uses.

<img src="/figures/originals/engine-pressure-fig10-72-easa-m15-2-3.jpg" alt="Engine pressure ratio indications" width="720" loading="lazy" decoding="async">

*Figure — Engine pressure ratio indications — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-72 (U.S. Government work, public domain).*


**On the ramp:** the station picture is what your probes measure — P and T at defined points. A performance shift is a station value that moved; know the stations and the trend plot reads itself.

**Key terms:** *Thermal efficiency* — The proportion of the fuel's energy converted into kinetic energy of the gas stream. *Propulsive efficiency* — The proportion of the gas stream's kinetic energy converted into useful propulsive work; highest when jet velocity is close to flight velocity. *Engine pressure ratio (EPR)* — The ratio of total pressure at the turbine exhaust to total pressure at the engine inlet, used as a thrust-setting parameter on engines so fitted. *Overall efficiency* — The product of thermal and propulsive efficiency — the proportion of fuel energy that becomes propulsive work. *Gas station* — A defined measurement plane in the engine (inlet, compressor delivery, turbine exhaust and so on) at which pressure, temperature and velocity are stated.


---

## Lesson 2.4 — Ratings, Flat Rating and the Influence of Speed, Altitude and Heat

An engine's **ratings** are its certified operating points — take-off, maximum continuous, maximum climb and so on — each with limits on speed, temperature and time. **Static thrust** is the take-off rating measured at zero flight speed, the headline figure of the data sheet. In flight, thrust falls with **altitude**, because the thinner air reduces mass flow; it falls as flight **speed** rises, because net thrust is the *change* of velocity; and it falls in a **hot climate**, because hot inlet air is less dense and because the turbine temperature limit is reached at a lower power.

To keep take-off performance predictable, engines are **flat rated**: the control holds the rated thrust constant as ambient temperature rises, by running the engine below its thermodynamic capability on cool days, until the corner point where the temperature limit takes over and thrust must fall with further heat. Flat rating is why the same aircraft lifts the same weight on a cool morning and a warm one — and why, past the corner, it suddenly cannot. **Limitations** — the red lines on temperature, speed and time at rating — are the legal edge of all of this, and exceeding them is an exceedance to be recorded and acted on, never a matter of judgement.

**On the ramp:** a hot-and-high departure that underperforms is usually physics, not a defect: check the flat-rating corner and the day's temperature before you open a cowling looking for a fault that is not there.

**Key terms:** *Flat rating* — Rating an engine so its control delivers constant rated thrust up to a corner temperature, by holding it below its thermodynamic capability in cooler conditions. *Static thrust* — The thrust produced at a rating with the engine stationary in still air. *Take-off rating* — The highest certified thrust or power rating, time-limited, used for take-off. *Corner point* — The ambient temperature at which a flat-rated engine reaches its temperature limit and thrust begins to fall with further heat. *Exceedance* — Operation beyond a certified limit of temperature, speed or time at rating, requiring recording and the manufacturer's prescribed action.

**Licence bridge:** sub-module **15.2 Engine Performance** is **not required for Category A** and is examined at **Level 2** for **Category B1 (B1.1/B1.3)** (general knowledge, applicable in practice — the level of this module of the course for B1 candidates). The Module 15 examinations, under Appendix II to Part-66, are **Category A — 60 multiple-choice questions in 75 minutes** and **Category B1 — 92 multiple-choice questions in 115 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 15 exists only in the Category A and Category B1 tracks. The Module 15 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 2 Glossary

| Term | Meaning |
|---|---|
| Gross thrust | The thrust produced by the exhaust jet alone, before the momentum cost of the incoming air is deducted. |
| Net thrust | Gross thrust minus ram drag — the force actually available to propel the aircraft in flight. |
| Ram drag | The momentum penalty of bringing the incoming air aboard: mass flow multiplied by flight velocity. |
| Choked nozzle | An exhaust nozzle whose throat flow has reached sonic velocity, so mass flow no longer rises with pressure ratio and a pressure-thrust term appears. |
| Thrust distribution | The accounting of how the total thrust is generated on the engine's internal faces, ducts and nozzle. |
| Thrust horsepower | Net thrust multiplied by flight velocity — the propulsive power of a jet engine in flight. |
| Equivalent shaft horsepower (ESHP) | The turboprop's combined output: shaft horsepower plus its jet thrust expressed as an equivalent power. |
| Specific fuel consumption (SFC) | The fuel flow required to produce a unit of thrust (or power) for one hour; the standard measure of engine economy. |
| Shaft horsepower | Power measured at an engine's output shaft, the output currency of turboshaft and turboprop engines. |
| Fuel flow | The rate at which fuel is delivered to the engine, by mass or volume per hour. |
| Thermal efficiency | The proportion of the fuel's energy converted into kinetic energy of the gas stream. |
| Propulsive efficiency | The proportion of the gas stream's kinetic energy converted into useful propulsive work; highest when jet velocity is close to flight velocity. |
| Engine pressure ratio (EPR) | The ratio of total pressure at the turbine exhaust to total pressure at the engine inlet, used as a thrust-setting parameter on engines so fitted. |
| Overall efficiency | The product of thermal and propulsive efficiency — the proportion of fuel energy that becomes propulsive work. |
| Gas station | A defined measurement plane in the engine (inlet, compressor delivery, turbine exhaust and so on) at which pressure, temperature and velocity are stated. |
| Flat rating | Rating an engine so its control delivers constant rated thrust up to a corner temperature, by holding it below its thermodynamic capability in cooler conditions. |
| Static thrust | The thrust produced at a rating with the engine stationary in still air. |
| Take-off rating | The highest certified thrust or power rating, time-limited, used for take-off. |
| Corner point | The ambient temperature at which a flat-rated engine reaches its temperature limit and thrust begins to fall with further heat. |
| Exceedance | Operation beyond a certified limit of temperature, speed or time at rating, requiring recording and the manufacturer's prescribed action. |
