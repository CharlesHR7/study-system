# FAM One · A330 — Module 2: Onboard Maintenance System — CMS (ATA 45)

*Start from zero: modern Airbus systems watch themselves. Each system's BITE detects and remembers its own faults; one central computer — the CMC — collects them all, correlates them with what the crew saw on ECAM, and presents reports the mechanic can troubleshoot from. That whole arrangement is the Central Maintenance System.*

*Source: A330-200 Freighter Technical Training Manual, ATA 45 — CMS general description, message description and menus description.*

---

## Lesson 2.1 — Cockpit Effect and the Post Flight Report

Troubleshooting starts with what the crew experienced. After a malfunction the crew reports the **cockpit effect** in the log book, and the fault symptoms relative to that effect come in three shapes:

- a warning/malfunction **plus** a CMS fault message (possibly with related warnings and system identifiers),
- a warning/malfunction **alone**, or
- a CMS fault message **alone**.

For class 1 and class 2 failures of CMS-monitored systems, the **Post Flight Report (PFR)** is the bridge into the manuals: it lists the ECAM warning messages (if any), the fault messages **with their source**, the **ATA references** and the **identifiers list** — the identifiers being the other systems affected by the same root failure. The PFR is the access point to the concerned fault list in the **TSM**. If the PFR printout is not available, the same information can be retrieved through the MCDU, in normal mode or interactive mode. Spurious messages are weeded out using the dedicated service information letter for the type (SIL 00-041 for the A330) together with maintenance knowledge.

**On the ramp:** never troubleshoot from the crew's verbal summary alone when a PFR exists. The PFR's source/identifier correlation is what separates the failed system from the systems that merely complained about it.

**Key terms:** *Cockpit effect* — what the crew observed: warnings, flags, behaviour. *Source* — the system where the failure originated. *Identifier* — a system affected by an external failure, correlated to the source. *SIL* — Service Information Letter.

---

## Lesson 2.2 — Two Modes, Two Menus

The CMS works in two modes:

- **Normal mode** — the CMS records fault messages from the systems' BITE and warnings from the Flight Warning Computers (FWCs). This is the in-flight and everyday mode.
- **Interactive mode** — **ground only**. The operator uses it to retrieve troubleshooting data and to **initiate tests** on systems.

All CMS functions are managed through the **MCDUs**, on a **ground menu** and a **flight menu**; the flight menu shows only part of the ground menu. The changeover is automatic and time-qualified:

- The menu switches to **flight mode** when the engine condition is met — for the A330, **one engine running for 180 seconds with the flight number inserted** — or when aircraft speed goes **above 80 knots**.
- The **ground menu returns** during roll-out, when speed has been **below 80 knots for more than 180 seconds**.

**On the ramp:** if the MCDU will not show you a ground function, check the mode before you suspect a failure — an aircraft still in flight mode is simply not offering interactive functions yet.

**Key terms:** *MCDU* — multipurpose control and display unit, the keyboard/screen used to talk to the CMS. *FWC* — Flight Warning Computer, source of ECAM warnings.

---

## Lesson 2.3 — System Types 1, 2 and 3: How Much a System Remembers

Systems connect to the CMS in three types, according to their complexity. Most systems are type 1.

- **Type 1** — can memorize failures from the **last 64 flights**. Connected to the CMC by an ARINC 429 **output** bus **and** an ARINC 429 **input** bus, which is what enables on-ground troubleshooting and interactive testing of the system and its components.
- **Type 2** — memorizes failures from the **last flight only**. Output connection is one ARINC 429 bus; the test signal arrives as a **discrete input**.
- **Type 3** — sends **no failure messages**. A **discrete output** simply indicates the system status; the test or reset signal is a **discrete input**.

Behaviour in normal mode also differs by flight phase: type 1 systems receive CMC data for flight-phase synchronization and memorize from the start of each flight leg until 80 knots + 180 seconds after touchdown; type 2 systems memorize only while airborne (landing gear not compressed); type 3 systems transmit a permanent signal while they are faulty.

**On the ramp:** a type 3 system cannot tell you its history — it can only tell you its present state. Adjust your expectations, and your troubleshooting, to the type in front of you.

