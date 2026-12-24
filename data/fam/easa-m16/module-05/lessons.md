# EASA One · Module 16 — Module 5: 16.4.2 Fuel Injection Systems

*This module teaches 16.4.2 Fuel Injection Systems of the current Part-66 Module 16 syllabus (Appendix I, as replaced by Regulation (EU) 2023/989), in original house writing built on the official sources and the public-domain knowledge of FAA-H-8083-32.*

---

## Lesson 5.1 — Injection Types: Continuous Flow and Timed Systems

**Fuel injection** delivers fuel under pressure to each cylinder individually, replacing the carburettor's single mixing point. The aircraft systems divide into two families. **Continuous-flow** systems — the Bendix RSA and Continental patterns of the next lessons — spray fuel constantly into the intake port of each cylinder, the flow metered in proportion to airflow; the charge waits at the valve until the intake stroke draws it in. **Timed** systems, rare in light aircraft but standard in aero diesels, inject a measured shot in step with each cylinder's cycle.

<img src="/figures/originals/air-fuel-fig10-46-easa-m16-5-1.jpg" alt="Air-fuel curve for a water-injection engine" width="720" loading="lazy" decoding="async">

*Figure — Air-fuel curve for a water-injection engine — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 10-46 (U.S. Government work, public domain).*


<img src="/figures/originals/fuel-injection-fig2-41-easa-m16-5-1.jpg" alt="Fuel injection pump" width="720" loading="lazy" decoding="async">

*Figure — Fuel injection pump — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-41 (U.S. Government work, public domain).*


<img src="/figures/originals/continuous-flow-fig16-13-easa-m16-5-1.jpg" alt="Continuous flow oxygen system found on small to medium size aircraft" width="720" loading="lazy" decoding="async">

*Figure — Continuous flow oxygen system found on small to medium size aircraft — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-13 (U.S. Government work, public domain).*


The gains over carburation are the syllabus's list: no venturi, so **no carburettor ice** and a freer intake; fuel distributed cylinder by cylinder, so mixture is even and best-economy leaning is safe; and instant throttle response without accelerator pumps. The costs are complexity, price, and two characteristic vices — vapour problems in hot fuel lines, and starting behaviour that must be learned. The hardware begins with an engine-driven pump and a metering servo; the next two lessons take the two great families in turn.

**On the ramp:** injection did not win because it is cleverer — it won because distribution and icing are operational problems, and it solves both.

**Key terms:** *Fuel injection* — A system delivering pressurised fuel to each cylinder's intake port or combustion chamber, metered in proportion to engine demand. *Continuous-flow system* — An injection system spraying fuel continuously into the intake ports, metered by airflow, as in the Bendix RSA and Continental systems. *Timed injection* — Injection delivering a measured fuel charge at a specific point in each cylinder's cycle, as in diesel and some direct-injection systems. *Fuel distribution* — The evenness with which fuel is shared among cylinders; injection's per-cylinder delivery makes it far more even than carburation. *Vapour lock* — The blocking of fuel flow by fuel vapour bubbles in hot lines or pumps, a characteristic injection-system fault.


---

## Lesson 5.2 — The RSA System: Servo Regulator and Flow Divider

The **Bendix RSA** system is built around a servo regulator on the throttle body. Intake air crosses a venturi; the two air signals — impact and suction — act on air diaphragms, opposed by fuel diaphragms sensing unmetered and metered fuel pressure. The diaphragms' force balance positions a servo valve that sets fuel pressure so metered flow follows airflow; the pilot's mixture control trims the balance, and the idle valve links to the throttle for idle metering. It is the pressure carburettor's logic, refined — air forces meter fuel forces, with no float anywhere.

Metered fuel passes to the **flow divider**, a spring-loaded distributor that opens at a set pressure and shares fuel equally among the cylinder lines, and then to the **nozzles** in each intake port. Each nozzle is an air-bleed design: it draws a little intake air into the fuel stream to atomise it at low flows. A cockpit **fuel-flow gauge** — really a pressure gauge reading the divider pressure, calibrated in flow — completes the system, and its indications become a diagnostic language of their own in Lesson 5.4.

<img src="/figures/originals/flow-divider-fig2-37-easa-m16-5-2.jpg" alt="Flow divider cutaway" width="720" loading="lazy" decoding="async">

*Figure — Flow divider cutaway — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-37 (U.S. Government work, public domain).*


