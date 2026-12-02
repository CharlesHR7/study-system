# A05 — Welding & Tubular Structures

**Compass · Layer 1 — Airframe structures (A)** · Sheet A05 of the v2 listing (§2.1, row A05)
**Class:** B · **Depth:** R / R / R · L2 (TC / FAA / ANAC)
**Fonte workbook:** FAA-H-8083-31B, **Chapter 5 — Aircraft Welding** (pp. 5-1 to 5-35), read in full for this sheet.
**Declared co-source:** AC 43.13-1B, **Chapter 4, Section 5 — Welding and Brazing (¶4-74 to ¶4-110)** and **Section 6 — Welding and Brazing Safety (¶4-111 to ¶4-116)**, read in full for this sheet. The listing's A05 row names 31B Ch. 5 alone; the AC sections are declared here because the TC Airframe 19.0 bank items are built verbatim on them (the A01/A02/A03 co-source precedent).
**Curricula:** TC Airframe **19.0** (Welding and Tubular Structure) · FAA AMA (airframe welding) · ANAC **CEL.06** (Soldagem)
**Badges:** TC **R ✓** · FAA **R ✓** · ANAC **R ✓** · EASA — none ([VERIFY]: Part-66 Appendix I not yet imported — no EASA badge is claimed for any sheet until it is)
**Status:** PRODUCED (wave 16) — not yet integrated. Sheets integrate in one batch at the end of production, with the owner's word.

> **Read the original.** This sheet is a study summary. It does not replace the workbook: read FAA-H-8083-31B Chapter 5 and AC 43.13-1B Chapter 4, Sections 5–6 in the Library, and always work to the aircraft manufacturer's approved data.

**How to use this sheet:** the topic map (§1) shows every subtopic, which agency examines it, at what depth, and whether it is covered here. §2 defines every technical term in plain language the first time it appears. §3 collects the numbers and the two working formulas. §4 is the dry summary — one fact per line. §5 is how the subject is applied and where candidates lose marks. §7 traces every unit back to its workbook pages.

---

## 1. Topic map

Depth key: **R** = required (examined; must be usable, not just recognised). Status: ✅ covered in this sheet · 🔶 reference depth · ⛔ gap flagged, never filled.

| Unit | Subtopic | Source (workbook) | TC | FAA | ANAC | EASA | Status |
|---|---|---|---|---|---|---|---|
| 5.1 | Welding defined; welding vs brazing vs soldering | 31B Ch. 5 · AC ¶4-74, ¶4-88 | R | R | R | — | ✅ |
| 5.2 | The welding families: gas, arc (SMAW/GMAW/GTAW/PAW), resistance | 31B Ch. 5 · AC ¶4-86 | R | R | R | — | ✅ |
| 5.3 | Oxy-fuel equipment: cylinders, hoses, torches, tips, pressures | 31B Ch. 5 · AC §6 | R | R | R | — | ✅ |
| 5.4 | Flames and gas-welding technique | 31B Ch. 5 | R | R | R | — | ✅ |
| 5.5 | Arc-welding technique: positions, passes, electrodes | 31B Ch. 5 | R | R | R | — | ✅ |
| 5.6 | Welding the aircraft metals: 4130, stainless, aluminium, magnesium, titanium | 31B Ch. 5 · AC ¶4-74–4-75, ¶4-90 | R | R | R | — | ✅ |
| 5.7 | Brazing and soldering | 31B Ch. 5 · AC ¶4-88 | R | R | R | — | ✅ |
| 5.8 | Weld inspection, defects, prohibitions, welder qualification | 31B Ch. 5 · AC ¶4-77–4-81, ¶4-89–4-90 | R | R | R | — | ✅ |
| 5.9 | Distortion, expansion and joint design | 31B Ch. 5 · AC ¶4-82–4-83 | R | R | R | — | ✅ |
| 5.10 | Tubular structure repair: dents, patches, sleeves, splices | 31B Ch. 5 · AC ¶4-91–4-98 | R | R | R | — | ✅ |
| 5.11 | Engine-mount and landing-gear repair | 31B Ch. 5 · AC ¶4-99–4-100 | R | R | R | — | ✅ |
| 5.12 | Welding safety: fire, apparel, first aid | 31B Ch. 5 · AC ¶4-111–4-116 | R | R | R | — | ✅ |

**Boundary held:** this sheet owns welding processes and the welded steel-tube structure repairs of 31B Ch. 5 / AC Ch. 4 §5–6. Sheet-metal forming and riveting stay in A02; the damage-defect glossary stays in A01/A02; heat treatment as a materials subject stays in C03 (normalizing appears here only as post-weld stress relief). Electrical soldering of avionics wiring (TP 14038E SPE 1.13) is **not** this sheet — it belongs to the avionics standard-practices material; the soldering covered here is the airframe kind (silver soldering of high-pressure lines, soft soldering) exactly as the two workbooks present it.

