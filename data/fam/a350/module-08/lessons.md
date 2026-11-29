# FAM One · A350 — Module 8: Electrical Power

*Familiarization level. Almost everything on the A350 runs on electricity, and this aircraft makes it at two AC voltages at once: 230 VAC variable frequency from the engines, and 115 VAC for the loads that still need it. This module follows ATA 24 from generation — variable frequency generators, the APU starter generator and ground power — through DC conversion and batteries, the emergency network built around the ram air turbine, the distribution centres, and finally the cockpit controls, the maintenance interface and the one servicing task you will actually meet on a transit: generator oil.*

*Start-from-zero brief: an aircraft electrical system has to make power, convert it into the forms different users need, and deliver it safely. Generators make AC. Transformer rectifiers turn AC into 28 VDC for electronics, radios and control systems. Batteries bridge the gaps so the DC buses never blink during source changes, and they are the last reserve when everything else is gone. Distribution equipment — contactors, circuit breakers and electronic switches — decides who gets power and protects the wiring when something fails.*

---

## Lesson 8.1 — AC Normal Generation: VFGs, APU Starter Generator and Ground Power

The normal AC sources are the **four Variable Frequency Generators (VFGs)**, the **APU starter generator**, and **external power from one or two Ground Power Units (GPUs)**. Each engine gearbox drives **two VFGs**. Every VFG is rated at **100 kVA, three-phase 230 VAC**, with frequency varying between **360 Hz and 800 Hz** as engine speed changes — there is no constant-speed drive, so the network is designed to live with variable frequency. All four VFGs are identical and interchangeable, mounted on the gearbox with a V-band clamp. A Generator Control Unit (GCU) regulates and protects each VFG, and a DRIVE pushbutton can mechanically disconnect a faulty VFG from its gearbox; a thermal disconnection, by contrast, cannot be reset — that generator comes off and goes to the workshop.

Because many users still need 115 VAC, **four Auto Transformer Units (ATUs)** convert between the two voltages in either direction — 230 VAC down to 115 VAC, or 115 VAC up to 230 VAC. Each ATU is rated **60 kVA** and passes the frequency through unchanged. The APU machine is a **starter generator**: the same unit cranks the APU and then generates, delivering up to **150 kVA at 230 VAC, 400 Hz constant frequency** on the ground, managed by its Starter Generator Control Unit (SGCU).

On the ground, **two external power receptacles** accept GPUs of **115 VAC, 400 Hz, three-phase**, each rated at least **90 kVA**. One GPU alone can feed the whole aircraft network, but automatic shedding then inhibits some commercial cabin loads. The distribution centres monitor GPU quality — voltage, frequency, phase and current — and isolate a bad GPU by opening its line contactor.

**On the ramp:** GPU connected does not mean GPU accepted. Watch for the AVAIL indication before you assume the aircraft is powered, and remember that a single GPU quietly sheds cabin loads — a "dead" galley on one GPU may be the system working as designed, not a fault.

**Key terms:** *VFG* — Variable Frequency Generator, engine-driven main AC source. *ATU* — Auto Transformer Unit converting between 230 VAC and 115 VAC. *GCU* — Generator Control Unit regulating and protecting a VFG. *GPU* — Ground Power Unit, external ground AC source.

---

## Lesson 8.2 — DC Normal Generation: Transformer Rectifiers and Batteries

DC power starts as AC. **Two identical Transformer Rectifiers (TRs)** convert **230 VAC into 28 VDC**, each feeding its own DC busbar — **DC 1 and DC 2**. Each TR controls its line contactor and provides overcurrent protection and fault detection, with its status shown on the ELEC DC page; TR protection resets live on the overhead RESET sections.

The second DC source is the pair of **main batteries — two identical lithium-ion units of 25.2 VDC nominal and 50 Ah**, each weighing 29 kg and each permanently connected to its own **28 VDC HOT BUS**. Their headline job is **No Break Power Transfer (NBPT)**: they hold the DC buses up seamlessly while the network changes sources or reconfigures, so no user ever sees a gap. They also **start the APU when no AC source is available**, and they power part of the DC network for the **refuel-on-battery and towing-on-battery** procedures. Each battery is really two units in one box: an electronic upper part that charges, manages, protects and monitors it, and a power lower part holding the cells.

Lithium-ion brings one special protection: if a **thermal runaway** generates gas quickly, a battery exhaust system ducts that gas out of the pressurized fuselage through an exhaust valve in the skin, shared by the main and emergency battery of the same side. The valve's closed position shows a **reflective orange** indication visible from outside the aircraft.

