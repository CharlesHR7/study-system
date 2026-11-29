# FAM One · A320 — Module 1: Indicating, ECAM and CFDS Basics

*Familiarization level — ramp & transit refreshment. This module is part of the A320 Familiarization course: orientation and refreshment only, NOT a type course and NOT certification training. Always work to the AMM, TSM and MEL.*

## Lesson 1.1 — Indicating From Zero: Six Displays, Two Families

The A320 flight deck shows system information on six display units grouped in two families. EFIS displays present flight information to each pilot. ECAM displays present system information and warnings to the whole crew. Three Display Management Computers (DMCs) generate the pictures: DMC 1 normally feeds the captain's EFIS and both ECAM displays, DMC 2 feeds the first officer's EFIS, and DMC 3 can take over if DMC 1 fails. Two other computers feed the DMCs: the SDAC collects system data and generates the amber caution symbology, and the Flight Warning Computers generate the warning logic. Local alerts are not part of the FWC function.

**On the ramp:** On the ramp, a dark or frozen display is not 'a screen problem' until you know which DMC feeds it - the reversion logic decides what you check first.

**Key terms:** DMC - Display Management Computer. SDAC - System Data Acquisition Concentrator. FWC - Flight Warning Computer. EFIS/ECAM - the two display families.

## Lesson 1.2 — Three Levels of Alert

ECAM alerts come in three levels. Level 1 is an amber caution without the master caution attention-getters. Level 2 is an amber caution with master caution and an aural alert. Level 3 is a red warning with master warning and aural alert, generated through the FWC. The level tells the crew - and you - how urgent the aircraft considers the condition. Failures are also typed: an independent failure affects nothing else and is underlined; a primary failure affects other systems or computers and is boxed on ECAM; a secondary failure is the result of a primary failure and is shown with an asterisk and its system page.

**On the ramp:** Never judge a transit snag by colour alone: a boxed primary failure means other systems may be affected, so look for the secondary failures marked with an asterisk before you decide the aircraft is simple to dispatch.

**Key terms:** Master caution/warning - the attention-getting lights and sound. Primary failure - a failure that affects other systems. Secondary failure - a consequence of a primary failure.

## Lesson 1.3 — CFDS From Zero: The Aircraft Keeps a Diary

The Centralized Fault Display System (CFDS) collects fault messages from the aircraft's computers. Its heart is the CFDIU, which classifies failures and is accessed through the MCDU. Each system computer runs its own Built-In Test Equipment (BITE) and reports to the CFDIU. A failure a computer detects in itself is an internal failure; a failure it reports because another computer or sensor caused it is an external failure. Computers differ in memory: type 1 systems record the last 64 flight legs, type 2 systems record only the last leg, and type 3 systems record nothing.

**On the ramp:** The CFDS is your first troubleshooting stop on a transit: read the Post Flight Report before you start opening panels. Internal versus external tells you whether the reporting box is the culprit or the victim.

**Key terms:** CFDIU - Centralized Fault Display Interface Unit. BITE - Built-In Test Equipment. MCDU - Multipurpose Control and Display Unit. PFR - Post Flight Report.

## Lesson 1.4 — Failure Classes and the Post Flight Report

For maintenance, CFDS failures are grouped in three classes. Class 1 is the most critical: it appears on the Post Flight Report, it is shown on the upper ECAM, and dispatch is a go/no-go decision under the MEL. Class 2 failures are always dispatchable under the MEL, appear only after engine shutdown, are shown in the lower ECAM maintenance status, and also appear on the PFR. Class 3 items must be monitored, may originally be class 1 or 2 items, and do NOT appear on the PFR. The PFR print function produces the recorded report on the ground.

**On the ramp:** Class is a dispatch language: class 1 means stop and apply the MEL, class 2 means record and plan, class 3 means monitor. Writing the class in the tech log saves the next crew a full CFDS interrogation.

**Key terms:** PFR - Post Flight Report, the printed CFDS record. Go/no-go - whether dispatch is permitted, per the MEL.

## Lesson 1.5 — Crew Levels Versus Maintenance Classes

Do not mix two different three-level systems. The crew alerting levels (levels 1, 2 and 3) describe how ECAM presents a condition in flight - colour, master lights and sound. The maintenance failure classes (classes 1, 2 and 3) describe what maintenance must do about a recorded failure - MEL decision, timed rectification or monitoring. A level and a class with the same number are not the same statement. The refreshment source presents both side by side precisely because confusing them causes bad transit decisions.

**On the ramp:** When a pilot reports 'a level 2 caution', that is a presentation. When you write up the snag, translate it into the maintenance class from the CFDS - the two vocabularies meet in the PFR.

**Key terms:** Alert level - how ECAM presents a condition to the crew. Failure class - how maintenance must action a recorded failure.

## Licence bridge — Module 1

ATA 31 indicating, crew alerting and centralised fault display are core E-licence (avionics) territory and appear in M-licence systems study too: learn the DMC/SDAC/FWC division here and the licence material will feel familiar.

## Module 1 Glossary (entry layer)

| Term | Meaning |
|---|---|
| BITE | Built-In Test Equipment in each system computer |
| CFDIU | Centralized Fault Display Interface Unit |
| CFDS | Centralized Fault Display System |
| DMC | Display Management Computer (3 installed) |
| ECAM | Electronic Centralized Aircraft Monitor |
| EFIS | Electronic Flight Instrument System |
| FWC | Flight Warning Computer |
| MCDU | Multipurpose Control and Display Unit |
| PFR | Post Flight Report |
| SDAC | System Data Acquisition Concentrator |
