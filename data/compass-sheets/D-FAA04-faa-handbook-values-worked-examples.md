# D-FAA04 — FAA Handbook Values & Worked Examples

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-FAA04** (Layer 2 — technical extension, FAA) |
| Extends | **Every FAA-sealed Layer-1 sheet** (C01–C13, A01–A13, P01–P10, V01–V07) — this sheet re-reads the three AMT workbooks for the one layer those sheets deliberately did not duplicate: the **numbers** — the value anchors and the worked-example methods in the FAA-H-8083 tradition, in imperial units |
| Workbook anchor | **FAA-H-8083-30B** (General), **FAA-H-8083-31B** (Airframe, Vols. 1–2), **FAA-H-8083-32B** (Powerplant) — the value and example spans of all three, read together |
| Declared co-source | **AC 43.13-1B (Change 1)** — only where a Layer-1 sheet already rests on it: Ch. 1 (wood decay), Ch. 7 (hardware, cables), Ch. 11 (electrical installation values). No other co-source is used. |
| Listing v2 anchors | §4.2: D-FAA04 "FAA Handbook Values & Worked Examples" · FAA · **Class B** · "Âncoras e exemplos na tradição FAA-H-8083 e unidades imperiais, sem reescrever a teoria. Estende todas as C/A/P/V seladas FAA." |
| Class / depth | Class B · L2 |
| Agency coverage (listing v2) | FAA: **covered for the values-and-examples layer** demonstrated in §3 · TC: no badge claimed (the TC value layer lives on the Layer-1 sheets and the D-TC02/D-TC03 depth sheets) · ANAC: no badge claimed (its own extension is D-ANAC02) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA badge is claimed, and no EASA depth is taught) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DFAA04-1 to F-DFAA04-5 in §6 |

## 2. What this sheet is — and is not

The Layer-1 sheets teach the theory once, universally: what a bend allowance is, how a magneto works, why a battery is checked with a hydrometer. The FAA written exams, however, are also — heavily — an exam of **numbers remembered and arithmetic performed**: the flare angle, the specific-gravity band, the firing order, the answer to a worked problem carried to the same rounded value the key carries. That layer is not universal. It belongs to the FAA handbooks' own tradition — their tables, their gauge arcs, their example problems — and it is stated in imperial units throughout. This sheet is that layer, collected family by family, with every value traced to the chapter that prints it and every worked method shown the way the workbook works it.

It is **not** a second theory course: where a value needs its theory, the unit names the Layer-1 sheet that teaches it and moves on. It is **not** a regulation sheet: numbers that are law (inspection intervals, ELT rules, tachometer accuracy checks) belong to the R-FAA sheets and are not taught here. And it invents nothing: one value in the confronted perimeter could not be found in any of the four texts, and it is flagged, not filled (§6, F-DFAA04-2).

A note on how the FAA prints numbers, because the exam exploits it: the handbooks state values as **bands** ("between 15 and 20 psi"), as **approximations** ("approximately 2 volts", "about 1,500 rpm"), as **gauge arcs** (a green arc *is* the value), and as **tables** (a chart row *is* the answer). A key that quotes a band's edge or a chart's row is quoting the handbook exactly — Unit 1 teaches that reading discipline before any number appears.

> **Read the original.** This sheet is a study summary. The complete, authoritative texts are FAA-H-8083-30B, FAA-H-8083-31B and FAA-H-8083-32B, and AC 43.13-1B, available in the Hangar 101 Library. Where this summary and the handbooks differ, the handbooks govern — always study the original chapters before the exam.

## 3. The values corpus — the families and their state

| Family (workbook span) | State |
|---|---|
| Mathematics & physics toolkit (30B Ch. 3, Ch. 5) | **Demonstrated** — Units 2–3 |
| Weight & balance arithmetic (30B Ch. 6) | **Demonstrated** — Unit 4 |
| Measuring values — micrometer, stations (30B Ch. 11, Ch. 4) | **Demonstrated** — Unit 5 |
| Hardware codes & values (30B Ch. 7 + AC Ch. 7) | **Demonstrated** — Unit 6 (one thin ground flagged, F-DFAA04-4/5) |
| Fluid-line numbers (30B Ch. 9) | **Demonstrated** — Unit 7 |
| Fuel colours & ground-safety numbers (30B Ch. 1) | **Demonstrated** — Unit 8 |
| Electrical values (30B Ch. 12) | **Demonstrated** — Unit 9 (one two-register value flagged, F-DFAA04-3) |
| Sheet-metal numbers (31B Ch. 4) | **Demonstrated** — Unit 10 |
| Fabric & wood numbers (31B Ch. 3, Ch. 6 + AC Ch. 1) | **Demonstrated** — Unit 11 |
| Cable numbers (31B Ch. 2) | **Demonstrated** — Unit 12 |
| Hydraulics & pneumatics numbers (31B Ch. 12) | **Demonstrated** — Unit 13 |
| The frequency card (31B Ch. 11) | **Demonstrated** — Unit 14 |
| Installation numbers (31B Ch. 9 + AC Ch. 11) | **Demonstrated, one orphan** — Unit 15 (F-DFAA04-2) |
| Ice & fire numbers (31B Ch. 15, Ch. 17) | **Demonstrated** — Unit 16 |
| Reciprocating-engine numbers (32B Ch. 1, Ch. 2) | **Demonstrated** — Unit 17 |
| Turbine numbers (32B Ch. 1, Ch. 2) | **Demonstrated** — Unit 18 |
| Ignition & starting numbers (32B Ch. 4, Ch. 5) | **Demonstrated** — Unit 19 |
| Cooling, lubrication & propeller numbers (32B Ch. 6, Ch. 7) | **Demonstrated** — Unit 20 |
| Generation & protection numbers (32B Ch. 4 + AC Ch. 11) | **Demonstrated** — Unit 15 |

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-VALUEBAND** — an FAA value stated as a band, an approximation, a gauge arc or a table row; the band is the value, and a key quoting any point the handbook prints is quoting it exactly. **CON-WORKEDEXAMPLE** — the handbook's own arithmetic pattern for a family (formula, substitution, rounding); the exam's worked items are these patterns with new givens. Concepts referenced without redefinition: every concept of the Layer-1 sheets this one extends.

