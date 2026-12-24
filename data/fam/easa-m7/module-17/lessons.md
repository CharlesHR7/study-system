# EASA One · Module 7 — Module 17: 7.16 Aircraft Weight and Balance

*Sub-module 7.16 is the arithmetic of airworthiness: an aircraft can be structurally perfect, fully serviced and correctly loaded by weight, and still be unflyable because its centre of gravity sits outside the limits the type was certificated within. The syllabus divides the subject in two: (a) the calculation of centre of gravity and balance limits, using the relevant documents, and (b) the preparation of the aircraft for weighing and the weighing itself.*

---

## Lesson 17.1 — Centre of Gravity: The Documents and the Calculation

Every weight and balance calculation is built from three quantities, and the student who masters them owns the whole subject. **Weight** is the easy one — what the item or the aircraft weighs. The **arm** is the item's distance from a fixed reference plane called the **datum**, a plane chosen by the manufacturer, often at or ahead of the nose, from which every station on the aircraft is measured. The **moment** is the product of the two: weight multiplied by arm, the item's tendency to rotate the aircraft about its balance point, expressed in kilogram-metres or pound-inches according to the type's documents.


<img src="/figures/originals/alavanca-fig2-1-easa-m7-17-1.jpg" alt="Weight and balance on the lever: arm, moment and datum — 100 lb at −50 in balances 200 lb at +25 in" width="720" loading="lazy" decoding="async">

*Figure — Weight and balance on the lever: arm, moment and datum — 100 lb at −50 in balances 200 lb at +25 in — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 2-1 (U.S. Government work, public domain).*

<img src="/figures/originals/formula-cg-fig3-7-easa-m7-17-1.jpg" alt="The CG computation worked end to end: CG = total moment ÷ total weight = 65,756 ÷ 2,006 = 32.8 in behind the datum" width="720" loading="lazy" decoding="async">

*Figure — The CG computation worked end to end: CG = total moment ÷ total weight = 65,756 ÷ 2,006 = 32.8 in behind the datum — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 3-7 (U.S. Government work, public domain).*


The **centre of gravity** is where those moments balance: the single point at which the aircraft's whole weight can be considered to act. Its position is found by the calculation that this sub-module exists to teach: **add the moments of everything on board, and divide the total moment by the total weight**. The result is an arm — the CG's distance from the datum — which is then compared with the limits for the aircraft's weight. On many types the position is also expressed as a **percentage of the mean aerodynamic chord**, the CG's location along the wing's chord expressed against the chord's length, because the aerodynamic behaviour that the limits protect is tied to the wing.

None of this arithmetic is free-standing. It is done **from the relevant documents, and only from them**: the aircraft flight manual carries the certificated limits, the loading instructions and the data for variable loads; the **weight schedule** carries this individual aircraft's basic weight and CG; the load and trim documentation applies the two together for a specific flight. The technician's skill is not inventing numbers but knowing which document owns which figure — limits from the flight manual, the aircraft's own state from its weight schedule, the flight's loading from the load sheet — and refusing to mix sources.

Two habits separate competent balance work from dangerous arithmetic. The first is **sign and unit discipline**: items ahead of the datum on some types carry negative arms, fuel and loads are entered in the units the documents use, and a moment total is only as honest as its smallest entry. The second is remembering what the calculation is for. The CG figure is not an exam answer; it is the position around which the aircraft will actually rotate in the air, and the pilots will feel every error in it through the controls.

**On the ramp:** before you trust any balance calculation, ask which document each number came from. A correct calculation built on the wrong aircraft's weight schedule is still a wrong answer — and it looks exactly like a right one.

**Key terms:** *Datum* — the manufacturer's fixed reference plane from which all arms (stations) on the aircraft are measured. *Arm* — the distance of an item from the datum, used to calculate its moment. *Moment* — weight multiplied by arm; the item's turning effect about the centre of gravity. *Centre of gravity* — the point at which the aircraft's total weight is considered to act, found by dividing total moment by total weight. *Mean aerodynamic chord* — the chord of an equivalent rectangular wing; CG position is often expressed as a percentage of it.

