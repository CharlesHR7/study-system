# A04 — Composites, Honeycomb, Thermoplastics & Transparencies

> **Fonte workbook:** FAA-H-8083-31B *Aviation Maintenance Technician Handbook — Airframe* (2023), **Chapter 7, "Advanced Composite Materials"** (pp. 7-1–7-57). Every statement in this sheet traces to that chapter or to a declared co-source below. Nothing from outside them is taught here.
>
> **Declared co-sources (not silent):** (1) **AC 43.13-2B** *Acceptable Methods, Techniques, and Practices — Aircraft Inspection and Repair* — declared as the support co-source by the v2 listing (see flag F-1: not read for this production; nothing in this sheet depends on content unique to it). (2) **AC 43.13-1B**, **Chapter 3, "Fiberglass and Plastics"** (§1 Repair of Light Load Laminate Structures ¶3-1–3-4 · §2 Metallic Sandwich Secondary Structure Repairs ¶3-10 · §3 Transparent Plastics ¶3-18–3-27 · §4 Windshields, Enclosures, and Windows ¶3-40) — the official repair-method text on which the bank items in this perimeter are built, and the source from which the handbook's transparencies block derives. Where the handbook and the AC state a value in two forms, both are recorded and flagged, never harmonised.
>
> **Curricular anchors (v2 listing):** TC — Airframe subject **17.0** · FAA — AMA (Airframe) · ANAC — **CEL.07** · Class **B** · Depth **A / A / A · L2–3**. EASA: **no badge** — Part-66 depth L2–3 is [VERIFY] until Appendix I is imported.
>
> **Badges:** TC **A** ✓ (subject 17.0 fully covered by the workbook chapter at advanced depth, with the AC repair-method text) · FAA **A** ✓ · ANAC **A** ✓ (CEL.07 composite subjects) · EASA **no badge** ([VERIFY]).

> **Read the original:** this sheet is a study summary, not a substitute for the handbook. Read FAA-H-8083-31B Chapter 7 and AC 43.13-1B Chapter 3 in full in the **Library** (`/app/library`) before working on a real aircraft — the procedures, figures and cautions there govern the work, and every repair on a real structure follows the aircraft manufacturer's structural repair manual (SRM), not this summary.

**Presentation contract:** one collapsible unit per topic (§4, units 4.1–4.13, matching the §1 map). Terms are defined where they are introduced. Values are always given with their condition (which repair, which material, which source) — a bare number without its condition is a trap, not a fact.

**Figures for the integration batch (FAA public domain, from the workbook):** Fig. 7-53 (autoclave cure cycle) · Fig. 7-54 (typical honeycomb sandwich repairs) · Fig. 7-61 (vacuum processing) · Fig. 7-65 (scarf patch of solid laminate) · Fig. 7-74 (bonded vs bolted repair table) · Fig. 7-91/7-92 (acrylic drill / Unibit®) · Fig. 7-93 (stop-drilling of cracks).

---

## 1. Topic map

| Unit | Topic | Workbook anchor | TC | FAA | ANAC | EASA | Status | Bank items |
|---|---|---|---|---|---|---|---|---|
| 4.1 | What a composite is; the OEM/SRM rule; repair safety | 31B Ch. 7 intro · AC ¶3-1 | A | A | A | L2–3 [VERIFY] | ✅ produced | AF-170-001/012 · ST-160-001/004 |
| 4.2 | Fibres: glass, aramid, carbon, boron, ceramic; forms & warp clock | 31B Ch. 7 | A | A | A | L2–3 [VERIFY] | ✅ produced | — (theory base) |
| 4.3 | Matrix, prepreg & adhesives: cure stages, storage, material life | 31B Ch. 7 | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-004 |
| 4.4 | Sandwich & honeycomb: facings, cores, ribbon direction | 31B Ch. 7 · AC ¶3-2c/3-10d | A | A | A | L2–3 [VERIFY] | ✅ produced | AF-170-014/015 · ST-160-011 |
| 4.5 | Damage & inspection of composites: tap test and the NDI family | 31B Ch. 7 · AC ¶3-2a | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-007 · AV-SP-09-006 |
| 4.6 | Layup & vacuum bagging: bleed systems, bag films, the 22 inHg rule | 31B Ch. 7 · AC ¶3-4 | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-015/016/017 |
| 4.7 | Cure cycles: room temperature vs elevated; ramp–hold–cool | 31B Ch. 7 (Figs. 7-53/7-62) | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-008 |
| 4.8 | Fiberglass laminate repairs (AC method): first ply, through-facing, scarf & step joints | AC ¶3-2/3-3 · 31B Ch. 7 | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-002/003/005/006/009/010/012/013/014 · SP-100-008/009 · AF-170-013 |
| 4.9 | Honeycomb sandwich repairs: classification, potting, core replacement | 31B Ch. 7 · AC ¶3-10g | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-018 · AF-170-015 |
| 4.10 | Solid laminate repairs: scarf, bonded vs bolted, fasteners for composites | 31B Ch. 7 | A | A | A | L2–3 [VERIFY] | ✅ produced | — (theory base) |
| 4.11 | Radome repairs: the electronic window | 31B Ch. 7 | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-160-005 (exclusion) |
| 4.12 | Transparencies — the materials: thermoplastic vs thermosetting, acrylic, storage | 31B Ch. 7 (Transparent Plastics) · AC ¶3-18/3-19 | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-200-001…005 |
| 4.13 | Transparencies — working & care: forming, drilling, cementing, cleaning, crack repair, installation | 31B Ch. 7 · AC ¶3-20–3-27/3-40 | A | A | A | L2–3 [VERIFY] | ✅ produced | ST-200-006…018 · SP-100-010 |

**Boundaries held:** inspection/NDT theory in depth → **C07** (the tap-test items carry the C07 leg; A04 teaches the composite application) · materials science of metals → **C03** (ST-200-003 keeps its C03 leg for thermoset behaviour) · wood/fabric/dope → **A03** · painting & finishing of metal → **A06** · radome *systems/electrical* testing in the avionics sense → **V03** (AF-290-006 routed there; A04 teaches the radome as a composite structure) · structures concepts → **A01**.