---

## 2. Concepts — every term defined where it is introduced

**5.1 — Welding, brazing, soldering**

1. **Welding** — joining two pieces of metal by *melting their edges* so the molten material flows together and the two pieces become one piece. The base metal itself melts: that is what makes a weld a weld.
2. **Brazing** — joining with a filler metal that melts **above 800 °F**, while the base metal is heated but **never melted**. The liquid filler is drawn into the close-fitting joint by **capillary action** (the same pull that draws liquid into a narrow gap) and bonds the surfaces on cooling. A brazed joint is not as strong as a welded joint.
3. **Soldering** — the same idea as brazing but with a filler that melts **below 800 °F** (soft solder melts between about 293 °F and 592 °F; common 50/50 tin-lead solder at about 360 °F). Solders have low strength and creep under steady load, so solder is **never** used for structural joints.
4. **Silver soldering** — the shop name for silver *brazing* (its filler melts above 800 °F, so by the temperature rule it is brazing, whatever the name says). It is the specified joining method for high-pressure oxygen lines.
5. **Flux** — a chemical cleaning agent applied to the joint. It dissolves oxides, keeps new oxide from forming while the metal is hot, and lets the filler or the molten pool flow and wet the surfaces. Flux residue is corrosive and must be completely removed after the work.
6. **Wetting** — the filler spreading over and bonding to the hot surface instead of balling up. Good wetting is the visible sign of a sound brazed or soldered joint.

**5.2 — The welding families**

7. **Gas welding** — melting the metal with a flame. The aircraft standard is **oxyacetylene welding**: acetylene gas burned with pure oxygen, flame temperature about **6,300 °F**. (Oxyhydrogen, about 4,800 °F, is the other gas combination the chapter names.)
8. **Arc welding** — melting the metal with an electric arc struck between an electrode and the work; arc temperatures exceed **10,000 °F**.
9. **SMAW (shielded metal arc welding, "stick")** — a consumable electrode coated in flux. The coating burns to form a gas shield around the arc and a **slag** cover over the bead; the slag must be completely chipped off between passes.
10. **GMAW (gas metal arc welding, formerly MIG)** — an uncoated wire fed continuously through the gun, shielded by inert gas; direct current, low voltage, high current. A production process: in repair work its weld quality can only be proven by destructive testing, so it is not the maintenance welder's repair process.
11. **GTAW (gas tungsten arc welding, TIG)** — a **nonconsumable tungsten electrode** makes the arc; inert gas (argon or helium) shields the arc and the puddle; filler rod is fed by hand when needed. The process that fills most needs in aircraft maintenance.
12. **PAW (plasma arc welding)** — an arc forced through a small orifice in a stream of argon ("plasma gas"), giving a concentrated, high-energy jet; developed in 1964; its "keyhole" technique welds material over 1/8 inch thick.
13. **Resistance welding** — heat from electric resistance where current passes between two parts pressed together: **spot welding** (copper electrodes, one fused spot) and **seam welding** (copper wheels, a continuous seam).
14. **Plasma cutting** — the plasma jet used to cut. It cuts aluminium and stainless steel, which oxy-fuel cutting cannot cut because their surface oxide melts hotter than the metal under it.

**5.3 — Oxy-fuel equipment**

15. **Acetylene (C₂H₂)** — the fuel gas. Free acetylene is unstable and can explode at **29.4 psi**, so it is stored **dissolved in acetone** inside a porous filler in the cylinder, and the working pressure must **never exceed 15 psi**.
16. **Withdrawal rate** — gas may not be drawn from an acetylene cylinder faster than **one-seventh of the cylinder's capacity per hour** (a 330 ft³ cylinder: about 47 ft³/h); faster draw pulls acetone out with the gas.
17. **Hoses and connections** — acetylene: **red** hose, **left-hand** threads, coupling nut with a groove cut around it; oxygen: **green** hose, **right-hand** threads. Maximum hose pressure 200 psi. Only Grade-R hose may be used for acetylene; other fuel gases need T-grade hose.
18. **Torches** — the **equal-pressure torch** feeds both gases at 1–15 psi; the **injector torch** runs fuel gas at 0–2 psi and pulls it in with the oxygen stream — cheaper, but more prone to **flashback** (the flame burning back inside the torch).
19. **Tip** — the copper nozzle at the torch end, sized by number. The tip *opening* sets how much heat is available; it does not set the flame temperature.
20. **Filler rod** — the metal rod fed into the joint to add material: 36 inches long, 1/16 to 3/8 inch diameter, chosen by the thickness of the work and matched to the metal being welded (AC Table 4-15 gives the rod for each base metal).

**5.4 — Flames and technique**

