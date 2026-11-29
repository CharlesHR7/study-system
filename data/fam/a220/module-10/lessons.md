# FAM One · A220 — Module 10: Air Conditioning, Ice & Rain, Oxygen, Fire

*Familiarization level. This module covers the systems that keep the cabin comfortable and safe at altitude: the air conditioning and pressurization (ATA 21), ice and rain protection (ATA 30), oxygen (ATA 35) and fire protection (ATA 26). You will not overhaul any of these on a transit — but you will check quantities, read indications, service oxygen, and work around all of them, so you need to know what each system does and where its dangers are.*

---

## Lesson 10.1 — Air Conditioning From Zero

Start from zero. At cruise altitude the outside air is far too cold and far too thin for people. The aircraft solves both problems with air taken from the engines. That air — called **bleed air** — leaves the engine compressors hot and pressurized. It is a free supply of energy, but it arrives much too hot to blow into a cabin. The air conditioning system's job is to cool it, control how much of it flows, and deliver it at the right temperature to the people inside.

The path of the air, in plain words:

- **Flow control.** A flow control valve (FCV), driven by signals from the integrated air system controllers (IASCs), meters how much bleed air enters the system. A flow sensor venturi measures the mass flow so the controllers know what they are getting. On the ground with the APU running, the valve opens fully so the cabin temperature can change quickly. In flight, the controllers trim the demand to the actual number of passengers, to save engine bleed.
- **The packs.** There are **two air conditioning packs**, installed side by side in the wing-to-body fairing (WTBF). Each pack is built around an **air cycle machine (ACM)** with heat exchangers. Hot bleed air gives up its heat to ram air flowing through the heat exchangers, expands through the pack's turbine, and comes out cold. A condenser, reheater and water extractor strip moisture out of the air — the extracted water is sprayed into the ram air stream to help the heat exchangers work better. On the ground, a fan on the ACM shaft pulls air across the heat exchanger; in flight, ram air does the job and a ram air regulating valve meters it to keep drag and fuel burn low.
- **Mixing.** Cold pack air enters a **mix manifold**. There it is blended with **recirculated air** — cabin air drawn from under the floor by a single recirculation fan, passed through filters, and used again. About **40% of the cabin air is recirculated in cruise**. Recirculation is not a shortcut on quality: it simply reduces how much bleed air the engines must supply.
- **Distribution and trim.** From the mix manifold, air goes to three zones: **flight deck, forward cabin and aft cabin**. The packs are always controlled to satisfy the *coldest* temperature any zone asks for. Each warmer zone then gets its temperature topped up by a **trim air valve (TAV)**, which adds a little hot bleed air to that zone's duct. Zone temperatures are selected on the AIR panel (AUTO range 18 °C to 30 °C), and the cabin zones can also be adjusted within a small range at the cabin management system crew terminal.

The same conditioned-air system also ventilates both cargo compartments, and a trim air valve gives the **forward cargo compartment a heating capability** — remember that when live cargo appears in Module 11. The whole environmental control system — air conditioning, equipment cooling and pressurization — is run by the two **IASCs**, and its picture lives on the **AIR synoptic page**, with a summary on EICAS. On the ground with no engines or APU, a ground air cart can feed conditioned air through the low-pressure ground connection.

**On the ramp:** if the cabin is too hot or too cold on a transit, think in the order the air flows: source (engine/APU/cart) → flow control → packs → mix manifold → trim. And if the crew reports a cargo temperature problem, the forward compartment is the one with heat.

**Key terms:** *Bleed air* — hot pressurized air taken from the engine compressors (or APU). *Pack* — the air conditioning unit that cools bleed air. *ACM* — air cycle machine, the heart of the pack. *IASC* — integrated air system controller. *TAV* — trim air valve. *WTBF* — wing-to-body fairing, where the packs live.

---

## Lesson 10.2 — Pressurization at Fam Level

