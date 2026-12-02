# D-ANAC04 — ANAC Célula Subject Split

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-ANAC04** (Layer 3 — assessment delta, ANAC) |
| The delta is | **Four workshop trades — fabric covering, painting, welding and composites — are separate examinable subjects inside Célula**, each with its own booklet and its own pass verdict: **Entelagem (CEL.03), Pintura e Acabamento (CEL.04), Soldagem (CEL.06) and Compostos (CEL.07)**, 125 items in 15 topics. Where the universal core teaches the four trades as four Layer-1 sheets (A03–A06) and the other agencies fold them into a broader airframe paper, ANAC chunks them into standalone subjects — a candidate passes or fails each trade on its own |
| Workbook anchor | This is a placement sheet, not a theory sheet. Its anchors are: the **live ANAC bank itself** (the CEL module's 500 items in `data/anac-cel/`, swept programmatically in this wave, with the four subject files read item by item — placement, topic lists, difficulty, digit-keyed keys, references, sheetIds); the **listing v2 §4.1 curriculum anchors** mapping each CEL section to its Layer-1 home; and the **Layer-1 confrontation reports** of waves 14–17, where the four trades' theory was confronted workbook-first against FAA-H-8083-31B. The theory lives in A03–A06; the architecture and booklet format are D-ANAC01; the rating distribution is D-ANAC03. The IS documents are **not in the house corpus** (flag F-DANAC04-1, inherited) — split claims here are stated from the bank's own metadata, not quoted from the IS text |
| Listing v2 anchors | §4.3: D-ANAC04 "ANAC Célula Subject Split" · ANAC · **Class D** — "Entelagem, pintura, soldagem e compósitos como matérias separadas avaliáveis (chunking de A03–A06)" |
| Class / depth | Class D · the depth is the chunking itself, stated exactly: which trades ANAC isolates, how each subject is stocked and topic'd, what register each examines in, and where the split does **not** reach (wood) |
| Agency coverage (listing v2) | ANAC: covered — the whole sheet is the ANAC Célula split · TC: no badge claimed (in the TC system the four trades sit as topic sets 17.0/18.0 and neighbours *inside* the single Airframe exam — the contrast, not a claim) · FAA: no badge claimed (the FAA folds the same trades into AMA's Metallic/Non-Metallic areas — D-FAA03) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DANAC04-1 to F-DANAC04-5 in §6; no content dossier in the companion confrontation |

## 2. What this sheet is — and is not

D-ANAC01 drew the architecture: Célula examined in per-subject booklets, each passed separately at nota 7. D-ANAC03 read the module's distribution. This sheet zooms into one corner of that map and asks the chunking question — **where does ANAC cut the airframe trades into subjects?** The sharpest cut is here. Fabric covering, painting and finishing, welding, and advanced composites are four distinct crafts in the workshop, and ANAC examines them as four distinct subjects: CEL.03, CEL.04, CEL.06, CEL.07. None of them can borrow strength from the others, or from the big structures subjects around them: under the booklet rule, a failed Entelagem caderno is a failed subject even for a candidate who tops Reparos em Estruturas Metálicas. The four subjects total 125 items — a quarter of the Célula module — stocked at 15 topics, and they carry **not one numeric key between them**: the split isolates the four purely procedural trades of the module.

This sheet is **not** the theory of the four trades (A03 teaches fabric and dope, A04 composites, A05 welding, A06 painting — once, universally), **not** the architecture (D-ANAC01), **not** the distribution (D-ANAC03), **not** the metal-repair subject (CEL.05 is A02's chunk, the module's largest subject, and belongs to the distribution sheet's map), and **not** a substitute for ANAC's own programme (§6, F-DANAC04-1).

> **Read the original.** This sheet is a study summary of a subject split. The authoritative sources are ANAC's **IS nº 141-007** (the MMA course programme, subject by subject) and **IS nº 00-003** (the theoretical-exam frame), under **RBAC 65** — available through ANAC and referenced from the Hangar 101 Library. The trades' theory is in **FAA-H-8083-31B** (Ch. 3 and Ch. 6 for fabric, Ch. 7 for composites, Ch. 5 for welding, Ch. 8 for painting), also in the Library. Where this summary and the official documents differ, the official documents govern.

## 3. The split map — subject by subject

Bank census, this wave's sweep (CEL placement re-verified 500/500; the four files read item by item):

| Subject | Items | Topics | Items / topic | Digit-keyed | Layer-1 home (workbook) |
|---|---|---|---|---|---|
| **CEL.03 Entelagem** | 15 | 3 | 5.0 | 0 | A03 — 31B Ch. 6 + Ch. 3 |
| **CEL.04 Revestimento, Pintura e Acabamento** | 35 | 4 | 8.75 | 0 | A06 — 31B Ch. 8 |
| **CEL.06 Soldagem em Aeronaves** | 35 | 4 | 8.75 | 0 | A05 — 31B Ch. 5 (+ AC Ch. 4 §§5–6) |
| **CEL.07 Materiais Compostos Avançados** | 40 | 4 | 10.0 | 0 | A04 — 31B Ch. 7 (+ AC Ch. 3) |
| **The four split subjects** | **125** | **15** | 8.3 | **0** | A03–A06 |

The split's defining properties, stated once here and proven unit by unit below:

- **Each trade is a verdict, not a topic.** Under CON-BOOKLETPASS (D-ANAC01), every subject is one 20-question booklet passed at nota ≥ 7.0 with no compensation from other subjects. Chunking a trade into a subject therefore changes its examination status: fabric, painting, welding and composites are each a pass/fail gate of the Célula rating. This is **CON-TRADEBOOKLET** (§3, concepts).
- **The four are the module's zero-calculation block.** CEL's 26 digit-keyed items live entirely in the other ten subjects (repair mathematics in CEL.05 above all). The split subjects examine materials, process, inspection and safety — identification and procedure, never derivation.
- **The chunking is not uniform.** Compostos is stocked like a core subject (40 items, 10.0/topic); Pintura and Soldagem sit at the module's middle density (35, 8.75/topic); Entelagem is the thinnest subject in the entire ANAC bank (15 items, 5.0/topic) — and the only one whose live stock cannot fill its own 20-question booklet (Unit 3, flag F-DANAC04-2).

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-TRADEBOOKLET** — a single workshop trade isolated as a standalone examinable subject with its own booklet and its own pass verdict, in a system whose other agencies examine the same trade as topics inside a broader airframe paper; the isolation makes the trade non-compensable — strength in neighbouring subjects cannot carry it, and its failure cannot be diluted by them. Concepts referenced without redefinition: **CON-BOOKLETPASS** and **CON-COMMONBASE** (D-ANAC01), **CON-SURVEYDEPTH** (D-ANAC03), **CON-EMBEDDEDAVIONICS** (D-FAA03 — the FAA's folding arrangement, the mirror image of this chunking).

## 4. Units

<details>
<summary><strong>Unit 1 — The cut: four trades, four subjects</strong> — where ANAC draws the lines inside Célula.</summary>

- Célula's 14 subjects cut the airframe by *system and trade*: structures and flight controls (CEL.02), metal repair (CEL.05), assembly (CEL.08), protection (CEL.09), the avionics overview block (CEL.10–12), hydraulics/landing gear (CEL.13), pneumatics/cabin (CEL.14) — and, between them, the four workshop trades of this sheet. The cut follows the craftsman's bench, not the aircraft system: covering, coating, joining by fusion, and laminating are four different hands.
- The chunk boundaries are clean in the bank: each of the four files' topics stays inside its own trade (verified topic by topic in the companion confrontation) — no painting topic hides in Soldagem, no composite topic in Entelagem. The subjects are separable because the trades are.
- The contrast that defines the delta: in the TC bank the same content sits as Airframe topic sets (17.0/18.0 and neighbours) *inside* one Airframe exam, where a weak fabric topic can be carried by a strong structures performance; in the FAA bank it folds into AMA.I/II. Only ANAC gives each trade its own verdict.
</details>

<details>
<summary><strong>Unit 2 — Entelagem (CEL.03): the fabric subject</strong> — 15 items, 3 topics, home A03.</summary>

- The subject is the covering trade whole: **Tecidos e materiais de revestimento** (×5 — polyester synthetics against cotton and linen, the modern material's rot-free durability) · **Aplicação, costura e dopagem** (×5 — application, stitching and the dope that tautens and seals) · **Inspeção e reparo de entelagem** (×5). Dope lives here, inside the covering process — the split puts the finishing material with the trade that applies it, not with Pintura.
- Its Layer-1 home is A03, whose workbook span is 31B Ch. 6 (wood structure) + Ch. 3 (fabric covering): the CEL subject takes the Ch. 3 half of that span. The theory was confronted in wave 14 (53/1/0, the one DIVERGE a reference locator, since applied).
- Stocking is the subject's anomaly: 15 items at 5.0 per topic is the thinnest preparation stock of any ANAC subject (Unit 9 treats the booklet consequence). A candidate prepares this booklet from the smallest pool in the licence.
</details>

<details>
<summary><strong>Unit 3 — The booklet that outnumbers its stock</strong> — CEL.03 against the 20-question rule.</summary>

- The booklet rule is uniform across the licence (D-ANAC01): 20 questions per subject, nota ≥ 7.0 — 14 correct of 20. CEL.03's live stock is **15 items**: the subject's entire preparation pool is five items smaller than one sitting of its own booklet.
- Stated with the discipline the data imposes: this wave verified the stock (15 live items, 3 topics, 5 each) and the rule (the module metadata's exam frame, concordant in all four modules since wave 54). How the app's draw handles a booklet larger than its pool — repetition, or a shorter draw — is **outside this wave's verified perimeter** (flag F-DANAC04-2, inherited F-DANAC01-3); the sheet records the arithmetic and claims nothing about the mechanism.
- The study consequence stands regardless of mechanism: Entelagem is the one Célula subject where a candidate can plausibly meet the *entire* stock in preparation — and where the exam's margin (14 of 20) is judged against the shallowest pool in the bank.
</details>

<details>
<summary><strong>Unit 4 — Pintura e Acabamento (CEL.04): the coating subject</strong> — 35 items, 4 topics, home A06.</summary>

- The subject runs the coating workflow end to end: **Preparação de superfície e primers** (×10) · **Tintas e métodos de aplicação** (×10) · **Acabamento, identificação e marcações** (×8) · **Segurança e defeitos de pintura** (×7). Identification and markings sit inside the painting subject — the finish *is* the aircraft's visible identity layer, and ANAC examines it with the trade that applies it.
- Its home is A06 (31B Ch. 8, painting and finishing of metal structures), confronted in wave 17 at 15/0/0. Note the boundary the split draws against Entelagem: dope — a coating — is examined in CEL.03 as part of covering, while paint systems are CEL.04; the same hand movement (applying a finish) is examined in two subjects according to the substrate's trade.
- At 35 items and 8.75 per topic the subject is stocked at the module's middle density, with zero numeric keys: products, process order, defects and safety.
</details>

<details>
<summary><strong>Unit 5 — Soldagem (CEL.06): the fusion subject</strong> — 35 items, 4 topics, home A05.</summary>

- The subject covers both fusion families and their judgement: **Solda oxiacetilênica** (×10) · **Solda elétrica/TIG** (×9) · **Inspeção de soldas e defeitos** (×10) · **Segurança e materiais soldáveis/não soldáveis** (×6). The weldability boundary — which aircraft materials may and may not be welded — is examined as its own topic: in a standalone subject, knowing where the trade *stops* is part of the trade.
- Its home is A05 (31B Ch. 5 + AC 43.13-1B Ch. 4 §§5–6, welding and tubular structures), confronted in wave 16 at 35/0/0 — one of the programme's zero-divergence waves.
- Boundary with the structures subjects: tubular-structure *repair* judgement leans on CEL.05/CEL.02, but the welding process itself — flame, arc, defect recognition — is examined only here. The split separates the joining process from the structure it joins.
</details>

<details>
<summary><strong>Unit 6 — Compostos (CEL.07): the laminate subject</strong> — 40 items, 4 topics, home A04.</summary>

- The subject is the composites trade in full: **Fibras e matrizes** (vidro, carbono, aramida) (×11) · **Estruturas sanduíche e honeycomb** (×9) · **Processos de laminação e cura** (×10) · **Inspeção e reparos em compostos** (×10). Materials, architecture, process and repair — the only split subject whose topic list spans the whole life of its material.
- Its home is A04 (31B Ch. 7 + AC Ch. 3), confronted in wave 15 at 45/0/0. At 40 items and 10.0 per topic, Compostos is stocked at GMP-like density — the deepest of the four split subjects, matching its position as the newest and least workshop-traditional of the four trades.
- The subject's title carries "Avançados" (Materiais Compostos Avançados): the bank's own naming marks this as the modern-materials subject, against Entelagem's legacy craft at the other end of the split — the two ends of the airframe-covering century, each with its own booklet.
</details>

<details>
<summary><strong>Unit 7 — The split that stops at wood</strong> — the boundary of the chunking.</summary>

- A03's universal scope is *wood, fabric, dope*: the workbook span pairs 31B Ch. 6 (wood structure) with Ch. 3 (fabric covering). The ANAC split takes only the fabric half. A word-level sweep of all 500 CEL items finds **no wood subject and no wood topic anywhere in Célula** — CEL.02's six topics (construction types, wings and empennage, fuselage and nacelles, control surfaces, cables and pulleys, structural loads) carry no wood topic.
- The only genuine wood content inside the split is a single item, ANAC-CEL-03-007, which meets wood as the *substrate* — the structure over which fabric is applied — inside Entelagem's application topic. Wood is present as fabric's foundation, absent as a subject.
- Stated as the fidelity law requires (flag F-DANAC04-3): the split maps to A03's fabric/dope span, and this sheet does **not** invent an ANAC home for wood structure. Whether the IS programme places wood inside another module is a question for the IS text, which is outside the corpus — the bank's evidence is what it is: no booklet examines it.
</details>

<details>
<summary><strong>Unit 8 — Zero calculation: the register of the four trades</strong> — what kind of exam the split creates.</summary>

- Across the 125 items of the four subjects there is **not one digit-keyed key** (companion confrontation, axis 3). CEL's numeric demand — 26 items, itself the lowest of the ratings alongside GMP — concentrates in the metal-repair subject (CEL.05, 10: the rivet and patch mathematics of A02) and scatters thinly elsewhere (CEL.02/12/13 ×4 each, CEL.10 ×3, CEL.14 ×1).
- The split therefore isolates exactly the module's *procedural* trades: what the material is, how it is applied, how it is inspected, what makes it unsafe. The owner's standing principle — the exam must require the full derivation — has no object here, because these booklets ask no derivation: their rigour is in process order and defect recognition, not in numbers.
- The difficulty field adds nothing (L3 = 20% in each of the four subjects; L1 == L2 in each — the template of F-DANAC03-3, inherited as F-DANAC04-4). The honest register evidence is the zero numeric count and the topic lists themselves.
</details>

<details>
<summary><strong>Unit 9 — Density inside the split</strong> — four subjects, three stocking levels.</summary>

- Read by items per topic, the split is uneven by design or by history: Compostos 10.0 · Pintura 8.75 · Soldagem 8.75 · Entelagem 5.0. The two middle trades match the Célula module average (8.6); Compostos exceeds it; Entelagem falls to the Básico level of stocking (5.6) — inside the rating that elsewhere doubles the base's density.
- Item counts are preparation depth, not exam weight (D-ANAC03, Unit 9's discipline): each subject is one booklet of 20 at the same pass line. But preparation depth is what a candidate feels: 40 items of composites against 15 of fabric is a real asymmetry of study material behind two verdicts of identical formal weight.
- The asymmetry has a plausible reading the sheet states as reading, not fact: composites is the growing trade and the bank grew with it; fabric covering is the legacy trade, stocked as it was inherited. The bank's census cannot prove intent — it can only show the shape, and the shape is this.
</details>

<details>
<summary><strong>Unit 10 — Exam traps of the split</strong> — where Célula candidates misread the chunking.</summary>

- **Studying the four trades as one "materials" block**: they are four booklets with four verdicts. A study plan that merges fabric, paint, welding and composites into a single revision theme prepares none of them at booklet depth — each must be passable alone, on its own sitting.
- **Expecting strength to compensate**: a candidate strong in Reparos (CEL.05, the module's largest subject) gains nothing there toward a weak Entelagem — CON-TRADEBOOKLET's non-compensation is the split's whole point.
- **Misplacing dope**: the covering finish belongs to Entelagem (CEL.03), the paint system to Pintura (CEL.04). Candidates who file all coatings under "painting" misdraw the boundary the exam draws by substrate trade.
- **Hunting for wood**: A03's universal teaching includes wood structure; the ANAC split does not examine it as a subject (Unit 7). Preparation time spent on wood *as a booklet subject* is spent outside the map — wood appears only as fabric's substrate.
- **Drilling formulas for the split subjects**: there are none to drill — zero numeric keys in 125 items. The split's preparation is materials, process order, inspection criteria and safety limits; the module's calculation lives in CEL.05.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| CEL census: 500 items, 14 subjects; placement re-verified 500/500 | The bank files `data/anac-cel/*.json` — this wave's programmatic sweep (`~/workspace/.scratch/danac04/sweep.py`) |
| The four subjects: items/topics/difficulty/digit-keyed per subject (15/3 · 35/4 · 35/4 · 40/4; digit-keyed 0 in all four) | Same sweep: per-file census of `03_entelagem.json`, `04_pintura.json`, `06_soldagem.json`, `07_compostos.json` |
| Topic lists of CEL.03/04/06/07, read in full | Same sweep: distinct `anacTopicTitle` per focus file |
| CEL digit-keyed total 26 and its distribution (CEL.05 ×10 · CEL.02/12/13 ×4 · CEL.10 ×3 · CEL.14 ×1) | Same sweep: correct-option digit scan, all 14 CEL files — cross-checks wave 55's CEL total (26) exactly |
| References census: IS nº 141-007 on 125/125 focus items, first; one rotating second reference per item (RBAC 43/145/25 · IS 00-003) | Same sweep: references census per focus file |
| sheetIds: no legs on any of the 125 focus items; `[D-ANAC02]` ×23 CEL legs sit in other subjects | Same sweep: sheetIds census (waves 48/55 cross-check) |
| Booklet frame: 20 questions per subject, nota ≥ 7.0 per booklet | `data/anac-cel/metadata.json` exam block (concordant in all four modules, wave 54) + D-ANAC01 (CON-BOOKLETPASS) |
| Layer-1 homes and workbook anchors: CEL.03 → A03 (31B Ch. 6 + Ch. 3) · CEL.04 → A06 (Ch. 8) · CEL.06 → A05 (Ch. 5 + AC Ch. 4 §§5–6) · CEL.07 → A04 (Ch. 7 + AC Ch. 3) | Listing v2 §4.1/§4.3 + the four Layer-1 sheets A03–A06 |
| Content axis inherited: waves 14–17 verdicts (A03 53/1/0 · A04 45/0/0 · A05 35/0/0 · A06 15/0/0) | The four confrontation reports (`producao/confronto-wood.md`, `confronto-composites.md`, `confronto-welding.md`, `confronto-painting.md`) |
| Wood boundary: no wood subject/topic in CEL; CEL.02's six topics; ANAC-CEL-03-007 as the split's only genuine wood content | Same sweep environment: word-level scan of all 500 CEL items (stem + topic title) and CEL.02's topic census |
| TC/FAA contrast: trades as Airframe topic sets (TC) and folded into AMA.I/II (FAA) | Listing v2 §4.1 anchors (A03: TC 17.0/18.0 · A04: TC 17.0) + D-FAA03 (AMA distribution) |
| Listing mandate for this sheet | Listing v2 §4.3 (D-ANAC04 line) and §9 wave 6 |

## 6. Coverage & fidelity flags

- **F-DANAC04-1 — IS nº 141-007 and IS nº 00-003 are not in the local corpus** (inherited F-DANAC01-1): the split is stated from the bank's own metadata — 500 CEL items whose section/topic structure mirrors the programme — not from the IS text. Subject and topic titles here are the bank's metadata titles. Importing the two IS documents remains a named-source candidate for the §9 enrichment phase.
- **F-DANAC04-2 — CEL.03's stock (15) is smaller than its booklet (20)** (inherited F-DANAC01-3): verified arithmetically in this wave (15 live items, 3 topics × 5). The app's booklet-draw behaviour for that subject is outside this wave's verified perimeter; the sheet states the arithmetic and no mechanism.
- **F-DANAC04-3 — the split has no wood home**: A03's workbook span includes wood structure (31B Ch. 6), but no CEL subject or topic examines wood; the only wood content in the split is one item treating wood as fabric's substrate (ANAC-CEL-03-007). Recorded as the chunking's boundary — not filled, not harmonised with A03's wider scope.
- **F-DANAC04-4 — the difficulty field is a template in the split as everywhere** (inherited F-DANAC03-3): L1 == L2 and L3 = 20% in each of the four subjects. No depth or register claim in this sheet rests on difficulty shares; the register evidence is the zero digit-keyed count and the topic lists.
- **F-DANAC04-5 — no Layer-1 legs in the split perimeter** (inherited F-DANAC01-4): none of the 125 items carries a `sheetIds` leg; the section→sheet map is demonstrated against listing §4.1, but per-item `[A03]–[A06]` legs belong to the ANAC bank phase (§9). Stated, not disguised.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DANAC04-1 — the IS texts are outside the corpus, so the split is stated from the bank's own metadata; F-DANAC04-3 — the wood boundary is declared rather than papered over; every census figure in §3 was recomputed from the bank files by this wave's sweep, and the CEL digit-keyed total cross-checks wave 55 exactly). *Curricular:* PASS (scope is exactly the listing's §4.3 line — the Célula chunking of A03–A06; the theory stays with A03–A06, the architecture with D-ANAC01, the distribution with D-ANAC03, the metal-repair chunk CEL.05 with A02's map — nothing invaded). *Examiner:* PASS (placement unicity re-verified item by item in the companion confrontation: 500/500 CEL items in exactly one subject and one topic; chunk boundaries verified topic by topic across the four files; the traps of Unit 10 are the split's real failure modes). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises a subject split; it replaces nothing. The MMA programme's authoritative text is ANAC's **IS nº 141-007** under **RBAC 65**, with **IS nº 00-003** for the exam frame. The four trades' theory is taught in the Layer-1 sheets — **A03** (fabric and dope), **A04** (composites), **A05** (welding), **A06** (painting) — from **FAA-H-8083-31B**: Ch. 3 and Ch. 6 for fabric covering, Ch. 7 for composites, Ch. 5 for welding, Ch. 8 for painting and finishing, all available in the Hangar 101 Library. The architecture and booklet rule are D-ANAC01; the rating distribution is D-ANAC03; the licensing regulation itself is R-ANAC01.
