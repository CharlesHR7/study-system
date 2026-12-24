# EASA One · Module 8 — Module 01: 8.1 Physics of the Atmosphere

*Sub-module 8.1 sets the stage: the atmosphere as a physical fluid — its pressure, temperature and density — and the standard atmosphere against which every performance figure is measured.*

---

## Lesson 1.1 — The Atmosphere: The Ocean of Air

An aircraft flies in a fluid. The **atmosphere** is a layer of gas — roughly 78 percent nitrogen, 21 percent oxygen and 1 percent everything else — held to the Earth by gravity, densest at the surface and thinning with altitude until it fades into space. Almost all flying happens in its lowest layer, the **troposphere**, where weather lives and temperature falls with height; above it, from about 11 km in the standard model, lies the **stratosphere**, where temperature stops falling. The tropopause between them is not a ceiling but a change of behaviour — and it sits lower over the poles and higher over the equator.

Three properties of this fluid decide almost everything in aerodynamics: **pressure** (the weight of the air above, pressing in all directions), **temperature** (how energetically its molecules move) and **density** — mass per unit volume, the property the wing actually feels. They are chained together by the gas law: warm air expands and thins, cold air contracts and thickens, and squeezing air (pressure) packs more mass into the same volume. Humidity plays too: water vapour is lighter than dry air, so humid air is slightly less dense — a small effect that matters on hot, wet days at heavy weights.

**On the ramp:** density is why the same aeroplane is a different aeroplane in Denver in July and in Winnipeg in January: same machine, same weight — different air. Performance complaints are often just physics arriving on schedule.

**Key terms:** *Atmosphere* — The layer of gases surrounding the Earth, in which all conventional flight takes place. *Troposphere* — The lowest layer of the atmosphere, containing most weather, in which temperature decreases with altitude. *Density* — The mass of air per unit volume (kg/m³); the atmospheric property that most directly scales aerodynamic forces. *Tropopause* — The boundary between troposphere and stratosphere, at about 11 km (36,089 ft) in the ISA, above which temperature stays constant.

---

## Lesson 1.2 — Pressure, Temperature, Density: The Three Variables

**Pressure** at a point is the weight of the column of air above it, so it falls as you climb — fast at first (about 1 hPa per 27–30 ft near sea level), ever more slowly as the air above thins. **Temperature** falls too, in the troposphere, at roughly 2 °C per 1,000 ft. **Density** falls fastest of all, because it is hit twice: less pressure squeezing and — partially offsetting — colder air. By 18,000 ft the density is about half its sea-level value; by 40,000 ft, about a quarter. Every aerodynamic force is proportional to density, so these are not meteorological curiosities: they are the coefficients of flight.

<img src="/figures/originals/extinguisher-pressure-fig9-18-easa-m8-1-2.jpg" alt="Fire extinguisher container pressure-temperature chart" width="720" loading="lazy" decoding="async">

*Figure — Fire extinguisher container pressure-temperature chart — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 9-18 (U.S. Government work, public domain).*


<img src="/figures/originals/bourdon-tube-fig10-10-easa-m8-1-2.jpg" alt="The Bourdon tube mechanism can be used to measure pressure or temperature…" width="720" loading="lazy" decoding="async">

*Figure — The Bourdon tube mechanism can be used to measure pressure or temperature… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-10 (U.S. Government work, public domain).*


Because the three variables move together, aviation works with two derived altitudes. **Pressure altitude** is the altitude in the standard atmosphere that has your actual pressure — what an altimeter set to 1013.25 hPa reads. **Density altitude** is the altitude in the standard atmosphere that has your actual density — pressure altitude corrected for temperature. Density altitude is the honest one for performance: on a hot day it can be thousands of feet above the airfield's elevation, and the aeroplane performs as if it were there — longer take-off, weaker climb, higher true speeds for the same indicated speed.

**On the ramp:** an altimeter is a pressure gauge with altitude written on the dial. When you test one, you are calibrating a barometer — treat its readings as pressure statements, not as geography.

**Key terms:** *Pressure altitude* — The altitude in the ISA corresponding to the ambient pressure; indicated altitude with 1013.25 hPa set. *Density altitude* — Pressure altitude corrected for non-standard temperature: the ISA altitude having the actual air density; the altitude the aircraft 'feels' for performance. *Static pressure* — The pressure of the undisturbed air at a point — the pressure a static port senses, used by altimeters and airspeed indicators. *Gas law (density relation)* — Density rises with pressure and falls with temperature: ρ = p / (R·T) for air — the chain linking the three variables.


---

## Lesson 1.3 — The International Standard Atmosphere

Real air never sits still long enough to write a flight manual against, so aviation invented a reference: the **International Standard Atmosphere (ISA)** — a fixed model of how pressure, temperature and density vary with altitude, defined in the AMC1 topic for 8.1 in one line: 'International Standard Atmosphere (ISA), application to aerodynamics'. Its sea-level values are the numbers to know cold: **temperature 15 °C, pressure 1013.25 hPa, density 1.225 kg/m³**. Above sea level, temperature lapses at **6.5 °C per 1,000 m** (about 1.98 °C per 1,000 ft) up to the tropopause at **11 km**, where it reaches **−56.5 °C** and then stays constant to 20 km.

Everything calibrated or guaranteed in aviation is calibrated or guaranteed against this model. Airspeed indicators and altimeters are built to ISA relationships; engine ratings are quoted at ISA sea level; performance charts start from ISA and correct by the day's deviation ('ISA+15' means 15 degrees warmer than standard at that altitude — and therefore thinner air and worse performance). When a chart says an aeroplane climbs at 2,000 ft/min, it means: in ISA. The day you fly it, the atmosphere will have its own opinion, and the deviation from ISA is the size of the disagreement.

