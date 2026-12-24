# EASA One · Module 8 — Module 02: 8.2 Aerodynamics

*Sub-module 8.2 is the heart of the module: airflow around a body, the aerofoil, how lift and drag are generated and lost, and what contamination does to both.*

---

## Lesson 2.1 — Airflow Around a Body: Streamlines and the Boundary Layer

Air approaching a body divides around it in **streamlines** — paths that, in steady flow, air particles follow. Where streamlines crowd together the flow speeds up; where they spread, it slows. Two laws run the show: **continuity** (mass is conserved: squeeze the streamtube and the flow must speed up — the Venturi effect) and **Bernoulli's principle** (along a streamline, faster flow means lower static pressure: pressure energy and speed trade against each other). A wing is a machine for exploiting both: it speeds the air over its upper surface and slows it beneath, and the pressure difference is most of lift's story — with the downwash, the air deflected downward behind the wing, as the other half of the same truth.

<img src="/figures/originals/bernoullis-principle-fig2-2-easa-m8-2-1.jpg" alt="Bernoulli's Principle" width="720" loading="lazy" decoding="async">

*Figure — Bernoulli's Principle — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-2 (U.S. Government work, public domain).*


<img src="/figures/originals/bernoulli-diverging-fig5-55-easa-m8-2-1.jpg" alt="Bernoulli's principle and a diverging duct" width="720" loading="lazy" decoding="async">

*Figure — Bernoulli's principle and a diverging duct — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-55 (U.S. Government work, public domain).*


<img src="/figures/originals/bernoulli-converging-fig5-54-easa-m8-2-1.jpg" alt="Bernoulli's principle and a converging duct" width="720" loading="lazy" decoding="async">

*Figure — Bernoulli's principle and a converging duct — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-54 (U.S. Government work, public domain).*


<img src="/figures/originals/bernoulli-venturi-fig5-46-easa-m8-2-1.jpg" alt="Bernoulli's principle and a venturi" width="720" loading="lazy" decoding="async">

*Figure — Bernoulli's principle and a venturi — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-46 (U.S. Government work, public domain).*


Touching the surface itself is a different world: the **boundary layer**. Air at the skin is dragged to rest by viscosity (the no-slip condition), and the flow grows from zero at the surface to full speed across a layer millimetres to centimetres thick. It begins **laminar** — smooth sheets sliding over each other, low skin friction — and, as it travels, typically transitions to **turbulent** — mixed, energetic, higher friction but far better at clinging to the surface against an adverse pressure gradient. Where the gradient wins, the layer **separates**: flow leaves the surface, lift collapses locally and drag jumps. Stall, buffet and much of practical aerodynamics are boundary-layer stories.

**On the ramp:** a rough, dented or insect-splattered leading edge trips the boundary layer early and can cost measurable lift and drag — which is why leading-edge condition is an inspection item, not a cosmetic one.

**Key terms:** *Streamline* — The path followed by a particle of air in steady flow; streamlines crowd where flow accelerates. *Bernoulli's principle* — Along a streamline, an increase in flow speed is accompanied by a decrease in static pressure (for incompressible, steady flow). *Boundary layer* — The thin layer of air next to a surface in which viscosity slows the flow from full speed to zero at the skin. *Flow separation* — The detachment of the boundary layer from the surface under an adverse pressure gradient, causing loss of lift and rise in drag.


---

## Lesson 2.2 — The Aerofoil: Geometry and Pressure

An **aerofoil** is the cross-section shape of a wing, and its vocabulary is examination vocabulary: the **chord line** joins leading edge to trailing edge; **chord** is its length; **camber** is the curve of the mean line between the surfaces — the built-in bend that makes lift at small angles; the **angle of attack** is the angle between chord line and relative airflow; the **angle of incidence** is the fixed rigging angle between chord line and the aircraft's longitudinal axis — set on the ground, with a rigging board, by people like you. Thickness-to-chord ratio and the position of maximum camber complete the section's identity card.

Run air over it and a pressure map appears: suction (below ambient) over most of the upper surface, peaking near the leading edge, and mild pressure beneath. Summed over the whole section these pressures give one resultant force, acting at the **centre of pressure** — a point that moves: forward as angle of attack rises toward the stall, backward as it falls, which is why designers also use the fixed **aerodynamic centre** (about the quarter-chord) for stability work. Increase angle of attack and lift grows almost linearly — until the boundary layer can no longer hold on, and the story of the next lesson begins.

**On the ramp:** angle of incidence is yours: it is set by rigging. A wing rigged a degree off flies with a permanent aerodynamic offset — heavy wing, trim displaced — that no amount of pilot technique removes.

**Key terms:** *Chord* — The length of the chord line, from leading edge to trailing edge of an aerofoil. *Camber* — The curvature of an aerofoil's mean camber line; more camber gives more lift at a given angle of attack, and more drag. *Angle of attack (AoA)* — The angle between the chord line and the direction of the relative airflow. *Centre of pressure* — The point on the chord where the resultant of all aerodynamic pressures acts; it moves with angle of attack.

---

## Lesson 2.3 — Lift and Drag: Coefficients, Curves and the Stall

Lift and drag are written as the engineer writes them: **L = CL × ½ρV² × S** and **D = CD × ½ρV² × S** — coefficient times dynamic pressure times wing area. The coefficients carry the shape and the angle of attack; the rest is the day (density), the speed (squared — double the speed, four times the force) and the size. Plot **CL against angle of attack** and you get the module's most important curve: a straight climb to **CLmax** at the **critical (stalling) angle** — typically 15–18 degrees — then a fall as separation spreads. The **stall** is therefore an angle, not a speed: any speed, any attitude, exceed the critical angle and the wing stalls; the published stall speeds are just that angle translated through weight and configuration.

