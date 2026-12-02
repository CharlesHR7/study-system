# P02 — Turbine Engines: Cycle, Compressors, Spools & Engine Types

**Layer 1 — Powerplant (Motopropulsor) · Class B · Depth A/A/A · L2–3**
**Curriculum anchors (listing §4.1): TC PP 36.0 · FAA AMP · ANAC GMP.02**

> **Fonte workbook:** FAA-H-8083-32B, *Aviation Maintenance Technician Handbook — Powerplant*, **Chapter 1, "Aircraft Engines"** — the gas-turbine portion read in full for this sheet (gas turbine engines: types & construction; air entrance; accessory section; compressor section and compressor types; diffuser; combustion section; turbine section; exhaust section; gas turbine engine bearings & seals; turboprop engines; turboshaft engines; turbofan engines; turbine engine operating principles; gas turbine engine performance), plus the chapter's shared introduction where it rates turbine output (thrust horsepower, thrust-specific fuel consumption). The chapter's reciprocating portion belongs to sheet **P01** (listing §6.3: Chapter 1 → P01 + P02).
>
> 📖 **Read the original:** this summary does not replace the handbook. The full chapter is in the Library (FAA-H-8083-32B) — study it there before the exam.

**Badges:** A TC · A FAA · A ANAC · Depth L2–3 (listing §4.1) — EASA badges/deltas blocked until the Part-66 map is imported (listing §2.3).