---

## 2. Concept library

- **CON-A04-01 — Composite.** A *composite* is two or more materials combined so the result is stronger than either alone: strong **fibres** (the reinforcement) held in a **matrix** (the resin that binds them, transfers load between fibres and protects them). In a laminate, layers (**plies**) of fibre material are stacked — the direction each ply's fibres run (its **orientation**) decides the strength in each direction, so a repair ply must match the original material **and** orientation, or an approved substitute (31B Ch. 7; AC ¶3-1a).
- **CON-A04-02 — The OEM rule comes first.** There are many laminate repair types and not all suit a given damage. Before any repair, the **aircraft or component manufacturer's repair data (the SRM)** is reviewed to determine what repair is permissible and appropriate — composite repair schemes and damage limits are specific to each design (AC ¶3-1; AF-170-001/012, ST-160-001).
- **CON-A04-03 — Repair safety.** Composite materials, resins, solvents and adhesives can be hazardous. Read the **Safety Data Sheets (SDS)**; when handling materials, prepreg fabrics or prepared surfaces, **observe shelf life and wear latex gloves and approved masks** (AC ¶3-1 NOTE). The handbook adds: eye protection, respiratory protection against carbon dust, skin protection (single fibres penetrate skin), and fire discipline — most solvents are flammable, and too much mixed resin can overheat and smoke (exothermic reaction).
- **CON-A04-04 — The fibres.** **Fiberglass** (E-glass electrical, S/S2-glass higher strength) is the common repair fibre. **Kevlar® (aramid)** is tough and damage-tolerant but **absorbs up to 8% water** and is hard to cut cleanly. **Carbon/graphite** is stiff and strong but **electrically conductive** and causes **galvanic corrosion** with aluminium — never let carbon touch aluminium without an isolation layer (fiberglass cloth), and never use aluminium fasteners in carbon. **Boron** is very stiff (used in bonded doublers on metal). **Ceramic** fibre withstands about **2,200 °F**.
- **CON-A04-05 — Warp, fill and the warp clock.** In a woven fabric, the **warp** is the lengthwise fibre direction — the high-strength direction, because those fibres run straight; the crosswise direction is the **fill**. A **warp clock** is the diagram convention that states fibre directions on a drawing or layup: if no clock is given, the direction is defaulted to zero as the fabric comes off the roll, and 90° to zero is the fill direction.
- **CON-A04-06 — Thermoset vs thermoplastic matrix.** A **thermosetting** resin cures by a chemical reaction into a hard solid and cannot be re-melted. A **thermoplastic** resin softens with heat and can be re-formed. Thermoset cure passes through stages: **A-stage** (uncured), **B-stage** (partially cured, tacky — the state of prepreg as supplied), **C-stage** (fully cured).
- **CON-A04-07 — Prepreg.** *Prepreg* is fabric or tape already impregnated with a measured amount of B-stage resin by the manufacturer. It gives the correct resin content, but it is alive: store it in a **freezer below 0 °F** in a sealed moisture-proof bag, let it **thaw completely before opening the bag** (or moisture contaminates it), and track its lives — **storage life** (typically 6 months to a year frozen), **mechanical life** (total allowed time out of the freezer), **handling life** (the shorter room-temperature window to complete layup and compaction). Material past its mechanical life is discarded. Prepregs cure at elevated temperature — most commonly **250 °F or 350 °F**.
- **CON-A04-08 — Adhesives.** **Film adhesive** (a sheet, stored frozen at −18 °C / 0 °F) bonds plies and faces; **paste adhesive** is mixed and spread; **foaming adhesive** expands **0.025–0.10 in** during cure to fill core splices and gaps. The optimum cured laminate is about **60:40 fibre-to-resin** by volume.
- **CON-A04-09 — Sandwich and honeycomb core.** A *sandwich* panel is two thin, strong **face sheets** bonded to a lightweight **core**: the faces carry the bending loads, the core keeps them apart and carries shear — high stiffness for very little weight. In **honeycomb** core the cells are hexagonal, like a beehive; the strong direction along the cell ribbons is the **ribbon direction**, and it must be matched in any replacement (AF-170-014).
- **CON-A04-10 — Replacement core rule.** Replacement core must be the **same material and the same cell size as the original, fabricated keeping the same ribbon (grain) direction** (AC ¶3-10d, for metallic sandwich); for fiberglass sandwich the AC asks the **same material and density (or an acceptable substitute), observing the direction of the original core** (AC ¶3-2c). A core that merely fits is not enough (AF-170-015, ST-160-011).
- **CON-A04-11 — Delamination and disbond.** A **delamination** is a separation between plies inside a laminate; a **disbond** is a separation at a bond line (face sheet from core, or patch from parent). Both hide under intact-looking surfaces — which is why composites are inspected by instrument and by sound, not by eye alone.
- **CON-A04-12 — The tap test.** Tapping a laminate with a coin or light hammer: sound structure answers with a **clear, sharp, ringing** sound; a delaminated or disbonded area answers with a **dull thud**. The tap test finds voids and delamination near the surface (AC ¶3-2a sends you to it before fiberglass repairs) but is **not reliable on laminates thicker than about 4 plies**, and it cannot find resin cracks or broken fibres (ST-160-007, AV-SP-09-006).
- **CON-A04-13 — The NDI family for composites.** **Visual** inspection is the primary method. **Ultrasonic** inspection (through-transmission and pulse echo — note pulse echo does **not** find skin-to-core disbonds) and **bond testers** (high-frequency finds disbonds ≥ 0.5 in; low-frequency ≥ 1.0 in) map hidden damage. **Radiography** uses low energy and cannot show delaminations that run parallel to the surface normal to the beam; **thermography** shows heat-flow differences; a **moisture meter** finds water trapped in core — water must be dried out before repair, because it boils in the cure cycle and blows the faces off, and freezes at altitude and disbonds them.
- **CON-A04-14 — Wet layup vs prepreg repair.** In a **wet layup**, dry fabric is impregnated with mixed resin at the bench (brush/squeegee, or vacuum-assisted). Wet layup is portable and cures at room temperature, but a room-temperature wet layup does **not** restore the strength or durability of an original part cured at 250 °F or 350 °F. A **prepreg repair** matches the original material system but needs freezer storage and an elevated cure.
- **CON-A04-15 — Vacuum bagging.** *Vacuum bagging* seals the layup under a flexible film and draws the air out, so atmospheric pressure compacts the plies and air/volatiles escape. Inside the bag: **breather plies provide the path that draws air out of the bag**; **bleeder plies, placed over prepreg, bleed off excess resin** during cure; separator (release) films control resin flow between them (AC ¶3-4a(3); ST-160-017). A **minimum vacuum of 22 inches of mercury** is required (AC ¶3-4b(2)(l)) — the same 22 inHg minimum the handbook's cure figures demand for the full oven cure cycle.
- **CON-A04-16 — Bleed systems.** *Bleedout* lets resin escape through a perforated release film into a bleeder. *Controlled bleed* limits how much can leave. *No-bleed* systems — prepregs with **32–35% resin content** — contain exactly the resin the cured laminate needs; bleeding them produces a resin-starved repair, so the resin is sealed in with a solid release film.
- **CON-A04-17 — Cure cycle.** A *cure cycle* is the time/temperature/pressure programme that hardens the resin. An elevated cycle has three segments: **ramp up** (typically 3–5 °F per minute), **hold/soak** at the cure temperature (commonly **250 °F or 350 °F**), and **cool down** (below 5 °F per minute; the part comes out below 125 °F). The cure clock starts when the **last thermocouple** on the part reaches the cure range — part temperature, not oven air temperature, governs, because a large part acts as a heat sink.
- **CON-A04-18 — Bag and parting films have temperature limits.** Choose the film for the cure temperature: **polyvinyl alcohol (PVA) film is ideal up to 250 °F**; **polyvinyl chloride (PVC) up to 180 °F**; most **nylon bagging films up to 400 °F**; **polyvinyl fluoride (PVF) up to 450 °F** (AC ¶3-4a(1); ST-160-015).
- **CON-A04-19 — Paint removal on fiberglass.** Before a fiberglass laminate repair, remove paint by **normal dry sanding methods**; careful bead blasting is allowed. **Chemical paint strippers must not be used** (AC ¶3-2; SP-100-008, ST-160-006). And dry the laminate thoroughly before bonding — **any moisture remaining on the surface will inhibit the cure of the resin** (AC ¶3-2a; ST-160-008).
- **CON-A04-20 — The AC fiberglass repair limits.** The AC ¶3-2 fiberglass laminate repairs apply to **non-structural** fairings, covers, cowlings and honeycomb panel facings — and are **not to be used on radomes or on advanced composite components such as graphite (carbon fibre) or Kevlar** (AC ¶3-2 NOTE; ST-160-005). Structural composite repair belongs to the SRM.
- **CON-A04-21 — First-ply damage.** Damage not exceeding the **first layer or ply** is filled with a **putty of compatible room-temperature-setting resin and clean short glass fibres**; before the resin sets, cover it with **peel ply** and work out bubbles and excess resin (AC ¶3-2b(1); ST-160-009).
- **CON-A04-22 — Through-facing damage.** Damage through one facing and into the core requires **replacement of the damaged core and facing**: trim the damaged portion to a **circular or oval shape**, remove core completely to the opposite facing, and do not damage that facing or start delamination around the damage (AC ¶3-2b(3); ST-160-010).
- **CON-A04-23 — Scarf method (AC).** For a hole in a fiberglass facing: **scarf back the edges of the hole about 50 times the thickness of the face ply**; lay in patches so **each successive patch overlaps the one below by at least one-half inch**, until the **required number of layers plus an extra ply** restores the original strength (AC ¶3-3a(1) and (3); ST-160-012/013, SP-100-009).
- **CON-A04-24 — Step-joint method (AC).** Extend the cleaned-out area by **the number of plies to be removed, less 1 inch** — three plies removed means a **2-inch** extension — and step **each layer 1 inch beyond the layer below** (AC ¶3-3b(1); ST-160-014).
- **CON-A04-25 — Stress concentrations.** To eliminate dangerous stress concentrations, **avoid abrupt changes in cross-sectional area**: make small patches round or oval, round the corners of large repairs, and smooth aerodynamic surfaces to the proper contour (AC ¶3-1b; ST-160-002). The same principle is why scarf joints taper instead of stepping sharply.
- **CON-A04-26 — Test specimens.** Specimens prepared during an actual repair can be destructively tested to prove the bond — valid only if they are assembled with the **same adhesive batch mixture** and cured at the **same pressure, temperature and time** as the actual repair (AC ¶3-1c; ST-160-003).
- **CON-A04-27 — Repair classification (sandwich).** A **temporary** repair meets strength requirements but is limited by time or flight cycles, then must be removed and replaced. An **interim** repair restores strength but not durability, so it carries a different inspection interval or method. A **permanent** repair restores the required strength **and** durability, with the same inspection method and interval as the original component.
- **CON-A04-28 — Potting.** *Core potting* fills a core cutout with a curable paste filler (potting compound — usually epoxy filled with microballoons or similar). In **metallic sandwich**, damaged honeycomb or foam core may be **potted rather than plugged if the damaged area is small — 1 inch or less** (AC ¶3-10g; ST-160-018). In **composite sandwich**, the handbook's filler-and-potting repair covers damage **smaller than 0.5 inch** and does not restore full strength — a different repair in a different structure; the two numbers are not interchangeable (flag N-2). Potted repairs are heavier than the core they replace — on a flight control, calculate the weight and check the balance limits in the SRM.
- **CON-A04-29 — Scarf repairs of solid laminate.** A flush (scarf) repair tapers the edges back at a shallow angle — thickness-to-length ratios of **1:10 to 1:70**; the taper slope (scarf angle) should be **less than 12 to 1 (under 5°)**. The small angle eases load into the joint, but it means a large amount of sound material is removed, and the replacement plies must be laid with the **same material and orientation as the original** — selection of the reinforcing material is critical.
- **CON-A04-30 — Bonded vs bolted.** **Bonded** repairs introduce no fastener holes (no new stress concentrations) and can be stronger than the original material, but need special storage, handling and curing. **Bolted** repairs are quicker and need no cure, but are heavier; they are normally used on composite skins **thicker than 0.125 in** and are **prohibited in honeycomb sandwich** (fastener holes invite moisture intrusion and core degradation). For bolted repairs, holes sit a minimum of **four diameters from existing fasteners** with a minimum **edge distance of three fastener diameters**.
- **CON-A04-31 — Fasteners for composites.** Use **titanium or stainless steel** fasteners in carbon fibre structure; **aluminium fasteners corrode** against carbon, and **rivets are not used** — rivet installation damages the hole and the expansion can delaminate the laminate. Countersink no deeper than **70% of the skin depth**.
- **CON-A04-32 — Radome.** A *radome* is the radar's electronic window: a thin non-conducting honeycomb sandwich (often only three or four fiberglass plies) that must not block the radar signal. It is vulnerable to hail, bird strike and lightning; trapped water degrades radar performance and freeze-thaw breaks the core down into soft spots. After repair, **transmissivity testing** proves the signal passes properly, and the **lightning protection strips** bonded to the outside must be in good condition.
- **CON-A04-33 — Thermoplastic (transparencies).** *Thermoplastics* **may be softened by heat and can be dissolved in various organic solvents** (AC ¶3-18a). Acrylic (Lucite®, Plexiglas®, Perspex®) is the transparent thermoplastic of windows and canopies. **Cellulose acetate is not an acceptable substitute for acrylic: it is dimensionally unstable and turns yellow after it has been installed for a time** (AC ¶3-18a(1); ST-200-001/002).
- **CON-A04-34 — Thermosetting (transparencies).** *Thermosetting plastics* **do not soften appreciably under heat, but may char and blister at 240 to 260 °C (400 to 500 °F)**; once hard, additional heat will not change them back into a liquid (AC ¶3-18b; ST-200-003).
- **CON-A04-35 — Storing transparent sheets.** Store sheets cool and dry, masking paper in place, in bins tilted **10° from vertical**. If stored horizontally, keep dirt and chips out from between sheets: **stacks must never be over 18 inches high, with the smallest sheets stacked on top of the larger ones** so there is no unsupported overhang. Keep paper-masked sheets **out of direct sunlight — sunlight accelerates deterioration of the masking adhesive**, bonding it to the plastic (AC ¶3-19; ST-200-004/005). Protect formed sections from temperatures above 120 °F.
- **CON-A04-36 — Crazing and cold bending.** *Crazing* is the **tiny fissures or cracks that form when too much stress is imposed on the surface** of the plastic. Acrylic may be cold-bent into a single curvature only if the material is thin and the **bending radius is at least 180 times the thickness of the sheet**; beyond that limit the surface stress produces crazing (AC ¶3-20; ST-200-006/007).
- **CON-A04-37 — Heating and forming.** Heat acrylic in a forced-air oven (120–374 °F range) at the manufacturer's recommended temperature, hanging the sheet vertically by spring clips for even heating. **If the part gets too hot, bubbles form on the surface and impair the optical qualities of the sheet** (AC ¶3-21a; ST-200-008). Never heat with hot water or steam directly — the acrylic turns milky or cloudy. In **simple curve forming**, drape the heated sheet over the form, press it to the form, and **hold or clamp it until it cools — ten minutes to one-half hour; do not force-cool it** (AC ¶3-23a; ST-200-013).
- **CON-A04-38 — Sawing and drilling acrylic.** **Circular saws are best for straight cuts; band saws are recommended when the cuts must be curved** (AC ¶3-23g(1); ST-200-011). The drill for acrylic is ground with a **greater included angle than for soft metal — approximately 150°** per the AC's Figure 3-18 — and a **rake angle of zero, so it scrapes rather than cuts**, free from nicks and burrs (AC ¶3-23g(2)(a); ST-200-009; the handbook's Figure 7-91 shows 140° — flag N-1). The patented **Unibit® cuts holes from 1/8 to 1/2 inch in 1/32-inch increments** and produces smooth holes with no stress cracks (AC ¶3-23g(2)(b); ST-200-010).
- **CON-A04-39 — Cementing acrylic.** **PS-30® and Weld-On 40®** are polymerizable cements: at room temperature they harden in the container in **about 45 minutes** after mixing — that short pot life means everything must be ready before mixing. **Use them at temperatures no lower than 65 °F**; cooler, they harden more slowly and the joint strength is reduced (AC ¶3-23h; ST-200-012).
- **CON-A04-40 — Cleaning transparent plastic.** Clean by **washing with plenty of water and mild soap, using a clean, soft, grit-free cloth, sponge, or bare hands**. Never use gasoline, alcohol, benzene, acetone, carbon tetrachloride, deicing fluids, lacquer thinners or window cleaning sprays — they soften the plastic and cause crazing. Do not rub with a dry cloth: it scratches and builds an electrostatic charge that attracts dust (AC ¶3-25a; ST-200-014).
- **CON-A04-41 — Stop-drilling.** At the **first sign of crack development, drill a small hole with a #30 or a 1/8-inch drill at the extreme ends of the cracks**. This localizes the crack and prevents further splitting by distributing the strain over a larger area (AC ¶3-24 and Fig. 3-21; ST-200-015, SP-100-010). Replace rather than repair extensively damaged transparent plastic whenever possible.
- **CON-A04-42 — Surface patch (acrylic).** Trim the damage and round all corners; the patch must cover the damage and **extend at least 3/4 inch on each side** of the crack or hole, edges bevelled; hold a **uniform pressure of 5 to 10 psi for a minimum of 3 hours**; allow the patch to **dry 24 to 36 hours** before sanding or polishing (AC ¶3-24a; ST-200-016).
- **CON-A04-43 — Permanent crack repair (windshields/windows).** For a small crack in a nonpressurized airplane's windshield or side window: **stop-drill the ends with a #30 or 1/8-inch drill**, fill the crack with polymerizable cement (PS-30 or Weld-On 40) using a **hypodermic syringe** so capillary action fills it completely, soak the end of a **1/8-inch acrylic rod** in cement and insert it in the stop-drilled hole, **allow the repair to dry about 30 minutes**, then trim the rod flush (AC ¶3-40c; ST-200-018). Lacing with brass safety wire (¶3-40a) and screw-and-nut clamping (¶3-40b) are minor/temporary repairs, not this one.
- **CON-A04-44 — Installing a replacement panel.** Never force a plastic panel out of shape to fit a frame. In clamping or bolting, do not put the plastic under excessive compressive stress: **it is easy to develop more than 1,000 psi on the plastic by over-torquing a nut and bolt — tighten each nut to a firm fit, then back the nut off one full turn**. Retain the manufacturer's spacers, collars, shoulders or stop-nuts. Mount panels between rubber, cork or other gasket material. Make **holes through the plastic oversize by 1/8 inch** and centred, so the plastic does not bind or crack at the hole edges; where the design permits, mount panels to a minimum depth of 1⅛ inches with 1/8-inch clearance at the bottom of the channel (AC ¶3-27; ST-200-017).

