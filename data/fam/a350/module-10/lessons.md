# FAM One · A350 — Module 10: Air Conditioning, Ice & Rain, Oxygen & Fire Protection

*Familiarization level. Four ATA chapters that keep people alive and comfortable: ATA 21 conditions and pressurizes the air, ATA 30 keeps ice and rain from defeating the aircraft, ATA 35 supplies breathing oxygen when the air itself fails, and ATA 26 detects and fights fire. On a transit you will touch all four — a pack message, a windshield check, an oxygen quantity, a fire test.*

*Start-from-zero brief: an airliner at cruise flies where the outside air is too thin and too cold to breathe. So the aircraft carries its own atmosphere: packs cool hot engine bleed air and feed it to the cabin, a pressure system holds that air in, oxygen systems stand ready if pressure is lost, heaters and hot air keep ice off critical surfaces, and fire systems watch every zone where heat, fuel or waste could start a fire.*

---

## Lesson 10.1 — Packs and Flow Control

Bleed air arrives hot from the pneumatic system, and the first thing it meets on each side of the aircraft is an **ozone converter**, which turns the ozone in the hot air into oxygen. Each side's flow control subsystem then has **two pack flow sensors, one pack inlet pressure sensor, one pack inlet temperature sensor and two Flow Control Valves (FCVs)**.

For each pack, **only one FCV is active at a time**: it regulates how much bleed air flows into the pack and the trim air manifold, and **if it fails, the adjacent FCV takes over**. One **Air System Control Unit (ASCU) per pack** does the thinking — it calculates flow demand and actual flow from the sensors and drives the FCV solenoids. The crew sets the overall appetite with the **AIR FLOW selector**: MAN gives a default value, **LO gives 80% of the normal flow**, and NORM is calculated automatically from flight condition, cargo options, recirculation setting, cabin layout and passenger count. Selecting an engine FIRE pushbutton closed releases the associated FCVs to keep smoke out of the air system, and the other pack compensates.

**On the ramp:** a pack flow fault message (PACK VLV FAULT on the warning display) is usually a valve story, not a whole-pack story — and because the spare FCV takes over automatically, the aircraft may have been flying happily on the backup. Report the exact message; do not reset and forget.

**Key terms:** *FCV* — Flow Control Valve regulating bleed air into a pack. *ASCU* — Air System Control Unit, one per pack. *Ozone converter* — device converting ozone in bleed air into oxygen.

---

## Lesson 10.2 — Temperature Control, Recirculation and Distribution

Inside the pack, bleed air is cooled by ram air in the **primary heat exchanger**, squeezed by the **compressor of the Air Cycle Machine (ACM)**, cooled again in the **main heat exchanger**, and dried by a **water extraction loop** — reheater, condenser, water extractor and water injectors. Final temperature is set by blending: the **Temperature Control Valve (TCV) mixes hot air with the cold turbine outlet air**. At low altitude (below 22,000 ft) the Pack Discharge Heating Valve opens to feed the TCV with hot bleed air; above that altitude it closes and hot air comes via the primary heat exchanger path.

Conditioned air and cabin air meet before distribution. **Two recirculation fans on each extraction side** pull cabin air through recirculation filter assemblies, and the left and right **premixers blend cold pack air with recirculated air to prevent ice forming**. The mixed air flows to the mixer and out to **seven cabin zones (with optional extra zones)**, the cockpit and the crew rests. Fine temperature trimming per zone is done by **trim air valves modulating hot bleed air** into the ducts. The recirculation fans stop in only two cases the manual lists: **DITCHING selected, or CAB FANS selected OFF**.

**On the ramp:** a cabin that is cold in one zone only is rarely a pack problem — think trim air for that zone first. And a recirculation filter that is clogged shows up as weak airflow and fan complaints, not as a temperature fault.

**Key terms:** *ACM* — Air Cycle Machine, the pack's compressor-turbine cooling machine. *TCV* — Temperature Control Valve blending hot air for pack outlet temperature. *Premixer* — unit blending pack air with recirculated cabin air. *Trim air valve* — valve adding hot air to a zone duct for fine temperature control.

---