> **Gate flags carried by this sheet:** **F-1** — the TC bank set for this sheet (PP-360 ×18, TC PP 36.0) is **all draft** (flashcard conversions of the owner's study deck awaiting in-app validation; same structural finding as waves 19–25). **N-1** — six bank items test standard course knowledge that is **not in Chapter 1** (the EPR definition, the ram-recovery *point*, humidity as a density factor, JP fuel calorific/specific-gravity data, dye/chalk crack marking on combustor cans) — see the confrontation report (SEM LASTRO ×6). This sheet does not teach them (fidelity law); the gaps are flagged, not filled. **N-2** — Chapter 1 is shared: its first portion (reciprocating engines) belongs to **P01**; this sheet teaches the gas-turbine portion and the shared rating introduction only, and says so wherever the chapter crosses the boundary. **N-3** — engine *indication* in depth (EPR, N1/N2 as instruments, EGT/TIT systems) is Chapter 10 territory and belongs to **P07**; this sheet teaches the spools and the cycle that those instruments report on.

---

## 1. Topic map — what this sheet covers, and to what depth

| # | Unit (workbook section) | Depth | Status |
|---|---|---|---|
| 1 | Continuous flow: how a gas turbine differs from a reciprocating engine (Ch. 1, "Gas Turbine Engines — Types & Construction") | A | ✅ Covered |
| 2 | The seven parts of a typical gas turbine engine, and where the energy goes (Ch. 1, idem + "Combustion Section") | A | ✅ Covered |
| 3 | The four engine types and their speed ranges (Ch. 1, idem + "Powerplant Selection") | A | ✅ Covered |
| 4 | Turbofans: spools, bypass ratio, nozzles, afterburners (Ch. 1, idem + "Turbofan Engines") | A | ✅ Covered |
| 5 | Turboprops: equivalent shaft horsepower, fixed vs free turbine (Ch. 1, "Turboprop Engines") | A | ✅ Covered |
| 6 | Turboshafts and the APU (Ch. 1, "Turboshaft Engines") | A | ✅ Covered |
| 7 | The air entrance: inlets, pressure ratio, anti-icing, supersonic inlets (Ch. 1, "Air Entrance") | A | ✅ Covered |
| 8 | The accessory section (Ch. 1, "Accessory Section") | A | ✅ Covered |
| 9 | The compressor's jobs and bleed air (Ch. 1, "Compressor Section") | A | ✅ Covered |
| 10 | Centrifugal compressors (Ch. 1, "Centrifugal-Flow Compressors") | A | ✅ Covered |
| 11 | Axial compressors (Ch. 1, "Axial-Flow Compressor") | A | ✅ Covered |
| 12 | Spools, variable geometry, and the centrifugal-vs-axial balance sheet (Ch. 1, idem) | A | ✅ Covered |
| 13 | The diffuser (Ch. 1, "Diffuser") | A | ✅ Covered |
| 14 | Combustion: duties, elements, and the four chamber types (Ch. 1, "Combustion Section") | A | ✅ Covered |
| 15 | The turbine section: nozzle vanes, blades, discs, stages (Ch. 1, "Turbine Section") | A | ✅ Covered |
| 16 | The exhaust section: cone, tailpipe, nozzle (Ch. 1, "Exhaust Section") | A | ✅ Covered |
| 17 | Bearings and seals (Ch. 1, "Gas Turbine Engine Bearings & Seals") | A | ✅ Covered |
| 18 | Operating principles: Newton, the thrust formula, the Brayton cycle, Bernoulli ducts (Ch. 1, "Turbine Engine Operating Principles" / "Thrust") | A | ✅ Covered |
| 19 | Performance: thermal efficiency, temperature, altitude, airspeed, ram (Ch. 1, "Gas Turbine Engine Performance" / "Ram Recovery") | A | ✅ Covered |

---

## 2. The concepts

<details>
<summary><strong>2.1 — Continuous flow: how a gas turbine differs</strong> (Ch. 1, "Gas Turbine Engines — Types & Construction")</summary>

- In a reciprocating engine, intake, compression, combustion and exhaust all take place **in the same combustion chamber**, one after another — each function must have exclusive occupancy of the chamber during its part of the cycle.
- The gas turbine's significant feature is the opposite arrangement: **separate sections are devoted to each function, and all functions are performed simultaneously without interruption**. Air flows through the engine continuously.
- One of the greatest single factors influencing the construction of any gas turbine engine is **the type of compressor** it is designed around.
- Terminology has settled: "turbojet" was once used for any gas turbine engine; today the general term is **gas turbine engine**, and *turbojet* names one specific type (unit 2.3).

</details>

<details>
<summary><strong>2.2 — The seven parts, and where the energy goes</strong> (Ch. 1, idem + "Combustion Section")</summary>

- A typical gas turbine engine consists of: **1. an air inlet · 2. compressor section · 3. combustion section · 4. turbine section · 5. exhaust section · 6. accessory section · 7. the systems necessary for starting, lubrication, fuel supply and auxiliary purposes** (anti-icing, cooling, pressurization).
- The major components of all gas turbine engines are basically the same; the **nomenclature** of the parts varies slightly between manufacturers, and the maintenance manual of the specific engine governs.
- Of the energy released by combustion, **about ⅔ is used to drive the gas generator compressor**. The remaining energy passes through the remaining turbine stages, which absorb more of it to drive the **fan, output shaft, or propeller**.
- **Only the pure turbojet** lets the air create all the thrust by exiting the rear of the engine as a high-velocity jet. The other types keep some jet velocity but generate most of their thrust or power through those additional turbine stages.

</details>

<details>
<summary><strong>2.3 — The four engine types and their speed ranges</strong> (Ch. 1, idem + "Powerplant Selection")</summary>

- Four types of gas turbine engine propel and power aircraft: **turbofan, turboprop, turboshaft and turbojet**.
- The **pure turbojet** has problems with **noise and fuel consumption** in the speed range airliners fly (Mach 0.8), so its use is now **very limited**; almost all airliner-type aircraft use the **turbofan**.
- Speed ranges from the chapter's powerplant-selection guide: in the cruising range of **180 to 350 mph the turboprop performs very well** (and develops more power per pound of weight than the reciprocating engine); from **350 mph up to Mach 0.8–0.9, turbofans** are generally used for airline operations; aircraft intended for **Mach 1 or higher** use pure turbojets, afterburning (augmented) engines, or low-bypass turbofans.
- The turbine section of the chapter adds a second figure for the turboprop: it is **most efficient in the 300 to 400 mph speed range** and can use shorter runways than other aircraft. Both figures are the chapter's own, in different sections — learn each in its context.

</details>

<details>
<summary><strong>2.4 — Turbofans: spools, bypass ratio, nozzles, afterburners</strong> (Ch. 1, idem + "Turbofan Engines")</summary>

- The turbofan was developed to turn **a large fan or set of fans at the front of the engine**; the fan produces **about 80 percent of the engine's thrust**. It is quieter and has better fuel consumption in the airliner speed range than the pure turbojet.
- Turbofan engines have **more than one shaft**; many are **two-shaft (two-spool)** engines. A **spool** is a compressor, a shaft, and the turbines that drive that compressor. In a two-spool engine, the **low-pressure spool** generally contains the fan(s) and the turbine stages that drive them; the **high-pressure spool** is the high-pressure compressor, shaft and turbines — it makes up the **core** of the engine, where the combustion section is located.
- **Bypass ratio** is set by how much air is bypassed around the core: the airflow (lb/sec) from the fan bypass divided by the core flow. The chapter's worked example: 100 lb/sec fan flow ÷ 20 lb/sec core flow = **5:1 bypass ratio**. Turbofans are **low bypass** or **high bypass**.
- Some **low-bypass** turbofans serve speed ranges **above Mach 0.8** (military aircraft) and use **augmenters or afterburners**: extra fuel nozzles and a flame holder in the exhaust burn additional fuel for large thrust increases over short periods.
- The fan principle: convert more of the fuel's energy into **pressure** rather than velocity. The turbofan generates thrust by giving a **relatively slower acceleration to a large quantity of air**; the pure turbojet gave greater acceleration to a smaller quantity — the root of its fuel and noise problems.
- Fan air leaves by one of two nozzle arrangements: a **separate fan nozzle** (fan air discharged directly to atmosphere), or a **mixed (common) nozzle** (fan air ducted along the core and mixed with the exhaust gases before discharge; the mixed nozzle must be larger in area). The fan can be part of the first-stage compressor blades or a separate set of blades mounted forward of the compressor.
- The turbofan is a compromise: the operating efficiency and high thrust capability of a turboprop, with the high-speed, high-altitude capability of a turbojet. It is the most widely used gas turbine engine for air transport.

</details>

<details>
<summary><strong>2.5 — Turboprops: equivalent shaft horsepower, fixed vs free turbine</strong> (Ch. 1, "Turboprop Engines")</summary>

- A turboprop is a gas turbine engine that turns a **propeller through a speed reduction gearbox**. Its gas generator (compressor, combustion chamber(s), turbine, exhaust nozzle) operates like any other gas turbine; the difference is that the turbine usually has **extra stages** to extract energy for the propeller.
- **Approximately 80 to 85 percent** of the energy developed is used to drive the propeller; the rest exits the exhaust as thrust. Adding the horsepower developed by the engine shaft to the horsepower in the exiting thrust gives **equivalent shaft horsepower (ESHP)** — the turboprop's output rating.
- A typical turboprop breaks down into assemblies: **1. the power section** (the usual gas turbine components) · **2. the reduction gear/gearbox assembly** · **3. the torquemeter assembly** — which transmits the torque from the engine to the gearbox · **4. the accessory drive housing assembly**, mounted on the bottom of the compressor air inlet housing, with the gear trains that drive the power-section accessories at their proper rpm.
- Two basic types are in use. In the **fixed turbine**, there is a **mechanical connection** from the gas generator to the reduction gearbox and propeller. In the **free turbine**, there is **only an air link** from the gas generator to the power turbines — **no mechanical link** between the propeller and the gas generator. Each system has advantages and disadvantages; the airframe generally dictates which is used.
- Some engines use a **multirotor turbine with coaxial shafts** for independent driving of compressor and propeller; as many as **five turbine stages** have been used to drive the two rotor elements, propeller and accessories.

</details>

<details>
<summary><strong>2.6 — Turboshafts and the APU</strong> (Ch. 1, idem + "Turboshaft Engines")</summary>

- A **turboshaft** is a gas turbine engine made to transfer horsepower to a shaft — to turn a **helicopter transmission** (rotor system), or to serve as an onboard **auxiliary power unit (APU)**.
- An **APU** provides **electrical power and bleed air on the ground**, and a **backup generator in flight**.
- The output shaft may be coupled **directly** to the engine turbine, or driven by **a turbine of its own (free turbine)** located in the exhaust stream, rotating independently — the principle used extensively in current turboshaft production.
- The turboshaft's output is measured in **horsepower instead of thrust**, because its output is a turning shaft.
- Turboshaft engines come in many styles, shapes and horsepower ranges.

</details>

<details>
<summary><strong>2.7 — The air entrance: inlets, pressure ratio, anti-icing, supersonic inlets</strong> (Ch. 1, "Air Entrance")</summary>

- The air entrance must conduct incoming air to the compressor with **minimum energy loss** from drag or ram pressure loss — the flow into the compressor should be **free of turbulence** for maximum efficiency. Proper inlet design increases the **compressor pressure ratio**: compressor discharge pressure divided by duct inlet pressure — the same thing as **outlet pressure ÷ inlet pressure**.
- The amount of air passing through the engine depends on three factors: **1. compressor speed (rpm) · 2. the forward speed of the aircraft · 3. the density of the ambient air**.
- **Inlet type is dictated by the engine type.** A high-bypass turbofan inlet is completely different from a turboprop or turboshaft inlet. The turbofan inlet bolts to the **front (A) flange** of the engine; large turbine aircraft mount engines on the wings, in nacelles on the aft fuselage, or in the vertical fin.
- Because on most modern turbofans the huge fan is the first part the incoming air meets, **icing protection must be provided** for the inlet leading edge: warm air bled from the compressor is ducted through the inlet to prevent ice forming, breaking loose and damaging the fan. If inlet guide vanes are fitted, anti-icing air flows through them too. The inlet also contains **sound-reducing materials** that absorb fan noise.
- Turboprops and turboshafts can use an **inlet screen** to filter out ice or debris, plus a deflector vane and a heated inlet lip.
- Military aircraft fly above Mach 1, but **the airflow through the engine must always stay below Mach 1 — supersonic airflow in the engine would destroy it**. Supersonic inlets use **convergent and divergent duct shapes** to control the airflow and drop it to subsonic speed before it enters the engine; the divided entrance permits very short ducts with small pressure drop.

</details>

<details>
<summary><strong>2.8 — The accessory section</strong> (Ch. 1, "Accessory Section")</summary>

- The accessory section's primary function is to provide **space for mounting the accessories** necessary for engine operation and control — and generally also aircraft accessories such as **electric generators and hydraulic pumps**. Secondary functions: acting as an **oil reservoir and/or oil sump**, and housing the **accessory drive gears and reduction gears**.
- Its two basic elements are **the accessory case** (with machined mounting pads for the engine-driven accessories) and **the gear train** housed within it. If an oil tank is used, a sump is usually provided below the front bearing support for drainage and scavenging; cored passages or tubing spray lubricating oil on the gear train and its bearings.
- On turbofans, driven accessories are usually mounted on the **accessory gearbox on the bottom of the engine**; most turboprops and turboshafts carry the accessory cases at the **back section** of the engine.
- The gear train is driven by the engine's **high-pressure compressor** through an **accessory drive shaft (tower shaft)** gear coupling. Because rotor rpm is so high, the accessory reduction gear ratios are relatively high; the accessory drives are supported by **ball bearings** in the mounting pad bores.

</details>

<details>
<summary><strong>2.9 — The compressor's jobs and bleed air</strong> (Ch. 1, "Compressor Section")</summary>

- The compressor's primary function is to **supply air in sufficient quantity** for the combustion burners — specifically, to **increase the pressure of the mass of air** received from the inlet and discharge it to the burners in the quantity and at the pressures required. A **stage** of a compressor is a rise in pressure.
- Its secondary function is to supply **bleed air** for the engine and the aircraft. Bleed air is taken from **any of the various pressure stages**, through small ports in the compressor case next to that stage — so different pressures are available by tapping the appropriate stage. Air is often bled from the **final (highest-pressure) stage**, where pressure and temperature are at maximum; if that hot air is bound for the cabin, it is first sent through an **air conditioning unit**.
- Current uses of bleed air: **1. cabin pressurization, heating and cooling · 2. deicing and anti-icing equipment · 3. pneumatic starting of engines · 4. auxiliary drive units (ADU)**.
- Bleed air also works the **vortex dissipaters**: a high-velocity stream of bleed air blown from a nozzle into an area where vortices are likely to form. The dissipaters destroy the ground vortices that would otherwise suck debris into pod-mounted engines sitting low to the ground.

</details>

<details>
<summary><strong>2.10 — Centrifugal compressors</strong> (Ch. 1, "Centrifugal-Flow Compressors")</summary>

- The centrifugal-flow compressor achieves compression by picking up the entering air and **accelerating it outwardly by centrifugal action**. Its parts: an **impeller (rotor)**, a **diffuser (stator)**, and a **compressor manifold**. The two main functional elements are the impeller and the diffuser; the diffuser is bolted inside the manifold and the whole assembly (diffuser + manifold) is often just called "the diffuser".
- It gives a **high pressure rise per stage — around 8:1** — but is generally **limited to two stages** for efficiency reasons.
- The **impeller** is usually a single forging of **forged aluminum alloy**, heat treated and machined smooth. It is either **single-entry** or **double-entry**. The double-entry type has a **smaller diameter** but runs at **higher rotational speed** for the same airflow; the single-entry type allows convenient ducting straight to the impeller eye (inducer vanes) but must be **larger in diameter**, increasing the overall diameter of the engine.
- Double-entry engines need a **plenum chamber**: the air must enter at almost right angles to the engine axis, so it must first surround the compressor at positive pressure. **Blow-in (auxiliary air-intake) doors** in the plenum admit extra air during ground operation, when engine demand exceeds duct airflow; they are held closed by springs when the engine is off or when ram pressure in flight assists the springs, and open automatically when compartment pressure drops below atmospheric.
- The **diffuser** is an annular chamber whose vanes form a series of **divergent passages** into the manifold: they direct the air from the impeller at the angle that retains the most energy, and deliver it at a velocity and pressure suitable for the combustion chambers.
- The **manifold** has **one outlet port per combustion chamber**, dividing the air evenly. An **outlet elbow** is bolted to each port; the elbows turn the airflow from the radial direction to the axial direction, completing the diffusion process after the turn — **turning (cascade) vanes** inside the elbows reduce the pressure loss of that turn.

</details>

<details>
<summary><strong>2.11 — Axial compressors</strong> (Ch. 1, "Axial-Flow Compressor")</summary>

- The axial-flow compressor compresses air **while the air continues in its original direction of flow**, avoiding the energy loss caused by turns. It has two main elements: a **rotor** (blades fixed on a spindle) and a **stator** (rows of stationary vanes in an enclosing case).
- The rotor blades, set at an angle with airfoil contour, impel air rearward like a propeller. Each **rotor + stator pair is a pressure stage**, giving a ratio of approximately **1.25:1 per stage**; the number of stages is set by the airflow and total pressure rise required — **most engines use up to 16 stages and more**. Compressor pressure ratio increases with the number of stages.
- The **stator vanes** receive air from the inlet or the preceding stage, increase its pressure (acting as diffusers, partially converting velocity to pressure), control its direction onto the next rotor stage at the correct velocity and pressure, and fit closely on either side of each rotor stage. The compressor case may be **split horizontally into halves** so one half can be removed for inspection.
- At the front, an **inlet guide vane (IGV) assembly** — fixed or variable — can precede the first rotor stage: the guide vanes direct air into the first-stage rotor at the proper angle and impart a **preswirl in the direction of rotation**, reducing drag on the first-stage blades. At the discharge end, **straightening (outlet) vanes** straighten the airflow to eliminate turbulence.
- Rotor blades are usually **stainless steel**, the latter stages **titanium**; they attach to the disc rims by **bulb-type or fir-tree** roots and are locked in place. Blade **tips are reduced in thickness by cutouts (blade profiles)** so that if a blade rubs the housing, the tip gives way instead of causing serious damage — though a blade can still break under rubbing stress and cause considerable damage.
- Blades **vary in length from entry to discharge**: the annular working space shrinks toward the rear (decreasing casing diameter), which keeps the air velocity — and so the flow — fairly constant through the compressor.
- Rotor construction is **drum-type** (flanged rings held by through bolts; satisfactory for low-speed compressors where centrifugal stress is low) or **disc-type** (discs machined from aluminum forgings shrunk over a steel shaft, blades dovetailed into the rims; or discs and shaft machined from a single forging with steel stub shafts bolted on).

</details>

<details>
<summary><strong>2.12 — Spools, variable geometry, and the centrifugal-vs-axial balance sheet</strong> (Ch. 1, idem)</summary>

- The combination of compressor stages and turbine stages on a **common shaft** is an engine **spool**; the spool is supported by bearings in bearing housings. Two configurations are in use: the **single rotor/spool (solid spool)** and the **dual rotor/spool (split spool, two-spool)**.
- In a **single-spool** engine, the high-pressure turbine drives the entire compressor. In a **dual-spool** engine, compressor and high-pressure turbine are each split into two segments, each compressor segment driven by its corresponding turbine through **two separate drive shafts, one inside the other**. Many dual-rotor systems have rotors **turning in opposite directions with no mechanical connection** between them. The second (high-pressure) spool is the compressor for the **gas generator and core**, supplying air to the combustion section.
- **Most turbofan engines are split-spool**: a large fan with a few stages of compression forms the low-pressure spool, with two physically independent compressor/turbine/shaft systems.
- One solid-spool version uses **variable inlet guide vanes (VIGV)** and variable first stator rows. The difference between a VIGV and a **variable stator vane (VSV)** is position: **VIGV are in front of the rotor blades; VSV are behind the rotor blades**. Their variable angles direct air onto the compressor at the proper angle across the operating range.
- The chapter's own balance sheet — **centrifugal advantages:** high pressure rise per stage · efficiency over a wide rotational speed range · simplicity of manufacture and low cost · low weight · low starting power requirements. **Centrifugal disadvantages:** large frontal area for a given airflow · losses in turns between stages.
- **Axial advantages:** high peak efficiencies · small frontal area for a given airflow · straight-through flow, allowing high ram efficiency · increased pressure rise by adding stages, with negligible losses. **Axial disadvantages:** good efficiencies over only a narrow rotational speed range · difficulty of manufacture and high cost · relatively high weight · high starting power requirements (partially overcome by split compressors).

</details>

<details>
<summary><strong>2.13 — The diffuser</strong> (Ch. 1, "Diffuser")</summary>

- The diffuser is the **divergent section of the engine after the compressor and before the combustion section**.
- Its all-important function: **reduce the high-velocity compressor discharge air to increased pressure at a slower velocity**, preparing the air to enter the flame burning area slowly enough that the flame can burn continuously. **Air passing through the flame area at high velocity could extinguish the flame.**

</details>

<details>
<summary><strong>2.14 — Combustion: duties, elements, and the four chamber types</strong> (Ch. 1, "Combustion Section")</summary>

- The combustion section **burns the air-fuel mixture, adding heat energy to the air**. To do this efficiently, the chamber must: provide for **proper mixing** of fuel and air · burn the mixture **efficiently** · **cool the hot combustion products** to a temperature the turbine inlet guide vanes and blades can withstand · and **deliver the hot gases to the turbine section**.
- It sits **directly between the compressor and turbine sections**, always coaxial with them, in a through-flow position. Every combustion chamber contains the same basic elements: **1. casing · 2. perforated inner liner · 3. fuel injection system · 4. some means for initial ignition · 5. a fuel drainage system** to drain unburned fuel after shutdown.
- The drainage is a safety matter: undrained fuel leaves gum deposits and creates the danger of **afterfire** — at the next start, accumulated fuel can ignite and drive exhaust gas temperature beyond safe limits.
- Four basic types exist: **can-type · can-annular · annular · reverse-flow**.
- **Can-type** (typical of turboshafts and APUs): each chamber is an outer case holding a **perforated stainless-steel (highly heat-resistant) liner**; the case is removed to replace the liner. Because each can burns independently, the cans are **interconnected by flame propagation (interconnector) tubes**: igniter plugs start the flame in **two of the lower chambers**, and the flame travels through the tubes to light the adjacent chambers until all are burning.
- Inside any liner, the air is divided into **primary (combustion) air** — directed inside the front of the liner, where it mixes with fuel and burns — and **secondary (cooling) air**, which passes between casing and liner and joins the gases through larger holes toward the rear, **cooling the combustion gases from about 3,500 °F to near 1,500 °F**. Louvers lay a cooling layer along the inside wall and keep the flame centred, off the liner walls.
- The **fuel nozzle** delivers fuel as a finely atomized spray — the finer the spray, the more rapid and efficient the burning. Two types are in current use: **simplex** and **duplex** (detailed in Chapter 2 — sheet P04). Spark igniter plugs (usually two per chamber housing) must protrude from the housing into the chamber.
- **Can-annular:** separate flame tubes inside a common annular casing, with interconnecting flame tubes and drain valves in two or more of the bottom chambers. Its fuel nozzles are **dual-orifice (duplex)** clusters with a flow divider (pressurizing valve) and **preswirl vanes** around each nozzle; the swirl gives high flame speed with low axial air velocity. **The can-annular chamber is not used in modern engines.**
- **Annular:** one **undivided circular liner** shroud around the turbine shaft housing, built of heat-resistant material sometimes coated with **thermal barrier (ceramic) coating**, with the same louvers and holes keeping the flame off the walls. **Modern turbine engines usually have an annular combustion chamber.**
- **Reverse-flow:** air from the compressor enters the outer case and **reverses direction** into the liner, then reverses again before flowing through the turbine. Used **where engine length is critical**.

</details>

<details>
<summary><strong>2.15 — The turbine section: nozzle vanes, blades, discs, stages</strong> (Ch. 1, "Turbine Section")</summary>

- The turbine transforms part of the **kinetic (velocity) energy** of the exhaust gases into **mechanical energy** to drive the gas generator compressor and accessories. The gas generator turbine absorbs **approximately 60 to 70 percent of the total pressure energy** of the gases; the exact amount depends on the load it drives (compressor size and type, accessories, and the load of the other turbine stages — which can drive a low-pressure compressor/fan, a propeller, or a shaft).
- The turbine section sits **directly behind the combustion chamber outlet**. Its two basic elements: the **turbine inlet guide vanes** (stator — also called turbine inlet nozzle vanes or nozzle diaphragm) and the **turbine disc** (rotor).
- The inlet nozzle vanes are contoured and angled to form many small nozzles that **convert heat and pressure energy into velocity energy**, discharging gas at extremely high speed onto the blades; they also **deflect the gases to a specific angle in the direction of turbine wheel rotation**, since the gas must enter the still-rotating blade passages.
- This is the hottest place in the engine: the gas at the turbine inlet nozzle is **the highest or hottest temperature that comes in contact with metal components**. Turbine inlet temperature must be controlled, or the inlet vanes are damaged.
- **Thermal expansion is a design requirement of every turbine inlet nozzle**: the vanes are either **loosely fitted** into contoured slots in the inner and outer shrouds (with support rings so the vanes cannot fall out when the shrouds are removed), or **welded/riveted** into shrouds of which one ring is **cut into segments**, the saw cuts allowing expansion. Without provision for expansion, rapid temperature changes would severely distort or warp the metal.
- Three blade types exist: **impulse** (the bucket — the gas stream strikes the centre of the blade and changes direction, rotating the disc), **reaction** (the disc is rotated by the aerodynamic action of the stream flowing past the airfoil blade at an angle), and **reaction-impulse** (bucket shape at the root blending to airfoil shape toward the tip).
- The rotor element is a **shaft and a wheel**: the **disc** is the wheel without blades; with blades installed it becomes the **turbine wheel**. The disc anchors the blades and is bolted or welded to the shaft — **bolting is more common**; the shaft (alloy steel, built for high torque loads) joins the compressor by a **spline** at its forward end, almost exclusively so on centrifugal-compressor engines.
- The disc rim runs hot (hot gas plus conduction from the blades) while the inner disc stays cooler, so **thermal stresses add to rotational stresses**. Reliefs: cooling air bled onto the face of the disc, and the **grooves broached in the rim** for blade roots, which also provide room for thermal expansion — clearance exists when cold, and expansion closes it to a tight fit in operation.
- Turbine blades attach most satisfactorily by the **fir-tree** design and are retained by **peening, welding, lock tabs or riveting**. Most blades are **precision cast** and finish ground; many are cast as a **single crystal** for better strength and heat properties. **Heat barrier (ceramic) coatings and airflow cooling** keep blades and nozzles cooler, allowing higher exhaust temperatures and better efficiency. Turbine blades are generally **more susceptible to operating damage than compressor blades** because of the high temperatures.
- Most turbines are open at the blade perimeter; the **shrouded turbine** (blades forming a band around the wheel) improves efficiency and vibration characteristics and permits lighter stage weights, but **limits turbine speed and requires more blades**.
- A **turbine stage** is a row of stationary vanes/nozzles followed by a row of rotating blades — **there is always a turbine nozzle preceding each wheel**. One wheel often cannot absorb enough power, so stages are added (turboprops have used as many as **five**); in multiple-spool engines, **each spool has its own set of turbine stages**, each set turning its own compressor.
- The **turbine casing** encloses wheel and nozzle assembly, supports the stator elements, and carries flanges front and rear for bolting to the combustion chamber housing and the exhaust cone assembly.

</details>

<details>
<summary><strong>2.16 — The exhaust section: cone, tailpipe, nozzle</strong> (Ch. 1, "Exhaust Section")</summary>

- The exhaust section sits directly behind the turbine section. Its components — **exhaust cone, tailpipe (if required) and exhaust nozzle** — share one function: direct the hot gases rearward **preventing turbulence** while imparting a **high final (exit) velocity**.
- The **exhaust cone** collects the turbine discharge and gradually converts it into a solid flow: the **diverging passage** between the outer duct and the inner cone slightly **decreases velocity and increases pressure**. The assembly is an outer shell/duct (usually stainless steel, bolted to the rear flange of the turbine case, with thermocouple bosses for exhaust temperature thermocouples), an inner cone, and **three or four radial hollow struts** (plus tie rods where used). The struts have a second job: they **straighten the swirling exhaust gases** that would otherwise leave the turbine at about **45°**. The inner cone sits close against the rear face of the turbine disc to prevent turbulence; a small hole in its exit tip can circulate cooling air against the turbine wheel face. The exhaust cone assembly is the terminating component of the basic engine; the exhaust nozzle is usually considered an **airframe component**.
- The **tailpipe** is usually semiflexible; a **bellows** arrangement in some tailpipes allows movement for installation, maintenance and thermal expansion, eliminating stress and warping.
- Heat radiation from cone and tailpipe can damage surrounding airframe structure, so insulation is fitted: **insulation blankets** (layers of aluminum foil separated by fiberglass) or **shrouds**. The blankets also **reduce heat loss from the exhaust system, which improves engine performance**.
- Two exhaust nozzle designs: **converging** for subsonic gas velocities and **converging-diverging** for supersonic gas velocities (detailed in Chapter 3 — sheet P03). The nozzle opening is **fixed-area** (simpler, no moving parts — but the area is critical: **too large wastes thrust; too small can choke or stall the engine**) or **variable-area** (required with an afterburner: it must **open** when the afterburner is selected, because of the increased mass flow, and close when it is off).

</details>

<details>
<summary><strong>2.17 — Bearings and seals</strong> (Ch. 1, "Gas Turbine Engine Bearings & Seals")</summary>

- The main bearings support the **main engine rotor**; how many are needed depends mostly on the **length and weight of the rotor** (a two-spool compressor needs more bearing support). The minimum to support one shaft is **one deep-groove ball bearing (thrust and radial loads) and one straight roller bearing (radial load only)**; extra roller bearings are added if the shaft vibrates or is excessively long.
- Gas turbine rotors are supported by **ball and roller (antifriction) bearings**. Antifriction bearings are preferred because they: offer little rotational resistance · facilitate precision alignment · are relatively inexpensive · are easily replaced · withstand high momentary overloads · are simple to cool, lubricate and maintain · accommodate both radial and axial loads · are relatively resistant to elevated temperatures. Their main disadvantages: **vulnerability to foreign matter** and a **tendency to fail without appreciable warning**.
- Ball bearings are usually positioned to absorb **axial (thrust) and radial** loads; roller bearings, with their larger working surface, support **radial loads better than thrust loads** and are used primarily for radial loads.
- Many newer engines use **hydraulic bearings** — the outside race surrounded by a thin film of oil (a squeeze film), which reduces vibration transmitted to the engine.
- Bearings sit in strongly built **bearing support housings** that carry the radial and axial loads and contain the **oil seals**; oil is delivered to the bearing usually through **spray nozzles**. A bearing may be **self-aligning**, seated in a spherical ring that allows the shaft some radial movement without stressing the inner race. The bearing is locked by a steel snap ring or similar device; the shaft's machined sealing surfaces are called **lands**.
- Oil seals come in three kinds: **labyrinth** (a series of restrictions; usually **pressurized** to minimize oil leaking along the shaft), **thread/helical** (depends solely on reverse threading to stop leakage), and **carbon** (spring-loaded rings of carbon-like material that **rest against a surface** to seal the bearing cavity, keeping oil from leaking along the shaft into the compressor airflow or the turbine section).

</details>

<details>
<summary><strong>2.18 — Operating principles: Newton, the thrust formula, the Brayton cycle, Bernoulli ducts</strong> (Ch. 1, "Turbine Engine Operating Principles" / "Thrust")</summary>

- The gas turbine produces force by **Newton's third law**: the engine accelerates a mass of air rearward (action); the reaction is the forward force on the aircraft — thrust. The flow is a **continuous-flow cycle**: air enters the inlet (ram effect changes its temperature, pressure and velocity), the compressor raises its pressure and temperature mechanically, it flows at constant pressure to the burners where combustion raises its temperature, and the hot gas gives up energy expanding through the turbine (driving the compressor) and through the exhaust nozzle, which discharges it at high velocity.
- **Newton's second law** sizes the force: **F = MA**, and with mass expressed in pounds and gravity G = 32.2 ft/sec², **F = MA/G**. The chapter's example: a force to accelerate 50 lb by 100 ft/sec² is 50 × 100 ÷ 32.2 = **155 lb**.
- Jet thrust uses the same law with mass flow: **Fn = Ms(V2 − V1)/G**, where Ms is mass flow in lb/sec, V1 inlet velocity, V2 jet velocity. The chapter's example: 100 lb/sec accelerated from 600 to 800 ft/sec gives 100 × 200 ÷ 32.2 = **621 lb of thrust**.
- Thrust can be increased by exactly two methods: **increasing the mass flow of air** through the engine, or **increasing the gas velocity**. As aircraft speed rises, V1 rises and would cut thrust — but more air enters and jet velocity rises, so **net thrust stays almost constant** with airspeed.
- The thermodynamic cycle is the **Brayton cycle** — a **variable-volume, constant-pressure** cycle, also called the **constant-pressure cycle** or, more recently, the **continuous combustion cycle**. Its four continuous events are **intake, compression, expansion (including power), and exhaust**. Pressure stays relatively constant through combustion while volume increases markedly; the exhaust section, a convergent duct, converts the expanding volume and falling pressure into a final high velocity.
- **Bernoulli's principle** — where a fluid stream's velocity increases, its pressure is less than the rest of the stream — is applied through duct shape: a **convergent duct increases velocity and decreases pressure** (the usual exhaust nozzle principle); a **divergent duct decreases velocity and increases pressure** (used in the compressor and diffuser, where the air is slowing and pressurizing).

</details>

<details>
<summary><strong>2.19 — Performance: thermal efficiency, temperature, altitude, airspeed, ram</strong> (Ch. 1, "Gas Turbine Engine Performance" / "Ram Recovery")</summary>

- **Thermal efficiency** — the ratio of net work produced to the chemical energy supplied as fuel — is a prime factor in turbine performance. The three most important factors affecting it: **turbine inlet temperature, compression ratio, and the component efficiencies of the compressor and turbine** (compressor inlet temperature and combustion efficiency also play in). In actual operation, exhaust temperature varies directly with turbine inlet temperature at a constant compression ratio.
- **Rpm is a direct measure of compression ratio**; at constant rpm, maximum thermal efficiency comes from maintaining the highest possible exhaust temperature — **but** engine life falls steeply as turbine inlet temperature rises (the chapter's turbine-bucket-life curve), so the operator must not exceed the exhaust temperatures specified for continuous operation.
- The three principal variables that affect inlet conditions are **aircraft speed, altitude, and ambient temperature**; together they can be represented by one variable, **stagnation density**. **The power produced by a turbine engine is proportional to the stagnation density at the inlet.**
- **Temperature effect:** thrust improves rapidly as outside air temperature falls (at constant altitude, rpm and airspeed) — colder air is denser (more mass flow) and the compressor needs less energy per pound of airflow, leaving more energy for thrust.
- **Altitude effect:** rising altitude lowers pressure and temperature; because the temperature lapse rate is lower than the pressure lapse rate, **density decreases** — and although the colder air helps, the density loss more than offsets it. **The net result of increased altitude is a reduction in thrust output.**
- **Airspeed effect:** **specific thrust** (net thrust per pound of airflow per second) is specific gross thrust minus specific **ram drag**. As airspeed increases, ram drag grows rapidly while exhaust velocity stays relatively constant, so specific thrust falls; at low speeds it falls faster than airflow rises (net thrust decreases), but at higher speeds airflow rises faster than specific thrust falls, and **net thrust increases until sonic velocity is reached**.
- **Ram recovery:** **ram pressure** is the rise in pressure above ambient at the engine inlet caused by the aircraft's forward velocity. Ram effect raises compressor entrance pressure, mass airflow and gas velocity — all tending to increase thrust — while the thrust at a given throttle setting falls as speed first builds; the actual result is the net of the two opposing trends: thrust dips as speed increases from static, then recovers and grows with ram pressure.

</details>

---

## 3. Formulas and worked numbers

Every worked example below was recomputed for this sheet and matches the workbook.

| Formula / value | Where it belongs |
|---|---|
| thp = thrust (lb) × aircraft speed (mph) ÷ 375 (turbine example: 4,000 lb × 500 mph ÷ 375 = 5,333 thp); turbines are not practically rated in horsepower because thp varies with speed | Ch. 1, "Power & Weight" |
| TSFC = fuel flow (lb/hr) ÷ thrust (lb); ESFC = fuel flow (lb/hr) ÷ equivalent shaft horsepower (turboprop) | Ch. 1, "Fuel Economy" |
| Bypass ratio = fan bypass flow ÷ core flow (100 lb/sec ÷ 20 lb/sec = 5:1) | Ch. 1, "Gas Turbine Engines — Types & Construction" |
| Compressor pressure ratio = outlet pressure ÷ inlet pressure; centrifugal ≈ 8:1 per stage (max ~2 stages); axial ≈ 1.25:1 per stage (up to 16+ stages) | Ch. 1, "Air Entrance" / "Centrifugal-Flow Compressors" / "Axial-Flow Compressor" |
| ESHP = shaft horsepower + horsepower of the exiting thrust; ≈80–85% of turboprop energy drives the propeller | Ch. 1, "Turboprop Engines" |
| Gas generator turbine absorbs ≈60–70% of the total pressure energy; ≈⅔ of combustion energy drives the gas generator compressor | Ch. 1, "Turbine Section" / "Combustion Section" |
| Fan produces ≈80% of a turbofan's total thrust | Ch. 1, "Gas Turbine Engines" / "Turbofan Engines" |
| F = MA/G (50 lb × 100 ft/sec² ÷ 32.2 = 155 lb); G = 32.2 ft/sec² | Ch. 1, "Turbine Engine Operating Principles" |
| Fn = Ms(V2 − V1)/G (100 lb/sec × (800 − 600) ft/sec ÷ 32.2 = 621 lb) | Ch. 1, "Thrust" |
| Combustion gas cooling: ≈3,500 °F → ≈1,500 °F by secondary (cooling) air inside the liner | Ch. 1, "Combustion Section" |
| Brayton cycle = variable-volume constant-pressure ("constant-pressure" / "continuous combustion") cycle: intake → compression → expansion (incl. power) → exhaust | Ch. 1, "Turbine Engine Operating Principles" |
| Power ∝ stagnation density at the inlet; net thrust = specific thrust × airflow; specific thrust = specific gross thrust − specific ram drag | Ch. 1, "Gas Turbine Engine Performance" |

---

## 4. One-screen summary

- A gas turbine gives each function its own section and runs them all at once: inlet → compressor → combustion → turbine → exhaust, with an accessory section and the support systems making seven parts. About ⅔ of the combustion energy drives the compressor; only the pure turbojet turns all the rest into jet thrust.
- Four types: turbojet (nearly gone — noise and fuel burn at Mach 0.8), turbofan (the airliner standard: fan ≈80% of thrust, two spools, bypass ratio = fan flow ÷ core flow), turboprop (gearbox + propeller, 80–85% of energy to the propeller, rated in ESHP; fixed turbine = mechanical link, free turbine = air link only), turboshaft (shaft horsepower for rotors and APUs).
- Inlets deliver turbulence-free air; compressor pressure ratio = outlet ÷ inlet pressure; airflow depends on rpm, forward speed and air density. Turbofan inlets are anti-iced with compressor bleed air; supersonic inlets slow the air below Mach 1 with convergent/divergent shapes — supersonic flow inside the engine would destroy it.
- Compressors: centrifugal (impeller + diffuser + manifold, ≈8:1 per stage, ≤2 stages, single- or double-entry with plenum and blow-in doors) vs axial (rotor + stator stages at ≈1.25:1, up to 16+ stages, IGVs with preswirl, straightening vanes, bulb/fir-tree blade roots, drum or disc rotors). A spool is compressor + shaft + its turbines on a common shaft; split-spool puts two independent systems one shaft inside the other; VIGV sit before the rotor, VSV behind it.
- Bleed air (from any compressor stage, often the highest) runs cabin pressurization/heating/cooling, anti-icing, pneumatic starting, ADUs and vortex dissipaters. The engine diffuser slows compressor discharge air so the flame is not blown out.
- Combustion must mix, burn, cool and deliver: casing, perforated liner, fuel injection, ignition, drainage (undrained fuel = afterfire risk). Primary air burns; secondary air cools the gases from ≈3,500 °F to ≈1,500 °F. Can (interconnector tubes, igniters in two lower cans), can-annular (not used in modern engines), annular (the modern standard), reverse-flow (where length is critical).
- The turbine's nozzle guide vanes — the hottest metal in the engine — turn pressure into velocity and aim the gas into the rotating blades; every nozzle design must allow thermal expansion. Blades are impulse, reaction or reaction-impulse; fir-tree roots, precision cast, often single-crystal, cooled and coated. A stage is nozzle row + wheel, and there is always a nozzle before each wheel.
- Exhaust: cone (diverging passage — velocity down, pressure up; struts straighten the ≈45° swirl), tailpipe (bellows for expansion), nozzle (converging for subsonic, converging-diverging for supersonic; fixed area is critical — too big wastes thrust, too small chokes/stalls; variable area with afterburners). Insulation blankets protect the airframe and keep heat in.
- Bearings: minimum one deep-groove ball (thrust + radial) + one straight roller (radial only) per shaft; antifriction bearings fail without warning and hate foreign matter — handle accordingly. Seals: labyrinth (pressurized), helical (reverse thread), carbon (spring-loaded, contact).
- Principles: thrust is Newton's third law in action; F = MA/G and Fn = Ms(V2−V1)/G size it (155 lb and 621 lb in the chapter's examples). The Brayton cycle burns at constant pressure, continuously. Convergent ducts trade pressure for velocity; divergent ducts trade velocity for pressure (Bernoulli).
- Performance: thermal efficiency rides on turbine inlet temperature, compression ratio and component efficiencies; power is proportional to stagnation density. Colder air → more thrust; higher altitude → less thrust (density wins over cold); ram pressure recovers thrust at speed after the initial dip.

---

## 5. Application & exam traps

Built from the confronted bank's actual distractor patterns (see the confrontation report):

1. **Brayton ≠ Otto ≠ Diesel.** The gas turbine's Brayton cycle is the **constant-pressure** cycle (continuous combustion). Constant-**volume** is the Otto cycle of the reciprocating spark-ignition engine; the Diesel cycle adds heat partly at constant volume, partly at constant pressure.
2. **Which Newton law does what.** Thrust *production* is the **third** law (action–reaction). The **second** law (F = MA) only *sizes* the force from the mass flow and its acceleration. The first law (inertia) produces nothing.
3. **Convergent/divergent direction.** Subsonic: convergent → velocity ↑, pressure ↓; divergent → velocity ↓, pressure ↑. The exhaust nozzle is convergent; the diffuser and the compressor's stator passages are divergent. Do not lend the nozzle's behaviour to the diffuser.
4. **Bypass ratio is a flow ratio.** Fan bypass flow ÷ core flow (lb/sec over lb/sec) — 100 ÷ 20 = **5:1**. It is not a pressure ratio, not a diameter ratio, and the fan's ≈80% thrust share is a separate fact.
5. **SHP ≠ ESHP.** The torquemeter measures **shaft** horsepower. **Equivalent** shaft horsepower is a calculated total — SHP plus the jet-thrust contribution — never what the torque system reads directly.
6. **Fixed vs free turbine.** Fixed = **mechanical** connection from gas generator to gearbox and propeller. Free = **air link only** — no mechanical link at all. The words are each other's trap.
7. **VIGV vs VSV.** Both vary their angle; the difference is position — variable **inlet guide** vanes sit **in front of** the rotor blades, variable **stator** vanes sit **behind** them.
8. **Centrifugal vs axial numbers.** ≈**8:1 per stage** and at most ~2 stages is the centrifugal; ≈**1.25:1 per stage** across up to 16+ stages is the axial. Swapping the two ratios is the classic error.
9. **Hottest metal is not the exhaust.** The **turbine inlet guide vanes** meet the gas at peak temperature, straight from the combustor. By the exhaust nozzle the turbines have taken their energy out; compressor discharge is not close.
10. **Can-annular is history.** Interconnected cans live on (can-type, turboshafts/APUs); the **annular** chamber is the modern standard; the **can-annular is not used in modern engines** — "modern" in a stem points to annular.
11. **Nozzle area is critical both ways.** Fixed nozzle too **large** → thrust wasted; too **small** → the engine can **choke or stall**. A variable-area nozzle exists because the afterburner increases mass flow.
12. **Altitude always costs thrust.** Colder air helps, but the **density decrease dominates**: net thrust falls with altitude. "It increases because the air is colder" reverses the chapter's conclusion.
13. **Two ways to more thrust — only two.** More **mass flow** or more **gas velocity**. Temperature, pressure ratio and rpm matter only through those two channels in the chapter's thrust formula Fn = Ms(V2−V1)/G.
14. **The gas generator turbine's share.** It absorbs **60–70% of the total pressure energy** (≈⅔ of the combustion energy drives the compressor). Options giving the turbine "all" the energy forget the exhaust jet; options giving it a minor share forget what drives the compressor.

---

## 6. Agency complements — what each curriculum does with this topic

- **TC (AME M):** Powerplant **36.0** (turbine engines) in TP 14038E. The bank set PP-360 is a draft conversion of the owner's own study deck — theory-heavy (cycle, ducts, Newton, performance) and mostly faithful to this chapter (12 of 18 confronted items CONFERE), with a legacy layer the chapter does not carry (EPR, ram-recovery point, JP fuel data — see the confrontation report's SEM LASTRO group). Compressor/combustion/turbine construction is tested more by the routed sets (PP-390, PP-370, PP-380 legs confronted here) than by the 36.0 set itself.
- **FAA (AMP):** the same workbook chapter is the AMP source; the FAA bank carries its own turbine set (FAA-PWR chapters) — confronted in the FAA phase, listing §9.
- **ANAC:** GMP.02 (teoria e construção de motores a reação) covers the same ground in Portuguese; the ANAC set is confronted in the ANAC phase (listing §9).
- **EASA:** no badge — Part-66 Appendix I map not yet imported (listing §2.3).

