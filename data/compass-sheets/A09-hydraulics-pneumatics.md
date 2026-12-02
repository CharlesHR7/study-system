# A09 — Hydraulics & Pneumatics

**Compass sheet · Layer 1 (universal core) · Class A · Depth C/C/C · L2–3**

> **Fonte workbook: FAA-H-8083-31B, *Aviation Maintenance Technician Handbook — Airframe*, Chapter 12, "Hydraulic and Pneumatic Power Systems" (printed pp. 12-1 to 12-52).** Every statement below is drawn from that chapter. Where the chapter is silent, the gap is flagged — nothing is filled in from memory or from another book.
>
> **Read the original:** this sheet is a study summary, not a substitute. Read FAA-H-8083-31B Chapter 12 in full in the Library before relying on it — the original carries the figures, the worked examples and the cautions in their full form.

**Badges:** Transport Canada **C ✓** (Airframe 22.0) · FAA **C ✓** (AMA — Airframe) · ANAC **C ✓** (CEL.13) · EASA — none (Part-66 Appendix I not yet imported; no badge claimed).

**Gate flags carried with this sheet:**
- **F-1 — the bank's TC 22.0 set is draft material.** All 15 AF-220 items carry draft status (the same structural finding as A08). The sheet is built from the workbook alone; the confrontation ran against the drafts as they stand.
- **F-2 — one declared co-source for the confrontation only.** The listing names Ch. 12 alone. Seven perimeter items (the ST-090 set) and one SP item cite AC 43.13-1B Ch. 9 §2 as their source; those items were confronted against the AC paragraphs they cite (all verified verbatim) as well as against Ch. 12 — the A01/A02/A03/A06/A07 precedent. The AC is **not** a source of this sheet's teaching text.
- **N-1 — two registers on the popped ΔP indicator.** Ch. 12 allows resetting the indicator as a *verification* step (reset, run at maximum flow near normal temperature, replace the element if it pops again). AC ¶9-29b(2) is stricter: a filter whose indicator has been activated **must be replaced**. The sheet teaches both registers (unit 12.6); the bank keys follow the AC disposition.
- **N-2 — the orifice-flow rule is doctrine, not a printed sentence.** "Greatest flow through an orifice at the greatest pressure differential" is not printed verbatim in Ch. 12; it follows from the chapter's orifice/restrictor teaching plus basic fluid physics (C01). Recorded as an observation in the confrontation, not silently treated as a quotation.
- **N-3 — oxygen is never named.** Ch. 12 charges accumulators with "dry air or nitrogen". Oxygen appears nowhere in the chapter as a charging gas.
- **N-4 — bottle weighing is AC doctrine.** The blow-down bottle *weighing* check is AC 43.13-1B ¶9-6; Ch. 12 teaches the pneudraulic system itself but not the weighing check (unit 12.13 flags this).

---

## 1 · Topic map

| Unit | Subtopic | Workbook | TC | FAA | ANAC | Status |
|---|---|---|---|---|---|---|
| 12.1 | Hydraulic power & Pascal's law | 31B Ch. 12, pp. 12-1 | C | C | C | Taught |
| 12.2 | The fluids — three families, never mixed | 31B Ch. 12, pp. 12-1–12-3 | C | C | C | Taught |
| 12.3 | Contamination, sampling & fluid care | 31B Ch. 12, pp. 12-3–12-5 | C | C | C | Taught |
| 12.4 | Open-center vs closed-center systems | 31B Ch. 12, pp. 12-5–12-7 | C | C | C | Taught |
| 12.5 | Reservoirs & pressurization | 31B Ch. 12, pp. 12-7–12-9 | C | C | C | Taught |
| 12.6 | Filters & ΔP indicators | 31B Ch. 12, pp. 12-9–12-15 | C | C | C | Taught |
| 12.7 | Pumps | 31B Ch. 12, pp. 12-15–12-22 | C | C | C | Taught |
| 12.8 | Valves & pressure control | 31B Ch. 12, pp. 12-22–12-29 | C | C | C | Taught |
| 12.9 | Accumulators | 31B Ch. 12, pp. 12-29–12-31 | C | C | C | Taught |
| 12.10 | Actuators, motors, RAT, PTU & HMDG | 31B Ch. 12, pp. 12-31–12-36 | C | C | C | Taught |
| 12.11 | Seals & packings | 31B Ch. 12, pp. 12-36–12-42 | C | C | C | Taught |
| 12.12 | Large-aircraft hydraulic systems | 31B Ch. 12, pp. 12-42–12-46 | C | C | C | Taught |
| 12.13 | Pneumatics & emergency backup | 31B Ch. 12, pp. 12-46–12-52 | C | C | C | Taught |