<img src="/figures/originals/flow-divider-fig2-36-easa-m16-5-2.jpg" alt="Flow divider" width="720" loading="lazy" decoding="async">

*Figure — Flow divider — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-36 (U.S. Government work, public domain).*


**On the ramp:** the RSA's beauty is that everything is forces in balance: when it misbehaves, ask which force — air, fuel, spring — has changed.

**Key terms:** *Servo regulator* — The RSA metering unit in which diaphragm forces from air signals and fuel pressures position a servo valve to meter fuel in proportion to airflow. *Flow divider* — The spring-loaded unit distributing metered fuel equally to all cylinder nozzles above its opening pressure. *Air-bleed nozzle* — An injection nozzle admitting a small amount of air into the fuel stream to improve atomisation, especially at idle. *Unmetered fuel pressure* — Fuel pressure before the metering restriction, sensed by the regulator's fuel diaphragm. *Fuel-flow gauge* — The cockpit instrument reading flow-divider pressure, calibrated to indicate fuel flow.


---

## Lesson 5.3 — Continental Injection and the Fuel Manifold

The **Continental system** takes a different road to the same destination. An engine-driven positive-displacement pump delivers fuel in proportion to engine speed; a **throttle-linked metering valve** and an adjustable orifice set how much of that flow returns to the pump inlet and how much goes onward, with a mixture-control valve giving the pilot the final trim. Because pump output follows rpm and the metering follows throttle position, the system tracks engine demand mechanically, without air diaphragms.

<img src="/figures/originals/fuel-inlet-fig2-35-easa-m16-5-3.jpg" alt="Fuel inlet and metering" width="720" loading="lazy" decoding="async">

*Figure — Fuel inlet and metering — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-35 (U.S. Government work, public domain).*


Metered fuel reaches a **fuel manifold valve** — the 'spider' on top of the engine — which distributes it to the individual lines and nozzles, and whose spring and diaphragm also provide the positive idle cut-off shutoff. A vapour-separator and return line in the pump send bubbles back to the tank, addressing the system's known sensitivity to hot fuel. Comparing the two families is a favourite examination theme: RSA meters by *airflow forces*, Continental by *pump speed and throttle-linked bypass* — both deliver continuous flow to air-bleed nozzles at the ports.

<img src="/figures/originals/fuel-manifold-fig2-44-easa-m16-5-3.jpg" alt="Fuel manifold valve assembly" width="720" loading="lazy" decoding="async">

*Figure — Fuel manifold valve assembly — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-44 (U.S. Government work, public domain).*


**On the ramp:** two philosophies, one result: when fault-finding, first identify which system is fitted — the manuals, and the symptoms, diverge from there.

**Key terms:** *Continental injection system* — A continuous-flow system metering fuel by engine-driven pump output, a throttle-linked metering valve and bypass orifices, without air diaphragms. *Fuel manifold valve* — The distribution unit ('spider') sharing metered fuel among the cylinder lines and providing idle cut-off shutoff in the Continental system. *Metering valve* — The throttle-linked valve controlling how much pump output is bypassed back and how much is delivered as metered fuel. *Vapour separator* — A chamber in the pump assembly separating fuel vapour and returning it to the tank, preventing vapour lock. *Positive-displacement pump* — A pump delivering a fixed volume per revolution, so output rises in proportion to engine speed.


---

## Lesson 5.4 — Injection Faults: Hot Starts, Vapour and Blocked Nozzles

Injection faults have signatures. A **blocked or restricted nozzle** starves one cylinder: the engine runs rough, and the fuel-flow gauge reads *high* — because the gauge reads pressure, and a restriction raises pressure while flow falls. That single paradox solves a family of exam questions and a family of ramp faults. Uneven distribution from mismatched nozzles shows as rough running and one cylinder's EGT and CHT standing apart from the rest.

<img src="/figures/originals/fuel-inlet-fig2-35-easa-m16-5-4.jpg" alt="Fuel inlet and metering" width="720" loading="lazy" decoding="async">

*Figure — Fuel inlet and metering — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 2-35 (U.S. Government work, public domain).*


