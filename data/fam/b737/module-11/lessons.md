# FAM One · B737 — Module 11: Air Conditioning, Pressurization & NGS (ATA 21)

*Familiarization level. This module covers the Boeing 737NG the way a ramp and transit mechanic meets it: two bleed-fed packs that condition the air and, with the outflow valve, pressurize the cabin, plus the nitrogen generating system that quietly inerts the centre fuel tank on the longer variants. The anchor variant of this course is the 737NG (-600/-700/-800/-900ER); where a fit differs by sub-variant, the lesson says so. It is NOT a type course and it does NOT certify you on the type.*

*Start-from-zero brief: the cabin system is a controlled leak. Hot bleed air is cooled by two packs and pushed into the cabin at a roughly steady rate; a controller then meters how fast air escapes through an outflow valve — that metering is pressurization. The NGS is a separate story in the same ATA chapter: it borrows a little bleed air, strips much of the oxygen out of it, and feeds the rest into the centre fuel tank so the vapour above the fuel is hard to ignite.*

---

## Lesson 11.1 — Air Conditioning Architecture

The air that conditions the 737NG cabin is **hot bleed air from the pneumatic system, supplied by the engines or by the APU** (Module 10 covers where bleed air comes from). There is no electric cabin compressor: the engines have already done the compressing, and the air conditioning system spends that pressure wisely. **Two packs** — one on each side — do the conditioning work in bays under the cabin floor area, ahead of the wing.

Conditioned air from both packs discharges into a **common mix manifold**, and from there it is distributed to **three temperature zones: the flight deck, the forward passenger cabin and the aft passenger cabin**. Part of the distributed air never leaves: **recirculation fans draw cabin air back into the mix manifold**, so a share of every breath is reused air and the packs need **less fresh bleed air** to hold temperature and ventilation — good for fuel burn and for pack workload.

The same ATA 21 family looks after the electronics. The **equipment cooling system** moves air over the flight-deck displays and the electrical/electronic equipment: **supply fans** blow cooling air through the equipment and **exhaust fans** collect the warmed air, which is discharged — through an **overboard exhaust valve** when the pressure differential is low, or into the cargo area/underfloor path when the aircraft is pressurized. A low-flow condition in equipment cooling is a warning to take seriously: modern displays and computers cook quietly and expensively.

**On the ramp:** with an engine or the APU running, the packs can be live and the ducts hot. A ground conditioned-air cart can also feed the cabin through the external connection with everything shut down — so "no engines running" does not automatically mean "no air moving in the ducts". A burning or electrical smell report after start is an equipment-cooling or pack story until proven otherwise.

**Key terms:** *Pack* — one air conditioning unit (flow control valve, heat exchangers, air cycle machine, water separator). *Mix manifold* — common chamber collecting both packs' output for distribution to the zones. *Recirculation fan* — fan returning cabin air to the mix manifold. *Equipment cooling* — fan-driven airflow over flight-deck displays and electronic equipment, discharged via the overboard exhaust valve at low differential.

---

## Lesson 11.2 — Packs and Temperature Control

Inside each pack, the cooling is done the air-cycle way. Bleed air first passes the **flow control and shutoff valve**, then gives up heat in **heat exchangers cooled by ram air** — on the ground and at low speed a pack fan draws that cooling air through, because there is no ram effect yet. The heart of the pack is the **air cycle machine (ACM): air is compressed, cooled again, and then expanded through a turbine — and expansion is what makes it genuinely cold**. A **water separator** then removes the moisture condensed out of the cold air before it joins the mix manifold.

Protection is automatic. If a pack overheats, it **trips: the PACK TRIP OFF light comes on, the flow control valve closes and that pack is out of service** until the condition is dealt with and the trip is reset. One pack can carry the aircraft at reduced capacity — a trip is a defect to record and troubleshoot, not a catastrophe.

Temperature is a team effort between the packs and **trim air**. The **pack/zone temperature control works to the zone that needs the coolest air**: the packs make air cold enough for that zone, and then **hot trim air is added zone by zone** to warm the flight deck, forward or aft cabin up to their selected temperatures. That is why a single "cabin too warm" complaint is usually a zone or trim story, while "everything is warm" points back at the packs themselves. Duct overheat protection watches the result and shuts a zone's trim down before structure or trim panels suffer.

**On the ramp:** a pack that trips again and again on the ground on a hot day is telling you about its cooling path — heat exchangers, ram air doors and the pack fan — before it tells you about electronics. Note which pack, at what outside temperature, and after how long: that pattern is half the fault isolation.

**Key terms:** *ACM* — Air Cycle Machine; its turbine expansion produces the cold air. *Ram air* — outside air used only to cool the pack heat exchangers, never supplied to the cabin. *PACK TRIP OFF* — protective pack shutdown, normally on overheat, with the flow control valve closed. *Trim air* — hot bleed air added per zone to raise that zone's temperature.

---

## Lesson 11.3 — Pressurization Control and Limits