---

## 3. Numbers, formulas and worked examples

A number is only true with its condition. The "typical error" column is the wrong answer the exams actually offer.

| Value / rule | Condition (repair · material · source) | Typical error |
|---|---|---|
| Scarf back ≈ **50 × face-ply thickness** | Hole in a fiberglass facing · AC scarf method · AC ¶3-3a(1) | 10× the thickness; or a fixed inch value |
| Patch overlap ≥ **½ in**, layers = **required + 1 extra ply** | AC scarf method layup · AC ¶3-3a(3) | "No extra ply needed" |
| Step-joint extension = **plies removed − 1 in**; steps **1 in** | AC step-joint method · AC ¶3-3b(1) | Using the ply count without subtracting 1 |
| Minimum vacuum **22 inHg** | Bagging procedure · AC ¶3-4b(2)(l); oven cure, full cycle · 31B Figs. 7-53/7-62 | 10, 15 or 18 inHg |
| **PVA ≤ 250 °F** · PVC ≤ 180 °F · nylon ≤ 400 °F · PVF ≤ 450 °F | Parting/bagging film selection by cure temperature · AC ¶3-4a(1) | Swapping PVA and PVF limits |
| Prepreg storage **below 0 °F**; film adhesive **−18 °C / 0 °F** | Frozen storage, sealed moisture-proof bag · 31B Ch. 7 | Refrigerator storage for prepreg |
| Prepreg cure **250 °F or 350 °F** (most common) | Elevated cure cycles · 31B Ch. 7 | Room-temperature cure of prepreg |
| No-bleed prepreg resin content **32–35%** | No-bleed bagging systems · 31B Ch. 7 | Adding a bleeder to a no-bleed system |
| Fibre : resin optimum ≈ **60 : 40** | Cured laminate volume ratio · 31B Ch. 7 | Reversing the ratio |
| Foaming adhesive expansion **0.025–0.10 in** | Core splices and gaps · 31B Ch. 7 | Treating it as a structural gap filler of any size |
| Kevlar water absorption up to **8%** | Aramid fibre property · 31B Ch. 7 | Assuming aramid is moisture-proof |
| Ceramic fibre service ≈ **2,200 °F** | High-temperature fibre · 31B Ch. 7 | Confusing with a cure temperature |
| Core potting ≤ **1 in** damaged area | Metallic sandwich, pot instead of plug · AC ¶3-10g | Applying the 1-in figure to composite sandwich filler repairs |
| Filler & potting repair < **0.5 in** damage | Composite sandwich, minor core damage · 31B Ch. 7 | Applying the 0.5-in figure to metallic sandwich (flag N-2) |
| Tap test unreliable beyond ≈ **4 plies** | Coin tap inspection limit · 31B Ch. 7 | Trusting the tap test on thick laminates |
| Scarf ratio **1:10 to 1:70**; taper slope **< 12:1 (< 5°)** | Bonded flush repair of solid laminate · 31B Ch. 7 | Using the AC's 50× facing rule for structural laminate (flag N-3) |
| Bolted repairs: skins **> 0.125 in**; holes ≥ **4D** from existing fasteners; edge distance ≥ **3D** | Bolted repair of composite structure · 31B Ch. 7 | Metal practice (2D edge distance) |
| Countersink depth ≤ **70%** of skin depth | Flush fasteners in composites · 31B Ch. 7 | Countersinking through the skin |
| Sheet stacks ≤ **18 in**, smallest on top | Horizontal storage of transparent sheets · AC ¶3-19b | Largest sheets on top; 24-in stacks |
| Cold-bend radius ≥ **180 × thickness** | Cold bending thin acrylic, single curvature · AC ¶3-20 | 50× or 100× the thickness |
| Thermosets char/blister at **240–260 °C** | Thermosetting plastics under heat · AC ¶3-18b | Giving a softening temperature for a thermoset |
| Acrylic drill ≈ **150°** included angle, **zero rake** | Drilling acrylic · AC ¶3-23g(2)(a) + Fig. 3-18 (31B Fig. 7-91 shows 140° — flag N-1) | Soft-metal grind; positive rake |
| Unibit® **1/8–1/2 in** in **1/32-in** steps | Drilling small holes in windshields/windows · AC ¶3-23g(2)(b) | 1/2–1 in range; 1/16-in steps |
| PS-30 / Weld-On 40: **≥ 65 °F**, pot life ≈ **45 min** | Polymerizable cements · AC ¶3-23h | "4-hour pot life"; use at any temperature |
| Simple curve forming: hold/clamp **10–30 min**, **no force-cooling** | Forming acrylic on a form · AC ¶3-23a | Force-cooling with air to save time |
| Stop-drill **#30 or 1/8-in** drill at crack ends | First action on a crack in transparent plastic · AC ¶3-24 | Drilling the centre of the crack |
| Surface patch: extends ≥ **3/4 in** each side; **5–10 psi** for ≥ **3 h**; dry **24–36 h** | Surface patch on plastic · AC ¶3-24a | 1/4-in extension; sanding after 3 h |
| Permanent crack repair: dry ≈ **30 min**, rod **1/8 in** | Windshields/windows, nonpressurized · AC ¶3-40c | Confusing with the laced (¶3-40a) or screwed (¶3-40b) temporary repairs |
| Installation: back off **one full turn**; holes oversize **1/8 in**; over-torque can exceed **1,000 psi** | Bolting a replacement plastic panel · AC ¶3-27b/f | Torquing "good and tight"; exact-size holes |

