# FAM One · B737 — Module 7: Auxiliary Power Unit

*Familiarization level. This module is a training aid for orientation on the Boeing 737NG — it is not a type course and does not qualify you to certify work on the aircraft. Always work from the current Aircraft Maintenance Manual. The anchor variant for this course is the 737NG. The APU is the aircraft's own power station: a small gas turbine in the tail cone that gives the 737 electrical power and bleed air when the engines are silent. This module stays at class depth — role, starting, supply, limits and shutdown logic — and parks exact load and altitude figures in the VALIDAR log, where they wait for a public anchor.*

*Start-from-zero brief: an auxiliary power unit is a complete little jet engine that produces no thrust. Its shaft drives a generator and a compressor instead of a fan: the generator makes the aircraft's normal AC electrical power, and the compressor makes bleed air for air conditioning and for starting the main engines. If you understand that one shaft does both jobs, the whole module follows.*

---

## Lesson 7.1 — The APU and Its Role on the NG

The 737NG's APU is the **Honeywell 131-9B — a self-contained gas turbine engine** identified on the type certificate for the NG models. It burns the same jet fuel as the main engines, drawn from the No. 1 main tank (Module 6), and it is entirely independent: no engine needs to be running, and no ground equipment needs to be connected, for the APU to work.

Its role is to be the aircraft's **independent source of electrical power and bleed air**. On the ground that means powering the aircraft at the stand and starting the main engines; in flight it means back-up — chiefly electrical — if a generator is lost. Everything else in this module is detail hanging off those two products: electricity and air.

The installation matches the role. The APU sits **in its own fire-protected compartment in the tail cone, behind the aft pressure bulkhead**. It **breathes through an inlet door in the fuselage skin** above the compartment and **exhausts through an outlet at the very tail**. The compartment is a fire zone, with detection and extinguishing, because it contains a running engine and its fuel supply inside the airframe.

**On the ramp:** if the tail is making noise and blowing hot air, the aircraft is alive. Treat a running APU exactly as you would a running engine — because that is what it is.

**Key terms:** *APU* — auxiliary power unit, here the Honeywell 131-9B. *Tail cone* — the unpressurised aft fuselage housing the APU. *Fire zone* — a compartment with fire detection and extinguishing, isolated by firewalls.

---

## Lesson 7.2 — APU Controls and Starting

Nobody hand-flies an APU start. The **electronic control unit (ECU) sequences and monitors the entire start**: it opens the air inlet door and the APU fuel shutoff valve, engages the starter, schedules ignition and fuel as the APU accelerates, brings it to its governed speed, and then **watches speed, temperatures and oil pressure for the whole run — shutting the APU down protectively if a limit is exceeded**. The crew's part is to select the APU master switch to START, monitor, and react to annunciations.

The cranking is electric. **The APU is started by an electric starter motor powered from the aircraft battery system** — which is why **an APU start on battery power alone is a normal operation**, the standard way a cold, dark 737 wakes itself up: battery starts the APU, the APU then powers the aircraft and starts the engines.

Readiness to work has its own light. When the APU is at governed speed and its generator is ready but **not yet connected to the AC bus system, the APU GEN OFF BUS light is on**. It is an availability indication, not a fault: selecting the APU generator onto a transfer bus puts the light out and the APU takes the electrical load.

**On the ramp:** a failed start is information, not an invitation to keep trying. Note the annunciations, let the ECU's protection do its job, and report — repeated start attempts cook starters and batteries.

**Key terms:** *ECU* — electronic control unit; sequences starts, governs running, commands protective shutdowns. *Starter motor* — battery-powered electric cranking for the APU. *APU GEN OFF BUS* — generator available but not yet connected to a bus.

---

## Lesson 7.3 — APU Bleed and Electrical Supply on the Ground

One shaft, two products. Alongside the power section that drives the generator, the 131-9B drives a **load compressor**: its air is **APU bleed air, ducted into the aircraft pneumatic manifold**. On the ground that air does the two classic bleed jobs — **running the air conditioning packs at the stand, and supplying the air turbine starters to start the main engines**. A bleed air valve, worked from the APU bleed switch, admits or shuts off that supply.

Electrically, the APU generator is a full-size citizen of the power system: **on the ground it can supply the aircraft's entire AC electrical load by itself**, through the bus tie system, taking the place of both engine IDGs and of external power. A 737 sitting at a stand with lights, fans, fuel pumps and galleys all running and no GPU connected is almost always a 737 on APU power.

In flight the picture narrows, and this course teaches it honestly at class depth: **the APU can be started and used in flight as an electrical power source — the back-up for a failed engine generator — while bleed air extraction in flight is limited to lower altitudes and lighter loads**, because the load compressor's delivery falls away with altitude and the ECU sheds load to protect the machine. The exact altitude and load-split figures are type-manual values and are parked in this module's VALIDAR log. The **air inlet door opens for every APU operation and closes again on shutdown, under ECU and master switch control** — no door, no start.

**On the ramp:** APU bleed is why the packs can run and engines can start with no ground air cart. If the cabin is being conditioned and a start is coming, expect to share the air: pack demand is commonly reduced for engine starting, by procedure.

