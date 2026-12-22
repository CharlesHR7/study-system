# EASA One · Module 5 — Module 15: 5.13 Software Management Control

*Sub-module 5.13 is the law of the invisible part: software management control. Software as type design, loading and verification, databases on their 28-day heartbeat, and the prohibition of unapproved change — with its reasons written in accident history.*

---

## Lesson 15.1 — Software Is a Part: Configuration and Why It Is Controlled

From 5.6: the stored-program computer makes **software part of the type design**. A flight management computer with the wrong navigation database, a display unit with another type's software, an engine controller with a mismatched standard — each is an aircraft not conforming to its approved design, however perfect its hardware. **Software management control** is the discipline that keeps the fleet's software identical to the design: every loadable software item has a **part number**, an **effectivity** (which aircraft, which hardware standard it may inhabit), and a controlled path from the design organisation to the LRU's memory.

The AMC1's triad is the syllabus: **awareness of restrictions** (only approved software, loaded by approved procedures, by authorised people), **airworthiness requirements** (the software standard is part of the certificate; deviation is unairworthiness), and **possible catastrophic effects of unapproved changes** — the historical accidents in which software or database errors flew aircraft into terrain or misled crews at the critical moment. Software control is not IT housekeeping; it is configuration control with the same legal weight as fitting the correct bolt — and the bolt, at least, can be seen.

**On the ramp:** you cannot torque-check a byte. Software control exists because software's correctness is invisible — the paperwork is the inspection.

**Key terms:** *Loadable software* — Software that can be installed in an LRU in service, identified by part number and controlled in configuration. *Effectivity* — The defined applicability of a part or software item — which aircraft and hardware standards it is approved for. *Configuration control* — The discipline ensuring that an aircraft's actual state — hardware and software — matches its approved design. *Field-loadable software* — Software approved to be loaded on the aircraft or at the line, rather than only in the workshop.

---

## Lesson 15.2 — Loading: Data Loaders, Media and Verification

Loading is a maintenance task with a procedure like any other: the correct **media or data loader** (from diskette-era loaders to modern networked and wireless loading), the software identified by part number **before** the load, the load performed per the maintenance data, and — the step that closes the loop — **verification after the load**: the unit's own report of its software part number, read back from the maintenance pages (5.11) and compared with the requirement, plus the functional test the procedure specifies. A load that cannot be verified has not happened, in law or in fact.

Media discipline supports it: controlled media, protected from corruption and from the wrong aircraft, their labels matching their contents — verified, not assumed, because media lie as fluently as memory does. Modern **network loading** changes the courier, not the control: the software still arrives from the design organisation through approved channels, its integrity proven by **checksums and digital signatures**, its installation recorded in the aircraft's configuration record.

**On the ramp:** read it back. The load is not finished when the progress bar fills — it is finished when the unit itself states the part number you intended, and you have written it down.

**Key terms:** *Data loader* — The equipment (or approved network function) that transfers loadable software into an aircraft unit. *Digital signature* — A cryptographic proof that software comes from its stated source and is unaltered. *Post-load verification* — The read-back and functional confirmation, after loading, that the intended software part number is installed and working.

---

## Lesson 15.3 — Databases: Navigation Data and the AIRAC Cycle

The most frequently changed aircraft software is not program code but **data**: the **navigation database** in the FMS, renewed every **28-day AIRAC cycle** with the world's airways, procedures and waypoints; terrain and obstacle databases for EGPWS; airport and chart data for electronic flight bags. Databases inherit all of 5.13's control — part numbers, effectivity, verification — with an added dimension: **currency**. An expired navigation database is a defined defect with defined operational consequences, and the load calendar is an airworthiness calendar.

Data has a subtler failure mode than code: it can be perfectly loaded and faithfully executed and still be **wrong at the source** — a procedure coded with an erroneous altitude, a waypoint misplaced in the supplier's chain. The industry's answer is the data quality chain (DO-200 and its kin): standards for how aeronautical data is originated, processed and checked, with the operator's and maintainer's part being the humble end — load the approved cycle, verify the part number and dates, report discrepancies through the channel that reaches the supplier. The maintainer who notices a procedure 'looks wrong' and reports it is a link in that chain, not a bystander.

**On the ramp:** check the dates like you check the part number. An FMS flying last cycle's procedures is legally a different aircraft from the one the charts describe.

**Key terms:** *Navigation database* — The FMS's stored airways, waypoints, procedures and navaids, renewed on the AIRAC cycle. *AIRAC cycle* — The standardised 28-day cycle on which aeronautical information and databases are updated worldwide. *Terrain database* — The EGPWS's stored terrain and obstacle data, against which the aircraft's position is compared for warnings.

---

## Lesson 15.4 — Unauthorised Change: The Prohibition and Its Reasons

The sub-module's final lesson is a prohibition with a history. **No unapproved change**: no software from unapproved sources, no modification of loadable software or databases outside the design organisation's control, no 'helpful' parameter edits, no defeating of configuration checks. The reasons are the accidents and incidents in which software states diverged from what crews and investigators believed: parameters changed without trace, databases altered locally, test software left in service units, development builds flying revenue routes. Each began as someone's reasonable shortcut and ended as a configuration nobody could reconstruct.

The maintainer's positive duties complete the picture: know the aircraft's software standard (the configuration listing exists — use it), verify after every load and every LRU change (a replacement unit brings its own software state into your aircraft — check it), and record software actions in the technical log with the same completeness as hardware changes. The aircraft that leaves your shift should be describable, byte for byte in its loadable parts, from its records. That describability is 5.13's whole product.

**Licence bridge:** this module teaches **sub-module 5.13, Software Management Control**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** a swapped LRU imports its software history into your aircraft. The box change is not finished at the connector — it is finished at the configuration check.

**Key terms:** *Unapproved change* — Any alteration of aircraft software or data outside the design organisation's approved control — prohibited. *Software standard (configuration listing)* — The record defining the approved software part numbers for an aircraft's systems.

---

## Module 15 Glossary

| Term | Meaning |
|---|---|
| Loadable software | Software that can be installed in an LRU in service, identified by part number and controlled in configuration. |
| Effectivity | The defined applicability of a part or software item — which aircraft and hardware standards it is approved for. |
| Configuration control | The discipline ensuring that an aircraft's actual state — hardware and software — matches its approved design. |
| Field-loadable software | Software approved to be loaded on the aircraft or at the line, rather than only in the workshop. |
| Data loader | The equipment (or approved network function) that transfers loadable software into an aircraft unit. |
| Digital signature | A cryptographic proof that software comes from its stated source and is unaltered. |
| Post-load verification | The read-back and functional confirmation, after loading, that the intended software part number is installed and working. |
| Navigation database | The FMS's stored airways, waypoints, procedures and navaids, renewed on the AIRAC cycle. |
| AIRAC cycle | The standardised 28-day cycle on which aeronautical information and databases are updated worldwide. |
| Terrain database | The EGPWS's stored terrain and obstacle data, against which the aircraft's position is compared for warnings. |
| Unapproved change | Any alteration of aircraft software or data outside the design organisation's approved control — prohibited. |
| Software standard (configuration listing) | The record defining the approved software part numbers for an aircraft's systems. |
