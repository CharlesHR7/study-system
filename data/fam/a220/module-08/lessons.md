# FAM One · A220 — Module 8: Electrical Power

*Familiarization level. This module is the aircraft's electrical system in one picture: where the power is made, how it is stored for emergencies, how it reaches every user, and the two panels you will actually touch on the ramp — the GPU connection and the electrical/towing service panel.*

---

## Lesson 8.1 — Electrical Power From Zero

An airliner runs on two kinds of electricity, and the A220 uses both at the same time.

**AC — alternating current.** The voltage rises and falls in a wave, many times per second. AC is what generators naturally produce, it travels well around a large aircraft, and it suits big, power-hungry loads: pumps, fans, heaters, air conditioning. On the A220 the main AC standard is **115/200 V AC, three-phase**.

**DC — direct current.** The voltage is steady, in one direction, like a battery — because a battery is exactly where DC comes from. DC suits electronics, control systems and anything that must keep working when the generators stop. The A220's DC standard is **28 V DC** (the batteries themselves are 24 V units feeding that 28 V system).

Why these numbers? **115 V AC** is high enough to move serious power through reasonably light wiring, and it is the long-established aviation standard — ground power units, tools and test equipment everywhere speak it. **28 V DC** is the matching aviation standard for the low-voltage side: safe to work around, ideal for avionics and control, and the natural partner of aircraft batteries.

The whole system has one long name — the **electrical power generation and distribution system (EPGDS)** — and three parts you will meet one by one:

- **Generation (EPGS)** — the sources: engine generators, APU generator, external power, and the DC side (batteries, chargers, TRUs)
- **Distribution (PDS)** — the power centers, buses and circuit protection that deliver power to users
- **Emergency generation (EEGS)** — batteries and the ram air turbine, for the day everything else fails

**On the ramp:** almost everything you plug in, switch on or troubleshoot electrically traces back to one question — is this an AC load or a DC load, and which source should be feeding it right now? This module builds that picture.

**Key terms:** *AC* — alternating current. *DC* — direct current. *EPGDS* — electrical power generation and distribution system. *TRU* — transformer rectifier unit, converts AC to DC (Lesson 8.4). *Bus* — a distribution point that feeds a group of loads.

---

## Lesson 8.2 — Generation

**The main sources: two variable frequency generators (VFGs).** Each engine carries a VFG on its main gearbox, and together they are the **primary source** of AC power in normal operation. Each VFG delivers **115/200 V AC at 75 kVA**. The "variable frequency" in the name is literal: because the generator turns with the engine, its frequency follows engine speed, varying between about **380 and 760 Hz** instead of being fixed. The aircraft's equipment is designed to accept that range — one less gearbox and one less constant-speed drive to maintain.

**The APU generator.** The APU (Module 7.8) carries its own generator on its gearbox: **115/200 V AC, 400–442 Hz, also rated 75 kVA**. On the ground it can power the whole aircraft with the engines off. In flight it is a full backup — it **can replace an inoperative VFG**.

**External power** is the third AC source — a ground power unit plugged into the aircraft. It gets its own lesson (8.5).

**Who makes power when — the plain version:**

- **Engines running** (taxi, flight, ground runs): the two VFGs carry the aircraft
- **On the ground, engines off, APU running:** the APU generator carries the aircraft
- **On the ground, plugged into a GPU:** external power carries the aircraft
- **Nothing running:** the batteries alone give limited DC power (next lesson)

One more small generator worth knowing: each engine also carries a **permanent magnet alternator generator (PMAG)** — not for the aircraft's buses, but as a dedicated power source for that engine's EEC and for the fly-by-wire power converters. The engine controls keep their own power supply even if the main electrical system is in trouble.

**On the ramp:** the **ELECTRICAL panel** on the overhead panel is where generation is controlled — L GEN and R GEN controls with FAIL and OFF indications, APU GEN, EXT PWR, and generator disconnect switches. If a generator shows FAIL during your ground run or transit support, that is a report-with-details item: which generator, what the synoptic page shows, and what is powering the aircraft now.

**Key terms:** *VFG* — variable frequency generator, the engine-driven main AC source. *kVA* — kilovolt-amperes, the rating unit for AC generator capacity. *PMAG* — permanent magnet alternator generator, dedicated power for the EEC and fly-by-wire converters.

---

## Lesson 8.3 — Batteries and Emergency Power

**The batteries.** Two identical **nickel-cadmium (NiCad) batteries**, each **24 V DC, 42 Ah**, live in the **right wing-to-body fairing, aft of the wing**. Two dedicated **battery chargers** in the mid equipment bay keep them fully charged whenever the aircraft is powered.

The batteries work more often than you might think. Their jobs:

