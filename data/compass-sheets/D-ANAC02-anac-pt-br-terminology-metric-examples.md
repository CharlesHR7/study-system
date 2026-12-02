# D-ANAC02 — ANAC PT-BR Terminology & Metric Worked Examples

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-ANAC02** (Layer 2 — technical extension, ANAC) |
| Extends | **Every ANAC-sealed Layer-1 sheet** (C01–C13, A01–A13, P01–P10, V01–V07) — this sheet adds the two layers those sheets deliberately did not duplicate for the Brazilian exam: the **official PT-BR terminology** in which the MMA exam is written, and the **metric (SI) twins** of the workbooks' worked examples and value anchors |
| Workbook anchor | **FAA-H-8083-30B** (General), **FAA-H-8083-31B** (Airframe, Vols. 1–2), **FAA-H-8083-32B** (Powerplant) — the same corpus the ANAC-sealed Layer-1 sheets rest on, re-read for its values, its worked examples and its conversion constants |
| Declared ANAC-side sources | **ANAC IS nº 141-007** — the MMA programme (conteúdo programático) whose subject and topic names are the official PT-BR register of the exam, as cited in the ANAC bank's own references; the **Básico course exercise text** (apostila de exercícios, professor's material) for PT-BR usage in the Básico module. These two sources attest *terminology and programme scope only* — no technical value in this sheet comes from them |
| Listing v2 anchors | §4.2: D-ANAC02 "ANAC PT-BR Terminology & Metric Worked Examples" · ANAC · **Class B** · "Terminologia oficial PT-BR via biblioteca de conceitos (§2.6) + gêmeos métricos dos exemplos trabalhados. Estende todas as fichas seladas ANAC." |
| Class / depth | Class B · L2 |
| Agency coverage (listing v2) | ANAC: **covered for the terminology-and-metric layer** demonstrated in §3 · FAA: no badge claimed (its values layer is D-FAA04) · TC: no badge claimed (D-TC02/D-TC03) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; no EASA badge is claimed, and no EASA depth is taught) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DANAC02-1 to F-DANAC02-6 in §6; one content dossier raised by the confrontation (D-DANAC02-C1) |

## 2. What this sheet is — and is not

