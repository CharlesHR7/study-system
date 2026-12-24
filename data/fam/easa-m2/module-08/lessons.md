# EASA One · Module 2 — Module 08: 2.3 Thermodynamics II — Gas Laws, Cycles, Refrigerators and Latent Heat

*The second thermodynamics module completes sub-module 2.3(b): the two laws of thermodynamics, the fundamental gas laws with specific heats at constant volume and pressure, isothermal and adiabatic changes, engine cycles, refrigerators and heat pumps — and the latent heats that close the syllabus's heat story.*

---

## Lesson 8.1 — The First and Second Laws of Thermodynamics

The **first law** is the conservation of energy promoted to govern heat: energy is neither created nor destroyed, and in any process the heat supplied to a system equals the increase in its internal energy plus the work the system does on its surroundings. It is an audit law — every joule accounted — and it forbids the perpetual-motion machine absolutely: no engine can output more energy than is put into it, and any claim otherwise fails at the first law before it fails anywhere else.

The **second law** governs direction. Heat flows of itself from hot to cold, never the reverse; and in every real conversion of heat into work, some heat must be rejected to a colder reservoir — no heat engine can be 100 percent efficient, not through poor engineering but by law. The second law is why the refrigerator needs a motor (moving heat uphill, from cold to hot, must be paid for in work), why exhaust gas leaves hot (the rejected share), and why 'waste heat' is not a design failure but a legal obligation of physics.

Together the laws frame every thermal machine the technician will ever meet: the first law sets the accounts — energy in equals energy out plus energy stored — and the second sets the exchange rate — only part of the heat can become work, and the fraction shrinks as the temperatures converge. An engine is a negotiation between the two laws, conducted in metal.

**On the ramp:** when any thermal system disappoints — a heater that will not heat, a pack that will not cool — audit it by the two laws: where does the energy come from and go (first), and is the direction being asked of heat a legal one without work being paid (second)?

**Key terms:** *First law of thermodynamics* — Energy is conserved: heat supplied to a system equals the increase in its internal energy plus the work it does. *Second law of thermodynamics* — Heat flows of itself only from hot to cold; no heat engine can convert all its heat into work — some must be rejected to a colder reservoir. *Internal energy* — The total energy stored in a system's particles, raised by heating or by work done on the system.

---

## Lesson 8.2 — The Fundamental Gas Laws; Specific Heat at Constant Volume and Constant Pressure

A gas's state is fixed by three quantities — pressure (p), volume (V) and absolute temperature (T) — and the **fundamental gas laws** tie them in pairs. **Boyle's law** (constant temperature): p × V is constant — squeeze the gas to half its volume and its pressure doubles. **Charles's law** (constant pressure): V ÷ T is constant — the volumetric expansion of the last module, stated as law. **The pressure law** (constant volume): p ÷ T is constant — the sealed bottle warming in the sun. Combined, they give the general gas law, **pV ÷ T = constant**, from which any final state can be computed from any initial one.

<img src="/figures/originals/turbine-main-fig1-76-easa-m2-8-2.jpg" alt="Types of main bearings used for gas turbine rotor support" width="720" loading="lazy" decoding="async">

*Figure — Types of main bearings used for gas turbine rotor support — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-76 (U.S. Government work, public domain).*


<img src="/figures/originals/boyles-law-fig5-37-easa-m2-8-2.jpg" alt="Boyle's law example" width="720" loading="lazy" decoding="async">

*Figure — Boyle's law example — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-37 (U.S. Government work, public domain).*


Heat a gas and the price of a degree depends on the conditions — the syllabus asks for both prices. The **specific heat at constant volume (cv)** pays only for the temperature rise: no expansion, no work done. The **specific heat at constant pressure (cp)** pays for the rise **and** for the expansion work the gas does pushing its surroundings back as it grows. cp is therefore always the larger, and their ratio, γ = cp ÷ cv (about 1.4 for air), is one of the governing numbers of gas-turbine and piston-engine thermodynamics.

