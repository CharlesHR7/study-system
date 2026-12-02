# C02 — Drawings, Diagrams, Charts & Station Systems

**Compass sheet · Layer 1 (Universal Technical Core) · Class B**
**Status:** PRODUCTION — Wave 6, 1 Dec 2026.
**Language:** English only (owner's simplification, 1 Dec 2026 — sheet production is EN; existing live trilingual Compass content is untouched).

**Fonte workbook (mandatory field):** FAA-H-8083-30B, *Aviation Maintenance Technician Handbook — General* (2023) — **Chapter 4, "Aircraft Drawings"** (printed pp. 4-1–4-25), read in full for this production. No co-source was needed: every internal subject of this topic lives in Ch. 4 itself.
**Curricular anchors:** TC TP 14038E, Standard Practices (Licence M), Topic 4.0 "Aircraft Drawing" (subtopics 4.1 Types of drawings · 4.2 Interpretation of drawings, diagrams and charts · 4.3 Station diagrams, per the AME bank's TP topic structure) · FAA AMT-General (ACS FAA-S-ACS-1) · ANAC MMA Básico BAS.03. **Boundary (v2 listing):** the station/datum arithmetic is *shared* with **C09** (Weight & Balance), which owns the datum as a weighing concept — this sheet owns the station system as a *drawing location system*; repair-drawing practice in the SRM sense is exercised in the A02 wave (FAA-H-8083-31B Ch. 4 is Aircraft Metal Structural Repair, not a drawings chapter — see the wave-6 confrontation report).

**Agency badges (badge rule — scope AND depth demonstrated):**
- **TC — BADGE.** TP 14038E SP-M 4.1–4.3 scope maps one-to-one onto the internal subjects of 30B Ch. 4 (§1 below); depth R (recognition/identification) confirmed against the AME SP 4.0 bank (15 items) and the S-bank drawings set ST-050 (10 items) — the items demand identifying drawing types, line types, blocks and station meanings, with only light arithmetic (scale, tolerance, station differences), which this sheet also teaches.
- **FAA — BADGE.** 30B is the FAA's own AMT-General workbook; its Ch. 4 is the reference text behind the General exam's drawing knowledge. Depth R.
- **ANAC — BADGE.** Básico BAS.03 drawing subjects are covered by the same internal subjects; PT-BR terminology and metric worked twins are produced in the ANAC delta (D-ANAC02) and are not repeated here. Depth R.
- **EASA — NO BADGE (reference only).** Part-66 Appendix I not yet imported; depth L2 provisional **[VERIFY]**. This sheet may be read as reference for EASA study; no EASA exam coverage is claimed.

> **Read the original:** FAA-H-8083-30B, Chapter 4 — available in the Library. This sheet is a study aid and an index into the handbook; it does not replace reading it. (Owner's Law 2 — non-substitution.)

**Presentation contract:** each numbered group in §4 is one click-to-expand unit; this sheet opens as the §1 topic map, never as one long page.

**Figures for the integration batch (branch 1 — public domain, US government work):** the handbook's own figures are the first-choice visuals for this sheet. The integration batch should carry, with figure numbers: **Fig. 4-4A–4-4H** (the title-block family: title block, number block, bill of materials, revision block, notes, zone numbers, allowances & tolerances, scale), **Fig. 4-10** (station numbers — FS/WL/BL on the aircraft), **Fig. 4-11** (orthographic projection, the glass box), **Fig. 4-24** (the meaning of lines — the line-type/weight table), **Fig. 4-25** (correct use of lines), **Fig. 4-26** (dimensioning holes), **Fig. 4-27** (standard material symbols), **Fig. 4-28** (shape symbols), **Fig. 4-29** (electrical symbols), **Fig. 4-30** (reading views — hole vs. boss), **Fig. 4-32** (nomogram). Supporting examples if space allows: Figs. 4-3/4-4/4-5 (detail/assembly/installation drawings), 4-6–4-9 (the four section types), 4-16/4-17 (pictorial types, exploded view), 4-18–4-21 (the four diagram types), 4-22/4-23 (the two flowchart types), 4-31 (steps in sketching), 4-33 (digital image).

---

## 1. Topic map

Official scope (TP 14038E SP-M 4.0), observed frequency (Hangar 101 AME bank — SP 4.0 set, 15 questions; S-bank ST-050 set, 10 questions; ST-110-008 — confronted against 30B Ch. 4 in this wave; see `confronto-drawings.md`) and study priority (house editorial judgement) are kept separate, per the terminology discipline. Depth: **R** = recognition/identification dominant. EASA depth is provisional **[VERIFY]** throughout.

| Subtopic (workbook subjects grouped under the TC anchor) | Internal subjects (from the workbook) | TC | FAA | ANAC | EASA* | Status | In the AME bank |
|---|---|---|---|---|---|---|---|
| **4.1 Drawing types & the drawing as a language** | Drawing as the draftsman's language; purpose & function (the engineer↔worker link; prints/blueprints); computer graphics — CAD, CADD, CAM, CAE (Ch. 4, Introduction + Computer Graphics + Purpose & Function) | R | R | R | L2 | In curriculum · directly assessed | — (framing; types assessed below) |
| **4.1 Care & use of drawings** | Handling, no unauthorised marks, refold on the original folds (Ch. 4, Care & Use of Drawings) | R | R | R | L2 | In curriculum · workbook breadth | — |
| **4.1 The three drawing classes** | Detail drawing; assembly drawing; installation drawing (Ch. 4, Types of Drawings) | R | R | R | L2 | In curriculum · directly assessed | SP-040-001, 002, 003 · ST-050-020* |
| **4.1 Sectional views & detail views** | Full, half, revolved and removed sections; section (crosshatching) lines; the detail view (Ch. 4, Sectional View Drawings + Detail View) | R | R | R | L2 | In curriculum · directly assessed | ST-050-004 |
| **4.1 Identification blocks** | Title block (six contents); drawing/print numbers and the number block; reference numbers; dash numbers and LH/RH parts; universal numbering system (size digits/letters); drawing standards (ISO/ANSI) (Ch. 4, Title Blocks + numbering blocks) | R | R | R | L2 | In curriculum · directly assessed | SP-040-004 · ST-050-001 |
| **4.1 Parts, changes & finding your place** | Bill of material; revision block; notes and leader-tied notes; zone numbers (read right to left); application (Ch. 4, Other Drawing Data) | R | R | R | L2 | In curriculum · directly assessed | SP-040-011, 012 · ST-050-007, 010 |
| **4.2 Orthographic projection** | Applied geometry; the six views and their arrangement; one-, two- and three-view drawings; half views (Ch. 4, Methods of Illustration) | R | R | R | L2 | In curriculum · directly assessed | SP-040-005 · ST-050-005 |
| **4.2 Pictorial drawings** | Perspective; isometric; oblique; exploded view (and where each is used — AMM/SRM/IPC) (Ch. 4, Pictorial Drawings) | R | R | R | L2 | In curriculum · directly assessed | ST-050-009 |
| **4.2 Diagrams & flowcharts** | Installation, schematic, block and wiring diagrams; troubleshooting and logic flowcharts (Ch. 4, Diagrams + Flowcharts) | R | R | R | L2 | In curriculum · directly assessed | SP-040-010 |
| **4.2 Lines and their meanings** | The line family: center, dimension, extension, sectioning, phantom, break, leader, hidden, outline/visible, stitch, cutting/viewing plane; three line widths (Ch. 4, Lines and Their Meanings + Fig. 4-24) | R | R | R | L2 | In curriculum · directly assessed | SP-040-006, 007, 008, 011 · ST-050-002, 003, 004 |
| **4.2 Drawing symbols** | Material symbols (section lining); shape symbols; electrical symbols (Ch. 4, Drawing Symbols + Figs. 4-27/4-28/4-29) | R | R | R | L2 | In curriculum · awareness here | — (electrical-symbol depth in V02/V04) |
| **4.2 Dimensions, tolerances, finish & scale** | Dimensioning rules (diameter D/DIA, radius R, centre-to-centre holes); allowances & tolerances; finish marks; scale and why the stated dimension governs (Ch. 4, dimensioning blocks + Fig. 4-26) | R | R | R | L2 | In curriculum · directly assessed | SP-040-009 · ST-050-006, 008 |
| **4.2 Reading & interpreting a drawing** | The systematic reading procedure; one view is never enough (hole vs. boss); inches unless marked, metric in mm; the print (title-block) tolerance (Ch. 4, Reading and Interpreting Drawings + Fig. 4-30) | R | R | R | L2 | In curriculum · directly assessed | SP-040-012 · ST-050-010 |
| **4.2 Graphs, charts & nomograms** | Reading x/y graphs and charts (notes and legend first); the nomogram — two knowns give the third (Ch. 4, Graphs & Charts + Fig. 4-32) | R | R | R | L2 | In curriculum · workbook breadth | — (graph work also in C01) |
| **4.2 Sketches & legacy media** | Sketching techniques and the repair sketch; care of drafting instruments; microfilm & microfiche; digital images (Ch. 4, Drawing Sketches + closing blocks) | R | R | R | L2 | In curriculum · workbook breadth | — |
| **4.3 Station systems** | Fuselage stations from the datum; waterline (vertical); buttock line / butt stations LBL & RBL (lateral); wing and stabilizer stations from the centreline (Ch. 4, Station Numbers & Location Identification + Fig. 4-10) | R | R | R | L2 | In curriculum · directly assessed | SP-040-013, 014, 015 · ST-110-008 |

\* ST-050-020 sits in the S-bank draft set (outside the live bank) and is listed in the confrontation report's triage, not in the confronted counts.

**Study priority (house judgement, labelled as such):** the line family first — it is pure pattern recognition and the bank tests it from every angle; the three drawing classes and the four diagram types next (one definition each, endlessly confused with each other); the identification blocks after that (title/revision/bill of material are three separate answers to three separate questions); station systems last but carefully — the arithmetic is trivial, the traps are directional (what increases, from what, in which direction).

---

## 2. Key concepts

Concept-library entries. C02 **references** CON-DATUM (from C09 — the fixed reference point; here it anchors the station system) and **introduces** the concepts below. Each term is defined where it is introduced, in plain language.

- **CON-DETAILDRAWING — Detail drawing.** The drawing of one single part. It gives everything needed to make that part: size, shape, material, finish and method of manufacture, in lines, notes and symbols.
- **CON-ASSEMBLYDRAWING — Assembly drawing.** The drawing of an object made of two or more parts. Its main job is to show how the parts relate to each other in the fitted assembly; detail drawings of the individual parts usually accompany it.
- **CON-INSTALLDRAWING — Installation drawing.** The drawing that shows a part or assembly in its final installed position in the aircraft, with the dimensions that locate it relative to the surrounding parts and structure.
- **CON-TITLEBLOCK — Title block.** The identification block of a drawing, usually in the lower right corner. It carries the drawing number, the name of the part or assembly, the scale, the date, the firm's name, and the names of the draftsman, the checker and the approver.
- **CON-DASHNUMBER — Dash numbers.** When several details share one drawing, each gets the drawing number plus its own dash number (40267-1, 40267-2). Dash numbers also distinguish left-hand from right-hand parts: the left-hand part is the one shown; the right-hand part is called out in the title block as "opposite" (some firms use odd numbers for LH, even for RH).
- **CON-BOM — Bill of material.** The list, usually in ruled columns on or with the drawing, of the parts and materials needed to fabricate or assemble the component: part number, name, material, quantity required and source. On an assembly drawing each item carries a number in a circle or square that points to the item.
- **CON-REVISIONBLOCK — Revision block.** The block that records every approved change to a drawing: the identification symbol (letter or number), the date, the nature of the change, the authority for it, and who made it. It is how the user confirms the change level of the print in hand.
- **CON-ZONENUMBERS — Zone numbers.** The letters and numbers printed on a drawing's borders, used like the grid on a map to locate a point, a part, a section or a view on a large drawing. Zone numbers read from **right to left**.
- **CON-ORTHOGRAPHIC — Orthographic projection.** Showing an object by separate flat views — front, top, bottom, rear, right side, left side — each drawn as seen looking straight at that side. Only the views needed are drawn (one-, two- and three-view drawings are the most common); the front view is the principal view, and side/top/bottom views sit in their matching positions around it.
- **CON-SECTIONVIEW — Section view.** A view made by imagining part of the object cut away at a cutting plane, so the inside shape and construction show. The cut surfaces are marked with section (crosshatching) lines. Kinds: **full** (plane passes through the whole object), **half** (plane goes halfway; used on symmetrical objects to show inside and outside together), **revolved** (the cross-section is drawn on the view itself), **removed** (the cross-section is drawn beside the view, often larger).
- **CON-EXPLODEDVIEW — Exploded view.** A pictorial drawing that pulls the parts of an assembly apart along their assembly axis, keeping their relative positions, so the order and relationship of assembly can be seen. Used heavily in Illustrated Parts Catalogues (the view's numbers match a parts list) and in maintenance instructions.
- **CON-SCHEMATIC — Schematic diagram.** A diagram that shows how a system *works*: components are placed in functional order relative to each other, not where they physically sit in the aircraft, and not at their true size or shape. The tool for troubleshooting and training. Its neighbours, not to be confused with it: the **installation diagram** (identifies components and shows their location in the aircraft), the **block diagram** (components as labelled rectangles joined by interface lines — the simplified relationship), and the **wiring diagram** (the actual electrical wiring and circuitry, coded for identification).
- **CON-HIDDENLINE — Hidden line.** A line of short, evenly spaced dashes (medium weight) that shows an edge or contour that exists but cannot be seen in that view.
- **CON-CENTERLINE — Centerline.** A line of alternating long and short dashes (thin) that marks the centre of an object or part of one — the axis of a round part, the centre of a hole, circle or arc. Where two centerlines cross, the short dashes intersect.
- **CON-PHANTOMLINE — Phantom line.** A line of one long dash and two short dashes (thin) that shows the alternate position of a moving part, or the relative position of a related part that is not itself drawn.
- **CON-LEADERLINE — Leader line.** A solid line with one arrowhead, running from a note, number or other reference to the exact part or feature it applies to.
- **CON-TOLERANCE — Allowance and tolerance.** A dimension may be allowed to vary: the **plus** figure is the maximum variation, the **minus** figure the minimum. The **tolerance** is the sum of the two (the total permitted variation). If both allowances are equal they are written ±. A general **print tolerance** in the title block covers every dimension that carries no tolerance of its own.
- **CON-DRAWINGSCALE — Drawing scale.** The ratio between the size on the drawing and the size of the real part: 1:1 is full size, 1:4 is quarter size. Because a copy of a print can come out slightly off size, the **stated dimensions govern** — never scale a measurement off the paper when a dimension is given.
- **CON-STATION — Station numbers.** The aircraft's built-in coordinate system for locating any point. **Fuselage stations (FS)** measure distance aft from the datum (station zero, usually at or ahead of the nose; sometimes another manufacturer-chosen point). **Waterline (WL)** measures height from a horizontal reference plane. **Buttock lines (BL)** measure distance left (LBL) or right (RBL) of the aircraft centreline. Wing and stabilizer stations are measured from the centreline in the same way.
- **CON-NOMOGRAM — Nomogram.** A graph built from three sets of data: knowing any two, you read off the third — typically three parallel scales where a straight edge laid across two known values crosses the third scale at the answer.

---

## 3. Formulas & relations

This topic is a recognition topic; its few relations are the ones the bank actually computes with. Every relation below is printed in, or is the printed method of, 30B Ch. 4.

| Quantity | Relation | Units | Conditions of application | Aeronautical application | Typical error |
|---|---|---|---|---|---|
| Actual size from a scaled drawing | actual = measured on drawing × denominator of the scale | in, mm | Scale stated as 1:n (drawing is 1/n of full size) | Checking an undimensioned length (stated dimensions still govern — §4, Unit 4.2f) | Dividing instead of multiplying (inverting the scale) |
| Drawing size from the actual part | drawing = actual × (1 ÷ n) | in, mm | Same | Laying out a reduced drawing | Using n instead of 1/n |
| Tolerance (unequal allowances) | tolerance = plus allowance + minus allowance | in, mm (decimal) | Dimension given as nominal +a / −b | 0.225 +0.0025/−0.0005 → tolerance 0.0030 (Ch. 4's own example) | Reporting only one side (±0.0025 is NOT the tolerance) |
| Tolerance (equal allowances) | tolerance = 2 × the ± figure | in, mm | Dimension given as nominal ± a | 0.225 ± 0.0025 → tolerance 0.0050 (Ch. 4) | Halving it |
| Acceptable range | from (nominal − minus allowance) to (nominal + plus allowance) | in, mm | Same dimension | 6.35 mm ± 0.05 → 6.30–6.40 mm acceptable | Accepting a part outside the band because it is "close" |
| Distance between two stations | distance = higher station − lower station | in | Same station family (both FS, both WL, both BL) | Damage located "between stations 210 and 228" spans 18 in | Adding the two stations |
| Midway station | midway = (station 1 + station 2) ÷ 2 | in | Same family | Station 180 and station 216 → midway 198 | Taking the full offset instead of half |

---

## 4. Summary

*Each numbered group is one collapsible unit in the Compass (§0.5 presentation contract). Statements are written from the internal subjects of 30B Ch. 4; worked examples reproduce the handbook's own numbers.*

### Unit 4.1a — The drawing as a language; purpose; computer graphics

- Words alone can be misunderstood — a misplaced comma or a wrong word changes the meaning. Drawings exist to describe objects exactly: drawing is **the draftsman's language**, built from lines, notes, abbreviations and symbols.
- A drawing conveys the construction or assembly of an object: its size and shape, the material, the finish, and how the parts go together.
- Drawings and prints are the **link between the engineers who design the aircraft and the workers who build, maintain and repair it**. A print is a copy of a working drawing; the original blueprint process left white lines on a blue background, and prints may also have white or coloured backgrounds today.
- Modern drawings are made with computers. **CAD** — a computer used in the design of a part or product. **CADD** — design and drafting. **CAM** — a computer used in manufacturing. **CAE** — a computer used in engineering (design, analysis, assembly checks, simulation, maintenance information).
- With CAD the whole aircraft can be designed and assembled in software before it is built (CATIA is the package most airframe manufacturers use), and technicians open drawings and manuals on laptops and mobile devices at the aircraft — views are no longer limited to one, two or three.

### Unit 4.1b — Care and use of drawings

- Drawings are expensive and valuable: handle them carefully, open them slowly so the paper does not tear, and smooth fold lines out instead of bending them backwards.
- Never spread a drawing on the floor or on a surface covered with tools; keep hands free of oil and grease so the print is not soiled or smudged.
- **Never make notes or marks on a print** — they can confuse others and lead to incorrect work. Only authorised individuals may change a print, and they must sign and date the change.
- When finished, fold the drawing on its **original folds** and return it to its proper place.

### Unit 4.1c — The three classes of drawing

- Drawings divide into three classes: **detail, assembly and installation**.
- A **detail drawing** describes a **single part**: by lines, notes and symbols it gives the size, shape, material and methods of manufacture for making that one part. Several small parts' detail drawings may share one sheet.
- An **assembly drawing** describes an object made of **two or more parts**; its primary purpose is to show the **relationship of the various parts**. It is usually more complex than a detail drawing and is often accompanied by detail drawings of its parts.
- An **installation drawing** gives everything needed for a part or assembly in its **final installed position** in the aircraft: the dimensions that locate it relative to the other parts, plus reference dimensions useful for later shop work.

### Unit 4.1d — Sectional views and detail views

- A **section (sectional) view** is made by cutting away part of the object to show the shape and construction at the cutting plane. Cut surfaces are shown with **section lines (crosshatching)**.
- A **full section** is used when interior construction or hidden features cannot be shown clearly from outside — the cutting plane passes through the whole object.
- A **half section** runs the cutting plane only halfway across; the other half stays an exterior view. It is used on **symmetrical** objects to show interior and exterior together.
- A **revolved section** is drawn directly on the exterior view and shows the cross-section shape of a part (the spoke of a wheel, for example).
- A **removed section** is drawn off to one side, often at a larger scale; sections A-A and B-B show the object's shape at cutting planes A-A and B-B, drawn to the same scale as the principal view.
- A **detail view** shows only part of the object, enlarged and in greater detail than the principal view; on the principal view the part shown in detail is usually encircled by a heavy line.

### Unit 4.1e — Title block, numbers and standards

- Every print carries a **title block**, usually in the lower right corner (sometimes a strip across the bottom). Its contents: (1) the drawing number, (2) the name of the part or assembly, (3) the scale, (4) the date, (5) the name of the firm, (6) the names of the draftsman, the checker and the approver.
- The **drawing (print) number** also appears in a number block in the title block's lower right corner, and may be repeated near the top border, in the upper right corner, or on the back at both ends so it shows when the print is folded or rolled. A multi-sheet print states the sheet number and the total ("sheet 3 of 3") in the number block.
- **Reference numbers** in the title block point to the numbers of other prints. **Dash numbers** distinguish several details on one drawing (40267-1, 40267-2) and distinguish left-hand from right-hand parts: the left-hand part is always the one shown, the right-hand is called out above the title block (e.g., "470204-1LH shown; 470204-2RH opposite"); some firms use odd numbers for LH and even for RH.
- The **universal numbering system** identifies standard drawing sizes inside the number itself: the first digit 1 = 8½″ × 11″, 2 = 11″ × 17″, 4 = 17″ × 22″, 5 = a width of 17–36″ on a continuous roll; letters are also used — A = 8½″ × 11″, B = 11″ × 17″, C = 17″ × 22″, D = 22″ × 34″, E = 34″ × 44″. The remaining digits identify the drawing; many firms modify the system to their own needs.
- **Drawing standards** cover paper sizes, notes, numbering, geometric dimensioning and tolerancing, abbreviations, and welding, roughness and electrical symbols, in metric and inch, including computer-drafting standards. The common publishers are **ISO** and **ANSI**.
- Near or in the title block, **application** states the specific aircraft, assembly or unique use the drawing applies to (model, system or installation it is unique to).

### Unit 4.1f — Bill of material, revision block, notes, zone numbers

- The **bill of material** lists what is needed to fabricate or assemble the component: part number, part name, the material, the quantity required, and the source of the part or material. On assembly drawings each item is identified by its number in a circle or square, with an arrow to the item. Where there is no bill of material, the data is given directly on the drawing.
- Changes in dimensions, design or material are recorded in the **revision block** (ruled columns beside the title block or at a corner of the drawing). Each change is lettered or numbered and listed against that symbol with the **date, the nature of the revision, the authority for the change, and the name of the draftsman** who made it. All changes must be noted on all existing prints; many title blocks carry a space for the current revision symbol.
- **Notes** give what the conventional drawing cannot, or keep the drawing uncrowded: methods of attachment or construction, alternatives that let one drawing serve different styles, available modifications. A note about one specific part is tied to it by a light line with an arrowhead; grouped notes are numbered consecutively.
- **Zone numbers** are the letters and numerals on the drawing's borders, used like the grid on a map: run horizontal and vertical lines from the letter and numeral given, and where they cross is the area sought — for locating parts, sections and views on large drawings. **Zone numbers read from right to left.**

### Unit 4.2a — Orthographic projection

- **Applied geometry** is the use of lines, angles and figures to represent objects accurately on paper; today software does the projecting, but the view system is unchanged.
- In **orthographic projection** an object has six possible views — front, top, bottom, rear, right side, left side — each drawn as seen looking straight through that side of an imaginary glass box around the object, the box then opened flat.
- It is seldom necessary to show all six: **one-, two- and three-view drawings are the most common**. The **front view is the principal view**; a right-side view sits to its right, a left-side view to its left, top and bottom views above and below it.
- Aircraft drawings seldom show more than two complete views; the rest of the information is carried by detail views and sectional views.
- **One-view drawings** suit objects of uniform thickness (gaskets, shims, plates) with the thickness given in a note, and cylindrical, spherical or square parts whose dimensions all fit in one view. Symmetrical objects in tight space are often shown as **half views**.

### Unit 4.2b — Pictorial drawings

- A **pictorial drawing** shows the object as it appears to the eye, like a photograph — good for general appearance, not for complex forms and exact shapes. Pictorial drawings fill the AMM, SRM and IPC. The four types used are perspective, isometric, oblique and exploded view.
- A **perspective drawing** is the closest to a photograph: some lines converge, so angles and dimensions are **not true**.
- An **isometric drawing** tilts the object so parts of three views show in one three-dimensional view; unlike perspective, its lines stay **parallel** and dimensions are true, as in orthographic projection.
- An **oblique drawing** is like an isometric, except that **two of its three axes are always at right angles** to each other.
- An **exploded view** pulls two or more parts apart along their assembly axis in their relative positions, before assembly. In an IPC its numbers correspond to a list of part numbers; in maintenance instructions it is accompanied by notes explaining the assembly process.

### Unit 4.2c — Diagrams and flowcharts

- A **diagram** is a graphic representation of an assembly or system, showing its parts and the methods or principles of its operation. The mechanic's four types are installation, schematic, block and wiring diagrams.
- An **installation diagram** identifies each component of a system and shows **where it is located in the aircraft** — invaluable for identifying and locating components and understanding the system.
- A **schematic diagram** does **not** show where components sit in the aircraft, nor their true size and shape; it places them **relative to each other within the system** and shows the **principle of operation**. Schematics are the troubleshooting and training tool. Lines are coded so flow can be traced.
- A **block diagram** simplifies a complex system: each component is a **rectangle (block)** with lines to the blocks it interfaces with.
- A **wiring diagram** shows the electrical wiring and circuitry of the aircraft's electrical devices, **coded for identification**; even simple circuits make complicated diagrams, and a thorough knowledge of wiring diagrams and electrical schematics is essential for electrical work.
- A **flowchart** illustrates a sequence or flow of events. A **troubleshooting flowchart** works through a series of yes/no questions — each answer selects the next course of action until a logical solution is reached. A **logic flowchart** uses standardised symbols for logic gates and digital devices, working in binary (1s and 0s) inputs and outputs.

### Unit 4.2d — Lines and their meanings

- Every drawing is made of lines; standardised line types keep them from becoming a meaningless collection. Most drawings use three widths — **thin, medium, thick** — and the difference must be noticeable.
- **Visible (outline) line** — medium-to-wide solid line: every edge and surface that can be seen looking directly at the object.
- **Hidden line** — **short dashes, evenly spaced** (medium): edges and contours that exist but cannot be seen in that view.
- **Centerline** — **alternate long and short dashes** (thin): the centre of an object or part of one; where centerlines cross, the short dashes intersect symmetrically; on very small circles the centerline may be unbroken.
- **Dimension line** — light solid line, **broken at the midpoint** for the measurement figure, with **arrowheads at both ends** showing where the measurement starts and ends; generally parallel to the dimensioned line, placed outside the outline, longest dimension farthest from the object. All dimensions and lettering read from left to right; circular parts are dimensioned by **diameter** (D or DIA), arcs by **radius** (R); hole positions are dimensioned centre-to-centre.
- **Extension line** — very narrow line that extends a side or edge of the object out so a dimension can be placed against it; it has a short break where it leaves the object and runs a little past the dimension line's arrow.
- **Leader line** — solid line with **one arrowhead**: it points to the part or portion that a note, number or reference applies to.
- **Sectioning lines** — generally thin full lines (varying with the material) marking the exposed cut surfaces in a sectional view.
- **Phantom line** — **one long dash and two short dashes** (thin): the alternate position of a part, or the relative position of a missing/related part.
- **Break lines** — show that part of the object is not drawn: short breaks are solid freehand lines; long breaks are solid ruled lines with zigzags; shafts, rods and tubes broken out mid-length have conventional break ends.
- **Stitch lines** — a series of very short dashes (about half the length of hidden-line dashes): stitching or sewing lines on an article; long stitching runs may be stitch lines joined by phantom lines.
- **Cutting plane / viewing plane lines** — the cutting plane line (extra thick in the Fig. 4-24 table) marks the plane where a section is taken; the viewing plane line marks the plane from which a surface is viewed.

### Unit 4.2e — Drawing symbols

- Symbols are the **shorthand of drawing**: they portray a component's characteristics with a minimum of drawing.
- **Material symbols** (section lining) show the kind of material a part is made from — standard patterns exist for cast iron, steel, brass/bronze/copper, aluminium and its alloys, magnesium, rubber/plastic/electrical insulation, wood across and with the grain, cork/felt/fabric and more (Fig. 4-27). The symbol may be used symbolically for a related material when the exact specification is given elsewhere — in the bill of material or a note.
- **Shape symbols** show the shape of an object — square, round (solid or tubular), angle, channel, I-beam sections and the like (Fig. 4-28) — usually shown as a revolved or removed section.
- **Electrical symbols** stand for electrical devices rather than picturing them (Fig. 4-29): once the symbols are known, an electrical diagram can be read for what each unit is, what it does, and how it is connected.

### Unit 4.2f — Dimensions, tolerances, finish marks and scale

- Dimensions are placed on each view where they show the detail best; for holes, diameters and depths are given (counterbore diameters and depths; countersink angle and diameter), usually on a leader with notes for the machining operations (Fig. 4-26). For precision work, sizes are given in decimals.
- **Allowance and tolerance:** where a dimension shows an allowable variation, the **plus figure is the maximum** and the **minus figure the minimum**; the **tolerance is the sum of the two**. Worked example from the handbook: 0.225 +0.0025/−0.0005 — the part is acceptable from 0.2245 to 0.2275, and the tolerance is **0.0030**. With equal allowances, 0.225 ± 0.0025, the tolerance is **0.0050**. Decimal allowances are used when accuracy matters; standard tolerances (e.g., −0.010 or −1/32) may be stated in the title block to apply throughout the drawing.
- Tolerances also state fits: a **positive allowance** is the clearance for a part that must slide or revolve on another; a **negative allowance** is a force fit.
- **Finish marks** indicate a surface that must be machine finished — for appearance and for a closer fit with adjoining parts — and the stated limits and tolerances must be held during finishing. Machined finish is not paint, enamel or plating.
- **Scale:** a drawing may be made full size (**1:1**) or at another scale. Computer drawings zoom freely and printers can change size, and even a 1:1 copy can come out slightly off the original — so **for accurate information, refer to the dimensions shown on the drawing**, never to a measurement scaled off the paper.

### Unit 4.2g — Reading and interpreting a drawing

- A drawing is read **one line at a time**, by a systematic procedure — not all at once.
- On opening a drawing, read first the **drawing number and the description** of the article; then check the **model affected**, the **latest change letter**, and the **next assembly** listed. Only then read the illustrations.
- Get the general shape by scanning all the views; then study one view carefully and refer back and forth to the adjacent view. **Every line is a change in the direction of a surface**, and only another view tells you what the change is: a circle in one view may be a **hole** or a **protruding boss** — the other view decides (Fig. 4-30). Two views do not always describe an object; when three are given, consult all three.
- Then determine size: dimensions are given **in inches unless an inch mark or other unit says otherwise**; many newer drawings are metric, dimensioned in **millimetres**. Part dimensions plus an overall (greatest-length) dimension are customary; a missing overall can be found by adding the part dimensions. Dimensions and tolerances may be written as the two limit figures (e.g., 2.01 / 1.99 for 2 in ± 0.01) instead of with ±.
- Where a dimension carries no tolerance, the **print tolerance** (the general tolerance in the title block) applies.
- Finish the reading with the **general notes**, the **material block**, and the **changes incorporated**, plus any special information near the views and sections.

### Unit 4.2h — Graphs, charts and nomograms

- Graphs and charts convey information graphically: values on the **x and y axes** are projected up and across to arrive at a specific result; computer software turns data into bar graphs, pie charts and other forms.
- When interpreting any graph or chart, **read all the notes and the legend first** — misunderstanding them is how the information gets misread.
- A **nomogram** carries three sets of data: knowing any two gives the third. One type uses three parallel graduated scales — lay a straight edge across the two known values and read the third where the edge crosses its scale; another type reads the third value where x and y values meet one of a series of curved lines (Fig. 4-32 relates aviation fuel, specific weight and temperature).

### Unit 4.2i — Sketches, instruments and legacy media (workbook breadth)

- A **sketch** is a simple, rapid, rough drawing — anything from a pictorial presentation to a multi-view orthographic projection. Technicians sketch to present an idea for a new design, a modification or a repair method.
- To make a sketch: decide which views are necessary, block the views in with light construction lines, complete the details, darken the object outline, sketch extension and dimension lines, and finish with notes, dimensions, title, date and, when necessary, the sketcher's name (Fig. 4-31).
- A **repair sketch** (or a sketch for manufacturing a replacement part) must give all the information the person making the repair or the part needs; how complete it must be depends on its intended use — a purely pictorial sketch need not be dimensioned, a manufacturing sketch must show all construction details.
- **Drafting instruments** are expensive precision tools: keep T-squares, triangles and scales where their edges cannot be damaged, use the drawing board only for drawing, keep compass and divider points protected (e.g., in soft rubber), and never store ink pens uncleaned.
- **Microfilm** (16 mm, or 35 mm for better reproduction of drawings) and **microfiche** (pages in a grid on a card) recorded drawings, catalogues and manuals and need special readers/printers. Manufacturers have largely replaced them with digital storage (CDs, DVDs and other devices), and much older-aircraft information has been transferred — but a well-equipped shop keeps access to both old and new.
- A **digital image** is not a drawing, but a camera image is extremely useful for evaluating and sharing airworthiness information — fatigue cracks, failed parts, design and paint schemes — transmitted rapidly by e-mail/web. Put a measurement scale or a known object (such as a coin) beside the area of concern, and state the exact location of the damage in the message, referenced to fuselage station, wing station, and so forth.

### Unit 4.3a — Station numbers and location identification

- Large aircraft assemblies locate points by a **station numbering system** referenced to fixed reference lines, so any point on the aircraft has an exact address (Fig. 4-10).
- **Fuselage stations (FS):** fuselage station 185 is a location **185 inches from the datum** of the aircraft. The measurement is usually taken from the nose, or zero station — but in some instances it may be taken from the firewall or another point the manufacturer chooses (see Note N-1 in §7).
- **Waterline (WL):** vertical locations are made by reference to the **waterline** — height above a chosen horizontal reference plane.
- **Buttock lines (BL):** locations left and right of the aircraft's longitudinal axis are made by reference to the **buttock line** and are called **butt stations** — LBL to the left of the centreline, RBL to the right.
- The same system locates **wing and stabilizer** points: wing/stabilizer stations are measured from the **centreline, or zero station**, of the aircraft.
- Worked reading (Fig. 4-10): a point called out at FS 222.0, WL 165.5, RBL 229.5 is 222.0 in aft of the datum, at waterline height 165.5, and 229.5 in to the right of the centreline — three coordinates, one exact address.

---

## 5. Application & exam traps

- **The three dash patterns.** Hidden = short dashes only. Center = long-short alternating. Phantom = one long + **two** short. The bank asks all three against each other; learn them as pictures (Fig. 4-24), not as sentences.
- **Detail vs. assembly vs. installation.** One part to be *made* → detail. Parts in *relation* to each other → assembly. A unit in its *installed position* with locating dimensions → installation. The distractors are always the other two classes.
- **Schematic vs. wiring vs. installation diagram.** Function and principle of operation → schematic. Actual wires, coded, for connecting → wiring. Where components physically are → installation diagram. Blocks as rectangles → block diagram.
- **Measuring the print.** A copy can be off size even at 1:1. The stated dimension governs; a scaled-off measurement is a check, never the authority (Unit 4.2f).
- **Scale inversion.** At 1:4 the part is **4×** the drawing; at 1:2 it is **2×**. If your answer is smaller than the paper measurement for a reduced-scale drawing, you divided when you should have multiplied.
- **Tolerance is a sum.** +0.0025/−0.0005 is a tolerance of 0.0030, not 0.0025 and not 0.0020. And a part outside the band — even by 0.02 mm — is out of tolerance (ST-050-008: 6.42 mm against a 6.40 mm maximum).
- **Station directions.** Fuselage stations **increase aft** from the datum; midway between two stations is their average (180 and 216 → 198), not the offset. WL is height, BL is sideways — swapping them is the classic station error (SP-040-014).
- **One view lies by omission.** A circle can be a hole or a boss; only the adjacent view decides (Fig. 4-30). Never read a multiview drawing from a single view.
- **Currency before content.** The revision block (and the change letter) is checked *before* the drawing is used — an old revision can carry old dimensions (SP-040-012, ST-050-010).
- **Zone numbers read right to left**, and they *locate* — they record nothing about changes or parts; those live in the revision block and the bill of material respectively.

---

## 6. Agency complements

- **C09 (Weight & Balance)** shares the datum: C09 owns the datum, arm and moment as weighing concepts and the %MAC computation; this sheet owns the station system as a drawing location language (FS/WL/BL). Items that live in both carry [C02, C09] (SP-040-013/015, ST-110-008).
- **C01 (Mathematics & Physics)** owns measurement systems and conversion and shop graph/chart work; the scale and tolerance arithmetic here is that kit applied to drawings.
- **D-FAA04 (FAA Handbook Values & Worked Examples)** extends the FAA-sealed sheets with the handbook's own worked anchors — Ch. 4's tolerance examples (0.0030 / 0.0050) are carried in §3/§4 of this sheet in that spirit.
- **D-ANAC02 (ANAC PT-BR Terminology & Metric Worked Examples)** carries the PT-BR terms and the metric twins; ANAC drawings are metric (mm) — Unit 4.2g's dimension-reading rules are the bridge.
- **V02 / V04 (Avionics)** own the electrical-symbol depth: Fig. 4-29 is introduced here at awareness level; reading real wiring diagrams and schematics to system depth belongs to the avionics sheets.
- **A02 (Sheet Metal & Metallic Repair)** is where drawing reading is exercised on repair data (FAA-H-8083-31B Ch. 4, Aircraft Metal Structural Repair — a repair chapter, not a drawings chapter).
- **EASA:** no complement is offered; the sheet is reference-only for EASA until Appendix I is imported **[VERIFY]**.

---

## 7. References & traceability

**Fonte workbook — FAA-H-8083-30B, Chapter 4, "Aircraft Drawings" (printed pp. 4-1–4-25)**, by block:
- Introduction; Computer Graphics; Purpose & Function of Aircraft Drawings (pp. 4-1–4-2) → Unit 4.1a.
- Care & Use of Drawings (p. 4-2) → Unit 4.1b.
- Types of Drawings — detail, assembly, installation (pp. 4-2–4-3, Figs. 4-3/4-4/4-5) → Unit 4.1c.
- Sectional View Drawings — full, half, revolved, removed (pp. 4-2–4-3, Figs. 4-6–4-9); Detail View (p. 4-10) → Unit 4.1d.
- Title Blocks; Drawing or Print Numbers; Reference and Dash Numbers; Universal Numbering System; Drawing Standards; Application (pp. 4-3–4-9, Figs. 4-4A/4-4B/4-4H) → Unit 4.1e.
- Bill of Material (Fig. 4-4C); Revision Block; Notes; Zone Numbers (pp. 4-7–4-8, Figs. 4-4D/4-4E/4-4F) → Unit 4.1f.
- Methods of Illustration / Applied Geometry; Orthographic Projection Drawings (pp. 4-9–4-10, Figs. 4-11/4-12/4-13) → Unit 4.2a.
- Pictorial Drawings; Perspective; Isometric; Oblique; Exploded View Drawings (pp. 4-10–4-11, Figs. 4-15/4-16/4-17) → Unit 4.2b.
- Diagrams — installation, schematic, block, wiring; Flowcharts — troubleshooting, logic (pp. 4-11–4-15, Figs. 4-18–4-23) → Unit 4.2c.
- Lines and Their Meanings — centerlines, dimension lines, extension lines, sectioning lines, phantom lines, break lines, leader lines, hidden lines, outline/visible lines, stitch lines, cutting/viewing plane lines (pp. 4-16–4-19, Figs. 4-24/4-25/4-26) → Unit 4.2d.
- Drawing Symbols — material, shape, electrical (p. 4-19, Figs. 4-27/4-28/4-29) → Unit 4.2e.
- Allowances & Tolerances; Finish Marks; Scale (pp. 4-8–4-9, Fig. 4-4G) + dimensioning practice in Lines and Reading blocks → Unit 4.2f.
- Reading and Interpreting Drawings (pp. 4-19–4-22, Fig. 4-30) → Unit 4.2g.
- Graphs & Charts; Reading & Interpreting Graphs & Charts; Nomograms (p. 4-23, Fig. 4-32) → Unit 4.2h.
- Drawing Sketches; Sketching Techniques; Basic Shapes; Repair Sketches; Care of Drafting Instruments (p. 4-22, Fig. 4-31); Microfilm & Microfiche; Digital Images (pp. 4-23–4-25, Fig. 4-33) → Unit 4.2i.
- Station Numbers & Location Identification on Aircraft (pp. 4-7–4-10, Fig. 4-10) → Unit 4.3a.

**Curricular sources per agency:** TC — TP 14038E SP-M 4.0 (4.1/4.2/4.3 as carried by the AME bank's topic structure); FAA — ACS AMT-General, with 30B Ch. 4 as its reference text; ANAC — MMA Básico BAS.03 (per the v2 listing; ANAC manifests in `fontes-anac/`).

**Figures (branch 1, public domain):** the carry list is in the header of this sheet (Figs. 4-4A–H, 4-10, 4-11, 4-24, 4-25, 4-26, 4-27, 4-28, 4-29, 4-30, 4-32 + supporting examples). Figure *numbers* were verified against the chapter's table of contents and in-text references; figure artwork itself is to be pulled from the handbook PDF at integration (see Flag F-1).

**Notes & flags (recorded, not harmonised):**
- **N-1 — the datum's zero point.** Ch. 4 prints both the general rule (stations measured from the nose / zero station) and the exception ("in some instances, it may be taken from the firewall or some other point chosen by the manufacturer"). The sheet teaches both, in that order; the bank's SP-040-013 keys the general rule (see the confrontation report, OBS-1).
- **F-1 — figure content.** The project's 30B text layer interleaves the two-column pages around figure spreads (notably Figs. 4-4/4-5 and 4-21/4-23), so a few captions are garbled in extraction. No figure content is *described* in this sheet beyond its caption and the body text that references it; artwork and exact caption wording are an integration-batch extraction from the PDF, not from the text layer.
- **Coverage check:** every internal subject in the Ch. 4 table of contents maps to a §4 unit above — Introduction, Computer Graphics, Purpose & Function, Care & Use, Types of Drawings, sectional views, title blocks and all numbering/data blocks, allowances & tolerances, finish marks, scale, application, methods of illustration (orthographic, pictorial, diagrams, flowcharts), lines, symbols, reading & interpreting, sketches, drafting-instrument care, graphs & charts, nomograms, microfilm & microfiche, digital images, station numbers. No chapter subject is left uncovered; the legacy-media subjects (microfilm/microfiche, drafting instruments) are summarised at workbook breadth in Unit 4.2i, honestly labelled as breadth, not exam depth.

**Three-review gate (recorded 1 Dec 2026):**
1. **Technical / fidelity — PASS WITH FLAGS.** Every statement in §4 was checked against the Ch. 4 text as read for this production; the two worked tolerance examples and the scale/station relations reproduce the handbook's own numbers (0.225 +0.0025/−0.0005 → 0.0030; ±0.0025 → 0.0050). Flags: N-1 (both datum statements printed, taught in the handbook's order) and F-1 (figure artwork deferred to integration extraction; nothing in the sheet depends on garbled caption text).
2. **Curricular — PASS.** TC SP-M 4.1/4.2/4.3, FAA General and ANAC BAS.03 scopes are covered by the workbook's internal subjects at depth R, matching the bank's demand (26 items confronted in this wave: 15 CONFERE on content and reference; 11 with content CONFERE and a misattributed reference — see `confronto-drawings.md`, dossier candidate D-C02-01). EASA: no badge claimed, L2 provisional [VERIFY].
3. **Examiner — PASS.** §5 is built from the bank's actual confusion patterns (dash patterns, drawing-class swaps, diagram-type swaps, scale inversion, tolerance sum, station direction, revision currency); §4's units are written so each bank item's key can be derived from the sheet alone, and each distractor's refutation is present in the sheet's own statements.

**Gate result: C02 APPROVED FOR INTEGRATION** (integration in one batch later, per the owner's decision of 1 Dec 2026 — this sheet is production only, nothing goes live in this wave).
