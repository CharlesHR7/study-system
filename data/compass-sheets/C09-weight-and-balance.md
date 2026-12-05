# C09 — Weight & Balance: Method, Weighing & Calculation

**Compass sheet · Layer 1 (Universal Technical Core) · Class B**
**Status:** PRODUCTION — Wave 4, 1 Dec 2026.
**Language:** English only (owner's simplification, 1 Dec 2026 — sheet production is EN; existing live trilingual Compass content is untouched).

**Fonte workbook (mandatory field):** FAA-H-8083-30B, *Aviation Maintenance Technician Handbook — General* (2023) — **Chapter 6, "Aircraft Weight & Balance"** (printed pp. 6-1–6-31), read in full for this production. **Support source:** FAA-H-8083-25C, *Pilot's Handbook of Aeronautical Knowledge* (PHAK), **Chapter 10, "Weight and Balance"** — pilot-side framing only, used where marked; it never overrides the workbook.
**Curricular anchors:** TC TP 14038E, Standard Practices (Licence M), Topic 5.0 "Weight and Balance" (subtopics 5.1 C of G design limits and range · 5.2 Weighing procedures and calculations, per the AME bank's TP topic structure) · FAA AMT-General (ACS FAA-S-ACS-1) · ANAC MMA Básico BAS.12.

**Agency badges (badge rule — scope AND depth demonstrated):**
- **TC — BADGE.** TP 14038E 5.0 scope (5.1 limits/range; 5.2 weighing procedures and calculations) maps onto the internal subjects of 30B Ch. 6 (§1 below); depth C (calculation) confirmed against the AME SP 5.0 and S SP 6.0 banks — the items demand full derivations from stated givens, and so does this sheet.
- **FAA — BADGE.** 30B is the FAA's own AMT-General workbook; its Ch. 6 is the reference text behind the General exam's weight-and-balance knowledge. Depth C.
- **ANAC — BADGE.** Básico BAS.12 weight-and-balance subjects are covered by the same internal subjects; PT-BR terminology and metric worked twins are produced in D-ANAC02 and are not repeated here. Depth C.
- **EASA — NO BADGE (reference only).** Part-66 Appendix I not yet imported; depth L2 provisional **[VERIFY]**. This sheet may be read as reference for EASA study; no EASA exam coverage is claimed.

> **Read the original:** FAA-H-8083-30B, Chapter 6 — available in the Library. This sheet is a study aid and an index into the handbook; it does not replace reading it. (Owner's Law 2 — non-substitution.)

**Presentation contract:** each numbered group in §4 is one click-to-expand unit; this sheet opens as the §1 topic map, never as one long page.

**Owner's pedagogical principle (recorded 1 Dec 2026) — applied in full:** weight-and-balance mathematics is the candidate's obligation. This sheet *teaches* the method completely, with worked examples that show every step of the derivation (the flashcard/explanation layer). It does not water the calculation down: the same full derivation from stated givens is what the exam items demand, and §4's worked examples are written to that standard.

---

## 1. Topic map

Official scope (TP 14038E 5.0), observed frequency (Hangar 101 AME bank — SP 5.0 set, 15 questions, and S SP 6.0 set, 10 questions, confronted against 30B Ch. 6 in this wave; see `confronto-weight-balance.md`) and study priority (house editorial judgement) are kept separate, per the terminology discipline. Depth: **C** = calculation dominant (R recognition / A application where noted). EASA depth is provisional **[VERIFY]** throughout.

| Subtopic (workbook subjects grouped under the TC anchor) | Internal subjects (from the workbook) | TC | FAA | ANAC | EASA* | Status | In the AME bank |
|---|---|---|---|---|---|---|---|
| **5.1 The datum framework** | Datum; arm and its algebraic sign; station (PHAK support); moment and the sign rules for added/removed weight (Ch. 6, Terminology) | C | C | C | L2 | In curriculum · directly assessed | SP-050-001, 002, 007 · ST-060-001, 002, 003 |
| **5.1 Centre of gravity and its range** | CG definition; CG range; EWCG range; operating CG range; CG envelope; why balance matters — stability, controllability, efficiency (Ch. 6, Terminology + CG Range sections) | C/A | C/A | C/A | L2 | In curriculum · directly assessed | SP-050-003, 004 · AF-110-005 (C13 primary) |
| **5.1 The weights of the aircraft** | Maximum weight and its variants (ramp, takeoff, landing, zero fuel); empty weight (basic / licensed / standard); EWCG; useful load; payload; minimum fuel; standard weights (Ch. 6, Terminology) | C | C | C | L2 | In curriculum · directly assessed | SP-050-005, 010, 011 |
| **5.2 Preparing the aircraft and weighing it** | Weighing requirements and when reweighing is due; scales (platform, top-of-jack load cells); leveling; plumb bob, spirit level, hydrometer; fuel and oil conditions for weighing; tare; weighing points; jacking safety (Ch. 6, Requirements + Procedures) | R/C | R/C | R/C | L2 | In curriculum · directly assessed | SP-050-009 · ST-060-006, 007 |
| **5.2 Finding the EWCG** | CG = total moment ÷ total weight (the plank proof); the weighing chart; the four EWCG formulas (nosewheel/tailwheel × datum forward/aft) with worked examples (Ch. 6, Procedures + EWCG Formulas) | C | C | C | L2 | In curriculum · directly assessed | SP-050-008 |
| **5.2 Loading the aircraft for flight** | The four-column loading chart; loaded weight and CG against the limits; correcting an out-of-limits load (Ch. 6, Loading an Aircraft for Flight) | C/A | C/A | C/A | L2 | In curriculum · indirect (method inside 5.2 items) | method behind SP-050-012, 013 |
| **5.2 Adverse-loaded CG checks** | Forward and aft extreme-condition checks; minimum fuel rule (METO hp ÷ 2); adjustable seats at their adverse positions (Ch. 6, Adverse-Loaded CG Checks) | C/A | C/A | C/A | L2 | In curriculum · method assessed | method behind SP-050-012 |
| **5.2 Equipment change, alteration and ballast** | Signed weight/moment bookkeeping after a change; new EW and EWCG by calculation; temporary ballast formula; permanent ballast formula and placard (Ch. 6, Equipment Change + Use of Ballast) | C | C | C | L2 | In curriculum · directly assessed | SP-050-013, 014 · ST-060-005, 008, 009, 010 |
| **5.2 Graphs, envelopes and %MAC** | Loading graph and moment index; CG envelope plot; mean aerodynamic chord; CG in %MAC and back to inches (Ch. 6, Loading Graphs + MAC) | C | C | C | L2 | In curriculum · directly assessed | SP-050-015 |
| **5.2 Other categories** | Helicopter W&B (longitudinal **and** lateral CG, butt line); weight-shift and powered parachutes; large airplanes and built-in electronic weighing (Ch. 6, closing sections) | R | R | R | L2 | In curriculum · recognition depth | — (depth in A08 / R-TC05) |
| **Negligible change (PHAK support)** | Negligible weight change by empty-weight class; negligible CG change as %MAC — printed in PHAK Ch. 10 quoting AC 43.13-1; **not treated in 30B Ch. 6** (see §7, Flag F-1) | R | R | R | L2 | In curriculum · directly assessed | SP-050-006 · ST-060-004 |

**Study priority (house judgement, labelled as such):** the datum framework and the EWCG computation first — every other calculation in the topic is those two ideas repeated; equipment-change bookkeeping next, because it is the calculation a working technician actually signs; adverse checks and ballast after that; graphs/%MAC last — one method each, quickly learned once the chart method is automatic.

---

## 2. Key concepts

Concept-library entries. C09 **references** CON-MOMENT and CON-ARM from C01 (defined there, not redefined here) and **introduces** the 14 concepts below (net-new to the library). Each term is defined where it is introduced, in plain language.

- **CON-MOMENT** *(from C01 — referenced)*. The turning effect of a force about a point: moment = force × arm. In this sheet the force is always a weight, so moment = weight × arm, in inch-pounds.
- **CON-ARM** *(from C01 — referenced)*. The perpendicular distance from the pivot (or the datum) to the line of action of the force. In weight-and-balance work the arm is measured from the datum, in inches, with a sign (§3).
- **CON-DATUM — Datum.** An imaginary vertical plane from which all horizontal measurements are taken for balance purposes, with the aircraft in level flight attitude. The manufacturer chooses it — often the nose, the leading edge of the wing, or a stated distance ahead of a known point — and its location is published in the Aircraft Specifications or TCDS.
- **CON-CG — Centre of gravity (CG).** The point at which all the weight of the aircraft is concentrated and balanced: the point where the nose-heavy and tail-heavy moments are exactly equal. Suspended from that point, the aircraft would show no tendency to rotate nose-up or nose-down.
- **CON-CGRANGE — CG range.** The distance between the forward CG limit and the aft CG limit published for the aircraft. The loaded CG must fall inside this range; on many aircraft the forward limit moves aft as weight increases, so the range narrows at high weights.
- **CON-EMPTYWEIGHT — Empty weight.** The weight of the aircraft with all operating equipment that has a fixed location and is actually installed: airframe, powerplant, required and optional equipment, fixed ballast, hydraulic fluid, and residual (undrainable) fuel and oil. *Basic* empty weight includes the full engine oil capacity (the usual case for aircraft certificated after 1978); *licensed* empty weight includes only residual oil (pre-1978 usage); *standard* empty weight is the manufacturer's value without optional equipment.
- **CON-EWCG — Empty weight centre of gravity (EWCG).** The point at which the aircraft balances in the empty weight condition. Together with the empty weight it is the starting point of every other weight-and-balance calculation — loading, equipment change, adverse check — and it is recorded in the aircraft's weight and balance report.
- **CON-USEFULLOAD — Useful load.** Maximum allowable gross weight minus empty weight. It is everything the aircraft can carry for flight: fuel and other fluids not in the empty weight, pilot, crew, passengers and baggage.
- **CON-PAYLOAD — Payload.** The useful load without the fuel: occupants, cargo and baggage only.
- **CON-MAXWEIGHTS — The maximum weights.** *Maximum weight* is the maximum authorised weight of the aircraft and its contents (Specifications/TCDS). Its variants: **ramp (taxi) weight** — the heaviest the aircraft may be on the ground; **takeoff weight** — the heaviest at the start of the takeoff roll (ramp minus taxi fuel); **landing weight** — the heaviest at landing; **zero fuel weight** — the heaviest the aircraft may be loaded with no usable fuel aboard; any weight above it must be fuel.
- **CON-MINFUEL — Minimum fuel.** The fuel that must be counted in an adverse-loaded CG check when a tank sits on the "leave empty" side of the limit being tested: the amount needed for 30 minutes of flight at maximum continuous power — for a piston engine, METO horsepower ÷ 2, in pounds.
- **CON-TARE — Tare weight.** Extra weight that is on the scales during weighing but is not part of the aircraft — chocks, blocks, a jack used to raise a tail, gear locks. It is measured and **subtracted** from the scale readings.
- **CON-BALLAST — Ballast.** Weight carried or installed for one purpose: to move the CG to a desired place. *Temporary* ballast (marked bags or bars, secured against shifting, counted in the loaded calculation, removed before weighing) corrects a loading condition. *Permanent* ballast (usually lead blocks painted red and marked "Permanent Ballast — Do Not Remove") corrects the empty-weight CG after a repair or alteration; it becomes part of the empty weight and reduces the useful load. In both cases it is placed as far forward or aft as practical, so the least weight gives the greatest moment.
- **CON-MAC — Mean aerodynamic chord (MAC) and %MAC.** The average chord length of a tapered, swept wing. On larger aircraft the CG is located as a percentage of the MAC: %MAC = (CG − LEMAC) ÷ MAC × 100, where LEMAC is the arm of the MAC's leading edge. The same position converts back: CG in inches = (%MAC ÷ 100 × MAC) + LEMAC.
- **CON-MOMENTINDEX — Moment index.** A moment divided by a constant (100, 1,000 or 10,000) to keep the numbers small and manageable — the form in which moments are plotted on loading graphs and CG envelopes. (PHAK support definition; 30B uses the moment/1,000 form on its envelope plots.)
- **CON-ADVERSE — Adverse-loaded CG check.** A deliberate worst-case calculation, done after a repair or alteration that changes weight and balance, to prove that no legal loading can put the CG outside its limits: for the forward check, everything ahead of the forward limit is loaded to maximum and everything behind it left empty (minimum fuel excepted); for the aft check, the mirror image.

---

## 3. Formulas & relations

The full calculation kit of the topic. Every relation below is printed in, or is the printed method of, 30B Ch. 6; the worked derivations are in §4.

| Quantity | Relation | Units | Conditions of application | Aeronautical application | Typical error |
|---|---|---|---|---|---|
| Moment of an item | moment = weight × arm | in-lb | Arm signed: + aft of datum, − forward of datum | Every W&B chart line | Dropping the sign of a forward item |
| Moment sign — weight added | added aft → + · added forward → − | in-lb | Sign of moment = product of the signs of weight (+) and arm | Equipment installations | Signing the moment by the arm alone when weight is removed |
| Moment sign — weight removed | removed aft → − · removed forward → + | in-lb | Removed weight carries a − sign; (−) × (−) = + | Equipment removals | Making every removal a negative moment |
| Centre of gravity | CG = total moment ÷ total weight | in (an arm) | Sum every item's weight and signed moment first; the arm column itself is never totalled — its total *is* the CG | Weighing, loading, change calculations | Averaging the arms instead of weighting them by weight |
| Useful load | useful load = maximum gross weight − empty weight | lb | Use the maximum for the category being flown (normal vs. utility can differ) | Loading planning | Using the takeoff weight of the wrong category |
| Standard weights | avgas 6.0 · turbine fuel 6.7 · oil 7.5 · water 8.35 lb/gal · crew/passengers 170 lb each | lb/gal, lb | Only when the actual weight is not known; fuel weight per gallon should be checked with a hydrometer when fuel is aboard for weighing | All hand calculations | Using the avgas figure for turbine fuel (see §7, Note N-1) |
| Net weight at a scale | net = scale reading − tare | lb | Tare measured at each weighing point separately | Weighing | Adding tare, or deducting it twice |
| EWCG — nosewheel, datum forward of mains | CG = D − (F × L ÷ W) | in | F = nosewheel net weight, L = nose-to-main distance, D = datum-to-main distance, W = total net weight | Weighing a tricycle-gear aircraft | Using the wrong formula of the four — the datum position decides |
| EWCG — nosewheel, datum aft of mains | CG = −(D + (F × L ÷ W)) | in | Result is negative: the CG is forward of this datum | Same aircraft, datum at the wing trailing edge | Reporting the value without its sign |
| EWCG — tailwheel, datum forward of mains | CG = D + (R × L ÷ W) | in | R = tailwheel net weight | Weighing a tailwheel aircraft | Using F (nosewheel) in a tailwheel formula |
| EWCG — tailwheel, datum aft of mains | CG = −D + (R × L ÷ W) | in | D carries its sign from the datum position | Same aircraft, aft datum | Dropping the leading minus |
| CG shift when a weight is moved | shift = weight moved × distance moved ÷ total weight | in | Direction follows the move: weight moved aft moves the CG aft | Correcting a loaded CG | Dividing by the weight *after* an addition instead of the total that applies |
| New CG after a change | new CG = new total moment ÷ new total weight | in | Add or subtract **both** the weight and its signed moment, then divide | Equipment change, repair, alteration | Dividing the new moment by the *old* weight |
| Minimum fuel (piston) | minimum fuel (lb) = METO hp ÷ 2 | lb | = 1/12 gal per METO hp × 6 lb/gal; turbine aircraft: manufacturer supplies the figure | Adverse-loaded checks | Leaving the tank empty in the check — an aircraft cannot fly without fuel |
| Temporary ballast needed | ballast = total weight × distance CG is out of limits ÷ distance between ballast station and the affected limit | lb | Total weight is the loaded weight in the out-of-limits condition; **round the answer UP to the next whole pound**, then prove it by re-running the chart | Loading correction | Rounding down — the CG stays out of limits |
| Permanent ballast needed | ballast = aircraft empty weight × distance EWCG is out of limits ÷ distance between ballast station and the desired CG (the limit) | lb | Acts on the empty-weight condition; the result becomes part of the empty weight | Post-alteration EWCG correction | Using the loaded weight in the empty-weight formula |
| CG in percent of MAC | %MAC = (CG − LEMAC) ÷ MAC × 100 | % | CG and LEMAC both in inches from the same datum | Transport-category loading | Measuring from the datum instead of from LEMAC |
| CG from percent of MAC | CG (in) = (%MAC ÷ 100 × MAC) + LEMAC | in | Exact inverse of the line above | Converting a %MAC limit to a station | Forgetting to add LEMAC back |
| Moment index | index = moment ÷ 1,000 (or ÷ 100, ÷ 10,000) | index units | The divisor is fixed by the aircraft's loading graph/envelope | Plotting on the CG envelope | Mixing index moments with raw moments in one total |

---

## 4. Summary

*Each numbered group is one collapsible unit in the Compass (§0.5 presentation contract). Statements are written from the internal subjects of 30B Ch. 6; every worked example reproduces the handbook's own numbers, with the derivation shown in full — that full derivation is the skill being taught (owner's pedagogical principle).*

### Unit 5.1a — Why weight and balance is controlled

- The manufacturer and the certifying authority fix two things for every aircraft: its maximum weight and the limits within which it must balance.
- The weight and balance system has three equally important elements: **weighing** the aircraft, **maintaining the records**, and **loading** the aircraft properly.
- Maximum weight exists because the wings or rotors can only produce so much lift at safe speeds; an overloaded aircraft needs unsafe speeds to fly and performs worse in every respect — takeoff, climb, ceiling, range, speed, fuel consumption and stall margin all degrade (PHAK support lists the same effects).
- Balance matters because an aircraft that does not balance well shows poor maneuverability and controllability and can become impossible to fly.
- The most efficient balance point would be exactly at the centre of lift, needing almost no control force — but perfect efficiency is not the same as safe stability, so the CG is kept inside a certified range instead.
- An excessively nose-heavy loading forces the tail to work harder to hold the nose up; the extra tail force is extra drag, which costs power and fuel.

### Unit 5.1b — Datum, arm, station and moment

- The datum is an imaginary vertical plane; every horizontal measurement for balance is taken from it, with the aircraft in level flight attitude.
- The datum is chosen by the manufacturer and published in the Aircraft Specifications or TCDS — typical choices are the nose, the wing leading edge, the helicopter mast, or a point a stated distance ahead of the aircraft.
- The arm of an item is its horizontal distance from the datum, always in inches, measured to the item's own centre of gravity.
- Arms carry a sign: **positive aft of the datum, negative forward of it**; an item exactly on the datum has an arm of zero. If the datum is at the very front of the aircraft, every arm is positive.
- In the TCDS and equipment list, an item's arm is printed in parentheses after its weight — fuel "98 gal (+93.6)" means the fuel sits 93.6 inches aft of the datum; a baggage limit "(−22.5)" means 22.5 inches forward of it.
- A station is the same idea used on drawings: a location identified by its distance in inches from the datum, which is station zero (PHAK support).
- Moment = weight × arm, expressed in inch-pounds. Worked anchor: a 5 lb radio at an arm of 80 in has a moment of 5 × 80 = **400 in-lb**; a 10 lb radio at 12 in has a moment of only 120 in-lb — the same kind of weight, a very different effect, because the arm is different.
- The sign of a moment follows the signs multiplied together: weight added aft of the datum → positive moment; added forward → negative; removed aft → negative; removed forward → positive. Like signs give a positive product; unlike signs give a negative product.

### Unit 5.1c — Centre of gravity and its limits

- The CG is the balance point: the point where all the aircraft's weight is concentrated, where nose-heavy and tail-heavy moments are exactly equal.
- The CG is found, never guessed: total every item's weight, total every item's signed moment, and divide — **CG = total moment ÷ total weight**. The arm column of the chart is not added up; the number that belongs at its foot is the CG itself.
- Worked anchor (the handbook's plank): six weights of 50, 125, 80, 50, 90 and 100 lb at arms of +30, +60, +95, +125, +145 and +170 in have moments of 1,500, 7,500, 7,600, 6,250, 13,050 and 17,000 in-lb. Total weight 495 lb, total moment 52,900 in-lb, so CG = 52,900 ÷ 495 = **106.9 in**.
- The datum's position changes the CG's *number*, never its *place*: with the datum moved to the middle of the same plank, the same weights give a total moment of 3,400 in-lb and CG = 3,400 ÷ 495 = **6.9 in** — the same physical point, 6.9 in right of centre. It makes no difference where the datum is located, provided every measurement is made from the same datum.
- A CG calculation can be proved: the moments of the weights on one side of the computed CG equal the moments on the other side (in the handbook's check, 10,651 in-lb each side).
- The CG range runs from the forward limit to the aft limit. On the handbook's Piper Seneca example the range is +80.7 to +94.6 in at 2,780 lb, but the forward limit moves to +82.0 at 3,400 lb and +86.4 at 4,000 lb — **the range narrows as weight grows**, and the limits join up as straight lines on the CG envelope.
- Retracting the landing gear changes the moment: on the Seneca the total moment decreases by 32 in-lb with the gear up, so at a loaded weight of 3,500 lb the CG moves forward by 32 ÷ 3,500 ≈ **0.009 in**.
- Some aircraft publish an **empty weight CG range**: if the EWCG falls inside it, no legal loading can put the loaded CG out of limits, and no adverse check is needed. Most TCDS list the EWCG range as "None" — then the adverse check must be done.
- The **operating CG range** is the one that governs flight: to fly legally, the loaded CG must fall within the limits for the category being flown, at the weight being flown.

### Unit 5.1d — The weights on the chart

- Maximum weight is the maximum authorised weight of the aircraft and its contents, from the Specifications or TCDS; it can differ by category — the handbook's example aircraft is allowed 2,750 lb in the normal category but only 2,175 lb in the utility category.
- Ramp weight is the heaviest the aircraft may be sitting on the ground; takeoff weight is ramp weight minus the fuel burned taxiing; landing weight can be far below takeoff weight on large aircraft; zero fuel weight caps everything that is not fuel.
- Empty weight includes everything with a fixed location that is actually installed — airframe, powerplant, required and optional equipment, fixed ballast, hydraulic fluid, and the residual fuel and oil that will not drain out. For most aircraft certificated after 1978 it also includes the **full** engine oil capacity; that is the *basic* empty weight, the figure the working technician uses.
- Useful load = maximum gross weight − empty weight. Worked anchor: an aircraft with an empty weight of 3,100 lb and a normal-category maximum of 3,950 lb has a useful load of 850 lb; in the utility category at 3,700 lb the same aircraft has a useful load of only 600 lb.
- Payload is the useful load minus the fuel: people, cargo and baggage.
- Standard weights, used only when the actual weight is unknown: avgas 6.0 lb/gal, turbine fuel 6.7 lb/gal, lubricating oil 7.5 lb/gal, water 8.35 lb/gal, crew and passengers 170 lb each.
- Minimum fuel — the fuel counted in an adverse check when the tank must otherwise be "empty" — is 30 minutes at maximum continuous power: 1/12 gallon for each METO horsepower, which at 6 lb/gal works out to **METO hp ÷ 2, in pounds**. Worked anchor: a 200 hp engine → minimum fuel of 100 lb. For turbine aircraft the manufacturer supplies the minimum fuel figure; it is not based on horsepower.

### Unit 5.2a — When an aircraft must be weighed

- Every aircraft leaves the factory with a weight and balance report: its empty weight, its EWCG, and an equipment list showing the weight and arm of every item in the certificated empty weight. The manufacturer may weigh every aircraft, or weigh an agreed sample (10–20%) and apply the average.
- A small private aircraft has no periodic reweighing requirement — but its weight and balance data must be current and accurate at all times, and the mechanic must confirm it at each annual inspection.
- A new report is required when the report is lost, and after extensive repair, major alteration, or the installation of new equipment. The new figures may come from the scales, or from calculation when the exact weight and location of the change are known.
- Some aircraft must be weighed periodically, typically every 3 years: air taxi and charter twins under 14 CFR part 135, and aircraft with 20 or more seats or a maximum payload of 6,000 lb or more under part 125. *(US operating-rule examples (14 CFR Parts 135/125, as the workbook states them). Periodic-reweigh duties differ by system — Canada: large aircraft every 5 years under Standard 625 App. C, see R-TC04.)*
- Aircraft gain weight over time — repaint over old paint, dirt, grease and oil in closed bays, small hardware overlooked in change calculations. Periodic weighing on scales is good practice even when not required, to confirm the actual empty weight and EWCG.

### Unit 5.2b — Preparing the aircraft for weighing

- Weigh indoors, in a hangar, where wind cannot move the readings; clean the aircraft inside and out, with the bilge checked for trapped water and debris.
- Assemble everything first: scales, hoisting and jacking equipment, leveling equipment, blocks and chocks, straightedge, spirit level, plumb bobs, chalk line, tape measure, the Specifications/TCDS and the computation forms.
- Fuel must be in exactly one of three states — never partially full, because the amount could not be determined: (1) tanks and lines completely dry, with the TCDS residual fuel added back mathematically; (2) drained as the manufacturer directs, leaving the unusable fuel that the TCDS accounts for; (3) completely full, with the usable fuel subtracted mathematically.
- If the aircraft is weighed with fuel aboard, check the fuel's actual weight per gallon with a hydrometer: the standard 6.0 lb/gal for avgas is not exact — on a hot day avgas may weigh 5.85–5.9 lb/gal, a difference of 10–15 lb on 100 gallons.
- Oil follows the aircraft's certification basis: older (CAR part 3) aircraft exclude oil — drain it, or fill it, compute it at 7.5 lb/gal and subtract it, adding back the undrainable oil from the TCDS. Aircraft certificated since 1978 under parts 23/25 normally include full oil in the empty weight — service the system to full before weighing. *('CAR part 3' here means the former US Civil Air Regulations, Part 3 — a US certification basis, not the Canadian CARs. The weighing rule follows the aircraft's own certification basis, whichever system issued it.)*
- Hydraulic and other reservoirs needed for normal operation are full; potable water, lavatory water and injection water are not part of the empty weight.
- Flight controls and movable items go where the manufacturer's instructions put them; everything in the certificated empty weight is installed, nothing extra is aboard, baggage compartments are empty, and all panels, caps, covers and doors are back on and in the flight position.
- The aircraft must be in level flight attitude — by the leveling means in the TCDS (leveling lugs or screws, a spirit level on a stated surface, or a plumb line). Longitudinal leveling accuracy cannot be overemphasised; helicopters must be level laterally as well.
- Weight reaches each scale through a known point: the centre of a wheel axle on floor scales, the centre of the jack pad on jacks. If a weighing point's arm is not known, drop a plumb bob from it and from the datum, chalk both marks on the floor, and measure between them. A helicopter on skids needs a pipe between skid and scale so the transfer point is a known line.
- On wheel scales, release the brakes so side loads cannot falsify the readings. When jacking, follow the manufacturer exactly: stress plates where specified, wing jacks raised together, safety collars or pins set as each jack rises.

### Unit 5.2c — Scales, tare, and the weighing chart

- Two scale systems do the work: **platform scales** (the aircraft is rolled or lowered onto them; leveling is done by deflating tires and struts) and **top-of-jack load cells** (a cell on each jack point; leveling is done with the jacks themselves, which is their great advantage).
- Tare is everything on the scale that is not aircraft — chocks, blocks, a jack under a raised tail, gear locks. It is weighed or known at each point and subtracted from that point's reading.
- The weighing chart has six columns: item, scale reading, tare, net weight, arm, moment. Each net weight is multiplied by its arm; the totals give the empty weight and the EWCG by the one division.
- Worked example (the handbook's tricycle-gear weighing, derived in full): datum at the wing leading edge; wheelbase 100 in, mains at +70 in, so the nosewheel arm is −(100 − 70) = **−30 in**. Readings: nose 225 lb, left main 650 lb, right main 640 lb; tare: 2.5 lb at the nose, 5 lb at each main. Net weights: nose 222.5 lb, mains 645 and 635 lb — subtotal 1,502.5 lb, moment (−6,675 + 45,150 + 44,450) = 82,925 in-lb. The tanks were full: 30 gal at the hydrometer's 5.9 lb/gal = 177 lb at +95 in is subtracted (−16,815 in-lb); the unusable fuel, 6 lb at +98 in, is added back (+588 in-lb); the oil is already in the empty weight. Totals: **empty weight 1,331.5 lb, total moment 66,698 in-lb, EWCG = 66,698 ÷ 1,331.5 = +50.1 in** — ahead of the main gear, as a tricycle-gear CG must be.

### Unit 5.2d — The four EWCG formulas

- When the weighing points are the wheels, the EWCG can be found directly from the nosewheel or tailwheel reaction instead of the full chart. All four formulas first find the moment of the nose (F) or tail (R) wheel about the main wheels — F × L ÷ W or R × L ÷ W, with L the distance between the nose/tail and main weighing points and W the total net weight — then place that distance against D, the datum-to-main-wheel distance.
- **Nosewheel, datum forward of the mains:** CG = D − (F × L ÷ W). Worked: D = 128 in, F = 340 lb, L = 78 in, W = 2,006 lb → CG = 128 − (340 × 78 ÷ 2,006) = 128 − 13.22 = **+114.8 in**, which is 13.2 in ahead of the mains.
- **Nosewheel, datum aft of the mains:** CG = −(D + (F × L ÷ W)). The same aircraft measured from a datum at the wing trailing edge, D = 75 in → CG = −(75 + 13.22) = **−88.2 in**: 88.2 in forward of that datum, and the same 13.2 in ahead of the mains. The datum moved; the CG did not.
- **Tailwheel, datum forward of the mains:** CG = D + (R × L ÷ W). Worked: D = 7.5 in, R = 67 lb, L = 222 in, W = 1,218 lb → CG = 7.5 + (67 × 222 ÷ 1,218) = 7.5 + 12.21 = **+19.7 in**.
- **Tailwheel, datum aft of the mains:** CG = −D + (R × L ÷ W). With the main-gear arm at −80 in → CG = −80 + 12.21 = **−67.8 in**, i.e. 67.8 in forward of the datum and 12.2 in aft of the mains — again the same physical point.

### Unit 5.2e — Loading the aircraft for flight

- Loading uses the four-column chart: item, weight, arm, moment — starting from the empty weight and EWCG, adding every useful-load item, and dividing the totals. The pilot-in-command is responsible for the loaded weight and CG and makes the final decision.
- Worked example (the handbook's Seneca, derived in full): empty 2,650 lb at +86.8 in (moment 230,020); pilot 180 lb at +85.5 (15,390); passengers 160, 210 and 190 lb at +118.1 (18,896 + 24,801 + 22,439); a passenger of 205 lb at +155.7 (31,918.5); baggage 50 lb at +22.5 (1,125) and 100 lb at +178.7 (17,870); fuel 80 gal = 480 lb at +93.6 (44,928). Totals: **4,225 lb and 407,387.5 in-lb → CG = +96.42 in**. Against a maximum takeoff weight of 4,200 lb and an aft limit of +94.6, the aircraft is **25 lb too heavy and its CG is 1.82 in too far aft** — it does not fly like this.
- The correction is weight *and* distribution: take out 25 lb, move the full 100 lb of baggage to the forward compartment, and move passengers forward. Re-run in full, the chart totals **4,200 lb and 386,461 in-lb → CG = +92.01 in** — at maximum weight, inside the range, safe to fly.
- A weight that is *moved* changes the CG by (weight moved × distance moved) ÷ total weight — the quick form of re-running the chart, and the first check when a load is shifted rather than added or removed.

### Unit 5.2f — Adverse-loaded CG checks

- After any repair or alteration that changes weight and balance, the mechanic must prove that **no legal loading** can move the CG outside its limits — by deliberately trying to make it do so. That is the adverse-loaded check, and its results are recorded on the weight and balance revision sheet.
- Forward check: load everything ahead of the forward CG limit to its maximum; leave everything behind the limit empty — except fuel: a tank behind the limit still carries **minimum fuel**, because the aircraft cannot fly without it.
- Aft check: the mirror image — everything behind the aft limit at maximum, everything ahead of it empty — except the pilot's seat, which is never empty, and minimum fuel in a tank ahead of the limit.
- Adjustable seats are placed at the position that hurts the check being run: fully forward (82 in) in the forward check, fully aft (88 in) in the aft check, on the handbook's example.
- Worked example (the handbook's stick aircraft, limits +89 to +99 in, empty 1,850 lb at +92.45): the **forward check** loads pilot and passenger at 82 in (170 lb each), 75 lb of baggage at +60, and minimum fuel in the tank behind the limit — 375 METO hp ÷ 2 = 187.5 lb at +95. Totals: 2,452.5 lb, 221,225 in-lb → **CG +90.20 in — inside the limits**. The **aft check** loads the pilot at 88 in, four passengers at +105 and +125, 100 lb of baggage at +140, and the +102 tank full (234 lb): totals 3,034 lb, 302,060.5 in-lb → **CG +99.60 in — outside the aft limit by 0.6 in**. Loaded that way, the aircraft must not fly; Unit 5.2g shows the ballast that fixes it.
- If the TCDS gives an EWCG range and the aircraft's EWCG falls inside it, the adverse check is unnecessary — the loading geometry makes an out-of-limits CG impossible.

### Unit 5.2g — Equipment change, alteration and ballast

- Any equipment change or alteration changes the empty weight and EWCG. The new figures are found by weighing, or by calculation when the exact weight and arm of every change are known — calculation is acceptable and is the everyday method.
- The bookkeeping is signed: installed items enter with a + weight, removed items with a − weight, and each moment takes the product of its two signs. A removed item *forward* of the datum gives a **positive** moment change, because (−) × (−) = +.
- Worked example (derived in full): an aircraft of 2,350 lb at EWCG +24.7 in (moment 58,045) has a radio installed (+5.8 lb at −28 → −162.4), a GPS installed (+7.3 lb at −26 → −189.8), an ELT installed (+2.8 lb at +105 → +294), a strobe removed (−1.4 lb at +75 → −105), an ADF removed (−3.0 lb at −28 → **+84**, the double negative) and a seat removed (−34 lb at +60 → −2,040). New totals: **2,327.5 lb and 55,925.8 in-lb → new EWCG = +24.03 in**. The aircraft is 22.5 lb lighter and its CG moved 0.67 in forward.
- Ballast exists to move a CG that is out of limits, or not where the operator wants it; it is placed as far forward or aft as possible so the least ballast does the work.
- Temporary ballast — lead bars or marked bags of shot or sand ("Ballast XX Pounds — Removal Requires Weight and Balance Check") — must be secured so it cannot shift, must respect the compartment's structural limits, is part of the loaded calculation, and is removed before the aircraft is weighed.
- Temporary ballast formula: ballast = total weight × distance the CG is out of limits ÷ distance between the ballast station and the affected limit. Worked: the aft-check aircraft of Unit 5.2f (3,034 lb, CG 0.6 in beyond the 99 in aft limit; forward baggage at +60, so 99 − 60 = 39 in) needs 3,034 × 0.6 ÷ 39 = 46.68 lb → **round up to 47 lb**. Proved by re-running the chart: (302,060.5 + 47 × 60) ÷ (3,034 + 47) = 304,880.5 ÷ 3,081 = **+98.96 in — inside the limit**. It is not exactly 99 because the ballast was rounded up.
- Permanent ballast corrects the *empty-weight* CG after a repair or alteration: lead blocks painted red, marked "Permanent Ballast — Do Not Remove", attached rigidly to structure where they cannot interfere with controls. It raises the empty weight and reduces the useful load.
- Permanent ballast formula: ballast = aircraft empty weight × distance the EWCG is out of limits ÷ distance between the ballast station and the desired CG. Worked: an aircraft of 1,876 lb with its EWCG at +32.2 must reach the forward limit +33.0 (0.8 in to move), with a strong bulkhead at station 228: 1,876 × 0.8 ÷ (228 − 33) = 1,500.8 ÷ 195 = **7.7 lb** of lead at station 228.

### Unit 5.2h — Loading graphs, CG envelopes and %MAC

- The loading graph turns each item's weight into its moment (plotted as a moment index, moment ÷ 1,000) without arithmetic: find the weight on the vertical scale, run across to the item's diagonal line, then down to the index.
- The totals — loaded weight and total index — are plotted on the CG envelope: weight on the vertical axis, moment on the horizontal. If the intersection falls inside the envelope, the loaded CG is within limits; many aircraft carry two envelopes, normal and utility category.
- Worked anchor: an aircraft with empty weight 1,400 lb, EWCG +38.5 in (empty moment 53,900 in-lb) loads to 2,258 lb and 99,400 in-lb; plotted, the point falls inside the normal-category envelope — within limits for that category.
- On larger aircraft the CG is stated in %MAC instead of inches. The conversion, in order: take the CG in inches from the datum; subtract LEMAC; divide by the MAC length; multiply by 100. Worked: CG at 945 in, LEMAC at 900 in, MAC 180 in → (945 − 900) ÷ 180 × 100 = **25% MAC**.
- Back again: CG in inches = (%MAC ÷ 100 × MAC) + LEMAC. Worked: 32.5% of a 180 in MAC starting at 900 in → 0.325 × 180 + 900 = **958.5 in**.

### Unit 5.2i — Helicopters, weight-shift aircraft and large airplanes

- Helicopter terminology and method are the airplane method, with one structural difference: a helicopter has **both longitudinal and lateral CG limits** — its CG range can be less than 3 inches — because the fuselage hangs like a pendulum from the rotor mast instead of resting between wings.
- Lateral arms are measured from the butt line (the centreline, nose to tail): to the right is positive, to the left negative, when facing forward. The helicopter must be level both ways before weighing — often by a plumb bob over a crosshair plate in the cabin.
- Worked anchor (the handbook's JetRanger, derived in full): scale nets of 650 lb (left front), 625 lb (right front) and 710 lb (aft) at longitudinal arms of +55.16, +55.16 and +204.92 in give an empty weight of 1,985 lb and a longitudinal CG of 215,822.2 ÷ 1,985 = **+108.73 in**; the same weights at lateral arms of −25, +25 and 0 give a lateral moment of −625 in-lb and a lateral CG of **−0.31 in** — 0.31 in left of the butt line.
- Weight-shift aircraft (trikes) and powered parachutes use the same weight and balance ideas with almost no loading variables — a seat or two and a fuel tank — and balance is adjusted by moving the wing's attach point slightly fore or aft to suit the occupants' weight. They have no TCDS and no FAA-mandated W&B report; the information comes from the manufacturer and owner.
- Large airplanes are the same method at a larger scale. Some weigh themselves: load cells built into the landing gear axles or struts feed the flight management system — on the Boeing 777 two independent systems must agree before the data may be used for dispatch.

### Unit 5.2j — Records (FAA frame, as the workbook states it)

- A current and accurate empty weight and EWCG must be known for every aircraft; they live in the weight and balance report, which is part of the aircraft's permanent records and must be in the aircraft when it is flown. There is no mandated format for the report.
- The equipment list is a living part of the record: when an item is added or removed, the list is revised and the weight and balance record is updated with the new empty weight and EWCG.
- An equipment change done by calculation uses the same report form with the four-column chart — no scale, tare, fuel or oil rows are involved.
- Canadian record duties for the same report: R-TC04.

---

## 5. Application & exam traps

The traps of this topic are almost all bookkeeping traps — the physics is one multiplication; the errors are in signs, totals and conditions.

- **The sign of a removal.** Removing a weight *forward* of the datum produces a **positive** moment change ((−) × (−) = +). Candidates who make every removal negative flip the CG the wrong way. (Workbook: the ADF removal in Unit 5.2g.)
- **Dividing by the old weight.** After an equipment change, the new moment must be divided by the **new** total weight. Dividing 67,600 in-lb by the old 1,600 lb instead of 1,640 lb is the classic wrong answer the banks build a distractor from.
- **Averaging arms.** The CG is not the average of the arms; arms must be weighted by their weights (total moment ÷ total weight). The simple average is always offered as a distractor.
- **Tare direction.** Tare is subtracted, once, at each point. Adding it — or subtracting the same chocks at two points — corrupts both the weight and the CG.
- **Partial fuel.** An aircraft is never weighed with the tanks partially full: dry, drained, or full — those are the only three knowable states.
- **Standard fuel weight vs. actual.** The 6.0 lb/gal avgas figure is a standard, not a measurement. When fuel is aboard for weighing, the hydrometer value governs; on a hot day the difference is worth 10–15 lb per 100 gallons.
- **Forgetting the add-backs.** Weighing with full tanks means subtracting the *usable* fuel and adding back the *unusable* fuel at its own arm; weighing a CAR-3 aircraft with oil means subtracting the oil and adding back the undrainable oil. Each fluid has its own arm.
- **Minimum fuel amnesia.** In an adverse check, the tank on the "empty" side of the limit still carries minimum fuel (METO hp ÷ 2 for a piston engine) — and the pilot's seat is never empty in the aft check.
- **Ballast rounding.** Ballast is always rounded **up** to the next whole pound, then proved by re-running the chart. Rounding down leaves the CG out of limits by exactly the fraction you discarded.
- **Ballast placement.** Ballast works by its moment: the same weight corrects more when placed farther from the limit. Ballast placed near the CG is nearly useless, however heavy.
- **%MAC from the wrong origin.** Percent MAC is measured from the leading edge of the MAC (LEMAC), never from the datum: (CG − LEMAC) first, then divide.
- **EWCG range vs. operating range.** An EWCG inside a published EWCG range makes adverse checks unnecessary; an EWCG range of "None" in the TCDS makes them mandatory after a change. The operating range, by contrast, governs every flight.
- **The shrinking range.** On aircraft whose forward limit moves aft with weight, a CG that is legal at low weight can be illegal at high weight in the *forward* direction — check the limit at the actual weight, not the lightest line of the table.
- **Category amnesia.** Useful load and maximum weight change with the category (normal vs. utility). A load that is legal in the normal category can be overweight in the utility category with nothing changed but the intended operation.

---

## 6. Agency complements

- **C01 — Mathematics, Physics, Measurement & Conversions.** The moment and arm concepts (CON-MOMENT, CON-ARM) are defined there and referenced here; C09 is where they are spent.
- **C02 — Drawings, Diagrams, Charts & Station Systems.** The station system (fuselage stations, water lines, butt lines) is drawn there; C09 uses the fuselage station as its arm. The station items of the AME bank carry `[C02, C09]`.
- **C12 — Inspection Workflow & Maintenance Documentation Method.** The record-keeping *method* around the weight and balance report; the legal force of the record itself is regulation (next line).
- **R-TC04 — TC Records, Parts, ADs, Modifications & Specialized Maintenance (Unit 13, Standards §33.0):** the Canadian regulatory frame for the W&B report — large-aircraft reweighing at intervals not exceeding 5 years (Standard 625, App. C, item 9; fleet-program exception), against Standard 571 App. C.
- **A08 — Rotary-Wing Fundamentals.** Helicopter weighing and lateral balance are summarised in Unit 5.2i at recognition depth; the rotorcraft depth lives there.
- **R-TC05 — Balloons/BREGS frame.** Balloon load and lift accounting follows the balloon frame, not this sheet.
- **D-FAA04 — FAA Handbook Values & Worked Examples.** The worked examples of this sheet are already the FAA handbook's own; the delta collects the FAA-bank anchors.
- **D-ANAC02 — ANAC PT-BR Terminology & Metric Worked Examples.** PT-BR terms and kilogram/metre twins of §4's worked examples are produced there; nothing metric is improvised here.
- **EASA.** No complement is claimed; Part-66 Appendix I import governs any future EASA mapping **[VERIFY]**.

---

## 7. References & traceability

**Fonte workbook:** FAA-H-8083-30B (2023), Chapter 6 "Aircraft Weight & Balance" — project copy: `editorial-content/references/FAA-H-8083-30B_AMT-General_2023.pdf` (chapter at PDF pp. 212–243 = printed pp. 6-1–6-32), extracted and read in full for this production. Chapter → sheet disposition (v2 listing §6.1): Ch. 6 → C09. **Support:** PHAK (FAA-H-8083-25C), Chapter 10 "Weight and Balance" — chapter text read for this production; used only where a block is marked "PHAK support". The PHAK PDF is not in the project corpus; that is recorded here rather than silently assumed (see Flag F-1).

**Per-block sourcing:**

| Sheet block | Workbook source | Verified wording (short) |
|---|---|---|
| Unit 5.1a — the system, why it matters | 30B Ch. 6, Introduction | the W&B system "consists of three equally important elements: the weighing of the aircraft, the maintaining of the weight and balance records, and the proper loading of the aircraft"; a badly balanced aircraft "can exhibit poor maneuverability and controllability" |
| Unit 5.1b — datum | 30B Ch. 6, Terminology: Datum | "The datum is an imaginary vertical plane from which all horizontal measurements are taken for balance purposes, with the aircraft in level flight attitude" |
| Unit 5.1b — arm and signs | 30B Ch. 6, Terminology: Arm | "The arm is the horizontal distance from the datum to any point within the aircraft"; "The positive sign indicates an item is located aft of the datum, and the negative sign indicates an item is located forward of the datum" |
| Unit 5.1b — station | PHAK Ch. 10, Terms and Definitions (support) | "Station—a location in the aircraft that is identified by a number designating its distance in inches from the datum. The datum is, therefore, identified as station zero" |
| Unit 5.1b — moment and its signs | 30B Ch. 6, Terminology: Moment | "the word moment is the product of a force or weight times a distance"; "A 5 lb radio located 80" from the datum would have a moment of 400 in-lb"; the four added/removed sign rules printed as a list |
| Unit 5.1c — CG and the division | 30B Ch. 6, Terminology: CG + Procedures (Figs. 6-6–6-11) | "The CG is the point at which all the weight of the aircraft is concentrated and balanced"; "The magnitude of the nose-heavy and tail-heavy moments are exactly equal"; "the CG being equal to the total moment divided by the total weight"; plank totals 52,900 ÷ 495 = 106.9 and 3,400 ÷ 495 = 6.9 |
| Unit 5.1c — CG range, gear moment, EWCG range | 30B Ch. 6, CG Range + EWCG Range (Seneca TCDS data) | forward limit +80.7 at 2,780 lb → +86.4 at 4,000 lb, aft +94.6; "Moment change due to gear retracting landing gear (–32 in-lb)"; EWCG-range passage: if the EWCG falls within the range "it is impossible to legally load the aircraft so that its loaded CG falls outside of its allowable range" |
| Unit 5.1d — maximum weights | 30B Ch. 6, Terminology: Maximum Weight | "The maximum weight is the maximum authorized weight of the aircraft and its contents"; ramp/takeoff/landing/zero-fuel variants printed as a list; 2,750 normal vs. 2,175 utility example |
| Unit 5.1d — empty weight, EWCG, useful load, payload | 30B Ch. 6, Terminology | "The empty weight of an aircraft includes all operating equipment that has a fixed location and is actually installed in the aircraft"; "To determine the useful load of an aircraft, subtract the empty weight from the maximum allowable gross weight"; 3,100 lb → 850 lb / 600 lb example; "The payload of an aircraft is like the useful load, except it does not include fuel" |
| Unit 5.1d — standard weights | 30B Ch. 6, Standard Weights | "Avgas 6 lb/gal · Turbine fuel 6.7 lb/gal · Lubricating oil 7.5 lb/gal · Water 8.35 lb/gal · Crew and passengers 170 lb per person" |
| Unit 5.1d — minimum fuel | 30B Ch. 6, Terminology: Minimum Fuel | "Minimum fuel is the amount needed for 30 minutes of flight at cruise power"; "This is 1⁄12 gallon for each maximum except takeoff (METO) horsepower"; 200 hp → "100 pounds" by METO ÷ 2 |
| Unit 5.2a — weighing requirements | 30B Ch. 6, Requirements for Aircraft Weighing | factory report and equipment list; lost report → "the aircraft must be weighed and a new report must be created"; periodic examples: part 135 twins (§135.185(a)) and part 125 aircraft (§125.91(b)), "typically every 3 years" |
| Unit 5.2b — preparation | 30B Ch. 6, Preparing an Aircraft for Weighing | "The aircraft should be weighed inside a hangar where wind cannot blow over the surface and cause fluctuating or false scale readings"; three fuel conditions; "Never weigh an aircraft with fuel tanks partially full"; oil at "7.5 lb/gal" if computed; brakes released "to reduce the possibility of incorrect readings caused by side loads" |
| Unit 5.2b — hydrometer | 30B Ch. 6, Hydrometer | avgas "typically weighs between 5.85 and 5.9 lb/gal" on a hot Florida day; "a difference of 10 to 15 lb" per 100 gal |
| Unit 5.2c — scales and tare | 30B Ch. 6, Weight and Balance Equipment + Tare Weight | platform scales and top-of-jack load cells as the two ways; tare: "This extra weight is known as tare weight and must be subtracted from the scale reading" |
| Unit 5.2c — weighing worked example | 30B Ch. 6, Example Weighing (Figs. 6-26–6-28) | readings 225/650/640, tare 2.5/5/5, fuel 30 gal at 5.9 lb/gal (+95), unusable 6 lb (+98); totals 1,331.5 lb and 66,698 in-lb → "+50.1"" |
| Unit 5.2d — EWCG formulas | 30B Ch. 6, EWCG Formulas + worked examples | the four formulas as printed; 128 − (340 × 78 ÷ 2,006) = 114.8; −(75 + …) = −88.2; 7.5 + (67 × 222 ÷ 1,218) = 19.7; −80 + … = −67.8; "It makes no difference where the datum is located if all measurements are made from the same location" |
| Unit 5.2e — loading | 30B Ch. 6, Loading an Aircraft for Flight (Figs. 6-33–6-35) | Seneca chart totals 4,225 lb / 407,387.5 in-lb / +96.42; "the loaded airplane… is 25 lb too heavy, and the CG is 1.82" too far aft"; corrected chart 4,200 lb / 386,461 in-lb / +92.01 |
| Unit 5.2f — adverse checks | 30B Ch. 6, Minimum Fuel (concept) + Adverse-Loaded CG Checks (Figs. 6-36–6-37) | "the mechanic will deliberately attempt to calculate the aircraft loading in such a manner as to place the CG outside the limits of the aircraft. This is called an adverse-loading check"; forward check +90.20 within limits; aft check +99.60, "out of limits by 0.6"" |
| Unit 5.2g — equipment change | 30B Ch. 6, Equipment Change & Aircraft Alteration (Figs. 6-38–6-39) | "the result of the equipment change is that the airplane's weight was reduced by 22.5 lb and the CG has moved forward 0.67""; new totals 2,327.5 lb / +24.03 |
| Unit 5.2g — ballast | 30B Ch. 6, Use of Ballast (Figs. 6-40–6-42) | temporary formula as printed; 3,034 × 0.6 ÷ 39 = 46.68 → "47 lb of ballast would be used"; check chart → +98.96; permanent: 'marked "Permanent Ballast–Do Not Remove"'; 1,876 × 0.8 ÷ 195 = 7.7 lb |
| Unit 5.2h — graphs, envelope, %MAC | 30B Ch. 6, Loading Graphs & CG Envelopes + Mean Aerodynamic Chord (Figs. 6-43–6-47, 6-54) | example totals 2,258 lb / 99,400 in-lb inside the normal envelope; "%MAC = (CG − LEMAC) ÷ MAC × 100"; (945 − 900) ÷ 180 = 25 percent; inverse example 32.5% → 958.5 |
| Unit 5.2i — helicopter | 30B Ch. 6, Helicopter Weight & Balance (Figs. 6-48–6-50) | CG range "less than 3"" in some cases; butt-line lateral arms, right positive; JetRanger totals: EW 1,985 lb, longitudinal +108.73, lateral −0.31 (text) |
| Unit 5.2i — weight-shift, large aircraft | 30B Ch. 6, Weight-Shift Control + Built-In Electronic Weighing | adjustable wing attach point; no TCDS for the category; built-in gear load cells; Boeing 777 two independent systems must agree |
| Unit 5.2j — records | 30B Ch. 6, Weight & Balance Records (Fig. 6-55) | "The FAA requires that a current and accurate empty weight and EWCG be known for an aircraft"; the report "must be in the aircraft when it is being flown"; "There is no required format for this report" |
| Negligible change (§1 row, §2 via PHAK criteria) | PHAK Ch. 10, Management of Weight and Balance Control (support), quoting AC 43.13-1 | "One pound or less for an aircraft whose weight empty is less than 5,000 pounds · Two pounds or less… 5,000 to 50,000 · Five pounds or less… more than 50,000"; negligible CG change "less than 0.05 percent MAC for fixed-wing" |

**Flags (Owner's Law 1 — gaps are flagged, never filled):**

- **Flag F-1 — Negligible-change criteria are not in the workbook.** 30B Ch. 6 nowhere states the negligible weight/CG change thresholds. They are carried in this sheet from the designated support source (PHAK Ch. 10, which prints them as the AC 43.13-1 criteria) and are labelled PHAK-sourced wherever they appear (§1 map row, §7 table). The AME bank items that assess them (SP-050-006, ST-060-004) cite AC 43.13-1B Ch. 10 ¶10-2c, which carries the same values. If the AC chapter is adopted as a C09 co-source (as it was for C06), this flag closes.
- **Note N-1 — Turbine fuel standard weight differs between the two FAA sources.** 30B Ch. 6 prints turbine fuel at **6.7 lb/gal**; the PHAK Ch. 10 standard-weights list prints **Jet A at 6.8 lb/gal**. The workbook governs this sheet (6.7), the difference is recorded here, not harmonised. The AME bank keys 6.7 (SP-050-011, CONFERE against the workbook).
- **Note N-2 — Helicopter lateral CG sign.** In 30B's JetRanger example the narrative text states the lateral CG as **−0.31 in** (moment total −625 in-lb ÷ 1,985 lb = −0.31), while the figure's total-arm cell prints the magnitude without the sign. The sheet follows the text and the arithmetic.

**Curricular sources per agency:** TC — TP 14038E SP-M Topic 5.0 (5.1 C of G design limits and range · 5.2 Weighing procedures and calculations) · FAA — ACS FAA-S-ACS-1, AMT-General (weight and balance knowledge areas; 30B is the FAA's reference handbook) · ANAC — MMA Básico subject BAS.12 (per v2 listing §4.1) · EASA — none claimed **[VERIFY]**.

**Bank traceability:** this sheet grounds the AME bank's SP 5.0 set (15 questions) and S SP 6.0 set (10 questions), all mapped `sheetIds = [C09]`, plus the station items SP-040-013/015 and ST-110-008 (`[C02, C09]`), AF-110-005 (`[C13, C09]`) and AF-250-001 (`[A11, C09]`). Full per-question confrontation: `confronto-weight-balance.md` (same production folder).

**Read the original (Law 2):** FAA-H-8083-30B, Chapter 6 — Library card: AMT Handbook — General (FAA shelf). This sheet summarises; the handbook is the study obligation.

---

## Three-review gate — C09 (recorded 1 Dec 2026, Wave 4 production)

1. **Technical / fidelity review — PASS WITH FLAGS.** Every statement in §4 was checked against the 30B Ch. 6 text (project PDF, extracted and read in full for this production); every worked example was independently recomputed from the handbook's givens and matches the handbook's printed result (plank 106.9 / 6.9; weighing example 1,331.5 lb / +50.1; the four EWCG formulas 114.8 / −88.2 / 19.7 / −67.8; Seneca loading 96.42 → corrected 92.01; adverse checks 90.20 / 99.60; equipment change 2,327.5 lb / +24.03; ballast 46.68 → 47 lb with proof chart 98.96; permanent ballast 7.7 lb; %MAC 25% and 958.5 in; JetRanger +108.73 / −0.31). One subject could not be sourced to 30B and is flagged, not hidden (F-1 negligible change, carried from the designated PHAK support source); two inter-source/print differences are on record (N-1 turbine fuel 6.7 vs. 6.8; N-2 lateral-CG sign). Nothing was added from general knowledge.
2. **Curricular review — PASS.** Badge demonstration per §2.2 of the v2 listing: TC — TP 14038E 5.1/5.2 each map to enumerated internal subjects of Ch. 6 (§1), depth C matches the bank's calculation items, which demand full derivations (SP-050-008/012/013/014/015, ST-060-008 all recomputed in the confrontation); FAA — the workbook is the agency's own AMT-General handbook; ANAC — Básico BAS.12 subjects covered, with terminology/metric twins assigned to D-ANAC02 as the v2 architecture requires; EASA — **no badge claimed** (Appendix I pending), depth marked provisional [VERIFY]. No agency is promised coverage that was not demonstrated.
3. **Examiner review — PASS.** §5 traps are drawn from the actual distractor patterns of the SP 5.0 / ST 6.0 sets confronted in this same wave (old-weight division, arm averaging, tare direction, %MAC origin) and from the workbook's own worked examples; §4 teaches each calculation as a complete derivation from stated givens, per the owner's pedagogical principle — the teaching layer carries the method in full, and nothing in the sheet reduces the derivation an exam item may demand.

**Gate outcome: C09 APPROVED FOR INTEGRATION** (integration itself awaits the owner's word, per house rule). Flag F-1 stays open on the sheet until AC 43.13-1B Ch. 10 is adopted as a C09 co-source or another corpus source printing the negligible-change criteria is adopted.
