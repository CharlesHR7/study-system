# A12 — Cabin Atmosphere: Pressurization, Air Conditioning, Heating & Oxygen

**Layer 1 — Airframe (Célula) · Class B · Depth A/A/A · L2**
**Curriculum anchors (listing §6.2): TC Airframe 24.0 · FAA AMA · ANAC CEL.14**

> **Fonte workbook:** FAA-H-8083-31B, *Aviation Maintenance Technician Handbook — Airframe*, Vol. 2, **Chapter 16, "Cabin Environmental Control Systems"** — read in full for this sheet (physiology of flight; oxygen systems and servicing; pressurization; air distribution; air cycle and vapor cycle air conditioning; aircraft heaters).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapter is in the Library (FAA-H-8083-31B) — study it there before the exam.

**Badges:** Exame TC · Exame FAA · Exame ANAC · Depth L2 (listing §2.3) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **N-1** — the listing's A12 scope line names humidity control and ozone; the workbook treats both only in passing (water vapor in the atmosphere composition block; the water separator and evaporator condensate as the moisture story; ozone as a form of oxygen in the composition block and ozone converters visible in a system figure). The units below teach exactly that coverage and no more (Lei 1 — Fidelidade). **N-2** — the bank's moisture-removal item (AF-240-008) adds a "window fogging" rationale that is not the workbook's wording; the workbook's moisture story is saturation → separator → drain, plus ice in the separator guarded by the 35 °F bypass valve (see the confrontation report, OBS-1).

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | The atmosphere: composition and pressure ("Physiology of Flight" / "Composition of the Atmosphere" / "Pressure of the Atmosphere") | A | ✅ Covered |
| 2 | Hypoxia, hyperventilation and carbon monoxide ("Oxygen and Hypoxia" / "Hyperventilation" / "Carbon Monoxide Poisoning") | A | ✅ Covered |
| 3 | Pressurization terms and what the system must do ("Pressurization Terms" / "Pressurization Issues") | A | ✅ Covered |
| 4 | Sources of pressurized air ("Sources of Pressurized Air") | A | ✅ Covered |
| 5 | Control of cabin pressure: modes, controller, outflow valve ("Control of Cabin Pressure") | A | ✅ Covered |
| 6 | Pressurization safety devices ("Cabin Air Pressure Safety Valve Operation") | A | ✅ Covered |
| 7 | Gauges, operation and air distribution ("Pressurization Gauges" / "Pressurization Operation" / "Air Distribution") | C | ✅ Covered |
| 8 | Air cycle air conditioning ("Air Cycle Air Conditioning") | A | ✅ Covered |
| 9 | Refrigeration theory for the vapor cycle ("Theory of Refrigeration") | C | ✅ Covered |
| 10 | The vapor cycle loop and its components ("Basic Vapor Cycle" / "Vapor Cycle Air Conditioning System Components") | A | ✅ Covered |
| 11 | Vapor cycle servicing ("Vapor Cycle Air Conditioning Servicing Equipment" / "System Servicing") | A | ✅ Covered |
| 12 | Bleed-air and electric heating ("Bleed Air Systems" / "Electric Heating Systems") | R | ✅ Covered |
| 13 | Exhaust shroud heaters and the carbon monoxide rule ("Exhaust Shroud Heaters") | A | ✅ Covered |
| 14 | Combustion heaters ("Combustion Heaters") | A | ✅ Covered |
| 15 | Forms of oxygen and how each is stored ("Forms of Oxygen and Characteristics") | A | ✅ Covered |
| 16 | Oxygen cylinders: hydrostatic test and service life ("Oxygen Storage Cylinders") | A | ✅ Covered |
| 17 | Oxygen delivery: continuous-flow and demand systems ("Oxygen Systems and Regulators") | A | ✅ Covered |
| 18 | Oxygen plumbing, valves and the adiabatic-compression fire ("Oxygen Plumbing and Valves") | A | ✅ Covered |
| 19 | Oxygen servicing and safety discipline ("Oxygen System Servicing" / "Oxygen System Inspection and Maintenance") | A | ✅ Covered |

Depth scale (listing §2.3): **R** recognize · **C** understand and explain · **A** apply, inspect, troubleshoot.

---

## 2. The concepts

<details>
<summary><strong>1. The atmosphere: composition and pressure</strong> — the air the cabin systems work against</summary>

Air is **78 percent nitrogen, 21 percent oxygen**, and about 1 percent other gases (carbon dioxide, water vapor, ozone among them).
The proportions of nitrogen and oxygen stay the same up to about 50 miles up — what changes with altitude is the **total quantity** of gas, so pressure falls.
**Ozone** is a form of oxygen with three atoms per molecule; the ozone layer near the top of the stratosphere filters out most of the sun's harmful ultraviolet radiation.
The air has weight: a one-square-inch column of air from sea level to space weighs **14.7 pounds**, so atmospheric pressure at sea level is **14.7 psi** — also written 29.92 in Hg, 760 mm Hg, or 1,013.2 hPa.
At 40,000 feet the pressure is only about **2.72 psi**; at 50,000 feet it has dropped to almost one-tenth of the sea-level value.
In the troposphere, temperature falls about **2 °C (3.5 °F) per 1,000 feet** of altitude gain.
That hostile environment — thin, cold air — is why pressurization, air conditioning, heating and oxygen systems exist.

</details>

<details>
<summary><strong>2. Hypoxia, hyperventilation and carbon monoxide</strong> — why the body needs help at altitude</summary>