- **Initial power-up** — the first power on a "dark" aircraft
- **APU starting** and **refuelling** when no AC power is available
- **Ground tasks without AC** — they let maintenance open and reset circuit breakers and run basic services
- **No-break transfer** — they hold up the DC buses during the instant when power sources change over, so DC loads never see a gap
- **Electric brakes** — battery power is what remains for the brakes when all other 28 V DC sources are unavailable
- **Emergency power** — in flight, they power the flight-critical DC loads **until the RAT deploys**

**The RAT — ram air turbine.** If all normal generation is lost in flight, the emergency electrical generation system answers with the RAT: a small turbine that drops into the airflow and uses the aircraft's speed as its engine. It is a self-contained unit driving a **10 kVA AC generator** and a **hydraulic pump** (which pressurizes hydraulic system No. 3). It deploys **automatically in flight**, or manually from a switch in the flight deck; a spring-loaded actuator throws it into the airstream. The batteries bridge the gap between the failure and the RAT reaching speed — that hand-over is exactly why both exist.

On the ground, the RAT is stowed with a STOW switch on a panel in the wing-to-body fairing, using hydraulic power from system No. 3.

**On the ramp:** the RAT has a **safety pin**, and the rule is absolute — **install the RAT safety pin when performing maintenance on the aircraft**, so the turbine cannot deploy while people are working around it. A deploying RAT is a spinning propeller appearing out of the fuselage side; treat the pin like a gear pin: installed on the ground, flagged, and removed only by the book.

**Key terms:** *NiCad* — nickel-cadmium battery chemistry. *RAT* — ram air turbine, the emergency wind-driven generator and pump. *EEGS* — emergency electrical generation system. *WTBF* — wing-to-body fairing, where the batteries and the RAT live.

---

## Lesson 8.4 — Distribution in One Picture

Generation makes power; distribution delivers it. Hold this one picture and the whole system makes sense.

**Primary distribution — the three electrical power centers (EPCs).** AC power from the VFGs, APU generator and external power arrives at three EPCs. Inside them sit the **line and tie contactors** — the heavy switches that connect sources to buses and buses to each other — and the **TRUs**. Primary distribution handles the big loads: anything drawing **more than 15 A**.

**Where DC comes from: the TRUs.** There are **three identical transformer rectifier units, one in each EPC**, each rated **350 A at 28 V DC**. A TRU takes 115 V AC in and puts 28 V DC out — that conversion is how an AC-generated aircraft feeds its DC buses in normal operation. The batteries of Lesson 8.3 are the backup, not the normal DC source.

**Secondary distribution — the CDCs and CB panels.** From the AC and DC buses, power flows to the **control and distribution cabinets (CDCs)** and the **flight deck circuit breaker panels**, and from there to the individual loads — anything drawing **less than 15 A**, which is most of the aircraft's individual systems. Protection at this level is by **solid-state power controllers (SSPCs)** — electronic circuit breakers with no moving parts — and conventional **thermal circuit breakers**.

**Priority logic, in plain words.** You do not manage this by hand. The contactors in the EPCs connect and disconnect sources automatically so that a healthy source always feeds the buses: engine generators in normal operation, the APU generator or external power on the ground, and if sources are lost the system sheds and isolates to protect the **essential buses** — the ones carrying flight-critical loads. The crew watches it all on the **electrical synoptic page**: DC elements at the top, AC at the bottom, colored flow lines showing what is feeding what, with battery, TRU and generator status at a glance. (Elements that are not in use — APU generator, external power, RAT — disappear from the page to declutter it.)

**On the ramp:** when something electrical "has no power", think in this picture, in order: is the source on (Lesson 8.2)? Is the bus powered (synoptic page)? Is the protection open — an SSPC or CB at the secondary level? That order will solve most ramp electrical questions before they become mysteries.

**Key terms:** *EPC* — electrical power center, the primary distribution cabinet (3 installed). *CDC* — control and distribution cabinet, secondary distribution. *SSPC* — solid-state power controller, an electronic circuit breaker. *Contactor* — a heavy-duty remotely controlled switch for main power lines. *Essential bus* — a bus kept powered for flight-critical loads.

---

## Lesson 8.5 — External Power

**The connection.** External AC power enters through a **standard six-pin receptacle on the left forward fuselage**, at the electrical service panel on the lower left side of the nose. It accepts standard ground power: **115/200 V AC, three-phase, 400 Hz, rated 75 kVA** — the same capacity as one VFG or the APU generator.

**The routine at familiarization level:**

1. Aircraft **grounded** (Module 1) and the GPU positioned and ready
2. Plug the GPU cable into the receptacle
3. When the aircraft sees good power at the receptacle, the **EXT PWR AVAIL** indication lights — on the flight deck ELECTRICAL panel and at the service panel. AVAIL is the aircraft's quality check speaking: it means external power is present **and acceptable** to use
4. Select external power (the EXT PWR pushbutton) — the indication changes to **IN USE**, the contactors close, and the GPU is now powering the aircraft's buses
5. To disconnect, reverse the logic: transfer the aircraft to another source or shut down as required, then unplug

