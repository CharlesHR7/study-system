# FAM One · B767 — Module 3: Electrical Power, Fire Protection, Oxygen & Ice/Rain

*Familiarization level. Four protection-and-power systems that decide whether a transit departs: electrical generation and standby power (ATA 24, from the Student Book), fire detection and extinguishing (ATA 26), oxygen (ATA 35), and ice and rain protection (ATA 30). The CBT groups anti-ice into engines, wings, windows and probe heat — this module follows that grouping.*

*Start-from-zero brief: an aircraft electrical system generates AC power from engine-driven generators, converts some of it to DC, stores a little in batteries for emergencies, and protects itself with bus logic. Fire protection detects first and extinguishes second. Oxygen and ice protection are survival systems: one feeds people, the other keeps the aircraft flyable in icing weather.*

---

## Lesson 3.1 — Electrical Power From Zero (ATA 24)

The Student Book for ATA 24 and the CBT electrics section build the same picture: engine-driven generators are the main AC source, the APU generator and external (ground) power feed the aircraft when engines are off, transformers and rectifiers supply the DC system, and a **battery with standby power** keeps essential items alive when everything else is lost. The CBT adds two special items by name: a **hydraulic-driven generator (HMG)** — a generator driven by hydraulic power as a backup source — and detailed bus equipment and schematic pages.

Standby logic matters to a transit mechanic: with the battery switch ON and the battery as the **only** source, almost all electrical indicator lights become operative (the CBT names the exceptions: the battery switch OFF light and the utility bus OFF lights). A **battery start** procedure exists for starting with neither external power nor APU available.

**On the ramp:** external power is your daily handshake with this system: connect by the book, confirm the indications, and treat a "dark and quiet" aircraft that should be powered as a finding to report, not a puzzle to improvise around.

**Key terms:** *HMG* — hydraulic motor generator, hydraulically driven backup generator. *Standby power* — battery/inverter power for essential buses. *Utility bus* — bus feeding non-essential loads, shed first.

---

## Lesson 3.2 — System Operation and Bus Logic

The CBT's electrics section closes with system operation, bus equipment and schematics pages: the system's job is to keep the right buses fed from whatever source is available — engine generators in flight, APU or ground power on the ramp — and to shed load in a planned order when sources are lost. You met one example already in hydraulics: the centre hydraulic C2 pump is **automatically load-shed** when only one generator is operating. Load shedding is a system-wide philosophy, not a fault.

Antiskid power shows the same care: antiskid for the inboard wheels is powered from the battery bus, the outboard wheels from the left and right DC buses — braking protection survives partial electrical failure by design.

**On the ramp:** a bus OFF light after a power transfer is information, not automatically a defect. Read it with the EICAS messages and the source in use — APU, external or engine — before you write anything up.

**Key terms:** *Load shedding* — automatic removal of loads to protect remaining power sources. *Bus* — a distribution path for electrical power. *Transfer* — switching a bus from one source to another.

---

## Lesson 3.3 — Fire Protection: Detection First (ATA 26)

The CBT fire section covers engines, APU, cargo compartments, lavatories and wheel wells. The detection philosophy is consistent: **detector loops** watch each protected zone. For the APU, the CBT states the logic plainly: in normal operation **both loops must sense the fire** to activate the warning. The loops are **continuously monitored for faults**; if one loop faults, the system reconfigures to **single-loop operation** and an EICAS status message identifies the inoperative loop. If **both loops indicate a fault, a fire warning is activated** — the system fails toward warning, never toward silence.

**On the ramp:** a fire-loop status message is not noise. It means detection in that zone is degraded or reconfigured — record it exactly and let maintenance decide dispatch with the book.

**Key terms:** *Detector loop* — sensing element loop around a protected zone. *Single-loop operation* — degraded mode after one loop faults. *Fail toward warning* — design choice: double fault produces a warning, not silence.

---

## Lesson 3.4 — Fire Protection: Extinguishing and Zones

Detection buys time; extinguishing uses it. The APU has **one fire extinguisher bottle**: rotating the APU fire switch in either direction discharges it into the APU compartment, and a discharged or low-pressure bottle is itself annunciated. Engines and cargo compartments have their own extinguishing arrangements in the Student Book for ATA 26, and lavatories and wheel wells are protected/detected zones in the CBT set — lavatory fires and wheel-well overheats are transit-relevant because both can begin on the ground.

**On the ramp:** you never "test" a fire bottle by discharging it, and a bottle-pressure or loop message after a turnaround is a no-go conversation, not a deferral you invent. Fire protection findings go in the log, worded exactly as displayed.

**Key terms:** *Fire bottle* — extinguisher container for a protected zone. *Wheel well* — gear bay area monitored for overheat/fire. *Discharged* — bottle emptied or low on pressure; protection lost until replaced.

---

## Lesson 3.5 — Oxygen (ATA 35)

The Ramp and Transit notes and the Student Book for ATA 35 cover the crew and passenger oxygen systems at servicing depth: stored oxygen, distribution to flight deck masks and passenger units, quantity/pressure indications, and the servicing discipline introduced in Module 1 — aviator's breathing oxygen only, scrupulous cleanliness, specified equipment, AMM procedure. Passenger oxygen is a one-shot survival system: once deployed or discharged, the affected units need maintenance before the next departure.

**On the ramp:** oxygen quantity is a dispatch item you verify, not assume. Low quantity, a deployed passenger unit, or contamination suspicion all stop the "quick look" and start a book task.

**Key terms:** *Crew oxygen* — stored oxygen for flight deck masks. *Passenger oxygen* — emergency oxygen for the cabin. *Aviator's breathing oxygen* — the only grade permitted in the system.

---

## Lesson 3.6 — Ice and Rain Protection (ATA 30)

The CBT organizes anti-ice and rain into four topics: **engines, wings, windows, probe heat** — each with its own EICAS messages.

- **Engine anti-ice** protects the inlet from ice build-up using hot air; the CBT even carries operating notes on using the system across temperature conditions.
- **Wing anti-ice** protects the leading edges in flight.
- **Window heat** keeps flight deck windows clear and is part of window strength/flexibility as well as visibility.
- **Probe heat** protects the air-data probes; a probe-heat fault corrupts the data the whole aircraft flies by.

**On the ramp:** in icing conditions, protection systems and the walk-around merge: intakes, leading edges, probes and windows are inspection points, and any ice-protection EICAS message on a winter transit is a departure-critical conversation.

**Key terms:** *Anti-ice* — system preventing ice formation on a surface. *Probe heat* — heating of air-data probes. *TAI* — thermal anti-ice terminology used in the source notes.

---

## Licence bridge — Module 3

ATA 24/26/35/30 are examined across the M and E licence syllabi: generation and standby logic for E, fire and oxygen for M airframe. The 767's dual-loop fire detection and fail-toward-warning logic are textbook examples of the redundancy philosophy licence questions probe.

## Module 3 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Detector loop | Fire sensing loop around a protected zone |
| HMG | Hydraulic motor generator — hydraulically driven backup generator |
| Load shedding | Automatic load removal to protect remaining power |
| Single-loop operation | Fire detection degraded mode after one loop fault |
| Standby power | Battery/inverter supply for essential buses |
| Utility bus | Non-essential load bus, shed first |
| Wheel well | Landing gear bay, a monitored fire/overheat zone |