**Hypoxia** is the sluggish condition of mind and body produced by insufficient oxygen.
The air still holds 21 percent oxygen at altitude, but absorption into the blood depends on oxygen **pressure**: less pressure pushes less oxygen from the lung alveoli into the bloodstream.
Below 7,000 feet the blood stays saturated. At **10,000 feet** saturation is about **90 percent** (headache, fatigue with long exposure); at **15,000 feet**, **81 percent** (sleepiness, blue lips and fingernails, impaired vision and judgment); at **22,000 feet**, **68 percent**; at **25,000 feet**, about **50 percent** — five minutes there causes unconsciousness.
**Hyperventilation** mimics hypoxia: fear, panic or pain triggers excessive rapid breathing, which washes out carbon dioxide; the low CO₂ level constricts blood vessels and starves the cells. Calming down and breathing normally restores the balance.
**Carbon monoxide (CO)** is a colorless, odorless gas from incomplete combustion of hydrocarbon fuels. Hemoglobin — the blood substance that carries oxygen — attaches to CO **more readily than to oxygen**, so cells starve even when oxygen is present.
Long exposure to slight traces of CO is as dangerous as short exposure to a concentrated amount; the onset is subtle.
CO detectors range from chemical tabs that change color to digital units reading parts per million with lights and alarms.
Aircraft with **exhaust shroud heaters or combustion heaters** are the most likely to get CO into the cabin from the heating system — if CO is detected, finding its source is essential.

</details>

<details>
<summary><strong>3. Pressurization terms and what the system must do</strong> — the vocabulary of every pressurization question</summary>

**Cabin altitude** — the altitude on a standard day whose pressure equals the pressure inside the cabin (instead of saying the cabin is at 10.92 psi, you say the cabin altitude is 8,000 feet).
**Cabin differential pressure** — cabin pressure minus ambient pressure, in psid (Δ psi).
**Cabin rate of climb** — the rate of change of cabin pressure, expressed in feet per minute of cabin altitude change.
A pressurization system must hold a cabin pressure altitude of **approximately 8,000 feet or lower** regardless of cruising altitude, so blood saturation stays full.
It must also prevent **rapid changes** of cabin pressure, which can be uncomfortable or injurious, and it must circulate cabin air to the outside to remove odors and stale air.
To pressurize, the cabin, flight compartment and baggage compartments are sealed into an essentially airtight **pressure vessel**; air is pumped in at a constant rate, and control is maintained by adjusting the rate at which air is allowed to flow **out**.
Differential pressure ranges from about **3.5 psi** on a single-engine reciprocating aircraft to about **9 psi** on high-performance jets.
Repeated pressurization cycles fatigue the metal — early pressurized structures failed from this, which is why the FAA aging aircraft program scrutinizes older airframes.

</details>

<details>
<summary><strong>4. Sources of pressurized air</strong> — where the cabin air comes from</summary>

Compressing air raises its temperature, so most systems include a means of cooling the pressurization air (a heat exchanger, or a full air cycle system).
On **reciprocating aircraft** there are three typical sources. A **supercharger** is mechanically driven by the engine and must sit **upstream of fuel delivery** to be usable for pressurization.
A **turbocharger** is driven by exhaust gases and is the most common source on modern reciprocating aircraft; air taken for the cabin is air taken from the intake charge, so engine performance drops.
An **engine-driven compressor** (belt/gear driven, roots blower or centrifugal) is dedicated to pressurization — it avoids contamination paths but adds weight and consumes engine output.
Superchargers and turbochargers carry a contamination risk: oil, fuel or exhaust fumes can reach the cabin air if something malfunctions.
Reciprocating pressurization fades near 25,000 feet — intake air gets too thin for both the engine and the compressor.
On **turbine aircraft** the standard source is **engine compressor bleed air**, relatively free of contaminants; large turbofans use recirculation fans to reuse up to 50 percent of cabin air.
A **jet pump flow multiplier** ejects bleed air into a venturi to draw in outside air — no moving parts, but it can only pressurize a small volume.
A **turbocompressor** (common on turboprops) uses bleed air to spin a turbine that drives a compressor on the same shaft, compressing outside air.
The most common turbine arrangement is the **air cycle air conditioning and pressurization system** (Unit 8), which controls temperature and pressure together.

</details>

<details>
<summary><strong>5. Control of cabin pressure: modes, controller, outflow valve</strong> — the heart of the system</summary>

Controlling cabin pressurization is accomplished by **regulating the amount of air that flows out of the cabin** — supply is roughly constant, the outflow is metered.
The **isobaric mode** holds cabin altitude at one selected pressure while the aircraft's altitude changes (normal operations).
The **constant differential mode** holds a fixed pressure difference between cabin and ambient, set **below** the airframe's maximum design differential.
When climbing high enough that the selected cabin altitude would exceed the design differential, the system switches **automatically** from isobaric to constant differential before the limit is reached.
The rate of change of cabin pressure is also controlled — typical rates are **300 to 500 fpm**.
The **cabin pressure controller** takes the crew's selections (cabin altitude, rate of change, barometric setting) and drives the outflow valve(s); modern controllers are essentially computers fed by cabin pressure, ambient pressure, the ADC and the FMS.
The **outflow valve**, usually at the rear of the pressure vessel, opens, closes or modulates to set the cabin pressure level; it may combine regulator and valve in one pneumatic unit, or be positioned by electric motors (AC primary, DC for standby/manual) from a remote controller.
Every system keeps a **manual mode** that lets the crew position the outflow valve directly.

