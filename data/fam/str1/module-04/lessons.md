# AME One · Structures — Module 4: Drawings, Weight and Balance, Procedures and Servicing

*A structural repair exists three times: on paper before it is cut, in metal while it is made, and in records after it is signed. This module covers the paper that defines the work — drawings and the structural repair manual — the weight and balance consequences that follow the metal, the procedures and records that make the work legal, and the servicing disciplines, jacking, shoring and alignment, that keep a large structure safe while it is being worked on.*

---

## Lesson 4.1 — Reading Structural Drawings and the SRM

No structural repair begins with a drill. It begins with a **drawing** and with the manufacturer's repair data, and the technician's first skill is reading both fluently. A drawing is a contract in graphic form: it states what the part is, what it is made of, how big every feature is, and how it relates to everything around it. The **structural repair manual** — the SRM — is the manufacturer's standing set of approved repairs and allowable-damage limits for that aircraft type. Between them, they answer the questions every repair asks: what is damaged, is it within limits, and if not, what repair is already approved?

Begin with the frame of any drawing. The **title block** identifies the drawing number, the part or assembly, the scale, the material and finish, the revision status and the approvals. The **revision block** records what changed and when, and working from a superseded revision is a real and recurring cause of rework — the revision is checked, every time, before the drawing is used. Beside the title block sits the parts list or bill of material, naming every item in the assembly by part number and quantity. **Effectivity** notes limit a drawing's application to certain aircraft serial numbers or configurations; a repair correct for one serial range may be wrong for the next aircraft on the ramp, and effectivity is where that difference is declared.

The drawing's language is lines and views. Solid **object lines** show visible edges; dashed **hidden lines** show edges behind the surface; chain **centre lines** mark axes and hole centres; **section views**, identified by cutting-plane lines and letters, show the inside of a part as if sliced open; and dimension lines, extension lines and leader lines attach numbers and notes to features. Aircraft drawings are normally drawn in **third-angle projection**, in which the view placed above the front view shows what is seen from above — the opposite arrangement to first-angle — and the projection symbol in the title block settles which system a given drawing uses. Confusing the two mirrors the part, which is why the symbol is read, not assumed. Tolerances, surface-finish marks and general notes complete the statement: a dimension without a tolerance still carries the general tolerance of the title block.

Structure is located by its own coordinate language. **Station numbering** measures distance in inches from a reference — fuselage stations from a datum near or ahead of the nose, wing stations from the centreline or a defined butt line — while **waterlines** measure height and **butt lines** measure distance left or right of the centreline. A damage report that says "crack at fuselage station 420, waterline 85, right butt line 12" places the defect on the aircraft to within the area a hand can cover, and SRM figures use exactly this language. The SRM itself is organized by ATA chapter — the 51 to 57 range covers structure, with chapters for standard practices, doors, fuselage, wings, stabilizers and windows among them — so a technician who knows the chapter structure can find the governing figure for almost any structural area.

Working from the SRM is a method, not a browse. Identify the component and its figure; find the **allowable damage limits** for that component — the dents, scratches, cracks and corrosion the manufacturer permits, and the conditions attached; measure the actual damage honestly against them. Damage within limits may need only blending, sealing and recording. Damage beyond limits requires a **repair**, and the SRM gives repairs in categories of formality, from fully detailed standard repairs the manual itself approves, to damage the manual does not cover, which must go to the manufacturer or another approved source for a specific repair design. The discipline is absolute: the SRM is **approved data** within its stated limits, and outside those limits it approves nothing. Inventing a repair that "looks like" an SRM repair is not using the SRM; it is departing from it.

**On the ramp:** before metal is cut, be able to point to three things: the drawing and revision that define the part, the SRM figure and paragraph that cover the damage, and the station where the damage sits. If any of the three is missing, the job is not ready to start — it is ready to be researched.

