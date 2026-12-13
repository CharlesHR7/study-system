# FAM One · ATR 72 — Module 3: Electrical Power (ATA 24)

*Familiarization level. This module covers the electrical system of the ATR 72-202 the way a ramp and transit mechanic meets it: three separate subsystems — DC, constant-frequency AC, and wild-frequency ACW — fed by engine-driven machines, backed by two batteries, and with no ram air turbine anywhere in the story. It is NOT a type course and it does NOT certify you on the type. All values below are for the ATR 72-202 baseline of this course.*

*Start-from-zero brief: an aircraft electrical system has to do three jobs at once — make power, move it to the users through buses (distribution bars), and keep the vital users alive when a source fails. The ATR splits the work by kind of current: direct current for starting, batteries and most systems; constant-frequency alternating current for instruments and avionics that need a steady 400 Hz; and "wild" alternating current, whose frequency follows propeller speed, for the heavy heating and de-icing loads that do not care about frequency.*

---

## Lesson 3.1 — DC Generation and Batteries

The DC system is the backbone. Its primary sources are **two starter-generators, one on each engine, driven by the engine's accessory gearbox (AGB) from the high-pressure compressor shaft**. Each machine works both ways: **as a starter it cranks the engine, with starter cut-out at 45% NH; as a generator it comes on line at 61.5% NH**. Each starter-generator is rated at **400 A nominal (12 kW)** on the **28 V DC** system and is supervised by its own **Generator Control Unit (GCU)**, which controls starting and generation and provides the electrical protections. Feeders run from the nacelles through the wing leading edges to the electrical racks, and they are watched by **feeder overheat sensors** (Lesson 3.6).

Stored energy comes from **two 24 V nickel-cadmium batteries: a main battery of 43 Ah and a smaller emergency battery**. The **main battery is the engine-starting battery** and also an emergency source — it even covers propeller feathering. The **emergency battery protects the critical equipment against power transients during engine starts** and takes over emergency feeding when the main battery is exhausted. The batteries live **on the floor of the avionics/electronics rack area**, while most other electrical components are in the electrical racks; the **MultiFunction Computers (MFCs) control the battery charge contactors and watch the batteries, including thermal runaway protection**.

**On the ramp:** a weak main battery is a no-start story before it is anything else. Battery voltage behaviour during a start, charge contactor FAULT captions and any sign of battery overheating are ATA 24 findings — and a Ni-Cd battery that has suffered a thermal runaway is a fire-risk item, not a "charge it and see" item.

**Key terms:** *Starter-generator* — engine-driven machine that starts the engine, then generates 28 V DC (400 A nominal). *GCU* — Generator Control Unit, one per starter-generator. *AGB* — Accessory Gear Box driving the starter-generator. *NH* — high-pressure compressor speed; starter cut-out 45%, generator on-line 61.5%. *Ni-Cd* — nickel-cadmium battery chemistry (main 43 Ah, 24 V).

---

## Lesson 3.2 — AC Generation (wild-frequency)

The ATR makes two kinds of AC. The **wild-frequency system (ACW)** comes from **two ACW generators, one per engine, driven through the propeller reduction gearbox (RGB)** — so their frequency follows propeller speed: **115/200 V, three-phase, at a variable frequency of about 341 to 488 Hz**, each generator rated at **20 kVA**. Because the frequency wanders with NP, ACW is used where frequency does not matter and power demand is high: **de-icing and heating loads and the electro-hydraulic pumps**. Each ACW generator has its own GCU, and the two ACW buses can be tied together by bus tie contactors under BPCU control.

The **constant-frequency AC system** is made the other way round: **two static inverters convert DC into 115 V AC and 26 V AC at a constant 400 Hz**. **Inverter 1 is normally fed from DC BUS 1 and normally supplies AC BUS 1 and the AC standby buses; inverter 2 is fed from DC BUS 2 and supplies AC BUS 2.** If one inverter fails, the other automatically takes over all the AC buses. This constant-frequency network feeds the loads that do need a stable frequency, such as instruments and avionics.

**On the ramp:** "wild" is normal, not a fault — an ACW frequency reading that moves with propeller speed is the system working as designed. What matters is which loads hang on ACW: a de-icing or heating failure with the engines running is an ACW story until proven otherwise.

**Key terms:** *ACW* — Alternating Current Wild: variable-frequency AC (about 341–488 Hz) from the propeller-gearbox-driven generators, 20 kVA each. *RGB* — Reduction Gear Box, through which the ACW generator is driven. *Static inverter* — DC-to-AC converter producing constant 115 V / 26 V, 400 Hz AC (two fitted). *AC STBY BUS* — standby AC bus, normally fed by inverter 1.