The Layer-1 sheets teach the theory once, universally, in English. The ANAC MMA exam, however, is taken **in Portuguese, in metric units, under Brazilian programme names** — and that surface is itself examinable. A candidate who knows what a spar is but not that the exam calls it a **longarina**, who can work a displacement problem in cubic inches but not in **cm³**, who reads "0,025" with an English decimal point in his head, loses marks to the *register*, not to the theory. This sheet is that register, in two parts: the controlled EN → PT-BR terminology pairing (attested by the IS nº 141-007 programme names and by the ANAC bank's own usage), and the metric twins of the workbook worked examples — every twin computed from the workbook's own value with the workbook's own conversion constants, and every one of them confronted against the ANAC bank's keyed answers (confrontation report, this wave).

It is **not** a translation of the Layer-1 sheets: sheet production is English by the house law, and the translation phase comes later, after everything is produced and approved — this sheet teaches the *pairing*, in English, so the candidate recognises the PT-BR term when the exam uses it. It is **not** a second theory course: where a term or a number needs its theory, the unit names the Layer-1 sheet that teaches it and moves on. It is **not** a regulation sheet: numbers that are Brazilian law (idade mínima, nota mínima 7,0, prazos de habilitação) belong to the R-ANAC sheets and are not taught here. And it invents nothing: values the ANAC bank keys that have no home in the workbook corpus are flagged, not filled (§6, F-DANAC02-3), and one keyed band that contradicts the workbook is raised as a content dossier for the owner — not corrected here (F-DANAC02-2).

A note on how the ANAC exam states a number, because the exam exploits it: Brazilian technical writing uses the **decimal comma** (1013,25 hPa; 0,025 pol) and the **point as thousands separator** (12.000 N; 3.140 cm³) — exactly the reverse of the English convention. SI units lead (mm, cm³, N·m, kPa, °C), but the exam keeps imperial units where Brazilian shop practice does: weight & balance is worked in **pounds and inches** in the ANAC bank exactly as in the workbook, and propeller and engine data inherited from US manuals keep their imperial dress under PT-BR stems. Unit 1 teaches that reading discipline before any number appears.

> **Read the original.** This sheet is a study summary. The complete, authoritative technical texts are FAA-H-8083-30B, FAA-H-8083-31B and FAA-H-8083-32B, available in the Hangar 101 Library; the official exam programme is ANAC IS nº 141-007. Where this summary and the originals differ, the originals govern — always study the original chapters before the exam.

## 3. The corpus — the families and their state

| Family (source span) | State |
|---|---|
| Terminology — programme names (IS nº 141-007 topics, as cited in the bank) | **Demonstrated** — Unit 2 |
| Terminology — concept terms EN ↔ PT-BR (concept library §2.6; bank usage) | **Demonstrated** — Units 2–3 |
| Conversion constants & metric arithmetic (30B Ch. 3, Ch. 5) | **Demonstrated** — Units 4–5 |
| Physics values in SI (30B Ch. 5; 32B Ch. 2) | **Demonstrated** — Unit 6 |
| Measuring in metric (30B micrometer span; bank instruments) | **Demonstrated, one instrument-standard note** — Unit 7 (F-DANAC02-4) |
| Materials & hardware terms (30B Ch. 7) | **Demonstrated** — Unit 8 |
| Sheet-metal numbers in mm (31B Ch. 4) | **Demonstrated** — Unit 9 |
| Cable & design-philosophy values (31B Ch. 1, Ch. 2) | **Demonstrated, one orphan value** — Unit 10 (F-DANAC02-3) |
| Electrical values, ANAC register (30B Ch. 12; 31B Ch. 9) | **Demonstrated** — Unit 11 |
| Hydraulics & pneumatics in SI (31B Ch. 12) | **Demonstrated** — Unit 12 |
| Engine metric worked examples (32B Ch. 1, Ch. 2, Ch. 6) | **Demonstrated, one divergence dossier** — Unit 13 (F-DANAC02-2) |
| Propeller metric worked examples (32B Ch. 7) | **Demonstrated** — Unit 14 |
| Fluids & lubrication in metric (32B Ch. 6) | **Demonstrated** — Unit 15 |
| Radio & navigation values, ANAC register (31B Ch. 11) | **Demonstrated, three orphan values** — Unit 16 (F-DANAC02-3) |
| The digital layer (bank register; workbooks silent) | **Flagged gap, inherited** — Unit 17 (F-DANAC02-3) |

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-METRICTWIN** — a workbook value or worked example restated in SI by the workbook's own conversion constants (25,4 mm/pol · 3,785 L/gal · 0,4536 kg/lb · °C = (°F − 32) × 5/9); the twin is the same doctrine in the units the ANAC exam uses, never a new value. Concepts referenced without redefinition: CON-VALUEBAND and CON-WORKEDEXAMPLE (D-FAA04) and every concept of the Layer-1 sheets this one extends — each of which carries, from this sheet on, its attested PT-BR term as the concept library's Brazilian register.

## 4. Units

<details>
<summary><strong>Unit 1 — How the ANAC exam states a value: decimal comma, SI first, imperial where the practice is imperial</strong> — the reading discipline behind every number in this sheet.</summary>

- **The decimal comma is the value.** 1013,25 hPa is one thousand thirteen point two five; 12.000 N is twelve thousand newtons. Reading a Brazilian stem with English punctuation turns 1,5 (one and a half) into 15 and 3.140 cm³ into 3.14 — the exam's cheapest trap, and the bank is full of it (a 3.140 cm³ displacement, a 12.000 N force, a 4.000 lb·pol moment).
- **SI leads.** Lengths in mm and cm, volumes in cm³ and litres, force in N, pressure in kPa and hPa, torque in N·m, temperature in °C and K. The metric twins of Units 4–15 are the workbook's examples re-dressed in these units — same physics, same rounding discipline.
- **Imperial survives where the practice is imperial.** The ANAC bank works weight & balance in pounds and inches (a 4.000 lb·pol moment; a CG at 40 pol from the datum) exactly as 30B Ch. 6 does, and states a micrometer's spindle advance as 0,025 pol per revolution. A metric exam is not an all-metric exam: read the unit the stem prints, not the unit you expected.
- **"Cerca de" is part of the value.** Brazilian keys state approximations openly — *cerca de 120 °C*, *aproximadamente 2 V por célula*. As with the FAA's "approximately" (D-FAA04 Unit 1), a key quoting a rounded twin is quoting the doctrine, not inventing precision.
</details>

<details>
<summary><strong>Unit 2 — The programme names: the IS nº 141-007 register</strong> — the official PT-BR names of the exam's own subjects, as cited in the ANAC bank's references; the candidate meets these names on the exam paper before he meets any question.</summary>

- **Módulo Básico:** Matemática · Desenho Técnico · **Peso e Balanceamento** (weight & balance) · Combustíveis e Sistemas de Combustível · **Tubulações e Conexões** (tubing & fittings) · **Materiais de Aviação e Processos** · Física · **Eletricidade Básica** · Geradores e Motores Elétricos · Princípios da Inspeção · **Manuseio de Solo** (ground handling) · **Ferramentas Manuais e de Medições** · Aerodinâmica · **Regulamentação da Aviação Civil e da Profissão** (BAS.16 — its *numbers* are law and belong to R-ANAC01; its *name* belongs here).
- **Módulo Célula:** Estruturas · **Reparos em Estruturas Metálicas — Rebitagem** (riveting), **Formação e Conformação de Chapas** (sheet forming), **Fixadores Especiais e Parafusos Estruturais** · Sistemas Hidráulicos e Pneumáticos · Trens de Pouso · Proteção contra Gelo e Fogo.
- **Módulo GMP:** Motores (recíprocos e a reação) · **Sistemas de Admissão e de Escapamento** · Ignição — **Sincronização/Ponto de Ignição** (magneto timing) · Lubrificação · Hélices.
- **Módulo Aviônicos:** Eletricidade e Eletrônica · Instrumentos de Aeronaves — **Instrumentos Giroscópicos e Bússola** · **Sistemas de Comunicação e de Navegação** (VOR/ILS, ADF, DME e transponder/TCAS, radar meteorológico e ELT).
- The pairing rule of this sheet: the PT-BR name is the **exam's** name for the same subject the Layer-1 sheet teaches in English. Nothing is renamed; the register is added.
</details>

<details>
<summary><strong>Unit 3 — Concept terms EN ↔ PT-BR</strong> — the controlled pairing for the working vocabulary of the bank, attested by the bank's own stems and keys (the concept library's Brazilian register, §2.6).</summary>

