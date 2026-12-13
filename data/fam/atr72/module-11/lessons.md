# FAM One · ATR 72 — Module 11: Powerplant: PW127 & Hotel Mode (ATA 70)

*Familiarization level. This module teaches you the ATR 72's powerplant the way a ramp and transit mechanic meets it: which engine is actually fitted to the anchor variant of this course, how it is controlled, how it starts, the famous hotel mode that replaces an APU, what the instruments tell you, and how you service and stay safe around it. It is NOT a type course and it does NOT certify you on the type.*

*Start-from-zero brief: this module carries the same variant discipline as Module 10. The module is named for the **PW127** family because that is the engine line the later ATR 72 standards fly with — but the anchor variant of this course, the **ATR 72-202**, is powered by the **PW124B**, the earlier member of the same P&WC PW100 family. The deck behind this module states both fits on its opening slides, and this module does the same: the family first, then the -202 fit, with every rating scoped to the variant it belongs to.*

---

## Lesson 11.1 — The PW127 Family and the -202 Fit

The ATR 72's engines all come from Pratt & Whitney Canada's **PW100 family** of turboprops. The family architecture is shared: a **three-shaft** engine with **two centrifugal compressors** (a low-pressure and a high-pressure impeller), **two single-stage axial gas-generator turbines**, and a **two-stage free power turbine** that drives the propeller through a **two-stage reduction gearbox** — free, meaning the power turbine is mechanically independent of the gas generator, so the propeller can be held still while the engine core runs (Lesson 11.4 lives on that fact).

Which family member you get depends on the variant, and the deck's opening slides draw the line exactly where the type certificate does. The **ATR 72-202 is powered by the PW124B**, certified at **2,160 shp for normal take-off** with a **reserve take-off rating of 2,400 shp** (the maximum take-off rating, available for five minutes, used with one engine inoperative — the rating the ATPCS uptrim of Module 10 calls on). The **PW127 and PW127F** belong to the later **ATR 72-212 and 72-212A** standards, certified at **2,475 shp for take-off** with a **2,750 shp reserve** — more power for hot-and-high performance, driving the six-bladed 568F propeller of Module 10 instead of the -202's 14SF-11. Quoting 2,475 shp for a -202 is the classic variant error of this module; do not make it.

Around the engine sit the systems this module walks through: engine control and fuel control, the oil system, air (bleed and cooling), indication, and ignition and starting. The cockpit works the installation through two levers per engine on the pedestal — the **power lever** and the **condition lever** — whose division of labour is Lesson 11.2.

**On the ramp:** name the engine before you name a number. A -202 nacelle contains a PW124B at 2,160/2,400 shp; the PW127 figures belong to the -212/-212A parked on a different line of the type certificate.

**Key terms:** *PW100 family* — P&WC's turboprop family powering all ATR 42/72 variants. *PW124B* — the ATR 72-202 engine: 2,160 shp take-off, 2,400 shp reserve. *PW127/PW127F* — the later -212/-212A engines: 2,475 shp take-off, 2,750 shp reserve (NOT the -202). *Free power turbine* — the two-stage turbine, independent of the gas generator, that drives the propeller via the reduction gearbox. *Reserve take-off power* — the higher rating available with one engine inoperative.

---

## Lesson 11.2 — Engine Controls and EEC Logic

The two pedestal levers divide the work cleanly. The **power lever (PL)** commands power: through the **HMU (hydro-mechanical unit)** it meters fuel from **MAX REV through ground idle (GI) and flight idle (FI) to the take-off notch and MAX PWR**, and at the same time it works the **PCU** to set blade angle in the beta range (Module 10). The **condition lever (CL)** works the **PCU directly** to govern propeller speed and to feather, and — through an interconnecting rod between HMU and PCU — it also works the HMU's **HP fuel shut-off valve**, which is why the CL's last position is **FUEL SO**: feather first, then fuel shut off. CL positions are **FUEL SO, FTR, MIN RPM and MAX RPM**.