Air conditioning and pressurization are two halves of one job. The packs keep pushing air *into* the fuselage. If nothing let air out, the pressure would keep climbing. Pressurization control is simply the controlled leak: the system decides how fast air may escape, and that balance sets the cabin pressure.

The one component to know is the **outflow valve (OFV)**. Air leaves the cabin through the OFV, and the cabin pressure control system — run by the two IASCs, with AUTO and MANUAL modes selected on the PRESSURIZATION panel on the overhead — positions the valve to hold the cabin at a safe, comfortable pressure:

- **In flight**, the OFV is normally **slightly open**, continuously letting the right amount of air escape. As the aircraft climbs or descends, the valve repositions so the cabin altitude follows a comfortable schedule.
- **On the ground**, the OFV goes **fully open**, so cabin pressure and outside pressure are equal — that is what lets the doors open normally and safely.

Two protections work **independently of the IASCs**, pneumatically, in case the normal control fails:

- **Positive pressure relief** — safety valves let air out if the cabin is over-pressurized.
- **Negative pressure relief** — a valve lets air in if the cabin pressure falls below the outside pressure (for example, in a fast descent), so the structure is never squeezed inward.

Because the cargo compartments sit inside the same pressure vessel, **pressure equalization valves (PEVs)** connect them to the cabin: a large PEV lets cabin air flow into the cargo compartment and a small PEV lets it flow back, so pressures stay balanced on both sides of the cargo liners.

One maintenance rule from this chapter outranks everything else at fam level: when you work on the environmental control system, **make sure at least one door is open**, so the aircraft can never be pressurized accidentally with people working on it.

**On the ramp:** a door that is hard to open or a cabin that feels "pressured" on the ground is a pressurization story until proven otherwise — the OFV should be fully open on the ground. Never work on the ECS with every door closed.

**Key terms:** *OFV* — outflow valve. *PEV* — pressure equalization valve. *Cabin altitude* — the altitude the cabin pressure corresponds to. *Differential pressure* — the difference between cabin pressure and outside pressure.

---

## Lesson 10.3 — Ice and Rain Protection: Airframe and Engines

Ice is dangerous in two places on this aircraft: on the wing, where it spoils the airflow, and at the engine inlet, where chunks can be swallowed by the fan. The A220 protects both areas with **hot bleed air** — the same energy source as the air conditioning, used here as heat instead of air supply.

**Wing anti-ice system (WAIS).** The WAIS protects the critical part of the wing leading edge — the **outboard slats**. Hot bleed air from each engine flows through that side's **wing anti-ice valve (WAIV)** into **piccolo tubes** inside the slat — tubes pierced with small holes that spread the hot air along the inside of the leading edge. The spent air leaves through exhaust holes under the wing. Control and monitoring are by the IASCs. If one engine's bleed is unavailable, the **cross-bleed valve** can be opened so the other engine feeds both wings.

**Cowl anti-ice system (CAIS).** Each engine inlet cowl has its own system protecting the **forward lip of the inlet cowl**. It uses bleed air tapped from the engine's **6th-stage high-pressure compressor**. Two cowl anti-ice valves per engine give redundancy, the hot air heats the inside of the cowl lip, and it leaves through exhaust louvers to the atmosphere. Each CAIS is controlled and monitored by its own engine's **electronic engine control (EEC)** — not by the IASCs.

**The switches.** On the ANTI-ICE panel (overhead panel) there are three rotary switches: **L COWL, WING, R COWL**, each with OFF / AUTO / ON:

- **AUTO** — the system waits for the ice detectors (next lesson). When icing is detected, it switches itself on.
- **ON** — the system runs regardless of icing conditions.
- The WAIS is **normally inhibited on the ground** — it is a flight system, and hot slats on the ramp would be a hazard and a waste.

Status appears as WAI and CAI icons on EICAS and as a schematic on the AIR synoptic page.

**On the ramp:** you will rarely touch anti-ice on a transit, but know the division of labour: wings = bleed air via WAIVs, controlled by the IASCs; cowls = 6th-stage bleed air, controlled by each engine's EEC. A "cowl anti-ice" snag is an engine-side story; a "wing anti-ice" snag is an air-systems story.

