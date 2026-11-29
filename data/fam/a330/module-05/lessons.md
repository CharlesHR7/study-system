# FAM One · A330 — Module 5: Electronic Instrument System & ECAM (ATA 31)

*Start from zero: the flight deck displays are not six independent screens. Computers collect the aircraft's data (SDACs), compute the warnings (FWCs), and build the pictures (DMCs) that the display units show. ECAM — the warning and system-display half of that system — is what turns a system failure into a message, a colour, a sound and a procedure. This module refreshes that architecture and what happens when parts of it fail.*

*Source: A330 Technical Training Manual — EIS general description, ECAM advisory & failure modes (Part 1) and EIS abnormal operation (Part 2).*

---

## Lesson 5.1 — EIS Architecture: SDAC, FWC, DMC

The ECAM function is achieved by the **SDACs** and the **FWCs**, with the pictures built by the **DMCs**:

- **SDACs (System Data Acquisition Concentrators)** do three jobs: **acquire** data from the aircraft systems, **concentrate** it, and **digitize** it for the DMCs to display on the **System Display (SD)**. They receive and digitize system information concerning **amber cautions** and pass it to the FWCs.
- **FWCs (Flight Warning Computers)** also do three jobs: **acquire** data from some main systems, **compute all warnings** — warnings, memos and status — and **compute the flight phase** from the aircraft configuration. They directly receive system data concerning **red warnings** and generate the memos. They generate **all warning messages** and activate the attention getters (MASTER WARN / MASTER CAUT and AUTOLAND) plus the **audio signals and auto call-outs** (synthetic voices) through **two loudspeakers** — with **no volume control** for those audio signals.
- **DMCs (Display Management Computers)** build the display images. For the upper ECAM display (EWD), the DMCs receive aircraft system data **directly**. In normal configuration **DMC 3 drives the EWD and the SD**, while **DMC 1 and DMC 2 are in standby**, ready to take over if DMC 3 fails.

Reconfiguration of the ECAM displays (DMCs and LCD units) can be done **automatically or manually** through the ECAM switching panel. The SD can also receive video — from the taxi camera system (A340-500/600 only, per the source) and the Cockpit Door Surveillance System.

**Redundancy** is the design theme: the fully redundant flight warning architecture stays transparent to any **single internal failure**, and even combined failures — one SDAC with one FWC, or one SDAC with one FWC and two DMCs — still leave EFIS and ECAM information displayable on the LCD units.

**On the ramp:** when a display shows wrong or missing data, think in the chain — acquisition (SDAC), warning computation (FWC), image building (DMC), then the unit itself. The failed link decides the fix.

**Key terms:** *EWD* — Engine/Warning Display, the upper ECAM display. *SD* — System Display, the lower ECAM display. *DU* — display unit. *Attention getter* — the MASTER WARN / MASTER CAUT lights and sounds that summon the crew.

---

## Lesson 5.2 — Alert Levels 1, 2 and 3

ECAM alerts are classified in **three levels**, by the importance and urgency of the corrective action required. Within each level, messages are also ordered by priority.

- **Level 1** — an **advisory** alert, **without** attention getters.
- **Level 2** — a **caution**, **with** attention getters: MASTER CAUT light and sound.
- **Level 3** — a **red warning**, the **highest priority**, with attention getters: MASTER WARN light and sound.

The FWCs are what drive this in practice: they directly activate the crew's aural and visual attention getters — the red MASTER WARN and amber MASTER CAUT indicators on the glareshield, and the sounds through the loudspeakers — and send the warning messages to the DMCs for display.

**On the ramp:** level is about the crew's required response, not about your repair priority — a level 1 advisory with no attention getter can still be the first symptom of the failure you are called to. Read the STATUS page (next lesson) before you decide a message is "only advisory".

**Key terms:** *Advisory* — level 1, information without attention getters. *Caution* — level 2, amber, MASTER CAUT. *Warning* — level 3, red, MASTER WARN.

---

## Lesson 5.3 — The STATUS Page and Maintenance Messages

After a failure, the **STATUS page** gives the aircraft's operational summary: a list of **procedures**, **limitations**, and **inoperative systems**. It appears in two ways: during the crew's normal clearing sequence — when the crew presses the **CLR key for the last time** after a failure presentation, or the **STS key** on the ECAM Control Panel — and **automatically at slat/flap deployment on approach**.

Two details matter to maintenance:

- A **white boxed STS reminder** on the EWD tells the crew the status page is **not empty**.
- The STATUS page also lists, under the title **MAINTENANCE**, the systems affected by a **class 2 fault**. Those defects require further maintenance action and are **also reported through the CMS** (Module 2). After engine shutdown, the STS reminder may **flash** if a class 2 (MAINTENANCE) fault has been reported.