**Key terms:** *ARINC 429* — the standard avionics data bus. *Discrete* — a simple on/off signal wire, as opposed to a data bus. *Flight leg* — one flight, departure to arrival.

---

## Lesson 2.4 — Failure Classes and Internal vs External Failures

Failures are divided into three classes by their operational and safety consequences:

- **Class 1** — has an **operational consequence on the current flight**. Some are displayed as a warning in real time on ECAM and are available on the MCDU.
- **Class 2** — has **no operational consequence on the current flight**. Some affected systems are identified on the ECAM **STATUS** page, and the maintenance team identifies them on the post-flight report.
- **Class 3** — has **neither operational nor safety consequences**. Not indicated to the flight crew in flight; available **on ground only**, through the MCDU class 3 report.

Separately, every message is either **internal** or **external**:

- **Internal failure** — the failure occurred **inside** the system itself; its own BITE sends the internal message to the CMC.
- **External failure** — the failure is outside the reporting system; the BITE of **each system that interfaces with the affected system** sends an external failure message.

One real fault therefore legitimately produces several messages: one internal message from the failed system and external messages from its neighbours. That is correlation data, not several faults.

**On the ramp:** class tells you urgency; internal/external tells you direction. Work the internal (source) message first — the external messages usually clear when the source is fixed.

**Key terms:** *Failure class* — 1, 2 or 3, by consequence. *Internal failure* — failure inside the reporting system. *External failure* — failure in a system the reporter interfaces with.

---

## Lesson 2.5 — How a Failure Message Is Built

Maintenance messages are generated and memorized by the system BITE and transmitted to the CMC. A message may have **one or several parts**, depending on how many LRUs are suspected — but **only one suspected element is actually faulty**. Each message is limited to **48 characters, in 2 lines of 24**.

The message forms you will meet:

- **"LRU (FIN)"** — appears when a computer declares itself suspect, or when another computer/system receiving its signals declares it suspect.
- **"LRU (FIN) + complementary info"** — when the suspected computer generates several signals; the extra information identifies the suspected signal (signal, bus or discrete name) and can be checked on the aircraft.
- **"WRG: signal name"** — a **wiring** failure has been identified by the BITE analysis; the message names the transmitted signal.
- **"LRU (FIN) SPLY"** — a **supply loss** to the LRU has been identified without ambiguity (the LRU itself may still be one of the causes).
- Some situations are too complex for BITE to isolate; then **only the operator can identify the faulty LRU**, following the procedure in the TSM.

**Ambiguous and multiple faults** have their own grammar:

- **Ambiguous fault:** up to **three** possible failures are listed **in most-probable order**, separated by **"/"** — only one component is effectively responsible.
- **Multiple faults:** one message can cover several defective components, separated by **"+"**. The ATA reference next to the message corresponds to the **first** suspected component.
- If the **FIN part is absent**, no LRU is directly involved in that part of the message.

Every CMS message is covered by the TSM and is an **entry point** to troubleshooting.

The reports tie it together (normal mode): the **Current Flight Report** (flight menu) lists ECAM warnings/cautions and class 1 and 2 faults of the current flight; the **Post Flight Report** (ground menu, first page) does the same for the last flight; the **Previous Flight Report** gives access to the post flight reports of the **last 63 previous flights**.

**On the ramp:** read the punctuation. "/" means "one of these, most likely the first"; "+" means "these together"; "SPLY" and "WRG:" mean check power and wiring before you condemn the box.

**Licence bridge:** CMS message reading is applied fault diagnosis — the licence skill of correlating a defect entry with affected systems, then following an approved troubleshooting procedure instead of parts-swapping, is exactly what classes, sources and identifiers formalize.

## Module 2 Glossary (entry layer)

| Term | Meaning |
|---|---|
| BITE | Built-in test equipment in each system |
| CMC / CMS | Central Maintenance Computer / Central Maintenance System |
| FIN | Functional item number — the identifier in brackets after an LRU name in a message |
| FWC | Flight Warning Computer |
| LRU | Line replaceable unit |
| MCDU | Multipurpose control and display unit |
| PFR | Post Flight Report |
| SPLY / WRG | Supply (loss) / wiring, in CMS message forms |
| TSM | Trouble Shooting Manual |
