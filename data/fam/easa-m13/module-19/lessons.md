# EASA One · Module 13 — Module 19: 13.18 Pneumatic/Vacuum Systems (ATA 36)

*Sub-module 13.18 covers the pneumatic system at Level 2: the bleed-air manifold that feeds pressurisation, anti-icing, starting and sealing, and the vacuum systems that drive gyroscopic instruments on the aircraft that still fly by them.*

---

## Lesson 19.1 — System Layout and Sources: The Bleed Manifold

The pneumatic system is the aircraft's hot-air utility. Its sources are the **engine bleed** tappings (intermediate and high-pressure compressor stages, selected by the **high-pressure valve** as engine speed changes the available pressure), the **APU bleed** for the ground, and the **ground pneumatic connection** for a cart. Its trunk is the **manifold/duct system** crossing the aircraft — with the cross-bleed valve joining the sides — feeding the consumers the syllabus lists through this module: packs (13.11), wing and intake anti-icing (13.15), engine starters, hydraulic reservoir pressurisation (13.14), water pressurisation and door seals.

Regulation is staged: a **pressure regulating and shut-off valve (PRSOV)** per engine holds manifold pressure to its schedule and shuts the bleed down on command or fault; a **fan air valve** meters the precooler's cooling; check valves keep the APU from blowing back into an engine and the ground cart from pressurising a running system. Indication — manifold pressure and temperature per side, valve positions, bleed trip warnings — is the B2's window, and the duct leak detection of 13.11(d) stands guard over the whole hot network.

<img src="/figures/originals/regulating-and-fig5-23-easa-m13-19-1.jpg" alt="Regulating and shutoff bleed valve" width="720" loading="lazy" decoding="async">

*Figure — Regulating and shutoff bleed valve — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-23 (U.S. Government work, public domain).*


**On the ramp:** the bleed manifold is a river of hot, high-pressure air running through the aircraft's most crowded neighbourhoods. Its valves, sensors and leak loops are maintained like the fire system they so nearly are.

**Key terms:** *Pneumatic manifold* — The duct system distributing bleed air to the aircraft's pneumatic consumers. *PRSOV* — The pressure regulating and shut-off valve controlling an engine's bleed supply. *High-pressure valve* — The valve selecting the high-pressure compressor tapping at low engine speeds. *Cross-bleed valve* — The valve joining the left and right pneumatic manifolds. *Fan air valve* — The valve metering fan air through the precooler to regulate bleed temperature.


---

## Lesson 19.2 — Distribution, Indications and Interfaces

Distribution follows the consumers' priority: the packs and anti-icing eat first, the starters drink deeply for thirty seconds, the small services (reservoir and water pressurisation, seals) sip continuously. **Pressure regulation** at the manifold and at each major consumer, **indications and warnings** — bleed pressure low/high, valve disagreement (commanded against sensed, the 13.14 grammar again), duct leak and overheat, bleed trip-off — and the **interfaces**: the pneumatic system's health gates the packs (13.11), the anti-ice (13.15), the starts and the pressurisation, so its fault messages arrive in four other systems' chapters of the CMC.

The starting interface deserves its sentence: the **air turbine starter** converts manifold pressure into engine rotation through its own control valve, and a start valve that fails open or a duct that bursts at start pressure are pneumatic events with engine consequences. The lesson closes with the system's ground personality: on APU bleed the manifold is alive on the ramp — hot ducts, pressurised lines — and it is treated with the same respect as a running engine's bleed, because it is one.

<img src="/figures/originals/air-turbine-fig5-22-easa-m13-19-2.jpg" alt="Air turbine starter" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-22 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-21-easa-m13-19-2.jpg" alt="Cutaway view of an air turbine starter" width="720" loading="lazy" decoding="async">

*Figure — Cutaway view of an air turbine starter — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-21 (U.S. Government work, public domain).*


<img src="/figures/originals/air-turbine-fig5-20-easa-m13-19-2.jpg" alt="Air turbine starters are supplied by ground cart, APU, or another operating onboard engine" width="720" loading="lazy" decoding="async">

*Figure — Air turbine starters are supplied by ground cart, APU, or another operating onboard engine — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 5-20 (U.S. Government work, public domain).*


**On the ramp:** a bleed valve disagreement — commanded open, sensed shut, or the reverse — is the manifold lying about its own state. Every consumer downstream plans on the lie; find the truth at the valve.

**Key terms:** *Air turbine starter* — The pneumatic motor starting the engine, driven by manifold air through its start valve. *Bleed trip-off* — The automatic shut-down of a bleed source on over-temperature or over-pressure. *Valve disagreement* — The fault state where a valve's sensed position contradicts its commanded position. *Duct leak detection* — The loop system detecting hot-air leaks from the pneumatic ducts (see 13.11). *Start valve* — The valve admitting manifold air to the starter for engine starting.


---

## Lesson 19.3 — Vacuum Systems and Gyro Instruments

The vacuum half of the sub-module serves the gyro instruments of 13.8 on the aircraft that drive them pneumatically — light aircraft and standby systems. An **engine-driven vacuum pump** (dry carbon-vane, life-limited, intolerant of abuse) or a venturi draws air through the gyro cases, spinning the rotors; a **regulator (suction relief valve)** holds the vacuum in its band (classically around 4–5 inHg), filters protect the gyros from the pump's carbon dust, and the **suction gauge** and low-vacuum warning tell the crew the gyros are fed. Pressure-driven gyro variants invert the plumbing on the same principles.

