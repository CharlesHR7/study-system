# EASA One · Module 7 — Module 05: 7.5 Engineering Drawings, Diagrams and Standards

*Sub-module 7.5 covers the language in which the aircraft is described to the people who maintain it: engineering drawings, diagrams and standards. Its topics run from drawing types and diagrams, symbols, dimensions, tolerances and projections, through the information carried in the title block, to the ways drawings have reached the hangar — microfilm, microfiche and computerised presentation. It closes with the frameworks that organise maintenance data: ATA Specification 100, the aeronautical and other standards a technician meets daily (ISO, AN, MS, NAS and MIL), and the wiring and schematic diagrams through which electrical systems are read.*

---

## Lesson 5.1 — Drawing Types, Symbols, Dimensions and Projections

Before a technician can follow a drawing he must know **what kind of drawing he is holding**, because each type answers a different question. An **assembly drawing** shows how parts fit together and in what relationship; a **detail drawing** describes a single part completely enough for it to be manufactured or inspected; an **installation drawing** shows how a component sits in the aircraft, with its attachments, clearances and connections; and an **exploded view** separates the parts along their assembly axes so that order of assembly — and the identity of every washer and spacer in the stack — can be read at a glance. Choosing the wrong type for the question in hand wastes time; trusting an exploded view for a dimension it never carried is worse.

<img src="/figures/originals/pictorial-drawing-fig4-15-easa-m7-5-1.jpg" alt="Pictorial drawing" width="720" loading="lazy" decoding="async">

*Figure — Pictorial drawing — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 4-15 (U.S. Government work, public domain).*


<img src="/figures/originals/basic-meter-fig12-149-easa-m7-5-1.jpg" alt="Basic meter drawing" width="720" loading="lazy" decoding="async">

*Figure — Basic meter drawing — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 12-149 (U.S. Government work, public domain).*


<img src="/figures/originals/installation-drawing-fig4-5-easa-m7-5-1.jpg" alt="Installation drawing" width="720" loading="lazy" decoding="async">

*Figure — Installation drawing — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 4-5 (U.S. Government work, public domain).*


<img src="/figures/originals/detail-drawing-fig4-3-easa-m7-5-1.jpg" alt="Detail drawing" width="720" loading="lazy" decoding="async">

*Figure — Detail drawing — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 4-3 (U.S. Government work, public domain).*


Drawings speak in **symbols** because symbols are unambiguous in a way words are not. Section lines, centre lines, break lines, cutting-plane arrows, surface-finish marks, weld symbols and the conventional representations of threads, springs and gears all carry fixed meanings defined by drawing standards. The technician does not interpret them by intuition: a symbol means what the governing standard says it means, and where a symbol is unfamiliar the standard — or the drawing's own legend — is consulted before the metal is touched. The same discipline applies to **electrical and fluid symbols** on diagrams, which Lesson 5.4 takes up in their own setting.

**Dimensions and tolerances** are the drawing's contract with the part. A dimension states the intended size; the **tolerance** states how far the actual size may depart from it and remain acceptable. Tolerances may be given directly against the dimension, as limits, or through general tolerance notes that apply where no specific tolerance appears. A part measured outside its tolerance is not "close enough": it is a non-conforming part, whatever the fitter's opinion of its appearance. Closely allied are the fits between mating parts — clearance, interference and transition — which Module 7's next sub-module develops in full; the drawing is where those fits are commanded.

Finally, the drawing must flatten a three-dimensional object onto a sheet, and it does so by **projection**. In **first-angle projection**, long the European convention, the view is placed on the side opposite to the direction of viewing — imagine the object rolled away from the viewer. In **third-angle projection**, the convention of the United States, each view is placed on the side from which it is seen, as if projected onto a transparent box unfolded around the object. The two systems produce mirror-image arrangements of the same views, and **misreading one for the other reverses the part** — a left-hand bracket made right-handed. Drawings that follow the standards carry the projection symbol in or near the title block precisely so the reader never has to guess; Lesson 5.2 shows where to find it. Where views alone cannot show an internal feature, **sections** — views cut on a stated plane — expose the inside, with the cut material shown by hatching.

