# EASA One · Module 13 — Module 12: 13.11 Air Conditioning and Cabin Pressurisation (ATA 21)

*Sub-module 13.11 opens the B2L Airframe Systems block: the air the passengers breathe and the pressure that keeps them conscious — taught for the B2 at the depth of its control and indication: pressurisation at Level 3, air supply at Level 1, air conditioning at Level 3, and its safety and warning devices at Level 3.*

---

## Lesson 12.1 — Pressurisation: The Controlled Leak

A pressurised fuselage is a vessel filled faster than it leaks, and pressurisation control is the art of governing the leak. The **cabin pressure controller** — today a digital function taking air data, landing elevation and flight plan — schedules the cabin altitude: a gentle climb and descent of the cabin inside the aircraft's own, holding the **differential pressure** (cabin against ambient) below the structure's maximum while keeping the cabin as low as comfort and physiology allow. The **outflow valve** is its hand: the modulated opening through which the cabin's air escapes, sized so its full range covers every case from ground to the emergency descent.

<img src="/figures/originals/vsi-differential-fig10-39-easa-m13-12-1.jpg" alt="The VSI is a differential pressure gauge that compares free-flowing static air pressure in the diaphragm with restricted static air pressure around the diaphragm in the instrument case" width="720" loading="lazy" decoding="async">

*Figure — The VSI is a differential pressure gauge that compares free-flowing static air pressure in the diaphragm with restricted static air pressure around the diaphragm in the instrument case — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-39 (U.S. Government work, public domain).*


<img src="/figures/originals/bellows-differential-fig10-12-easa-m13-12-1.jpg" alt="A bellows unit in a differential pressure gauge compares two different pressure values…" width="720" loading="lazy" decoding="async">

*Figure — A bellows unit in a differential pressure gauge compares two different pressure values… — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-12 (U.S. Government work, public domain).*


<img src="/figures/originals/differential-pressure-fig5-36-easa-m13-12-1.jpg" alt="Differential pressure gauge" width="720" loading="lazy" decoding="async">

*Figure — Differential pressure gauge — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-36 (U.S. Government work, public domain).*


<img src="/figures/originals/pneumatic-pressure-fig16-51-easa-m13-12-1.jpg" alt="A pressure controller for an all pneumatic cabin pressure control system" width="720" loading="lazy" decoding="async">

*Figure — A pressure controller for an all pneumatic cabin pressure control system — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-51 (U.S. Government work, public domain).*


<img src="/figures/originals/regulator-outflow-fig16-54-easa-m13-12-1.jpg" alt="An all-pneumatic cabin pressure regulator and outflow valve" width="720" loading="lazy" decoding="async">

*Figure — An all-pneumatic cabin pressure regulator and outflow valve — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-54 (U.S. Government work, public domain).*


The numbers the B2 must hold: cabin altitude in cruise typically 6,000–8,000 ft in a 39,000 ft sky; **rate control** (a few hundred feet per minute) that ears can forgive; and the ground modes — pre-pressurisation on take-off roll, the landing elevation set before descent, the ground depressurisation that leaves the doors free to open. Indication completes the lesson: cabin altitude, differential and rate are displayed and warned (13.11(d)), because the crew manages what the controller does — and takes over manually, on the standby channel, when it stops doing it.

**On the ramp:** an outflow valve found coked with the grime of a thousand flights is a pressure controller losing its hand. Its cleaning interval is a pressurisation item, not a cosmetic one.

**Key terms:** *Differential pressure* — The difference between cabin pressure and ambient pressure, limited by the structure's design maximum. *Outflow valve* — The modulated valve controlling the escape of cabin air, by which cabin pressure is regulated. *Cabin altitude* — The pressure altitude equivalent of the cabin's pressure, scheduled by the controller. *Cabin pressure controller* — The (now digital) controller scheduling cabin altitude and rate from flight and air data. *Rate control* — The limiting of cabin altitude change to rates comfortable for occupants (a few hundred ft/min).


---

## Lesson 12.2 — Air Supply: Bleed Air and Its Alternatives

At Level 1, the sources. Pressurisation and conditioning air classically comes from **engine bleed** — compressor air tapped, regulated for pressure and temperature (precooler against fan air) and delivered through the pneumatic manifold (13.18) — with the **APU bleed** serving the ground and early climb, and the **ground cart** (pneumatic ground supply) conditioning a parked aircraft without an engine turning. The syllabus's verbs are supply verbs: sources, flow control and shut-off valves, the crossfeed arrangements that let one engine's bleed serve both packs.

