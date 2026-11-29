# FAM One · A330 — Module 6: Fuel Tank Inerting — FTIS / Flammability Reduction (ATA 47)

*Start from zero: a fuel tank explodes only if three things meet — flammable vapour, oxygen and an ignition source, at the wrong temperature and pressure. You cannot remove the fuel or every possible ignition source, so the Airbus flammability reduction system attacks the oxygen: it feeds the tank with air so poor in oxygen that a flame cannot be sustained. Honesty note: the source presentation is an A320-family document with a specific A330/A340 installation section. The concept lessons are general; A330-specific facts are taught only where that section states them.*

*Source: Airbus — Reduction of Fuel Tank Flammability in Transport Category Aeroplanes / Flammability Reduction System (FTIS), Ref. SA47PR1017824.*

---

## Lesson 6.1 — Why Inerting Exists: The Risk and the Rules

The presentation opens with the accidents that drove the rules — centre tank explosions at Manila (1991), Long Island (1996) and Bangkok (2001) — and notes that Airbus aircraft had flown roughly 150 million flight hours without a similar accident. Regulators still acted: the **FAA final rule was issued on 21 July 2008**, requiring flammability reduction means on forward fit and by retrofit (passenger aircraft; the presentation's planning figures were 50% of the affected fleet within 4 years and 100% within 7 years for FAA-registered operations), with a parallel EASA path anticipated at the time of writing.

The technical core is the fire triangle applied to a tank: **flammable fuel vapour + oxygen + ignition source**, modulated by **temperature and pressure**. Remove enough of any leg and the tank cannot burn. The Airbus solution removes the oxygen leg.

**On the ramp:** inerting is not an optional eco-feature — it is a certification-driven safety system fitted because centre tanks, warmed from below, can sit inside the flammable range. Treat its faults with the same seriousness as any other fuel-system defect.

**Key terms:** *FRS* — Flammability Reduction System. *FTIS* — Fuel Tank Inerting System, the Airbus implementation name used in the presentation. *Forward fit* — fitted on newly produced aircraft. *Retrofit* — fitted to aircraft already in service.

---

## Lesson 6.2 — The Concept: Air Separation and the 12% Line

The Airbus FRS reduces the tank's oxygen concentration **below 12%** — the value below which, per the FAA guidance the presentation cites, **sustained ignition cannot be sustained**.

The heart of the system is the **Air Separation Module (ASM)** — a **molecular filter with no moving parts**. Feed it air (about 21% oxygen) and it splits the stream in two:

- an **oxygen-depleted** stream — about **1% to 12% oxygen** — which goes to the fuel tank as inerting gas, and
- an **oxygen-rich (waste)** stream — about **25% to 30% oxygen** — which is exhausted overboard and must never be routed into the tank.

Because ASM performance and life depend on the quality of its supply, the integrated system also needs: a **conditioned air supply**, a **waste oxygen exhaust**, and **distribution into the tank** — with filtration, shutoff and flow-control valving, temperature/pressure control and sensing, and a heat exchanger in the cooling path.

**On the ramp:** the ASM has no moving parts to free up or lubricate — its enemies are contamination and bad supply air, which is why the filters and the conditioning side of the system matter as much as the module itself.

**Key terms:** *ASM* — Air Separation Module. *NEA/OEA in general usage* — nitrogen/oxygen-enriched air terminology used on other types; this presentation speaks of oxygen-depleted and oxygen-rich air. *O2 sensor* — measures the oxygen content of the inerting stream.

---

## Lesson 6.3 — The Two Halves: CSAS and IGGS

The Airbus architecture splits the system into two cooperating halves, each with its own controller:

- **CSAS — Conditioned Service Air System (ATA 21 side).** It takes bleed/service air and conditions it for the ASM: an **isolation valve**, an **ozone converter**, a **heat exchanger** integrated with the ECS (the presentation's chosen optimisation — the temperature control module sits in the **ECS ram air channel**, which reduces weight and ram-air drag), a **hot air bypass valve**, and temperature and pressure sensors, all supervised by the **CSAS controller**.
- **IGGS — Inert Gas Generation System (ATA 47 side).** Mounted as a **pallet**, it holds the **filter**, the **gate (isolation) valve**, the **ASM(s)**, the **dual flow shut-off valve (DFSOV)** with off/low/mid/high flow states, an **oxygen sensor**, pressure and temperature sensors, and the **IGGS controller**. Downstream, a **dual flapper check valve** and the **in-tank housing** deliver the oxygen-depleted air into the tank while preventing fuel or vapour from flowing back.

Commonality was a design goal: the same controller and sensor part numbers serve both halves and several aircraft types, which the presentation notes reduces spares holding cost.

**On the ramp:** a "FTIS fault" lives in one of two neighbourhoods — conditioning (CSAS: valves, heat exchanger, ozone converter) or generation (IGGS: filter, ASM, DFSOV, sensors). The fault message's ATA side — 21 or 47 — is your first direction finder.

**Key terms:** *CSAS* — Conditioned Service Air System. *IGGS* — Inert Gas Generation System. *DFSOV* — dual flow shut-off valve. *ECS* — environmental control system (air conditioning). *TCM* — temperature control module.

---

## Lesson 6.4 — The A330/A340 Installation: What Is Different

The presentation is explicit: the A330/A340 installation uses **the same architecture as the A320, but with 2 ASMs** (the A320 installation uses one, mounted in the left side of the belly fairing). The A330/A340 component list accordingly shows **two LR ASM units** on the IGGS pallet, the long-range variants of the filter, gate valve, heat exchanger and ozone converter, and the same controller part numbers as the rest of the family.

Everything else in this module — the below-12% target, the CSAS/IGGS split, the check valve and in-tank housing, the waste-oxygen exhaust — is presented by the source as common architecture.

**Thin-source warning, stated plainly:** this presentation is a programme-level overview from the rule-making era. It contains **no** A330 servicing procedure, no oxygen-sensor check values, no dispatch (MEL) detail and no BITE/test procedure for the FTIS. This course therefore teaches **no** FTIS servicing task and tests **none** — those come only from the A330 AMM/TSM for the aircraft and standard in front of you.

**On the ramp:** what you can legitimately take to the line from this module is recognition — what the pallet and its ASMs are, why the waste stream is oxygen-rich (a hazard to respect around the exhaust), and why an FTIS message is a real defect entry, not background noise.

**Licence bridge:** inerting connects the licence fuel-system subject to airworthiness regulation: a system that exists because of a rule, sized by a physical threshold (12% oxygen), and integrated across two ATA chapters — a pattern (ATA 21 feeding ATA 47) that rewards mechanics who read across chapter boundaries.

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ASM | Air Separation Module — molecular filter, no moving parts |
| CSAS | Conditioned Service Air System (ATA 21) |
| DFSOV | Dual flow shut-off valve (off / low / mid / high) |
| FRS / FTIS | Flammability Reduction System / Fuel Tank Inerting System |
| IGGS | Inert Gas Generation System (ATA 47) |
| Ozone converter | Removes ozone from the supply air before the ASM |
| Oxygen-depleted air | The inerting stream, about 1–12% oxygen |
| Oxygen-rich air | The waste stream, about 25–30% oxygen, exhausted overboard |