</details>

<details>
<summary><strong>6. Pressurization safety devices</strong> — what protects the vessel when control is lost</summary>

A **cabin air safety valve** is a pressure relief valve set to open at a predetermined differential — on most aircraft between **8 and 10 psid** — letting air flow out so internal pressure cannot exceed design limitations.
Wide-body transports may have more than one safety valve; on some corporate jets the safety function is built into the outflow valves themselves.
**Cabin altitude limiters** close the outflow valves if cabin pressure drops well below the normal range, preventing cabin altitude from rising further.
A **negative pressure relief valve** protects the other direction: it opens **inward** to let ambient air in when outside pressure exceeds cabin pressure (the vessel is designed for cabin pressure greater than ambient; too much negative pressure can also make the cabin door hard to open).
**Dump valves** are safety valves operated automatically or by a cockpit switch to remove cabin pressure quickly — abnormal, maintenance or emergency use.
Some aircraft add an **emergency pressurization mode**: if the air conditioning packs fail, a valve admits a mixture of bleed air and ram air while the outflow valves close fully, preserving some pressurization.

</details>

<details>
<summary><strong>7. Gauges, operation and air distribution</strong> — how the crew sees it, and where the air goes</summary>

Three indications advise the crew: the **cabin altimeter**, the **cabin rate-of-climb (vertical speed) indicator**, and the **cabin differential pressure indicator** — separate or combined into one triple gauge; outflow valve position indicators are also common.
On digital aircraft the same data appears on the ECS page of EICAS/ECAM, and the panel remains mainly for manual control.
Normal operation is automatic, with standby and manual modes behind it. A **weight-on-wheels (WOW) switch** and **throttle position switches** coordinate the sequence: on the ground the safety valve is held open; advancing the throttles partially closes the outflow valve so pressurization begins smoothly during the takeoff roll; at landing the WOW switch reopens the safety valve so the cabin cannot pressurize on the ground in automatic mode.
Maintenance testing of the system is done in **manual mode**.
Conditioned air is ducted to ceiling vents, circulates down, flows out floor-level vents, then aft through the baggage compartments and under the floor to the outflow valve(s) at the aft pressure bulkhead.
**Gasper air** is cold air ducted to an adjustable overhead nozzle at each passenger station, fed by an inline fan.
Large aircraft divide distribution into **zones**, each with its own temperature selector and mixing valve; electronics bays also receive cooling air.
On the ground, a receptacle accepts conditioned air from a ground source through the aircraft's own ducting, saving engine and APU running time.

</details>

<details>
<summary><strong>8. Air cycle air conditioning</strong> — how a turbine aircraft cools bleed air</summary>

Air cycle air conditioning is used on most turbine-powered aircraft; the system is called the air conditioning **package**, or **pack**.
Bleed air is too hot for the cabin even at altitude. It first passes a **primary heat exchanger**, where ram air cools it (a fan draws air through on the ground; ram air doors modulate with flap position in flight).
The cooled air enters the **air cycle machine (ACM)** — a compressor and a turbine on one common shaft. The compressor raises the air's pressure and temperature.
The compressed air passes a **secondary heat exchanger** (ram air again), then enters the **turbine side** of the ACM: driving the turbine extracts energy, and the air **expands at the turbine outlet**, cooling to near freezing. Expansion through the turbine is what makes the cold.
Cooled air can no longer hold its water, so a **water separator** removes it before the cabin: foggy air is swirled through a fiberglass coalescer sock, water collects on the walls and drains out; a bypass valve covers a blockage.
A **refrigeration bypass valve** (also called the 35 °F valve or anti-ice valve) bypasses warm air around the ACM into the duct just upstream of the separator, keeping separator air **above freezing** so its water cannot ice up and block the flow.
Some bleed air **bypasses** the pack entirely; a mixing/temperature control valve blends this warm bypass air with the cold pack air to deliver the selected cabin temperature, under a temperature controller fed by thermistor sensors in the cabin and ducts.

</details>

<details>
<summary><strong>9. Refrigeration theory for the vapor cycle</strong> — the physics under the loop</summary>

**Vapor cycle air conditioning** is a closed system that moves heat from inside the cabin to outside; it only cools — it is **not** a source of pressurizing air. It is the standard system on reciprocating aircraft, which have no bleed air source.
Heat always flows from hot to cold. When a substance changes state, it absorbs or releases **latent heat** without changing temperature; heat added to a vapor after the change of state is **superheat**.
The **boiling point** of a liquid rises with pressure and falls as pressure drops: water boils at 212 °F under 14.7 psi, at about 226.4 °F under 20 psi, and at 194 °F under only 10 psi.
The refrigerant in most aircraft systems is **R134a** (tetrafluoroethane), boiling point approximately **−15 °F**, vapor pressure about 71 psi at 59 °F.
The older refrigerant **R12** degraded the ozone layer and has been replaced by R134a in most cases; the two must never be mixed or substituted for each other — seals and hoses can be damaged.
Liquid refrigerant boils violently at room conditions and freezes skin or eyes on contact — gloves, skin protection and goggles are required when handling it.

</details>

<details>
<summary><strong>10. The vapor cycle loop and its components</strong> — receiver dryer → expansion valve → evaporator → compressor → condenser</summary>