**Worked examples (recompute them — the method is the lesson):**

1. **Scarf length (AC method).** A fiberglass face ply is 0.020 in thick. Scarf-back = 50 × 0.020 in = **1.0 in** around the hole.
2. **Step-joint extension (AC method).** Four plies must be removed. Extension = 4 − 1 = **3 in** beyond the cleaned-out area, each layer stepping 1 in.
3. **Cold-bend radius.** An acrylic sheet is 0.100 in thick. Minimum cold-bend radius = 180 × 0.100 in = **18 in**. A tighter bend crazes the surface.
4. **Surface patch size.** A crack is 2 in long. The patch must extend at least ¾ in past each end: minimum patch length = 2 + ¾ + ¾ = **3.5 in**, held at 5–10 psi for at least 3 hours and dried 24–36 hours before sanding.

---

## 4. Summary — collapsible units

<details>
<summary><strong>4.1 What a composite is; the OEM/SRM rule; repair safety</strong></summary>

A composite joins strong fibres in a resin matrix; stacked plies make a laminate, and each ply's fibre direction sets the strength in that direction. Because repair schemes are design-specific, the manufacturer's repair data (SRM) is reviewed before any repair to determine what is permissible (AC ¶3-1). Safety is part of the method: read the SDS, observe shelf life, wear latex gloves and approved masks when handling materials and prepreg (AC ¶3-1 NOTE); protect eyes, lungs and skin; respect fire discipline around solvents and mixed resin.