## 4. Units

<details>
<summary><strong>Unit 1 — How the FAA states a value: bands, approximations, arcs and tables</strong> — the reading discipline behind every number in this sheet.</summary>

- **A band is a value.** "Typical boot inflation air pressure is **between 15 and 20 psi**" (31B Ch. 15) — an answer anywhere the question's wording places inside the band is the handbook's answer; a key quoting one edge is not inventing precision.
- **"Approximately" is part of the value.** A lead-acid cell is "**approximately 2 volts**" (30B Ch. 12); a generator's coming-in speed is "**usually about 1,500 rpm**" (32B Ch. 4). The exam's "about" answers are these sentences.
- **A gauge arc is a value.** The CAT gauge's green arc *is* the band **+15 °C to +40 °C**, its red line the **40 °C** maximum (32B Ch. 10). Figure markings are workbook content — the heater chart of 31B Ch. 15 (Figures 15-47/15-48) keys a system "on" below **45 °F (7 °C)** the same way.
- **A table row is a value.** AC Table 11-3 (DC wire and circuit protector chart) answers by row: **12 AWG → 30 A circuit breaker / 20 A fuse; 20 AWG → 7.5 A / 5 A**. Figure 1-31 (30B Ch. 1) answers fuel grades by colour row (Unit 8).
- **Imperial only.** Every value in this sheet is in the units the handbook prints — inches, psi, °F, rpm. Where the workbook itself prints a metric companion (40 °C beside 104 °F), both are the workbook's; no conversion is added by this sheet.
</details>

<details>
<summary><strong>Unit 2 — The mathematics toolkit</strong> — 30B Ch. 3 (Mathematics) and Ch. 5 (Physics): the constants and forms every worked example in the bank is built from.</summary>

- **Circle area:** A = **0.7854 × D²**. Worked pattern: a 5-inch piston → 0.7854 × 25 = **19.635 in²**. The constant is the workbook's rounding of π/4 — use it, not π, when the key's rounding matters.
- **Ratios are read as written:** "8:1" is eight parts to one part, and a percentage is a ratio over 100 — the mixture and bypass families (Units 17–18) are this unit with engine givens.
- **Horsepower is defined, not remembered:** 1 hp = **33,000 ft-lb of work per minute** (30B Ch. 5). Every power formula in Unit 17 divides by 33,000 for this reason.
- **Percent problems are one pattern:** part = rate × whole; the tolerance family (a 470 Ω resistor at ±5% → **446.5–493.5 Ω**) and the derating family (Unit 15) are this pattern.
- **Roots and powers by the formula sheet:** the workbook's own applied-mathematics sheet (30B Ch. 3) is the permitted pattern source — square roots by estimation between squares is the workbook's method, and the bank's root items follow it.
</details>

<details>
<summary><strong>Unit 3 — Physics values that recur</strong> — 30B Ch. 5: the handful of physics numbers the other families borrow.</summary>