**Key terms:** *Title block* — the framed block on a drawing giving its number, title, scale, material, revision and approvals. *Station numbering* — the coordinate system locating structure by distance from a datum (fuselage station), height (waterline) and offset (butt line). *Allowable damage limits* — the manufacturer's stated limits within which damage may remain, usually after defined blending, sealing and recording. *SRM* — the structural repair manual: the manufacturer's approved structural repairs and damage limits for an aircraft type.

---

## Lesson 4.2 — Weight and Balance After a Structural Repair

Every repair changes the aircraft. Most change it by grams; some change it by enough to matter; and the system does not let the technician guess which kind a given repair is. **Weight and balance** is the accounting that keeps an aircraft inside the weight and centre-of-gravity envelope its certification assumes. A structural repair adds doublers, fasteners, sealant and paint; it may remove damaged material; it may substitute heavier or lighter structure. The structures technician who makes that change owns its entry in the aircraft's weight and balance records.

<img src="/figures/originals/balance-point-fig2-2-str1-4-2.jpg" alt="Balance point locations" width="720" loading="lazy" decoding="async">

*Figure — Balance point locations — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 2-2 (U.S. Government work, public domain).*


<img src="/figures/originals/large-aircraft-fig3-17-str1-4-2.jpg" alt="Large aircraft weight and balance calculation diagram" width="720" loading="lazy" decoding="async">

*Figure — Large aircraft weight and balance calculation diagram — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 3-17 (U.S. Government work, public domain).*


The vocabulary is small and exact. **Weight** is mass under gravity, recorded for aircraft purposes in pounds or kilograms as the fleet standard requires. The **datum** is the fixed reference plane from which all horizontal distances are measured — often at or ahead of the nose. The **arm** is the distance of an item from the datum, and the **moment** is weight multiplied by arm: the measure of how much an item's position, as well as its size, affects balance. The **centre of gravity** is total moment divided by total weight — the single point at which the aircraft balances — and it must fall inside the certified **CG range** for the aircraft to be operated as its documents assume. An item far from the datum moves the CG far more than the same weight near it, which is why a small repair in a tail cone can matter more than a larger one near the wing box.

<img src="/figures/originals/sample-cg-fig6-4-str1-4-2.jpg" alt="Sample CG range chart" width="720" loading="lazy" decoding="async">

*Figure — Sample CG range chart — the original figure from FAA-H-8083-1B, Aircraft Weight and Balance Handbook, Figure 6-4 (U.S. Government work, public domain).*


Repairs sort themselves by consequence. The aircraft's own documentation defines what counts as a **negligible weight change** — a threshold below which the existing weight and balance figures may stand — and repairs below that threshold are still recorded as work performed, even though the numbers are not revised. Above the threshold, the change must be calculated: the weight added or removed, at its arm, produces a moment change, and the aircraft's empty weight, empty-weight CG and associated records are amended by a person authorized to do so, using the aircraft's **weight and balance report** and equipment list as the living documents. Removed items, substituted items and added ballast all enter the same arithmetic; there is no informal category of "about the same."

The deeper discipline is knowing when calculation is not enough. A repair or alteration large enough to change the aircraft's structure significantly, the installation or removal of major equipment, or any case where the records no longer reflect the aircraft as it stands, can require the aircraft to be **re-weighed** — placed on scales or load cells, levelled, drained and configured as the weighing procedure specifies, and its empty weight and CG established by measurement rather than by arithmetic. Weighing is done to the manufacturer's procedure, in still air, with calibrated equipment, and its results replace the calculated figures. The structures technician's part in it is honesty upstream: every repair recorded, every weight change declared, so that the calculated record the operator relies on between weighings is true.

It is worth stating why this lesson sits in a structures course at all. Weight and balance errors rarely announce themselves on the ground. They announce themselves in handling, in performance, in a stall that arrives early or a rotation that does not — which is to say, in flight, where the technician is not present. The repair that was "only a doubler" in the tail, unrecorded, joined to the equipment change that was "about the same," unrecorded, is how an aircraft's paper CG quietly parts company with its real one. The CARs and Standard 571 framework for maintenance records, and the operator's own system, exist to prevent exactly that drift: the record is the aircraft, for every person who flies or loads it after you.