**On the ramp:** batteries on this aircraft are working equipment, not emergency-only stores — they work at every power transfer. Treat the orange exhaust-valve indication and any battery FAULT light as real information, and never assume a quiet DC bus means a dead aircraft: the HOT BUS stays alive with everything else off.

**Key terms:** *TR* — Transformer Rectifier converting 230 VAC to 28 VDC. *NBPT* — No Break Power Transfer, battery bridging of DC buses during source changes. *HOT BUS* — busbar permanently connected to its battery. *Thermal runaway* — internal battery failure generating gas rapidly.

---

## Lesson 8.3 — Emergency Generation: RAT, Static Inverter and Emergency Batteries

The emergency network exists for two named disasters: **Total Engine Flame Out (TEFO)** and **Loss of Main Electrical Supply (LMES)**. Its heart is the **Ram Air Turbine (RAT)** — a turbine, gearbox and generator that drops into the airflow and generates **230 VAC, 360–800 Hz, rated 50 kVA above 175 knots**. With the RAT deployed, its generator feeds the whole AC and DC emergency network through the emergency TRs and emergency ATUs.

Deployment is **automatic** in flight for LMES or TEFO, driven by two solenoids, or **manual** from the guarded **RAT MAN ON** pushbutton. The warning that matters to you: **the RAT can deploy on the ground, even on a de-energized aircraft**, because its auto/manual solenoid is fed from EMER HOT BUS 2 — so the **RAT safety pin goes in before any maintenance work in the RAT area**. In a real in-flight emergency the RAT generator's protections are inhibited so it keeps supplying power even in a degraded mode; those protections apply to ground tests only. After use, the RAT is stowed hydraulically from a stow panel on the green hydraulic ground service panel, with a green RAT STOWED light confirming it is home.

Between the failure and the RAT arriving, a **static inverter** bridges the gap: it converts **28 VDC from emergency battery 1 into single-phase 115 VAC, 400 Hz, rated 500 VA**, keeping the INV AC1 busbar alive for a small set of loads. It also works on the ground when BAT EMER 1 is selected with no AC available — for cockpit preparation and evacuation tasks. The **two emergency batteries** mirror the main batteries (same ratings, and fully interchangeable with them), hold up the DC emergency buses with the same no-break function, and emergency battery 1 alone feeds the static inverter.

**On the ramp:** respect the RAT bay like a live store, not a stowed one — pin first, work second. And if you see the aircraft on batteries only with a few cockpit loads alive, that is the inverter doing its designed job, not a wiring fault.

**Key terms:** *RAT* — Ram Air Turbine, airflow-driven emergency generator. *TEFO* — Total Engine Flame Out. *LMES* — Loss of Main Electrical Supply. *Static inverter* — device converting battery DC into emergency AC.

---

## Lesson 8.4 — Distribution: EPDCs, Circuit Breaker Panels and Secondary Boxes

Distribution is built in **two symmetrical sides**. Each side has **one Electrical Power Distribution Center (EPDC)**, **one Circuit Breaker Panel (CBP)** — both in the avionics compartment — and **six Secondary Power Distribution Boxes (SPDBs)** out in the cabin and cargo areas: four cabin and two cargo per side. The EPDC is the heart of its side: it receives power from the generators and holds the contactors, remote control circuit breakers, circuit breakers and solid-state switching cards that protect and switch the loads.

The dividing line inside the system is current. **Primary distribution** in the EPDC feeds technical loads **above 15 A** through contactors, RCCBs and circuit breakers. **Secondary distribution** — in the EPDC, the CBP and the SPDBs — feeds loads of **15 A or less** through **Solid State Power Controllers (SSPCs)** and circuit breakers. Cabin and cargo loads such as in-flight entertainment and seat power are commercial loads, distributed decentrally by the SPDBs.

Two hosted functions run the network. The **Electrical Network Management Function** connects and disconnects sources as availability changes and reconfigures the network after faults. The **Electrical Load Management Function (ELMF)**, hosted in two CPIOMs, protects the generators from overload by **automatically shedding cabin loads** — for example before a big user such as a hydraulic electric motor pump starts. A dedicated BITE function collects the health of the whole distribution system.

**On the ramp:** when a cabin load is dead, think distribution before you think LRU: which side, which SPDB, and was it shed on purpose? Load shedding is a designed behaviour — check the electrical pages before condemning equipment.