- **Specific gravity is a ratio to water** — and its worked example in Ch. 5 is the battery hydrometer: discharged ≈ **1.150**, charged **1.275–1.310** in the chapter's general example. The battery chapter's own service bands are narrower and govern battery questions — Unit 9, flag F-DFAA04-3.
- **Pressure is force over area** — Pascal's law worked every way: F = P × A (1,500 psi × 4 in² = **6,000 lb**), P = F ÷ A (9,000 lb ÷ 3 in² = **3,000 psi**), and through a two-piston system by pressure equality (100 lb on 2 in² = 50 psi → 50 × 10 in² = **500 lb** out).
- **Heat and temperature values are stated in °F** throughout the workbooks; a temperature *drop* problem (Unit 17's venturi example) subtracts in °F directly.
</details>

<details>
<summary><strong>Unit 4 — Weight & balance arithmetic</strong> — 30B Ch. 6: the worked-example family with the most bank items, and the most mechanical method.</summary>

- **Moment = weight × arm.** Every W&B worked item is this line, summed: total weight, total moment, **CG = total moment ÷ total weight**.
- **Index reduction:** moments are printed divided by **100** (the index) to keep the numbers small — a moment of 245,000 in-lb is index **2,450**. Forgetting the reduction is the family's standard trap.
- **Standard liquid weights (Ch. 6):** aviation gasoline **6 lb/gal**, oil **7.5 lb/gal** — the values the worked items assume when a volume is given instead of a weight.
- **The shift formulas:** weight shifted × distance ÷ total weight = CG movement; weight added/removed problems solve CG_new = (moment ± w·arm) ÷ (weight ± w). The method never changes; only the givens do.
- **Datum discipline:** arms aft of the datum are positive, forward negative — a station number is itself a value (Unit 5).
</details>

<details>
<summary><strong>Unit 5 — Measuring values: the micrometer and the station</strong> — 30B Ch. 11 (hand tools & measuring) and Ch. 4 (drawings).</summary>

- **Micrometer screw:** one thimble revolution advances the spindle **0.025 inch**; the barrel's numbered divisions are 0.100, its small divisions 0.025. A reading is barrel + thimble × 0.001 — the bank's reading items (e.g., 0.250 + 19 × 0.001 = **0.269 in**) are this addition.
- **Vernier micrometer:** the vernier scale reads to **0.0001 inch** — the instrument, not the arithmetic, supplies the fourth decimal.
- **Station numbers are inches from the datum:** "185 indicates a location that is **185 inches from the datum**" (30B Ch. 4) — station 0 is the datum itself, and the same system numbers wing and buttock stations.
- **Flashlight inspection angle (30B Ch. 10):** direct the beam at **5 to 45 degrees** to the surface when searching for cracks — a value stated as a band (Unit 1).
- **ATA chapter numbers are values too:** in the ATA iSpec 2200 list printed in 30B Ch. 2, **Chapter 24 is Electrical Power** — the list, not memory, is the source.
</details>

<details>
<summary><strong>Unit 6 — Hardware codes & values</strong> — 30B Ch. 7, with AC Ch. 7 as the family's declared co-source.</summary>

- **SAE/AISI steel code:** the last two digits give the approximate middle of the carbon range — **SAE 1025 ≈ 0.25% carbon** (30B Ch. 7: the four-numeral system, "the last two (or three) digits are intended to indicate the approximate middle of the carbon range").
- **AN bolt code:** the dash number is the diameter in **sixteenths** — AN3 = **3/16 inch**; the length number is in **eighths** — a -5 bolt is **5/8 inch** long (30B Ch. 7, verbatim decode list).
- **Thread fit:** **Class 3 is a medium fit** (30B Ch. 7).
- **Self-locking nuts:** the fibre insert loses effectiveness above **250 °F** — metal locknuts are used where service temperatures exceed it (30B Ch. 7).
- **Safety-wire pigtail:** "**1/4 to 1/2 inch (three to six twists)**" finishes a safety-wire job (30B Ch. 7, safetying figure text).
- **Cotter pins:** **AN380** is cadmium-plated low-carbon steel for general use; **AN381** is corrosion-resistant steel, used where nonmagnetic material or corrosion resistance is required (30B Ch. 7).
- **Rivet alloys by code:** **AD = 2117-T** (the dimple head marking), driven as received; **5056** is the rivet for **magnesium** structure; **2017-T (D)** and **2024-T (DD)** rivets are the refrigerated "**icebox**" rivets (30B Ch. 7; 31B Ch. 4).
- **Drilled-head bolts (AC ¶7-42):** the AN73-series bolt is the standard hex bolt with a **deeper head drilled for safety wire** — same size and material, hence the same tension and shear strength; the AC notes the greater head height and thread length prevent *direct* dimensional interchangeability with the undrilled bolt. Flag F-DFAA04-4 records the nuance.
</details>

<details>
<summary><strong>Unit 7 — Fluid-line numbers</strong> — 30B Ch. 9: the most value-dense chapter of the General handbook.</summary>

- **Tubing is sized by OD in sixteenths:** a -6 (No. 6) tube is **6/16 = 3/8 inch OD**; AN fitting dash numbers follow the same sixteenths (an AN815-8 union fits **1/2-inch** tube; in the AN code the letter **D marks aluminium alloy** — flag F-DFAA04-5).
- **Replacement tubing:** cut the new piece **approximately 10 percent longer** than the tube replaced, for bending variation (Ch. 9, verbatim).
- **Bend flattening limit:** the small diameter of a flattened bend must not be less than **75 percent of the original OD** (Ch. 9, verbatim).
- **Flare angle:** aircraft flaring tools are ground for **35° to 37°**; the automotive **45°** tool is never permissible (Ch. 9, verbatim).
- **Double flare:** used on soft aluminium tubing **3/8 inch OD and under** (Ch. 9, verbatim).
- **Tubing materials by pressure:** **1100 H14 or 3003 H14 (half-hard)** for low or negligible pressure lines; **CRES 304/321** for high-pressure hydraulics — "**3,000 psi or more**" (Ch. 9, verbatim).
- **Colour bands identify alloy** (Ch. 9, Figure 9-1), painted at both ends and about midway: **1100 white · 3003 green · 2014 grey · 2024 red · 5052 purple · 6053 black · 6061 blue-and-yellow · 7075 brown-and-yellow**.
- **MS flareless fittings:** "designed primarily for **high-pressure (3,000 psi)** hydraulic systems that may be subjected to **severe vibration or fluctuating pressure**" (Ch. 9, verbatim).
- **Hose classes (Ch. 9, verbatim list):** low pressure — **below 250 psi**, fabric braid; medium — **one wire braid, up to 3,000 psi** in smaller sizes (larger sizes to 1,500 psi); high — **all sizes up to 3,000 psi** operating pressure.
</details>

<details>
<summary><strong>Unit 8 — Fuel colours & ground-safety numbers</strong> — 30B Ch. 1: the values of the fueling apron.</summary>

- **AVGAS colours (Figure 1-31, verbatim table):** Grade **80 — red** · Grade **100 — green** · **100LL — blue** · Grade **115 — purple**. The colour of the fuel must match the colour band on the filler — the figure is the check.
- **Lightning:** "Do not fuel an aircraft when there is lightning within **5 miles**" (Ch. 1, fueling list).
- **Radar:** do not fuel within **500 feet** of operating ground radar (same list).
</details>

<details>
<summary><strong>Unit 9 — Electrical values</strong> — 30B Ch. 12: the colour code, the cell, and the hydrometer bands.</summary>

- **Resistor colour code (Ch. 12, verbatim rules):** band 1 = first digit, band 2 = second digit, band 3 = number of zeros (gold = ×0.1, silver = ×0.01), band 4 = tolerance — and "**if there is no fourth band, the tolerance is understood to be 20 percent**". Worked pattern: yellow-violet-red-gold = 47 × 100 = **4,700 Ω ±5%**; brown-black-brown, no fourth band = **100 Ω ±20%**.
- **The cell:** a lead-acid cell is "**approximately 2 volts**" — a 12-volt battery is six cells in series (Ch. 12).
- **Series and parallel (Ch. 12, verbatim doctrine):** series connection increases total voltage, **not** ampere-hour capacity; parallel increases capacity at the same voltage.
- **Ampere-hour rating:** capacity = amperes × hours (1 Ah = 1 A for 1 hour, or 2 A for 1/2 hour); aircraft batteries are rated on a **5-hour** discharge basis (Ch. 12).
- **Hydrometer bands (Ch. 12, verbatim):** "**between 1.300 and 1.275 indicates a high state of charge; between 1.275 and 1.240, a medium state of charge; and between 1.240 and 1.200, a low state of charge**" — a reading of 1.285 is high. Ch. 5's general physics example prints a charged range of 1.275–1.310; the battery chapter's bands govern battery questions (flag F-DFAA04-3).
- **Temperature correction:** none needed between **70 °F and 90 °F** electrolyte temperature (Ch. 12).
- **Ohm's-law and power worked patterns** (theory on C10): E = I × R in every arrangement; power P = E × I; the parallel-resistance reciprocal form — the bank's GEN-10 worked items are these three forms with new givens, including AC values read as RMS (peak × 0.707).
</details>

<details>
<summary><strong>Unit 10 — Sheet-metal numbers</strong> — 31B Ch. 4: the layout arithmetic of A02, stated as values.</summary>

- **Setback at 90°:** SB = **radius + thickness** (K = 1 for a 90° bend); for other angles the setback chart/formula of the chapter governs.
- **Bend allowance per degree:** BA = **0.01743 × R + 0.0078 × T**, times the degrees of bend — worked pattern: R 0.16, T 0.040, 90° → (0.002789 + 0.000312) × 90 ≈ **0.279 inch**.
- **The neutral axis** sits at approximately **0.445 × T** from the inside of the bend (Ch. 4) — the fact behind the bend-allowance constant.
- **Bend lines follow the grain:** layout lines are made to lie at a **90° angle to the grain** of the metal if possible (Ch. 4).
- **Formed (shop) head:** diameter **1.5 × D**, height **0.5 × D** (Ch. 4, Figure 4-76; the text states the diameter verbatim: "one and a half times the diameter of the rivet shank"). The manufactured universal head is a different value — twice the shank diameter, ≈42.5% height — and confusing the two is a set trap.
- **Edge distance:** not less than **2D** nor more than 4D; recommended ≈ **2.5D**; minimum **2D universal / 2.5D countersunk**; add **1/16 inch** for the preferred distance, or compute with the next larger rivet size (Ch. 4, verbatim methods).
- **Pitch:** smallest allowable **3D** (one- and three-row layouts), **4D** for two-row; average 4D–6D, up to 10D. **Transverse pitch:** usually **75 percent of the pitch**; smallest allowable **2.5D** (Ch. 4, verbatim).
- **Rivet diameter rule:** at least **2.5 to 3 times the thickness** of the thicker sheet; common structural sizes 3/32 to 3/8 inch (Ch. 4).
</details>

<details>
<summary><strong>Unit 11 — Fabric & wood numbers</strong> — 31B Ch. 3 and Ch. 6, with AC Ch. 1 for decay.</summary>

- **Grade A fabric:** new breaking strength **80 lb** per inch strip; airworthiness limit **70 percent of new** = **56 lb** (Ch. 3, verbatim worked example).
- **The covering table (Ch. 3):** aircraft over **9 lb/ft²** wing loading or faster than **160 mph** require **Grade A or better** fabric — the table's rows, not memory, assign fabric to aircraft.
- **Gluing moisture:** wood to be joined must have a **proper and equal moisture content of 8 to 12 percent** (Ch. 6, gluing conditions, verbatim).
- **Decay threshold (AC Ch. 1, Wood Decay):** "The moisture content of the wood nominally will have to be **20 percent or greater** to sustain fungus growth" — decayed wood is rejected in any amount.
- **Knots:** sound, hard knots up to **3/8 inch** are permitted within the chapter's spacing rules (Ch. 6, Defects Permitted).
- **Grain slope:** spruce's maximum permissible grain deviation is **1:15** (Ch. 6, Figure 6-10 table).
- **Gluing temperature:** "All gluing operations should be performed **above 70 °F**" (Ch. 6, verbatim).
- **Glue-joint test:** a satisfactory sample joint shows **at least 75 percent wood failure** (wood fibres over the fractured faces) — the joint must develop the full strength of the wood (Ch. 6, verbatim).
</details>

<details>
<summary><strong>Unit 12 — Cable numbers</strong> — 31B Ch. 2 (rigging spans): five numbers, all verbatim.</summary>

- **Construction:** **7 × 19** = seven strands of nineteen wires — the flexible control cable of Figure 2-65 (7 × 7 and 6 × 19 IWRC are the table's other rows).
- **Proof load:** locally fabricated splices and new swage terminals are tested at **60 percent of the rated breaking strength** of the cable before installation.
- **Fairleads:** "Fairleads should never deflect the alignment of a cable more than **3°** from a straight line."
- **Woven splice:** the hand-woven 5-tuck splice produces only about **75 percent** of the original cable strength (the Nicopress process may be used to full rated strength).
- **Tensiometer:** properly maintained, **98 percent accurate** — the instrument's own value, printed in the rigging span.
</details>

<details>
<summary><strong>Unit 13 — Hydraulics & pneumatics numbers</strong> — 31B Ch. 12.</summary>

- **MIL-H-83282** is the synthetic **fire-resistant** hydraulic fluid; contamination with MIL-H-5606 may render it non-fire-resistant (Ch. 12, verbatim caution).
- **Pneumatic storage bottles:** charged to pressures ranging from **1,000 to 3,000 psi** (Ch. 12).
- **Medium-pressure pneumatic systems:** **50–150 psi** (Ch. 12, verbatim class statement) — the class boundaries are the values.
</details>

<details>
<summary><strong>Unit 14 — The frequency card</strong> — 31B Ch. 11: the band values the avionics items key on, all printed in the chapter.</summary>

- **VHF communication:** **118.0–136.975 MHz**.
- **VOR:** **108.0–117.95 MHz**; a radial is a magnetic bearing **extending outward from the station** — the 090 radial is the bearing line east of the station.
- **Localizer:** the lower part of the VOR band, **108.10–111.95 MHz**, on odd frequencies only; course width and the 90/150 Hz tones are the chapter's companion values.
- **Glideslope:** approximately **3°** descent path; transmitter UHF **329.3–335.0 MHz**, paired to the localizer frequency.
- **Marker beacons:** **75 MHz** — outer marker **400 Hz dashes, blue** light; middle marker **1,300 Hz dots-and-dashes, amber** light.
- **Transponder:** ground interrogation **1030 MHz**, airborne reply **1090 MHz**.
- **ELT:** digital distress signal on **406.025 MHz**, transmitted **every 50 seconds at 5 watts**.
- **ADF sense antenna:** the loop alone has a **180° ambiguity**; the sense antenna's field combines with the loop's to remove it (Figure 11-105).
- **Coaxial cable:** secure firmly at intervals of **approximately 2 feet**, keep separate from other bundles, bend at **at least 10 times** the cable diameter (Ch. 11, verbatim).
</details>

<details>
<summary><strong>Unit 15 — Installation, generation & protection numbers</strong> — 31B Ch. 9 with AC Ch. 11: the values of the electrical installation, and one orphan.</summary>

- **Wire identification:** marked at each end and at intervals of **not more than 15 inches** (AC ¶11-96).
- **Bundle bend radius:** not less than **10 times the outside diameter** of the largest wire in the bundle (AC ¶11-117; 31B Ch. 9 table agrees).
- **Separation from fluid lines:** wiring routed **above** lines carrying oxygen, oil, fuel, hydraulic fluid or alcohol, with **6 inches or more** separation whenever possible; where impossible, not parallel and never less than **2 inches** (31B Ch. 9, verbatim).
- **Conduit sizing:** inside diameter about **25 percent larger** than the maximum diameter of the wire bundle (AC Ch. 11).
- **Bonding:** "Proper bonding on the order of **0.003 ohm**"; each bond or ground connection's resistance should normally **not exceed 0.003 ohm** (AC Ch. 11; 31B Ch. 9, verbatim).
- **Lamp inrush (AC, switch derating):** incandescent-lamp circuits "can draw an initial current that is **15 times** greater than the continuous current" — the reason switches are derated.
- **Starter draw:** "the starter motor can often draw **100 or more amperes**" (31B Ch. 9, verbatim) — hence solenoid control and short, heavy cables.
- **Charging voltage:** generator output approximately **14 volts (12-volt system) / 28 volts (24-volt system)** — slightly above battery voltage so the battery charges (31B Ch. 9; 32B Ch. 4).
- **Load limit (32B Ch. 4, Electrical Load Limits):** total continuous connected load held to approximately **80 percent of total rated generator output capacity**.
- **Main-wire voltage drop (AC ¶11-66):** the drop in the main power wires from source to bus "should not exceed **2 percent of the regulated voltage**" at rated current — worked pattern: 28 × 0.02 = **0.56 V** (14-volt system: 0.28 V).
- **Wire protection (AC Table 11-3):** the chart of Unit 1 — **12 AWG → 30 A breaker / 20 A fuse; 20 AWG → 7.5 A / 5 A**; the derating worked pattern multiplies continuous load by the circuit factor (a 24 VDC motor circuit: ×3 — 10 A continuous → **30 A** protection basis).
- **The orphan — flagged, not taught as grounded:** a bank item keys a structure current-return-path limit of **0.005 ohm**. That figure occurs **nowhere** in AC Ch. 11 (¶11-66 judges the return path by the **voltage-drop** criterion above), nor in 30B Ch. 12, 31B Ch. 9 or 32B Ch. 4 — the neighbouring printed value is the **0.003 ohm** bond rule. The item is recorded SEM LASTRO in the confrontation (flag F-DFAA04-2); this sheet does not present 0.005 Ω as a handbook value.
</details>

<details>
<summary><strong>Unit 16 — Ice & fire numbers</strong> — 31B Ch. 15 and Ch. 17.</summary>

- **Deice boots:** "**Typical boot inflation air pressure is between 15 and 20 psi**"; normal vacuum (suction) "**4.5 to 5.5 ″Hg**"; boots inflate for **6 to 8 seconds** and are held flat by continuous vacuum between cycles (Ch. 15, verbatim).
- **Weeping wing (TKS):** "Reservoir capacity permits **1–2 hours** of operation" (Ch. 15, verbatim).
- **Lavatory extinguisher:** when the waste-compartment temperature reaches approximately **170 °F**, the solder sealing the nozzles melts and the Halon discharges (Ch. 17, verbatim).
- **Heater chart (Figures 15-47/15-48):** the combustion-heater system is keyed "on" below **45 °F (7 °C)** — figure content, carried by the bank's figure support (Lista A).
</details>

<details>
<summary><strong>Unit 17 — Reciprocating-engine numbers & worked examples</strong> — 32B Ch. 1 (reciprocating spans) and Ch. 2 (fuel & metering).</summary>

- **Displacement:** V = **0.7854 × bore² × stroke × number of cylinders** — worked pattern: bore 5 in, stroke 6 in, 6 cylinders → area 19.635 in², per cylinder 117.81 in³, total ≈ **707 in³**.
- **Compression ratio:** volume at BDC ÷ volume at TDC — worked pattern: 160 in³ ÷ 20 in³ = **8:1** (equivalently, (displacement + clearance) ÷ clearance).
- **Indicated horsepower (PLANK):** ihp = **P × L × A × N × K ÷ 33,000** (mean effective pressure × stroke in feet × piston area × power strokes per minute × cylinders) — the 33,000 is Unit 2's definition. Worked pattern: 120 × 0.5 × 20 × 1,200 × 6 = 8,640,000 ÷ 33,000 ≈ **262 ihp**.
- **Brake horsepower by Prony brake:** bhp = **2π × torque × rpm ÷ 33,000**, with torque = force × arm — worked pattern: 200 lb on a 3.18 ft arm = 636 lb-ft; 6.2832 × 636 × 2,000 ÷ 33,000 ≈ **242 bhp**.
- **BMEP from bhp:** BMEP = **bhp × 33,000 ÷ (L × A × N × K)** — PLANK solved backwards.
- **Thermal efficiency:** useful work out ÷ heat in — worked pattern ≈ **22.6%** in the bank's example; the chapter's heat balance explains why: of total heat produced, **25–30% becomes power output, 15–20% is lost to cooling, 5–10% to friction, 40–45% leaves in the exhaust** (Ch. 1, verbatim).
- **The four-stroke count:** **720°** of crankshaft rotation per cycle — two revolutions, one power stroke (Ch. 1).
- **Engine architecture numbers:** V-type banks "**generally set 60° apart**", most with **12 cylinders**; radial rows are odd-numbered — **three-cylinder engines have been constructed; rows of five, seven or nine**; double rows of seven or nine (Ch. 1).
- **Firing orders (Ch. 1, verbatim):** six-cylinder opposed "**generally 1-5-3-6-2-4**"; nine-cylinder single-row radial **1-3-5-7-9-2-4-6-8**; the double-row radial method — start at 1 and repeatedly **add 9 or subtract 5** (14-cylinder) / **add 11 or subtract 7** (18-cylinder), keeping the result inside the cylinder count.
- **Sodium valves:** the sodium in a hollow valve stem "**melts at approximately 208 °F**" and circulates to carry heat from head to stem (Ch. 1).
- **Ignition timing band:** "The time of ignition varies from **20° to 35° before TDC**" across engines (Ch. 1).
- **Piston rings by position (Ch. 1, verbatim):** compression rings in the **three uppermost grooves**; oil control rings **immediately above the piston pin**; the scraper ring at the **base of the skirt**.
- **The mixture card (Ch. 2, verbatim):** stoichiometric = **15:1 by weight = 0.067** lb fuel per lb air (all fuel and oxygen used); burnable range **8:1 rich to 16:1 lean**, blowout beyond; maximum power ≈ **12:1**; **best economy 0.060–0.065**; idle-mixture check — "A rise of **25–50 rpm** as the mixture control is moved to the idle cutoff position" satisfies the check.
- **Specific fuel consumption:** SFC = fuel flow (lb/hr) ÷ horsepower — worked pattern: 54 ÷ 180 = **0.30 lb/hp·hr**.
- **Fuel-system numbers (Ch. 2):** water in fuel freezes when fuel cools to **32 °F or below**; micron filters rate **10–25 microns**, their cellulose also absorbs water; the APU fuel control's inlet filter is **10 microns**, bypassing on contamination.
- **Venturi temperature drop (Ch. 3):** at a 100 °F scoop temperature there is "**approximately a 50 °F drop**" from partial fuel vaporization at the discharge nozzle — the carburettor-icing mechanism in one number.
- **Exhaust leak test (Ch. 3):** remove the part, plug it, apply "**approximately 2 psi**" internal pressure and submerge in water — leaks show as bubbles.
- **Cylinder measurements (Ch. 10):** barrel diameters measured at "**a minimum of two positions 90° apart** in the plane being measured".
- **Sudden-stoppage runout check (Ch. 8, verbatim procedure):** after a sudden reduction in speed, clamp a dial indicator with **1/1,000-inch graduations** to the nose section, remove the spark plugs from all cylinders, and turn the crankshaft — excessive runout removes the engine.
</details>

<details>
<summary><strong>Unit 18 — Turbine numbers</strong> — 32B Ch. 1 (turbine spans) and Ch. 2.</summary>

- **Centrifugal compressor:** "consists of an **impeller (rotor), a diffuser (stator), and a compressor manifold**"; "a high pressure rise per stage that **can be around 8:1**" (Ch. 1, verbatim).
- **Axial stage:** one rotor row plus one stator row gives "**a ratio of approximately 1.25:1 per stage**" (Ch. 1, verbatim) — overall ratio grows by multiplying stages (worked pattern: 150 ÷ 15 = **10:1**).
- **Compressor pressure ratio** is discharge total pressure ÷ inlet total pressure (Ch. 1 definition).
- **Thrust worked form:** Fn = **Ms × (V2 − V1) ÷ G** — worked pattern: 80 slugs, 900 − 500 ft/s, G 32.2 → **≈994 lb**; the same form gives F = 100 × 64.4 ÷ 32.2 = **200 lb**.
- **Bypass ratio** is a division stated as a ratio — worked pattern: 400 ÷ 50 = **8:1**.
- **Turboprop energy split:** "**80 to 85 percent** of the energy developed" drives the propeller through the reduction gearbox (Ch. 1); ESHP = shaft hp + thrust hp (worked pattern: 2,000 + 300 = **2,300 ESHP**).
- **Turboprop speed band:** between **180 and 350 mph** "the turboprop engine performs very well" (Ch. 1).
- **Combustion air split:** the combustor divides air into **primary** (burning, inside the liner) and **secondary** (cooling/dilution, between casing and liner) streams (Ch. 1).
- **Ram pressure:** the rise in inlet pressure above atmospheric caused by forward speed — it raises compressor entrance pressure before any stage works (Ch. 1).
</details>

<details>
<summary><strong>Unit 19 — Ignition & starting numbers</strong> — 32B Ch. 4 and Ch. 5: the densest value family in the Powerplant workbook.</summary>

- **Magneto secondary:** "**approximately 13,000 turns** of fine, insulated wire"; the secondary voltage rises "as high as **20,000 volts**" (Ch. 4).
- **Breaker points:** gap "**0.018 inch ± 0.006 inch**" — the acceptable band is therefore **0.012–0.024 inch** (Ch. 4, verbatim tolerance; the band edges are the arithmetic).
- **Magneto check:** the drop on one magneto "is generally in the area of a **25–75 rpm drop** for each magneto", roughly even between the two (Ch. 4).
- **Ignition switch check (Ch. 4, verbatim procedure):** at the specified rpm, momentarily select OFF — "The engine should completely quit firing. After a drop of **200–300 rpm** is observed, return the switch to the both position as rapidly as possible" (afterfire). If it does not cease firing, the **P-lead is open** and the magneto is live — turning the propeller can start the engine.
- **Capacitor discharge ignition:** the storage capacitor charges "up to a maximum of **approximately 4 joules**" (Ch. 5).
- **Starter cable currents:** heavy-duty cables carry "from as high as **350 amperes to 100 amperes**, depending on the starting torque required" (Ch. 5).
- **Air turbine starter:** duct pressure "**around 30–50 psi**", with "a normal limit minimum of **about 30 psi**" — check duct pressure before the start attempt (Ch. 5).
- **Cranking duty cycle (Ch. 5, verbatim):** "After energizing the starter for **1 minute**, it should be allowed to cool for **at least 1 minute**. After a second or subsequent cranking period of 1 minute, it should cool for **5 minutes**."
- **Undercurrent relay:** as the motor accelerates and current "decreases to **less than 200 amps**, the undercurrent relay opens" and ends the start (Ch. 5).
- **Brushes:** starter brushes are "replaced when worn down to **approximately one-half the original length**" (Ch. 5).
- **Inertia-starter jaw:** the jaw travels out "its full travel (**about 5/16 inches**) in **approximately 12°** of rotation of the jaw" (Ch. 5).
</details>

<details>
<summary><strong>Unit 20 — Cooling, lubrication & propeller numbers</strong> — 32B Ch. 6 and Ch. 7.</summary>

- **Waste heat:** even efficient engines "may waste **60 to 70 percent** of the original energy in the fuel" (Ch. 6) — the cooling system's reason to exist.
- **Cowling airflow:** of the air approaching the nacelle, "only about **15 to 30 percent** enters the cowling" to cool (Ch. 6).
- **Broken-fin rule (Ch. 6 example, verbatim form):** if more than **12 inches in length of any one fin**, measured at its base, is completely broken off — or total broken fin area on one cylinder head exceeds **83 square inches** — the cylinder is removed and replaced.
- **Oil as coolant:** "Oil cooling can account for **up to 50 percent** of the total [engine cooling]" (Ch. 6).
- **Tank expansion space:** "not less than the greater of **10 percent of tank capacity or 0.5 gallon**" (Ch. 6) — worked pattern: an 8-gallon tank needs at least **0.8 gallon**.
- **Oil grades (Ch. 6, verbatim):** "Oil grades **65, 80, 100, and 120** are straight mineral oils"; the **W in front of an aviation grade** marks ashless-dispersant oil — not the W inside an SAE number (SAE 20W), which marks winter suitability. The chapter states the distinction explicitly.
- **First oil change:** preservative oil in a new engine "should be removed at **end of the first 25 hours** of operation" (Ch. 6); the 25-hour first change is the break-in rule for new, remanufactured and overhauled engines alike.
- **Propeller definitions with numbers (Ch. 7):** the blade tip is "generally defined as the **last 6 inches** of the blade"; a fabric covering is cemented over the **outer 12 or 15 inches** of each wooden blade, under metal tipping.
- **Efficient angle of attack:** "the most efficient AOA is a small one varying from **2° to 4° positive**" (Ch. 7).
- **Blade-angle table (Ch. 7):** feather **85–90°** · reverse **−2° to −8°** — the table's rows are the values.
- **Tracking:** "Each blade track should be within **1/16 inch**" of the others at the same point (Ch. 7).
- **Slip and geometric pitch (worked patterns):** slip = geometric pitch − effective pitch (70 − 56 = **14 in**); geometric pitch from blade angle: GP = 2π × r × tan θ (2 × 3.14 × 28.5 × 0.364 ≈ **65.2 in**).
</details>

<details>
<summary><strong>Unit 21 — Exam traps: where the numbers bite</strong> — the error patterns of the confronted bank, stated as warnings.</summary>

- **Band edges:** questions ask for the band, the edge, or a point inside it — read which. A hydrometer at 1.285 is "high" because the *band* is 1.275–1.300, not because 1.285 is printed anywhere.
- **The two 0.003/0.005 neighbours:** bonding keys on **0.003 Ω**; the 0.005 Ω return-path figure is **not in the workbooks** (Unit 15) — do not let one value borrow the other's authority.
- **Manufactured head vs shop head:** 2D × 42.5% is the *factory* universal head; 1.5D × 0.5D is the *formed* head. The exam swaps them.
- **Automotive numbers are the distractors:** the 45° flare, the automotive spark and mixture values — the FAA number is always the odd one next to them.
- **Index and unit slips:** W&B answers fail on the ÷100 index, on gallons not converted at 6 / 7.5 lb/gal, and on °F drops added instead of subtracted.
- **Tolerance arithmetic:** a ± tolerance is a band to compute (0.018 ± 0.006 → 0.012–0.024), not a second value to memorise.
- **Figure values are real values:** gauge arcs and chart rows (CAT gauge, Table 11-3, Figure 1-31) are examined exactly like text values.
</details>

## 5. Source map

| Unit(s) | Source (document + chapter + section/paragraph) |
|---|---|
| 1, 3 | FAA-H-8083-30B Ch. 5 (specific gravity, pressure); the band/arc/table statements as cited per unit |
| 2 | FAA-H-8083-30B Ch. 3 (mathematics, formula sheet) · Ch. 5 (horsepower definition) |
| 4, 5 (stations) | FAA-H-8083-30B Ch. 6 (weight & balance worked examples) · Ch. 4 (station numbering) |
| 5 | FAA-H-8083-30B Ch. 11 (micrometer, vernier) · Ch. 10 (flashlight angle) · Ch. 2 (ATA chapter list) |
| 6 | FAA-H-8083-30B Ch. 7 (steel code, bolt code, fits, nuts, safetying, cotter pins, rivet alloys) · AC 43.13-1B Ch. 7 ¶7-42 (drilled-head bolts) |
| 7 | FAA-H-8083-30B Ch. 9 (tubing, colour code Figure 9-1, flaring, flareless fittings, hose classes) |
| 8 | FAA-H-8083-30B Ch. 1 (Figure 1-31 fuel colours; fueling precautions list) |
| 9 | FAA-H-8083-30B Ch. 12 (colour code rules, batteries, hydrometer bands) · Ch. 5 (hydrometer example — see F-DFAA04-3) |
| 10 | FAA-H-8083-31B Ch. 4 (bend allowance & setback, rivet head/edge/pitch passages, Figure 4-76) |
| 11 | FAA-H-8083-31B Ch. 3 (fabric strengths, covering table) · Ch. 6 (moisture, knots, grain table, gluing, joint test) · AC 43.13-1B Ch. 1 (wood decay ¶) |
| 12 | FAA-H-8083-31B Ch. 2 (cable construction Figure 2-65, proof loading, fairleads, splices, tensiometer) |
| 13 | FAA-H-8083-31B Ch. 12 (hydraulic fluids, pneumatic systems) |
| 14 | FAA-H-8083-31B Ch. 11 (comm/nav bands, markers, transponder, ELT, coaxial installation) |
| 15 | FAA-H-8083-31B Ch. 9 (separation, starter draw, charging, bonding test) · AC 43.13-1B Ch. 11 ¶11-66 (voltage drop), ¶11-96 (identification), ¶11-117 (bend radii), Table 11-3 (protection chart), switch-derating passage · FAA-H-8083-32B Ch. 4 (load limits) |
| 16 | FAA-H-8083-31B Ch. 15 (boots, weeping wing, Figures 15-47/15-48) · Ch. 17 (lavatory extinguisher) |
| 17 | FAA-H-8083-32B Ch. 1 (displacement, PLANK, heat balance, architecture, firing orders, valves, rings) · Ch. 2 (mixture card, SFC, filters, APU filter) · Ch. 3 (venturi drop, exhaust test) · Ch. 8 (sudden stoppage) · Ch. 10 (barrel measurement, CAT gauge) |
| 18 | FAA-H-8083-32B Ch. 1 (compressors, pressure ratio, thrust, turboprop) · Ch. 2 (APU span) |
| 19 | FAA-H-8083-32B Ch. 4 (magneto values, checks) · Ch. 5 (starting systems) |
| 20 | FAA-H-8083-32B Ch. 6 (cooling, lubrication) · Ch. 7 (propellers) |
| 21 | The confronted bank itself (confrontation report, this wave) |

## 6. Coverage & fidelity flags

- **F-DFAA04-1 — Anchor sets all draft.** Every FAA bank file confronted in this wave carries draft status (the programme's structural finding, recorded identically in the FAA Lista A run). Verdicts here are documentary, not publication claims.
- **F-DFAA04-2 — The 0.005 Ω orphan (SEM LASTRO ×1).** FAA-PWR-10-017 keys a structure current-return-path limit of 0.005 Ω. Full-text search of AC 43.13-1B Ch. 11, FAA-H-8083-30B Ch. 12, FAA-H-8083-31B Ch. 9 and FAA-H-8083-32B Ch. 4 finds no such figure: AC ¶11-66 judges the return path by a voltage-drop criterion, and the printed resistance value in the family is the 0.003 Ω bond/ground rule. The key is plausible legacy doctrine but has no home in the assigned corpus — recorded SEM LASTRO, proposed for the house pattern (content stays, false reference removed, "Reference pending" note), and registered as a candidate for a named imported source in the §9 enrichment phase.
- **F-DFAA04-3 — Specific gravity is a two-register value.** 30B Ch. 5's general hydrometer example prints a charged indication "between 1275 and 1310"; 30B Ch. 12's battery bands print high charge as 1.275–1.300. Both are the workbook's own words in different registers (physics example vs battery service). The confronted item follows Ch. 12 and is CONFERE; the sheet teaches Ch. 12's bands for battery questions and records the Ch. 5 register here — not harmonised.
- **F-DFAA04-4 — AN73 thin ground.** FAA-GEN-05-019's key (equal tension/shear strength; deeper drilled head) is supported by AC ¶7-42's description and by the same size/material doctrine, and is uniquely defensible against its distractors; but the item's cited 30B Ch. 7 span does not name AN73, and the AC itself notes the drilled-head bolt's greater head height and thread length prevent *direct* interchangeability with the undrilled bolt. A routine reattribution adding the AC element is proposed (D-FAA04-02); the key stands.
- **F-DFAA04-5 — The AN815 "D" letter.** In FAA-GEN-06-027, the dash-size half of the decode is verbatim in 30B Ch. 9 (fitting sizes in sixteenths); the material letter D = aluminium alloy is the standard AN code (the same chapter's nut code prints "D = 2024-T aluminum alloy", and the chapter states AN aluminium fittings are coloured blue), but the fitting-specific decode line was not located verbatim in the extracted text. CONFERE on thin ground, recorded — no dossier, the key is the standard code.
- **N-DFAA04-1 — Boundaries.** Theory: the Layer-1 sheets (this sheet never re-teaches it). Regulation numbers (inspection intervals, ELT and tachometer rules): routed to R-FAA01/R-FAA02, assessed without verdict in the confrontation. The remaining FAA bank items (non-numeric stems) confront in the FAA bank's own later phase per listing §9 — this wave's perimeter is the values-and-examples slice only. EASA: blocked — nothing in this sheet claims or implies Part-66 depth.

## 7. Read the original

This sheet is a study summary of the values and worked examples of the FAA AMT handbooks. The complete, authoritative texts are **FAA-H-8083-30B (AMT — General), FAA-H-8083-31B (AMT — Airframe) and FAA-H-8083-32B (AMT — Powerplant)**, with **AC 43.13-1B** for the installation values — all available in the **Hangar 101 Library**. Study the original chapters before the exam; where this summary and the handbooks differ, the handbooks govern.