**On the ramp:** for every repair, answer in writing, not in your head: what weight went on, what came off, at what arm, and is the change negligible under this aircraft's own definition? If it is not negligible, the weight and balance record changes before the aircraft flies — not at the next weighing, not when someone asks.

**Key terms:** *Datum* — the fixed reference plane from which all arms and stations for balance purposes are measured. *Moment* — weight multiplied by arm; the measure of an item's effect on balance, combining its size and its position. *Centre of gravity (CG)* — total moment divided by total weight; the balance point that must remain within the certified range. *Negligible weight change* — a change below the threshold defined in the aircraft's documentation, which does not require revision of the weight and balance figures.


---

## Lesson 4.3 — Procedures: Recording Work, Releases and Structural Documentation

A repair that is not recorded did not, in the eyes of the system, happen — and a repair recorded wrongly is worse, because the false record will be trusted. **Maintenance procedures** for structural work are the chain that connects the physical job to the legal one: approved data selected before the work, work performed to that data, inspections made at the points the data requires, and a complete entry signed by a **maintenance release** at the end. This lesson follows that chain in the order a real structural job travels it.

The chain starts before the first fastener is removed. The task is defined — by a defect report, an inspection finding or a scheduled task — and the **approved data** for it is identified: the SRM repair, the manufacturer's instruction, or, for damage outside published data, a repair design approved through the proper channel. In Canadian practice the distinction that matters is between **approved data**, which has been accepted through the regulatory process for that repair, and **acceptable data**, general practice material — AC 43.13 is the classic example — which supports work only where the regulations and the operator's system allow it and never overrides the manufacturer's data for a specific aircraft. A major repair, in particular, stands on approved data or it does not stand at all. Parts entering the job carry their own documentation: traceability and certification appropriate to the part, so that the record can show not only what was done but what it was done with.

During the work, procedure is inspection at the right moments. Structural repairs contain **hidden stages**: the prepared surface before the doubler closes it, the inside of a box section before the panel goes back, the primer before the topcoat. The data and the organization's procedures define inspection points — including, where required, inspection by a second, independently authorized person — and a stage passed without its inspection cannot be inspected afterwards without opening the work again. Dimensions, fastener installations and damage measurements are recorded as they are made, in figures, because "within limits" written later from memory is not a measurement. Deviations are not absorbed silently: if the damage is larger than the figure allows, if a hole is misdrilled, if the repair as designed cannot be installed, work stops and the data question goes back to its source. The technician does not enlarge a repair on personal authority.

The closing act is the **technical record entry** and the release. A complete entry states what was done, where on the aircraft, to what data — document, chapter, figure and revision — with what parts, and what consequential actions were taken: weight and balance amendment, non-destructive testing, alignment checks, functional checks of anything disturbed. Airworthiness directives and service information complied with are recorded as such. The **maintenance release**, signed by an appropriately licensed AME exercising the privilege under the CARs and Standard 571, certifies that the work was performed in accordance with the applicable airworthiness requirements. It is signed for the work actually done and inspected — no more, no less — and supplementary sheets, repair sketches and NDT reports are attached or referenced so the entry remains intelligible to a stranger in ten years, which is the true test of a record.

Structural documentation outlives everyone who made it, and that is its purpose. The next technician to open that bay will plan from your entry; an investigator reconstructing the aircraft's history will reason from it; the weight and balance record, the damage and repair file, and the continuing airworthiness programme all draw from it. Write the entry you would want to inherit: factual, referenced, complete, and free of both boasting and vagueness.

**On the ramp:** apply the stranger test before you sign: could a competent technician, ten years from now, with only your entry and its references, reconstruct exactly what was done, to what data, and what was found at each hidden stage? If not, the job is not finished — the metal is done, the repair is not.

**Key terms:** *Approved data* — data accepted through the regulatory process as the basis for a specific repair or alteration; major repairs stand on it. *Acceptable data* — general practice data, such as AC 43.13, usable only where the system allows and never overriding manufacturer data. *Maintenance release* — the signed certification that work was performed in accordance with the applicable airworthiness requirements. *Technical record* — the permanent record of work on an aircraft, including entries, references, parts certification and consequential actions.