</details>

<details>
<summary><strong>4.2 Fibres: glass, aramid, carbon, boron, ceramic; forms & warp clock</strong></summary>

Fiberglass is the everyday repair fibre (E-glass; stronger S/S2). Kevlar® aramid is tough but absorbs up to 8% water and frays unless cut with special cutters. Carbon/graphite is stiff, conductive, and galvanically hostile to aluminium — isolate it and never use aluminium fasteners in it. Boron serves in bonded doublers; ceramic fibre survives ≈2,200 °F. The warp is the fabric's strong, straight, lengthwise direction; the fill is 90° to it; a warp clock states fibre directions on the layup drawing.

</details>

<details>
<summary><strong>4.3 Matrix, prepreg & adhesives: cure stages, storage, material life</strong></summary>

Thermoset resins cure irreversibly through A (uncured), B (partial, tacky) and C (fully cured) stages; thermoplastics soften with heat. Prepreg arrives B-stage with the right resin content and cures at 250 °F or 350 °F; it lives in a freezer below 0 °F, thaws sealed, and is governed by storage, mechanical and handling lives — expired material is discarded. Film adhesives are stored frozen; foaming adhesives expand 0.025–0.10 in to fill core splices. The cured target is ≈60:40 fibre to resin.

</details>

<details>
<summary><strong>4.4 Sandwich & honeycomb: facings, cores, ribbon direction</strong></summary>