21. **Neutral flame** — oxygen and acetylene in balance; about **5,850 °F**; the flame used for most welding.
22. **Carburizing (reducing) flame** — excess acetylene; about **5,700 °F**; recognised by a feathery intermediate cone about twice the length of the inner cone. Used for high-carbon steel, hard facing, and (slightly carburizing) for aluminium, nickel and Monel.
23. **Oxidizing flame** — excess oxygen (about 2:1 for the full oxidizing flame); about **6,300 °F**; the inner cone shrinks to about a tenth of the neutral cone. A *slightly* oxidizing flame is used for bronze-welding steel and cast iron, a stronger one for brass and bronze. On steel it burns the metal — foam, sparks, a ruined weld.
24. **Forehand welding** — torch pointed back toward the finished weld, flame pushing the puddle forward; used on light material and the common method. **Backhand welding** — torch pointed toward the unfinished joint; used on thick material; rare in aircraft maintenance.
25. **Puddle** — the small pool of molten metal the welder moves along the joint. Controlling the puddle — its size, and not stirring it on stainless — is the core hand skill of gas and TIG welding.

**5.5 — Arc technique**

26. **Polarity** — on DC machines, *straight polarity* (electrode negative) puts most heat in the work; *reverse polarity* (electrode positive) puts more heat in the electrode. GTAW uses DC straight polarity for mild steel, stainless and titanium, and **AC for aluminium and magnesium** — the alternating cycle breaks up their refractory oxide skin (AC ¶4-75 states the same rule).
27. **Crater** — the depression left where the arc stops. A restarted weld begins slightly *ahead* of the crater and works back into it; an unfilled crater is a crack waiting to start.
28. **Positions** — flat, horizontal, vertical (surface inclined more than 45°; less current than flat; vertical-up slightly hotter than vertical-down) and overhead (very short arc, electrode held at 90°).
29. **Bevel** — the angled edge ground on thick plates (over 1/4 inch) so the weld can penetrate the full thickness, usually in several passes.

**5.6 — The aircraft metals**

30. **4130 chrome-molybdenum steel** — the standard aircraft tube steel: "41" says chromium-molybdenum, "30" says 0.30 % carbon. Readily weldable; sections over 3/16 inch are preheated to 300–400 °F so the weld does not harden into brittle **martensite** (the hard, brittle structure formed when hot steel cools too fast); welded 4130 is stress-relieved at 1,100–1,200 °F.
31. **Stainless steel** — gas welding is satisfactory only for *nonstructural* stainless parts; structural stainless is TIG work. Slightly carburizing flame, small feather, tip one or two sizes smaller than for mild steel, filler of the same composition, and never stir the puddle.
32. **Weldable aluminium alloys** — 1100, 3003, 4043 and 5052 weld readily; heat-treated alloys such as 6061 weld only if the part is re-heat-treated afterwards. **2024 and 7075 must never be welded** — the heat causes severe cracking (AC ¶4-89).
33. **Magnesium** — TIG has replaced gas welding for magnesium; it burns readily and demands the inert shield.
34. **Titanium** — must stay shielded by inert gas until it cools below **800 °F**. The weld's colour is its inspection: bright silver is good; dark blue or a white powdery surface means contamination — cut it out and reweld.

**5.7 — Brazing and soldering practice**

35. **Lap for strength** — a brazed joint gets its strength from overlap: 4 to 6 times the metal thickness of lap develops full strength (AC ¶4-88).
36. **Rosin flux** — the only flux permitted for electrical soldering; acid fluxes corrode wiring.

**5.8 — Inspection and prohibitions**

37. **Completed-weld inspection (AC ¶4-78)** — the acceptance checklist: smooth seam of uniform thickness, tapered smoothly into the base metal; no oxide on the base metal more than **1/2 inch** from the weld; no blowholes, porosity, globules, pitting, burning, cracking or distortion; full penetration; scale removed.
38. **Microfissures** — microscopic cracks, the **worst** weld defect: hard to detect (often visible only under magnification) and they give the worst notch effect and stress concentration, so they propagate under repeated stress to early failure (AC ¶4-79).
39. **Practices to guard against (AC ¶4-81)** — never file or grind a weld to make it look smooth (it loses strength); never fill a weld with solder or brazing metal; never weld over an old weld — remove **all** old weld metal first, because reheating can make the material lose strength and become brittle; never weld a joint that has been brazed.
40. **Parts not to be welded (AC ¶4-89)** — cold-worked parts such as brace wires and cables; brazed or soldered parts; heat-treated alloy-steel parts such as bolts and turnbuckle ends; 2024 and 7075 aluminium.
41. **Welder qualification groups (AC ¶4-74)** — Group 1: 4130 steel · Group 2: stainless steel · Group 3: aluminium · Group 4: titanium (per MIL-STD-1595A).

**5.9 — Distortion and joints**