**On the ramp:** a flashing STS reminder after shutdown is the aircraft handing you work. The STATUS page's MAINTENANCE section and the PFR should agree — check both before you sign anything off.

**Key terms:** *ECP* — ECAM Control Panel, with CLR and STS keys. *STS reminder* — the boxed "STS" cue on the EWD that the status page holds information.

---

## Lesson 5.4 — Three Kinds of Failure: Independent, Primary, Secondary

Independently of their level, displayed failures are of three types:

- **Independent failure** — a failure that affects an **isolated** system or item of equipment **without affecting another one**. The source's example: an FWC 1 failure.
- **Primary failure** — a failure of a system or function that **does affect other systems or equipment**. The source's example: loss of the green hydraulic system, which leads to the loss of a pair of spoilers. On the EWD a primary failure is displayed **boxed**, in red or amber.
- **Secondary failure** — the **loss of a system or item resulting from a primary failure** — in the example, the spoiler pair lost because the green hydraulic system was lost. The titles of the system pages related to secondary failures appear in the **lower right part of the EWD**, in **amber with an asterisk**. (That right-hand area is also used for warning titles if the left part of the EWD is full.)

**On the ramp:** this is ECAM's version of the CMS source/identifier logic from Module 2. Fix the boxed primary failure; the asterisked secondary losses are consequences, and they recover when the primary does.

**Key terms:** *Boxed title* — the EWD presentation of a primary failure. *Asterisk* — marks a secondary failure's system-page title on the EWD.

---

## Lesson 5.5 — When the Displays Themselves Fail: Reconfiguration

**PFD or ND failure.** If the Primary Flight Display fails or is switched off, its image transfers **automatically onto the Navigation Display**; the crew can then recover the ND image with the **PFD/ND transfer pushbutton**. If the ND fails or is switched off, its image can be recovered **manually** on the PFD with the same pushbutton. Note the asymmetry: PFD loss is automatic, ND recovery is manual.

**EWD or SD failure — ECAM single display mode.** If the EWD fails or is switched off, its image transfers **automatically to the SD**. Only one display unit then shows ECAM — **ECAM SINGLE DISPLAY mode** — in which the **EWD has priority**, but a system page can be shown **momentarily by pressing and holding** a system key on the ECAM Control Panel. If instead the lower display (SD) fails, the EWD is presented on the upper display — still single display mode. In either case the crew can use the **ECAM/ND transfer** selection to recover a second ECAM display on an ND.

**Both EWD and SD failed.** The crew displays the EWD image **on an ND** by setting the ECAM/ND transfer selector to **CAPT or F/O** — single display mode again, but now ECAM lives on the ND.

**DMC failures.**

- **DMC 1 (or 2) failure** — that side's PFD and ND are affected: a caution appears on the EWD and the amber message **"INVALID DATA"** is shown in the centre of the PFD and ND. The affected pilot **switches to DMC 3** to recover the displays.
- **DMC 3 failure** — **DMC 1 takes over automatically, but not immediately**: "INVALID DATA" shows on both EWD and SD for about **1 second**. The crew is then asked to move the ECAM switching/DMC selector to **position 1** to confirm the selection.
- **DMC 1 + 3 failure** — degraded redundancy: "INVALID DATA" on the captain's PFD, ND, EWD and SD. The captain switches both the EFIS DMC selector and the ECAM DMC switching to **position 2**, so **DMC 2 drives all 6 DUs**; a caution appears on the EWD and **"EFIS SINGLE SOURCE 2"** is displayed on both PFDs (copy mode).
- **DMC 1 + 2 + 3 failure** — no EFIS or ECAM information remains; "INVALID DATA" appears on all **6 DUs** and the crew uses the **ISIS** (Integrated Standby Instrument System).

**Forbidden switching.** Some EFIS switching combinations are **not allowed**, because they would create unusual configurations; if the crew attempts one, an **amber message appears on the PFD**.

**On the ramp:** "INVALID DATA" in the centre of a display is a DMC-source problem statement, not a dead screen. Identify which DMC should be driving, check the switching selection, and only then suspect the unit.

**Licence bridge:** indicating and recording systems are a core licence subject — this module shows the same principles (acquisition, computation, display, redundancy, reconfiguration) as one integrated Airbus implementation, including the standby-instrument fallback every integrated system must have.

## Module 5 Glossary (entry layer)

| Term | Meaning |
|---|---|
| DMC | Display Management Computer — builds the display images |
| DU | Display unit (6 on the flight deck) |
| ECP | ECAM Control Panel |
| EWD / SD | Engine/Warning Display (upper) / System Display (lower) |
| FWC | Flight Warning Computer — computes warnings, memos, status, flight phase |
| ISIS | Integrated Standby Instrument System — the fallback when all DMCs are lost |
| PFD / ND | Primary Flight Display / Navigation Display |
| SDAC | System Data Acquisition Concentrator |