The drag side has its own curve: plot CD (or drag itself) against speed and total drag is U-shaped — **parasite drag** (form, skin friction, interference) rising with speed squared, **induced drag** — the cost of making lift, trailing vortices included — falling as speed rises, because at high speed the wing needs little angle of attack. Where the curves cross sits the minimum-drag speed, and with it the best glide and much of economical flying. The wing's **aspect ratio** (span² ÷ area) governs the induced part: long, slender wings make lift cheaply; short, stubby ones pay for it in vortices.

**On the ramp:** the stall warning system you test — vane, sensor, stick shaker — is calibrated to angle of attack, not airspeed, precisely because the stall is an angle. A mis-rigged AoA vane is a lying stall warning.

**Key terms:** *Lift coefficient (CL)* — The dimensionless coefficient in L = CL·½ρV²S; rises with angle of attack to CLmax at the stalling angle. *Stall* — The loss of lift when angle of attack exceeds the critical angle and flow separates over most of the wing; an angle-of-attack event, not a speed. *Induced drag* — Drag arising from the generation of lift — the energy left in trailing (tip) vortices; dominant at low speed and high angle of attack. *Aspect ratio* — Span squared divided by wing area; high aspect ratio reduces induced drag.

---

## Lesson 2.4 — Drag's Family and Contamination: Ice, Snow and Frost

Drag repays a family tree. **Parasite drag** gathers everything not due to lift: **form (pressure) drag** from the body's shape and its wake, **skin-friction drag** from the boundary layer's rubbing, and **interference drag** where junctions disturb each other's flow. Streamlining, smooth skins, flush rivets and fairings are all attacks on this family. **Induced drag** is lift's tax, paid in the vortex system trailing from the tips — the photograph on this lesson, from a NASA test, shows that vortex made visible: a tight, energetic spiral that persists for miles behind a heavy aircraft, which is why separation minima exist behind them and why **winglets** earn their keep by softening the tip flow.

Then there is the drag — and lift loss — that maintenance owns outright: **contamination**. **Ice, snow and frost** on the wing roughen the surface (frost's sandpaper texture alone can cut lift by a quarter and raise drag sharply), thicken the profile, trip and separate the boundary layer, and add weight. The **clean aircraft concept** follows: no take-off with frost, ice or snow adhering to the critical surfaces, whatever the schedule says. The aerodynamicist's boundary layer and the de-icing crew's holdover time are the same subject at two temperatures.

**Licence bridge:** this module teaches **sub-module 8.2, Aerodynamics**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 8 examination, under Appendix II, is identical for every category: **24 multiple-choice questions in 30 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 8 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** frost you can barely see is aerodynamically loud. 'It will blow off on the take-off roll' is false for frost — it does not blow off, and the wing that rotates into it has already spent its margin.

**Key terms:** *Parasite drag* — All drag not directly due to lift: form drag, skin-friction drag and interference drag; rises with the square of speed. *Winglet* — An upturned tip device that diffuses the wingtip vortex, reducing induced drag and improving climb and cruise efficiency. *Contamination* — Frost, ice, snow or other deposits adhering to aerodynamic surfaces, degrading lift and increasing drag and weight. *Clean aircraft concept* — The rule that an aircraft must not take off with frost, ice or snow adhering to its critical surfaces.

---

## Module 2 Glossary

| Term | Meaning |
|---|---|
| Streamline | The path followed by a particle of air in steady flow; streamlines crowd where flow accelerates. |
| Bernoulli's principle | Along a streamline, an increase in flow speed is accompanied by a decrease in static pressure (for incompressible, steady flow). |
| Boundary layer | The thin layer of air next to a surface in which viscosity slows the flow from full speed to zero at the skin. |
| Flow separation | The detachment of the boundary layer from the surface under an adverse pressure gradient, causing loss of lift and rise in drag. |
| Chord | The length of the chord line, from leading edge to trailing edge of an aerofoil. |
| Camber | The curvature of an aerofoil's mean camber line; more camber gives more lift at a given angle of attack, and more drag. |
| Angle of attack (AoA) | The angle between the chord line and the direction of the relative airflow. |
| Centre of pressure | The point on the chord where the resultant of all aerodynamic pressures acts; it moves with angle of attack. |
| Lift coefficient (CL) | The dimensionless coefficient in L = CL·½ρV²S; rises with angle of attack to CLmax at the stalling angle. |
| Stall | The loss of lift when angle of attack exceeds the critical angle and flow separates over most of the wing; an angle-of-attack event, not a speed. |
| Induced drag | Drag arising from the generation of lift — the energy left in trailing (tip) vortices; dominant at low speed and high angle of attack. |
| Aspect ratio | Span squared divided by wing area; high aspect ratio reduces induced drag. |
| Parasite drag | All drag not directly due to lift: form drag, skin-friction drag and interference drag; rises with the square of speed. |
| Winglet | An upturned tip device that diffuses the wingtip vortex, reducing induced drag and improving climb and cruise efficiency. |
| Contamination | Frost, ice, snow or other deposits adhering to aerodynamic surfaces, degrading lift and increasing drag and weight. |
| Clean aircraft concept | The rule that an aircraft must not take off with frost, ice or snow adhering to its critical surfaces. |
