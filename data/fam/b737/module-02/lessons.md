# FAM One · B737 — Module 2: Electrical Power

*Familiarization level. This module covers the Boeing 737NG (the anchor variant of this course: -600/-700/-800/-900/-900ER) the way a ramp and transit mechanic meets its electrical system: two engine-driven generators, an APU generator, transformer rectifiers and batteries feeding an AC/DC bus network, with a standby system standing behind all of it. It is NOT a type course and it does NOT certify you on the type. Line and ramp depth only — protection trip values, load-shed tables and servicing quantities that only the proprietary manuals can confirm are deliberately not taught here.*

*Start-from-zero brief: a transport aircraft runs on two electrical languages at once. Big users — pumps, fans, heating, displays — speak AC: alternating current at a fixed frequency, made by engine-driven generators. Controls, relays, instruments and starting logic speak DC: direct current, made by converting AC and stored in batteries. The whole architecture of this module is the chain that makes AC, turns some of it into DC, stores a little of it, and keeps the essential users alive when parts of the chain fail.*

---

## Lesson 2.1 — AC Generation: IDGs and the APU Generator

The primary AC sources of the 737NG are **two Integrated Drive Generators — one IDG mounted on each engine**. An IDG combines, in a single unit, a **constant-speed drive** and a **generator**: the drive takes the engine accessory gearbox output, which varies with engine speed, and holds the generator at the constant speed needed to produce a stable frequency. The product is the standard transport-aircraft supply: **115 V AC at 400 Hz**, with each IDG in the **90 kVA class**.

The third AC source is the **APU generator**, driven by the auxiliary power unit in the tail. On the ground, with the engines shut down, the APU generator can **supply both AC transfer buses** and carry the aircraft's normal electrical load; in flight it can also be used as a replacement source. The sources are never paralleled: **only one source feeds an AC transfer bus at any moment**, and switching between sources is done by circuit breakers under automatic and crew control (Lesson 2.3).

Each generator is supervised by its own **Generator Control Unit (GCU)**, which regulates the output voltage and provides protective functions — if the GCU senses a serious generator or feeder fault, it trips the generator off its bus rather than let a faulty source damage the network.

**On the ramp:** an IDG is an engine accessory, not a flight-deck box — you meet it on the engine, with its oil sight glass and its disconnect mechanism. An APU generator carrying the aircraft on the ground is why a parked 737NG can be fully alive — lights, displays, fuel pumps — with both engines silent.

**Key terms:** *IDG* — Integrated Drive Generator; constant-speed drive and generator in one engine-mounted unit. *kVA* — kilovolt-ampere, the AC power rating class of a generator. *GCU* — Generator Control Unit; regulates and protects one generator channel. *Transfer bus* — one of the two main AC buses, each normally fed by its own IDG.

---

## Lesson 2.2 — TR Units, DC and Batteries

DC power is made from AC. **Transformer Rectifier (TR) units convert 115 V AC into DC at a nominal 28 V**, and the DC system distributes that power through the **DC buses** to the users that need direct current. The TR units also support **battery charging**: dedicated battery chargers, fed from AC power, keep the aircraft batteries topped up in normal operation.

The storage element is the **main battery, a 24 V DC class battery**. Its most important output is the **hot battery bus**: a bus connected to the battery **directly and permanently, with no switch in between**, so a small set of essential users — items that must never depend on a crew action or on another bus being alive — always have power while the battery is connected. A second, switched battery bus is fed from the battery when the battery switch is on.

The division of labour matters for fault thinking: **AC does the heavy work, DC does the controlling and the surviving**. Lose the AC generation and the TR units go with it — what remains is the battery, and everything in Lesson 2.5 follows from that.

**On the ramp:** a "dead ship" aircraft with a flat or disconnected battery has no hot battery bus either — even the always-on users are dark. Battery voltage and charger behaviour are among the first things to check when an aircraft will not wake up on the ground.

**Key terms:** *TR unit* — Transformer Rectifier; converts AC into nominal 28 V DC. *Hot battery bus* — bus wired directly to the battery, permanently live while the battery is connected. *Battery charger* — AC-fed unit that maintains the battery's charge in normal operation. *DC bus* — distribution bus carrying the DC supply to its users.