- **Structures:** spar → **longarina** · rib → **nervura** · fuselage → **fuselagem** · stringer → **longarina auxiliar / reforçador** (bank usage: perfil/longarina contexts) · stress → **tensão** · shear → **cisalhamento** · riveting → **rebitagem** · edge distance → **distância de borda** · pitch (rivet spacing) → **passo** · bend allowance → **tolerância de dobra** · setback → **setback** (kept in English in the bank, glossed *raio interno + espessura*) · grip (bolt) → **grip** (kept; *parte lisa do parafuso*).
- **Hardware & materials:** self-locking nut → **porca autotravante** · fibre insert → **inserto de fibra (nylon)** · torque wrench → **torquímetro** · caliper → **paquímetro** · micrometer → **micrômetro**.
- **Powerplant:** thrust → **empuxo** · displacement → **cilindrada** · compression ratio → **razão (taxa) de compressão** · idle mixture → **mistura de marcha lenta** · idle cutoff → **corte de marcha lenta** · magneto timing → **sincronização do magneto** · E-gap → **E-gap** (kept) · propeller pitch → **passo da hélice** · slip → **escorregamento** · feather → **bandeira (embandeiramento)**.
- **Systems & avionics:** squawk → **código (squawk)** · slant range → **distância inclinada** · weight & balance → **peso e balanceamento** · datum → **plano de referência (datum)** · moment → **momento**.
- Terms the bank itself keeps in English (setback, grip, E-gap, squawk as a gloss) are taught as kept — the exam mixes registers, and recognising which terms travel untranslated is part of the terminology layer.
</details>

<details>
<summary><strong>Unit 4 — The conversion constants</strong> — 30B Ch. 3 and Ch. 5: the workbook's own factors, which are the ANAC Básico exam's first mathematics family (BAS-01).</summary>

- **1 pol = 25,4 mm** (exact). Worked pattern: 2,5 pol × 25,4 = **63,5 mm**; and back, 25,4 mm = 1 pol.
- **1 gal (US) = 3,785 L.** Worked pattern: fuel and oil quantities convert by this factor alone.
- **1 lb = 0,4536 kg.** Worked pattern: 100 lb ≈ **45,36 kg**.
- **Temperature:** °C = (°F − 32) × 5/9. Anchors the bank keys: **20 °C = 68 °F**; **0 °C ≈ 273 K** (273,15 exact; the key's rounding is the doctrine's rounding).
- Every metric twin in this sheet is one of these four operations applied to a workbook value — no other constant is introduced.
</details>

<details>
<summary><strong>Unit 5 — Metric arithmetic in exam dress</strong> — the BAS-01 worked family: the workbook's mathematics (30B Ch. 3) performed on metric givens.</summary>

- **Fractions, percent, powers and roots** are worked in the workbook's patterns with metric stems: a percentage of a quantity, a power of ten in unit prefixes (10³ = 1.000; 2⁴ = 16 states in the digital family, Unit 17), areas in mm² (120 mm × 80 mm = **9.600 mm²**), volumes in cm³.
- **The answer's dress is Brazilian:** results are keyed with the decimal comma and the thousands point — 9.600 mm², 3.140 cm³, 12.000 N. The arithmetic is the Layer-1 sheet C01's; this unit is the notation.
- **Rounding:** the bank keys *cerca de* values where the twin is irrational (a tip speed ≈ 251 m/s; a force ≈ 24,6 N) — carry one more digit than the key and round last, as in the FAA worked examples.
</details>

<details>
<summary><strong>Unit 6 — Physics values in SI</strong> — 30B Ch. 5 re-dressed: the physics anchors the ANAC Básico exam keys in metric.</summary>

- **Density of water: 1.000 kg/m³** — the metric twin of the workbook's verbatim "the density of water at 4 °C … is **62.4 lb/ft³**" (30B Ch. 5). Worked pattern: density = mass ÷ volume — 200 g ÷ 50 cm³ = **4 g/cm³**.
- **Standard pressure: 1013,25 hPa = 29,92 pol Hg** — the workbook's 29.92 inHg (30B Ch. 5) with its SI twin; the pair is keyed together in the bank, and either dress may appear.
- **Air is ≈ 78% nitrogen, 21% oxygen** by volume (32B, fuel-metering chapter; the inert 78% is why nitrogen does not burn in the cylinder).
- **The SI mechanics set, worked as the bank works it:** F = m × a (10 kg × 3 m/s² = **30 N**) · work = F × d (**500 J**) · power = work ÷ time (**60 W**) · torque = F × r (**5 N·m**) · pressure = F ÷ A (**400 Pa**) · v = d ÷ t (**5 m/s**) · a = Δv ÷ t (**5 m/s²**). One pattern each, metric givens — the imperial originals are P01/C01's theory and D-FAA04's Unit 3.
</details>