42. **Thermal expansion** — heated metal grows by: expansion = coefficient of expansion × temperature rise × length. Welds shrink as they cool, and the shrinkage is what pulls joints out of shape.
43. **Warping control** — thin sheet (≤ 1/8 inch) warps most; copper **chill bars** clamped beside the seam draw heat away; long seams (over 10–12 inches) are set up with an increasing gap so contraction pulls them to size.
44. **Joint types** — butt (plain gap 1/16–1/8 inch; flanged butt for sheet ≤ 1/16 inch needs no filler; over 1/8 inch, bevel), lap, tee (a gap of about the metal thickness helps penetration), corner and edge.
45. **Throat of a lap weld** — the effective thickness of a fillet weld in a lap joint: 0.707 × the sheet thickness. It is the number the strength formula uses.

**5.10 — Tubular repairs**

46. **Cluster** — the joint where several tubes meet. **Bay** — the span of a tube between two clusters.
47. **Patch plate (cluster dent)** — a formed steel plate welded over a dent at a cluster: same material and thickness as the *heaviest* tube damaged, its **fingers extending at least 1.5 × the tube diameter** over each tube, gap no more than 1/16 inch.
48. **Split sleeve (bay dent)** — a sleeve split lengthwise and welded around a dented tube in a bay, after the member is carefully straightened and any crack is **stop-drilled at both ends with a No. 40 (0.098 in) drill**.
49. **Welded sleeve** — a tube sleeve of the **same material and at least the same wall thickness** as the damaged tube, inside diameter approximately equal to the tube's outside diameter (AC ¶4-92). Filling a dent or crack with welding rod instead of reinforcing the member is **not** acceptable.
50. **Rosette weld** — a weld through a hole drilled in the outer tube only, fusing the outer tube to an inner reinforcing tube (liner). Hole diameter ≈ **1/4 of the outer tube diameter**; edge distance 1/2 tube diameter; rosettes are **not counted** when determining the strength of the joint (AC ¶4-84). A separate 1/8-inch hole in the lower tube bleeds off heat.
51. **Inner-sleeve splice** — the damaged section is cut out on 30° diagonal cuts; an inner sleeve spans the joint; the replacement tube keeps a **1/8-inch welding gap** at each end; the sleeve ends sit at least **1.5 × the tube diameter** from the nearest cut end. Recommended especially where a **smooth tube surface** is desired (AC ¶4-95).
52. **Outer-sleeve (split-sleeve) splice** — the sleeve goes *outside*, cut on 90° cuts and split so it can be placed. It requires the **greatest amount of welding** of all the splice methods, so it is used **only when the other methods are not suitable** (AC ¶4-96). Fish-mouth sleeve ends are preferred.
53. **Larger-diameter replacement** — the damaged tube is replaced by a larger tube slipped over stubs left on the original: short stub at least **2.5 × the diameter**, long stub at least **4.5 × the diameter** (AC ¶4-97) — the method needing the least cutting and welding.
54. **Bolted sleeve** — **not** to be used on welded steel-tube structure unless specifically authorised by the manufacturer or the FAA (AC ¶4-93).

**5.11 — Mounts and gear**

55. **Engine mount** — welded only by an experienced welder; a cracked weld is ground out completely before rewelding; a mount that was originally stress-relieved is stress-relieved again; if **all members are out of alignment, the mount is rejected** and replaced with one supplied by the manufacturer or built to the manufacturer's drawings (AC ¶4-99).
56. **Landing-gear repairability** — gear types A, B and C may be repaired by welding; type D (heat-treated nickel-alloy axle stub and oleo section) is **nonrepairable**; type E, the spring-steel leaf gear, is **nonrepairable and must never be welded**.

**5.12 — Safety**

57. **Fire protection (AC ¶4-114)** — flying sparks can travel as much as **35 feet**: move combustibles away; keep a proper ABC extinguisher in the area and know how to use it; tubing coated inside with linseed oil can generate smoke and fire under the torch — an observer with an extinguisher stays close; **never test for gas leaks with a flame** — use an approved leak-detector solution; inspect the area for smouldering material when the work is done.
58. **Acetylene valve rule (AC ¶4-114h)** — open an acetylene cylinder valve **no more than about 1.5 turns, preferably 3/4 of a turn**, and leave the wrench on the valve so it can be shut off instantly. Every *other* gas cylinder valve is opened **fully**, to seal the back-seat packing — acetylene is the exception.
59. **Eye protection** — gas welding/brazing: No. 3–4 green lenses (cobalt-blue for aluminium); arc, TIG, MIG and plasma: No. 9–12 lenses with a full face-and-neck helmet. Clothing and gloves absolutely free of oil and grease; a welder's first-aid kit stays within reach (AC ¶4-115, ¶4-116).

---

## 3. Formulas and the numbers that decide

