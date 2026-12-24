# EASA One · Module 2 — Module 02: 2.2.1 Statics I — Forces, Moments and Centre of Gravity

*Statics is mechanics at rest: forces in balance. These lessons cover forces, moments and couples represented as vectors, the centre of gravity, and the first elements of stress and strain — the physics of the aircraft sitting on its jacks, of every bracket, beam and tie-rod that holds still under load.*

---

## Lesson 2.1 — Forces, Moments and Couples, Represented as Vectors

A **force** is a push or a pull: it has a size (magnitude), a direction, and a point of application, and all three decide its effect. Quantities that carry magnitude and direction together are **vectors**, and the syllabus asks for forces to be represented as vectors — drawn as arrows whose length is the magnitude and whose line is the direction. Vectors can be **resolved**: any single force is equivalent to two component forces at right angles to each other, and the component along any chosen direction is the force multiplied by the cosine of the angle between them. Resolution is how a diagonal brace's load becomes a vertical and a horizontal load the structure can be checked against.

<img src="/figures/originals/force-vectors-fig2-48-easa-m2-2-1.jpg" alt="Force vectors in vertical autorotation descent" width="720" loading="lazy" decoding="async">

*Figure — Force vectors in vertical autorotation descent — the original figure from FAA-H-8083-21B, Helicopter Flying Handbook, Figure 2-48 (U.S. Government work, public domain).*


Vectors also combine. Two forces acting at a point add by the **parallelogram of forces**: the resultant is the diagonal of the parallelogram built on the two, and it replaces both with a single equivalent force. When the resultant of all forces on a body is zero — and the resultant of all their turning effects is zero — the body is in **equilibrium**: it does not accelerate, which is the definition of the static case this whole sub-module studies. An aircraft on jacks, a beam on trestles, a parked aircraft in a wind: statics is the audit that the forces sum to nothing.

Turn the force off-centre and a second effect appears: the **moment**, the turning effect of a force about a point, equal to the force multiplied by the **perpendicular distance** from the point to the force's line of action — moment = force × distance, in newton metres. Two equal, opposite, parallel forces separated by a distance form a **couple**: a pure turning effect with no resultant force, the same moment about every point — which is exactly what a torque wrench applies and what a pair of hands on a steering yoke produces. Weight and balance, torque loading, rigging tensions: all of them are this lesson's arithmetic.

**On the ramp:** every torque figure in a manual is a moment: force times distance. Double the wrench length and you double the moment at the same hand force — which is why extensions change the setting, and why the manual's figure assumes the wrench it assumes.

**Key terms:** *Force* — A push or a pull, defined by magnitude, direction and point of application; measured in newtons. *Vector* — A quantity with both magnitude and direction, represented by an arrow; forces are vectors. *Resolution of forces* — Replacing a force by equivalent component forces, usually at right angles; the component along a direction is F × cos θ. *Resultant* — The single force equivalent to two or more forces combined, found by the parallelogram of forces. *Moment* — The turning effect of a force about a point: force × perpendicular distance from the point to the line of action, in newton metres. *Couple* — Two equal, opposite parallel forces separated by a distance, producing a pure turning effect with no resultant force. *Equilibrium* — The state in which the resultant force and the resultant moment on a body are both zero, so it does not accelerate.


---

## Lesson 2.2 — Centre of Gravity

Every particle of a body is pulled toward the earth by gravity, and the sum of all those tiny parallel pulls is the body's **weight**, acting at a single point: the **centre of gravity (CG)** — the point at which the whole weight may be taken to act, and about which the body balances in any orientation. For a uniform symmetrical body the CG sits at its geometric centre; for anything irregular it sits where the mass is concentrated, and it can even lie outside the material of the body itself, as it does for a ring or a boomerang.

The CG decides stability on the ground and in the air. A body supported **below** its CG tips; supported **at or above** it, it rests — which is why a tall load on a trolley topples, why an aircraft on jacks is checked for its jacking CG, and why the aircraft's flight CG must stay inside the certified envelope: too far aft and the aircraft becomes unstable in pitch; too far forward and the elevator runs out of authority to flare. Module 7 works the weighing arithmetic; this module owns the principle: **the CG is where weight acts, and moments about any point are computed from it**.

Finding a CG is a moments problem. Hang a body from any point and the CG lies on the vertical line through the suspension; hang it from a second point and the CG is where the lines cross. On paper, the same job is done by taking moments of each part's weight about a datum and dividing the total moment by the total weight — the exact calculation the weight-and-balance engineer performs, and the reason moments were taught first.

**On the ramp:** every 'jack the aircraft' instruction hides a CG check: the aircraft must balance on the jacks with margin, in the configuration the manual states — gear, fuel and doors all move the CG. And every load you add to a trolley or a stand moves its CG toward a tip. Think in moments and you will see both coming.