Follow the refrigerant: liquid R134a is stored under pressure in the **receiver dryer**, flows to the **expansion valve**, sprays into the **evaporator**, is drawn into the **compressor**, flows to the **condenser**, gives up its heat outside, condenses back to liquid, and returns to the receiver dryer.
The **compressor** and the **expansion valve** are the two components that divide the cycle: the **low side** (low pressure, low temperature) accepts heat; the **high side** (high pressure, high temperature) gives heat up.
The **receiver dryer** is the reservoir, downstream of the condenser and upstream of the expansion valve. Inside, filters strip particles and a **desiccant** captures water — water in refrigerant forms acid that attacks components, and can freeze into ice that blocks the cycle, worst at the expansion valve orifice, the coldest point.
A stand tube draws liquid from the bottom of the receiver dryer; a **sight glass** at its top shows the flow — **bubbles in the sight glass mean the system is low on refrigerant**.
The **expansion valve** meters refrigerant through a small orifice: high-pressure liquid emerges as a spray of tiny droplets at low pressure and temperature into the evaporator. A temperature-sensing bulb at the evaporator outlet works a diaphragm and needle so that just enough refrigerant is released to evaporate completely — too little leaves the vapor superheated and cooling weak; too much sends liquid toward the compressor, which is built to compress vapor only and can break.
In the **evaporator**, cabin air blown over the coils gives its heat to the refrigerant, which absorbs it to change from liquid to vapor — the **evaporator is where cabin heat is absorbed**. Cooled air returns to the cabin; water that condenses on the evaporator is collected and drained overboard.
The **compressor** receives low-pressure, low-temperature vapor and raises its pressure and temperature above outside air temperature; it is usually piston-type, engine-driven through an electromagnetic clutch, or electric/hydraulic motor-driven, and its oil circulates with the refrigerant.
In the **condenser**, outside air absorbs the refrigerant's heat and the vapor condenses back to high-pressure liquid. A fan pulls air through on the ground; some condensers lower into the airstream on a hinged panel that retracts at full power.
**Service valves** give access: Schrader-type on R12 systems, quick-disconnect fittings (deliberately incompatible) on R134a. A **compressor isolation valve** has three positions — back seated (normal operation), front seated (compressor isolated for oil service or replacement without losing the charge), intermediate (service port open).

</details>

<details>
<summary><strong>11. Vapor cycle servicing</strong> — recovery, vacuum, leak checks and charging</summary>

Releasing R12 into the atmosphere is illegal (EPA); capture **all** refrigerants for reuse with recovery/recycling equipment rather than venting them.
The **manifold set** connects with color-coded hoses: **red to the high side, blue to the low side**, yellow center hose to the refrigerant supply or vacuum pump. The low-side gauge is a compound gauge (vacuum in inches of mercury below atmospheric, psi above); the high-side gauge reads up to about 500 psi and shows no vacuum.
Before charging, the system is **evacuated**: a vacuum pump lowers the pressure so any water inside boils off at low temperature and is drawn out. A typical pump reaches about 29.62 in Hg, where water boils at 45 °F; the best vacuum is held **15–30 minutes** to ensure the system is moisture-free.
Evacuation is required any time the charge has fallen below atmospheric pressure, the refrigerant is lost, or the system has been opened; a system still holding pressure above atmospheric keeps air and water out and may simply be topped up.
**Leak detectors**: an electronic detector should sense leaks losing less than ½ ounce of refrigerant per year; soapy solution on fittings and UV-visible dyes are other methods; oil residue at a fitting betrays a leak. A system needing refrigerant added is a system suspected of leaking.
A depleted system is given about **50 psi** of refrigerant so leaks become detectable before a full evacuation and charge.
**Performance test**: air at the evaporator outlet or a nearby duct should read **40–50 °F** at full cold; normal pressures run about **10–50 psi low side** and **125–250 psi high side**, depending on ambient temperature and design.
**Feel test**: high-side lines (compressor to expansion valve) warm or hot; low-side lines and evaporator cool; no ice anywhere outside the system.
Ice on the evaporator — from low refrigerant, a faulty expansion valve or a failed feedback line — blocks heat exchange and must be investigated, not accepted.
Charge is measured **by weight** per the manufacturer's data; about **¼ ounce of compressor oil per pound of refrigerant** added is the standard allowance. Technicians working with refrigerant and equipment require **EPA certification**.

</details>

<details>
<summary><strong>12. Bleed-air and electric heating</strong> — the simpler ways to warm a cabin</summary>

Pressurized aircraft with air cycle systems get cabin heat by mixing bleed air with the cold pack air — no separate heater.
Some turbine aircraft without air cycle systems still heat with compressor bleed air mixed with ambient or return air through mixing, flow control and shutoff valves.
**Electric heating** passes current through heating elements, with a fan to move the warmed air, or floor/sidewall elements that radiate; it draws heavily on generator output, so it is uncommon in flight but useful for preheating the cabin on ground power.

</details>

<details>
<summary><strong>13. Exhaust shroud heaters and the carbon monoxide rule</strong> — simple heat, lethal failure mode</summary>

Most single-engine light aircraft heat the cabin with an **exhaust shroud heater**: ambient air is directed into a metal shroud (jacket) around part of the exhaust system, warmed by the exhaust, and sent through a firewall heater valve into the cabin — no electrical or engine power used, and the heat would otherwise be wasted.
The danger: **even the slightest crack in an exhaust manifold could send enough carbon monoxide into the cabin to be fatal.**
Leak checks are strict and frequent (as often as every 100 hours): pressurize the exhaust system with air and inspect with a soapy solution, or remove the exhaust and pressurize it submerged under water to reveal leaks.
Mufflers with welded studs to increase heat transfer multiply the potential leak points — every weld is a suspect.
Regardless of age or condition, an aircraft with an exhaust shroud heating system should carry a **carbon monoxide detection device** in the cockpit.