| # | Rule / formula | Value | Typical error |
|---|---|---|---|
| F-1 | Lap-weld allowable load: **PWS = 0.707 × t × l × Fwsu** (t = sheet thickness, l = weld length, Fwsu = weld-metal ultimate shear strength) (AC ¶4-83) | throat = 0.707 × t | Using the full sheet thickness as the throat — the fillet's effective throat is the 0.707 factor, not t |
| F-2 | Thermal expansion: **ΔL = α × ΔT × L** (31B worked example: steel, 30 in, 70 °F → 400 °F grows ≈ 0.065 in) | grows with temperature rise and length | Forgetting that the same contraction on cooling is what distorts the joint |
| N-1 | Brazing / soldering boundary | filler melts **above 800 °F** = brazing; below = soldering | Calling silver soldering a soldering process in the strength sense — it is brazing |
| N-2 | Acetylene safety pressures | free acetylene explodes at **29.4 psi**; working pressure **never above 15 psi** | Quoting 29.4 psi as an allowable working pressure |
| N-3 | Acetylene withdrawal | ≤ **1/7** of cylinder capacity per hour (330 ft³ → ≈ 47 ft³/h) | Drawing faster and pulling acetone into the torch |
| N-4 | Flame temperatures | oxyacetylene ≈ **6,300 °F** · neutral ≈ **5,850 °F** · carburizing ≈ **5,700 °F** · oxidizing ≈ **6,300 °F** · oxyhydrogen ≈ **4,800 °F** | Mixing up the neutral and carburizing temperatures, or claiming the tip size sets the temperature |
| N-5 | 4130 heat treatment around welding | preheat **300–400 °F** for sections over 3/16 in · stress relieve **1,100–1,200 °F**, ≈ 45 min per inch · TIG on wall under 0.120 in needs no preheat | Skipping preheat on thick 4130 and leaving untempered martensite in the joint |
| N-6 | Weld acceptance (AC ¶4-78) | oxide on base metal no more than **1/2 in** from the weld | Accepting oxide spread as "normal heating" |
| N-7 | Rosette welds (AC ¶4-84) | hole ≈ **1/4 × outer tube diameter** · edge distance **1/2 × diameter** · heat-bleed hole **1/8 in** | Swapping the hole size with the edge distance; counting rosettes in the joint strength |
| N-8 | Welded-patch dent limits (AC ¶4-94) | depth ≤ **1/10** diameter · length ≤ **1 × diameter** · ≤ **1/4** of circumference · patch **one gauge thicker** | Patching a dent that is too deep, too long, cracked or sharp-cornered — those are not patch repairs |
| N-9 | Splice geometry | inner sleeve: **1/8 in** gap, sleeve ends ≥ **1.5 × diameter** from the cut · cluster fingers ≥ **1.5 × diameter** · larger-diameter stubs **2.5 ×** and **4.5 × diameter** · sleeve-to-tube clearance ≤ **1/16 in** | Confusing the inner-sleeve 1/8-in gap with the outer-sleeve bearing tolerance (see flag N-1 in §7) |
| N-10 | Brazed lap for full strength (AC ¶4-88) | lap = **4–6 ×** metal thickness · soft solder melts **293–592 °F** (50/50 ≈ 360 °F) · flux cleanup: hot water ≈ **180 °F** (gas-welded aluminium) | Brazing a butt joint and expecting welded-joint strength |
| N-11 | Cylinder valves (AC ¶4-114h/i) | acetylene ≤ **1.5 turns**, preferably **3/4 turn** · all other gases **fully open** | Opening the acetylene valve fully "to seal the back-seat" — that rule is for the other gases |
| N-12 | Fire distances (AC ¶4-114d) | sparks travel up to **35 ft** | Parking combustibles "a few feet away" inside the spark range |

---

## 4. Summary — one fact per line, grouped by unit

**5.1 Welding vs brazing vs soldering**
- Welding melts the edges of the base metal; the pieces become one.
- Brazing melts only the filler (above 800 °F); the base metal never melts; capillary action fills the joint.
- Soldering is the same idea below 800 °F; solder joints are weak and never structural.
- A brazed joint is not as strong as a welded joint; brazing is not used for critical structural repairs.

**5.2 The families**
- Three welding families: gas, arc, resistance.
- Oxyacetylene flame ≈ 6,300 °F; the arc exceeds 10,000 °F.
- SMAW: flux-coated consumable electrode; slag must be removed between passes.
- GMAW/MIG: continuous uncoated wire, inert gas, DC — a production process, not a repair process.
- GTAW/TIG: nonconsumable tungsten electrode, inert-gas shield, hand-fed filler — the maintenance standard.
- Resistance spot and seam welding join sheet with pressure and current, no filler.
- Plasma cutting cuts aluminium and stainless, which oxy-fuel cannot cut.