Newer architectures break the pattern the B2 must still recognise: **bleedless** designs drive cabin air with electric compressors, trading bleed penalties for electrical load — a change that moves this system's heart into 13.5's territory. Whichever the source, the supply is protected: over-temperature and over-pressure shut the bleed down and annunciate, because hot high-pressure air in the wrong duct is a fire and burst hazard the structure was never built to forgive.

**On the ramp:** a bleed leak detection loop reporting a hot duct is the pneumatic system's own fire alarm. The duct you ignore today is the burnt wire bundle and the holed insulation of next week.

**Key terms:** *Engine bleed air* — Compressor air tapped from the engines to supply pressurisation, conditioning and pneumatic services. *Precooler* — The heat exchanger regulating bleed air temperature using fan air before delivery. *APU bleed* — Bleed air supplied by the auxiliary power unit, principally for ground and initial climb operation. *Flow control and shut-off valve* — The valve metering air into an air conditioning pack and isolating it on command or fault. *Bleedless architecture* — A design supplying cabin air by electric compressors instead of engine bleed.

---

## Lesson 12.3 — Air Conditioning: Air Cycle, Vapour Cycle and Distribution

The **air cycle machine** is the transport aircraft's refrigerator with no refrigerant: hot bleed air is compressed, cooled in heat exchangers by ram air, expanded through a turbine that extracts its energy — emerging cold — in the bootstrap dance the syllabus names. The **vapour cycle** machine (a true refrigerant loop, on smaller types and as supplementary cooling) answers where air cycle cannot reach. Conditioned air meets recirculated cabin air (through filters, increasingly HEPA) at the mix manifold and is **distributed** by zone — flight deck, cabin zones, cargo — each with its **temperature control** loop: a demanded temperature, a duct sensor, a trim air valve adding heat to the cold baseline, and a controller closing the loop the lesson of 13.3 taught in another sky.

<img src="/figures/originals/air-cycle-fig16-69-easa-m13-12-3.jpg" alt="The air cycle air conditioning system of a DC-10 transport category aircraft uses only one heat exchanger per ACM" width="720" loading="lazy" decoding="async">

*Figure — The air cycle air conditioning system of a DC-10 transport category aircraft uses only one heat exchanger per ACM — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-69 (U.S. Government work, public domain).*


<img src="/figures/originals/air-cycle-fig16-63-easa-m13-12-3.jpg" alt="The air cycle air conditioning system on a Boeing 737" width="720" loading="lazy" decoding="async">

*Figure — The air cycle air conditioning system on a Boeing 737 — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-63 (U.S. Government work, public domain).*


<img src="/figures/originals/air-cycle-fig16-67-easa-m13-12-3.jpg" alt="A cutaway diagram of an air cycle machine. The main housing supports the single shaft to which the compressor and turbine are attached. Oil lubricates and cools the shaft bearings" width="720" loading="lazy" decoding="async">

*Figure — A cutaway diagram of an air cycle machine. The main housing supports the single shaft to which the compressor and turbine are attached. Oil lubricates and cools the shaft bearings — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 16-67 (U.S. Government work, public domain).*


Humidity and its control (too dry is a complaint, too wet is corrosion and fog), **recirculation fans** halving the bleed demand, and the ground truth of packs — one pack inoperative is a performance and altitude limitation in the MEL, not a comfort note — complete the system. For the B2, the pack's sensors, controllers and duct temperature indications are the maintenance surface; the thermodynamics are the B1's deeper water, crossed here at the level the levels demand.

**On the ramp:** trim air valves stuck are why one zone roasts while its neighbour freezes on the same pack. Zone complaints are control-loop defects — read the duct temperatures before you condemn the pack.

**Key terms:** *Air cycle machine* — The bootstrap machine cooling air by compression, heat exchange and turbine expansion, without refrigerant. *Vapour cycle* — A refrigerant-based cooling system (compressor, condenser, evaporator) used on smaller types and for supplementary cooling. *Trim air* — Hot air added by zone valves to the cold conditioned baseline to set each zone's temperature. *Recirculation fan* — The fan returning filtered cabin air to the mix manifold, reducing bleed demand. *Zone temperature control* — The closed loop holding each cabin zone at its demanded temperature via sensors and trim valves.


---

## Lesson 12.4 — Safety and Warning Devices: The Cabin Altitude Warning