Pressurization is controlled leakage. The packs deliver a roughly steady inflow, and cabin pressure is set on the way out: a **cabin pressure controller (CPC) modulates the aft outflow valve** to meter how much air escapes. The crew gives the controller two facts — **FLT ALT (the planned cruise altitude) and LAND ALT (the destination elevation)** — and in **AUTO** the controller flies a cabin-altitude schedule that keeps the differential within limits and lands the cabin gently at destination elevation. If the aircraft descends off-schedule — a return to the departure field, for example — the controller re-plans so the cabin still arrives depressurized at touchdown.

There are **two CPCs, and only one controls at a time: they alternate automatically, normally after each landing**, so each flight is flown by a known-good controller and a failure has a full back-up. The modes follow from that: **AUTO** (the controlling CPC), **ALTN** (the other CPC) and **MAN** (the crew drives the outflow valve directly with a switch — slow, workload-heavy, and very doable). An amber **AUTO FAIL** light announces that automatic control has been lost and it is time to move to ALTN or MAN.

The structure has the last word. For the **-800/-900ER class the maximum differential pressure is about 9.1 psi**; the **shorter variants have lower limits**, so never quote one number for the whole NG family. Behind the controller stand purely mechanical protectors: **positive pressure relief (safety) valves** that open if differential threatens the structure despite the controller, and a **negative pressure relief valve** that lets air in if a fast descent tries to pull the cabin into vacuum. And if the cabin itself climbs too high — **cabin altitude reaching 10,000 ft** — the crew gets an unmistakable warning to go on oxygen and descend.

**On the ramp:** pressurization is why a door can feel welded shut after landing — a small residual differential is enough. Never force a door; confirm the cabin is fully depressurized (Lesson 11.6). A reported AUTO FAIL, a cabin that "wouldn't pressurize", or ear complaints from the cabin crew all start at the outflow valve and the CPCs, not at the packs.

**Key terms:** *CPC* — Cabin Pressure Controller; two fitted, one in control, alternating automatically. *Outflow valve* — aft valve metering air overboard; the controlled element of pressurization. *Differential pressure* — cabin pressure minus outside pressure (max ≈ 9.1 psi on the -800/-900ER class). *Safety valve* — mechanical positive-relief protector independent of the CPCs.

---

## Lesson 11.4 — The Nitrogen Generating System: Why and How

Fuel tanks breathe vapour, and the vapour space (the **ullage**) above liquid fuel can sit inside its flammable range. The industry's answer, fitted across modern fleets, is inerting: **keep the oxygen in the tank atmosphere too low for the vapour to burn**. On the 737NG that job belongs to the **Nitrogen Generating System (NGS)**, whose only customer is the **centre fuel tank**: it **supplies nitrogen-enriched air (NEA) into the tank, displacing oxygen** as fuel is burned off and the ullage grows.

The NGS starts with a modest supply of bleed air, controlled by the **NGS shutoff valve** under the **NGS controller (NGSC)**. The air is filtered and cooled — a heat exchanger with ram-air cooling keeps it in the temperature band the separator tolerates, and overtemperature protection can shut the system down to protect it. It then passes the **ozone converter**, and finally reaches the heart of the system, the **air separation module (ASM)**.

The ASM is a bundle of **hollow-fibre membranes**. Oxygen and water vapour pass through the fibre walls faster than nitrogen does, so the stream splits in two: an **oxygen-enriched stream that is vented overboard**, and the stream that stays inside the fibres — **nitrogen-enriched air** — which the distribution system (NEADS) ducts into the centre tank. No chemicals are consumed and nothing is stored: while bleed air flows, the membranes separate, continuously and silently.

**On the ramp:** the NGS has no cockpit drama attached to it — it lives in the fairing/bay area and works unnoticed. Its maintenance footprint is filters, the ozone converter and the ASM itself, all life- and condition-monitored items. If a centre-tank or NGS bay panel is open, treat the ducting with the respect of Lesson 11.6: what flows in it cannot support breathing.

**Key terms:** *NGS* — Nitrogen Generating System; inerts the centre fuel tank. *NEA* — Nitrogen-Enriched Air, the oxygen-depleted output of the ASM. *ASM* — Air Separation Module; hollow-fibre membranes that split bleed air into NEA and an oxygen-rich vent stream. *Ullage* — the vapour space above the fuel in a tank. *Ozone converter* — upstream device that breaks down ozone before it can attack the ASM membranes.

---

## Lesson 11.5 — NGS Fit and Indications

Variant discipline matters here more than anywhere in this module: **NGS fit is NOT universal across the NG family, and it is NOT determined by the sub-variant badge alone — it varies by production standard and retrofit**. Do not walk up to any NG and assume an NGS is fitted because "737NGs have one", and do not assume one is absent because of the variant badge either: two aircraft of the same sub-variant can differ. **Never assume — check the individual aircraft's status.** The course anchor is the NG family, and this is the module where the family's internal differences are real, physical and easy to get wrong on a dark ramp.

