# D-ANAC01 — ANAC Module Architecture

## 1. Identification

| Field | Value |
|---|---|
| Sheet | **D-ANAC01** (Layer 3 — assessment delta, ANAC) |
| The delta is | **How the ANAC mechanic exam is built**: not one paper per rating, but a **modular architecture** — one common-base module (**Básico**, 16 subjects) that every MMA candidate must pass, plus one rating module per habilitação (**Célula** 14 subjects · **Grupo Motopropulsor** 10 · **Aviônicos** 8) — examined in **per-subject booklets of 20 questions**, each booklet passed separately at **nota 7 (70%)**, with no compensation between subjects |
| Workbook anchor | This is a placement/format sheet, not a theory sheet. Its anchors are: the **live ANAC bank itself** (1,800 items in `data/anac-basico/`, `data/anac-cel/`, `data/anac-gmp/`, `data/anac-avi/` — swept programmatically in this wave: placement metadata, references, difficulty, sheetIds); the **four module metadata records** (`metadata.json` per module — module description + the `exam` block that states the format); and the **programme anchor every item carries** (ANAC IS nº 141-007, the MMA course programme structured by subject). The theory lives in the Layer-1 C/A/P/V sheets; the PT-BR/metric values layer is D-ANAC02; the rating distribution is D-ANAC03; the Célula subject split is D-ANAC04. The IS documents themselves are **not in the house corpus** (flag F-DANAC01-1) — the architecture here is stated from the bank's own metadata and 1,800 concordant item anchors, not quoted from the IS text |
| Listing v2 anchors | §4.3: D-ANAC01 "ANAC Module Architecture" · ANAC · **Class D** — "Básico como base comum; cadernos de 20 questões por matéria; nota 7 — formato de prova, não técnica" |
| Class / depth | Class D · the depth is the architecture itself, stated exactly: what the modules are, how the booklets divide them, where the pass mark bites — and what this exam system never does |
| Agency coverage (listing v2) | ANAC: covered — the whole sheet is the ANAC architecture delta · TC: no badge claimed (the TC split is D-TC01) · FAA: no badge claimed (the FAA architecture is D-FAA01; its trunk is D-FAA02) · EASA: not demonstrated ([VERIFY] — Part-66 Appendix I not yet imported; D-EASA01/D-EASA02 remain blocked specifications) |
| Gate verdict | **PASS WITH FLAGS** — flags F-DANAC01-1 to F-DANAC01-5 in §6; no content dossier in the companion confrontation |

## 2. What this sheet is — and is not

Every other licence in this house organises its written exam as **papers**: the FAA gives the candidate three 100-question papers (General, Airframe, Powerplant), each passed on its whole-paper mark; Transport Canada examines by rating paper against the TP 14038E topic map. ANAC does something structurally different, and the difference decides how a candidate must prepare: the MMA exam is a **pile of small booklets**. The licence is divided into four modules — a common base and three ratings — and each module is divided into subjects (*matérias*); each subject is examined as its own **booklet (caderno) of 20 questions**, and **each booklet is passed or failed on its own mark, nota ≥ 7.0**. There is no average to hide in: a candidate who scores 9 in fourteen Básico booklets and 6 in the fifteenth has not passed Básico — he has passed fourteen booklets and owes one.

This sheet is **not** the theory (the Layer-1 families teach it, once, universally), **not** the terminology/metric layer (D-ANAC02), **not** the rating distribution and depth (D-ANAC03), **not** the Célula subject chunking (D-ANAC04), **not** the licensing regulation itself (RBAC 65 is R-ANAC01's sheet; the maintenance-execution framework is R-ANAC02's), and **not** a substitute for ANAC's own programme and exam instructions (§6, F-DANAC01-1).

> **Read the original.** This sheet is a study summary of an exam architecture. The authoritative sources are ANAC's **IS nº 141-007** (the MMA course programme, subject by subject) and **IS nº 00-003** (the theoretical-exam frame), under **RBAC 65** — available through ANAC and referenced from the Hangar 101 Library. Where this summary and ANAC's documents differ, ANAC's documents govern.

## 3. The architecture map — module by module

Bank census, this wave's sweep (1,800 items; placement re-verified 1,800/1,800 — one rating, one module, one section, one topic per item, with the item ID itself encoding module and section; §5 of the companion confrontation):

