# FAM One · B767 — Module 4: Fuel & Inerting (ATA 28, 47)

*Familiarization level. Fuel is the transit task you will touch most: quantities, pumps, the fuelling panel, transfers and defuelling — plus the inerting system that keeps the tanks safe. Sources: the CBT fuel section (description, jettison, operation, fuel leak, schematics, EICAS) and the Ramp and Transit notes for ATA 28 and ATA 47.*

*Start-from-zero brief: a fuel system stores fuel in tanks built into the wings and centre section, measures it accurately, pumps it to the engines and APU in a planned order, and lets the ground crew add, remove or move it safely. Inerting reduces the oxygen in the tank air space so a spark cannot find a flammable mixture.*

---

## Lesson 4.1 — Tank Layout and Quantity

Fuel lives in **three tanks: a centre tank and left and right main tanks**, with a **surge tank in each wingtip**; fuel that reaches a surge tank is **drained back to the centre tank**. Quantity is measured by **probes in each tank**, processed by a **fuel quantity processor** that corrects for **density**, and shown on an indicator **per tank**. A separate calculation gives **total fuel quantity**, displayed on its own indicator and also **provided to the FMC**.

Fuel temperature is displayed from the **left main tank**. The low-fuel logic is a number worth fixing in memory because the source states it in words: when total usable fuel in **either main tank falls below approximately 1,000 kg**, the **FUEL CONFIG light** illuminates and the **LOW FUEL caution** message is displayed.

**On the ramp:** quantities are read per tank, not as one vague total — an imbalance or a low main tank is visible in the per-tank indications before it becomes a message.

**Key terms:** *Surge tank* — wingtip vent/overflow tank draining to the centre tank. *Density correction* — adjusting quantity measurement for fuel density. *FUEL CONFIG* — light warning of a fuel configuration problem, including low main-tank fuel.

---

## Lesson 4.2 — Pumps and Feed Logic

Each tank holds **two AC-powered fuel pumps**, and **a single pump can supply enough fuel to operate one engine under all conditions** — redundancy is built into every tank. The two **centre tank pumps are override pumps** with **about twice the output pressure** of the main tank pumps, so with all six pumps running, **centre fuel is used before main tank fuel**.

To save electrical load, the centre pumps are **inhibited when the associated engine's N2 is below 50%** — on the ground with engines shut down, both centre pumps are inhibited, and each inhibit releases as its engine starts and N2 rises past 50%. A modification described in the material automatically shuts a centre pump off if its pressure transmitter senses **low output pressure for 14 seconds**, protecting it from dry running. Any pump with low output pressure is annunciated — and one hard rule from the QRH material: **flight crew reset of tripped fuel pump circuit breakers in flight is prohibited**.

**On the ramp:** pump PRESS lights and messages after a power change are the system talking about pressure, not decoration. And the right override pump has a party trick worth knowing: it can supply fuel if both AC buses fail and the hydraulic motor generator comes on.

**Key terms:** *Override pump* — high-pressure centre pump that out-pushes main pumps. *Inhibit* — automatic blocking of pump operation below 50% N2. *Dry running* — pump running without fuel; prevented by the 14-second auto-shutoff.

---

## Lesson 4.3 — The Fuelling Panel: Refuel, Defuel and Ground Transfer

The CBT gives the **ground transfer of fuel** as a full procedure, and its shape teaches the whole panel: on the flight deck, the **supplying tank's pump switches go ON** and the remaining pump switches stay OFF; at the **fuelling panel**, the access door opens, the **left and right defuel valve switches go OPEN** (OPEN lights confirm), the **load select controls** for the receiving tanks are pushed and the desired load is set, the **fuelling valve switches** for the receiving tanks go to FUEL, and the transfer is monitored on the **fuel quantity indicators** — supplying tank falling, receiving tanks rising — until the fuelling valves close automatically at the selected load or a full tank. Then switches off, defuel valves closed and guarded, panel door closed, flight deck pumps off.

Refuelling and defuelling use the same panel logic: valves, load selection and quantity watching. Jettison (fuel dumping in flight) and fuel leak procedures have their own CBT pages — at fam level, know they exist and that a leak on the ramp is a stop-and-report event, never a wipe-and-go.

**On the ramp:** the panel sequence is a checklist, not a suggestion. Valves are confirmed by their OPEN lights, quantities by the indicators — never by the clock or by habit.

**Key terms:** *Defuel valve* — valve letting fuel leave a tank via the panel. *Load select* — preset quantity at which fuelling valves close automatically. *Ground transfer* — moving fuel between tanks on the ground using pumps and the panel.

---

## Lesson 4.4 — Inerting (ATA 47): Why It Exists

Fuel tanks contain fuel vapour mixed with air above the liquid. Reduce the **oxygen** in that air space and the mixture cannot burn. That is the whole idea of the inerting system covered by the ATA 47 Ramp and Transit notes and the ATA 47 Student Book: it conditions the tank atmosphere toward inert as a fire-prevention layer that works silently on every flight.

At familiarization level the ramp content is awareness: inerting is part of why tank work is controlled work. Tank entry, fuel-system maintenance and any inerting message are book tasks with their own precautions — the system you cannot see is still a system.

**On the ramp:** treat every fuel tank opening as controlled territory. Inerting lowers risk; it never licenses casual tank work.

**Key terms:** *Inerting* — reducing oxygen in tank air space below flammable levels. *Ullage* — the air/vapour space above fuel in a tank. *Flammable mixture* — fuel vapour and oxygen in proportions that can ignite.

---

## Lesson 4.5 — Fuel Servicing Safety on the Transit

Pull the module together as ramp behaviour: aircraft **grounded/bonded** before fuelling, panel operated in sequence, quantities cross-checked between the panel, the flight deck indicators and the paperwork, caps and doors confirmed closed, and any spill, leak or unexplained quantity change reported before departure — the CBT's fuel leak page exists because leaks are found by people who look. Pump, valve and quantity messages are written up with their exact wording.

**On the ramp:** fuel is the one servicing task where "about right" is never right. Numbers match, panels close, or the aircraft does not go.

**Key terms:** *Bonding* — electrical connection preventing static sparks during fuelling. *Uplift* — fuel added at a station. *Cross-check* — comparing independent indications of the same quantity.

---

## Licence bridge — Module 4

Fuel storage, feed logic and quantity measurement are central M-licence powerplant/airframe topics (ATA 28), and inerting (ATA 47) is the modern addition examiners increasingly include. The centre-override feed order and density-corrected quantity indicating on the 767 are clean, testable examples of both.

## Module 4 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Defuel valve | Panel valve for removing/transferring fuel from a tank |
| Density correction | Quantity adjustment for actual fuel density |
| FUEL CONFIG light | Warning light for fuel configuration problems incl. low main-tank fuel |
| Inerting | Lowering tank-space oxygen to prevent ignition (ATA 47) |
| Load select | Preset fuelling quantity for automatic valve closure |
| Override pump | Centre pump with ~2× main-pump pressure; centre fuel used first |
| Surge tank | Wingtip tank draining back to the centre tank |
| Ullage | Vapour space above the fuel in a tank |