---

## Lesson 4.4 — Servicing and General Practices: Jacking, Shoring and Alignment

Before structure can be repaired it must be supported, and an aircraft on jacks is an aircraft in an unnatural state: tons of structure resting on a few small pads, with its gear — its designed support — hanging free. **Jacking** and **shoring** are therefore procedures, not improvisations, taken from the aircraft maintenance manual for that type, with its stated jack points, capacities, sequence and safety conditions. The general practices in this lesson are the common shape of those procedures; the manual for the aircraft in front of you governs every number in them.

<img src="/figures/originals/airplane-on-fig5-4-str1-4-4.jpg" alt="Airplane on jacks" width="720" loading="lazy" decoding="async">

*Figure — Airplane on jacks — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 5-4 (U.S. Government work, public domain).*


Preparation decides most of the outcome. The aircraft is positioned on a level, sound floor — hangar floor, not ramp slope — with enough clearance around it, chocked and grounded as required, and made as light and stable as the procedure requires: fuel state, removable equipment and control positions all as the manual states. **Jacks** are inspected before use: capacity plate legible and sufficient for the load at that point, hydraulic fluid correct, safety locks and collars serviceable, pad and adapter correct for the jack point. The **jack points** themselves are designed fittings or reinforced locations identified in the manual; a jack placed under convenient-looking skin or an unreinforced frame will go through the structure rather than lift it, and that failure happens suddenly, under load.

<img src="/figures/originals/airplane-on-fig6-20-str1-4-4.jpg" alt="Airplane on jacks with load cells in use" width="720" loading="lazy" decoding="async">

*Figure — Airplane on jacks with load cells in use — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 6-20 (U.S. Government work, public domain).*


The lift itself is a crewed, commanded operation. One person directs; jacks are raised evenly, in the sequence and increments the manual gives, keeping the aircraft level as it rises, because a wing lifted well ahead of the fuselage twists structure that was never designed to carry its weight that way. As soon as the aircraft is at working height, the safety devices go on: jack safety collars or locks set, and **shoring** — stands, trestles and cribbing placed under the designated support points — installed so that the structure is supported by more than hydraulic pressure alone. No one works under a load carried only by a jack's hydraulics; seals weep, valves are knocked, and gravity is patient. Shores are snug, not jacking: they support and steady without lifting or distorting the structure, and their positions are chosen from the manual, clear of the repair area and of anything that must move. Lowering reverses the discipline: area clear, shores removed in order, aircraft lowered evenly, gear locks and ground equipment restored, and the whole evolution recorded where the organization's procedures require it.

**Alignment** is the other half of servicing structure, because repairs and incidents both raise the question: is the airframe still true? Alignment checks compare the aircraft's geometry against the manufacturer's datum points — fuselage stations, waterlines and reference marks built into the structure for this purpose. The classic methods are simple instruments honestly used: **levelling** the aircraft laterally and longitudinally by the manual's levelling points, then checking symmetry — comparing corresponding measurements left and right, diagonals between fixed points, and the positions of wings, tail and engine mounts against their stated limits. A **plumb line**, a transit or a laser level serves according to the procedure; the instrument matters less than the discipline of measuring from the defined points, in the defined aircraft condition, and comparing with limits rather than impressions. After a heavy landing, a ground collision or a major structural repair, these checks are how "it looks straight" is replaced by "it measures straight" — and a finding outside limits goes back to the manual and, where the manual ends, to the manufacturer, not to a hangar opinion.

<img src="/figures/originals/symmetry-check-fig2-87-str1-4-4.jpg" alt="Typical measurements used to check aircraft symmetry" width="720" loading="lazy" decoding="async">

*Figure — Typical measurements used to check aircraft symmetry — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-87 (U.S. Government work, public domain).*