Pressurisation's protections are the lesson the accident record wrote. The **cabin altitude warning** — horn or voice and master warning at a cabin altitude of about 10,000 ft — exists because hypoxia is insidious: a cabin climbing unnoticed incapacitates the crew who should notice it, which is why the warning is loud, unmistakable and tested. **Safety valves** protect the vessel both ways: positive relief preventing over-differential, negative (vacuum) relief preventing the cabin being crushed by a faster descent of pressure outside. The **outflow valve's** own failure drives the system to its manual mode, and the controller's channels monitor each other as autoflight channels do.

<img src="/figures/originals/safety-wiring-fig7-73-easa-m13-12-4.jpg" alt="Safety wiring attachment for plug connectors" width="720" loading="lazy" decoding="async">

*Figure — Safety wiring attachment for plug connectors — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 7-73 (U.S. Government work, public domain).*


Duct protection completes the set: **overheat detection** in the bleed and conditioning ducts shuts the affected side down before structure and wiring cook, and the warnings are gathered — cabin altitude, differential exceedance, pack and duct faults — into the alerting system of 13.8 with their procedures queued. The B2's test discipline: the cabin altitude warning is functionally tested on schedule (a warning that cannot sound is a silent hypoxia accomplice), and every pressurisation ground test treats the fuselage as the pressure vessel it is — no test with personnel or panels in states the manual forbids.

**On the ramp:** the cabin altitude warning test is the cheapest life insurance on the aircraft. It is skipped only by people who have never read a hypoxia report to the end.

**Key terms:** *Cabin altitude warning* — The warning (aural and visual) triggered at a cabin altitude of about 10,000 ft, alerting to pressurisation failure. *Safety valve (pressurisation)* — The valve relieving excessive positive differential and preventing negative differential on the pressure vessel. *Negative pressure relief* — Protection against the cabin pressure falling below ambient (e.g. in a rapid descent), which would load the vessel inwards. *Duct overheat detection* — The sensing that shuts down a bleed/conditioning duct run on over-temperature before damage occurs. *Manual pressurisation mode* — The standby control mode in which the crew controls the outflow valve directly after controller failure.

**Licence bridge:** Appendix I assigns **sub-module 13.11, Air conditioning and cabin pressurisation (ATA 21): (a) pressurisation at Level 3, (b) air supply at Level 1, (c) air conditioning at Level 3, and (d) safety and warning devices at Level 3 — for Category B2, and at the same levels in the B2L Airframe Systems rating**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L Airframe Systems paper (sub-modules 13.11 to 13.19) is **52 questions in 65 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.


---

## Module 12 Glossary

| Term | Meaning |
|---|---|
| Differential pressure | The difference between cabin pressure and ambient pressure, limited by the structure's design maximum. |
| Outflow valve | The modulated valve controlling the escape of cabin air, by which cabin pressure is regulated. |
| Cabin altitude | The pressure altitude equivalent of the cabin's pressure, scheduled by the controller. |
| Cabin pressure controller | The (now digital) controller scheduling cabin altitude and rate from flight and air data. |
| Rate control | The limiting of cabin altitude change to rates comfortable for occupants (a few hundred ft/min). |
| Engine bleed air | Compressor air tapped from the engines to supply pressurisation, conditioning and pneumatic services. |
| Precooler | The heat exchanger regulating bleed air temperature using fan air before delivery. |
| APU bleed | Bleed air supplied by the auxiliary power unit, principally for ground and initial climb operation. |
| Flow control and shut-off valve | The valve metering air into an air conditioning pack and isolating it on command or fault. |
| Bleedless architecture | A design supplying cabin air by electric compressors instead of engine bleed. |
| Air cycle machine | The bootstrap machine cooling air by compression, heat exchange and turbine expansion, without refrigerant. |
| Vapour cycle | A refrigerant-based cooling system (compressor, condenser, evaporator) used on smaller types and for supplementary cooling. |
| Trim air | Hot air added by zone valves to the cold conditioned baseline to set each zone's temperature. |
| Recirculation fan | The fan returning filtered cabin air to the mix manifold, reducing bleed demand. |
| Zone temperature control | The closed loop holding each cabin zone at its demanded temperature via sensors and trim valves. |
| Cabin altitude warning | The warning (aural and visual) triggered at a cabin altitude of about 10,000 ft, alerting to pressurisation failure. |
| Safety valve (pressurisation) | The valve relieving excessive positive differential and preventing negative differential on the pressure vessel. |
| Negative pressure relief | Protection against the cabin pressure falling below ambient (e.g. in a rapid descent), which would load the vessel inwards. |
| Duct overheat detection | The sensing that shuts down a bleed/conditioning duct run on over-temperature before damage occurs. |
| Manual pressurisation mode | The standby control mode in which the crew controls the outflow valve directly after controller failure. |