Two thin face sheets bonded to a light core: faces carry bending, core carries shear and holds the faces apart. Honeycomb's hexagonal cells have a strong ribbon direction. Any replacement core must match the original — same material and cell size, same ribbon direction (AC ¶3-10d); for fiberglass sandwich, same material and density or an acceptable substitute, direction observed (AC ¶3-2c).

</details>

<details>
<summary><strong>4.5 Damage & inspection of composites: tap test and the NDI family</strong></summary>

Composite damage — delamination between plies, disbond at a bond line, broken fibres, liquid in the core — often hides under a sound-looking surface. Visual inspection is primary; the tap test (clear ring = sound, dull thud = separation) is fast but unreliable past ≈4 plies; ultrasonics and bond testers map hidden damage; radiography is low-energy and blind to delaminations parallel to the surface; trapped water is found (moisture meter, X-ray, back light) and dried before repair, because it boils in the cure and freezes at altitude.

</details>

<details>
<summary><strong>4.6 Layup & vacuum bagging: bleed systems, bag films, the 22 inHg rule</strong></summary>

The layup replaces each damaged ply with the same material and orientation (or approved substitute), smallest-ply-first or largest-ply-first per the manual. The vacuum bag compacts it: breather plies draw the air out, bleeder plies bleed excess resin off prepreg, separator films control the flow; no-bleed prepregs (32–35% resin) are sealed instead. Films are chosen by cure temperature (PVA ideal ≤250 °F; PVC ≤180 °F; nylon ≤400 °F; PVF ≤450 °F). Minimum vacuum: 22 inHg.

</details>

<details>
<summary><strong>4.7 Cure cycles: room temperature vs elevated; ramp–hold–cool</strong></summary>

A cure cycle is the time/temperature/pressure programme. Room-temperature wet layup is convenient but does not restore the strength or durability of a 250/350 °F-cured original. Elevated cycles ramp at 3–5 °F/min, hold at 250 °F or 350 °F, and cool below 5 °F/min; the part is unbagged below 125 °F. Thermocouples on the part govern — the cure clock starts when the last thermocouple reaches range — and oven cures hold at least 22 inHg vacuum throughout. Dry the part first: moisture inhibits resin cure and trapped water destroys the repair in the cure.

</details>

<details>
<summary><strong>4.8 Fiberglass laminate repairs (AC method): first ply, through-facing, scarf & step joints</strong></summary>