| Module | Exam code | Subjects (sections) | Topics | Bank items | Role in the licence | Layer-1 centre of gravity |
|---|---|---|---|---|---|---|
| **Básico** | ANAC-BAS | **16** (BAS.01–BAS.16) | 75 | **400** | **Common base — prerequisite of CEL, GMP and AVI** (its own metadata: "módulo comum do RBAC 65 — pré-requisito das habilitações CEL/GMP/AVI") | C-family foundations (maths, materials, corrosion, electricity, W&B, tools, inspection, ground handling) |
| **Célula** | ANAC-CEL | **14** (CEL.01–CEL.14) | 56 | **500** | Airframe rating module | A-family |
| **Grupo Motopropulsor** | ANAC-GMP | **10** (GMP.01–GMP.10) | 48 | **500** | Powerplant rating module | P-family |
| **Aviônicos** | ANAC-AVI | **8** (AVI.01–AVI.08) | 36 | **400** | Avionics rating module | V-family |
| **Total** | | **48 subjects** | **215** | **1,800** | | |

The file structure *is* the architecture: 48 bank files, one per subject, file ↔ section exactly 1:1 in all four modules, and each module's metadata `submodules` list names the same sets in the same order. A candidate's path is always **Básico + one rating module**: 30 booklets for Célula, 26 for GMP, 24 for Aviônicos — and Básico is 400 of the 900 bank items on the Célula and GMP paths, 400 of 800 on the Aviônicos path. The common base is never less than half the road by booklets (16 of 30/26/24).

**Concepts introduced by this sheet** (concept library, §2.6 of the listing): **CON-COMMONBASE** — a prerequisite module shared unchanged by every rating of a licence, but examined *modularly*: the base is not one paper with one mark, it is itself a set of separately passed booklets (the ANAC twin of CON-GENERALTRUNK, with the grading split down to subject level). **CON-BOOKLETPASS** — per-subject booklet grading: each 20-question booklet is passed at nota ≥ 7.0 or retaken alone; marks never compensate across booklets, subjects or modules. Concepts referenced without redefinition: **CON-GENERALTRUNK** (D-FAA02), **CON-ACSTASKCODE** (D-FAA01), **CON-LEGACYTOPIC** (D-TC04), **CON-METRICTWIN** (D-ANAC02).

## 4. Units

<details>
<summary><strong>Unit 1 — Four modules, one licence</strong> — the shape of the architecture.</summary>