**Key terms:** *EPDC* — Electrical Power Distribution Center, heart of one distribution side. *CBP* — Circuit Breaker Panel. *SPDB* — Secondary Power Distribution Box for cabin and cargo loads. *SSPC* — Solid State Power Controller, electronic protection and switching device. *ELMF* — Electrical Load Management Function, automatic load shedding.

---

## Lesson 8.5 — Controls, Indicating and Servicing: ELEC Pages, PDMI and VFG Oil

Electrical control lives on the overhead panel: the **ELEC section** for generators, batteries and load shedding, the **EMER ELEC PWR section** for manual RAT deployment, the **MAINTENANCE panel** for battery voltages and the remote circuit-breaker control, and the **RESET panels** for equipment such as the TRs. System information is read on the **ELEC AC and ELEC DC pages** of the ECAM system display, selected with the **EL/AC and EL/DC keys** of the ECAM Control Panel. There is **no dedicated C/B key** — the circuit-breaker page is reached with the SD rotary knob. At the nose gear, the EXT PWR panel shows each GPU's status: an amber AVAIL lamp means the GPU is plugged in with correct parameters, and a white NOT IN USE lamp means it is plugged in but not feeding the network. Each cockpit EXT pushbutton mirrors this with a green AVAIL legend and a blue ON legend.

The **Power Distribution Maintenance Interface (PDMI)** is the ground mechanic's tool for the distribution system. It works **only on the ground**, with the ELEC REMOTE C/B CTL pushbutton ON — and that pushbutton must be back to normal before the aircraft is released to flight. Through it, **SSPCs and RCCBs are both controlled and monitored, while plain circuit breakers are only monitored**. With no aircraft power at all, **PDMI on BAT** runs from the two emergency batteries for about **30 minutes**, available only while their state of charge stays **above 20%** — enough to check configuration and to safety and tag devices before power is applied.

The hands-on servicing task is **VFG oil**. Each generator's oil is cooled by a surface air/oil heat exchanger in the fan airflow, with a thermal bypass valve that routes cold oil around the exchanger after start so lubrication warms up quickly. A **sight glass** on each VFG shows the level: green is correct, and at the end of servicing the level sits near the top of the green. Low level is sensed by a Remote Oil Level Sensor whose check **starts on the ground six minutes after engine shutdown**; the GCU passes a low-level signal to the **Flight Warning System** and a filter-clogging signal to the **Central Maintenance System**. Scheduled servicing drains and fills the system and replaces the filter; the magnetic drain plug is checked for metal particles as a window into generator health.

**On the ramp:** three habits cover most electrical transit work — read the ELEC pages before you touch anything, return the REMOTE C/B CTL pushbutton to normal before release, and check VFG oil on the sight glass after shutdown, when the level check is designed to happen.

**Key terms:** *ECP* — ECAM Control Panel, selects the ELEC AC/DC pages. *PDMI* — Power Distribution Maintenance Interface for protection devices. *PDMI on BAT* — battery-powered PDMI mode, about 30 minutes. *ROLS* — Remote Oil Level Sensor in the VFG oil system.

---

## Licence bridge — Module 8

Electrical power is a core subject in every licence stream — generation, distribution, batteries and protection are M and E syllabus staples (ATA 24). The A350 shows the modern form of principles the licence tests in general terms: variable-frequency generation, split-voltage networks, electronic load shedding and software-managed distribution are where classic generator-and-busbar theory has arrived.

## Module 8 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AGLC | Auxiliary Generator Line Contactor |
| ATU | Auto Transformer Unit converting between 230 VAC and 115 VAC |
| CBP | Circuit Breaker Panel |
| ELEC AC/DC pages | ECAM system pages showing electrical generation and distribution |
| ELMF | Electrical Load Management Function — automatic load shedding |
| EPDC | Electrical Power Distribution Center |
| EPLC | External Power Line Contactor |
| GCU | Generator Control Unit |
| GLC | Generator Line Contactor |
| GPU | Ground Power Unit |
| LMES | Loss of Main Electrical Supply |
| NBPT | No Break Power Transfer |
| PDMI | Power Distribution Maintenance Interface |
| RAT | Ram Air Turbine |
| RCCB | Remote Control Circuit Breaker |
| ROLS | Remote Oil Level Sensor |
| SGCU | Starter Generator Control Unit |
| SPDB | Secondary Power Distribution Box |
| SSPC | Solid State Power Controller |
| TEFO | Total Engine Flame Out |
| TR | Transformer Rectifier |
| VFG | Variable Frequency Generator |