The AC's fiberglass repairs cover non-structural fairings, covers, cowlings and facings — never radomes or advanced composites. Paint comes off by dry sanding; chemical strippers are prohibited. First-ply damage gets resin-and-short-fibre putty under peel ply. Through-facing damage gets core and facing replaced, trimmed round or oval. Holes are repaired by the scarf method (scarf back 50× the face-ply thickness; each patch overlaps the one below by ≥½ in; required layers plus one extra ply) or the step-joint method (extension = plies − 1 inch; 1-inch steps). Avoid abrupt cross-section changes; prove the bond with test specimens cured identically to the repair.

</details>

<details>
<summary><strong>4.9 Honeycomb sandwich repairs: classification, potting, core replacement</strong></summary>

Repairs are temporary (strength only, life-limited), interim (strength, not durability — different inspection) or permanent (strength and durability, original inspection). Minor core damage can be filled and potted (composite sandwich: damage <0.5 in, partial strength; metallic sandwich: pot rather than plug when ≤1 in — different structures, different numbers). Larger damage: remove water, trim to a round/oval shape, taper-sand, install matching core with cells aligned, lay up one more ply than the original count, bag, cure, inspect — and balance-check a repaired flight control.

</details>

<details>
<summary><strong>4.10 Solid laminate repairs: scarf, bonded vs bolted, fasteners for composites</strong></summary>

Thick solid laminates repair flush with a scarf (ratios 1:10–1:70, taper <12:1) — efficient, but it removes much sound material and demands autoclave-quality process control. Bonded repairs avoid hole stress concentrations but need controlled storage and cure; bolted repairs suit skins over 0.125 in, are prohibited in honeycomb, and use metal-practice-beating geometry (4D from existing fasteners, 3D edge distance, countersink ≤70% of skin depth). Fasteners in carbon are titanium or stainless — never aluminium, never rivets.

</details>

<details>
<summary><strong>4.11 Radome repairs: the electronic window</strong></summary>

The radome is a thin fiberglass honeycomb sandwich that radar signals must pass through. Impact damage, disbonds and trapped water degrade the radar picture; freeze-thaw turns wet core into soft spots. Repairs follow honeycomb practice, but the job is not done until transmissivity testing proves the signal passes, and the external lightning strips are inspected — high resistance or disbonding means they cannot dissipate a strike. The AC's light fiberglass repairs expressly do not apply to radomes.

</details>

<details>
<summary><strong>4.12 Transparencies — the materials: thermoplastic vs thermosetting, acrylic, storage</strong></summary>

Thermoplastics soften with heat and dissolve in organic solvents; acrylic is the window material. Cellulose acetate is rejected — dimensionally unstable, yellows in service. Thermosetting plastics do not soften; they char and blister at 240–260 °C and never return to liquid. Store sheets cool, dry and masked, in bins tilted 10°; horizontal stacks never exceed 18 in with the smallest sheets on top; keep masked sheets out of sunlight, which ruins the masking adhesive.

</details>

<details>
<summary><strong>4.13 Transparencies — working & care: forming, drilling, cementing, cleaning, crack repair, installation</strong></summary>