**Key terms:** *Load compressor* — the APU compressor section producing bleed air. *APU bleed* — load compressor air fed to the pneumatic manifold. *Bus tie* — the switching that lets one source feed both AC transfer buses.

---

## Lesson 7.4 — APU Indications, Limits and Shutdown Logic

The APU panel is deliberately plain: **an EGT gauge for the APU, and a small set of annunciator lights — LOW OIL PRESSURE, OVERSPEED, FAULT and MAINT among them**. There is no N1/N2/fuel-flow display set as on the main engines; the ECU does the watching, and the panel reports its conclusions. **FAULT marks a condition that has caused (or accompanies) a protective shutdown; MAINT tells the crew the APU has a defect maintenance must know about, without the APU having shut down for it.**

The shutdown logic has two levels. A **protective shutdown is automatic and immediate**: the ECU shuts the APU down — fuel valve closed, ready-to-load state removed — for conditions that would destroy the machine or endanger the aircraft, such as **overspeed, low oil pressure, high oil temperature or an APU fire**. No crew decision is involved and none is needed; the checklist work starts after the machine is safe.

A normal shutdown is gentler for a thermal reason. **After bleed load is removed, the ECU first runs the APU unloaded for a timed cool-down period before completing the shutdown**, so the turbine is not stopped while heat-soaked from load work — a hot shutdown invites distortion and shortened life. The cool-down period is a manual value and is parked in the VALIDAR log; what matters at this depth is that the delay is designed, not a malfunction.

**On the ramp:** an APU that 'won't stop' for a short while after switch-off is usually cooling down, not failing. An APU that stopped by itself, with FAULT lit, is a defect report — with the annunciations written down exactly as seen.

**Key terms:** *EGT gauge* — APU exhaust gas temperature indication. *Protective shutdown* — automatic ECU shutdown on limit exceedance. *FAULT / MAINT* — shutdown-fault annunciation / maintenance-required annunciation. *Cool-down* — timed unloaded run before a normal shutdown completes.

---

## Lesson 7.5 — APU Servicing and Safety

The APU protects people who are not in the cockpit, too. In the **main landing gear wheel well there is an APU ground control panel**: it carries an **APU fire warning horn and light for personnel outside the aircraft, and a shutoff control that stops the APU and closes its fuel valve** — so a ground crew faced with an APU fire warning on an unattended aircraft can kill the machine without entering the flight deck.

The hazards are the honest hazards of any jet engine, at head height: **suction at the inlet door, exhaust gas at the tail outlet hot enough to burn and strong enough to blast loose objects, and noise that demands hearing protection**. The tail area of a running APU is a live engine zone — no walking behind the exhaust, no loose clothing or FOD near the inlet, no standing 'just for a moment' in the outlet stream.

Transit servicing is external and simple: **check the APU oil quantity, inspect the inlet and exhaust for damage, obstruction or FOD, and look for fuel or oil leaks around the compartment and at its drains**. Fluid where it should not be is a leak report. Deeper work — filters, starter, ECU, fire bottle — is scheduled maintenance under the manual, and the oil used is only ever the grade the manual specifies.

**On the ramp:** know where the wheel well panel is before you need it. In an APU fire warning on the ground, that panel — not the flight deck — is the nearest designed answer.

**Key terms:** *APU ground control panel* — wheel well panel with fire horn/light and APU shutoff. *Drains* — compartment drain points; fluid there means a leak to report. *Live engine zone* — the suction, blast and noise area around a running APU.

---

## Licence bridge — Module 7

Auxiliary power units are a standard licence powerplant topic (ATA 49). The 131-9B on the NG — a single installation producing both AC power and bleed air, ECU-sequenced starting from battery power, protective shutdown logic and thermal cool-down — is a complete worked example of the APU principles licence questions test: gas turbine auxiliaries, load compressors, generator supply and automatic protection.

## Module 7 Glossary (entry layer)

| Term | Meaning |
|---|---|
| 131-9B | Honeywell APU model fitted to the 737NG (per the type certificate) |
| APU bleed | Load compressor air supplied to the pneumatic manifold |
| APU GEN OFF BUS | Light: APU generator available but not yet connected to a bus |
| APU ground control panel | Wheel well panel: fire horn/light and APU shutoff for ground personnel |
| Cool-down | Timed unloaded run the ECU completes before a normal shutdown |
| ECU | Electronic control unit: start sequencing, governing and protective shutdown |
| EGT gauge | The APU's one gauge: exhaust gas temperature |
| FAULT | Annunciation of a fault associated with a protective shutdown |
| Inlet door | Fuselage-skin door feeding air to the APU; opens for operation, closes at shutdown |
| Load compressor | APU compressor section that produces bleed air |
| LOW OIL PRESSURE / OVERSPEED | Annunciations for two classic protective shutdown triggers |
| MAINT | Annunciation: APU defect for maintenance attention, no shutdown |
| Protective shutdown | Automatic ECU shutdown for overspeed, oil faults, high temperature or fire |
| Starter motor | Battery-powered electric motor that cranks the APU |