---

## 7. References & traceability

- **Fonte workbook: FAA-H-8083-32B, Chapter 1, "Aircraft Engines"** (gas-turbine portion) — read in full for this sheet (gas turbine engines: types & construction · air entrance · accessory section · compressor section: functions, bleed air, vortex dissipaters · compressor types: centrifugal-flow, axial-flow, spools and variable geometry, diffuser · combustion section: duties, elements, can / can-annular / annular / reverse-flow chambers, primary and secondary air, fuel nozzles, drainage · turbine section: inlet nozzle vanes, blade types, disc and wheel, attachment and cooling, stages, casing · exhaust section: cone, tailpipe, nozzles, insulation · bearings & seals · turboprop engines: ESHP, fixed vs free turbine, assemblies · turboshaft engines · turbofan engines: bypass, nozzles · operating principles: Newton, thrust formula, Brayton cycle, Bernoulli ducts · performance: thermal efficiency, temperature/altitude/airspeed effects, ram recovery), plus the shared introduction's turbine rating passages (thrust horsepower; thrust-specific and equivalent specific fuel consumption; powerplant selection speed ranges). The chapter's reciprocating portion is the source of sheet P01.
- Listing anchors: v2 listing §4.1 (P02, Class B, A/A/A · L2–3, FAA-H-8083-32B Ch. 1, TC PP 36.0 · FAA AMP · ANAC GMP.02) and §6.3 disposition table (32B Ch. 1 → P01 + P02, "Exame").
- Bank traceability: confrontation report `confronto-turbine-engines.md` — 26 items confronted, the remaining turbine hits triaged to their owning waves, proposed `sheetIds` per item.
- **Read the original in the Library: FAA-H-8083-32B, Chapter 1.**

**Three-review gate:** ① Technical fidelity — every teaching statement traced to Chapter 1 above; all worked numbers in §3 recomputed and matching (thp 5,333 · bypass 5:1 · F = 155 lb · Fn = 621 lb); the flags (F-1, N-1, N-2, N-3) record exactly where the chapter ends and legacy course knowledge or later chapters begin. ② Curricular — scope, depth A and badges match listing §4.1; EASA withheld per the listing rule. ③ Examiner — traps section built from the confronted bank's actual distractor patterns (cycle-name swaps, Newton-law swaps, duct-direction swaps, SHP/ESHP swap, fixed/free swap, VIGV/VSV positions, per-stage ratio swap, hottest-metal location, altitude direction). **Gate: PASS WITH FLAGS** (F-1, N-1, N-2, N-3 as recorded).