<img src="/figures/originals/specific-heat-fig5-30-easa-m2-8-2.jpg" alt="Specific heat value for various substances" width="720" loading="lazy" decoding="async">

*Figure — Specific heat value for various substances — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-30 (U.S. Government work, public domain).*


The three laws share one commandment, already met: **temperatures in Kelvin, always**. Pressures and volumes may use any consistent units; temperature ratios may not. Work the laws as ratios — write the constant, cancel what does not change, solve for the one unknown — and the gas problems of the examination become a single move repeated.

**On the ramp:** a tyre serviced to pressure on a cold morning and checked hot will read high by the pressure law, not by over-servicing. Quote every gas pressure with its temperature, or expect the next shift to 'correct' your correct work.

**Key terms:** *Boyle's law* — At constant temperature, a gas's pressure times its volume is constant: p × V = constant. *Charles's law* — At constant pressure, a gas's volume divided by its absolute temperature is constant: V ÷ T = constant. *Pressure law* — At constant volume, a gas's pressure divided by its absolute temperature is constant: p ÷ T = constant. *General gas law* — pV ÷ T = constant for a fixed mass of gas, combining Boyle's and Charles's laws. *Specific heat at constant pressure (cp)* — The heat to raise a gas's temperature allowing expansion; it exceeds cv by the expansion work done. *Specific heat at constant volume (cv)* — The heat to raise a gas's temperature at fixed volume; no expansion work is done.


---

## Lesson 8.3 — Isothermal and Adiabatic Changes, Engine Cycles, Refrigerators and Heat Pumps

Two idealised paths between gas states organise all the real ones. An **isothermal** change proceeds at constant temperature — slow enough, or well enough cooled, that the heat of compression escapes as fast as it forms: Boyle's law is its equation, and the air compressor's intercooler exists to drag real compression toward it. An **adiabatic** change proceeds with **no heat entering or leaving** — fast enough that there is no time for heat to move: compression heats the gas sharply, expansion cools it sharply, by the work done on or by the gas alone. The bicycle pump warming in your hands and the frost on the discharging bottle are adiabatic bookkeeping, felt.

An **engine cycle** is a closed loop of such changes — expansion doing work, compression costing work, heat admitted and rejected at the appointed stations — whose net area is the work delivered per cycle. The piston engine's Otto cycle and the gas turbine's Brayton cycle are the aircraft's two loops; both are bounded by the second law's exchange rate between their hottest and coldest temperatures, which is why turbine inlet temperature is the most contested number in engine design: raise the hot end and the lawful efficiency rises with it.

Run a cycle backwards and it becomes a **refrigerator**: work put in at the compressor drags heat out of a cold space and rejects it, plus the work's own energy, to a warmer one. Aim the same machine at the rejected heat instead of the extracted heat and it is a **heat pump** — delivering more heat than the work it consumes, because it moves heat rather than making it. The aircraft's air-conditioning pack is a refrigerator wearing a turbine (the air cycle), and its bootstrap dance of compression, cooling and adiabatic expansion through the cooling turbine is this lesson, plumbed.

**On the ramp:** the pack's cold is bought adiabatically: compress, cool at pressure, then expand through the turbine and the temperature falls off a cliff. When a pack runs warm, audit the loop station by station — the cycle tells you where the cold is made and therefore where it can be lost.

**Key terms:** *Isothermal change* — A change of state at constant temperature; heat flows to keep the temperature steady. *Adiabatic change* — A change of state with no heat entering or leaving the system; compression heats the gas, expansion cools it. *Engine cycle* — A closed sequence of state changes returning a working fluid to its starting point, delivering net work per loop. *Refrigerator* — A reversed engine cycle: work input moves heat from a colder region to a warmer one. *Heat pump* — A reversed cycle used for its rejected heat; it delivers more heat than the work consumed, by moving heat rather than making it.

---

## Lesson 8.4 — Latent Heats, Thermal Energy and Heat of Combustion

