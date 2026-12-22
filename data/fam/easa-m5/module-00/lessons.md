# EASA One · Module 5 — Module 00: Welcome: The Aircraft That Thinks in Numbers

*Module 5 is where the aircraft stops moving needles and starts moving numbers. Module 3 gave you electricity and Module 4 the devices; this module follows what those devices do together: sense the world, turn it into binary, carry it on buses, decide with logic, and show it on glass. It is the avionics module — the one that explains the aeroplane you actually maintain today.*

---

## Lesson 0.1 — Digital Techniques: The Language of the Modern Aircraft

Open the avionics bay of a modern airliner and the old picture — one box, one function, one bundle of dedicated wires — is gone. In its place: **line-replaceable units** that sense, compute and communicate, **data buses** carrying thousands of values on a pair of wires, and a flight deck where the instruments are **displays** fed by software. **Module 5, Digital Techniques / Electronic Instrument Systems**, is the Part-66 module that teaches that world: how analogue reality becomes digital data, how the data travels, how logic and computers process it, and how the typical systems — EFIS, ECAM, EICAS, FMS, fly-by-wire, GPS, IRS — are built from those pieces.

The module has fifteen sub-modules, 5.1 to 5.15. They form a chain: instrument systems (5.1) need numbers (5.2) converted from the physical world (5.3), moved on buses (5.4), decided by logic (5.5) inside computers (5.6–5.9), sometimes carried by light (5.10), shown on displays (5.11), protected from static (5.12) and from uncontrolled software (5.13) and from the electromagnetic environment (5.14) — and assembled, at the end, into the typical aircraft systems of 5.15. Learn the chain in order and the last sub-module reads like a parts list you already understand.

**On the ramp:** when a modern defect report says 'no fault found' after a box swap, the fault was rarely inside one box — it lived in the data: a bus, a conversion, a configuration. This module teaches you to think at that level, which is where digital aircraft are actually fixed.

**Key terms:** *Digital technique* — Any method that represents information as discrete values — in aircraft practice, as binary numbers — rather than as continuously varying quantities. *Electronic instrument system* — An aircraft instrument system in which sensing, processing and display are electronic and largely digital, e.g. EFIS, ECAM and EICAS. *Line-replaceable unit (LRU)* — A unit designed to be removed and replaced at the line — on the ramp — without opening it, so that repair happens in the workshop and replacement on the aircraft. *Data bus* — A standardised communication path over which digital data is exchanged between aircraft systems and LRUs.

---

## Lesson 0.2 — Sources and Limits: What This Course Is Built On

This course is built the way the house builds every EASA course: **official sources first**. The spine is the syllabus itself — Appendix I to Part-66, in the wording of Regulation (EU) 2023/989, read directly in EUR-Lex, with the detailed topic list of the AMC1 to Appendix I as compiled in the EASA Easy Access Rules for Continuing Airworthiness. Every Licence bridge in this course quotes the levels of that table, line by line. Module 5's table has a shape of its own: four level columns — **A, B3, B1 and B2/B2L** — and the B2 column reaches deepest, as befits the avionics licence.

The teaching knowledge — how a bus arbitrates, why a display dims, what static does to a gate — comes from public-domain domain knowledge, principally the avionics and instruments chapters of the FAA handbooks (FAA-H-8083-30B and FAA-H-8083-31). Where the official table and older study material disagree, the official table wins: the 2023/989 generation redrew several Module 5 levels (5.13 and 5.14, for example, are not required for Category A), and this course follows the current table, not the old one. The limits matter as much as the sources: this is a **study and professional-development course** — not approved training, granting no certificate. Only an examination taken through a competent authority or a Part-147 organisation counts toward the licence.

**On the ramp:** when a colleague's old notes disagree with this course about a level, check the current Appendix I before arguing. The 2023/989 redrawing of this module's levels is the standing example of why.

**Key terms:** *Appendix I to Part-66* — The appendix containing the basic knowledge requirements, organised in modules, including Module 5. *Regulation (EU) 2023/989* — The implementing regulation that replaced the Part-66 modules with the current syllabi, including the current Module 5. *Regulation (EU) 2025/111* — A later amendment to Part-66 that did not change Module 5. *AMC1 to Appendix I* — The acceptable means of compliance carrying the detailed topic list for each sub-module.

---

## Lesson 0.3 — How This Course Works: Lessons, Quick Tests and the Module 5 Bank

The course has **18 modules and 72 lessons**. Module 0 is this welcome. Modules 1 to 17 follow the official sub-modules one by one — and where the official table splits a sub-module into an (a) part and a (b) part (5.5 and 5.6), the course gives each part its own module, because the levels, and therefore the depth you are examined at, differ between them. Each module has four lessons and ends with a designed **glossary** fixing the terms it used.