**On the ramp:** memorise the ISA anchor points as a set — 15 °C, 1013.25 hPa, 1.225 kg/m³, lapse 6.5 °C/km, tropopause 11 km at −56.5 °C. Examination questions and performance work both start from these five numbers.

**Key terms:** *International Standard Atmosphere (ISA)* — The standard model atmosphere: sea level 15 °C, 1013.25 hPa, 1.225 kg/m³; temperature lapse 6.5 °C per 1,000 m to 11 km, then constant at −56.5 °C. *Lapse rate* — The rate at which temperature decreases with altitude — 6.5 °C per 1,000 m in the ISA troposphere. *ISA deviation* — The difference between the actual temperature and the ISA temperature at a given altitude, quoted as e.g. ISA+10 or ISA−5. *Mean sea level (MSL)* — The reference surface from which ISA altitudes and aviation heights are measured.

---

## Lesson 1.4 — ISA Applied: Density Altitude and Performance

Apply the standard and the applications follow. **Take-off and climb** live on density: lift at a given speed, engine thrust (a jet breathes mass, a propeller bites it, a piston engine inhales it) and propeller efficiency all scale with the air's density, so high, hot and humid — the three H's — is the worst combination an aeroplane meets, each one thinning the air further. **True airspeed** grows away from indicated airspeed as density falls: at 40,000 ft the same indicated speed is roughly twice the true speed, because the wing and the pitot both feel dynamic pressure, not velocity.

<img src="/figures/originals/true-airspeed-fig10-43-easa-m8-1-4.jpg" alt="An analog true airspeed indicator. The pilot manually aligns the outside air temperature with the pressure altitude scale, resulting in an indication of true airspeed" width="720" loading="lazy" decoding="async">

*Figure — An analog true airspeed indicator. The pilot manually aligns the outside air temperature with the pressure altitude scale, resulting in an indication of true airspeed — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-43 (U.S. Government work, public domain).*


**Application to aerodynamics** — the official phrase — also means the instruments: the altimeter's ISA gearing is why a cold day makes true altitude lower than indicated (the air column contracts, pressure levels crowd together — 'from high to low, look out below' applies to temperature as well as pressure). And it means the maintainer's test equipment: air data test sets simulate pressure altitudes, and every leak check and calibration you sign is a statement that the aircraft's picture of the atmosphere matches the standard the instruments were built on.

**Licence bridge:** this module teaches **sub-module 8.1, Physics of the Atmosphere**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 8 examination, under Appendix II, is identical for every category: **24 multiple-choice questions in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 8 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** before a performance-related defect investigation, write down the day's pressure, temperature and elevation and compute the density altitude. Half of 'the aircraft underperformed' is the atmosphere performing exactly as modelled.

**Key terms:** *Dynamic pressure (q)* — ½ρV² — the pressure equivalent of motion through air; the quantity pitot systems measure and aerodynamic forces scale with. *Indicated airspeed (IAS)* — Airspeed read from an instrument calibrated to ISA sea-level density, uncorrected for position and compressibility errors. *True airspeed (TAS)* — The aircraft's actual speed through the air mass; exceeds IAS as density falls with altitude. *High, hot and humid* — The three conditions that each reduce air density and therefore aircraft performance.


---

## Module 1 Glossary

| Term | Meaning |
|---|---|
| Atmosphere | The layer of gases surrounding the Earth, in which all conventional flight takes place. |
| Troposphere | The lowest layer of the atmosphere, containing most weather, in which temperature decreases with altitude. |
| Density | The mass of air per unit volume (kg/m³); the atmospheric property that most directly scales aerodynamic forces. |
| Tropopause | The boundary between troposphere and stratosphere, at about 11 km (36,089 ft) in the ISA, above which temperature stays constant. |
| Pressure altitude | The altitude in the ISA corresponding to the ambient pressure; indicated altitude with 1013.25 hPa set. |
| Density altitude | Pressure altitude corrected for non-standard temperature: the ISA altitude having the actual air density; the altitude the aircraft 'feels' for performance. |
| Static pressure | The pressure of the undisturbed air at a point — the pressure a static port senses, used by altimeters and airspeed indicators. |
| Gas law (density relation) | Density rises with pressure and falls with temperature: ρ = p / (R·T) for air — the chain linking the three variables. |
| International Standard Atmosphere (ISA) | The standard model atmosphere: sea level 15 °C, 1013.25 hPa, 1.225 kg/m³; temperature lapse 6.5 °C per 1,000 m to 11 km, then constant at −56.5 °C. |
| Lapse rate | The rate at which temperature decreases with altitude — 6.5 °C per 1,000 m in the ISA troposphere. |
| ISA deviation | The difference between the actual temperature and the ISA temperature at a given altitude, quoted as e.g. ISA+10 or ISA−5. |
| Mean sea level (MSL) | The reference surface from which ISA altitudes and aviation heights are measured. |
| Dynamic pressure (q) | ½ρV² — the pressure equivalent of motion through air; the quantity pitot systems measure and aerodynamic forces scale with. |
| Indicated airspeed (IAS) | Airspeed read from an instrument calibrated to ISA sea-level density, uncorrected for position and compressibility errors. |
| True airspeed (TAS) | The aircraft's actual speed through the air mass; exceeds IAS as density falls with altitude. |
| High, hot and humid | The three conditions that each reduce air density and therefore aircraft performance. |