Lesson 1.4 met **latent heat** at the change of state; here it takes its numbers. The **latent heat of fusion** is the energy to melt a unit mass of solid at its melting point; the **latent heat of evaporation (vaporisation)** is the energy to turn a unit mass of liquid into gas at its boiling point — the larger of the two by far, and the engine of the vapour-cycle refrigerator and of evaporative cooling everywhere. Both are paid at constant temperature: energy that changes the **state**, not the thermometer. Reverse the change and the same energy returns — condensation on a cold surface is a heating event, which is why steam scalds so much worse than hot water: it delivers its latent heat on arrival.

**Thermal energy** is the store these exchanges draw on — the internal energy of a body's particles — and **heat of combustion** is the store that matters most to aviation: the energy released when a unit mass of fuel burns completely, in joules per kilogram. It prices the fuel itself: the same mass of a higher-calorific fuel carries the aircraft further, and the density lesson (6.1) completes the trade — energy per kilogram against energy per litre, the two currencies in which tankage and range are negotiated.

Close the sub-module by tying its threads: heat is energy in transit, temperature its level, specific heat its price per degree, latent heat its price per change of state, and the heat of combustion the size of the tank of it the aircraft carries. Every thermal calculation in maintenance is one of those five ideas with numbers attached — and the examination for 2.3(b) asks for nothing else.

**On the ramp:** fuel is stored sunshine by the megajoule: when you uplift, you are loading energy, and the heat of combustion times the mass is the size of the load. Mass, not volume, is the energy figure — the density lesson and this one sign the same page.

**Key terms:** *Latent heat of fusion* — The energy required to melt a unit mass of a solid at its melting point, at constant temperature. *Latent heat of evaporation* — The energy required to convert a unit mass of liquid to gas at its boiling point, at constant temperature; returned in full on condensation. *Heat of combustion* — The energy released when a unit mass of fuel burns completely; the fuel's energy content per kilogram.

**Licence bridge:** this module completes **sub-module 2.3(b), Heat**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 — level 2** (the B2L column follows the B values). The Module 2 examination, under Appendix II, is: **Category A — 32 multiple-choice questions in 40 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 32 in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 2 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 8 Glossary

| Term | Meaning |
|---|---|
| First law of thermodynamics | Energy is conserved: heat supplied to a system equals the increase in its internal energy plus the work it does. |
| Second law of thermodynamics | Heat flows of itself only from hot to cold; no heat engine can convert all its heat into work — some must be rejected to a colder reservoir. |
| Internal energy | The total energy stored in a system's particles, raised by heating or by work done on the system. |
| Boyle's law | At constant temperature, a gas's pressure times its volume is constant: p × V = constant. |
| Charles's law | At constant pressure, a gas's volume divided by its absolute temperature is constant: V ÷ T = constant. |
| Pressure law | At constant volume, a gas's pressure divided by its absolute temperature is constant: p ÷ T = constant. |
| General gas law | pV ÷ T = constant for a fixed mass of gas, combining Boyle's and Charles's laws. |
| Specific heat at constant pressure (cp) | The heat to raise a gas's temperature allowing expansion; it exceeds cv by the expansion work done. |
| Specific heat at constant volume (cv) | The heat to raise a gas's temperature at fixed volume; no expansion work is done. |
| Isothermal change | A change of state at constant temperature; heat flows to keep the temperature steady. |
| Adiabatic change | A change of state with no heat entering or leaving the system; compression heats the gas, expansion cools it. |
| Engine cycle | A closed sequence of state changes returning a working fluid to its starting point, delivering net work per loop. |
| Refrigerator | A reversed engine cycle: work input moves heat from a colder region to a warmer one. |
| Heat pump | A reversed cycle used for its rejected heat; it delivers more heat than the work consumed, by moving heat rather than making it. |
| Latent heat of fusion | The energy required to melt a unit mass of a solid at its melting point, at constant temperature. |
| Latent heat of evaporation | The energy required to convert a unit mass of liquid to gas at its boiling point, at constant temperature; returned in full on condensation. |
| Heat of combustion | The energy released when a unit mass of fuel burns completely; the fuel's energy content per kilogram. |