Every lesson carries the house furniture: the teaching text, an **On the ramp** paragraph tying the idea to the hangar, and **Key terms** — the definitions the examination will assume. The last lesson of each module adds the **Licence bridge**: the official levels for that sub-module, the examination it feeds, and the honest statement of what counts toward the licence. At the end of each lesson sits a **quick test** of three questions — the 216 course questions of this course, carrying their own code, FAM-EASA-M5. They check the lesson you just read. They are **not** the Module 5 bank: the bank on this site is a separate, exam-style set that rehearses the real papers, and it is not touched by this course.

**On the ramp:** work the quick test before moving on, not at the end of the module. A wrong answer ten minutes after reading is cheap information; the same wrong answer in the bank, a week later, costs a study session to unpick.

**Key terms:** *Quick test* — The three course questions attached to each lesson, checking comprehension of that lesson. *Module 5 bank* — The separate exam-style question set on this site that rehearses the Part-66 Module 5 examinations. *Licence bridge* — The closing section of each module's last lesson, stating the official levels and the examination the sub-module feeds. *Glossary* — The table at the end of each module fixing the meaning of the terms the module uses.

---

## Lesson 0.4 — The Examination Ahead: Four Papers, No Essays

Appendix II to Part-66 — the Basic Examination Standard — sets the Module 5 papers. **Category A: 20 multiple-choice questions in 25 minutes. Category B3: 20 in 25 minutes. Category B1: 40 in 50 minutes. Category B2 and B2L: 72 in 90 minutes.** The pass mark is **75 percent** in every case, and there are **no essay questions** — essays live in Module 7, not here.

The sizes tell the story of the levels. The A and B3 papers are the smallest because their columns stop early: no numbering systems, no data conversion, no buses, no logic — the foundation sub-modules only, plus displays, static and the typical systems at level 1. B1 goes deeper — buses at level 2, computers at level 2 — and its paper doubles. The B2 paper, at 72 questions, is the largest of the basic modules: the avionics licence is examined on everything, including the (b) parts, microprocessors, integrated circuits and multiplexing that no other column touches. Cover everything, at your column's depth; the bridges in each module tell you what that depth is.

**Licence bridge:** this module is the course's welcome: it teaches **Module 5, Digital techniques / electronic instrument systems**, of Appendix I to Part-66 as a whole. Its official shape is set out sub-module by sub-module in the bridges of Modules 1 to 17 of this course, from the same table: **four level columns — A, B3, B1 and B2/B2L — with no level 3 anywhere in the module**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** before you book the real examination, sit the bank on this site under its own conditions — timed, no notes. The course teaches; the timed bank is where you find out whether the teaching survived contact with a clock.

**Key terms:** *Appendix II to Part-66* — The Basic Examination Standard, fixing question form, number, time and pass mark for Part-66 module examinations. *Multiple-choice question* — An examination question with a set of alternative answers, of which one is correct. *Pass mark* — The minimum result required to pass a Part-66 module examination: 75 percent. *Essay question* — A written examination question requiring an ordered answer in the candidate's own words; used in Module 7, not in Module 5.

---

## Module 0 Glossary

| Term | Meaning |
|---|---|
| Digital technique | Any method that represents information as discrete values — in aircraft practice, as binary numbers — rather than as continuously varying quantities. |
| Electronic instrument system | An aircraft instrument system in which sensing, processing and display are electronic and largely digital, e.g. EFIS, ECAM and EICAS. |
| Line-replaceable unit (LRU) | A unit designed to be removed and replaced at the line — on the ramp — without opening it, so that repair happens in the workshop and replacement on the aircraft. |
| Data bus | A standardised communication path over which digital data is exchanged between aircraft systems and LRUs. |
| Appendix I to Part-66 | The appendix containing the basic knowledge requirements, organised in modules, including Module 5. |
| Regulation (EU) 2023/989 | The implementing regulation that replaced the Part-66 modules with the current syllabi, including the current Module 5. |
| Regulation (EU) 2025/111 | A later amendment to Part-66 that did not change Module 5. |
| AMC1 to Appendix I | The acceptable means of compliance carrying the detailed topic list for each sub-module. |
| Quick test | The three course questions attached to each lesson, checking comprehension of that lesson. |
| Module 5 bank | The separate exam-style question set on this site that rehearses the Part-66 Module 5 examinations. |
| Licence bridge | The closing section of each module's last lesson, stating the official levels and the examination the sub-module feeds. |
| Glossary | The table at the end of each module fixing the meaning of the terms the module uses. |
| Appendix II to Part-66 | The Basic Examination Standard, fixing question form, number, time and pass mark for Part-66 module examinations. |
| Multiple-choice question | An examination question with a set of alternative answers, of which one is correct. |
| Pass mark | The minimum result required to pass a Part-66 module examination: 75 percent. |
| Essay question | A written examination question requiring an ordered answer in the candidate's own words; used in Module 7, not in Module 5. |