<details>
<summary><strong>Unit 7 — Measuring in metric</strong> — the instrument constants of BAS.13, and the one place the metric instrument is a different instrument, not a conversion (F-DANAC02-4).</summary>

- **The metric micrometer reads to 0,01 mm** — its thimble carries 50 divisions over a 0,5 mm pitch. This is **not** 0.001 in converted: it is the metric instrument family's own graduation, and the exam keys it as such (vernier/digital models to 0,001 mm).
- **The imperial micrometer's spindle advances 0,025 pol per revolution** — the workbook's own sentence: "(having made one revolution) has moved **0.025 inch**" (30B, Using a Micrometer). The ANAC bank keys this value in PT-BR dress (0,025 mm is a *distractor* pattern here — read which instrument the stem names).
- **Worked torque conversions:** a force of 80 N on a 0,25 m arm is **20 N·m** run backwards (20 N·m ÷ 0,25 m = **80 N**); **100 lbf·pol ≈ 8,33 lbf·pé** (÷ 12) — the bank works torque in both dresses, and the ÷12 / ×12 slip is its standard trap.
- **25,4 mm = 1 pol** is also a measuring value: a feeler, a drill, a station read in mm converts by Unit 4's constant and nothing else.
</details>

<details>
<summary><strong>Unit 8 — Materials & hardware terms and values</strong> — 30B Ch. 7 in the ANAC register (BAS.06).</summary>

- **The SAE steel code decodes the same in PT-BR:** SAE **1040** → the last two digits are hundredths of a percent of carbon — **≈ 0,40% de carbono** (30B Ch. 7). The bank keys the decode, not the alloy's name.
- **Porca autotravante com inserto de fibra (nylon):** the workbook's limit is **250 °F** (30B Ch. 7); the ANAC key is its metric twin, **cerca de 120 °C** (250 °F = 121,1 °C). Above it, the doctrine is the all-metal locknut — *porca autotravante totalmente metálica*.
- **AVGAS 100LL:** the **LL = Low Lead** — *baixo teor de chumbo* — is a terminology item wearing a number: 100 is the octane (lean rating), LL the lead content against the original 100. The fuel colours are C02's and D-FAA04 Unit 8's; the *designation decode* is this sheet's.
</details>

<details>
<summary><strong>Unit 9 — Sheet-metal numbers in mm</strong> — 31B Ch. 4 worked in metric (CEL.05): the same layout doctrine, millimetre givens.</summary>

- **Distância de borda = 2D** from the rivet centre (31B Ch. 4); **passo mínimo usual 3D** — for 1/8 pol rivets (D = 3,2 mm), 3D ≈ **9,6 mm**. The worked row example runs at a **passo nominal de 4D**: D = 4 mm, row of 180 mm, edges 2 × 2D = 16 mm → 164 mm remain → **10 intervalos completos, 11 rebites**, passo real ajustado ≈ **16,4 mm**. Twelve rivets would need 192 mm — the count is a fit check, not a division.
- **Formed head: 1,5D diameter × ≈ 0,5D height; protrusion (shop head) 1,5D** — dimensionless ratios, identical in both unit systems (31B Ch. 4); only the D is metric.
- **Tolerância de dobra (bend allowance)** with K = 0,5: neutral radius = R + K × t; the bank's worked example (R = 5 mm, t = 1,6 mm, 90°) runs raio neutro **5,8 mm** → BA ≈ **9,1 mm**. **Setback = R + t** at 90° (31B Ch. 4) — the term stays English (Unit 3), the arithmetic is metric.
- **Área líquida:** a patch or section in mm multiplies straight (120 × 80 = **9.600 mm²**) — Unit 5's notation on Ch. 4's geometry.
</details>

<details>
<summary><strong>Unit 10 — Cable & design values</strong> — 31B Ch. 2 (cables) and Ch. 1 (design philosophy): the dimensionless values travel unchanged; one ANAC value has no workbook home and is flagged, not taught (F-DANAC02-3).</summary>

- **Cabo 7×19:** seven strands of nineteen wires — *sete pernas de dezenove fios* — the extra-flexible construction of control runs (31B Ch. 2, Figure 2-65). The designation is a count, not a size, in both languages.
- **Stress concentration at a hole** is workbook doctrine in words: a hole concentrates stress at its edges and starts fatigue cracks (31B Ch. 1). The bank keys the magnitude as *cerca de 3 vezes* the mean stress on the net section — the standard elasticity factor for a circular hole; the workbook prints the mechanism, not the numeral (confrontation OBS-4).
- **The design safety factor 1,5** (limit → ultimate, with the 3-second ultimate hold) is certification doctrine the ANAC bank keys — but the numeral is **not printed in the AMT workbooks** (full-text search, this wave). It is recorded SEM LASTRO in the confrontation and registered for the enrichment phase; this sheet does not teach it as workbook content. The philosophy it quantifies — fail-safe vs safe-life — is D-TC03's and C13's.
</details>

