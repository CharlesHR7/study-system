# EASA One · Module 2 — Module 07: 2.3 Thermodynamics I — Temperature, Heat and Heat Transfer

*Thermodynamics is physics with the temperature turned on. These lessons cover sub-module 2.3(a) — thermometers and the three temperature scales, a second level-2 island for every category — and the opening of 2.3(b): the definition of heat, heat capacity and specific heat, the three roads heat travels by, and volumetric expansion.*

---

## Lesson 7.1 — Temperature: Thermometers and Temperature Scales — Celsius, Fahrenheit and Kelvin

**Temperature** is the measure of how hot a body is — more precisely, of the average kinetic energy of its particles — and it is measured by a **thermometer**: any device whose own measurable property changes predictably with temperature. The liquid-in-glass thermometer expands its liquid; the resistance thermometer changes its electrical resistance; the **thermocouple** generates a voltage at the junction of two dissimilar metals — the principle inside every EGT and CHT probe, chosen because it survives where glass cannot and needs no power of its own.

Three **scales** divide the thermometer's range, and the syllabus names all three. **Celsius (°C)** fixes 0 at water's freezing point and 100 at its boiling point (at standard pressure). **Fahrenheit (°F)** fixes 32 and 212 at the same two points: °F = °C × 9/5 + 32, and the scales cross at −40, the one temperature that reads the same on both. **Kelvin (K)** is the absolute scale: its zero is **absolute zero**, where particle motion reaches its minimum, and its degree is the Celsius degree — K = °C + 273. Kelvin has no negative numbers and no degree symbol's ambiguity, which is why every gas-law calculation in the next module must be done in it.

<img src="/figures/originals/comparison-of-fig5-31-easa-m2-7-1.jpg" alt="Comparison of temperature scales" width="720" loading="lazy" decoding="async">

*Figure — Comparison of temperature scales — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-31 (U.S. Government work, public domain).*


The discipline is conversion without hesitation: a manual in Fahrenheit, a gauge in Celsius, a formula demanding Kelvin. Convert at the reading, in writing, and sanity-check against the anchors — water freezes at 0 °C = 32 °F = 273 K; a hot ramp day is 35 °C ≈ 95 °F; cruise air at altitude is near −55 °C. The technician who carries the anchors catches the conversion that went the wrong way before it reaches the aircraft.

**On the ramp:** the −40 crossover is your pocket check: below it Fahrenheit reads lower than Celsius, above it higher. And any gas-law answer computed in Celsius is wrong before it starts — Kelvin first, always.

**Key terms:** *Temperature* — The measure of a body's hotness; microscopically, the average kinetic energy of its particles. *Thermometer* — An instrument measuring temperature through a property that changes predictably with it. *Thermocouple* — A temperature sensor of two dissimilar metals whose junction generates a voltage depending on temperature; used for EGT and CHT. *Celsius scale* — The temperature scale fixing 0 °C at water's freezing point and 100 °C at its boiling point at standard pressure. *Fahrenheit scale* — The scale fixing 32 °F and 212 °F at water's freezing and boiling points; °F = °C × 9/5 + 32. *Kelvin scale* — The absolute temperature scale: zero at absolute zero, degree equal to the Celsius degree; K = °C + 273. *Absolute zero* — 0 K (−273 °C): the lowest possible temperature, where particle motion is at its minimum.


---

## Lesson 7.2 — Heat: Definition of Heat, Heat Capacity and Specific Heat

The syllabus's definition is short and worth learning exactly: **heat is a form of energy** — energy in transit between bodies because of a temperature difference between them. Heat is not something a body **contains**; a body contains internal (thermal) energy, and heat is that energy on the move, flowing always from the hotter to the colder until the temperatures equalise. Temperature says which way heat will flow; heat is what flows; the joule is the unit of both heat and every other energy in this course — one currency, many accounts.