**Hot starting** is the system's ritual difficulty: after shutdown, heat soaks the lines and the fuel in them vaporises, so the engine must be purged with cool fuel — boost pump on, mixture and throttle worked by the manufacturer's exact procedure — before it will fire and keep running. **Vapour lock** in flight or on a hot ramp is the same physics uninvited. The maintenance disciplines follow: lines and nozzles kept scrupulously clean (a fingerprint's worth of debris blocks a nozzle), screens inspected, idle speed and idle mixture set by the book, because in these systems idle mixture is a maintenance adjustment, not a pilot habit.

**On the ramp:** high fuel-flow indication with rough running means restriction, not generosity — the gauge measures pressure, and pressure is not flow.

**Key terms:** *Restricted nozzle* — A partially blocked injector nozzle, raising system pressure (high gauge reading) while reducing actual flow to its cylinder. *Hot start (injection)* — The difficult starting of a heat-soaked injected engine, requiring purging of vaporised fuel from the lines by the manufacturer's procedure. *Idle mixture adjustment* — The maintenance setting of fuel flow at idle, made at the servo or metering unit to the manufacturer's specification. *Fuel screen* — The fine filter protecting injection metering parts from debris, inspected and cleaned at scheduled intervals. *Distribution fault* — Uneven fuel sharing among cylinders, shown by rough running and divergent EGT/CHT readings.

**Licence bridge:** this module teaches sub-module **16.4.2 Fuel Injection Systems** of Appendix I to Part-66, at **Level 1 for Category A (A2/A4)**, **Level 2 for Category B1 (B1.2/B1.4)** and **Level 2 for Category B3**. The Module 16 examinations, under Appendix II to Part-66, are **Category A — 52 multiple-choice questions in 65 minutes, Category B1 — 76 multiple-choice questions in 95 minutes and Category B3 — 76 multiple-choice questions in 95 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 16 exists only in the Category A, Category B1 and Category B3 tracks (piston subcategories). The Module 16 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.


---

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Fuel injection | A system delivering pressurised fuel to each cylinder's intake port or combustion chamber, metered in proportion to engine demand. |
| Continuous-flow system | An injection system spraying fuel continuously into the intake ports, metered by airflow, as in the Bendix RSA and Continental systems. |
| Timed injection | Injection delivering a measured fuel charge at a specific point in each cylinder's cycle, as in diesel and some direct-injection systems. |
| Fuel distribution | The evenness with which fuel is shared among cylinders; injection's per-cylinder delivery makes it far more even than carburation. |
| Vapour lock | The blocking of fuel flow by fuel vapour bubbles in hot lines or pumps, a characteristic injection-system fault. |
| Servo regulator | The RSA metering unit in which diaphragm forces from air signals and fuel pressures position a servo valve to meter fuel in proportion to airflow. |
| Flow divider | The spring-loaded unit distributing metered fuel equally to all cylinder nozzles above its opening pressure. |
| Air-bleed nozzle | An injection nozzle admitting a small amount of air into the fuel stream to improve atomisation, especially at idle. |
| Unmetered fuel pressure | Fuel pressure before the metering restriction, sensed by the regulator's fuel diaphragm. |
| Fuel-flow gauge | The cockpit instrument reading flow-divider pressure, calibrated to indicate fuel flow. |
| Continental injection system | A continuous-flow system metering fuel by engine-driven pump output, a throttle-linked metering valve and bypass orifices, without air diaphragms. |
| Fuel manifold valve | The distribution unit ('spider') sharing metered fuel among the cylinder lines and providing idle cut-off shutoff in the Continental system. |
| Metering valve | The throttle-linked valve controlling how much pump output is bypassed back and how much is delivered as metered fuel. |
| Vapour separator | A chamber in the pump assembly separating fuel vapour and returning it to the tank, preventing vapour lock. |
| Positive-displacement pump | A pump delivering a fixed volume per revolution, so output rises in proportion to engine speed. |
| Restricted nozzle | A partially blocked injector nozzle, raising system pressure (high gauge reading) while reducing actual flow to its cylinder. |
| Hot start (injection) | The difficult starting of a heat-soaked injected engine, requiring purging of vaporised fuel from the lines by the manufacturer's procedure. |
| Idle mixture adjustment | The maintenance setting of fuel flow at idle, made at the servo or metering unit to the manufacturer's specification. |
| Fuel screen | The fine filter protecting injection metering parts from debris, inspected and cleaned at scheduled intervals. |
| Distribution fault | Uneven fuel sharing among cylinders, shown by rough running and divergent EGT/CHT readings. |