**On the ramp:** name the drawing type and check the projection symbol before you read a single dimension. Most drawing misreads are not errors of measurement; they are errors of assumption made in the first ten seconds.

**Key terms:** *Detail drawing* — a drawing describing a single part completely enough for manufacture or inspection. *Assembly drawing* — a drawing showing how parts fit together and their relationship in the assembly. *Tolerance* — the permitted variation from a stated dimension within which a part remains acceptable. *First-angle projection* — the projection convention placing each view on the side opposite the viewing direction; the European convention. *Section* — a view showing the object cut on a stated plane, exposing internal features, with cut material hatched.


---

## Lesson 5.2 — Reading the Title Block

Every engineering drawing carries its identity in one place: the **title block**, the framed block of information, conventionally at the lower right of the sheet, that tells the reader what the drawing is, whose it is, what state it is in and how it is to be read. Students are tempted to treat it as administration. It is the opposite: **the title block is the drawing's certificate**, and the technician who reads the drawing without reading its block has accepted a document without checking its credentials.

Work through what the block typically carries. The **drawing number** identifies the sheet uniquely and is the reference used in parts catalogues, manuals and records — the number you quote is the number in the block, not a number remembered from a similar drawing. The **title** names the part or assembly. The **scale** states the relationship between the drawing and the object — and the standing rule follows from it: **never scale a dimension off the paper**; a printed or copied sheet may not be at its stated scale, and dimensions are taken from the figures written on the drawing, never measured from the image. The **sheet number and number of sheets** tell you whether you hold the whole drawing or one page of several — a drawing read without its continuation sheets is a story read without its ending.

The block also carries the drawing's **state of authority**. The **issue or revision status** — a letter, number or date, with a matching change record — states which version this is. Maintenance works to current data: before using a drawing, the technician confirms that its issue matches the current standard for the aircraft, because a superseded drawing may show a part, a torque or a configuration that has been deliberately changed. The block records **approvals and signatures**, the drawing's origin, the material and finish where they are not specified elsewhere, the units of measurement, the general tolerances, and the **projection symbol** that Lesson 5.1 made so important. On multi-sheet and multi-zone drawings, a revision triangle or marker in the field of the drawing ties a changed area back to the change record in the block.

Around the block sit its companions: the **parts list or bill of material**, tabulating every item in the assembly with its part number, quantity and material, and the **change record**, which summarises what each revision altered. Together they answer the three questions that decide whether a drawing can be used: is this the right drawing, is it the current issue, and does it describe the aircraft in front of me — including its modification state? A drawing that fails any of the three is not data; it is history.

The habit this lesson installs is a sequence: **block first, drawing second**. Identify, check issue, note scale, units, projection and general tolerances — then, and only then, read the geometry. Thirty seconds of block-reading prevents the class of error that no amount of careful measuring can afterwards undo, because the error was in the document, not in the hands.

**On the ramp:** if the drawing's issue status cannot be confirmed as current, stop. Working from a superseded drawing is working without data, however familiar the sheet looks.

**Key terms:** *Title block* — the framed information block on a drawing identifying it and stating its scale, issue, units, projection and authority. *Drawing number* — the unique identifier of a drawing, used as the reference in catalogues, manuals and records. *Revision status* — the letter, number or date identifying which issue of a drawing a sheet represents. *Scale* — the stated ratio between the drawing and the object; dimensions are read from figures, never measured off the sheet. *Parts list* — the tabulation of items in an assembly with part numbers, quantities and materials, accompanying the drawing.

---

## Lesson 5.3 — From Microfilm to Screen: How Drawings Reach the Hangar

A drawing is only useful if the current issue reaches the person doing the work, and the history of maintenance data is largely the history of that delivery problem. This lesson follows the three presentations the syllabus names — **microfilm, microfiche and computerised presentation** — because the technician still meets all three, and each has its own failure modes.

**Microfilm** put whole libraries of drawings onto rolls of film. Manufacturers photographed their drawings and manuals at great reduction and distributed the film; the hangar read it on a viewer, printing individual frames when a hard copy was needed. The system's strength was compactness and identical copies; its weakness was **currency and convenience** — updating meant issuing new film, a superseded roll kept in a drawer looked exactly like a current one, and finding one frame among thousands was slow work at the best of times.