How much heat a body takes to warm is its **heat capacity**: the energy needed to raise its temperature by one degree. Divide by the mass and the property becomes portable: the **specific heat capacity** — energy per kilogram per degree — a property of the material itself. Water's is famously high (about 4,186 J/kg·K), metals' far lower, which is why the coolant carries the engine's heat away in modest quantity while a small metal part, given the same energy, glows. Q = m × c × ΔT is the arithmetic: mass times specific heat times temperature change equals the heat exchanged.

<img src="/figures/originals/specific-heat-fig5-30-easa-m2-7-2.jpg" alt="Specific heat value for various substances" width="720" loading="lazy" decoding="async">

*Figure — Specific heat value for various substances — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-30 (U.S. Government work, public domain).*


The distinction between heat and temperature is the lesson's examination heart. A sparkler's spark carries a fierce temperature and almost no heat — tiny mass, tiny energy — and lands harmlessly; a bath of warm water carries a mild temperature and a great deal of heat. Confuse the two and you misjudge both burns and cooling systems: **temperature is the level, heat is the quantity**, and engineering is mostly the management of the quantity.

**On the ramp:** a component can be at a dangerous temperature and hold little heat — or at a modest temperature and hold a great deal. Judge cool-down times and burn risk by the mass and the material (the heat), not by the gauge alone (the temperature).

**Key terms:** *Heat* — Energy in transit between bodies due to a temperature difference; measured in joules. *Heat capacity* — The energy required to raise a body's temperature by one degree. *Specific heat capacity* — The energy required to raise one kilogram of a substance by one degree; a property of the material. *Thermal (internal) energy* — The energy a body holds in the motion of its particles; heat is this energy in transit.


---

## Lesson 7.3 — Heat Transfer: Conduction, Convection and Radiation

Heat travels by exactly three roads, and the syllabus names all three. **Conduction** is transfer through a material by particle contact — the hot end of a spanner warming in your hand, heat soaking through a firewall. Materials divide into conductors (metals, eagerly) and insulators (ceramics, foams, trapped air) by how fast they pass it; conduction's rate follows the temperature difference, the area, the material — and falls with thickness.

**Convection** is transfer by a moving fluid: the heated fluid expands, grows less dense and rises (or is driven by fan or pump), carrying its energy with it and making room for cooler fluid — the radiator's airflow, the oil cooler's stream, the cabin heater's breath. Convection is why orientation and airflow matter: block the airflow and the same cooler, with the same oil, suddenly cannot shed its heat. **Radiation** needs no medium at all: every body radiates energy as electromagnetic waves, in proportion to the fourth power of its absolute temperature, and dark, matt surfaces radiate and absorb best while bright, polished ones reflect — the physics inside the exhaust's glow, the sun-soaked wing, and the silvered fire blanket.

Every thermal device on the aircraft is a wager placed on one of the three roads — or a defence against one. Cooling design opens roads (fins add conduction area and convection surface); insulation closes them (blankets strangle all three at once: fibres block conduction, trapped air stops convection, foil faces reflect radiation). Diagnose any overheating by asking which road is blocked, and any unwanted heating by asking which road is open — the three roads are a complete list, so the answer is always among them.

**On the ramp:** overheating diagnosis in one question: which of the three roads is blocked — conduction path broken, convection flow stopped, or radiation load increased? The list is complete; work it in order before condemning a component.

**Key terms:** *Conduction* — Heat transfer through a material by particle contact, without bulk movement of the material. *Convection* — Heat transfer by the movement of a fluid, natural (buoyancy) or forced (fan, pump). *Radiation* — Heat transfer by electromagnetic waves, requiring no medium; strongest from dark, matt, hot surfaces. *Insulator* — A material that conducts heat poorly, used to block heat transfer.

---

## Lesson 7.4 — Volumetric Expansion

