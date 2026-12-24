# EASA One · Module 8 — Module 04: 8.4 High-Speed Airflow

*Sub-module 8.4 follows the air as it approaches the speed of sound: Mach number, the flow regimes, shock waves and buffet, and the design answers — sweep, area rule, intakes and heating.*

---

## Lesson 4.1 — The Speed of Sound and Mach Number

Sound is a pressure wave, and its speed in air depends on one thing only: **temperature**. In the ISA it is about **340 m/s (661 knots) at sea level**, falling as temperature falls to about **295 m/s (573 knots) at the tropopause**, where the temperature stops falling and so does the speed of sound. The ratio of an aircraft's true speed — or of a local airflow's speed — to that local speed of sound is the **Mach number**: M = V ÷ a. Mach 0.8 is not a speed; it is a proportion, which is why high-altitude aircraft are flown by Mach: the aerodynamic effects that limit them scale with the proportion, not with the knots.

<img src="/figures/originals/machmeter-fig10-45-easa-m8-4-1.jpg" alt="A Machmeter indicates aircraft speed relative to the speed of sound" width="720" loading="lazy" decoding="async">

*Figure — A Machmeter indicates aircraft speed relative to the speed of sound — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-45 (U.S. Government work, public domain).*


<img src="/figures/originals/speed-of-fig10-44-easa-m8-4-1.jpg" alt="As temperatures fall at higher altitudes, the speed of sound is reduced" width="720" loading="lazy" decoding="async">

*Figure — As temperatures fall at higher altitudes, the speed of sound is reduced — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-44 (U.S. Government work, public domain).*


Why the proportion matters is **compressibility**. Below about Mach 0.3, air can be treated as incompressible — density changes are negligible, and everything in 8.2 and 8.3 stands unmodified. Faster, and the air begins to pile up ahead of the body: density changes become real, pressure relationships shift, and by the transonic range the flow starts writing new rules — shocks, buffet, control changes. The air data system knows this: Machmeters and the Mach outputs of air data computers exist because indicated airspeed alone stops telling the truth that matters at altitude.

**On the ramp:** a Machmeter is an airspeed instrument corrected for altitude (pressure) — when you calibrate air data, you are calibrating the aircraft's sense of both density and compressibility.

**Key terms:** *Speed of sound (a)* — The speed at which pressure disturbances propagate through air; depends only on temperature — about 340 m/s at ISA sea level. *Mach number* — The ratio of true airspeed (or local flow speed) to the local speed of sound: M = V/a. *Compressibility* — The change of air density under pressure changes at higher speeds; negligible below about Mach 0.3, dominant in the transonic range. *Machmeter* — An instrument displaying Mach number, derived from pitot and static pressures.


---

## Lesson 4.2 — Subsonic, Transonic, Supersonic: The Regimes

The regimes are defined by the fastest air around the aircraft, not by the flight manual's label. **Subsonic**: everywhere, flow is below Mach 1 — pressure signals travel ahead of the aircraft and the air 'gets out of the way' in an orderly fashion. **Transonic** (roughly Mach 0.75–1.2): the aircraft is still subsonic, but air accelerating over the wing's crest crosses Mach 1 locally, forming pockets of supersonic flow ended by shock waves — the regime every jet airliner cruises at the edge of, and the photograph on this lesson shows its signature: the vapour cone condensing in the low-pressure expansion around a fighter passing through the transonic range. **Supersonic**: flow everywhere exceeds Mach 1, shock waves attach to nose and leading edges, and pressure signals can no longer travel upstream at all — the air gets no warning.

Between the regimes sit two numbers. **Critical Mach number (Mcrit)** is the flight Mach at which local flow first reaches Mach 1 somewhere on the aircraft — the beginning of the end of subsonic behaviour. Above it, shocks strengthen, drag rises steeply (the **drag divergence** region), and buffet approaches. An airliner's maximum operating Mach (MMO) is placed with respect to these, not to the engines' power: the limit at altitude is aerodynamic, not propulsive.

**On the ramp:** the transonic regime is where airliners live: the difference between a well-kept wing surface and a rough one at Mach 0.78 is not academic — roughness and steps move shocks and cost fuel on every sector.

**Key terms:** *Transonic* — The speed range (about Mach 0.75–1.2) in which subsonic and supersonic flow coexist over the aircraft. *Critical Mach number (Mcrit)* — The flight Mach number at which airflow first reaches Mach 1 locally over the aircraft. *Drag divergence* — The rapid rise in drag as Mach increases beyond Mcrit and shock waves strengthen. *Supersonic* — Flow everywhere above Mach 1, with attached shock waves and no upstream pressure warning.

---

## Lesson 4.3 — Shock Waves, Critical Mach and Buffet

A **shock wave** is an almost discontinuous jump: supersonic flow, forced to slow, does so in a few molecules' thickness — pressure, temperature and density jump up, velocity drops, and the flow pays for the change with energy lost as drag (**wave drag**). A **normal shock** stands perpendicular to the flow, typically on the wing's upper surface where the supersonic pocket ends; an **oblique shock** leans back from a nose or intake lip and changes the flow in gentler steps. Behind a strong shock the boundary layer, suddenly facing a steep pressure rise, often **separates** — and separated flow over the tail and wing is felt in the cabin as **compressibility (high-speed) buffet**: vibration that warns, structurally and aerodynamically, that the regime's edge is here.