**Microfiche** flattened the same idea into cards: each fiche, a sheet of film the size of an index card, carries a grid of page images identified by a header and an index, read on a viewer by row and column. Fiche improved distribution — a revised fiche could replace a single card in the set — and generations of technicians learned their aircraft from it. Its failure modes are the family's failure modes: film scratches and fades, viewers fail, the fiche in the machine may not be the latest issue, and the copy printed from it is only as legible as the frame it came from. The lesson of both media is the one Lesson 5.2 taught for paper: **the medium is never the authority; the issue status is**.

**Computerised presentation** is now the normal route: drawings and manuals delivered as controlled digital data — illustrated parts catalogues, maintenance manuals and wiring diagrams published through the manufacturer's portal or the operator's technical library system, viewed on screen, searched by number and effectivity, and printed frame by frame as the task requires. Done properly, the digital system solves the currency problem at its root: there is one controlled source, superseded issues are withdrawn rather than merely discouraged, and **effectivity** — which data applies to which aircraft serial — can be filtered automatically instead of being judged by eye from a list.

The digital medium brings failure modes of its own, and the syllabus expects the technician to know them. A printout is a snapshot: correct at the moment of printing, uncontrolled from that moment on, and to be discarded after the task rather than filed in a personal folder "for next time." A locally saved copy is worse — it survives revisions invisibly. Access depends on systems, licences and networks that can fail mid-task, which is why organisations keep defined fallbacks. And on screen, zoom flatters detail while hiding context: the note on the next sheet, the zone diagram, the continuation — the reader must navigate the whole drawing, not the magnified corner of it. The medium changed; the discipline did not: **identify the document, confirm its issue and effectivity, use it, and let the controlled source remain the only source**.

**On the ramp:** treat every printout as perishable. If it is not stamped or marked for the task in hand, reprint from the controlled source — the two minutes cost less than one superseded torque value.

**Key terms:** *Microfilm* — drawings and manuals stored as greatly reduced images on rolls of film, read on a viewer. *Microfiche* — a card of film carrying a grid of page images, indexed by row and column. *Computerised presentation* — delivery of controlled maintenance data in digital form through portals and library systems. *Effectivity* — the statement of which aircraft, serials or configurations a piece of data applies to. *Controlled source* — the single authorised channel through which current maintenance data is issued and superseded data withdrawn.

---

## Lesson 5.4 — ATA Specification 100, Standards and Wiring Diagrams

The last lesson of the sub-module deals with the frameworks that let data written by one organisation be used by every other. The first is **ATA Specification 100**, the specification of the Air Transport Association — now Airlines for America — that standardised the **chapter system** by which aircraft technical publications are organised. Under it, every system of the aircraft has its chapter number, and the number means the same system on every type from every manufacturer that follows the spec: the technician who learns that one chapter covers electrical power and another covers the power plant carries that map to every new type he meets. Chapters divide into sections and subjects in a fixed numbering pattern, so a manual reference is not merely a page — it is an address, locating the information by system, subsystem and subject across the whole industry. Its successor arrangements for digital data build on the same chapter logic, which is why the spec remains a syllabus topic long after its paper age.

<img src="/figures/originals/schematic-diagram-fig4-19-easa-m7-5-4.jpg" alt="Schematic diagram of an air conditioning system for a B737 NG" width="720" loading="lazy" decoding="async">

*Figure — Schematic diagram of an air conditioning system for a B737 NG — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 4-19 (U.S. Government work, public domain).*


The second framework is the world of **standards**, and the syllabus names the families the technician will actually meet. **ISO** standards come from the International Organization for Standardization and govern everything from drawing practice to thread forms and management systems. The American hardware standards dominate aircraft fasteners and fittings: **AN** (Air Force–Navy), **MS** (Military Standard), **NAS** (National Aerospace Standard) and the wider **MIL** specifications. These designations are not decorations on a part number: **the standard defines the part** — its material, dimensions, finish and strength — and a bolt of the right size from the wrong standard is the wrong part. Substitution is an engineering decision taken through approved data, never a stores convenience.