**Key terms:** *WAIS / WAIV* — wing anti-ice system / wing anti-ice valve. *CAIS / CAIV* — cowl anti-ice system / cowl anti-ice valve. *Piccolo tube* — perforated tube that distributes hot air inside the slat. *EEC* — electronic engine control.

---

## Lesson 10.4 — Probes, Wipers and Ice Detection

**Ice detection.** Two independent **ice detectors** are mounted on the forward fuselage. They sense the supercooled water droplets that can freeze on the aircraft, and they are **powered whenever AC power is on the aircraft** — there is no flight-deck switch for them; the system is fully automatic. When either detector senses ice, signals go out through the data concentrator units to:

- switch on the **WAIS** and both **CAISs** (when selected to AUTO),
- tell the flight control computers to **adjust the stall warning angles**, because ice on the leading edge changes how the wing stalls,
- alert the crew.

**Probe heat.** The probes that feed the air data system must not ice up, so they are **electrically heated**: the left and right **angle-of-attack (AOA) vanes**, the four **air data system probes (ADSPs)** and the two **total air temperature (TAT) probes**. AOA vane heat is powered when at least one engine is running or the aircraft is in the air. The ADSP and TAT heaters are **self-regulating on the ground** (limiting their own temperature) and switch to full power in flight. For a ground check, pressing the **PROBE HEAT** pushbutton on the overhead panel runs the ADSP and TAT heaters for **2 minutes**, then they switch off automatically. Heated probes are a burn hazard — placards near them say so — and probe heat must be **deactivated before jacking** the aircraft.

**Windshield heat and wipers.** The windshields and side windows are electrically heated through transparent elements embedded in the glass, each one regulated by its own window ice protection controller (WIPC) watching embedded temperature sensors. Windshield heat prevents ice and fog; side window heat prevents fog. The system is **ON by default** and is turned off only by deliberately selecting the WINDOW HEAT pushbuttons off. The **wipers** are a separate, simpler system: one independent electric wiper per **windshield only** (the side windows have no wipers), each with OFF / INT / SLOW / FAST on its own panel, usable up to 250 kt. Parked, the wiper rests vertically at the windshield center post.

One absolute ramp rule: **never run the wipers on dry glass** — it damages both the glass and the wiper.

**On the ramp:** on the walk-around, the ice detectors, AOA vanes, ADSPs and TAT probes are all on the forward fuselage — look, but do not touch a probe that may be hot, and check probe covers are removed before departure. If a wiper check is needed, the glass must be wet.

**Key terms:** *AOA* — angle of attack. *ADSP* — air data system probe. *TAT* — total air temperature. *WWHS* — windshield and side window heating system. *WIPC* — window ice protection controller. *PBA* — push-button annunciator.

---

## Lesson 10.5 — Crew Oxygen

Oxygen exists on the aircraft for the day the cabin pressure fails, for smoke and fumes, and for first aid. The crew system is the stored, bottled kind. **One pressurized oxygen cylinder** feeds **three quick-donning crew masks**, stowed in boxes beside the captain, first officer and observer positions — a mask the pilot can pull out and put on with one hand in seconds.

Key points at fam level:

- A **regulator assembly on the cylinder** reduces bottle pressure down to what the masks can use, and protects against overpressure.
- If an overpressure happens, the bottle contents are **dumped overboard**, and the **overboard discharge indicator (ODI)** on the outside of the fuselage shows it — a missing/normal ODI versus a discharged indication is a walk-around item.
- The supply can be **shut off by a toggle lever on the cylinder**.
- Servicing is done from a **ground service panel on the left side** of the aircraft.

**The transit check that matters:** crew oxygen quantity can be read in **three places — on EICAS ("CREW OXY" pressure), at the ground service panel gauge, and directly at the bottle gauge**. On a transit you confirm the pressure is in the required range for the crew carried and the route, and you report it if it is low. Oxygen is consumed silently — nobody notices a slow leak until the quantity check catches it.