**Why the AVAIL step matters.** A GPU with wrong voltage or frequency is worse than no GPU — it can trip protection or stress equipment. The aircraft only offers AVAIL when the power at the receptacle is within limits, so the discipline is simple: **no AVAIL, no connection to the buses** — report the GPU, do not force the selection. Likewise, treat the cable and receptacle as live equipment: inspect the plug and pins, seat the connector fully, and never plug or unplug under a heavy load if the procedure says otherwise.

**On the ramp:** external power is usually the first thing connected at arrival and the last removed at departure. AVAIL at the panel, IN USE when selected — those two lights are your confirmation that the aircraft has accepted the ground power and is running on it.

**Key terms:** *GPU* — ground power unit. *AVAIL / IN USE* — external power indications: acceptable power present / external power selected and feeding the aircraft.

---

## Lesson 8.6 — The Electrical/Towing Service Panel in Daily Use

You met this panel in Module 1.6 for towing. Now complete the picture, because on a turnaround it is the ground crew's electrical control point — everything here happens **without entering the flight deck**.

**Where it is.** The **electrical service panel** sits on the **lower left side of the nose**. Behind its door you find the external power receptacle (Lesson 8.5) and the **electrical/towing service panel** itself.

**What is on it:**

- **EXT PWR AVAIL / IN USE** indications — the ground-level view of Lesson 8.5
- **Battery and external AC switches and indications** — ground power control from outside
- **APU SHUTOFF switch** — the emergency stop for the APU in case of fire (Module 7.8), reachable without the flight deck
- **TOW PWR pushbutton** — ON powers the aircraft for towing: it also brings up the **navigation and beacon lights**
- **PRK BRK switch** — releases the parking brake for the tow
- **TOW / NO TOW lights** — **green TOW** means nose steering off and parking brake off: safe to tow. **Red NO TOW** means not ready: do not move the aircraft
- **Headset / crew call connections and the OMS/HMU port** — ground crew communication and maintenance-system access from the same panel

**Circuit breaker orientation — the other half of ground electrical work.** Secondary distribution protection (Lesson 8.4) lives in two places: the **left and right circuit breaker panels in the flight deck**, and electronically, in the **circuit breaker application** on the displays. Know the difference cold:

- **SSPCs** are virtual breakers — they can be **monitored, opened and reset from the CB application**, and the list can be sorted and filtered
- **Thermal circuit breakers** can be **monitored** in the application but **cannot be reset from it** — a thermal CB is reset **by hand**, on the panel

**On the ramp:** this panel is your turnaround in miniature — GPU status, battery, APU emergency stop, towing power and brake, and crew communication, all at the nose. Learn it once and every A220 arrival and departure follows the same rhythm: ground, plug in, AVAIL, IN USE — and for the tow, TOW PWR on, brake off, green light, then move.

**Key terms:** *OMS/HMU* — onboard maintenance system / health management unit, accessed from the service panel. *CB application* — the display application for monitoring and controlling circuit protective devices. *CPD* — circuit protective device: SSPCs, fuses and thermal CBs together.

---

## Licence bridge

ATA 24 is shared ground between the licences: the **E licence** builds its avionics and electrical theory on this generation and distribution picture, and the **M licence** covers the same system from the maintenance side — generators, batteries, distribution and protection. The SSPC and CB-application way of working is also a preview of modern practice generally: on this aircraft, "check the breaker" is as much a display task as a panel task. Familiarization first: know where power comes from, where it goes, and which panel does what — the licence theory then has somewhere to live.

## Module 8 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AC / DC | Alternating current / direct current — the aircraft's two electrical forms |
| CDC | Control and distribution cabinet — secondary power distribution |
| CPD | Circuit protective device — SSPCs, fuses and thermal circuit breakers |
| EEGS | Emergency electrical generation system — batteries plus RAT |
| EPC | Electrical power center — primary distribution cabinet, 3 installed |
| EPGDS | Electrical power generation and distribution system — the whole ATA 24 system |
| GPU | Ground power unit — the external AC source on the ramp |
| NiCad | Nickel-cadmium — the battery chemistry used on the A220 |
| PMAG | Permanent magnet alternator generator — dedicated EEC / fly-by-wire power |
| RAT | Ram air turbine — emergency wind-driven generator (10 kVA) and hydraulic pump |
| SSPC | Solid-state power controller — an electronic, resettable circuit breaker |
| TRU | Transformer rectifier unit — converts 115 V AC to 28 V DC (350 A each, 3 installed) |
| VFG | Variable frequency generator — engine-driven main AC source, 75 kVA |
| WTBF | Wing-to-body fairing — houses the batteries and the RAT |