**5.3 Oxy-fuel equipment**
- Acetylene is stored dissolved in acetone; never use it above 15 psi; never draw more than 1/7 of the cylinder per hour.
- Acetylene hose is red, left-hand thread, grooved nut; oxygen hose is green, right-hand thread.
- Cylinders stand upright; an acetylene cylinder stored on its side stands upright at least twice as long before use.
- Leak-test with soapy water or approved solution — never with a flame.
- Oxygen cylinder valve opens fully (double-seat); acetylene valve about a half to three-quarter turn at the torch procedure — and never more than 1.5 turns by the safety rule.
- Tip size is chosen by number for the metal thickness; the opening sets the heat quantity, not the temperature.

**5.4 Flames and gas technique**
- Neutral flame (≈ 5,850 °F) does most welding; carburizing (≈ 5,700 °F) has a feather about twice the cone; oxidizing (≈ 6,300 °F) shrinks the cone to about a tenth.
- Slightly oxidizing flame bronze-welds steel and cast iron; oxidizing flame on steel burns it.
- Hold the torch 30–60° from perpendicular, white cone about 1/8 inch from the work.
- Forehand for light work; backhand for thick work, rare in aircraft maintenance.
- Shut down by closing the acetylene torch valve first.
- A good weld is smooth, uniform, penetrated, correctly reinforced — and is **never filed** and **never filled with solder or brazing metal**.
- Before rewelding, remove **all** of the old weld.

**5.5 Arc technique**
- Restart a bead slightly ahead of the crater, then work back into it.
- Plates 1/8–1/4 inch weld in one pass; thicker plates are bevelled and welded in passes, slag removed each time.
- Vertical work uses less current than flat; overhead uses a very short arc.
- Grind TIG tungsten electrodes lengthwise, on a dedicated stone.
- Keep titanium shielded until below 800 °F; judge it by colour.

**5.6 The metals**
- 4130: preheat 300–400 °F over 3/16 inch; stress-relieve 1,100–1,200 °F after welding.
- Clean steel with a steel brush — a brass or bronze brush leaves a deposit that materially weakens the weld (AC ¶4-77).
- Stainless: gas welding only for nonstructural parts; slightly carburizing flame; same-composition filler; do not stir the puddle.
- Aluminium gas welding covers 0.031–0.125 inch; weldable alloys 1100, 3003, 4043, 5052; flux mixed 1 part powder to 2 parts water (not distilled); remove all flux with hot (≈ 180 °F) water.
- AC current for aluminium and magnesium; DC for carbon, low-alloy and corrosion-resisting steels (AC ¶4-75).
- 2024 and 7075 aluminium are never welded.

**5.7 Brazing and soldering**
- Brazing filler melts above 800 °F and the base metal does not melt; strength comes from lap area (4–6 × thickness).
- Overheated brazing flux turns green or black — a warning sign.
- Silver soldering is specified for high-pressure oxygen lines; joints are lap, flanged or edge.
- Soft solder melts at 293–592 °F; it yields under steady load and is never structural.
- Electrical soldering uses rosin flux only.

**5.8 Inspection and prohibitions**
- Accept a weld only against the ¶4-78 checklist: smooth uniform seam, smooth taper, oxide within 1/2 inch, no blowholes, porosity, globules, pitting, burning, cracking or distortion, full penetration, scale removed.
- Microfissures are the worst defect: hard to detect, worst notch effect, propagate under repeated stress.
- Never file or grind a weld for appearance; never weld over an old weld or over a brazed joint.
- Never weld: brace wires and cables, brazed or soldered parts, heat-treated alloy-steel parts (bolts, turnbuckle ends), 2024 and 7075 aluminium.
- Qualification groups: 1 = 4130 · 2 = stainless · 3 = aluminium · 4 = titanium.
- Rod follows the base metal (AC Table 4-15): 4130 rod for mild and 4130 steel; 4043 for most weldable aluminium; 308L for 304 stainless; AZ61A for magnesium; ERTi-5 for titanium.
- Heat-treated members are re-heat-treated after welding (AC ¶4-85).

**5.9 Distortion and joints**
- Expansion = coefficient × temperature rise × length; cooling contraction distorts.
- Thin sheet warps; use copper chill bars; set long seams with an increasing gap.
- Butt gap 1/16–1/8 inch; flanged butt up to 1/16 inch needs no filler; bevel above 1/8 inch.
- Lap-weld throat = 0.707 × thickness; strength = 0.707 × t × l × Fwsu.

