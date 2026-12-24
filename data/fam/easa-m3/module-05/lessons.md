# EASA One · Module 3 — Module 05: 3.5 Sources of DC Electricity

*Sub-module 3.5 is the battery sub-module, with two guests: the construction and basic chemical action of primary cells, secondary cells, lead-acid cells, nickel-cadmium cells and other alkaline cells; cells connected in series and parallel; internal resistance and its effect on a battery; and the construction, materials and operation of thermocouples and photo-cells. It is the one sub-module B3 candidates must know at level 2 — small aircraft live on their batteries.*

---

## Lesson 5.1 — Primary and Secondary Cells: The Two Families

Every cell in this sub-module belongs to one of two families, divided by a single question: can the chemistry run backwards? A **primary cell** converts its chemicals into electrical energy once; its reactions are not practically reversible, and when the active material is spent the cell is discarded. The dry cell of a torch or an emergency locator battery is the type specimen: cheap, shelf-stable, and finished when it is finished. A **secondary cell** is built to be recharged — drive current backwards through it and the discharge reactions reverse, restoring the active materials for another cycle. The aircraft battery, which must start engines and accept charge thousands of times, is always secondary.

Inside either family, the anatomy is the same three parts: **two electrodes of different materials and an electrolyte** between them. On discharge, chemical action at the negative electrode releases electrons, which travel through the external circuit and are consumed at the positive electrode, while ions carry the current through the electrolyte. The EMF is set by the electrode pair — the chemistry — and the capacity by how much active material there is to spend: bigger plates, more ampere-hours, same volts per cell.

The families divide the hangar between them. Primary cells serve the expendable and the emergency: torch cells, standby and locator batteries, devices that must work after years of neglect and are then replaced. Secondary cells serve everything that flies daily: the main battery, the APU battery, the emergency power supplies that recharge from the bus. **Choosing wrongly — recharging a primary cell, or trusting a secondary cell that has not been maintained — is not a paperwork error; it is a chemistry error**, and chemistry collects its debts in heat and gas.

**On the ramp:** never charge a primary cell, and never fit a cell 'that fits' without checking its type and part number. The battery compartment is a chemistry set with approved contents — the maintenance manual is the recipe, and improvisation is not on the menu.

**Key terms:** *Primary cell* — A cell whose chemical action is not practically reversible; used once and discarded. *Secondary cell* — A rechargeable cell whose discharge reactions are reversed by charging. *Electrode* — A conductor by which current enters or leaves an electrolyte; a cell has two, of different materials. *Capacity* — The charge a cell or battery can deliver, measured in ampere-hours. *Active material* — The electrode material that takes part in the cell's chemical reactions and is consumed or restored by them.

---

## Lesson 5.2 — The Lead-Acid Cell: Construction and Chemical Action

The **lead-acid cell** is the senior aircraft battery chemistry, and its construction is three named things: plates of **lead peroxide** (positive, chocolate-brown when charged) and **spongy lead** (negative, grey), immersed in an electrolyte of **sulphuric acid diluted with water**. The plates are grids pasted with the active materials, grouped in interleaved sets with separators between them, and the cell delivers about **2 volts**. Twelve cells in series make the familiar 24-volt aircraft battery (nominal), each cell in its own compartment of the one case.

<img src="/figures/originals/lead-acid-fig9-32-easa-m3-5-2.jpg" alt="Lead-acid battery installation" width="720" loading="lazy" decoding="async">

*Figure — Lead-acid battery installation — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-32 (U.S. Government work, public domain).*


<img src="/figures/originals/lead-acid-fig12-191-easa-m3-5-2.jpg" alt="Lead-acid cell construction" width="720" loading="lazy" decoding="async">

*Figure — Lead-acid cell construction — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-191 (U.S. Government work, public domain).*


The chemical action is a double sulphation, and it explains every servicing rule. On **discharge**, both plates convert toward **lead sulphate**, and the acid is consumed — the electrolyte's specific gravity falls from about 1.275–1.300 charged toward 1.150 discharged, which is why the hydrometer reads the state of charge honestly. On **charge**, the reactions reverse: sulphate is driven back off the plates, acid is regenerated, specific gravity rises — and if charging continues after the chemistry is restored, the surplus energy electrolyses the water, **gassing** off hydrogen and oxygen, which is why electrolyte level falls and why battery bays are ventilated and flames forbidden.

<img src="/figures/originals/specific-gravity-fig5-1-easa-m3-5-2.jpg" alt="Specific gravity of various substances" width="720" loading="lazy" decoding="async">

*Figure — Specific gravity of various substances — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-1 (U.S. Government work, public domain).*