---

## Lesson 17.2 — Balance Limits and the Weight Schedule

The centre of gravity is not free to wander. For every aircraft there is a **certificated envelope**: at any given weight, the CG must lie between a **forward limit** and an **aft limit**, and those limits can themselves vary with weight, which is why they are drawn as an envelope rather than quoted as two numbers. The forward limit protects controllability and loads: too far forward, the elevator may lack the authority to raise the nose at low speed, stick forces grow heavy, and the nose gear carries loads it was not meant to bear on the ground. The **aft limit protects stability**: as the CG moves aft the aircraft's natural tendency to return to its trimmed state weakens, until beyond the limit the aircraft may be unstable and unable to recover from a stall. Neither limit is advisory. An aircraft loaded within its maximum weight but outside its CG envelope is **not in a condition for safe flight**, and no signature can make it so.


<img src="/figures/originals/envelope-cg-fig5-8-easa-m7-17-2.jpg" alt="The CG moment envelope: the loaded weight against the moment, inside the takeoff and landing limits" width="720" loading="lazy" decoding="async">

*Figure — The CG moment envelope: the loaded weight against the moment, inside the takeoff and landing limits — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 5-8 (U.S. Government work, public domain).*


Against those limits stands the aircraft's own starting point, recorded in its **weight schedule** — the document that states this individual aircraft's **basic weight** (the aircraft in its defined basic state, including unusable fuel, operating fluids and the basic equipment), the CG position that goes with it, and the equipment included in that state. Every loading calculation begins from the weight schedule's figures. That is why the schedule is a living document: **fit or remove equipment, repaint, repair structure, and the basic weight and CG change** — and the schedule must be amended, by calculation from the known weights and arms of the change or, when the change is large or its data uncertain, by reweighing the aircraft.

The maintainer meets this sub-module most often at exactly that point: a modification or repair is complete, and someone must answer for its effect on weight and balance. The discipline is threefold. **Weigh or account for everything fitted and everything removed** — the old unit coming off counts as surely as the new one going on. **Use the arms from the type's documents**, not from a tape measure held hopefully against the airframe. And **record the change in the weight schedule at the time**, so that the next calculation — perhaps years later, by a stranger — starts from the truth. Ballast, where it is fitted to correct the CG, obeys the same rules: weighed, secured against movement, identified, and recorded, because unrecorded ballast is simply an error waiting for an audience.

**On the ramp:** treat every equipment change as a weight and balance event, however small the box looks. A fleet of "negligible" unrecorded changes is how a weight schedule quietly becomes fiction — and every load sheet built on it inherits the lie.

**Key terms:** *Weight schedule* — the document recording an individual aircraft's basic weight, its CG position and the equipment included in that state; amended whenever the state changes. *CG envelope* — the region of permitted centre-of-gravity positions across the weight range, bounded by the forward and aft limits. *Forward limit* — the most forward permitted CG; beyond it, elevator authority, stick forces and nose-gear loads become unacceptable. *Aft limit* — the most rearward permitted CG; beyond it, longitudinal stability is insufficient and stall recovery may be impossible. *Ballast* — weight fitted to bring the CG within limits; it must be weighed, secured, identified and recorded.

---

## Lesson 17.3 — Preparing the Aircraft for Weighing

A weighing is a measurement, and like every measurement in this trade it is decided before it begins — by the preparation. The purpose is fixed: to establish the aircraft's **basic weight and the CG that belongs to it**, in the defined state the weight schedule describes. Everything in this lesson exists to make the number on the scales be that aircraft, in that state, and nothing else.