The second surprise for newcomers: **the flight crew neither controls nor monitors the NGS**. There is no overhead switch, no flow gauge, no glareshield light. The system runs when its conditions are met and stops when they are not, entirely automatically. Its condition is a **maintenance** matter, presented in two places: an **operability indicator** for the system, which can show the system operative or **DEGRADED**, and a **BITE display unit**, through which maintenance interrogates the NGS controller for faults and test results.

A **DEGRADED** indication is therefore not an emergency and not a flight-deck event: it is a defect like any other. It is recorded, the BITE check narrows the cause — a tired ASM, a filter, a valve, a sensor — and **dispatch is decided under the MEL**, which typically allows operation for a limited time with the inerting system inoperative while the repair is planned. The airplane flies perfectly well with a degraded NGS; it simply flies, for a while, the way all airliners flew before inerting existed.

**On the ramp:** if you are asked "is the NGS working?", the honest answer comes from the operability indicator and the BITE unit, not from listening for it and not from the cockpit. And before reporting any aircraft "missing" its NGS, confirm that individual airframe's fit status — absence by production standard or by non-retrofit is not a defect.

**Key terms:** *Operability indicator* — maintenance indication showing the NGS operative or DEGRADED. *BITE display unit* — built-in test equipment interface used to interrogate the NGS controller. *DEGRADED* — NGS condition below full performance; a maintenance/dispatch item handled under the MEL. *Fit* — whether a system is installed on the individual airframe in front of you.

---

## Lesson 11.6 — Cabin Systems Servicing and Safety

Three safety threads run through this whole module, and they are all ramp threads. The first is **residual pressure**. Pressurization does not vanish the instant the wheels touch: until the cabin is **fully depressurized**, a door is being held by physics. **Never force a door against residual differential pressure** — a door that feels stiff is giving you information, and the correct response is to stop, confirm the outflow path and the pressure state, and only then open it normally.

The second is **oxygen-depleted air**. The NGS makes **nitrogen-enriched air: odourless, colourless and unable to support breathing**. Around the centre tank, its ducting and any confined space where NEA can collect, treat the atmosphere as suspect: ventilate, follow the tank-entry and confined-space procedures of the current approved data, and never put your head into a space that may hold NEA to "check" it. The absence of any smell is exactly what makes it dangerous.

The third is **slow degradation you can actually see**. Pack performance fades as **dirt and contamination build up on the heat exchanger cores** — they live in dirty ram air, and a fouled core rejects less heat, so cooling gets steadily worse over weeks rather than failing on one sector. Washing and inspecting the exchangers is unglamorous line work that restores real performance. The same walkaround eye covers the rest of the module: ram air inlet doors free and undamaged, outflow valve area unobstructed, equipment-cooling inlets not blocked by debris or forgotten covers, and every smell, trip or sluggish-cooling report written up with the pattern you observed.

**On the ramp:** cabin-system servicing is mostly discipline: depressurized before doors, ventilated before confined spaces, specified procedures before panels. The systems in this module rarely bite suddenly — they warn, degrade and whisper first. Your job on the transit is to hear the whisper.

**Key terms:** *Residual pressure* — differential remaining after landing; must be zero before doors are forced — in practice, before doors are opened at all. *Confined space* — any bay or tank area where NEA or displaced air can collect; entry follows approved procedures. *Fouling* — contamination build-up on heat exchanger cores that steadily reduces pack cooling.

---

## Licence bridge — Module 11

Air conditioning and pressurization are core licence airframe subjects (ATA 21). The 737NG's two bleed-fed air cycle packs, its mix-manifold and trim-air zone control, its twin alternating cabin pressure controllers working an outflow valve to a sub-variant-dependent differential limit, and its membrane-based fuel tank inerting system are worked examples of the cabin atmosphere and inerting principles that licence questions test in general form (see FAA-H-8083-31A, cabin atmosphere control).

## Module 11 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACM | Air Cycle Machine — compressor/turbine unit whose expansion cools pack air |
| ASM | Air Separation Module — hollow-fibre membranes producing nitrogen-enriched air |
| CPC | Cabin Pressure Controller — two fitted, alternating, one in control at a time |
| DEGRADED | NGS operability state below full performance; MEL dispatch item |
| Differential pressure | Cabin pressure minus outside pressure (max ≈ 9.1 psi, -800/-900ER class) |
| Equipment cooling | Fan-driven airflow over displays and electronic equipment |
| Mix manifold | Common chamber from which pack air is distributed to the three zones |
| NEA | Nitrogen-Enriched Air — oxygen-depleted ASM output fed to the centre tank |
| NGS | Nitrogen Generating System — centre fuel tank inerting system |
| NGSC | NGS controller — commands the shutoff valve and monitors system health |
| Outflow valve | Aft valve metering air overboard to control cabin pressure |
| Ozone converter | Upstream device protecting ASM membranes from ozone attack |
| Pack trip | Protective pack shutdown, normally on overheat |
| Recirculation fan | Fan returning cabin air to the mix manifold |
| Safety valve | Mechanical positive pressure relief, independent of the CPCs |
| Trim air | Hot bleed air added per zone to raise zone temperature |
| Ullage | Vapour space above the fuel in a tank |