**Key terms:** *Centre of gravity (CG)* — The point at which the whole weight of a body may be taken to act; the body balances about it in any orientation. *Weight* — The force of gravity on a mass: W = m × g, in newtons. *Datum* — The fixed reference point from which moments and CG positions are measured in weight-and-balance work. *Moment arm* — The horizontal distance from the datum (or pivot) to the line of action of a weight or force.

---

## Lesson 2.3 — Stress, Strain and Elasticity: Tension, Compression, Shear and Torsion

Load a structure and the material answers internally. **Stress** is the internal force per unit area the material develops in response — load divided by cross-sectional area, in newtons per square metre (pascals) — and it, not the raw load, decides whether the material is near its limit: the same 10 kN that a thick spar carries easily will tear a thin strip. **Strain** is the deformation the stress produces, expressed as the change in length divided by the original length — a pure ratio, no units. Stress asks 'how hard is the material working?'; strain asks 'how much has it stretched to do it?'.

<img src="/figures/originals/bearing-stress-fig4-2-easa-m2-2-3.jpg" alt="Bearing stress" width="720" loading="lazy" decoding="async">

*Figure — Bearing stress — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-2 (U.S. Government work, public domain).*


<img src="/figures/originals/stress-corrosion-fig6-12-easa-m2-2-3.jpg" alt="Stress corrosion cracking" width="720" loading="lazy" decoding="async">

*Figure — Stress corrosion cracking — the original figure from FAA AC 43.13-1B, Acceptable Methods, Techniques, and Practices, Figure 6-12 (U.S. Government work, public domain).*


<img src="/figures/originals/stress-corrosion-fig8-16-easa-m2-2-3.jpg" alt="Stress corrosion cracking" width="720" loading="lazy" decoding="async">

*Figure — Stress corrosion cracking — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 8-16 (U.S. Government work, public domain).*


The syllabus names four ways a member can be loaded. **Tension** pulls it apart (a tie-rod, a cable); **compression** pushes it together (a strut, a jack screw under load); **shear** slides one part of the material across the next (a bolt in a joint, loaded across its shank); **torsion** twists it (a torque tube, a crankshaft). Real members usually carry combinations — a spar flange in tension above and compression below is what bending is — but every combination is built from these four, and each has its own failure: tensile rupture, compressive buckling, shear tearing, torsional twisting.

<img src="/figures/originals/wing-tension-fig5-22-easa-m2-2-3.jpg" alt="Airplane on the ground, wing under tension and compression" width="720" loading="lazy" decoding="async">

*Figure — Airplane on the ground, wing under tension and compression — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-22 (U.S. Government work, public domain).*


<img src="/figures/originals/torsion-rotating-fig5-20-easa-m2-2-3.jpg" alt="Torsion on a rotating shaft, made up of tension and compression" width="720" loading="lazy" decoding="async">

*Figure — Torsion on a rotating shaft, made up of tension and compression — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-20 (U.S. Government work, public domain).*