The aircraft is first brought to its **weighing configuration**. The equipment state is checked against the equipment list: items of basic equipment fitted, non-basic items removed, so that what is weighed is the defined aircraft and not the accumulation of a season's flying. Fluids are brought to their specified states — the state the procedure and the weight schedule define. Fuel is normally **drained down to the unusable quantity**, the fuel that cannot be fed to the engines and which therefore belongs to the basic weight; engine oil and other operating fluids are at their specified levels, with **drainable oil** — the oil that can be drained from the system — treated as the data directs. The exact states are taken from the manufacturer's weighing procedure for the type, never from habit, because two types that look alike can define their basic states differently.

The aircraft itself is then prepared as an instrument. It is **cleaned** — accumulated dirt, ice, water in bilges and forgotten freight are all weight that is not the aircraft's defined weight. It is positioned in a **closed hangar with ventilation off**, because moving air over the wings generates real lift and drag loads and the readings wander with every gust and door opening; a weighing in a draught is a weighing of the weather. The **levelling means** specified for the type — spirit-level references, plumb arrangements or electronic levels at defined points — are set up so the aircraft can be brought to its reference attitude. The weighing equipment is verified: scales or load cells **calibrated and in date**, of capacity suited to the reactions they will carry, and the **tare** identified — every chock, adaptor or piece of equipment that will sit on a scale with the aircraft and must later be deducted.

Finally, the paperwork is prepared with the same care as the aircraft: the weighing report form, the current equipment list, and the previous weight schedule, so that discrepancies between what the list says and what the aircraft shows are caught **before** the readings, while they can still be corrected, rather than after, when they can only be explained.

**On the ramp:** if the preparation is interrupted or the configuration is disturbed — a panel opened, equipment refitted, fuel uplifted "just for an hour" — the weighing has not been paused, it has been invalidated. Re-establish the defined state and start the checks again.

**Key terms:** *Weighing configuration* — the defined equipment and fluid state in which the aircraft is weighed, matching the state its weight schedule describes. *Unusable fuel* — the fuel that cannot be fed to the engines under normal operating conditions; it forms part of the aircraft's basic weight. *Drainable oil* — the oil that can be drained from an engine or system; its treatment in the basic weight follows the type's weighing procedure. *Levelling* — bringing the aircraft to its reference attitude using the levelling means specified for the type, so the CG calculation's geometry holds. *Equipment list* — the inventory of items included in the aircraft's basic weight state, checked item by item before weighing.

---

## Lesson 17.4 — The Weighing Itself

With the aircraft prepared, the weighing is an exercise in **measuring reactions and doing honest arithmetic**. Two methods dominate. In **platform weighing**, the aircraft is towed or taxied onto scales under each wheel, the simplest arrangement where the gear layout and scale capacity allow it. In **jack weighing**, the aircraft is raised on its jacking points with **load cells** interposed at the jacks, reading each reaction directly — the method that suits aircraft whose weight or geometry defeats platform scales. Whichever is used, the principle is identical: **every reaction point is measured**, the tare at each point is deducted, and the sum of the net reactions is the aircraft's weight in its prepared state.

Attitude is the silent partner in every reading. The aircraft is brought to its **reference attitude** with the levelling means before readings are taken, because the CG calculation converts reactions into a CG position using the geometry of the level aircraft — the known arms of the gear or jacking points from the datum. Weigh a nose-high aircraft and the arithmetic will faithfully compute the CG of a nose-high aircraft, which is not the aircraft anyone flies. Readings are taken carefully and, good practice, **repeated**: the aircraft is lowered and re-weighed or the readings re-checked, because a weighing that cannot repeat itself has measured an accident of the moment, not the aircraft.

The calculation then follows Lesson 17.1 exactly. Each reaction, multiplied by its arm, gives its moment; the moments are summed; **total moment divided by total weight gives the CG arm**, converted where the type requires it into a percentage of the mean aerodynamic chord. The result is checked for sanity before it is believed — against the previous weight schedule, against the expected effect of any modifications since, and against the simple question of whether an aircraft that looks like this one can honestly weigh that much and balance there. A surprising result is not corrected to match expectations; it is **investigated**, because the surprise is either a discovery about the aircraft or an error in the weighing, and both matter.

