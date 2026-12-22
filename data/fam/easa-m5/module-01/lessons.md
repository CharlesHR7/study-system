# EASA One · Module 5 — Module 01: 5.1 Electronic Instrument Systems

*Sub-module 5.1 opens the module where the pilot lives: the electronic instrument system as a whole — its typical arrangement of sensors, computers, buses and displays, and the cockpit layout that arrangement produces. Everything after this module is a component of the picture drawn here.*

---

## Lesson 1.1 — From Steam Gauges to Glass: Why Instruments Went Electronic

The classic flight deck presented each quantity on its own instrument: an airspeed indicator driven by pitot pressure, an altimeter by static pressure, a gyro horizon by a spinning rotor. Each instrument was a small machine, honest and limited — it could show one thing, it could not share what it knew, and when it failed it failed alone and silently. The **electronic instrument system** changed the architecture: sensors measure, **air data computers** and symbol generators process, and **displays** present. One sensor's output can now drive the captain's display, the first officer's display, the flight management system and the recorder — because the value travels as data, not as pressure in a tube or torque on a shaft.

The gains are the ones the syllabus cares about: **accuracy** (no linkage friction, no parallax), **integration** (many sources on one screen, warnings computed, not just sensed), **self-monitoring** (built-in test that flags its own failures instead of lying quietly) and **weight** (data buses instead of looms of pneumatic lines and synchro wiring). The price is a new failure philosophy: a shared sensor or computer can mislead several displays at once, which is why redundancy, cross-monitoring and reversionary modes run through this whole module.

**On the ramp:** when a glass display goes blank, do not mourn the 'instrument' — ask which element of the chain (sensor, computer, bus, display) stopped. The repair, and the manual chapter, follow the chain, not the glass.

**Key terms:** *Air data computer (ADC)* — A computer that converts pitot and static pressures and temperature into airspeed, altitude, Mach and related values, output as digital data. *Symbol generator* — The computing unit that turns system data into the symbols, scales and text drawn on an electronic display. *Built-in test equipment (BITE)* — Self-test and monitoring built into a system or LRU, reporting its health and faults to the crew or the maintainer. *Reversionary mode* — A degraded display mode in which essential information is re-presented, typically combined on a surviving display, after a failure.

---

## Lesson 1.2 — The Typical Arrangement: Sensors, Computers, Buses, Displays

The AMC1 topic for 5.1 is short and exact: **typical system arrangements and cockpit layout of electronic instrument systems**. The typical arrangement has four layers. **Sensors** — pitot and static ports, total air temperature probes, angle-of-attack vanes, inertial and GPS receivers, engine and airframe sensors — turn the physical world into electrical signals. **Computers** — air data computers, inertial reference units, display management and symbol generation, flight warning computers — convert, compute and monitor. **Data buses** — classically ARINC 429 — carry the results between boxes in standardised digital words. **Displays** — the electronic flight instrument system (EFIS) screens and the engine/warning displays — present them.

Redundancy is arranged in lanes: captain's side and first officer's side, each with its own sensors, computer and displays, plus cross-side comparison and, on most types, a third (standby) channel. A disagreement between lanes is itself information: comparison monitors light the 'check' flags that send the crew — and later you — to the disagreeing parameter, not to the display that happens to be nearest.

**On the ramp:** learn your type's lane diagram before you learn its part numbers. Most 'intermittent display' reports are lane problems — a sensor or computer feeding several symptoms at once.

**Key terms:** *ARINC 429* — The classic aircraft data bus standard: a unidirectional, broadcast serial bus carrying 32-bit words between avionics units. *Lane (channel)* — One independent path of sensing, computing and display serving one side of the flight deck, duplicated for redundancy. *Comparison monitor* — A monitor that compares the outputs of redundant lanes and alerts when they disagree beyond tolerance. *Standby instruments* — Independent, typically self-powered or essential-bus instruments (attitude, airspeed/altitude) that survive total failure of the main system.

---

## Lesson 1.3 — Cockpit Layout: Who Sees What, and Where

Walk into a modern flight deck and the layout is a system diagram drawn in glass. In front of each pilot: a **primary flight display (PFD)** — attitude, airspeed, altitude, heading, vertical speed and flight-mode annunciations, the values a pilot flies by — and a **navigation display (ND)** — map, route, weather radar, terrain and traffic. Between them, the **engine and warning displays**: ECAM on Airbus types, EICAS on Boeing types, presenting engine parameters, system synoptics and the warning/caution messages the flight warning computers have computed. Standby instruments sit where either pilot can reach them with the main displays dead.