</details>

<details>
<summary><strong>14. Combustion heaters</strong> — a furnace of its own, with its own safety chain</summary>

A **combustion heater** is a heat source independent of the engines, burning fuel drawn from the aircraft's main fuel system.
Fuel and air are ignited in an **air-tight (sealed) inner combustion chamber**; combustion exhaust is funneled **overboard**.
**Ventilating air** — the air that will be warmed for the cabin — passes **between the combustion chamber and the outer shroud**, absorbs the heat by convection, and is channeled into the cabin. Combustion air and ventilating air never mix.
Combustion air is scooped from outside (or the heater's compartment) and kept at the right quantity and pressure by a blower; on the ground a ventilating air fan, controlled by a landing gear squat switch, moves the ventilating air until ram air takes over in flight.
The fuel path is guarded by **three safety switches** on the main solenoid: a **duct limit switch** (closes the valve if ventilating airflow is too low to keep duct temperature in limits), a **pressure switch** (fuel only when combustion air pressure exists — fuel is delivered only if there is air to mix with), and an **overheat switch** (closes the solenoid on over-temperature).
The **ignition** unit steps aircraft voltage up to fire a spark plug in the chamber; ignition is continuous while the heater is activated, and the correct spark plug per the manufacturer's approved data is essential.
The **thermostat** cycles a secondary fuel control solenoid at the chamber entrance: open to burn, closed when the selected temperature is reached, open again as temperature falls — that cycling is normal operation.
An **overheat switch** set above the duct limit switch cuts fuel before a fire can start, lights a cockpit warning, and the heater **cannot be restarted until maintenance determines the cause**.
Maintenance is routine but scheduled: clean filters, check spark plug wear, keep inlets unplugged, and inspect closely for fuel leaks and **cracks in the combustion chamber and shroud**; overhaul intervals must be followed.

</details>

<details>
<summary><strong>15. Forms of oxygen and how each is stored</strong> — gas, liquid, chemical, generated</summary>

Two ways defeat altitude: raise the **pressure** of the air (pressurization) or raise the **quantity** of oxygen in the mixture (an oxygen system). With supplemental oxygen alone, normal activity can be maintained up to about 40,000 feet.
**Gaseous oxygen** is colorless, odorless and tasteless; it does not burn itself, but **pure oxygen combines violently with petroleum products** — keep it away from fuel, oil and grease.
Gaseous oxygen is stored in **high-pressure cylinders typically painted green** (yellow and other colors exist).
Only **aviator's breathing oxygen** may be used: it is tested for water content (maximum 0.02 ml per liter) so moisture cannot freeze in the small passages of valves and regulators, and the words "Aviator's Breathing Oxygen" are marked on the cylinder.
**Liquid oxygen (LOX)** is made by cooling oxygen below **−183 °C** and stored in a Dewar bottle — an evacuated, double-walled insulated container. A little LOX becomes an enormous amount of gas, but handling difficulty and expense keep LOX mostly military (and some medical helicopter use).
**Chemical (solid) oxygen**: sodium chlorate **candles** produce oxygen as they burn when ignited (spring-loaded firing pin and cap, or an electric hot wire). Once lit, a candle **cannot be extinguished**; it delivers a steady flow for typically **10–20 minutes**, then the generator must be replaced. Candles are inert below 400 °F, have a long shelf life, weigh about a third of an equivalent gaseous system, and are the standard passenger backup on pressurized aircraft — but they are hazardous material in transport, packed with ignition devices deactivated.
**OBOGS** (onboard oxygen generating systems) pass engine bleed air through a **molecular sieve** that separates out the oxygen — no ground supply needed; military today, civil use anticipated.

</details>

<details>
<summary><strong>16. Oxygen cylinders: hydrostatic test and service life</strong> — the numbers stamped at the neck</summary>

Traditional steel cylinders are rated **1,800–1,850 psi** (and can hold up to 2,400 psi); lighter options are aluminum-shell/Kevlar®-wrapped composites and heavy-walled all-aluminum cylinders.
Cylinders are certified to DOT specifications; the manufacture date, certification number and later hydrostatic test dates are **stamped near the neck** (composites use placards, sealed under clear epoxy when updated).
A **hydrostatic test** fills the cylinder with water and pressurizes it to **5⁄3 of its certified rating**; it must not leak, rupture, or deform beyond an established limit.
Per the workbook's cylinder table: **3AA steel** — test every **5 years**, unlimited service life; **3HT steel** — every **3 years**, retired after **24 years or 4,380 fillings**; **DOT-SP-8162 composite** — every **5 years** (extended from 3), 15-year service life; **3AL aluminum** — every 5 years, unlimited life.
A cylinder is considered **empty below 50 psi**: below that, moist air may have entered, risking internal corrosion and ice clogging a valve passage. **Any installed tank allowed to fall below 50 psi should be removed from service** — and an out-of-date cylinder is removed and replaced with a serviceable unit, never returned to service on an expired test.

</details>

<details>
<summary><strong>17. Oxygen delivery: continuous-flow and demand systems</strong> — how the oxygen reaches the user</summary>

Systems are characterized by their regulator: **continuous-flow** and **demand-flow**; transport aircraft often combine both, plus portable equipment.
In a **continuous-flow** system, once the valve is opened the flow is continuous — **even while the user exhales, or the mask is not in use**, a preset flow continues until the tank valve is closed.
Final flow at each station is set by a **calibrated orifice** in each mask (crew orifices larger than passenger ones); **rebreather** bags and cannulas capture exhaled oxygen to be inhaled on the next breath, cutting waste.
Manual continuous-flow regulators are adjusted by the crew as altitude changes; automatic ones use an **aneroid** that opens the flow as altitude rises.
As an emergency system on pressurized aircraft, depressurization deploys continuous-flow masks from the passenger service units; pulling the mask starts its flow.
In a **demand-flow** system, oxygen is delivered **only as the user inhales** — nothing is wasted during hold and exhalation, so the supply lasts longer. Demand systems serve the crew on high-performance and transport aircraft, with close-fitting masks.
The system pressure-reducing valve drops cylinder pressure to roughly **60–85 psi** for the individual regulators, which come in two types: **diluter-demand** (mixes cabin air with the oxygen; an aneroid leans the mixture richer with altitude until, at about **34,000 feet**, it meters **100 percent oxygen**; the user can select 100 percent or emergency continuous flow at any time) and **pressure-demand** (forces oxygen into the lungs under pressure — used on aircraft that regularly fly at **40,000 feet and above**).
**Flow indicators** give quick proof the system is working — a moved lightweight object, a colored pith ball in a window, or a blinker that flashes on inhalation; many double as flow adjusters.
An **electronic pulse demand (EDS)** unit senses the start of inhalation and delivers timed pulses of oxygen, saving what continuous flow loses during exhale, and adjusts dose with altitude.

</details>

<details>
<summary><strong>18. Oxygen plumbing, valves and the adiabatic-compression fire</strong> — why oxygen work is slow and clean</summary>

High-pressure oxygen lines are usually **stainless steel**; low-pressure lines are typically aluminum; flexible plastic hose delivers oxygen to the masks.
Installed tubing is identified with color-coded tape: a **green band overprinted "BREATHING OXYGEN"** with a black rectangular symbol on a white border strip, at each end and at intervals along the run.
Five valve types are common in high-pressure gaseous systems: filler, check, shutoff, pressure reducer, and pressure relief.
Oxygen shutoff valves are **designed to open slowly** — and technicians open **all** oxygen valves slowly. The reason is **adiabatic compression**: oxygen rushing into a low-pressure area can reach sonic velocity; if it strikes an obstruction it compresses so fast no heat escapes, the temperature soars past the ignition point of whatever it hits, and a fire or explosion results — under high pressure and temperature in pure oxygen, even stainless steel can ignite.
Cylinder valves and high-pressure systems carry a relief valve ported to a **blowout disk**, usually green, visible on the fuselage skin during walk-around; a **missing green disk** means the relief valve has opened — investigate before flight.
Cleanliness is the standing rule: components are cleaned with **nonpetroleum** cleansers before installation, and only **oxygen-compatible** thread lubricant/sealers (or Teflon® tape started at least two threads from the fitting's end) may be used — petroleum-based sealers are forbidden.

</details>

<details>
<summary><strong>19. Oxygen servicing and safety discipline</strong> — leak tests, filling, purging, and the 50-foot rule</summary>

**Leak testing**: use **oxygen-safe leak check fluid** — a soapy liquid free of anything that might react with pure oxygen or contaminate the system — applied to fittings and mating surfaces; bubbles show the leak.
If a fitting leaks, check its torque; if torque is correct and it still leaks, **release the pressure**, then examine or replace the fitting. **Never tighten a leaky oxygen fitting while the system is charging** — isolate the supply in the cylinder and depressurize first (high-pressure sections run up to 1,850 psi).
**Draining** is done outside wherever possible, flowing the system empty in a safe area — through the masks, or the refill valve on systems without check valves.
**Filling**: consult the manufacturer's manual first. Open valves slowly and fill slowly to avoid overheating; purge the refill hose of air before transfer; check pressures frequently. No pump is used — oxygen flows from higher pressure to lower, so a fill cart's cylinders are opened **in ascending pressure order**, each flowing until pressures equalize, until the target pressure is reached.
**Temperature compensation is mandatory**: fill to the pressure the manufacturer's chart lists for the ambient temperature — higher than 1,800/1,850 psi on hot days, less than maximum on cold days.
**Purging**: a system that has been opened, or depleted for more than **2 hours**, or is suspected contaminated must be purged — moisture is the main contaminant. Flow oxygen through the sound system (as little as 10 minutes at delivery pressure; up to 30 minutes at elevated pressure on some systems). Nitrogen or dry air may blow out lines during maintenance, but a **final purge with pure oxygen** is required before the system is serviceable.
**Fire prevention around oxygen work**: maintenance outside where possible; fire extinguisher on hand; cordon the area and post "NO SMOKING" — **no smoking or open flames within a minimum of 50 feet**; avoid power-on checks and use of the aircraft electrical system.
**Hands, clothes and tools clean and grease-free**; use only tools dedicated to oxygen systems; protective caps and plugs on all open components; **no adhesive tape**; cylinders stored in a designated cool, ventilated area away from petroleum products and heat.
Do not start maintenance until the supply cylinder valve is closed and system pressure is released; unscrew fittings slowly to let residual pressure dissipate; every opening of the system ends with a **pressure and leak check**; use no lubricant, sealer or cleaner unless specifically approved for oxygen use.
Oxygen lines keep at least **2 inches of clearance** from moving parts, electrical wiring, fluid lines and hot ducts.
Masks and hoses are inspected for leaks, holes and tears (usually remedied by replacement); reusable masks are cleaned with petroleum-free cleaners/antiseptics; smoke masks cover eyes, nose and mouth and plug into the demand regulators.

</details>

---

## 3. Formulas and worked numbers

| Quantity | Workbook anchor | Worked example |
|---|---|---|
| Cabin differential pressure | ΔP = cabin pressure − ambient pressure ("Pressurization Terms"; Figure 16-41) | Cabin altitude 8,000 ft → cabin pressure 10.92 psi. At 40,000 ft ambient is 2.72 psi → ΔP = 10.92 − 2.72 = **8.20 psid**. At 24,000 ft ambient is 5.70 psi → ΔP = 10.92 − 5.70 = **5.22 psid** |
| Sea-level pressure equivalents | 1 atm = 14.7 psi = 29.92 in Hg = 760 mm Hg = 1,013.2 hPa ("Atmospheric Pressure") | The reference point every pressurization number is measured against |
| Blood oxygen saturation vs altitude | "Oxygen and Hypoxia" | Sea level ≈ 100% · 10,000 ft ≈ 90% · 15,000 ft ≈ 81% · 22,000 ft ≈ 68% · 25,000 ft ≈ 50% (unconsciousness in ~5 min) |
| Hydrostatic test pressure | Test pressure = 5⁄3 × certified rating ("Oxygen Storage Cylinders") | A cylinder rated 1,800 psi is water-pressurized to 1,800 × 5⁄3 = **3,000 psi** for the test |
| Boiling point vs pressure | Water: 10 psi → 194 °F · 14.7 psi → 212 °F · 20 psi → 226.4 °F ("Theory of Refrigeration") | The same pressure–boiling relation the vacuum pump exploits: at 29.62 in Hg vacuum, water boils at 45 °F and leaves the system as vapor |
| Cabin rate of change | Typical controlled rates 300–500 fpm ("Control of Cabin Pressure") | The comfort limit the controller's rate selector enforces |
| Oxygen cylinder "empty" line | Below 50 psi = empty → remove from service ("Oxygen Storage Cylinders") | Also the minimum pressure every fill-cart cylinder must hold before use |

---

## 4. One-screen summary

- Air is 78/21 nitrogen/oxygen at any altitude — it is the **pressure** that falls, and pressure is what pushes oxygen into the blood.
- Hypoxia ladder: 90% saturation at 10,000 ft, 81% at 15,000, 68% at 22,000, ~50% at 25,000 → unconsciousness. CO poisons by occupying hemoglobin; hyperventilation mimics hypoxia by washing out CO₂.
- Pressurization = constant inflow, **controlled outflow**. Isobaric mode holds a cabin altitude; constant differential caps the ΔP; the system switches modes automatically before the structural limit.
- Safety chain: safety valve (opens 8–10 psid), altitude limiter, negative relief valve (opens inward), dump valve.
- Air cycle pack: bleed air → primary heat exchanger → ACM compressor → secondary heat exchanger → **expansion turbine (the cold is made here)** → water separator (35 °F bypass valve guards its ice).
- Vapor cycle: receiver dryer → expansion valve → **evaporator (absorbs cabin heat)** → compressor → condenser (rejects heat outside). Compressor and expansion valve divide low side from high side. Bubbles in the sight glass = low on refrigerant.
- Exhaust shroud heater: free heat, lethal crack — CO. Combustion heater: sealed chamber burns, ventilating air warms **around** it, exhaust goes overboard; three safety switches guard the fuel.
- Oxygen: green high-pressure cylinders, aviator's breathing oxygen only (≤0.02 ml/L water); hydrostatic test at 5⁄3 rating; below 50 psi the cylinder is empty and comes out of service.
- Continuous flow flows even on the exhale; demand flow delivers only on inhalation; diluter-demand reaches 100% O₂ at ~34,000 ft; pressure-demand serves 40,000 ft and above.
- Oxygen discipline: clean grease-free hands/tools, open every valve **slowly** (adiabatic compression ignites), leak-test with oxygen-safe fluid, never tighten a fitting while the system is charging, no flames within 50 feet.

---

## 5. Application & exam traps

- **"How is cabin pressure controlled?"** — by regulating the **outflow** valve while inflow stays roughly constant. Any answer that varies the inflow or "seals the cabin" is wrong — and it appears in the bank twice (AF-240-002, AV-SP-05-009).
- **Safety valve vs negative relief valve**: the safety (positive relief) valve opens **outward** at a preset differential (8–10 psid) to protect the structure from overpressure; the negative relief valve opens **inward** when outside pressure exceeds cabin pressure (AF-240-003 vs AF-240-004 — the classic swapped pair).
- **Where is the cold made in an air cycle pack?** At the **expansion turbine** of the ACM — the heat exchangers only pre-cool; expansion after driving the turbine drops the air to near freezing (AF-240-007).
- **Evaporator vs condenser**: the evaporator is inside the cabin loop and **absorbs** heat (refrigerant boils there); the condenser is outside and **rejects** heat (refrigerant condenses there). The exam swaps their functions and their positions in the loop (AF-240-005).
- **Expansion valve**: it **drops** the refrigerant's pressure and temperature before the evaporator — it does not compress anything; the compressor is the only pressure-raiser in the loop (AF-240-006).
- **Water separator purpose**: it removes the water the cooled air can no longer hold, **before** that air reaches the cabin; the related ice trap is inside the separator itself, guarded by the 35 °F refrigeration bypass valve (AF-240-008).
- **Combustion heater air paths**: combustion air burns inside the sealed chamber and its exhaust goes overboard; **ventilating** air flows around the chamber and into the cabin. An answer that routes combustion exhaust into the cabin air describes the exhaust-shroud failure, not the combustion heater (AF-240-009).
- **Exhaust shroud crack** = carbon monoxide in the cabin air — odorless, and hemoglobin prefers it to oxygen (AF-240-010).
- **Heater won't light / short-cycles**: chase the chain the heater is built from — ignition, fuel supply (pump, filter, solenoids), and the thermal safety switches (duct limit, overheat) — and remember an overheat trip locks the heater out until maintenance finds the cause (AF-240-011).
- **Oil or grease + oxygen**: not a cleaning preference — pure oxygen combines violently with petroleum products; hands, clothing and tools stay grease-free and only oxygen-approved materials touch the system (AF-240-012).
- **Continuous-flow means continuous**: flow continues during exhalation and while the mask hangs unused, until the valve closes — that waste is exactly what demand systems and rebreathers exist to cut (AF-240-013).
- **Hydrostatic date past due** = the cylinder does **not** go back into service until the test is accomplished — no exceptions for "it looks fine" (AF-240-014).
- **Leak-check fluid**: oxygen-safe soap solution only, and **remove all traces afterwards**; never tighten a connection while the system is charged (AF-240-015).

---

## 6. Agency complements — what each curriculum does with this topic

- **TC (Airframe 24.0, "Cabin & Atmospheric Control Systems"):** the listing anchors A12 here; the AME bank's TC 24.0 set examines exactly this chapter's four blocks — pressurization (24.1), air conditioning (24.2), heating (24.3), oxygen (24.4) — plus the SPE avionics-side topics 19.1 (pressurization) and 19.4 (oxygen). Demonstrated in the confrontation: 17 items, all CONFERE.
- **FAA (AMA — Airframe, cabin environmental systems):** the workbook **is** the FAA source; the FAA bank's environmental set belongs to the FAA phase of the listing (§9), not to this wave.
- **ANAC (CEL.14, "Sistema pneumático, pressurização e ar condicionado"):** the listing anchors A12 here; the ANAC bank's cabin set belongs to the ANAC phase (§9).
- **EASA:** no badge and no delta — blocked until the Part-66 Appendix I map is imported and verified (listing §2.3).

---

## 7. References & traceability

- **Workbook (sole sheet source):** FAA-H-8083-31B, Chapter 16, "Cabin Environmental Control Systems" — sections: Physiology of Flight (Composition of the Atmosphere; Human Respiration and Circulation — Oxygen and Hypoxia; Hyperventilation; Carbon Monoxide Poisoning); Aircraft Oxygen Systems (Forms of Oxygen and Characteristics; Oxygen Systems and Components; Chemical Oxygen Systems; LOX Systems; Oxygen System Servicing; Oxygen System Inspection and Maintenance); Aircraft Pressurization Systems (Pressure of the Atmosphere; Pressurization Terms; Pressurization Issues; Sources of Pressurized Air; Control of Cabin Pressure; Pressurization Gauges; Pressurization Operation; Air Distribution; Cabin Pressurization Troubleshooting); Air Conditioning Systems (Air Cycle Air Conditioning; Vapor Cycle Air Conditioning and its servicing); Aircraft Heaters (Bleed Air Systems; Electric Heating Systems; Exhaust Shroud Heaters; Combustion Heaters). Full text read from the project copy (Vol. 2 PDF) on 2026-12-01.
- **Confrontation co-source (bank verification only, not a sheet source):** AC 43.13-1B, Chapter 9, Section 4 (Oxygen Systems), ¶9-47–¶9-51 — the oxygen-servicing doctrine four AF-240 items cite; verified paragraph by paragraph in the confrontation report (¶9-47b system types; ¶9-48a(3) hydrostatic retest rule; ¶9-49b(2)(b) oil/grease caution; ¶9-49b(2)(d) castile-soap leak test).
- **Bank confrontation:** `confronto-cabin-atmosphere.md` (same folder) — 17 items confronted (AF-240 ×15 + AV-SP-05-007/009): **CONFERE 17 · DIVERGE 0 · SEM LASTRO 0**; zero content dossiers; one observation (OBS-1) and one structural flag (F-1: the AF-240 set is entirely draft-status).
- **Listing:** `mapa-agencias-e-listagem-v2.md` §6.2 (A12), §9 (production order — wave 23).

**Three-review gate (listing §3):** (1) *Technical* — every statement above traced to Chapter 16 text read in full; numbers cross-checked between the chapter's text, tables and worked figure (differential-pressure example, Figure 16-41; cylinder table, Figure 16-10). (2) *Editorial* — units follow the workbook's own section order (physiology → oxygen → pressurization → air conditioning → heating, re-sequenced only to put pressurization before the air cycle system that serves it); terms defined at first use; no content from outside the workbook. (3) *Fidelity* — nothing taught that the workbook does not teach: humidity control and ozone are carried only as far as the workbook carries them (flag N-1); no manufacturer troubleshooting chart is invented for heater faults (the workbook assigns troubleshooting to manufacturer data); AC 43.13-1B doctrine was used to verify bank items, never copied into this sheet. **Gate: PASS WITH FLAGS (N-1, N-2).**
