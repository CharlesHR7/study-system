# EASA One · Module 1 — Module 07: 1.3 Geometry — Trigonometry and Coordinates

*Sub-module 1.3 closes with part (c): simple trigonometry — trigonometrical relationships, use of tables, and rectangular and polar coordinates. This is the mathematics of the inclined, the offset and the angled: rigging angles, sideslips, vector quantities and every situation where the quantity you need cannot be measured directly but can be reached through a triangle. Note the syllabus line: part (c) is not required of Category A — its official level is Level 2 for the B categories only.*

---

## Lesson 7.1 — Trigonometrical Relationships: Sine, Cosine and Tangent

Trigonometry begins in the **right-angled triangle**, whose sides take names from a chosen angle: the **hypotenuse**, opposite the right angle and always the longest side; the **opposite** side, facing the chosen angle; and the **adjacent** side, beside the chosen angle (and not the hypotenuse). The three **trigonometrical ratios** are defined as comparisons of these sides, and they depend only on the angle, never on the triangle's size — which is the whole power of the subject: **sine = opposite ÷ hypotenuse; cosine = adjacent ÷ hypotenuse; tangent = opposite ÷ adjacent**. The memory the trade uses is SOH–CAH–TOA, read straight off those definitions.

Three consequences follow immediately. First, sine and cosine can never exceed 1, because the opposite and adjacent are never longer than the hypotenuse — a calculated sine of 1.4 is an error announced by the mathematics itself. Second, the ratios of one angle are tied to the other acute angle: the sine of one is the cosine of the other, because the two acute angles are complementary and each swaps the roles of opposite and adjacent. Third, the tangent is the ratio of sine to cosine, tan = sin ÷ cos, and it is also the gradient of the angle's line — the bridge back to Module 6's graphs.

Certain angles carry exact, memorable values that the examination expects on sight: at 30°, sin = 0.5, cos ≈ 0.866, tan ≈ 0.577; at 45°, sin = cos ≈ 0.707, tan = 1; at 60°, sin ≈ 0.866, cos = 0.5, tan ≈ 1.732. These come from two triangles — half of an equilateral triangle, and half of a square — and reconstructing them from those triangles is the reliable way to recover a forgotten value.

**On the ramp:** name the sides from the angle you are using, every time, before reaching for a ratio. "Opposite" and "adjacent" belong to an angle, not to the triangle — choosing the other angle swaps them, and most trigonometry errors in the hangar are swapped sides, not wrong ratios.

**Key terms:** *Hypotenuse* — the side of a right-angled triangle opposite the right angle; the longest side. *Opposite side* — the side facing the chosen angle in a right-angled triangle. *Adjacent side* — the side beside the chosen angle, other than the hypotenuse. *Sine* — the ratio opposite ÷ hypotenuse for an angle. *Cosine* — the ratio adjacent ÷ hypotenuse for an angle. *Tangent* — the ratio opposite ÷ adjacent for an angle. *Trigonometrical ratio* — one of sine, cosine or tangent: a ratio of sides fixed by the angle alone.

---

## Lesson 7.2 — Pythagoras and the Right-Angled Triangle at Work

**Pythagoras' theorem** states that in a right-angled triangle the square on the hypotenuse equals the sum of the squares on the other two sides: **h² = a² + b²**. It finds the third side whenever two are known: sides 3 and 4 give h = √25 = 5 — the 3-4-5 triangle, the oldest checking device in building, and still the quickest way to test whether a corner is square or a diagonal is true. Rearranged, it finds a shorter side: a = √(h² − b²). It is also, read backwards, a test: if h² ≠ a² + b², the triangle is not right-angled, whatever it was assumed to be.

Combined with Lesson 7.1's ratios, Pythagoras makes the right-angled triangle a complete measuring instrument for anything that can be modelled as one — which, in maintenance, is a great deal. A control surface's deflection is specified as an angle but checked as a linear travel at a known radius from the hinge: travel = radius × tan(angle), or measured directly and the angle recovered. A component offset both along and across a datum has a true distance from the datum point given by Pythagoras: offsets of 300 mm and 400 mm are a distance of 500 mm, not 700. A jacking point's load path, a cable run's true length between pulleys at different heights, a drift angle's ground track — each is a right triangle waiting to be named.

The discipline is in the naming: sketch the triangle, mark the right angle, label the sides from the angle in use, and only then compute. Trigonometry done without the sketch is arithmetic done blind; the sketch is where swapped sides and impossible hypotenuses are caught.

**On the ramp:** when two perpendicular measurements describe one distance — along and across, up and along — the true distance is Pythagoras, never the sum. Sketch the triangle on the work card before you calculate; the sketch is the cheapest inspection in this module.

**Key terms:** *Pythagoras' theorem* — in a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides. *3-4-5 triangle* — the right-angled triangle with sides in the ratio 3:4:5, used to test squareness. *Deflection* — the angular or linear movement of a control surface from its neutral position. *Datum* — a fixed reference point or plane from which measurements are taken.

---

## Lesson 7.3 — Using Tables and Calculators: Values, Inverses and Angles

Before calculators, the ratios were read from **trigonometrical tables**: for each angle, the sine, cosine and tangent tabulated to four figures, with intermediate values found by interpolation between tabulated degrees and minutes — the same interpolation skill as Module 6, applied to a table instead of a graph. The syllabus keeps the use of tables because the discipline survives the instrument: a table forces you to know which ratio you need, to read the column that carries it, and to notice when a value is impossible. The calculator does the arithmetic; it does not do any of that thinking.