## Lesson 10.3 — Cabin Pressure Control and Ventilation

The **Cabin Pressure Control System (CPCS)** holds cabin pressure by controlling what leaves: it **modulates the discharge airflow overboard through two Outflow Valves (OFVs)**. In **AUTO mode** it runs on **two CPCS applications hosted in CPIOMs working through two Outflow Valve Control Units (OCUs)**; in **MAN/semi-automatic mode** a **Semi-Automatic Control Unit (SACU)** works with both OCUs. As last protection against excessive negative pressure, **two negative relief valves** are fitted.

Pressure control also talks to the emergency air path: in automatic control the CPCS applications open the **Emergency Ram Air Inlet (ERAI) door** when **both packs are not operating**, or in an **emergency descent (cabin vertical speed greater than 2,000 ft/min)**. Around the pressure story sit the ventilation functions of ATA 21: the **Avionics Ventilation System (AVS)** moves air through the avionics equipment and removes the heat it dissipates, the **Compartment Air Extraction (CAX)** system extracts air from galleys, lavatories and other areas, and cargo compartments have their own supply and extraction ventilation.

**On the ramp:** outflow valves are pressure-critical items — damage, obstruction or a door/seal problem around them is never "cosmetic". On the ground there is no differential pressure, so extraction fans do the work that flight airflow does in the air; a fan not running on a hot turnaround is worth reporting before the avionics start cooking.

**Key terms:** *CPCS* — Cabin Pressure Control System. *OFV* — Outflow Valve, the controlled exit for cabin air. *OCU* — Outflow Valve Control Unit. *ERAI* — Emergency Ram Air Inlet. *AVS* — Avionics Ventilation System.

---

## Lesson 10.4 — Ice and Rain Protection

Detection comes first. The ice detection system has **two ice detectors, one on each side of the nose fuselage**, plus a visual ice indication. Each detector works by vibration: its **sensing probe vibrates at a specific frequency, ice accretion changes that frequency**, and the probe is then **heated internally** to clear it and detect again. The detectors operate as soon as the aircraft is electrically supplied, and their signals feed the anti-ice control applications in the CPIOMs.

Protection itself is mostly hot bleed air. The **Wing Ice Protection System (WIPS)** is split into **two identical, independent sides**; a modulating valve per wing feeds hot air to **piccolo tubes that release it into the forward area of movable slats 3, 4 and 5**. **Engine nacelle anti-icing (NAI)** is separate again: **one independent system per engine, using hot bleed air from the engine's HP3 compressor bleed port**, with manual ON/OFF control — inlet ice matters because it can disturb the engine or cost serious power. The cockpit windows get **electrical anti-icing and defogging**, and rain protection is mechanical: **each windshield wiper is independently operated, parks in the vertical position, and is the main rain protection in operation**. ATA 30 also covers heated potable/waste water lines and floor panels, where electrical heating is automatic once the aircraft is powered.

**On the ramp:** ice protection is a dispatch-critical check in winter: wiper condition and parking, window heat, and any WIPS or NAI fault message all go in the log. Never judge wing protection by looking at the slats — the piccolo tubes are inside; the system's own monitoring is the evidence.

**Key terms:** *WIPS* — Wing Ice Protection System (hot bleed air). *NAI* — Nacelle Anti-Icing. *Piccolo tube* — perforated tube releasing hot air inside a protected slat. *Ice detector* — vibrating-probe sensor whose frequency changes with ice accretion.

---

## Lesson 10.5 — Oxygen Systems

Oxygen safety opens the chapter for a reason: gaseous oxygen is **colourless, odourless, heavier than air, not flammable itself but a powerful supporter of combustion**, and at high pressure it can react violently with petroleum products — which is why oxygen work demands clean, approved equipment and slowly opened cylinder valves.

The **crew system** protects the flight crew against hypoxia and smoke. It is built in three parts — **storage, distribution, and control and monitoring** (Oxygen System Control Modules and remote data concentrators linked by the AFDX network). Its visible face is the masks: **two full-face quick-donning masks stowed in stowage boxes in the cockpit**, giving respiratory and eye protection. The **passenger system is decentralized and chemical**: generators at the passenger service units give a **minimum of 15 minutes of autonomy (22 minutes as an option)**, triggered in a decompression event when **cabin altitude rises above about 13,800 ft**, with the warning announcement broadcast through CIDS. **Portable oxygen** completes the picture: cylinder assemblies used for **first aid after a decompression or for medical first aid**, and protective breathing equipment for crew firefighting and smoke protection.