<img src="/figures/originals/hydrometer-readings-fig12-195-easa-m3-5-2.jpg" alt="Hydrometer (specific gravity readings)" width="720" loading="lazy" decoding="async">

*Figure — Hydrometer (specific gravity readings) — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-195 (U.S. Government work, public domain).*


<img src="/figures/originals/hydrometer-battery-fig5-2-easa-m3-5-2.jpg" alt="Hydrometer for checking battery specific gravity" width="720" loading="lazy" decoding="async">

*Figure — Hydrometer for checking battery specific gravity — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-2 (U.S. Government work, public domain).*


In service the cell's enemies are this lesson's chemistry neglected: left discharged, the sulphate hardens (**sulphation**) and capacity dies; overcharged, it gases, loses water and overheats; deep-discharged and reversed, a weak cell in a series string can be driven through zero by its neighbours. The lead-acid battery is heavy and its energy density modest, but it is honest, tolerant of abuse within limits, and readable with a hydrometer — which is why it still starts engines decades after cleverer chemistries arrived.

**On the ramp:** the hydrometer does not lie: specific gravity is the lead-acid battery's fuel gauge. Check it cell by cell — one low cell in a row of good ones is the battery telling you exactly which cell will fail the next cold start.

**Key terms:** *Lead-acid cell* — A secondary cell with lead peroxide and spongy lead plates in sulphuric acid, giving about 2 volts. *Specific gravity* — The density of a liquid compared with water; for battery acid it indicates the state of charge. *Sulphation* — The hardening of lead sulphate on plates left discharged, permanently reducing capacity. *Gassing* — The electrolysis of water in a charging cell, releasing hydrogen and oxygen when charge continues beyond full charge. *Separator* — The insulating, porous sheet between adjacent plates that prevents contact while allowing ion flow.


---

## Lesson 5.3 — Nickel-Cadmium and the Other Alkaline Cells

The **nickel-cadmium (NiCd) cell** is the second aircraft battery chemistry, and nearly everything about it is the lead-acid lesson with the signs changed. The electrolyte is **potassium hydroxide (KOH)** — an alkali, not an acid — and it is a carrier, not a reactant: it does not change its strength during discharge, so **no hydrometer reading can tell a NiCd's state of charge**. The electrodes are nickel compounds (positive) and cadmium (negative); the cell gives about **1.2 volts**, so a 24-volt battery needs twenty cells, not twelve.

<img src="/figures/originals/nickel-cadmium-fig12-198-easa-m3-5-3.jpg" alt="Nickel-Cadmium aircraft battery" width="720" loading="lazy" decoding="async">

*Figure — Nickel-Cadmium aircraft battery — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-198 (U.S. Government work, public domain).*


The chemistry's character follows. NiCd tolerates high discharge and charge rates, works well cold, and delivers its voltage flatly through most of the discharge — then falls off a cliff at the end. Its vices are equally characteristic: a **memory effect** (repeated shallow discharge teaches it a false capacity, cured by deep cycling), and **thermal runaway** — on constant-voltage charge, a hot cell draws more current, gets hotter, and can destroy itself and its neighbours, which is why NiCd installations carry temperature monitoring and charge control that lead-acid never needed.

<img src="/figures/originals/thermal-runaway-fig9-35-easa-m3-5-3.jpg" alt="Thermal runaway damage" width="720" loading="lazy" decoding="async">

*Figure — Thermal runaway damage — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-35 (U.S. Government work, public domain).*


The **other alkaline cells** of the syllabus extend the family: nickel-metal-hydride and, in modern fleets, **lithium** chemistries — higher energy density still, with their own protection electronics and their own fire discipline, type-certified as complete systems. The servicing rule across the family is absolute: **alkaline and acid batteries are never mixed in the same shop processes** — different chargers, different tools, different hydrometers (there is none for alkaline), because a trace of acid in an alkaline cell, or the reverse, ruins it. Separate benches, separate records, separate respect.

**On the ramp:** two chemistries, two religions: never let acid tools touch an alkaline battery or vice versa, never trust a NiCd's voltage to tell you its charge, and never ignore a hot NiCd on charge — thermal runaway announces itself to those who check temperature, and to no one else.

**Key terms:** *Nickel-cadmium cell* — A secondary alkaline cell of nickel and cadmium electrodes in potassium hydroxide, giving about 1.2 volts. *Potassium hydroxide* — The alkaline electrolyte of NiCd cells; a carrier whose strength does not change with discharge. *Memory effect* — A NiCd capacity loss after repeated shallow discharges, cured by controlled deep cycling. *Thermal runaway* — The self-accelerating overheating of a cell on charge, in which rising temperature raises current and temperature together. *Alkaline cell* — Any cell with an alkaline electrolyte, including NiCd and nickel-metal-hydride types.