<details>
<summary><strong>Unit 11 — Electrical values in the ANAC register</strong> — 30B Ch. 12 and 31B Ch. 9 values as the Básico and Célula exams key them (BAS.10, CEL.10).</summary>

- **400 Hz** is the aircraft AC standard — and its period is a worked value: T = 1 ÷ 400 = **0,0025 s**. The bank keys both dresses.
- **A 24 V lead-acid battery is 12 células de ≈ 2 V em série** — the workbook's "approximately 2 volts" per cell (30B Ch. 12) in series arithmetic; capacity in series stays the single-string capacity (24 V / 20 Ah from two 12 V / 20 Ah in series — AVI.05's worked dress).
- **RMS from peak:** V_rms = 0,707 × V_pico — 140 V de pico → **99 V eficazes**. The 0,707 factor is the workbook's sine doctrine; the PT-BR names are *valor eficaz* (RMS) and *valor de pico*.
- **The cell-and-bus worked set:** 40 Ah ÷ 20 A = **2 h** · 0,5 Ω × 10 A = **5 V** · 28 V × 15 A = **420 W** · 28 V × 60 A = **1.680 W** · 28 V ÷ 7 Ω = **4 A** · 28 V × 20 A = **560 W** · autonomia 40 Ah ÷ 8 A = **5 h**. Ohm's law and the power law with ANAC givens — the theory is V01/A10's, the dress is this sheet's.
- **The silicon diode drops ≈ 0,7 V** — verbatim in both workbooks ("forward biased at about **0.65 to 0.7 volts**", 30B; "approximately **0.7 volts**", 31B) — the avionics register's most borrowed Básico value.
</details>

<details>
<summary><strong>Unit 12 — Hydraulics & pneumatics in SI</strong> — 31B Ch. 12 under Pascal, worked in kPa, N and cm² (CEL.13, CEL.14).</summary>

- **P = F ÷ A in SI dress:** 200 N over 0,002 m² = **100 kPa**; inverted, 10 MPa × 0,0012 m² = **12.000 N**.
- **Area dress:** 0,003 m² = **30 cm²**; a displaced volume of **600 cm³** is the same law's third dress. The cm² ↔ m² factor (10⁴) is the family's standard slip — the bank keys it deliberately.
- **Differential pressure:** ΔP = 75 − 25 = **50 kPa** across a filter or a valve — subtraction in the unit the gauge prints.
- The theory (Pascal, accumulators, actuators) is C10's; this unit is only the SI arithmetic the Célula exam performs on it.
</details>

<details>
<summary><strong>Unit 13 — Engine metric worked examples</strong> — 32B Ch. 1 and Ch. 2 with centimetre givens (GMP.02): displacement, ratio, power — and the one divergence this wave raises as a dossier.</summary>