The layout is standardised across types for a human-factors reason: a pilot transitioning between fleets should find attitude in the same place, warnings in the same place, the same colour code — red for warnings demanding immediate action, amber for cautions, the same philosophy of dark-cockpit normality (a system showing nothing is a system content). For the maintainer, layout knowledge is diagnostic knowledge: which display shows a parameter tells you which symbol generator, bus and sensor chain feeds it.

**On the ramp:** a 'missing parameter' report is a map reference: display, format, side. Record all three in the tech log entry you raise — the troubleshooting tree starts exactly there.

**Key terms:** *Primary flight display (PFD)* — The EFIS display presenting attitude, airspeed, altitude, heading and flight-mode annunciations to one pilot. *Navigation display (ND)* — The EFIS display presenting map/route, weather radar, terrain, traffic and navigation information to one pilot. *ECAM / EICAS* — The centralised engine-indicating and crew-alerting systems (Airbus ECAM, Boeing EICAS) presenting engine data, system pages and warning/caution messages. *Dark cockpit philosophy* — The design principle that in normal operation panels and displays show no unnecessary indications — an illuminated message therefore always means something.

---

## Lesson 1.4 — Failure Philosophy: Flags, Reversions and the Standby Path

An electronic instrument system is designed on the assumption that its parts will fail, and its quality is measured by how it behaves then. The rules: **fail loudly** — invalid data is flagged or removed, never presented as plausible; **fail operational where it matters** — a single failure should not remove a primary function, hence lanes and reversion; **fail visible to maintenance** — BITE records the fault, the lane and the conditions, so the ramp does not start from zero. A display that loses its symbol generator typically reverts to a combined format; a sensor that disagrees with its lane partner raises a comparison alert; a computer that fails its own self-test takes itself off line and says so.

What the system must never do is the old mechanical failure in digital dress: present wrong data with a straight face. Hence validity bits in bus words (5.4), sign/status matrices, cross-lane comparison and the independent standby path — battery-backed attitude and air data that owe nothing to the main lanes. When you troubleshoot, you are reading this philosophy backwards: every flag, reversion and BITE message is the system telling you which rule fired.

**Licence bridge:** this module teaches **sub-module 5.1, Electronic Instrument Systems**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 1; Category B2 and B2L — level 1**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** never clear a BITE message before you have recorded it. The message is the system's own testimony about the failure — screenshotting it into the work pack is worth an hour of guessing later.

**Key terms:** *Validity (sign/status matrix)* — The part of a digital data word that declares the state of the data — normal, failed, no computed data, functional test — so receivers never mistake bad data for good. *Fail-operational* — A design property: the function continues, possibly degraded, after a first failure. *Flag* — A warning indication on a display marking the associated data as invalid or failed. *BITE message* — A fault report generated by built-in test equipment, identifying the suspect unit, lane or condition for maintenance.

---

## Module 1 Glossary

| Term | Meaning |
|---|---|
| Air data computer (ADC) | A computer that converts pitot and static pressures and temperature into airspeed, altitude, Mach and related values, output as digital data. |
| Symbol generator | The computing unit that turns system data into the symbols, scales and text drawn on an electronic display. |
| Built-in test equipment (BITE) | Self-test and monitoring built into a system or LRU, reporting its health and faults to the crew or the maintainer. |
| Reversionary mode | A degraded display mode in which essential information is re-presented, typically combined on a surviving display, after a failure. |
| ARINC 429 | The classic aircraft data bus standard: a unidirectional, broadcast serial bus carrying 32-bit words between avionics units. |
| Lane (channel) | One independent path of sensing, computing and display serving one side of the flight deck, duplicated for redundancy. |
| Comparison monitor | A monitor that compares the outputs of redundant lanes and alerts when they disagree beyond tolerance. |
| Standby instruments | Independent, typically self-powered or essential-bus instruments (attitude, airspeed/altitude) that survive total failure of the main system. |
| Primary flight display (PFD) | The EFIS display presenting attitude, airspeed, altitude, heading and flight-mode annunciations to one pilot. |
| Navigation display (ND) | The EFIS display presenting map/route, weather radar, terrain, traffic and navigation information to one pilot. |
| ECAM / EICAS | The centralised engine-indicating and crew-alerting systems (Airbus ECAM, Boeing EICAS) presenting engine data, system pages and warning/caution messages. |
| Dark cockpit philosophy | The design principle that in normal operation panels and displays show no unnecessary indications — an illuminated message therefore always means something. |
| Validity (sign/status matrix) | The part of a digital data word that declares the state of the data — normal, failed, no computed data, functional test — so receivers never mistake bad data for good. |
| Fail-operational | A design property: the function continues, possibly degraded, after a first failure. |
| Flag | A warning indication on a display marking the associated data as invalid or failed. |
| BITE message | A fault report generated by built-in test equipment, identifying the suspect unit, lane or condition for maintenance. |