**On the ramp:** the oxygen service door is on the left side, and the ODI is nearby — check both on the walk-around. A low CREW OXY reading is a no-go discussion with the crew, not a "watch it" item.

**Key terms:** *ODI* — overboard discharge indicator. *Quick-donning mask* — a crew mask designed to be put on in seconds with one hand. *EICAS* — engine indication and crew alerting system.

---

## Lesson 10.6 — Passenger Oxygen and Servicing Safety

Passengers do not share the crew bottle. The passenger system is built into the **passenger service units (PSUs)** above the seats, and also covers the galleys and flight attendant seats. At each PSU there is an oxygen dispensing unit with masks and a **chemical oxygen generator**: when the masks drop and a passenger pulls one down, the generator starts a chemical reaction that produces oxygen for that group of seats — no bottle, no plumbing of high-pressure gas through the cabin. The exception is the **lavatories**, where the dispensing units use small **oxygen bottles instead of generators**.

Deployment is automatic and manual:

- **Automatic:** the masks deploy when the **cabin altitude reaches about 14,826 ft (4,519 m)**.
- **Manual:** the crew can deploy them at any time with the **PAX OXY** pushbutton on the PRESSURIZATION panel.
- When the masks deploy, a **CAS message** tells the flight crew.

**Portable oxygen** completes the picture: portable bottles with masks, normally stowed near flight attendant stations, let a crew member move around in an emergency and are used for passenger first aid. Their exact number and locations depend on the operator and local rules.

**Servicing safety — the clean rule.** Oxygen under pressure plus oil or grease is a fire and explosion combination. Around oxygen, the rules are absolute:

- **No oil, grease, dirt or solvent on hands, clothes, tools, components or servicing equipment.** Keep everything — including yourself and the work area — clean.
- **No open flame, and no ignition source of any kind**, near oxygen servicing.
- **Do not switch electrical power** during oxygen servicing.
- Service only with **aviator's breathing oxygen** — the placard at the oxygen panel says "USE AVIATOR'S BREATHING OXYGEN ONLY". Industrial or medical grades are not acceptable substitutes.

**On the ramp:** before you open the oxygen service door, look at your hands and your tools. If there is grease on either, you are not ready to service oxygen. Clean first — this is one system where "clean" is a safety procedure, not housekeeping.

**Key terms:** *PSU* — passenger service unit, the panel above each seat row with lights, signs and oxygen masks. *CAS* — crew alerting system. *Chemical generator* — a unit that produces oxygen by chemical reaction once activated.

---

## Lesson 10.7 — Fire Protection

The fire protection system — **FIDEX** (fire detection and extinguishing) — watches the areas the crew cannot see or reach in flight, and it is organized around one **FIDEX control unit**, the central hub that continuously monitors detection elements, smoke detectors, extinguisher cartridges and pressure switches, raises the warnings in the flight deck, and can be tested manually from the flight deck.

**Detection zones.** Know which kind of detection each area has:

- **Fire and overheat detection** (dual-loop sensing elements, loop A and loop B): the **engines**, the **APU**, and the **main wheel wells** (overheat — a hot brake or a tire fire after retraction is exactly what this catches; the warning is "GEAR BAY OVERHEAT").
- **Smoke detection**: the **equipment bays** (avionics/electrical), the **cargo compartments** (four smoke detectors in each compartment, split between the two FIDEX channels), and the **lavatories** (a detector in each lavatory ceiling, with a local alarm for the cabin crew plus a cockpit warning).

**Extinguishing, at fam level:**