<img src="/figures/originals/vane-pump-fig14-54-easa-m13-19-3.jpg" alt="The pressure relief valve in a vane-type fuel pump" width="720" loading="lazy" decoding="async">

*Figure — The pressure relief valve in a vane-type fuel pump — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 14-54 (U.S. Government work, public domain).*


<img src="/figures/originals/vacuum-suction-fig10-19-easa-m13-19-3.jpg" alt="Vacuum suction gauge" width="720" loading="lazy" decoding="async">

*Figure — Vacuum suction gauge — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-19 (U.S. Government work, public domain).*


The failure teaching is classic: a vacuum pump fails progressively (vanes wear, vacuum sags, gyros slow and precess falsely) and then suddenly; the attitude and heading gyros it feeds fail **together, gradually and dishonestly** — which is why the system's warning and the standby (electric) attitude indicator exist as a pair. The B2 maintains the chain as one instrument system: pump, regulator, filters, lines, gauge — and respects the dry pump's handling rules (no oil, correct rotation on installation, its shear coupling the designed weak point).

**On the ramp:** vacuum gyros fail by lying slowly. The low-vacuum warning is the confession that must arrive before the lie convinces — its test is part of the system's honesty.

**Key terms:** *Vacuum pump* — The engine-driven dry pump generating suction for pneumatic gyro instruments. *Suction relief valve* — The regulator holding gyro system vacuum within its specified band. *Suction gauge* — The instrument displaying gyro system vacuum to the crew. *Dry (carbon vane) pump* — An oil-free vacuum pump with carbon vanes, life-limited and rotation-sensitive. *Low-vacuum warning* — The annunciation that gyro drive vacuum has fallen below the instruments' needs.


---

## Lesson 19.4 — Pumps: The Syllabus's Closing Word

The sub-module ends, as Appendix I ends it, with **pumps** — the pneumatic world's prime movers beyond the engines themselves. The family: engine-driven compressors on older pneumatic systems, the vacuum pumps of the previous lesson, cabin air compressors of the bleedless generation (13.11's electric heirs), and the ground sources that substitute for all of them. Their common maintenance grammar is this module's grammar: drive and shear protection, output regulation, temperature and pressure protection, filtration, and indication that confesses failure early.

The closing synthesis of ATA 36 for the B2: pneumatics is the utility that four other sub-modules spend. Its defects arrive disguised as pack trips, anti-ice faults, start failures and pressurisation complaints — and the fault-isolation road back to the manifold (pressure present? valve honest? duct intact?) is one of the most-travelled diagnostic paths on the aircraft. Learn the manifold's map and its normal numbers, and half of ATA 21, 30 and 36's defect book becomes one system with one story.

**On the ramp:** when three different systems complain on the same morning, ask what they share. On this aircraft, the answer is very often hot air — and the manifold is where shared stories are read.

**Key terms:** *Cabin air compressor* — The electrically driven compressor supplying cabin air in bleedless architectures. *Shear coupling* — The designed weak link in a pump drive, failing to protect the drive when the pump seizes. *Ground pneumatic supply* — External air (cart) feeding the manifold for ground operation and starts. *Pneumatic consumer* — Any system fed by the manifold: packs, anti-icing, starters, pressurisation services. *Manifold pressure schedule* — The regulated pressure the pneumatic system maintains across engine conditions.

**Licence bridge:** Appendix I assigns **sub-module 13.18, Pneumatic/vacuum (ATA 36), Level 2 for Category B2 and Level 2 in the B2L Airframe Systems rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Airframe Systems paper (sub-modules 13.11 to 13.19) is **52 questions in 65 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.

---

## Module 19 Glossary

| Term | Meaning |
|---|---|
| Pneumatic manifold | The duct system distributing bleed air to the aircraft's pneumatic consumers. |
| PRSOV | The pressure regulating and shut-off valve controlling an engine's bleed supply. |
| High-pressure valve | The valve selecting the high-pressure compressor tapping at low engine speeds. |
| Cross-bleed valve | The valve joining the left and right pneumatic manifolds. |
| Fan air valve | The valve metering fan air through the precooler to regulate bleed temperature. |
| Air turbine starter | The pneumatic motor starting the engine, driven by manifold air through its start valve. |
| Bleed trip-off | The automatic shut-down of a bleed source on over-temperature or over-pressure. |
| Valve disagreement | The fault state where a valve's sensed position contradicts its commanded position. |
| Duct leak detection | The loop system detecting hot-air leaks from the pneumatic ducts (see 13.11). |
| Start valve | The valve admitting manifold air to the starter for engine starting. |
| Vacuum pump | The engine-driven dry pump generating suction for pneumatic gyro instruments. |
| Suction relief valve | The regulator holding gyro system vacuum within its specified band. |
| Suction gauge | The instrument displaying gyro system vacuum to the crew. |
| Dry (carbon vane) pump | An oil-free vacuum pump with carbon vanes, life-limited and rotation-sensitive. |
| Low-vacuum warning | The annunciation that gyro drive vacuum has fallen below the instruments' needs. |
| Cabin air compressor | The electrically driven compressor supplying cabin air in bleedless architectures. |
| Shear coupling | The designed weak link in a pump drive, failing to protect the drive when the pump seizes. |
| Ground pneumatic supply | External air (cart) feeding the manifold for ground operation and starts. |
| Pneumatic consumer | Any system fed by the manifold: packs, anti-icing, starters, pressurisation services. |
| Manifold pressure schedule | The regulated pressure the pneumatic system maintains across engine conditions. |