- The MMA licence (RBAC 65) is assembled from **modules**, not papers: Básico + Célula, Básico + GMP, Básico + Aviônicos — each habilitação is the common base plus its own module. The bank states this in its own metadata, four times concordant: Básico's description calls it the common RBAC 65 module and prerequisite of the three ratings; each rating module's description states the Básico module is included in its pass.
- The modules are unequal in shape, and the inequality is itself information. **Básico is the widest** (16 subjects — no other module has more than 14), because it carries the whole foundation: mathematics, natural science, technical drawing, English, aircraft fundamentals, materials, corrosion, fluid lines, fuels, electricity, generators and motors, weight and balance, metrology and tools, inspection and documentation, ground handling, regulation. **Aviônicos is the narrowest and deepest** (8 subjects, but 50 items per subject on average — the bank's densest module), **Célula the broadest rating** (14 subjects), **GMP the most concentrated** (10 subjects, 50 items each).
- Against the house's other architectures: the FAA's General trunk (D-FAA02) is a *paper* — 400 bank items behind one 100-question sitting with one mark. The ANAC base is a *module of booklets* — the same foundational subjects, but each one separately examined and separately passed. CON-COMMONBASE, not CON-GENERALTRUNK: the difference is the grading granularity, and it is the whole delta.
</details>

<details>
<summary><strong>Unit 2 — Básico: the common base, subject by subject</strong> — BAS.01–BAS.16 (400 items).</summary>

- The sixteen booklets of the base: Matemática (30) · Ciências Naturais (30) · Desenho Técnico (20) · Inglês Básico e Técnico (20) · Conhecimentos Básicos sobre Aeronaves (30) · Tecnologia dos Materiais Aeronáuticos (30) · Controle de Corrosão (25) · Tubulações e Conexões (20) · Combustíveis e Sistemas de Combustível (25) · Eletricidade e Eletrônica Básicas (40 — the base's largest subject) · Geradores e Motores Elétricos (25) · Peso e Balanceamento (20) · Metrologia e Ferramentas (25) · Princípios da Inspeção e Documentação (20) · Manuseio de Solo, Segurança e Equipamentos de Apoio (20) · Regulamentação da Aviação Civil e da Profissão (20).
- Read the list as the Layer-1 C-family wearing ANAC's subject boundaries: C01 lives in BAS.01/02, C03 in BAS.06, C06 in BAS.07, C05 in BAS.08, C10 in BAS.10/11, C09 in BAS.12, C08 in BAS.13, C12 in BAS.14, C11 in BAS.15. The base is where the universal core is examined for *every* Brazilian mechanic, whatever rating follows — and its two regulation-flavoured booklets (BAS.14 documentation, BAS.16 regulation) are the bank-side door to the Layer-4 sheets R-ANAC01/R-ANAC02.
- Because the base is a prerequisite, its failure mode is architectural: an unpassed Básico booklet blocks the rating behind it. Sixteen separately passed booklets stand in front of every habilitação — the base is not a warm-up, it is a gate with sixteen leaves.
</details>

<details>
<summary><strong>Unit 3 — The rating modules at a glance</strong> — CEL (500), GMP (500), AVI (400).</summary>

- **Célula (14 subjects)** mirrors the A-family's spread: structures and flight controls (CEL.02, 60), metallic-structure repair (CEL.05, 70 — the module's largest subject), composites (CEL.07, 40), welding (CEL.06, 35), fabric (CEL.03, 15), painting (CEL.04, 35), assembly and alignment, protection systems, electrics, instruments, comm/nav, hydraulics and landing gear, pneumatics and cabin environment. Its fine chunking — fabric, painting, welding and composites as *separate* booklets — is D-ANAC04's sheet.
- **Grupo Motopropulsor (10 subjects)** is the P-family in ten booklets, dominated by one: Teoria e Construção de Motores (GMP.02, 90 items — the largest single subject file in the whole ANAC bank), then fuel (55), lubrication and cooling (55), propellers (55), ignition and engine electrics (50), removal and installation (50), inspection and operation (60), induction/exhaust (35), starting (30).
- **Aviônicos (8 subjects)** is the V-family concentrated: instruments (AVI.04, 80), basic electronics (AVI.02, 70), digital electronics (AVI.03, 60), aircraft electrics (AVI.05, 60), comm/nav (AVI.06, 60), avionics inspection (AVI.07, 30), starting/ignition/protection electrics (AVI.08, 20). Where the FAA folds these subjects into its Airframe paper (D-FAA03's embedded block) and TC gives them a paper of their own, ANAC gives them a *module* of their own — distribution and depth are D-ANAC03's sheet.
- Every rating module opens with its own **Inglês Técnico** booklet (CEL.01 · GMP.01 · AVI.01, 20 items each), on top of the base's Inglês (BAS.04): English is examined four times in this architecture, once per module — the four-unit sheet for that thread is R-ANAC03.
</details>

<details>
<summary><strong>Unit 4 — The booklet rule: 20 questions per subject</strong> — the caderno.</summary>

- The unit of examination is the **caderno**: 20 questions on one subject. The four module metadata records state the format identically — `format: per-module`, `questionsPerExam: 20`, and the note: ANAC theoretical exam per module, booklets of 20 questions per subject (IS nº 00-003), pass at nota ≥ 7.0 in *each* booklet; the app's mock exams mirror the booklet — 20 questions, 70% to pass, 1 minute per question (the house timer rule).
- A full sitting for a rating is therefore a *sequence* of booklets, not a paper: 16 cadernos clear Básico; 14 more clear Célula. The candidate's exam is 30 small verdicts on the Célula path, not one big one — preparation, revision and retakes all organise at booklet level.
- The bank's depth per subject is *not* the booklet: live sets run from 15 to 90 items per subject (the study bank behind a 20-question booklet). One subject — CEL.03 Entelagem, 15 items — holds fewer live items than a single booklet draws (F-DANAC01-3): the architecture's thinnest point, recorded as census, with the app's draw behaviour outside this wave's verified perimeter.
</details>

<details>
<summary><strong>Unit 5 — Nota 7 in every booklet: no compensation</strong> — where the pass mark bites.</summary>

- The pass mark is **7.0 (70%) per booklet** — CON-BOOKLETPASS. The metadata's wording is exact: "aprovação com nota ≥ 7,0 (70%) **em cada caderno**". A 6.9 in one subject is not rescued by a 10 in another; the failed booklet is retaken alone, and the passed ones stay passed.
- Contrast the house's other systems, because candidates import the wrong intuition: the FAA passes a *paper* at 70% overall — weak areas can be carried by strong ones inside the same 100 questions. The ANAC architecture removes the carrying: with 20-question booklets, each subject's verdict is computed on 20 answers, and 14 correct is the floor in every single one.
- The practical consequence is a preparation rule, not a curiosity: in this architecture, **the candidate's worst subject decides his calendar**, not his average. Study planning that allocates time by subject weight alone misreads the system — a thin subject (15–20 bank items) is one full booklet verdict, exactly as heavy at the pass line as GMP.02's ninety.
</details>

<details>
<summary><strong>Unit 6 — The reference architecture: a programme anchor on every item</strong> — IS 141-007 + the regulatory companion.</summary>

- Every one of the 1,800 items carries the **IS nº 141-007 programme anchor as its first reference** — the course-programme document whose subject structure the bank's sections mirror. In 1,670 items the anchor's locator names the item's own section code ("…disciplina correspondente à seção BAS.01", etc.); in 130 (AVI.02 ×70, AVI.03 ×60) the locator takes the coarser annex form ("Anexo — conteúdo programático de Eletrônica / Aviônicos") — the same document, a less precise locator (F-DANAC01-2).
- The second reference is a per-item **regulatory companion**, rotating by subject matter: RBAC nº 43 (×867 — maintenance execution, the bank's dominant companion) · IS nº 00-003 (×282 — the exam-content frame) · RBAC nº 145 (×250 — repair stations) · RBAC nº 25 (×167 — airworthiness standards, concentrated in CEL/AVI) · RBAC nº 33 (×130 — engines, in GMP) · RBAC nº 65 (×100 — the licensing frame itself, all inside Básico) · RBAC nº 91 (×2). Four items carry a third reference — among them ANAC-GMP-04-047, whose FAA-H-8083-32B content reference was added by wave 48's owner-decided application.
- Per the standing ANAC disposition (wave 48), these are **programme anchors, not content attributions**: the content axis of this bank was confronted by D-ANAC02 (207 verdicted items on the numeric perimeter: 199 CONFERE · 1 DIVERGE, corrected by the owner's decision · 7 SEM LASTRO recorded as state, anchors untouched). This sheet's confrontation adds the placement and format axes (§5 of the companion) — it does not relitigate the content axis.
</details>

<details>
<summary><strong>Unit 7 — Depth profile: a regular bank, unevenly numeric</strong> — difficulty and digits.</summary>

- Difficulty census across the 1,800: **L1 ×721 · L2 ×721 · L3 ×358** (L3 = 19.9%) — and the regularity is exact in every module: Básico 161/161/78 · Célula 200/200/100 · GMP 200/200/100 · Aviônicos 160/160/80. L1 equals L2 item for item in all four modules: a house data pattern, stated as census — the bank was built to a template, and the template shows.
- Numeric density is the uneven part: **239 digit-keyed items (13.3%)** — the same 239 wave 48 swept independently (cross-check exact) — distributed Aviônicos ×107 (26.8% of the module) · Básico ×81 (20.3%) · Célula ×26 (5.2%) · GMP ×25 (5.0%). The avionics module is this bank's calculation home (electronics values, frequencies, codes); Célula and GMP examine identification and behaviour at twenty times less numeric density. Wave 48 verdicted the perimeter's 157 worked examples — all recomputed, zero arithmetic mismatches — and D-ANAC02 is their sheet; this sheet records only where they sit in the architecture.
- All 1,800 items are four-option single-choice; the `status` field is uniformly `draft`, carrying no signal (F-DANAC01-5).
</details>

<details>
<summary><strong>Unit 8 — What the architecture never does</strong> — the negative space.</summary>

- **No combined paper**: no bank structure, metadata record or item mixes modules — examCode is uniform per file and per module (1,800/1,800), and no subject sits under two modules. A subject belongs to exactly one module, exactly as an ACS task belongs to exactly one FAA paper.
- **No cross-subject compensation** (Unit 5) and **no rating without the base** (Unit 2): the two "nevers" that define the system's character.
- **No Layer-1 legs yet**: the only sheetIds in this bank are wave 48's `[D-ANAC02]` ×207; 1,593 items carry no leg, and no ANAC item carries a Layer-1 `[C##]/[A##]/[P##]/[V##]` leg. The architecture is demonstrated at module and section level by this sheet; the per-item Layer-1 linkage is the ANAC bank phase of the listing (§9) — stated, not disguised (F-DANAC01-4).
</details>

<details>
<summary><strong>Unit 9 — Exam traps of the architecture</strong> — where MMA marks and months are lost.</summary>

- **Preparing by average**: drilling strong subjects to raise a global score is an FAA-paper instinct. Here the verdict is per booklet — the marginal hour belongs to the *weakest* subject, always.
- **Treating Básico as a formality**: it is 16 of the 24–30 booklets on every path, it gates the rating, and its largest subject (Eletricidade, 40 items) is bigger than most rating subjects. Candidates who "start with the real module" start blocked.
- **Skipping thin subjects**: Entelagem's 15 bank items are one entire booklet verdict (CEL.03). Thin in the bank ≠ light at the pass line — every subject is exactly one caderno.
- **Importing the FAA's avionics intuition**: there is no embedded avionics block to catch electronics inside Célula — Aviônicos is its own module with its own booklets (and Célula still carries its own electrics/instruments/comm-nav subjects at airframe depth, CEL.10–12 — the split is D-ANAC03's).
- **Reading the bank's size as the exam's size**: 1,800 items is the study bank; the exam is 20 questions per subject. The bank's per-subject depth (15–90) is preparation stock, not exam weight — every subject weighs one booklet.
</details>

## 5. Source map

| Claim in this sheet | Source |
|---|---|
| ANAC census: 1,800 items; BAS 400/16 sections · CEL 500/14 · GMP 500/10 · AVI 400/8; 215 topics; per-section counts and titles | The bank files `data/anac-{basico,cel,gmp,avi}/*.json` (48 files) — this wave's programmatic sweeps (`~/workspace/.scratch/danac01/sweep.py`, `sweep2.py`, `sweep3.py`, `sweep4.py`) |
| Placement re-verified 1,800/1,800 (rating MMA uniform; examCode == module; section prefix == module; topic prefix == section; topicPath coherent; titles uniform per code; item ID encodes module + section) | Same sweeps: per-item placement checks, 0 problems |
| File ↔ section exactly 1:1 (48/48); metadata `submodules` sets == live files, same order, all four modules | Same sweeps |
| Exam format: per-module; booklets of 20 questions per subject; pass nota ≥ 7.0 (70%) in each booklet; app mirror 20 questions / 70% / 1 minute per question | The `exam` block of all four `metadata.json` records — identical in the four modules (read in full in this wave) |
| Básico = common RBAC 65 module, prerequisite of CEL/GMP/AVI; each rating pass includes Básico | The `moduleDescription` of the four `metadata.json` records (read in full in this wave) |
| Reference architecture: IS 141-007 anchor first on 1,800/1,800; locator names own section ×1,670; annex-form locator in AVI.02/03 ×130; second-reference census (RBAC 43 ×867 · IS 00-003 ×282 · RBAC 145 ×250 · RBAC 25 ×167 · RBAC 33 ×130 · RBAC 65 ×100 · RBAC 91 ×2); 4 items with 3 references | Same sweeps: references census per item |
| Difficulty census L1 721 · L2 721 · L3 358, L1 == L2 in every module | Same sweeps: `difficulty` field per module |
| Digit-keyed census: 239 (AVI 107 · BAS 81 · CEL 26 · GMP 25); wave 48's independent sweep found the same 239 and verdicted W 157 · V 50 · R 12 · X 20 → 199/1/7, worked keys recomputed with zero mismatches | Same sweeps (correct-option digit scan) + wave-48 confrontation (`producao/confronto-anac-pt-br-terminology-metric-examples.md`) |
| sheetIds state: `[D-ANAC02]` ×207 (BAS 66 · CEL 23 · GMP 23 · AVI 95); 1,593 items with no leg; no Layer-1 legs in the ANAC bank | Same sweeps: sheetIds census |
| CEL.03 Entelagem = 15 live items, the only section below 20 | Same sweeps: per-section counts |
| `status` uniform `draft` ×1,800; all items four-option single-choice | Same sweeps |
| Listing mandate for this sheet | Listing v2 §4.3 (D-ANAC01 line) and §9 wave 6 |

## 6. Coverage & fidelity flags

- **F-DANAC01-1 — IS nº 141-007 and IS nº 00-003 are not in the local corpus**: neither ANAC instruction was read in this wave (no copy exists in the corpus). The architecture rests on the bank's own four metadata records and on 1,800 concordant per-item programme anchors — the same evidentiary pattern as D-TC01 (TP 14038E) and D-FAA01 (FAA-S-ACS-1), and flagged the same way: subject titles here are the bank's metadata titles, not quotations of the IS text. Importing the two IS documents is a named-source candidate for the §9 enrichment phase.
- **F-DANAC01-2 — locator granularity in AVI.02/AVI.03 (130 items)**: the IS 141-007 anchor's locator takes the annex form ("Anexo — conteúdo programático de Eletrônica / Aviônicos") instead of naming the item's section code as the other 1,670 locators do. The reference is the same document and the item's `area`/`topic` fields still name the subject — the anchor is true but coarser. Under the ANAC disposition (wave 48) programme anchors are not content attributions, so this is **not** a SEM LASTRO case and raises no dossier; locator harmonisation is recorded as a candidate metadata fix for the ANAC bank phase.
- **F-DANAC01-3 — CEL.03 Entelagem holds 15 live items**: the only one of the 48 sections below the 20-question booklet size. How the app composes a 20-question mock booklet for that subject is application behaviour outside this wave's verified perimeter (the metadata promises the mirror; the draw mechanics were not audited here) — recorded for the ANAC bank phase, not filled in by assumption.
- **F-DANAC01-4 — the ANAC bank's Layer-1 legs are not in the bank yet**: only `[D-ANAC02]` ×207 exist; 1,593 items carry no leg. This sheet demonstrates the grounding at module/section level (each module's centre of gravity in the Layer-1 families, §3), but the per-item legs belong to the ANAC bank phase (§9). Stated, not disguised: the map is proven; the per-item linkage is scheduled, not done.
- **F-DANAC01-5 — the `status` field carries no signal**: uniformly `draft` across all 1,800 ANAC items (and, as F-DFAA01-2 recorded, across the live FAA family too) — a house data default, not a per-family validation mark. No conclusion in this sheet rests on it.

**Gate — three reviews.** *Technical-fidelity:* PASS WITH FLAGS (F-DANAC01-1 — the IS texts are outside the corpus, so the architecture is stated from 1,800 concordant bank anchors and four identical metadata records rather than from the source documents; F-DANAC01-2 — 130 locators at annex granularity; every census figure in §3 was recomputed from the bank files by this wave's sweeps, including the 1,800-item placement verification and the file↔section census; the digit-keyed total cross-checks exactly against wave 48's independent sweep). *Curricular:* PASS (scope is exactly the listing's §4.3 line — module architecture and exam format, not technique; the theory stays with the Layer-1 families, the values with D-ANAC02, the distribution with D-ANAC03, the Célula chunking with D-ANAC04, the licensing frame with R-ANAC01 — nothing invaded). *Examiner:* PASS (placement unicity for the ANAC bank verified item by item in the companion confrontation: 1,800/1,800 items sit in exactly one module, one section and one topic, with the programme anchor present on every item; format uniformity verified 4/4 across the module metadata records; the traps of Unit 9 are the architecture's real failure modes). → **Approved for the batch integration** (not published — the owner's word governs integration, as for every sheet).

## 7. Read the original

This sheet summarises an architecture; it replaces nothing. The MMA exam's authoritative frame is **RBAC 65** with ANAC's **IS nº 141-007** (the subject programme this bank mirrors) and **IS nº 00-003** (the theoretical-exam frame). The theory behind every subject is taught in the Layer-1 sheets — the C-family for Básico's foundations, the A-family for Célula, the P-family for Grupo Motopropulsor, the V-family for Aviônicos — and the underlying handbooks (FAA-H-8083-30B / 31B / 32B) are in the Hangar 101 Library. The PT-BR terminology and metric worked examples are D-ANAC02; the rating distribution and depth are D-ANAC03; the Célula subject split is D-ANAC04; the licensing regulation itself is R-ANAC01.