The calculator's own discipline is the **mode**: degrees or radians, and for this syllabus always **degrees** — a calculator left in radian mode returns confident, wrong values for every angle, and the error is invisible in the digits. The second discipline is the **inverse functions**: given a ratio, recover the angle. If sin θ = 0.5, then θ = sin⁻¹(0.5) = 30°; the inverse keys (sin⁻¹, cos⁻¹, tan⁻¹, often marked arcsin or INV) run the ratios backwards, from side-comparison to angle. With ratios, inverses and Pythagoras, every problem of this module is one of three shapes: given an angle and a side, find a side (multiply by the ratio); given two sides, find a side (Pythagoras); given two sides, find an angle (form the ratio, apply the inverse).

Angles themselves are subdivided in **degrees, minutes and seconds**: 1° = 60′, 1′ = 60″, so 12.5° is 12°30′ — and converting a decimal angle to minutes (multiply the fraction by 60) is the small conversion the tables and older rigging charts demand. However the value is obtained, it ends with the same check as everywhere in this course: is the angle plausible for the physical thing — a rigging angle of 87° where 8.7° was expected is a decimal point announcing itself.

**On the ramp:** check the calculator's mode the way you check a torque wrench's setting — before the work, not after the result looks strange. DEG on the display is part of the tool's calibration for this job.

**Key terms:** *Trigonometrical tables* — tabulated values of sine, cosine and tangent against angle, read with interpolation. *Inverse function* — the operation that recovers an angle from its ratio: sin⁻¹, cos⁻¹, tan⁻¹. *Degree mode* — the calculator setting in which angles are entered and returned in degrees. *Minute (angle)* — one sixtieth of a degree; a second is one sixtieth of a minute. *Radian* — an alternative unit of angle; not the unit of this syllabus's tables and charts.

---

## Lesson 7.4 — Rectangular and Polar Coordinates

A point in a plane can be fixed in two dialects. **Rectangular (Cartesian) coordinates** give its distances along two perpendicular axes: (x, y) — so far along, so far up. **Polar coordinates** give its distance from the origin and its angle from a reference axis: (r, θ) — how far, in which direction. Neither is more true; they suit different work. Rectangular coordinates suit grids, graphs and station systems — the aircraft's own station, waterline and buttock-line references are rectangular thinking. Polar coordinates suit rotation, direction and anything that naturally arrives as a magnitude at an angle: a wind, a vector force, a radar plot, a vibration reading's amplitude and phase.

Converting between them is this module's trigonometry, applied once more. From polar to rectangular: **x = r cos θ, y = r sin θ** — the adjacent and opposite of the triangle whose hypotenuse is r. From rectangular to polar: **r = √(x² + y²)** by Pythagoras, and **θ = tan⁻¹(y ÷ x)** by the inverse tangent — with the quadrant checked on the sketch, because the inverse tangent alone cannot distinguish a point up-right from its mirror down-left, and the sign of x and y decides which quarter of the plane the point truly occupies.

The deeper point is that a **vector** — a quantity with magnitude and direction — is a polar quantity that calculations often need in rectangular dress: resolve it into components (r cos θ, r sin θ), add the components axis by axis, and rebuild the resultant's magnitude and direction at the end. Wind components for a take-off calculation, force components on an inclined jack, the headwind and crosswind split of a reported wind — all are this lesson: one quantity, two dialects, and the triangle translating between them.

**On the ramp:** when a quantity arrives as "so much, at such an angle" — a wind, a force, a vibration — resolve it into along-and-across components before you combine it with anything. Quantities at angles are never added as bare numbers; only their components add.

**Key terms:** *Rectangular coordinates* — a point's position given as distances (x, y) along two perpendicular axes. *Polar coordinates* — a point's position given as a distance r from the origin and an angle θ from a reference axis. *Origin* — the point (0, 0) from which coordinates are measured. *Vector* — a quantity with both magnitude and direction. *Component* — the part of a vector acting along one axis, found by resolving. *Quadrant* — one of the four quarters of the coordinate plane, fixed by the signs of x and y.

**Licence bridge:** this module completes sub-module **1.3(c), Geometry — Trigonometry**, of Appendix I to Part-66, whose official levels are: **Category A — not required (—); Category B1, B2, B2L and B3 — Level 2** (the Module 1 table carries a single B column). The topics are those of AMC1 to Appendix I: simple trigonometry — trigonometrical relationships, use of tables and rectangular and polar coordinates. The Module 1 examination, under Appendix II to Part-66, is: **Category A — 16 multiple-choice questions in 20 minutes; Category B1 — 32 in 40 minutes; Category B2 — 32 in 40 minutes; Category B3 — 32 in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 1 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 7 Glossary

| Term | Meaning |
|---|---|
| Hypotenuse | The side of a right-angled triangle opposite the right angle; the longest side |
| Opposite side | The side facing the chosen angle in a right-angled triangle |
| Adjacent side | The side beside the chosen angle, other than the hypotenuse |
| Sine | The ratio opposite ÷ hypotenuse for an angle |
| Cosine | The ratio adjacent ÷ hypotenuse for an angle |
| Tangent | The ratio opposite ÷ adjacent for an angle |
| Pythagoras' theorem | In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides |
| Inverse function | The operation that recovers an angle from its ratio: sin⁻¹, cos⁻¹, tan⁻¹ |
| Degree mode | The calculator setting in which angles are entered and returned in degrees |
| Minute (angle) | One sixtieth of a degree |
| Rectangular coordinates | A point's position given as distances (x, y) along two perpendicular axes |
| Polar coordinates | A point's position given as a distance r and an angle θ |
| Origin | The point (0, 0) from which coordinates are measured |
| Vector | A quantity with both magnitude and direction |
| Component | The part of a vector acting along one axis |
| Quadrant | One of the four quarters of the coordinate plane, fixed by the signs of x and y |