- **Cilindrada (displacement):** V = 0,7854 × D² × curso × nº de cilindros — the workbook's 0.7854 constant (D-FAA04 Unit 2) on metric givens: a worked bank example runs **785 cm³** (one cylinder family) and **3.140 cm³** (the full engine). The constant does not change with the units; only D and the stroke arrive in cm.
- **Razão de compressão:** (cilindrada unitária + volume da câmara) ÷ volume da câmara — keyed **11:1** and **10:1** in the bank's pair of examples; a ratio is dimensionless and travels unchanged.
- **Potência pelo PLANK métrico:** the workbook's PLANK divides by 33.000 because 1 hp = 33.000 ft·lb/min (30B Ch. 5). In SI dress the same physics is the Prony form **P (cv) = T (kgf·m) × n (rpm) ÷ 716** — the constant is 33.000's metric twin (1 cv = 75 kgf·m/s), derived, not new (the bank's own stems print the formula); the bank's worked example keys **≈ 140 cv**, and a torque example keys **53 kgf·m**. Architecture counts travel too: **720°** of crank rotation per four-stroke cycle, **360°** per two-stroke cycle, **7.200** power strokes per minute in the bank's counting example.
- **The idle-mixture check — read the dossier.** The workbook prints the check value as "a rise of **25–50 rpm** as the mixture control is moved to the idle cutoff position" (32B Ch. 2). The ANAC bank keys *cerca de 10 a 50 RPM* — a band that matches neither this passage nor the operation chapter's second register (10–20 rpm, 32B Ch. 10). This sheet teaches the workbook's Ch. 2 value; the keyed band is raised as **content dossier D-DANAC02-C1** for the owner's decision (F-DANAC02-2) and is not harmonised here.
</details>

<details>
<summary><strong>Unit 14 — Propeller metric worked examples</strong> — 32B Ch. 7 with metre and m/s givens (GMP.08).</summary>

- **Passo geométrico:** GP = 2π × r × tan β — the bank's example (r = 0,75 m, β = 20°) runs **≈ 1,72 m**; the **passo efetivo** is smaller by the **escorregamento (slip)** — keyed **0,30 m** in the paired example.
- **Velocidade da ponta:** v = π × D × n — D = 2,0 m at 2.400 rpm gives **≈ 251 m/s**; the **passo efetivo** example runs the advance form instead: 60 m/s ÷ 25 rps = **2,4 m** per revolution.
- **Reduction arithmetic:** 33.000 ÷ 15 = **2.200 rpm** at the propeller shaft; a vibration example keys F = m × e × ω² ≈ **24,6 N**.
- **Bandeira (feather):** the blade angle at feather is **≈ 90°** against the workbook table's **85–90°** band (32B Ch. 7) — a band-edge key, read by D-FAA04 Unit 1's discipline.
</details>

<details>
<summary><strong>Unit 15 — Fluids & lubrication in metric</strong> — 32B Ch. 6 worked in litres and centistokes (GMP.07).</summary>

- **Viscosidade cinemática:** ν = μ ÷ ρ — 0,09 Pa·s ÷ 900 kg/m³ = **100 cSt**. The cSt is the mm²/s in work clothes; the division is the doctrine.
- **Flow and consumption:** a pump example keys **19,44 L/min**; a consumption example keys **2,8 L** over its stated endurance; a heat-flux example keys **200 kW/m²**. Litres and minutes are the GMP exam's native dress for the workbook's gallon-and-hour families.
</details>

<details>
<summary><strong>Unit 16 — Radio & navigation values in the ANAC register</strong> — 31B Ch. 11's frequency card and system values as the Aviônicos exam keys them (CEL.12, AVI.06); three keyed values have no workbook home and are flagged, not taught (F-DANAC02-3).</summary>

- **The VHF comm band: 118,000–136,975 MHz** (31B Ch. 11 frequency chart) — and its European division: "such as in Europe where **8.33 kilohertz** separate each channel" (31B Ch. 11) — the bank keys the 8,33 kHz spacing and the reason (more channels) in the workbook's own words.
- **NDB: 190 kHz a 535 kHz** — verbatim: the ground signal is transmitted "in the **190 kHz to 535 kHz** range" (31B Ch. 11, ADF section). The receiver-allocation table's wider ADF register is a different row of the same chart — read which the stem asks.
- **Marker tones: OM 400 Hz · MM 1.300 Hz · IM 3.000 Hz** — the inner marker "transmits a signal modulated with **3000 Hz** in a series of dots only" (31B Ch. 11); the middle marker's 1.300 Hz is dots and dashes. The bank keys all three tones; the workbook prints all three.
- **VOT check:** "Most VOTs require tuning **108.0 MHz** … centering the CDI. The OBS should indicate **0° showing FROM** or **180° when showing TO**" (31B Ch. 11) — the bank's key is this passage in PT-BR.
- **LOC 108,10–111,95 MHz with paired UHF glideslope; DME 960–1215 MHz** — the chart register; the chapter text's 962–1213 MHz is the same band in the text register (two-register note, confrontation OBS-2 — the precedent is V02's F-3).
- **Mode C reports altitude in increments of 100 feet** — "Increments of **100 feet** are usually reported" (31B Ch. 11, altitude encoders). **ELT: 406 MHz** digital with **121,5 MHz** homing (31B Ch. 11). **GPS:** three satellites give the two-dimensional fix; "the distance to a **fourth satellite**, the altitude" (31B Ch. 11) — the bank keys *4 satélites* for the 3D solution.
- **Radio altimeter:** the chapter's value is the **4,3 GHz** centre; the bank keys the **4,2–4,4 GHz** band that contains it (confrontation OBS-3; the precedent is wave 37's OBS-2).
- **Not taught here (no workbook home):** the CDI's *2° per dot*, the Mode S *24-bit* address width, and the *AIRAC 28-day* cycle — all three are keyed by the bank, none is printed in 31B Ch. 11's text (full-text search, this wave). Recorded SEM LASTRO in the confrontation; the systems' theory is V04/V05's.
</details>

<details>
<summary><strong>Unit 17 — The digital layer in PT-BR dress</strong> — the Aviônicos bank's number-system and data-bus families (AVI.03): worked conversions whose arithmetic is exact, over a standing corpus gap.</summary>