Above the hydromechanics sits the **EEC (electronic engine control)**. The EEC trims the HMU through a **stepper motor**, scheduling fuel flow against power lever angle, the **PWR MGT selector** setting, outside conditions and bleed configuration, using torque signals from the reduction gearbox probes (Lesson 11.5). Engine **trim** is set with switches on the right-hand maintenance panel, and the trimming procedure is done **one engine at a time, with the other engine held at 50% torque** on its indicator. The EEC remembers what it has seen: its **fault codes** can be stored and read out through the **FDEP (flight data entry panel)** (the store's exact capacity is parked as VALIDAR in the workpapers), and when a fault is detected the EEC reports to the **MFC**, which lights a **BITE LOADED** indication in orange on the maintenance panel.

The failure logic is the part to remember. If the EEC detects a **serious fault** — one that could corrupt the accuracy of engine control — it **ceases control and issues a FAIL FIX signal**: the HMU stepper motor **freezes** at its current fuel setting, the amber **EEC FAULT legend** lights and the crew alerting system is activated. The engine keeps running on frozen, hydromechanical control; it does not shut down. A related EEC slave is the **handling bleed valve (HBV)**, mounted in the exhaust duct: it bleeds **LP compressor (P2.5) air** overboard to preserve surge margin, scheduled open at low power lever angles in EEC mode and closed at high ones, opening again during critical accelerations at altitude and during decelerations, and still available on an NH-based schedule if the EEC is off and the engine is in manual mode (the schedule's exact angles and speeds are deck-only values, parked in the workpapers and not taught as numbers here).

**On the ramp:** an EEC FAULT legend does not mean a dead engine — it means an engine running on frozen hydromechanical control that must not be dispatched without the maintenance action the fault codes (read them on the FDEP) call for.

**Key terms:** *HMU* — hydro-mechanical unit; meters fuel under EEC trim. *EEC* — electronic engine control; trims the HMU via a stepper motor. *FAIL FIX* — the EEC failure state: control frozen at the current fuel setting. *FDEP* — flight data entry panel, used to read the EEC's stored fault codes. *HBV* — handling bleed valve, EEC-controlled LP compressor bleed for surge margin. *PWR MGT* — power management selector (TO/CLB/MCT/CRZ).

---

## Lesson 11.3 — Starting and Ground Operation

Each engine's ignition system is **duplicated end to end**, so a single failed channel can be worked around by selection. Starting and ignition are controlled from the **ENG START panel**: the ENG START selector can power **one igniter (A or B) or both**, which is also how a single failed igniter is worked around. Two memo-panel lights tell the story from the cockpit: a **CONT light** shows that continuous ignition is in use — the selection recommended in adverse atmospheric conditions, so the engine relights itself if it flames out — and a **blue IGN light** shows ignition active for a relight or a manual selection.

The starting sequence itself is a normal free-turbine start: the starter turns the gas generator, ignition is selected, fuel is introduced by advancing the condition lever out of FUEL SO, and the engine accelerates to ground idle, where the propeller — remember, an independent free turbine — settles into beta control under the power lever at **GI (ground idle)**. During the start the **HBV stays closed (de-energised)**, keeping all the compressor's air for the acceleration; the handling bleed only joins in once the engine is running and the EEC begins scheduling it (Lesson 11.2). On the ground the engine is then worked entirely in the beta range: GI for taxi-out readiness, reverse for pushback-free manoeuvring and short stops, with the condition lever setting the governed NP (MAX RPM for take-off, MIN RPM to spare the ears and the brakes on the ground).

Ground operation has one more state that no other airliner has, and it is important enough to get its own lesson next: **hotel mode**, in which the right engine runs with its propeller braked still.

**On the ramp:** during a start, your world is the danger zone discipline of Module 10 plus one addition — an engine at ground idle with a turning propeller and a live exhaust. Nobody crosses the disc plane, nobody stands in the exhaust path, and the start is aborted by signal, never by walking in.

**Key terms:** *ENG START panel* — the panel controlling starting and igniter selection (A, B or both). *CONT* — continuous ignition selection/light, used in adverse weather. *IGN* — blue memo light showing ignition active (relight or manual). *Ground idle (GI)* — the power lever's ground detent; the engine's normal ground running state in beta control.

---

## Lesson 11.4 — Hotel Mode and the Propeller Brake

The ATR 72 in standard configuration has **no APU**. What it has instead is unique in the airliner world: a **propeller brake on the right (No. 2) engine only**. Engage the brake and the right propeller is held **stationary** while its engine keeps running — the free power turbine makes this possible, because the gas generator does not need the propeller to turn. The running engine then does an APU's two jobs: it is a source of **DC electrical generation** and of **pneumatic air** for air conditioning. This is **hotel mode**, and the ATA 61 deck lists the propeller brake among the -202's propeller system components for exactly this reason.

Hotel mode is why you will see an ATR parked at a stand with one engine audibly running and its propeller stopped. It lets the aircraft keep lights, power and cabin air at stands with no ground power unit, at the price of a running engine: noise, exhaust, fuel burn and a propeller that is only ever one brake failure away from turning. The limitation that governs ramp work follows from what hotel mode is — one engine running with its propeller stopped: **hotel mode may not be used while refuelling**. Treat the right propeller's disc as a live danger zone for the whole time the engine runs, brake or no brake. (More specific hotel-mode limitation text sighted publicly for a later variant is parked as VALIDAR in the workpapers; it is not taught as -202 data here.)

Hotel mode reaches into the engine's own systems. With no propeller slipstream, the **air-cooled oil cooler (ACOC)** loses its normal airflow: the cooler stays in circuit and the thermal actuator **opens the oil cooler flaps** so the cooler can still shed heat, keeping oil temperature under control while the engine idles on the stand (Lesson 11.6 covers the cooler in normal operation). When hotel mode is no longer needed, the engine is shut down from the pedestal in the normal way — or the brake is released and the propeller unfeathered into a normal engine state for departure.

**On the ramp:** a stopped right propeller with a running engine is hotel mode, not a shutdown aircraft. Keep out of the disc plane, keep clear of the exhaust, and never refuel during it.

**Key terms:** *Hotel mode* — right engine running with its propeller braked stationary, supplying electrical power and air on the ground. *Propeller brake* — the hydraulically operated brake, right engine only, that holds the propeller still in hotel mode. *APU* — auxiliary power unit; the ATR 72 has none in standard configuration — hotel mode is the substitute.

---

## Lesson 11.5 — Engine Indications and Limits

Engine parameters are presented on the **central instrument panel**, and the set is the classic turboprop one: **torque (TQ)**, **propeller speed (NP)**, **inter-turbine temperature (ITT)**, **high-pressure compressor speed (NH)**, **low-pressure compressor speed (NL)**, **fuel temperature**, **fuel flow / fuel used (FF/FU)**, and **oil temperature and oil pressure**. Torque is the primary power indication — it is the number the ATPCS watches and the number the ratings of Lesson 11.1 are flown by.

Torque sensing is duplicated at the source. **Two electromagnetic torque probes are mounted on the reduction gearbox casing (at the 4 and 8 o'clock positions)**. Their signals are split by design: one feeds the **AFU**, which drives the **analogue torque pointer**, and the other feeds the **EEC**, which drives the **digital torque readout** (and uses torque for power management), with a further signal held as backup. The split matters for fault reading: an HBV failure drives the torque display to **"---"**, while failure of the second torque sensor shows **"000"** — the indication itself tells you which path has failed. NH and NL are **presented together in the engine instrument group**, as primary flight-deck indications. (The detailed instrument presentation is parked as VALIDAR in the workpapers.)

Limits reach the crew through the alerting system as much as through the gauges. The worked example in the deck is oil pressure: a **low-pressure switch on the right side of the engine** signals the MFCs when oil pressure falls to its low threshold, and they generate the **ENG 1 (ENG 2) caption on the crew alerting panel, the continuous repetitive chime and the master WARNING** (the switch's exact threshold is parked as VALIDAR in the workpapers). The test and maintenance panels complete the picture: the engine test panel carries the **propeller feather pump test switch** (inhibited in flight, for safety) and the **low pitch test switch**, whose <FI and >FI positions test the low-pitch protection and its solenoid — in both cases the LO PITCH light comes on (Module 10).

**On the ramp:** learn the indication set as a sentence — TQ for power, NP for the propeller, ITT for temperature, NH/NL for the core, oil pressure and temperature for the engine's health. A caption plus a chime plus a warning is the aircraft insisting; a frozen "000" or "---" is the indication system confessing which of its own paths has died.

**Key terms:** *TQ* — torque, the primary power indication. *ITT* — inter-turbine temperature. *NH / NL* — HP and LP compressor spool speeds, shown on one combined indicator. *Torque probes* — the two RGB-mounted electromagnetic sensors feeding AFU (analogue) and EEC (digital). *CAP* — crew alerting panel.

---

## Lesson 11.6 — Powerplant Servicing and Safety

The engine **oil system is a closed system** that lubricates the turbomachine (bearings and accessory gearbox), the **propeller reduction gearbox** and the accessory drives, holding oil at the right temperature and pressure in all operating conditions. Cooling is shared between two coolers. The **FCOC (fuel-cooled oil cooler)** cools the reduction gearbox oil **using the fuel as the heat sink**; its **thermostatic bypass valve** opens when the oil is cold, so oil bypasses the cooler, and closes when the oil is hot, so all the oil is cooled (the bypass's exact temperatures are parked as VALIDAR in the workpapers). The **ACOC (air-cooled oil cooler)** is worked by a **thermal actuator in contact with the oil**, which moves the cooler **flaps at the nacelle outlet: flaps closed below 71 °C**, opening as the oil warms; a thermostatic bypass line lets oil skip the cooler entirely on cold days. (In hotel mode the ACOC's airflow reverses — Lesson 11.4.)

The engine fuel system delivers metered fuel matched to the power lever and the engine's limits: fuel from the aircraft tanks passes through a **fuel heater** (whose outlet temperature is indicated on the central panel) and a **low-pressure filter**, through the fuel pump unit and the **HMU**, which meters the fuel — excess returning to the pump inlet — and also supplies the **jet pump in the feeder tank**. A **FUEL CLOG light** warns when the pump filter is clogging and its bypass opens. Metered fuel reaches the nozzles through a **flow divider**. Servicing awareness on the ramp is therefore: oil state and cooler flap position tell you about thermal health; a FUEL CLOG caption is a filter asking for attention, not a light to acknowledge and forget; and the EEC's stored fault codes (Lesson 11.2) are read and cleared only as the maintenance data directs.

Safety around this powerplant is the sum of the module: the propeller danger zone (Module 10) in front, the **exhaust and intake** hazards at the nacelle — a running gas generator ingests and exhausts with real force — **hotel mode discipline** (Lesson 11.4), and hot, pressurised oil and fuel systems that are serviced only in the states and sequences the current maintenance data prescribes. Familiarization gives you the map; the approved data gives you the job.

**On the ramp:** service what the transit check asks, in the order it asks, and report what the aircraft shows you — a cooler flap stuck shut, a FUEL CLOG light, an oil pressure caption — instead of normalising it. On a free-turbine turboprop, small thermal and indication clues are the early chapters of every big failure story.

**Key terms:** *FCOC* — fuel-cooled oil cooler; cools RGB oil with fuel, thermostatic bypass. *ACOC* — air-cooled oil cooler; thermal-actuator flaps, closed below 71 °C. *FUEL CLOG* — caption for a clogging fuel pump filter with bypass open. *Flow divider* — the unit distributing metered fuel to the nozzles.

---

## Licence bridge — Module 11

Gas-turbine powerplant study for the licence (EASA Module 15 / TC powerplant syllabus) assumes exactly this architecture — free-turbine turboprops, hydromechanical fuel control trimmed electronically, torque as the primary power indication, and APU-substitute ground operation. Hotel mode is the ATR's signature answer to a generic licence question — how does an aircraft power itself on the ground without ground equipment? — and the PW124B/PW127 split is your standing reminder that ratings belong to variants, not to aircraft names.

## Module 11 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACOC | Air-cooled oil cooler; thermal flaps closed below 71 °C oil temperature |
| CAP | Crew alerting panel |
| EEC | Electronic engine control; trims the HMU through a stepper motor |
| FAIL FIX | EEC serious-fault state: fuel control frozen at the current setting |
| FCOC | Fuel-cooled oil cooler; cools RGB oil using fuel as the heat sink |
| FDEP | Flight data entry panel; reads the EEC's stored fault codes |
| HBV | Handling bleed valve; EEC-controlled LP compressor bleed for surge margin |
| HMU | Hydro-mechanical unit; meters engine fuel |
| Hotel mode | Right engine running, propeller braked still — ground power and air without an APU |
| ITT | Inter-turbine temperature |
| NH / NL | HP / LP compressor spool speeds |
| Propeller brake | Hydraulic brake, right engine only, holding the propeller in hotel mode |
| PW124B | ATR 72-202 engine — 2,160 shp take-off / 2,400 shp reserve |
| PW127 / PW127F | ATR 72-212 / -212A engines — 2,475 shp take-off / 2,750 shp reserve (NOT the -202) |
| TQ | Torque — the primary power indication |