---

## Lesson 2.3 — Bus Architecture and Source Priority

The AC network is built around **two AC transfer buses**. In normal operation the arrangement is symmetrical and simple: **the left IDG feeds AC transfer bus 1 and the right IDG feeds AC transfer bus 2**, each through its **Generator Circuit Breaker (GCB)**. From the transfer buses, power flows onward to the other AC buses and to the TR units.

Between the two sides sit the **Bus Tie Breakers (BTBs)**. If one IDG fails or is taken off line, the bus tie system can **connect the remaining generator to both transfer buses**, so a single healthy source carries the whole aircraft. Because the generators are **never paralleled**, the logic enforces a simple rule: a transfer bus accepts one source at a time, and a new source is connected only as the previous one is disconnected.

Source selection follows a priority the crew can influence with the generator and APU switches on the overhead electrical panel, but the protective layer always has the last word: a **GCU that detects a fault opens its GCB**, and the **Bus Power Control Unit (BPCU)** supervises the parts of the network the GCUs do not — external power and the bus tie logic (Lesson 2.4). Annunciation matches the architecture: source and bus indications on the overhead panel, plus caution lights such as **TRANSFER BUS OFF** when a transfer bus loses its power.

**On the ramp:** when half the aircraft's electrics are reported dead, think in buses, not in individual users: one transfer bus without a source explains a whole family of apparently unrelated failures at once.

**Key terms:** *GCB* — Generator Circuit Breaker; connects one generator to its transfer bus. *BTB* — Bus Tie Breaker; ties the two transfer buses together so one source can feed both. *BPCU* — Bus Power Control Unit; supervises external power and bus tie functions. *Paralleling* — connecting two AC sources to the same bus at once; the 737NG system never does this.

---

## Lesson 2.4 — External Power and Ground Handling

On the ground, the aircraft does not have to burn fuel to have power. An **external power receptacle** accepts a ground power unit supplying the same standard product as the generators: **115 V AC at 400 Hz**. The **BPCU monitors the quality of the external supply** — voltage and frequency within limits — before the external power contactor is allowed to connect it to the aircraft, which protects the network from a sick ground cart.

When external power is plugged in and acceptable, the **GRD POWER AVAILABLE light** illuminates and the crew can select external power to feed the transfer buses. Separately, the **ground service bus** arrangement lets ground crews power the users needed for servicing and cabin work — lighting and utility outlets among them — from external power or the APU generator, without the whole aircraft having to be powered in its normal flight configuration.

External power is the first source connected at arrival and often the last removed at departure, and the changeovers — external to APU, APU to engine generators, and back again at shutdown — are the electrical heartbeat of every turnaround.

**On the ramp:** never plug or unplug the external power cable outside the approved procedure, and treat a GRD POWER AVAILABLE light that will not come on as information: either the cart or its output is not acceptable to the BPCU. Chocks, cones and a live GPU cable in the same few square metres demand the usual ramp discipline — the cable is a trip and damage hazard, not a detail.

**Key terms:** *External power receptacle* — fuselage connection point for the ground power unit. *GRD POWER AVAILABLE* — indication that external power is connected and of acceptable quality. *Ground service bus* — bus feeding servicing and cabin utility users on the ground. *GPU* — Ground Power Unit, the external 115 V / 400 Hz supply cart.

---

## Lesson 2.5 — Standby Power and Emergency Logic

Behind the normal system stands a smaller, protected one. The **AC standby bus** powers a set of essential AC users; in normal operation it is **fed from AC transfer bus 1**. The **DC standby bus** is likewise fed from the normal DC system in everyday operation. The standby power control logic watches the normal supplies, and the **standby power switch** on the overhead panel lets the crew select the standby mode manually or leave it in automatic.

If the normal AC supply is lost, the standby system changes source: a **static inverter converts battery DC into AC to power the AC standby bus**, while the **battery itself feeds the DC standby bus** (and the hot battery bus, as always, stays directly on the battery). The aircraft is then flying on stored energy: the loads on the standby buses are deliberately few and essential — the instruments and systems the crew needs to fly and land the aircraft.