Heat a body and, with few exceptions, it grows: solids along their lengths (the last module's thermal expansion), liquids and gases in their **volume** — **volumetric expansion**, the subject the syllabus assigns to close the heat topics. A liquid's expansion is characterised by its coefficient of volumetric expansion: the fraction by which its volume grows per degree. Liquids expand far more than the solids containing them — the difference between the two rates is the working quantity: it is why a brim-full fuel tank vents on a hot afternoon, why reservoirs carry air space and sight-glass marks for hot and cold, and why a sealed, completely full system is a pressure accident waiting for a warm day.

Gases out-expand everything: at constant pressure a gas's volume grows in direct proportion to its **absolute** temperature — the seed of the gas laws of the next module, and the reason a tyre's pressure, a gas bottle's gauge and an accumulator's charge all carry a temperature with them. Cool the gas and the process reverses exactly, which is the quiet hazard of servicing on a cold morning to limits set for a warm hangar.

Expansion is also a tool. The bimetallic strip — two metals of different expansion rates bonded face to face — bends predictably with temperature and so switches, indicates and trips: thermometers, fire detectors and circuit protection have all been built on it. Shrink-fitting turns the same effect to assembly: heat the outer part, chill the inner, and let the returning temperatures lock an interference fit no press could have made. Expansion is never noise in a design; it is either allowed for, exploited, or — the third possibility — the subject of the incident report.

**On the ramp:** a tank filled to the brim on a cold morning is overfilled by the afternoon: expansion needs somewhere to go, and the design's air space is a safety device, not wasted capacity. Never defeat it to squeeze in 'a little more'.

**Key terms:** *Volumetric expansion* — The increase in a substance's volume as its temperature rises; greatest in gases, greater in liquids than in the solids containing them. *Coefficient of volumetric expansion* — The fraction by which a substance's volume increases per degree of temperature rise. *Bimetallic strip* — Two bonded metals of different expansion rates that bend with temperature; used in switches, indicators and detectors.

**Licence bridge:** this module teaches **sub-module 2.3(a), Temperature**, and opens **2.3(b), Heat**, of Appendix I to Part-66. The official levels of 2.3(a) are: **level 2 for EVERY category (A, B3, B1 and B2 alike)**; 2.3(b) stands at **Category A level 1, B3 level 1, B1 level 2, B2 level 2** (the B2L column follows the B values). The Module 2 examination, under Appendix II, is: **Category A — 32 multiple-choice questions in 40 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 32 in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 2 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Temperature | The measure of a body's hotness; microscopically, the average kinetic energy of its particles. |
| Thermometer | An instrument measuring temperature through a property that changes predictably with it. |
| Thermocouple | A temperature sensor of two dissimilar metals whose junction generates a voltage depending on temperature; used for EGT and CHT. |
| Celsius scale | The temperature scale fixing 0 °C at water's freezing point and 100 °C at its boiling point at standard pressure. |
| Fahrenheit scale | The scale fixing 32 °F and 212 °F at water's freezing and boiling points; °F = °C × 9/5 + 32. |
| Kelvin scale | The absolute temperature scale: zero at absolute zero, degree equal to the Celsius degree; K = °C + 273. |
| Absolute zero | 0 K (−273 °C): the lowest possible temperature, where particle motion is at its minimum. |
| Heat | Energy in transit between bodies due to a temperature difference; measured in joules. |
| Heat capacity | The energy required to raise a body's temperature by one degree. |
| Specific heat capacity | The energy required to raise one kilogram of a substance by one degree; a property of the material. |
| Thermal (internal) energy | The energy a body holds in the motion of its particles; heat is this energy in transit. |
| Conduction | Heat transfer through a material by particle contact, without bulk movement of the material. |
| Convection | Heat transfer by the movement of a fluid, natural (buoyancy) or forced (fan, pump). |
| Radiation | Heat transfer by electromagnetic waves, requiring no medium; strongest from dark, matt, hot surfaces. |
| Insulator | A material that conducts heat poorly, used to block heat transfer. |
| Volumetric expansion | The increase in a substance's volume as its temperature rises; greatest in gases, greater in liquids than in the solids containing them. |
| Coefficient of volumetric expansion | The fraction by which a substance's volume increases per degree of temperature rise. |
| Bimetallic strip | Two bonded metals of different expansion rates that bend with temperature; used in switches, indicators and detectors. |