**On the ramp:** oxygen is the system where cleanliness is airworthiness — no grease, no unapproved parts, no rushed valve handling near cylinders. Check crew mask stowage and portable bottle presence/pressure as the check requires, and treat any oxygen quantity or pressure message as a real defect, not paperwork.

**Key terms:** *Quick-donning mask* — full-face crew mask that can be put on rapidly with one hand. *Chemical generator* — unit producing passenger oxygen chemically. *PBE* — Protective Breathing Equipment for smoke/firefighting. *OSCM* — Oxygen System Control Module.

---

## Lesson 10.6 — Fire Protection: Detection and Extinguishing

Fire protection is zoned, and each zone pairs detection with its own extinguishing answer. **Engines:** a detection subsystem monitors each engine for fire or overheat through **dual detection loops (Loop A and Loop B)**, and the extinguishing subsystem gives **two extinguisher bottles for each engine** — releasing the FIRE pushbutton isolates the engine and arms the discharge, and the AGENT pushbuttons fire the bottles. **APU:** the same pattern in smaller form — detection plus **one extinguisher bottle**, with the APU conversion module shared with **Main Landing Gear Bay fire detection** (the gear bay is monitored for fire or overheat; it has detection, not a fixed extinguishing system of its own in this description).

**Cargo compartments** are watched by **pairs of smoke detectors** in the forward and aft/bulk compartments, working through the CIDS Smoke Detection Function; the cargo extinguishing system discharges its bottles into the affected compartment so the flight can continue while the fire is suppressed. **Cabin and lavatories:** **one smoke detector in each lavatory**, **portable extinguisher bottles for cabin fires**, and **dedicated extinguisher bottles for the lavatory waste bins**. Avionics and electronics compartments, including the IFE and connectivity racks, have duct-type smoke detection sampling their cooling air.

**On the ramp:** know your zones before you need them: two bottles per engine, one for the APU, pairs of detectors in cargo, a detector and a waste-bin bottle in every lavatory. A fire detection loop fault is not "just a sensor" — with one loop failed the system has lost its redundancy, and with both loops lost it has lost detection; both states are logbook entries.

**Key terms:** *FPF* — Fire Protection Function. *SDF* — Smoke Detection Function, hosted in the CIDS directors. *Squib* — electrically fired initiator that discharges an extinguisher bottle. *MLGB* — Main Landing Gear Bay.

---

## Licence bridge — Module 10

ATA 21, 26, 30 and 35 are core M-licence airframe subjects. The A350 examples here — ASCU-controlled packs with redundant FCVs, CPCS outflow-valve scheduling, bleed-air wing anti-icing, chemical passenger oxygen and zoned fire detection/extinguishing — are the concrete forms of the principles licence exams test in general terms, and E-licence candidates meet the same systems through their CPIOM-hosted control applications and AFDX interfaces.

## Module 10 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACM | Air Cycle Machine in each pack |
| ASCU | Air System Control Unit, one per pack |
| AVS | Avionics Ventilation System |
| CAX | Compartment Air Extraction system |
| CPCS | Cabin Pressure Control System |
| CPIOM | Core Processing Input/Output Module hosting system applications |
| ERAI | Emergency Ram Air Inlet |
| FCV | Flow Control Valve at a pack inlet |
| FPF | Fire Protection Function |
| MLGB | Main Landing Gear Bay |
| NAI | Nacelle (engine) Anti-Icing |
| OCU | Outflow Valve Control Unit |
| OFV | Outflow Valve |
| OSCM | Oxygen System Control Module |
| PBE | Protective Breathing Equipment |
| SACU | Semi-Automatic Control Unit (CPCS manual mode) |
| SDF | Smoke Detection Function in CIDS |
| TCV | Temperature Control Valve |
| WIPS | Wing Ice Protection System |