**5.10 Tubular repairs**
- Inspect for secondary damage away from the obvious damage point.
- Cluster dent: formed patch plate, same material and thickness as the heaviest tube, fingers ≥ 1.5 × diameter, gap ≤ 1/16 inch.
- Bay dent with a crack: straighten carefully, stop-drill the crack ends with a No. 40 drill, reinforce with a split sleeve.
- Welded patch only within the dent limits: ≤ 1/10 diameter deep, ≤ 1 diameter long, ≤ 1/4 circumference, free of cracks and sharp corners; patch one gauge thicker.
- Welded sleeve: same material, at least the same wall thickness, close fit. Never fill a dent or crack with rod in place of reinforcement.
- Inner-sleeve splice: 30° cuts, 1/8-inch gap, sleeve ends ≥ 1.5 × diameter from the cuts, rosette welds to the liner.
- Outer-sleeve splice: greatest amount of welding — only when other methods are unsuitable.
- Larger-diameter replacement: stubs 2.5 × and 4.5 × diameter; least cutting and welding.
- Streamline tubing is repaired with a round insert one gauge thicker.
- Bolted sleeves need manufacturer or FAA authorisation.

**5.11 Mounts and gear**
- Engine mounts: experienced welder only; grind out cracked welds fully; re-stress-relieve if originally stress-relieved; all members out of alignment = reject the mount.
- Extensively damaged mount rings need an FAA-approved (DER) repair method.
- Gear types A, B, C are weld-repairable; type D is nonrepairable; type E spring-steel leaf is never welded.

**5.12 Safety**
- Sparks travel 35 feet; clear combustibles; ABC extinguisher at hand; observer with extinguisher for linseed-oil-coated tubing.
- Acetylene valve: no more than 1.5 turns, preferably 3/4, wrench left on the valve; all other gases fully open.
- Never test leaks with a flame; never use oil or grease on oxy-fuel equipment.
- Lenses: No. 3–4 green for gas work, cobalt-blue for aluminium gas welding, No. 9–12 with full helmet for arc work.
- Keep a welder's first-aid kit where welding is done.

---

## 5. Application & exam traps

- **The definition question is the bank's favourite.** "How is welding different from brazing?" — the answer is always about the *base metal*: welding melts it, brazing and soldering never do. The 800 °F line separates brazing from soldering. (Bank: AF-190 set, ST-140-001, SP-100-011.)
- **Numbers that swap.** Rosette hole = **1/4** of the outer tube diameter; rosette edge distance = **1/2**. Inner-sleeve gap = **1/8 inch**; the 1/8-inch hole in the lower tube is the *heat bleed*, not a rosette. Candidates lose these by swapping the pair.
- **"Greatest amount of welding" = outer sleeve = last choice.** Any option making the outer-sleeve splice the first choice is wrong; the inner sleeve is the one "recommended where a smooth tube surface is desired."
- **The prohibitions are absolute in the sources** — never file a weld, never weld over a brazed joint, never weld 2024/7075, never fill a dent with rod, never test leaks with a flame, never use solder structurally. Exam options that soften these ("acceptable if…") are the distractors.
- **Current selection:** AC for the refractory-oxide metals (aluminium, magnesium), DC for the steels — the reverse option is the classic trap (AF-190-007).
- **The acetylene exception:** every gas cylinder valve opens fully to seal the back-seat *except* acetylene (≤ 1.5 turns, preferably 3/4, wrench on the valve). Options that apply the full-open rule to acetylene are wrong (ST-140-017, ST-140-015).
- **Brush metal matters:** brass/bronze brush on steel leaves a deposit that weakens the weld — the reason is contamination, not scratching or softness (AF-190-005, ST-140-004).
- **Microfissures:** worst defect *because* they are hard to detect **and** give the worst stress concentration — an option giving only one of the two reasons, or calling them large and visible, is wrong (AF-190-003, ST-140-006).
- **Oxide distance:** the acceptance limit is **1/2 inch** from the weld — not 1 inch, not "anywhere on the part" (AF-190-002, ST-140-005).
- **Cluster vs bay:** cluster dent → patch plate with fingers ≥ 1.5 × diameter; bay dent → straighten, stop-drill No. 40, split sleeve. Mixing the two repairs is a designed distractor (AF-190-012/013, ST-140-008/009).

---

## 6. Agency complements

- **TC (TP 14038E, Airframe 19.0):** the Canadian set is built directly on AC 43.13-1B Ch. 4 §5–6 — weld inspection (¶4-78), microfissures (¶4-79), practices to guard against (¶4-81), qualification groups (¶4-74), tubular repairs (¶4-91–4-97) and welding safety (¶4-114). Everything in this sheet at R depth is the TC requirement; nothing in the TC scope was found outside the two workbooks.
- **FAA (AMA):** 31B Ch. 5 *is* the FAA airframe welding text — processes, technique by metal, tubular repair and safety are all FAA-required at R depth. The FAA written exams test the same prohibitions and the same tubular-repair geometry.
- **ANAC (CEL.06 Soldagem):** the Brazilian Célula module examines welding and brazing processes and tubular-structure repair on the same technical base; R depth as listed. (ANAC bank items are confronted in the ANAC pass of the production programme, per listing §9.)
- **EASA:** no badge and no depth claimed — [VERIFY] until the Part-66 Appendix I map is imported. Nothing in this sheet asserts EASA coverage.