---

## Lesson 3.3 — Bus Architecture and Load Shedding

Power is distributed through named buses, and knowing the names is knowing the system. On the DC side: **DC BUS 1 and DC BUS 2** (the two main buses), the **HOT MAIN BAT BUS** and **HOT EMER BAT BUS** (fed directly from their batteries), the **DC EMER BUS, DC ESS BUS and DC STBY BUS** (the emergency network that must stay alive for flight), **UTLY BUS 1 and UTLY BUS 2** (utility loads), the **DC SVCE BUS** (aircraft services) and the **GND HDLG BUS** (ground handling). The two sides normally run **isolated, each generator feeding its own main bus**, coordinated by the **Bus Power Control Unit (BPCU)**, which controls the bus ties, the service and ground-handling buses, external power connection and load shedding.

Failure logic is automatic. **If one DC generator fails, its GCU opens its line contactor and the BPCU closes the Bus Tie Contactor (BTC), so the remaining generator feeds both main buses** — the crew's part is a reset attempt, then selecting the failed generator OFF if the fault persists. **Load shedding** protects what matters: when generation is short, the **BPCU disconnects the utility and service buses** — the loads an aircraft can live without — and an amber **SHED** caption tells the crew it has happened. A short circuit on a main bus is treated differently: the affected side is isolated and the BTC is kept open, so the healthy side is not dragged down.

**On the ramp:** a SHED caption, a DC BUS OFF caption or utility loads dead on one side are the visible fingerprints of this logic working — or of the failure that triggered it. Report the exact caption and the exact bus name; "electrical problem" sends the next mechanic nowhere.

**Key terms:** *Bus* — a distribution bar feeding a defined group of loads. *BTC* — Bus Tie Contactor, connecting DC BUS 1 and DC BUS 2. *BPCU* — Bus Power Control Unit; controls bus ties, service/ground buses, external power and shedding. *Load shedding* — automatic disconnection of utility/service loads to protect essential supply. *HOT bus* — a bus fed directly from a battery, live whenever the battery is connected.

---

## Lesson 3.4 — External Power and Ground Handling

On the ground, the aircraft does not need an engine running to be electrically alive. **External power receptacles accept both a DC ground power unit and an AC ground power unit**, so a GPU can feed the aircraft for servicing, cleaning, loading and pre-flight. The connection is supervised: the **BPCU checks the external power quality — voltage, frequency, phase sequence and phase loss — and only then lights the green AVAIL caption** on the EXT POWER pushbutton; pressing the pushbutton connects it, and **external power has priority over the engine-driven generators** while it is connected.

Ground work has its own buses. The **GND HDLG BUS feeds the ground handling operations** — the loads ground crews actually use, such as cargo loading and servicing lights — and the **DC SVCE BUS feeds the aircraft services**, controlled both from the cockpit and from the **flight attendant panel**. The practical consequence: with a GPU connected and the right selections made, the ground crew can work the aircraft **without powering the whole flight-deck network**, and with the battery switch OFF in defined configurations.

**On the ramp:** external power discipline is ramp discipline — confirm AVAIL before connecting selections, never pull a GPU plug under load without telling the flight deck, and treat "the aircraft is on external power" as "the aircraft is electrically live": fans, pumps and lights can all start. Chocks, cones and communication come before the plug, every time.

**Key terms:** *GPU* — Ground Power Unit, external DC or AC supply. *AVAIL* — green caption showing external power quality is acceptable for connection. *GND HDLG BUS* — ground handling bus for ground-operation loads. *DC SVCE BUS* — service bus for aircraft services, also controlled from the attendant panel.

---

## Lesson 3.5 — Standby Power and Emergency Logic

First, what the ATR does **not** have: **there is no ram air turbine (RAT)**. Emergency electrical power on this aircraft comes from the batteries and from the ACW system, not from a windmilling turbine. The emergency network — **DC EMER BUS, DC ESS BUS and DC STBY BUS, plus the AC standby buses through inverter 1** — is arranged so it stays fed even if **both DC generators are lost**.

In that double-failure case, the batteries take over first: **the main battery feeds the ESS BUS and the DC STBY BUS through the HOT MAIN BAT BUS, and the emergency battery feeds the EMER BUS through the HOT EMER BAT BUS**, with amber arrows on the electrical panel showing the batteries discharging. Batteries are finite, so the designed recovery is the **Transformer Rectifier Unit (TRU): when the crew selects the TRU pushbutton ON, the TRU — fed from the ACW system, which is still alive because the propellers are turning — converts ACW into DC and feeds the ESS, STBY and EMER buses and inverter 1**, taking the load off the batteries. A guarded **battery switch OVRD position** pre-selects direct battery feeding of the standby buses in case the TRU itself fails, and if the main battery runs down (its undervoltage warning), the OVRD logic transfers the standby buses to the emergency battery.