Cold-bend acrylic only at radius ≥180× thickness or the surface crazes (crazing = tiny stress fissures). Heat in a forced-air oven; overheating bubbles the surface and ruins the optics; simple-curve parts are held or clamped on the form 10–30 minutes and never force-cooled. Circular saws cut straight, band saws cut curves. Drill acrylic with ≈150° included angle and zero rake (AC Fig. 3-18), or a Unibit® for 1/8–1/2-in holes. Cement with PS-30/Weld-On 40 at ≥65 °F inside a ≈45-minute pot life. Clean with water, mild soap and a soft cloth or bare hands — solvents and window sprays craze the plastic. Stop-drill cracks first (#30 or 1/8-in at the ends); surface patches extend ≥¾ in, take 5–10 psi for ≥3 h and dry 24–36 h; permanent windshield repairs fill the crack by syringe and plug the stop-drill hole with a 1/8-in acrylic rod, dry ≈30 minutes. Bolt panels gently: firm fit, then back off one full turn; holes oversize by 1/8 in; over-torque easily exceeds 1,000 psi on the plastic.

</details>

---

## 5. Application & exam traps

1. **"Any approved-looking data will do."** No — repair schemes and damage limits come from the **OEM/SRM** for that aircraft (AC ¶3-1). AC 43.13 gives general acceptable methods; it does not govern a specific composite structure. (AF-170-001/012, ST-160-001)
2. **Using the light fiberglass repairs on a radome or a carbon part.** The AC ¶3-2 NOTE excludes radomes and advanced composites (graphite, Kevlar) from those repairs. (ST-160-005)
3. **Chemical stripper to save time.** Prohibited on fiberglass laminate — paint comes off by **dry sanding** (careful bead blasting allowed). (SP-100-008, ST-160-006)
4. **Bonding onto a damp laminate.** Moisture left on the surface **inhibits the cure of the resin** — dry thoroughly first. The same law drives core drying before a sandwich cure. (ST-160-008)
5. **Scarf numbers swapped.** Scarf-back is **50× the face-ply thickness**; **½ inch** is the patch *overlap*; the layup is **required layers + one extra ply**. Each number has exactly one job. (ST-160-012/013, SP-100-009)
6. **Step-joint arithmetic.** Extension = plies removed **minus 1** inch (3 plies → 2 in), steps of 1 in — the distractor that forgets the −1 is the classic miss. (ST-160-014)
7. **Breather vs bleeder reversed.** Breather = air path out of the bag; bleeder = excess resin off the prepreg. And the vacuum floor is **22 inHg**, not 18. (ST-160-016/017)
8. **Film by temperature.** PVA is the **250 °F** film; 450 °F is PVF; 180 °F is PVC; 400 °F is nylon bagging film. (ST-160-015)
9. **Core that "fits".** Replacement core must match material, cell size/density **and** ribbon direction — fit alone restores nothing. Turning the ribbon 90° is a defect, not a variation. (AF-170-015, ST-160-011)
10. **Tap test over-trusted.** A dull thud means delamination/disbond — but a clear ring on a thick laminate proves little: the tap test fades past ≈4 plies. (ST-160-007, AV-SP-09-006)
11. **Potting numbers crossed.** ≤1 in belongs to **metallic** sandwich core potting (AC ¶3-10g); <0.5 in belongs to **composite** sandwich filler repairs (31B). Same word, different structures. (ST-160-018)
12. **Thermoplastic/thermoset swapped.** Softens with heat + dissolves in solvents = thermoplastic. Chars and blisters at 240–260 °C, never re-melts = thermosetting. Cellulose acetate fails as an acrylic substitute for instability and yellowing, not for cost. (ST-200-001/002/003)
13. **Storage stack inverted.** ≤18 in high with the **smallest sheets on top**; sunlight attacks the **masking adhesive**, not the plastic itself. (ST-200-004/005)
14. **Cold-bend radius.** 180× thickness — and the defect for bending tighter is **crazing**, the tiny surface fissures; bubbles belong to overheating in forming and they **impair the optical qualities**. (ST-200-006/007/008)
15. **Drill geometry.** Acrylic: ≈150° included angle (AC Fig. 3-18), **zero rake** so it scrapes; the Unibit's range is **1/8–1/2 in in 1/32-in steps**. Circular saw = straight cuts; band saw = curved. (ST-200-009/010/011)
16. **Cement clock.** PS-30/Weld-On 40: pot life ≈**45 minutes** (not 4 hours) and **no use below 65 °F** without losing joint strength. (ST-200-012)
17. **Force-cooling a formed part.** Never — hold or clamp it on the form for 10–30 minutes and let it cool. (ST-200-013)
18. **Cleaning with solvents or sprays.** Water + mild soap + soft cloth/bare hands only; acetone and window sprays soften and craze the plastic; a dry cloth scratches and charges it with static. (ST-200-014)
19. **Crack repair order.** Stop-drill the **ends** first (#30 or 1/8-in); only then patch or fill. A surface patch extends ≥¾ in, takes 5–10 psi ≥3 h, dries 24–36 h. The permanent windshield repair adds the syringe-filled crack and the 1/8-in rod, dry ≈30 min — lacing and screws are the temporary repairs. (ST-200-015/016/018, SP-100-010)
20. **"Tight is right" on a plastic panel.** Over-torque easily passes **1,000 psi** on the plastic: firm fit, then **back off one full turn**, with holes **oversize by 1/8 in**. (ST-200-017)

---

## 6. Agency complements

- **TC (Airframe 17.0 · SP-M 10.4):** Transport Canada examines composites inside subject 17.0 and, in the M standard-practices paper, topic 10.4 "Plastics, fiberglass and composites" — the SP-100 items in this perimeter live there. The tested method text is the AC 43.13-1B Chapter 3 repair data read against the 31B Chapter 7 theory; the OEM/SRM primacy rule (AC ¶3-1) is itself an examined point.
- **FAA (AMA):** The FAA's own handbook *is* the workbook — Chapter 7 of FAA-H-8083-31B is the anchor text, and AC 43.13-1B Chapter 3 supplies the acceptable-methods layer the FAA bank tradition draws on (the ST-160/ST-200 sets are built paragraph-by-paragraph on it).
- **ANAC (CEL.07):** The Brazilian syllabus treats composites inside Célula subject 07 at the same technical content; the workbook chapter covers the CEL.07 subjects (materials, sandwich, repair, transparencies) at the listing's declared depth A. Terminology in the ANAC bank is PT-BR; this sheet is EN-only per the owner's production rule — translation is a later phase.
- **EASA:** **No badge.** Part-66 depth for this sheet is L2–3 [VERIFY] until Appendix I is imported; no EASA claim is made anywhere in this sheet.

---

## 7. Traceability, flags and review gate

**Traceability (sheet → workbook → bank):** every unit above anchors to FAA-H-8083-31B Chapter 7 (pp. 7-1–7-57, read in full) or to AC 43.13-1B Chapter 3 paragraphs cited per concept. Bank traceability runs the other way in `confronto-composites.md`: 45 AME items confronted (AF-170-001/012–015 · ST-160-001…018 · ST-200-001…018 · SP-100-008/009/010 · AV-SP-09-006) — **CONFERE 45 · DIVERGE 0 · SEM LASTRO 0**; proposed `sheetIds` [A04] ×42 new + A04 leg ×1 (AV-SP-09-006 → [C07, A04]) + 2 already present confirmed (ST-160-007 [C07, A04] · ST-200-003 [C03, A04]).

**Flags (never harmonised):**
- **F-1** — the v2 listing declares **AC 43.13-2B** as A04's support co-source; that document was **not read** for this production. The sheet's repair-method content rests on 31B Ch. 7 and AC 43.13-1B Ch. 3 (the perimeter items' cited source, read in full). Nothing in the sheet depends on content unique to AC 43.13-2B; a 2B cross-check remains an open task for the integration batch.
- **N-1** — acrylic drill included angle: **AC Fig. 3-18 ≈150°** (the value ST-200-009 keys, from its cited source) vs **31B Fig. 7-91, 140°**. Both recorded; neither corrected into the other.
- **N-2** — potting size limits by structure: **AC ¶3-10g ≤1 in** (metallic sandwich, pot instead of plug) vs **31B <0.5 in** (composite sandwich filler-and-potting repair, partial strength). Different repairs; both taught with their structure named.
- **N-3** — scarf geometry by repair class: **AC 50× face-ply thickness** (fiberglass facing holes, light-load structures) vs **31B taper ratios 1:10–1:70 / <12:1** (structural solid-laminate flush repairs). Both taught with their repair class named.

**Three-review gate:** technical fidelity **PASS WITH FLAGS (F-1; N-1…N-3)** · curricular **PASS** (TC 17.0 / FAA AMA / ANAC CEL.07 scope and depth A demonstrated against the workbook chapter and the confronted bank perimeter; EASA withheld [VERIFY]) · examiner **PASS** (20 traps = the exact decision points of the 45 confronted items) → **approved for the batch integration** (not published — owner's decision).

**Status:** produced under the flow delegation of Dec 1, 2026 (15:31) — **not published**. Sheet integration happens in one batch at the end of production, with the owner's word.