The weighing closes in the records, which is where its whole value lives. The **weighing report** preserves the readings, the tare, the equipment state and the calculation; the **weight schedule is amended** to the new basic weight and CG, superseding the old figures; and the aircraft's records show when it was weighed, by whom, and with what result. From that moment, every load sheet drawn for the aircraft stands on the new numbers. A weighing left in a notebook, however accurate, has changed nothing.

**On the ramp:** never leave a weighing with a single set of readings you have not cross-checked. Repeat the measurement, sanity-check the result against the old schedule, and if the two disagree, find out why before the aircraft flies — the disagreement is information, and it is free.

**Key terms:** *Load cell* — a calibrated transducer, placed at a jack or under a wheel, that measures the reaction (weight) at that point. *Jack-point weighing* — weighing an aircraft raised on its jacking points with load cells interposed at the jacks. *Platform scale* — a scale set under a wheel to measure that gear's reaction directly. *Reaction* — the portion of the aircraft's weight carried at one weighing point; the net reactions sum to the aircraft's weight. *Weighing report* — the record of a weighing: readings, tare, equipment state and the calculation producing the new basic weight and CG.

**Licence bridge:** sub-module 7.16 is split by part. Part (a), the centre-of-gravity calculation, is set at **Level 2 for B1, B3 and B2/B2L, and is not required for Category A**. Part (b), preparation for weighing and the weighing itself, is set at **Level 2 for B1 and B3 only**. It sits inside the Module 7 examination, which Appendix II to Part-66 sets at **76 multiple-choice questions in 95 minutes for Category A, 80 in 100 minutes for B1, 60 in 75 minutes for B2 and 80 in 100 minutes for B3, with a pass mark of 75 percent — plus two essay questions of 20 minutes each**, Module 7 being the only Part-66 module that kept essay questions. The Module 7 question bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 17 Glossary

| Term | Meaning |
|---|---|
| Datum | The manufacturer's fixed reference plane from which all arms are measured |
| Arm | The distance of an item from the datum |
| Moment | Weight multiplied by arm; an item's turning effect about the CG |
| Centre of gravity | The point where the aircraft's total weight is considered to act: total moment ÷ total weight |
| Mean aerodynamic chord | The reference chord against which CG position is expressed as a percentage |
| Basic weight | The weight of the aircraft in its defined basic state, including unusable fuel and operating fluids |
| Weight schedule | The document recording an individual aircraft's basic weight, CG and equipment state |
| CG envelope | The permitted region of CG positions across the weight range |
| Forward limit | The most forward permitted CG, protecting elevator authority and nose-gear loads |
| Aft limit | The most rearward permitted CG, protecting longitudinal stability and stall recovery |
| Ballast | Weight fitted to bring the CG within limits; weighed, secured and recorded |
| Unusable fuel | Fuel that cannot be fed to the engines; part of the basic weight |
| Tare | Non-aircraft weight on the scales during weighing, deducted from the readings |
| Load cell | A calibrated transducer measuring the reaction at a jack or wheel |
| Weighing report | The record of readings, tare, state and calculation from a weighing |

<img src="/figures/originals/airplane-on-fig6-20-easa-m7-17-4.jpg" alt="Airplane on jacks with load cells in use" width="720" loading="lazy" decoding="async">

*Figure — Airplane on jacks with load cells in use — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 6-20 (U.S. Government work, public domain).*

<img src="/figures/originals/load-cell-fig3-3-easa-m7-17-4.jpg" alt="Load cell scales" width="720" loading="lazy" decoding="async">

*Figure — Load cell scales — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 3-3 (U.S. Government work, public domain).*