Within limits, materials answer stress **elastically**: strain proportional to stress — **Hooke's law** — and the deformation disappears when the load comes off. The ratio of stress to strain in that region is the material's stiffness, its **modulus of elasticity (Young's modulus)**. Pass the **elastic limit** and the material yields: it takes a permanent set and does not return. Pass the ultimate stress and it breaks. The whole of structural inspection lives in those three regions: elastic in service, yielded means damaged, and the margin between working stress and ultimate is the safety factor the designer built in.

**On the ramp:** a bent bracket that did not spring back has been past its elastic limit — it has yielded, and it is scrap or a repair scheme, never 'straighten and refit' on your own authority. And a bolt in a joint is a shear member: the manual's bolt choice assumes the load crosses the shank, not the threads — which is why grip length matters.

**Key terms:** *Stress* — The internal force per unit area developed in a material under load: load ÷ cross-sectional area, in pascals (N/m²). *Strain* — The deformation produced by stress: change in length ÷ original length, a pure ratio without units. *Tension* — Loading that pulls a member apart. *Compression* — Loading that pushes a member together; slender members fail by buckling. *Shear* — Loading that slides one part of a material across an adjacent part, as in a bolted joint. *Torsion* — Loading that twists a member about its own axis. *Hooke's law* — Within the elastic limit, strain is proportional to stress. *Modulus of elasticity* — The ratio of stress to strain in the elastic region; a measure of a material's stiffness (Young's modulus). *Elastic limit* — The stress beyond which a material takes a permanent set and no longer returns to its original shape.


---

## Lesson 2.4 — Pressure and Buoyancy in Liquids; Barometers

A liquid at rest pushes. **Pressure** is force per unit area — p = F ÷ A — and in a liquid it grows with depth: p = ρ × g × h, density times gravity times depth. The same pressure spreads equally in all directions (Pascal's principle), which is the whole of hydraulics in one sentence: pressure applied to an enclosed fluid is transmitted undiminished to every part of it, so a small piston's pressure becomes a large piston's force in proportion to area. The syllabus carries pressure here, inside statics, because a liquid at rest is a statics problem — and because **pressure and buoyancy in liquids (barometers)** is the official topic line.

**Buoyancy** is pressure's other face. A body immersed in a fluid experiences an upthrust equal to the **weight of the fluid it displaces** — Archimedes' principle. Displace more weight of fluid than your own and you float; less, and you sink; exactly your own, and you hang in balance. The principle weighs fuel (the hydrometer floats higher or lower by density), floats seaplanes, and explains why a component feels lighter in the cleaning bath — and why trapped air in a component being tested can add a dangerous, uncounted upthrust.

The **barometer** closes the lesson: an instrument that measures atmospheric pressure by balancing it against a column of liquid — mercury in the classic instrument, the column's height reading the pressure directly (about 760 mm at standard sea level). Its descendants are the aneroid capsule and the altimeter: an aircraft's altimeter is a barometer with an altitude scale, which is why it must be set to the local pressure to read truly. Pressure, depth and displaced weight — statics ends where the atmosphere begins.

**On the ramp:** a hydrometer in the fuel tester is Archimedes in your hand: it sinks until it has displaced its own weight of fuel, and where it stops tells you the density. And every altimeter check on the line is a barometer check — the instrument measures pressure and merely calls it height.

**Key terms:** *Pressure* — Force per unit area, p = F ÷ A, measured in pascals; in a liquid at depth h, p = ρ × g × h. *Pascal's principle* — Pressure applied to an enclosed fluid is transmitted equally and undiminished in all directions. *Buoyancy (upthrust)* — The upward force on an immersed body, equal to the weight of fluid displaced (Archimedes' principle). *Archimedes' principle* — A body immersed in a fluid experiences an upthrust equal to the weight of the fluid it displaces. *Barometer* — An instrument measuring atmospheric pressure by balancing it against a column of liquid or an aneroid capsule. *Hydrometer* — A floating instrument that measures a liquid's density by the depth at which it floats.

**Licence bridge:** this module and the next teach **sub-module 2.2.1, Statics**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 — level 2** (the B2L column follows the B values). The Module 2 examination, under Appendix II, is: **Category A — 32 multiple-choice questions in 40 minutes; Category B1 — 52 in 65 minutes; Category B2 — 52 in 65 minutes; Category B3 — 32 in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 2 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

---

## Module 2 Glossary

| Term | Meaning |
|---|---|
| Force | A push or a pull, defined by magnitude, direction and point of application; measured in newtons. |
| Vector | A quantity with both magnitude and direction, represented by an arrow; forces are vectors. |
| Resolution of forces | Replacing a force by equivalent component forces, usually at right angles; the component along a direction is F × cos θ. |
| Resultant | The single force equivalent to two or more forces combined, found by the parallelogram of forces. |
| Moment | The turning effect of a force about a point: force × perpendicular distance from the point to the line of action, in newton metres. |
| Couple | Two equal, opposite parallel forces separated by a distance, producing a pure turning effect with no resultant force. |
| Equilibrium | The state in which the resultant force and the resultant moment on a body are both zero, so it does not accelerate. |
| Centre of gravity (CG) | The point at which the whole weight of a body may be taken to act; the body balances about it in any orientation. |
| Weight | The force of gravity on a mass: W = m × g, in newtons. |
| Datum | The fixed reference point from which moments and CG positions are measured in weight-and-balance work. |
| Moment arm | The horizontal distance from the datum (or pivot) to the line of action of a weight or force. |
| Stress | The internal force per unit area developed in a material under load: load ÷ cross-sectional area, in pascals (N/m²). |
| Strain | The deformation produced by stress: change in length ÷ original length, a pure ratio without units. |
| Tension | Loading that pulls a member apart. |
| Compression | Loading that pushes a member together; slender members fail by buckling. |
| Shear | Loading that slides one part of a material across an adjacent part, as in a bolted joint. |
| Torsion | Loading that twists a member about its own axis. |
| Hooke's law | Within the elastic limit, strain is proportional to stress. |
| Modulus of elasticity | The ratio of stress to strain in the elastic region; a measure of a material's stiffness (Young's modulus). |
| Elastic limit | The stress beyond which a material takes a permanent set and no longer returns to its original shape. |
| Pressure | Force per unit area, p = F ÷ A, measured in pascals; in a liquid at depth h, p = ρ × g × h. |
| Pascal's principle | Pressure applied to an enclosed fluid is transmitted equally and undiminished in all directions. |
| Buoyancy (upthrust) | The upward force on an immersed body, equal to the weight of fluid displaced (Archimedes' principle). |
| Archimedes' principle | A body immersed in a fluid experiences an upthrust equal to the weight of the fluid it displaces. |
| Barometer | An instrument measuring atmospheric pressure by balancing it against a column of liquid or an aneroid capsule. |
| Hydrometer | A floating instrument that measures a liquid's density by the depth at which it floats. |