That is why the battery's state of charge is a dispatch-level concern and why standby operation is time-limited by the battery's stored energy: the exact endurance figure belongs to the aircraft's approved data and is not a familiarization number. The principle to keep is architectural — **standby power trades load for time**, keeping only what matters, for as long as the battery can give it.

**On the ramp:** standby power is testable on the ground and its indications are part of the electrical panel you scan on a transit. A battery that has been deep-discharged by a standby event needs attention before the aircraft is released — the emergency reserve is only real if it has been restored.

**Key terms:** *AC standby bus* — essential AC bus, normally fed from transfer bus 1, in emergency from the static inverter. *Static inverter* — solid-state unit converting battery DC into AC for the AC standby bus. *DC standby bus* — essential DC bus, battery-fed when normal DC power is lost. *Standby power* — the emergency electrical configuration running essential loads from the battery.

---

## Lesson 2.6 — Electrical Servicing and Safety

Line servicing of the electrical system is mostly inspection, indication-reading and respect for stored energy. The **IDG is serviced on the engine**: its oil level is checked at the unit, and an IDG that has been **disconnected** — the drive can be disconnected in flight by the crew when a serious IDG fault occurs, which also brings up the amber **GEN DRIVE caution indication** for a low oil pressure or a disconnected drive — **can only be reconnected on the ground, by maintenance action at the engine**. There is no in-flight reset.

The system also protects itself by subtraction. When the aircraft is down to a **single generator source**, automatic **load shedding removes non-essential loads** — galley power is the classic example — so the remaining source is not overloaded by comfort users while essential users are at stake. A load-shed event is the system working as designed, not a new failure.

Safety rules are the generic high-energy ones, in the FAA handbook sense: **batteries store energy even with the aircraft "off"** — the hot battery bus is live, terminals can short, and battery work follows the approved data with the correct disconnection order. External power cables, generator feeders and TR units are all treated as live until proven otherwise, and no connector on a powered LRU is pulled outside an approved procedure.

**On the ramp:** the electrical findings that matter on a transit are leaks at the IDG, a chafed feeder cable, a hot smell near a TR unit, battery corrosion or swelling, and caution lights that were not there at departure. Report them as electrical-system findings with the bus or source named — that is the language the system itself speaks.

**Key terms:** *GEN DRIVE light* — amber caution for IDG low oil pressure or a disconnected drive. *Load shedding* — automatic removal of non-essential loads when generation capacity is reduced. *Disconnect* — separation of the IDG drive from the engine; resettable only on the ground by maintenance. *Feeder* — the heavy cable run carrying generator output to the bus network.

---

## Licence bridge — Module 2

Electrical power is a core licence subject (ATA 24). The 737NG's arrangement — constant-speed engine generators making 115 V / 400 Hz AC, transformer rectifiers making DC, a battery holding up an always-live bus, bus-tie logic that never parallels sources, and a battery-and-inverter standby system — is a worked example of the generation, conversion, distribution and emergency-power principles that licence questions test in general form (see FAA-H-8083-31A, Aircraft Electrical Systems).

## Module 2 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AC standby bus | Essential AC bus; normally from transfer bus 1, in emergency from the static inverter |
| APU generator | APU-driven AC source able to supply both transfer buses |
| Battery charger | AC-fed unit maintaining the main battery's charge |
| BPCU | Bus Power Control Unit — supervises external power and bus tie functions |
| BTB | Bus Tie Breaker — ties the two transfer buses so one source can feed both |
| GCB | Generator Circuit Breaker — connects a generator to its transfer bus |
| GCU | Generator Control Unit — regulates and protects one generator channel |
| GEN DRIVE light | Amber caution: IDG low oil pressure or disconnected drive |
| Ground service bus | Bus for servicing and cabin utility users on the ground |
| Hot battery bus | Bus wired directly to the battery; live whenever the battery is connected |
| IDG | Integrated Drive Generator — constant-speed drive plus generator, one per engine |
| Load shedding | Automatic removal of non-essential loads when generation is reduced |
| Static inverter | Converts battery DC to AC for the AC standby bus in emergency operation |
| TR unit | Transformer Rectifier — converts 115 V AC to nominal 28 V DC |
| Transfer bus | One of two main AC buses, each normally fed by its own engine's IDG |