**Fire protection** belongs to servicing because structural work manufactures fire risk: grinding throws sparks, welding and heat guns are open ignition, solvents and sealants give off flammable vapours, and fuel tanks and lines are opened, drained and purged in the same bays. The servicing discipline is layered. First, know the fire classes and the extinguishers provided for them — the wrong agent on an electrical or fuel fire can spread it or kill the operator — and know where the nearest extinguisher, alarm and exit are before the work starts, not during it. Second, control the ignition: hot work is done under the organization's permit discipline where it applies, with combustibles removed or shielded, fuel systems in the state the manual requires, and a **fire watch** posted during the work and for the period after it that procedures state, because smouldering insulation and hidden vapour ignite late, not early. Third, control the fuel side: ventilation where vapours gather, bonding and grounding against static during fuel handling (the bonding of Lesson 13.3 doing double duty), no unapproved electrical equipment in vapour areas, and spilled fuel treated as a fire scene until it is cleaned and the area declared clear. A structures technician who can weld is only half qualified; the other half is never giving the weld a fire to start.

Ground handling closes the lesson: towing by the approved points and bars, mooring where weather demands it, control locks and blanks fitted and — critically — recorded and removed, and the area around a jacked or opened aircraft controlled, because the most dangerous moment for structure is often a vehicle, a ladder or a rushed colleague, not the repair itself.

**On the ramp:** treat a jacked aircraft as a loaded structure, not a parked one: manual open at the jacking page, one person commanding, safety locks on, shores in, nobody underneath on hydraulics alone. And when the job ends, the aircraft comes down as deliberately as it went up.

**Key terms:** *Jack point* — a designed, reinforced location identified in the manual at which a jack may lift the aircraft. *Shoring* — stands, trestles or cribbing placed under designated points to support and steady the aircraft independently of jack hydraulics. *Levelling* — bringing the aircraft to its reference attitude using the manual's levelling points, as the basis for alignment checks. *Symmetry check* — comparison of corresponding measurements on left and right sides and diagonals between fixed points, against the manufacturer's limits.

**Licence bridge:** this module serves the Structures subjects of the Transport Canada AME examinations for the **S** rating, as set out in **TP 14038**, the *Study and Reference Guide — Aircraft Maintenance Engineer Technical Examinations* — drawings, weight and balance, maintenance procedures and servicing among them. The written examinations are Transport Canada's, and the pass mark is **70 percent**. Hold the honest division clearly: this course covers the whole subject for understanding, while the examination tests the programme TP 14038 defines for the S rating. In real work, neither governs a repair — approved data does: the structural repair manual, the aircraft's maintenance and weight and balance manuals, and the CARs and Standard 571 framework under which the work is recorded and released.

## Module 4 Glossary

| Term | Meaning |
|---|---|
| Title block | The block on a drawing giving number, title, scale, material, revision status and approvals |
| Revision block | The record on a drawing of changes made and when; work is done to the current revision |
| Third-angle projection | The projection system in which the view above the front view shows the object from above; identified by symbol in the title block |
| Fuselage station | Distance in inches from the reference datum along the fuselage, locating structure longitudinally |
| Waterline | A horizontal reference plane measuring height in the aircraft's coordinate system |
| Butt line | Distance left or right of the aircraft centreline in the coordinate system |
| SRM | Structural repair manual: the manufacturer's approved repairs and allowable damage limits for a type |
| Allowable damage limits | Manufacturer limits within which damage may remain, after defined treatment and recording |
| Datum (weight and balance) | The fixed reference plane from which arms are measured for balance calculations |
| Moment | Weight multiplied by arm; an item's combined size-and-position effect on balance |
| Centre of gravity | Total moment divided by total weight; must remain within the certified range |
| Negligible weight change | A change below the threshold in the aircraft's documentation, not requiring revision of the balance figures |
| Approved data | Data accepted through the regulatory process as the basis for a specific repair or alteration |
| Maintenance release | The signed certification that work met the applicable airworthiness requirements |
| Jack point | A designed, reinforced location at which a jack may lift the aircraft |
| Shoring | Independent stands or cribbing supporting the aircraft so no load rests on hydraulics alone |