---

## 7. References, traceability and production record

**Fonte workbook (mandatory field):** FAA-H-8083-31B, Chapter 5 — Aircraft Welding, pp. 5-1–5-35 (full handbook PDF in the project corpus, `editorial-content/references/`). **Declared co-source:** AC 43.13-1B, Chapter 4, Section 5 (¶4-74–4-110) and Section 6 (¶4-111–4-116) (PDF in `fontes/`).

| Unit | 31B Ch. 5 anchor | AC 43.13-1B anchor |
|---|---|---|
| 5.1 | Welding/brazing/soldering definitions | ¶4-74a, ¶4-88a |
| 5.2 | Welding processes (gas, SMAW, GMAW, GTAW, PAW, resistance, plasma cutting) | ¶4-86 |
| 5.3 | Gas welding equipment (cylinders, hoses, torches, tips, rods) | §6 ¶4-111–4-114 |
| 5.4 | Flames; gas welding technique; good-weld characteristics | ¶4-82 (tip selection) |
| 5.5 | Arc welding technique (positions, passes, GTAW practice) | ¶4-86 |
| 5.6 | Welding steel, stainless, aluminium, magnesium, titanium | ¶4-74–4-75, Table 4-12, ¶4-90/Table 4-15 |
| 5.7 | Brazing; soldering; silver soldering | ¶4-88 |
| 5.8 | Weld inspection; defects; rewelding rules | ¶4-77, ¶4-78, ¶4-79, ¶4-81, ¶4-85, ¶4-89 |
| 5.9 | Expansion, distortion, joint design | ¶4-82, ¶4-83 |
| 5.10 | Tubing inspection and repair; sleeves and splices | ¶4-84, ¶4-91–4-98 |
| 5.11 | Engine-mount repair; landing-gear repair | ¶4-99, ¶4-100 |
| 5.12 | Welding safety | ¶4-111–4-116 |

**Figures for the integration batch** (handbook figures are the visual source — FAA handbooks are US-government public domain; figures enter directly, no redraw): the three flame types (neutral / carburizing / oxidizing cones) · torch and tip anatomy · acceptable vs defective weld bead profiles · the standard joint types · cluster patch plate with fingers · inner-sleeve splice with rosette layout · GTAW torch and shielding arrangement. All from 31B Ch. 5 (AC Ch. 4 figures as alternates).

**Flags recorded (never silently harmonised):**
- **F-1** — The listing's A05 row names 31B Ch. 5 as the only source. The AC §5–6 co-source is declared in this sheet's header because the TC 19.0 items are built verbatim on the AC paragraphs; both sources were read in full and agree on every point this sheet states, except N-1 below.
- **N-1** — Outer-sleeve splice bearing tolerance: 31B Ch. 5 states the replacement tube must bear within **±1/64 inch**; AC ¶4-96 states the tolerance should not exceed **1/32 inch**. Recorded as an inter-source difference; each bank item is judged against the source it cites (ST-140-011's distractor rationale follows the AC figure).
- **N-2** — Acetylene valve openings appear in two contexts: the torch-lighting procedure (31B: about 1/2 turn at the torch valve sequence) and the AC safety rule for the cylinder valve (¶4-114h: ≤ 1.5 turns, preferably 3/4). They are different statements about the same valve in different procedures; the sheet states the AC safety rule as the governing limit and does not merge the two.

**Three-review gate (v2 §8):**
1. **Technical fidelity** — every statement in §§2–4 checked against 31B Ch. 5 or AC Ch. 4 §5–6 as tabled above; nothing admitted from outside the two workbooks. **PASS WITH FLAGS** (F-1, N-1, N-2 recorded).
2. **Curricular** — TC 19.0, FAA AMA and ANAC CEL.06 scopes all inside the two workbooks; EASA withheld [VERIFY]. **PASS.**
3. **Examiner** — §5 traps drawn from the confronted bank items themselves (definition question, swapped number pairs, absolute prohibitions, the acetylene exception). **PASS.**

**Bank traceability:** the A05 confrontation (companion file `confronto-welding.md`) confronted **35 items**: AF-190-001…015 (the full TC 19.0 set), ST-140-001…018 (the full S-rating tubular set) and SP-100-011/012 — **CONFERE 35 · DIVERGE 0 · SEM LASTRO 0**, zero dossiers of any kind; proposed sheetIds [A05] ×35, a routine metadata application under the owner's flow delegation. The 17 structural-tubing items routed here from wave 8 are all inside the AF-190/ST-140 sets confronted. Two-way check: every unit of this sheet carries at least one confronted item except 5.2/5.5/5.9/5.11/5.12 technique-and-safety units, whose bank presence is carried inside the AF-190/ST-140 items' explanations and distractors — recorded here so the gap is visible, not hidden.