**On the ramp:** the emergency network is why an ATR with both generators failed is not a dark aircraft — and why battery condition is a dispatch item, not a detail. On a transit, unexplained battery discharge arrows, a TRU caption, or a battery switch found in OVRD are all findings to report exactly as seen, not to "tidy up".

**Key terms:** *TRU* — Transformer Rectifier Unit; converts ACW to DC for the emergency network after loss of both DC generators. *DC ESS / EMER / STBY BUS* — the emergency DC network that stays powered for flight. *OVRD* — guarded battery switch position forcing direct battery feed of the standby buses. *RAT* — Ram Air Turbine — **not fitted** on the ATR 72.

---

## Lesson 3.6 — Electrical Servicing and Safety

Servicing starts with respect for what stays live. The **HOT MAIN BAT BUS and HOT EMER BAT BUS are fed directly from the batteries**: they are **live whenever their battery is connected and charged, regardless of generator or external power selections**. Before electrical work, the approved data tells you which batteries to disconnect and which buses to verify dead — "everything off" at the panel does not make a hot bus safe.

The system also watches its own wiring. **Feeder overheat sensors — thermal sensors at the feeder connections between the nacelles and the electrical racks — send their temperatures to the MFCs; if the two sensors disagree by more than the allowed margin, a broken or high-resistance feeder connection is suspected**, the fault is memorized for maintenance, and **on the ground the associated generator is taken off line**. Battery care is the other routine: the **MFCs control the battery charge contactors, opening them on thermal runaway, on low DC bus voltage, during engine start sequences and on an OVRD signal** — a BAT CHG FAULT caption is the system telling you the battery story needs attention before flight. Generator indications are read on the electrical panel: **DC voltage and current by selector (a generator's normal load current is below its 400 A rating) and AC load and frequency — 400 Hz being the normal reading for the constant-frequency system**.

**On the ramp:** three habits cover most electrical safety on this aircraft — treat hot buses as live until proven dead by the book, never reset a generator or battery charge fault repeatedly "to see if it clears", and record captions exactly (ELEC on the alerting panel, the bus name, the FAULT caption) so the fault history the MFCs keep can be matched to what you saw.

**Key terms:** *Feeder* — heavy cable run from a generator to the electrical racks. *Feeder overheat sensor* — thermal sensor watching feeder connections for overheating or open-circuit imbalance. *Thermal runaway* — uncontrolled battery heating; the MFC opens the charge contactor to isolate the battery. *BITE LOADED* — maintenance panel annunciator showing a fault memorized by an MFC. *Charge contactor* — contactor connecting a battery to its charging source, controlled by the MFCs.

---

## Licence bridge — Module 3

Electrical power is a core M-licence subject (ATA 24). The ATR 72-202's three-subsystem architecture — starter-generator DC with battery back-up, inverter-made constant-frequency AC, and propeller-driven wild-frequency ACW with a TRU emergency path — is a worked example of the generation, busbar distribution, load shedding and emergency supply principles that licence questions test in general form (see FAA-H-8083-31B, Electrical Systems chapter).

## Module 3 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACW | Alternating Current Wild — variable-frequency AC, about 341–488 Hz |
| AGB | Accessory Gear Box, drives the starter-generator |
| BPCU | Bus Power Control Unit — bus ties, external power, load shedding |
| BTC | Bus Tie Contactor between DC BUS 1 and DC BUS 2 |
| GCU | Generator Control Unit, one per generator |
| GND HDLG BUS | Ground handling bus for ground-operation loads |
| GPU | Ground Power Unit (external DC or AC supply) |
| HOT bus | Bus fed directly from a battery; live while the battery is connected |
| Inverter | Static DC-to-AC converter making constant 115 V / 26 V, 400 Hz AC |
| Load shedding | Automatic disconnection of utility/service loads to protect supply |
| MFC | MultiFunction Computer — battery control, feeder overheat monitoring, fault memory |
| Ni-Cd | Nickel-cadmium battery (main 43 Ah / emergency, both 24 V) |
| RGB | Reduction Gear Box, drives the ACW generator |
| Starter-generator | Engine-driven machine: starter to 45% NH, generator from 61.5% NH |
| TRU | Transformer Rectifier Unit — ACW-to-DC emergency converter |