Depth key: **C** = the agency examines the subject (per the v2 listing). EASA depth is not shown: no EASA badge is claimed for this sheet.

---

## 2 · Concepts — the ideas, in plain language

<details>
<summary><strong>12.1 · Hydraulic power &amp; Pascal's law</strong> (pp. 12-1)</summary>

- **Hydraulics** moves power through a liquid. A pump pushes fluid; the fluid pushes a piston; the piston does the work.
- **Pascal's law** is the whole foundation: pressure applied to a confined liquid is transmitted equally in all directions, undiminished.
- Because the pressure is the same everywhere, a small force on a small piston can balance — or move — a large force on a large piston. The trade is distance: the small piston moves farther.
- **Pressure** is force divided by area (P = F ÷ A). Double the piston area at the same pressure and you double the force.
- Liquids are treated as **practically incompressible** — that is why a hydraulic system answers instantly, with no springiness.
- The chapter's worked examples are the exam pattern: F = P × A (800 psi on 10 in² = 8,000 lb; 1,200 psi on 5 in² = 6,000 lb).

</details>

<details>
<summary><strong>12.2 · The fluids — three families, never mixed</strong> (pp. 12-1–12-3)</summary>

- **Viscosity** is a fluid's resistance to flow. The chapter measures it with a Saybolt viscosimeter: the time, in seconds, for 60 ml to flow through a standard orifice at a set temperature.
- **Chemical stability** is the fluid's resistance to oxidation and deterioration. **Flash point** is where vapours ignite momentarily; **fire point** is where they keep burning.
- Three families, and the families must never be mixed:
  - **Mineral** — MIL-H-5606 (red), the oldest. MIL-H-6083 is its rust-inhibited version; the two are completely interchangeable.
  - **Polyalphaolefin (PAO)** — MIL-H-83282, fire-resistant, developed to overcome 5606's flammability; limited at low temperature (high viscosity below −40 °F). MIL-H-46170 is its rust-inhibited version. It uses the same seals and hoses as 5606.
  - **Phosphate ester** — Skydrol / HyJet, types IV and V. Fire-resistant, but it attacks the wrong materials and absorbs water from the air.
- **Intermixing is forbidden.** 83282 contaminated with 5606 loses its fire resistance; mixed categories can damage seals and react chemically.
- The rule that governs every servicing task: **service only with the fluid shown on the instruction plate** affixed to the reservoir (or stated in the maintenance manual).
- **Compatibility:** phosphate ester needs butyl or ethylene-propylene seals. Buna-N and neoprene are **not** compatible with it. Mineral/PAO systems use the Buna-N family.

</details>

<details>
<summary><strong>12.3 · Contamination, sampling &amp; fluid care</strong> (pp. 12-3–12-5)</summary>