The shock also moves the lift: as Mach rises, the centre of pressure travels aft and the aircraft wants to pitch nose-down — **Mach tuck** — which high-speed types counter with Mach trim systems. And the shock misbehaves on controls: flow separation at hinge lines and shock movement can stiffen, lighten or even reverse control feel — the historical reason for powered controls, spoilers and the careful certification of the high-speed envelope. For the examiner, the chain to hold is: Mach up → local supersonic pocket → shock → separation → buffet, drag rise and pitch change.

**On the ramp:** Mach trim and buffet margins are certification items with maintenance teeth: a mis-rigged Mach trim or an eroded leading edge changes where buffet begins, and the flight manual's numbers assume the aircraft as designed.

**Key terms:** *Shock wave* — A near-discontinuous pressure rise across which supersonic flow slows and pressure, temperature and density jump; a source of wave drag. *Wave drag* — Drag arising from shock waves in transonic and supersonic flow — energy lost across the shock. *High-speed (compressibility) buffet* — Vibration from shock-induced flow separation at high Mach, marking the edge of the high-speed envelope. *Mach tuck* — The nose-down pitching tendency at high Mach as the centre of pressure moves aft; countered by Mach trim.

---

## Lesson 4.4 — Designing for Speed: Sweep, Area Rule, Intakes and Heating

Designers answer the shock with geometry. **Sweepback** is the masterstroke: a swept wing responds mainly to the flow component **perpendicular to its leading edge**, which is slower than the flight speed — sweep the wing 35 degrees and it behaves, roughly, like a straight wing at a much lower Mach. Mcrit rises, drag divergence is delayed, and the price is paid at low speed (worse lift, tip-stall tendencies) and in structure. The **area rule** smooths the aircraft's total cross-sectional area along its length — the wasp-waisted fuselages of transonic designs — because the shock system responds to the whole body's area distribution, not to parts.

Two more high-speed citizens complete the sub-module. **Intakes** for fast jets must slow supersonic air to subsonic before the engine face — ramps and cones manufacture oblique shocks to do it in steps, because a single normal shock wastes the pressure the engine needs. And **aerodynamic heating** grows with speed: skin temperatures that were a Concorde design case (nose around 127 °C) begin as a maintenance reality — materials, seals, paints and expansion joints all live with it. The subsonic maintainer meets the same physics diluted: intake condition, radome erosion and leading-edge protection are high-speed aerodynamics at ramp scale.

**Licence bridge:** this module teaches **sub-module 8.4, High-Speed Airflow**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 8 examination, under Appendix II, is identical for every category: **24 multiple-choice questions in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 8 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

<img src="/figures/originals/f18-vapor-fig5-52-easa-m8-4-4.jpg" alt="F-18 high-speed fly-by and a vapor cloud" width="720" loading="lazy" decoding="async">

*Figure — F-18 high-speed fly-by and a vapor cloud — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-52 (U.S. Government work, public domain).*


**On the ramp:** intake lips are aerodynamic surfaces with engine consequences: a dented or eroded lip distorts the shock and diffusion pattern and can cost surge margin — report lip damage as an aerodynamic defect, not a cosmetic one.

**Key terms:** *Sweepback* — The backward angle of a wing's leading edge; raises critical Mach by reducing the flow component normal to the leading edge. *Area rule* — The design principle of smoothing an aircraft's total cross-sectional area distribution along its length to minimise transonic wave drag. *Intake (high-speed)* — An inlet that decelerates supersonic air to subsonic speed for the engine, using ramps or cones and their shock systems. *Aerodynamic heating* — Heating of the airframe skin by friction and compression at high speed, significant in supersonic flight.


---

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Speed of sound (a) | The speed at which pressure disturbances propagate through air; depends only on temperature — about 340 m/s at ISA sea level. |
| Mach number | The ratio of true airspeed (or local flow speed) to the local speed of sound: M = V/a. |
| Compressibility | The change of air density under pressure changes at higher speeds; negligible below about Mach 0.3, dominant in the transonic range. |
| Machmeter | An instrument displaying Mach number, derived from pitot and static pressures. |
| Transonic | The speed range (about Mach 0.75–1.2) in which subsonic and supersonic flow coexist over the aircraft. |
| Critical Mach number (Mcrit) | The flight Mach number at which airflow first reaches Mach 1 locally over the aircraft. |
| Drag divergence | The rapid rise in drag as Mach increases beyond Mcrit and shock waves strengthen. |
| Supersonic | Flow everywhere above Mach 1, with attached shock waves and no upstream pressure warning. |
| Shock wave | A near-discontinuous pressure rise across which supersonic flow slows and pressure, temperature and density jump; a source of wave drag. |
| Wave drag | Drag arising from shock waves in transonic and supersonic flow — energy lost across the shock. |
| High-speed (compressibility) buffet | Vibration from shock-induced flow separation at high Mach, marking the edge of the high-speed envelope. |
| Mach tuck | The nose-down pitching tendency at high Mach as the centre of pressure moves aft; countered by Mach trim. |
| Sweepback | The backward angle of a wing's leading edge; raises critical Mach by reducing the flow component normal to the leading edge. |
| Area rule | The design principle of smoothing an aircraft's total cross-sectional area distribution along its length to minimise transonic wave drag. |
| Intake (high-speed) | An inlet that decelerates supersonic air to subsonic speed for the engine, using ramps or cones and their shock systems. |
| Aerodynamic heating | Heating of the airframe skin by friction and compression at high speed, significant in supersonic flight. |