---

## Lesson 5.4 — Cells in Series and Parallel, Internal Resistance, Thermocouples and Photo-Cells

Cells are combined to make the source the aircraft needs, and the two combinations do different jobs. In **series**, cells add their voltages: the same current flows through all, the EMF is the sum, and the capacity (in ampere-hours) is that of one cell — twelve 2-volt cells give a 24-volt battery of one cell's capacity. In **parallel**, identical cells share the load: the voltage is one cell's, the capacity is the sum, and the internal resistance falls. Series for voltage, parallel for capacity and current — and never parallel cells of different type, age or charge state, because the stronger will discharge into the weaker in a private circuit of its own.

Every real source also carries the resistance of its own insides: **internal resistance**. It sits in series with the EMF, and its effect is the terminal-voltage sag of 3.3 made quantitative: terminal voltage = EMF − I × r. A fresh battery's r is milliohms; an old, sulphated or cold battery's r is far higher, which is why a battery can show a healthy open-circuit voltage and still fail to crank — the voltage is being spent inside the battery itself. Internal resistance also caps the short-circuit current (EMF ÷ r) and turns to heat inside the cell when heavy current flows: the physics of the hot, bulging battery.

The sub-module closes with the two self-generating devices of 3.4, now at construction depth. The **thermocouple**: two dissimilar-metal wires (chromel and alumel for EGT) joined at the measuring junction, their other ends the reference junction at the instrument; its EMF is millivolts, proportional to the temperature difference between junctions, and its leads must be of the same materials — compensating leads — all the way. The **photo-cell**: a semiconductor junction that converts light to EMF directly, serving as sensor and, arrayed, as a solar source. Two devices, no moving parts, no supply — the quiet end of the DC sources story.

**Licence bridge:** this module teaches **sub-module 3.5, Sources of DC electricity**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B1 — level 2; Category B2 — level 2; Category B3 — level 2** (the B2L column follows the B values) — note that B3, alone among the sub-modules of this course, is examined on DC sources at the full B level 2. The Module 3 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 24 in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 3 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** series for volts, parallel for amp-hours, and respect internal resistance as the invisible load in every source. When a battery 'has voltage but no power', you have met r in person — measure under load, and let the sag tell you the battery's true age.

**Key terms:** *Series connection* — Cells connected end to end so their voltages add; capacity equals one cell's. *Parallel connection* — Cells connected across each other so capacities add at one cell's voltage. *Internal resistance* — The resistance inside a source, in series with its EMF, causing terminal voltage to fall under load. *Compensating leads* — Thermocouple extension leads of matching materials that move the reference junction without adding error. *Photo-cell* — A semiconductor device converting light directly into an EMF.

---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Primary cell | A cell whose chemical action is not practically reversible; used once and discarded. |
| Secondary cell | A rechargeable cell whose discharge reactions are reversed by charging. |
| Electrode | A conductor by which current enters or leaves an electrolyte; a cell has two, of different materials. |
| Capacity | The charge a cell or battery can deliver, measured in ampere-hours. |
| Active material | The electrode material that takes part in the cell's chemical reactions and is consumed or restored by them. |
| Lead-acid cell | A secondary cell with lead peroxide and spongy lead plates in sulphuric acid, giving about 2 volts. |
| Specific gravity | The density of a liquid compared with water; for battery acid it indicates the state of charge. |
| Sulphation | The hardening of lead sulphate on plates left discharged, permanently reducing capacity. |
| Gassing | The electrolysis of water in a charging cell, releasing hydrogen and oxygen when charge continues beyond full charge. |
| Separator | The insulating, porous sheet between adjacent plates that prevents contact while allowing ion flow. |
| Nickel-cadmium cell | A secondary alkaline cell of nickel and cadmium electrodes in potassium hydroxide, giving about 1.2 volts. |
| Potassium hydroxide | The alkaline electrolyte of NiCd cells; a carrier whose strength does not change with discharge. |
| Memory effect | A NiCd capacity loss after repeated shallow discharges, cured by controlled deep cycling. |
| Thermal runaway | The self-accelerating overheating of a cell on charge, in which rising temperature raises current and temperature together. |
| Alkaline cell | Any cell with an alkaline electrolyte, including NiCd and nickel-metal-hydride types. |
| Series connection | Cells connected end to end so their voltages add; capacity equals one cell's. |
| Parallel connection | Cells connected across each other so capacities add at one cell's voltage. |
| Internal resistance | The resistance inside a source, in series with its EMF, causing terminal voltage to fall under load. |
| Compensating leads | Thermocouple extension leads of matching materials that move the reference junction without adding error. |
| Photo-cell | A semiconductor device converting light directly into an EMF. |