- **Contamination** is anything foreign in the fluid. **Abrasives** (metal particles, sand) score and wear; **nonabrasives** (oxidation products, water) clog and corrode.
- Sampling keeps watch: fluid samples are taken on a schedule (the chapter's example: yearly or every 3,000 hours) and checked for particles and water.
- The unaided eye sees particles down to about **40 microns**. Damage concern starts far smaller — around **5 microns**. What you cannot see can still destroy a pump.
- Filter service lives in the absence of specific instructions: **pressure filters 3,000 h · return filters 1,500 h · case-drain filters 600 h**.
- A contaminated system is **flushed**: clean fluid of the same type is pumped through, subsystems are operated, filters are changed, and the flushing fluid is discarded.
- **Health:** phosphate ester demands respect — impervious gloves, eye protection, and a respirator where mist or vapour is possible. Wash skin contact with soap and water.

</details>

<details>
<summary><strong>12.4 · Open-center vs closed-center systems</strong> (pp. 12-5–12-7)</summary>

- In an **open-center** system the selector valves are connected in **series**. With nothing selected, fluid flows through the valve centers back to the reservoir — flow, but no pressure at idle.
- In a **closed-center** system the selector valves are connected in **parallel**. Fluid stands under pressure whenever the pump runs, ready the instant a valve is moved.
- Two ways to feed a closed-center system: a **constant-delivery pump** with a **pressure regulator** that unloads it at cutoff pressure, or a **variable-displacement pump** whose **compensator** reduces output to near zero at cutoff.
- A **power pack** bundles pump, reservoir, accumulator, filters and valves into one compact unit.

</details>

<details>
<summary><strong>12.5 · Reservoirs &amp; pressurization</strong> (pp. 12-7–12-9)</summary>

- The **reservoir** stores the fluid, lets air and dirt separate out, and feeds the pumps.
- A **standpipe** inside the reservoir feeds the main pumps from partway up. The main system can never drain the reservoir completely — the fluid below the standpipe remains for the emergency pump, which draws from the bottom.
- Pressurization keeps fluid flowing to the pumps at altitude. Three kinds: **nonpressurized** (small aircraft), **air-pressurized** (engine bleed air, with a pressurization module and a manual bleed valve), and **fluid-pressurized** (a piston reservoir holding about **30–50 psi**, with FULL ZERO PRESS / FULL SYS PRESS / REFILL markings).
- Servicing is configuration-sensitive. The chapter's example: check the level with spoilers retracted, gear down and doors closed, thrust reversers retracted, and the parking-brake accumulator at or above 2,500 psi — a different configuration gives a different level.

</details>

<details>
<summary><strong>12.6 · Filters &amp; ΔP indicators</strong> (pp. 12-9–12-15)</summary>

- A **micron** is one millionth of a metre. The chapter's standard element stops particles larger than **10 microns** (0.000394 in).
- Every filter has a **bypass**: if the element clogs, the bypass opens (the chapter's example: **50 psi** differential) and unfiltered fluid flows. The chapter's rule, verbatim in spirit: *"Dirty oil is preferred over no flow at all."*
- The **ΔP (differential-pressure) indicator** shows when the element is loaded: a magnetic button pops out. A **thermal lockout** prevents false indications on cold starts, when thick fluid alone would raise the differential.
- **Resetting the indicator is a verification step, not a repair.** Reset it, run the system at maximum flow near normal operating temperature — if it pops again, replace the element. (The AC register is stricter — see gate flag N-1.)
- An element left loaded starves the pump, can collapse, and stops filtering altogether.

</details>

<details>
<summary><strong>12.7 · Pumps</strong> (pp. 12-15–12-22)</summary>

- **Hand pumps** come in single-action, double-action and rotary forms — the last-resort and servicing source.
- Pumps are classified by displacement: **nonpositive** (output falls as pressure rises — a centrifugal type) and **positive** (a fixed volume per revolution — what aircraft power systems use).
- **Gear pump:** two meshing gears carry fluid around the housing. **Gerotor:** an inner rotor with **7 teeth** drives inside a **6-tooth** gear — the tooth difference makes the pumping chambers grow and shrink.
- **Piston pumps** dominate large aircraft: axial inline (swashplate) and bent-axis designs. Every aircraft axial-piston pump has an **odd number of pistons** — that is what keeps the flow smooth.
- The pump drive coupling has a **shear section**: if the pump seizes, the shaft shears and the engine accessory drive survives.
- **Vane pump:** a slotted rotor carries (typically) four vanes that slide against the housing.
- The chapter's variable-displacement example (Vickers two-stage): compensator cracking at **2,850 psi**, zero flow at **3,025 psi**, and a depressurized mode near **1,100 psi** through the EDV (electrical depressurizing valve).

</details>

<details>
<summary><strong>12.8 · Valves &amp; pressure control</strong> (pp. 12-22–12-29)</summary>

- **Selector valves** direct the fluid; the four-way is the most common. Open-center and closed-center selectors are not interchangeable — the valve must match the system architecture (unit 12.4).
- A **check valve** allows flow one way only. An **orifice check valve** flows freely one way and meters the other — it cushions the landing gear's fall, for example.
- **Sequence valves** order events: pressure-operated (pressure must build first) or mechanical (a plunger must be struck). **Priority valves** protect the essential users — the chapter's example holds back secondary flow until **2,200 psi**.
- **Quick disconnects** let lines be parted with minimal loss. A **hydraulic fuse** stops flow after a set volume passes — it limits fluid loss from a burst line downstream (brakes, leading-edge devices, nose gear, thrust reversers) and the common type resets automatically.
- A **relief valve** (ball, sleeve or poppet) is the system's safety ceiling, and a thermal relief protects trapped fluid as it expands. In large systems relief valves are **not** regulators — using one as a regulator only makes heat.
- A **pressure regulator** unloads a constant-delivery pump at cutoff and reloads it when pressure falls — the companion of unit 12.4.
- A **pressure reducer** delivers a lower working pressure to a subsystem. The chapter's worked example: 1,500 psi in, **200 psi** out (750 psi relief setting, 100 lb spring, 1 in² against 5 in²).
- A **shuttle valve** lets two sources feed one line — normal or emergency — and keeps them apart (four types). **Shutoff valves** isolate sections for maintenance or fire.

</details>

<details>
<summary><strong>12.9 · Accumulators</strong> (pp. 12-29–12-31)</summary>

- An **accumulator** stores fluid under pressure against a compressed gas charge. Three constructions: **sphere** (diaphragm or bladder inside), **cylindrical piston**, and bladder/diaphragm types generally — the gas side is charged with **dry air or nitrogen** (never oxygen — flag N-3).
- Four jobs: **dampen pressure surges**, **aid the pump** at peak demand, **store power** for limited operation with the pump off, and **compensate for small leaks** and thermal changes.
- The gas charge is the **preload** (precharge). The chapter's example: **1,300 psi** preload in a 3,000 psi system.
- A precharge reading means something only with the **fluid side relieved** — otherwise the gauge reads system pressure, not the gas charge.
- **Safety, before anything else: discharge ALL preload before disassembling an accumulator.** The stored gas is the hazard even with the hydraulic side empty.

</details>

<details>
<summary><strong>12.10 · Actuators, motors, RAT, PTU &amp; HMDG</strong> (pp. 12-31–12-36)</summary>

- **Actuators** turn pressure into motion: single-action and double-action **linear** cylinders, and **rotary** actuators — the rack-and-pinion type steers the nose wheel and can swing 180°, 360°, 720° and more.
- **Hydraulic motors** give continuous rotation; the bent-axis fixed-displacement motor is the most common. They drive trailing-edge flaps, leading-edge slats and stabilizer trim.
- A **heat exchanger** in the fuel tank cools the fluid with the fuel itself.
- The **RAT** (ram air turbine) drops into the airstream after a total power loss and drives a pump (and often a generator) from the airflow alone.
- A **PTU** (power transfer unit) lets one system drive another — it transfers **power, not fluid**; the two systems stay separate.
- An **HMDG** (hydraulic-motor-driven generator) makes constant-frequency (400 Hz) electrical power from hydraulic power.

</details>

<details>
<summary><strong>12.11 · Seals &amp; packings</strong> (pp. 12-36–12-42)</summary>

- **Packings** seal moving shafts; **gaskets** seal static joints; **wipers** scrape dirt off rods before it reaches the seals.
- **V-rings** (AN6225) seal one way — open end toward the pressure. **U-rings** (AN6226) serve below 1,000 psi. **O-rings** do most of the work: AN6227/6230/6290 (−65 °F to +160 °F), superseded by MS28775/MS28778 (−65 °F to +275 °F).
- **Colour codes** identify compatibility at a glance: a seal compatible with MIL-H-5606 always contains **blue**; phosphate-ester seals always carry a **green** stripe; hydrocarbon-fluid seals are always **red**, never blue.
- **Backup rings** (MS28782, Teflon) support the O-ring against extrusion and are installed **downstream** of it — on the side away from the pressure. A spiral backup ring's coils must sit no more than ¼ inch apart.
- Installation discipline: no sharp tools on a seal; inspect under a 4-power magnifier; immerse the seal in clean fluid before fitting; sleeve it over threads and sharp edges.

</details>

<details>
<summary><strong>12.12 · Large-aircraft hydraulic systems</strong> (pp. 12-42–12-46)</summary>

- The chapter's Boeing 737NG example: three systems — **A, B and standby** — at 3,000 psi, with engine-driven and electric (ACMP) pumps, a PTU with its own operating conditions, a landing-gear transfer unit, and a standby system that powers the thrust reversers, rudder, leading-edge slats (extend only) and the standby yaw damper. Minimum fuel for ACMP ground operation: **1,675 lb**.
- The Boeing 777 example: **left, centre and right** systems at 3,000 psi, and the centre system's **CHIS** isolation logic — valves close when quantity falls below **0.40** with airspeed above 60 knots for more than a second, and reset when quantity recovers above **0.70**.
- The maintenance lesson of both examples: on a modern airliner the *logic* — which valve closes when, and what the standby system can still do — is as examinable as the plumbing.

</details>

<details>
<summary><strong>12.13 · Pneumatics &amp; emergency backup</strong> (pp. 12-46–12-52)</summary>

- **Pneumatics** does the same kind of work with compressed gas instead of liquid. High-pressure systems store **1,000–3,000 psi** in bottles (the chapter names the Fokker F27 as the last user of a full high-pressure system).
- Pneumatic power works **brakes, doors**, and drives pumps, alternators and starters, and emergency devices. The physics difference is the exam point: **liquids are practically incompressible; gases are highly compressible** — pneumatic response is springy where hydraulic response is instant.
- Components: 2- and 3-stage **compressors**; relief, control and check valves; **restrictors** (fixed orifice, or variable needle); micronic and screen **filters**; a **moisture separator** with a chemical drier whose cartridge is serviced when it turns **blue** (or per its schedule).
- **Pneudraulics — the emergency backup.** Nitrogen bottles (about **3,100 psi at 70 °F**) stand ready to drive the gear down once if hydraulics fail. Pull the **EMER LDG GEAR** handle: a dump valve releases the normal system, the nitrogen extends the gear, and the doors stay open. The chapter's sequence runs to 13 steps — and there is exactly **one** extension in the bottles.
- *(Flag N-4: the bottle charge check by **weighing** is AC 43.13-1B ¶9-6 doctrine, taught there for emergency blow-down bottles; Ch. 12 teaches the system, not the weighing check.)*
- **Medium-pressure** pneumatics (50–150 psi) is engine bleed air at work. **Low-pressure** systems use vane-type pumps at 1–10 psi — the classic de-ice boot supply.
- Maintenance: purge the system, drain the bottles, and service with **nitrogen or clean dry air** only.

</details>

---

## 3 · Formulas & worked numbers

| Relation | Form | Workbook anchor | Typical error |
|---|---|---|---|
| Pressure | P = F ÷ A | Ch. 12, p. 12-1 | Inverting it — pressure is force **per** area |
| Force from pressure | F = P × A | Ch. 12, p. 12-1 (800 psi × 10 in² = 8,000 lb; 1,200 psi × 5 in² = 6,000 lb) | Using diameter instead of area |
| Pascal balance | F₁ ÷ A₁ = F₂ ÷ A₂ | Ch. 12, p. 12-1 | Expecting force multiplication **and** distance multiplication — the small piston travels farther |
| Orifice flow | Greatest flow at the greatest ΔP across the orifice | Ch. 12 orifice doctrine + C01 (flag N-2 — not a printed sentence) | Comparing absolute pressures instead of the **difference** |
| Filter bypass | Opens at the set differential (example: 50 psi) | Ch. 12, pp. 12-9–12-15 | Reading a popped ΔP indicator as "reset and forget" — reset is verification only |
| Accumulator preload | Example: 1,300 psi in a 3,000 psi system; read with fluid side relieved | Ch. 12, pp. 12-29–12-31 | Reading the gauge under system pressure and calling it the precharge |

---

## 4 · Summary — the sheet on one screen

- Hydraulic power is Pascal's law at work: pressure everywhere equal, force scaled by piston area, response instant because liquid barely compresses.
- Three fluid families — mineral, PAO, phosphate ester — each with its own seals. Never mix them; service only what the placard says.
- Contamination is the enemy you mostly cannot see: sample on schedule, respect the filter lives (3,000 / 1,500 / 600 h), and treat a popped ΔP indicator as a loaded element, not a nuisance.
- Open-center = series valves, no standby pressure. Closed-center = parallel valves, pressure standing by — fed by a constant-delivery pump with a regulator, or a variable pump with a compensator.
- The standpipe guarantees the emergency supply; pressurization (air or fluid, 30–50 psi) guarantees the pumps are fed.
- Pumps: gear, gerotor (7 over 6), piston (always an odd count, shear-section drive), vane. Valves direct, sequence, prioritize, fuse and relieve; the regulator unloads, the reducer steps down, the relief valve only protects.
- Accumulators store energy against a gas preload — read the preload with the fluid side relieved, and discharge it fully before opening anything.
- Seals are identified by code and colour (blue = 5606 family, green stripe = phosphate ester, red = hydrocarbon); backup rings go downstream.
- Pneumatics trades the liquid for gas: springy, storable, and the last-resort gear extension — one shot of nitrogen, doors stay open.

## 5 · Application & exam traps

- **"Greatest orifice flow"** — compare the *differences*, not the pressures: 17 psi against 5 psi (ΔP 12) beats 25 against 14 (ΔP 11) and 5.5 against 5 (ΔP 0.5).
- **Force questions are area questions.** The numbers are chosen so P × A is clean — if your arithmetic is ugly, you used the wrong area.
- **Mixing fluids** is the unforgivable servicing error in every register — workbook and AC agree word for word: never service with a fluid different from the instruction plate.
- **A popped ΔP indicator** never means "push it back and go". Workbook: reset only to verify, then replace if it pops again. AC: replace. Either way the element is finished.
- **Precharge readings** taken under system pressure are worthless — relieve the fluid side first.
- **"Never oxygen"** — accumulator charging gases are dry air or nitrogen. Any option offering oxygen is the trap.
- **Relief valve ≠ regulator.** The relief protects; the regulator unloads. Large systems punish confusing them with heat.
- **PTU transfers power, not fluid** — the two systems it joins never share a drop.
- **One shot:** the pneudraulic emergency extension works once; the doors remain open afterwards. Options promising a second extension or closed doors are wrong.

## 6 · Agency complements

- **Transport Canada (22.0):** the TC set in the bank (AF-220, draft conversions) tracks Ch. 12 closely — Pascal calculations, fluid discipline, accumulator care, ΔP indicators, pneumatic uses. No TC-specific text displaces the workbook for this sheet.
- **FAA (AMA):** identical workbook scope. The AC 43.13-1B Ch. 9 §2 register (fluid handling ¶9-27/9-28, maintenance practices ¶9-29) is the FAA's accepted-practice companion and is *stricter* than the workbook on the ΔP indicator (flag N-1) — know both.
- **ANAC (CEL.13):** the listing maps CEL.13 to this sheet at depth C; the ANAC bank's CEL.13 items are confronted in the ANAC phase of the production plan, not in this wave.
- **EASA:** no complement claimed — Part-66 Appendix I has not been imported, so no EASA depth or badge is asserted (listing rule).

## 7 · References & traceability

- **Fonte workbook: FAA-H-8083-31B, Chapter 12, "Hydraulic and Pneumatic Power Systems", printed pp. 12-1–12-52** — read in full for this sheet (fluids pp. 12-1–12-3 · contamination pp. 12-3–12-5 · system architectures pp. 12-5–12-7 · reservoirs pp. 12-7–12-9 · filters pp. 12-9–12-15 · pumps pp. 12-15–12-22 · valves pp. 12-22–12-29 · accumulators pp. 12-29–12-31 · actuators/motors/RAT/PTU pp. 12-31–12-36 · seals pp. 12-36–12-42 · large-aircraft systems pp. 12-42–12-46 · pneumatics pp. 12-46–12-52).
- Declared confrontation co-source (not a teaching source): AC 43.13-1B Ch. 9 §2 — ¶9-27d(2), ¶9-28a/b/c/g/h/i, ¶9-29b(1)–(2), ¶9-29d(1), ¶9-29f, ¶9-6 — each verified verbatim in the confrontation report.
- Listing anchor: v2 listing §4.1 (A09, Class A, C/C/C · L2–3, TC 22.0 · FAA AMA · ANAC CEL.13) and §6.2 disposition table (31B Ch. 12 → A09, "Exame").
- Bank traceability: confrontation report `confronto-hydraulics-pneumatics.md` — 26 items confronted, proposed `sheetIds` per item.
- **Read the original in the Library: FAA-H-8083-31B, Chapter 12.**

**Three-review gate:** ① Technical fidelity — every teaching statement traced to Ch. 12 above; the four flags (F-1/F-2/N-1…N-4) record exactly where the chapter ends and another register begins. ② Curricular — scope, depth C and badges match listing §4.1; EASA withheld per the listing rule. ③ Examiner — traps section built from the confronted bank's actual distractor patterns (ΔP arithmetic, oxygen trap, reset trap, PTU definition). **Gate: PASS WITH FLAGS** (F-1, F-2, N-1, N-2, N-3, N-4 as recorded).