- **Engines:** two fire bottles, mounted on the aft spar forward of the main gear bay. Each bottle has two discharge heads and **either bottle can be discharged into either engine**. Pressing an ENG FIRE pushbutton shuts the engine down, isolates it from the aircraft systems and arms the bottles; pressing a BTL pushbutton fires the chosen bottle.
- **APU:** one bottle, mounted outside the APU forward firewall. On the ground the system is protective even with nobody in the flight deck: the APU horn sounds outside the aircraft, the APU shuts down, and if the fire is still detected after **10 seconds, the bottle discharges automatically**.
- **Cargo:** two bottles — a **high-rate** bottle that floods the compartment quickly to knock the fire down, and a **low-rate** bottle that meters agent slowly to keep the concentration up and stop re-ignition. Pressing the compartment's FIRE pushbutton also closes the cargo shutoff valves, cutting off ventilation air to the compartment.
- **Lavatories:** each waste bin has its own small extinguisher that **discharges automatically** when a fire heats it — no switch, no crew action.
- A useful cross-link: when the avionics bay smoke detectors warn, the **recirculation fan is switched off** and cargo shutoff valves close, so smoke is not blown around the cabin (remember the recirculation fan from Lesson 10.1).

**Portable extinguishers** cover the pressurized areas where people are. There are **five**: one in the **flight deck**, one **under the forward flight attendant seat**, **two in the forward galley**, and one in the **aft galley** — each in a quick-release bracket.

**On the ramp:** your fire-protection transit items are simple: portable extinguishers present and in their brackets, the APU horn and ground fire logic in the back of your mind whenever the APU runs unattended, and any FIDEX fault message treated as real until tested. If the APU fire horn sounds on the ramp, that is the aircraft shouting — clear the area and follow the procedure.

**Key terms:** *FIDEX* — fire detection and extinguishing system. *Dual loop* — two independent sensing circuits (A and B) covering the same zone. *High-rate / low-rate discharge* — fast flooding bottle / slow metering bottle in the cargo extinguishing system.

---

## Licence bridge

In the licence syllabus, ATA 21, 30, 35 and 26 are examined as full systems: pack control laws and IASC channel logic, pressurization schedules and structural differential limits, anti-ice valve control and test procedures, oxygen component overhaul rules, and FIDEX loop fault logic and bottle servicing (weighing, pressure checks, cartridge life). This module gives you the fam-level map those deeper studies hang on: what each system does, which controller runs it, and the handful of safety rules — door open for ECS work, probes hot, oxygen clean, wipers never dry — that apply from your very first transit.

---

## Module 10 Glossary (entry layer)

| Term | Meaning |
|---|---|
| ACM | Air cycle machine — the turbine machine at the heart of each air conditioning pack |
| ADSP | Air data system probe — heated probe feeding air data to the aircraft |
| AOA | Angle of attack — measured by heated vanes on the forward fuselage |
| Bleed air | Hot, pressurized air tapped from the engine compressors or APU |
| CAIS / CAIV | Cowl anti-ice system / cowl anti-ice valve — protects the engine inlet lip |
| CAS | Crew alerting system — messages shown to the flight crew |
| EEC | Electronic engine control — controls each engine, including its cowl anti-ice |
| FCV | Flow control valve — meters bleed air into the packs and trim system |
| FIDEX | Fire detection and extinguishing system, run by the FIDEX control unit |
| IASC | Integrated air system controller — runs air conditioning, equipment cooling and pressurization |
| ODI | Overboard discharge indicator — shows if the crew oxygen bottle has dumped overboard |
| OFV | Outflow valve — the controlled leak that sets cabin pressure |
| Pack | One air conditioning unit; the A220 has two, in the wing-to-body fairing |
| PEV | Pressure equalization valve — balances pressure between cabin and cargo compartments |
| PSU | Passenger service unit — overhead panel at each seat row, holds the oxygen masks |
| TAT | Total air temperature probe — electrically heated |
| TAV | Trim air valve — adds hot bleed air to warm one zone |
| WAIS / WAIV | Wing anti-ice system / wing anti-ice valve — protects the outboard slats |
| WIPC | Window ice protection controller — regulates one windshield or side window heater |
| WTBF | Wing-to-body fairing — the fairing under the wing center section, home of the packs |