- **Binary ↔ decimal is a worked example, not a value:** 1010₂ = **10** · 1100₂ = **12** · 10001₂ = **17** · 1111₂ = **15** · decimal 20 = **10100₂** · 2⁴ = **16 estados** · a 1 MHz clock divided by 2 gives **500 kHz**. Memory sizes are powers of two keyed whole: **1.024 · 4.096 · 256 · 65.536**. Every key in the family recomputes exactly (confrontation, this wave).
- **ADC resolution is a worked example:** full scale ÷ 2ⁿ — 5 V ÷ 256 = **19,53 mV** (8 bits) · 5 V ÷ 1.024 = **4,88 mV** (10 bits) · 10 V ÷ 4.096 = **2,44 mV** (12 bits).
- **The gap, stated plainly:** number systems are **absent from the FAA workbooks** — the flag is inherited from D-TC02 (F-DTC02-2), where the same family was registered for the TC-depth perimeter. The conversions above are mathematically exact and are taught here as *method*; they carry no workbook citation because none exists, and the enrichment phase (§9) is where a named source for this family is to be imported.
- **ARINC 429 is named, not taught, by the corpus:** the designation appears once in a 31B table and ARINC 629 appears as figure labels, but the **32-bit word, 8-bit label and 12,5/100 kbit/s rates** the bank keys are printed nowhere in the three workbooks (full-text search, this wave) — recorded SEM LASTRO (F-DANAC02-3), with the data-bus theory's home still V04's flag F-2 (wave 38).
</details>

<details>
<summary><strong>Unit 18 — Exam traps of the ANAC register</strong> — the patterns the confronted bank actually uses; every trap below is a real distractor family from this wave's perimeter.</summary>

- **Punctuation swaps:** 1,5 read as 15; 3.140 read as 3,14; 0,025 pol answered as 0,025 mm (Unit 7's micrometer pair is the bank's favourite).
- **Twin confusion:** 250 °F answered where 120 °C is keyed (and back); 62,4 lb/ft³ offered against 1.000 kg/m³; 29,92 pol Hg against 1013,25 hPa — the stem's unit decides, and the distractor is always the other dress.
- **Band edges:** feather at 90° against the 85–90° table band; a hydrometer or pressure band quoted at the wrong edge (CON-VALUEBAND discipline).
- **Imperial inside the metric exam:** W&B moments in lb·pol and a CG in polegadas inside PT-BR stems — converting them "to metric" invents a question the exam did not ask.
- **Prefix slips:** cm² ↔ m² (×10⁴), kPa ↔ Pa (×10³), cSt as mm²/s — one zero is the whole question.
- **Terminology near-misses:** *passo* is rivet pitch, propeller pitch and thread pitch — the stem's system names which; *tolerância de dobra* (bend allowance) against *setback*; *distância inclinada* (slant range) against horizontal distance overhead the DME station (the bank's worked anchor: at 6.000 ft ≈ 1 NM of altitude, the DME reads ≈ **1 NM** with near-zero horizontal distance).
</details>

## 5. Source map

| Unit(s) | Source (document + chapter + section/paragraph) |
|---|---|
| 1 | The confronted bank itself (notation register); conversion dress per 30B Ch. 3 |
| 2 | ANAC IS nº 141-007 — programme subject/topic names as cited in the ANAC bank's references (BAS/CEL/GMP/AVI topic locators); Básico course exercise text, chapter map |
| 3 | The ANAC bank's stems and keys (attested usage); concept library §2.6 pairings |
| 4, 5 | FAA-H-8083-30B Ch. 3 (mathematics, conversion factors) · Ch. 5 (physics constants) |
| 6 | FAA-H-8083-30B Ch. 5 (density of water 62.4 lb/ft³ at 4 °C; standard pressure 29.92 inHg) · FAA-H-8083-32B Ch. 2 (air ≈78% nitrogen, fuel-metering span) |
| 7 | FAA-H-8083-30B, Using a Micrometer ("having made one revolution) has moved 0.025 inch"); metric micrometer graduation as keyed in the bank (instrument standard — F-DANAC02-4) |
| 8 | FAA-H-8083-30B Ch. 7 (SAE steel code; fibre-insert nut limit 250 °F) · Ch. 1 (fuel designations, via C02) |
| 9 | FAA-H-8083-31B Ch. 4 (edge distance, formed head, protrusion, bend allowance & setback passages) |
| 10 | FAA-H-8083-31B Ch. 2 (cable construction, Figure 2-65) · Ch. 1 (stress-concentration passages) |
| 11 | FAA-H-8083-30B Ch. 12 (cells ≈2 V, AC theory, diode 0.65–0.7 V) · FAA-H-8083-31B Ch. 9 (installation values) · Ch. 11 (diode ≈0.7 V) |
| 12 | FAA-H-8083-31B Ch. 12 (hydraulics & pneumatics) |
| 13 | FAA-H-8083-32B Ch. 1 (displacement, PLANK, architecture) · Ch. 2 (idle-mixture check: "rise of 25–50 rpm") · Ch. 10 (second register: 10–20 rpm rise — see F-DANAC02-2) · FAA-H-8083-30B Ch. 5 (1 hp = 33,000 ft-lb/min; metric twin constant derived) |
| 14 | FAA-H-8083-32B Ch. 7 (propeller geometry, feather band 85–90°) |
| 15 | FAA-H-8083-32B Ch. 6 (lubrication) |
| 16 | FAA-H-8083-31B Ch. 11 (frequency chart; 8.33 kHz Europe passage; ADF 190–535 kHz passage; marker-beacon passages; VOT passage; altitude-encoder passage "increments of 100 feet"; GPS passages) |
| 17 | The confronted bank itself (worked conversions, recomputed); corpus gap per F-DTC02-2 (wave 45) and V04 F-2 (wave 38) |
| 18 | The confronted bank itself (confrontation report, this wave) |