The third framework is graphical: the **wiring diagram** and the **schematic diagram**, which answer different questions and must not be confused. A **wiring diagram** shows the physical installation: wires by number and gauge, routed between connectors shown with their pins, splices, grounds and shields — it is the diagram for finding, testing and repairing the actual harness in the aircraft. A **schematic diagram** shows how the system works: components drawn by symbol, arranged to explain the electrical logic of operation, with physical location deliberately ignored. Troubleshooting moves between the two — the schematic to understand what should happen, the wiring diagram to find where it is not happening — and confusing them wastes the one resource a defect never grants, which is time.

<img src="/figures/originals/schematic-diagram-fig9-109-easa-m7-5-4.jpg" alt="Schematic diagram" width="720" loading="lazy" decoding="async">

*Figure — Schematic diagram — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 9-109 (U.S. Government work, public domain).*


<img src="/figures/originals/wiring-diagram-fig4-21-easa-m7-5-4.jpg" alt="Wiring diagram" width="720" loading="lazy" decoding="async">

*Figure — Wiring diagram — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 4-21 (U.S. Government work, public domain).*


Both diagrams are read with their supporting conventions: wire identification codes that encode system, run and gauge; connector and terminal numbering; ground and splice symbols; and the revision and effectivity controls of Lesson 5.2 and 5.3, which apply to diagrams exactly as to drawings. Read with those conventions, the aircraft's electrical system stops being a mystery of coloured spaghetti and becomes what the diagrams promise: a system that can be followed, tested and repaired by method.

**On the ramp:** learn the ATA chapter map once and it pays you back on every type. And when a fault will not yield, ask which diagram you are missing — logic problems want the schematic, location problems want the wiring diagram.

**Key terms:** *ATA Specification 100* — the specification standardising the chapter numbering system for aircraft technical publications. *Wiring diagram* — a diagram showing the physical electrical installation: wires, connectors, pins, splices and grounds as fitted. *Schematic diagram* — a diagram showing how a system functions electrically, by symbols, ignoring physical location. *AN / MS / NAS* — families of aeronautical hardware standards (Air Force–Navy, Military Standard, National Aerospace Standard) that define standard parts. *ISO* — the International Organization for Standardization, source of international standards including drawing and thread practice.

**Licence bridge:** this sub-module is examined at **Level 1 for Category A and Level 2 for Categories B1, B2 and B3** under Appendix I to Part-66. The Module 7 examination itself is held under Appendix II to Part-66 as follows: **Category A — 76 multiple-choice questions in 95 minutes; Category B1 — 80 questions in 100 minutes; Category B2 — 60 questions in 75 minutes; Category B3 — 80 questions in 100 minutes**, in every case at a pass mark of **75 percent** — **plus two essay questions, each of 20 minutes**, because **Module 7 is the only Part-66 module that kept essay questions** under the current examination standard. The Module 7 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

## Module 5 Glossary

| Term | Meaning |
|---|---|
| Detail drawing | A drawing describing a single part completely enough for manufacture or inspection |
| Assembly drawing | A drawing showing how parts fit together in the assembly |
| Exploded view | A drawing separating parts along their assembly axes to show assembly order |
| Tolerance | The permitted variation from a stated dimension for a part to remain acceptable |
| First-angle projection | Projection placing each view opposite the viewing direction; the European convention |
| Third-angle projection | Projection placing each view on the side from which it is seen; the American convention |
| Title block | The block identifying a drawing and stating scale, issue, units and projection |
| Revision status | The mark identifying which issue of a drawing a sheet represents |
| Microfiche | A film card carrying a grid of page images, read on a viewer |
| Effectivity | The statement of which aircraft or configurations a piece of data applies to |
| ATA Specification 100 | The specification standardising chapter numbering for aircraft technical publications |
| Wiring diagram | A diagram of the physical electrical installation: wires, connectors, pins and grounds |
| Schematic diagram | A diagram of how a system functions electrically, ignoring physical location |
| Parts list | The tabulation of an assembly's items with part numbers, quantities and materials |