## 6. Coverage & fidelity flags

- **F-DANAC02-1 — Anchor sets all draft.** Every ANAC bank file confronted in this wave carries draft status, and the `sheetIds` field is absent from 100% of the bank's items (the programme's structural finding, recorded identically for the FAA bank in wave 47). Verdicts here are documentary, not publication claims.
- **F-DANAC02-2 — The idle-rise divergence (DIVERGE ×1 → content dossier D-DANAC02-C1).** ANAC-GMP-04-047 keys the idle-cutoff check rise as *cerca de 10 a 50 RPM*. The workbook prints two registers, neither of them that band: the adjustment procedure's "a rise of **25–50 rpm** as the mixture control is moved to the idle cutoff position" (32B Ch. 2) and the operation chapter's "10- to 20-rpm rise after idle cutoff" / "(usually 20 rpm)" (32B Ch. 10). The keyed band is the union of the two registers and matches neither. Raised as a content dossier for the owner (confrontation §3); this sheet teaches the Ch. 2 value and does not harmonise the bank.
- **F-DANAC02-3 — Seven keyed values with no workbook home (SEM LASTRO ×7).** Confirmed by full-text search of the three workbooks (and AC 43.13-1B where relevant) before any SEM LASTRO was recorded: the design safety factor **1,5** with its 3-second ultimate hold (CEL-02-058 — certification doctrine, FAR/RBAC 23/25 register); the carburettor-ice favourable band **−7 °C a +21 °C** (GMP-03-029 — the workbooks teach icing classes and mechanism, no temperature band; the band is the FAA advisory/PHAK teaching, and the project's own Lista A verification rejected a stronger ~38 °C ceiling claim while this item asks only the *most favourable* band — no contradiction, no home); **ARINC 429** word structure and rates ×2 (AVI-03-053/054 — the designation is named once in a 31B table; the doctrine is absent); the CDI **2° per dot** (AVI-06-022); the Mode S **24-bit** address width (AVI-06-040 — the chapter teaches the unique pre-assigned code, not its width); the **AIRAC 28-day** cycle (AVI-06-045 — precedent AV-252-001, wave 39). All seven are registered as candidates for named imported sources in the §9 enrichment phase. Disposition differs from the AME/FAA pattern for a structural reason: the ANAC bank's references are **programme anchors** (IS nº 141-007 topic + RBAC), not content attributions — there is no false workbook reference to remove, so the proposed routine action is the `sheetIds` leg with the SEM LASTRO state recorded in the confrontation report (D-ANAC02-02), and nothing else.
- **F-DANAC02-4 — The metric micrometer is a different instrument standard.** BAS-13-002 keys 0,01 mm as the metric micrometer's typical precision. That is not a conversion of the workbook's 0.001 in instrument — it is the metric family's own graduation. CONFERE as an instrument-standard counterpart, taught as such in Unit 7; recorded so no future editor "corrects" it into a conversion.
- **F-DANAC02-5 — Two-register values.** DME band: chart 960–1215 MHz vs chapter text 962–1213 MHz (the bank follows the chart; precedent V02 F-3). Idle rise: the two registers of F-DANAC02-2. Specific gravity's two registers (D-FAA04-3) govern the FAA bank; no ANAC item in this perimeter keys the hydrometer band. Recorded, not harmonised.
- **F-DANAC02-6 — Terminology attestation is corpus-bounded.** The PT-BR pairings of Units 2–3 are attested by the IS nº 141-007 programme names and by the ANAC bank's own usage — the two ANAC-side sources declared in §1. ANAC publishes no bilingual glossary in the local corpus; a fuller official terminology source is an enrichment-phase candidate, and no term in this sheet is attested beyond what those two sources print.
- **N-DANAC02-1 — Boundaries.** Theory: the Layer-1 sheets (this sheet never re-teaches it). Regulation numbers (Lei nº 7.565/1986, idade mínima, nota 7,0, prazos RBAC 65, regras RBAC 43/145, ELT test window): routed to R-ANAC01/R-ANAC02, assessed without verdict in the confrontation. The remaining ANAC bank items (no digit in the key) confront in the ANAC bank's own later phase per listing §9 — this wave's perimeter is the terminology-and-metric slice only. Translation of the sheets into PT-BR is a later phase by the owner's law; this sheet is English and teaches pairings. EASA: blocked — nothing in this sheet claims or implies Part-66 depth.

## 7. Read the original

This sheet is a study summary of the terminology and metric layer of the ANAC MMA exam. The complete, authoritative technical texts are **FAA-H-8083-30B (AMT — General), FAA-H-8083-31B (AMT — Airframe) and FAA-H-8083-32B (AMT — Powerplant)**, and the official exam programme is **ANAC IS nº 141-007** — the workbooks are available in the **Hangar 101 Library**. Study the original chapters before the exam; where this summary and the originals differ, the originals govern.
