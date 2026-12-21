// src/lib/fam/cs1Media.ts
//
// Registo de media das lições do Chemical Safety One (cs1) no formato
// de página desenhada (molde do HF1, ordem do proprietário
// 21/dez/2026): cada lição tem UMA imagem que mostra o que está a ser
// explicado — diagrama exacto desenhado pela casa a partir do texto e
// dos termos-chave da própria lição. Sem fotografias neste curso: as
// imagens já embutidas nas lições (pictogramas oficiais do GHS e as
// duas fotografias com crédito nas lições 3.1 e 6.1) ficam na prosa, e
// em dúvida sobre direitos, a imagem não entra (regra da casa).
// Registo espelhado em ~/workspace/hangar101/auditoria/
// cs1-media-registry-2026-12-21.md.
//
// Os textos dos diagramas vêm das próprias lições (substância da casa,
// condensada das listas e dos "Key terms" de cada lição).

import type { Hf1MediaEntry } from './hf1Media';

export const CS1_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Module 0 ———
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Solvents, sealants, paints', lines: ['MEK · acetone · IPA · degreasers — flammable, and through the skin', 'Polysulfide sealants, silicones, cyanoacrylates — sensitisers', 'Chromate primers — chromates, declared carcinogens, category 1'] },
        { title: 'Composites and fluids', lines: ['Epoxy systems and hardeners — sensitisers; fibre and dust', 'Phosphate-ester hydraulic fluids (Skydrol type) — eyes and skin', 'Jet fuel · avgas (benzene) · used engine oils'] },
        { title: 'The rest of the shelf', lines: ['De-icing fluids (glycols)', 'Oxygen · nitrogen', 'Alkaline cleaners', 'Each with its own label and its own SDS'] },
      ],
      footer: 'Two consequences: the hazard is already in your hands — and every one of these products already speaks, in the GHS.',
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Specific beats generic, by law', lines: ['Training must be on the actual products, their actual SDSs, your actual work area', 'No generic course — this one included — can stand in its place; this course issues no certificate'] },
        { title: 'The sheet in force wins', lines: ['Current SDS, employer’s program, current law of your region — over anything a course says, every time'] },
        { title: 'Sharper eyes are the real deliverable', lines: ['Read a supplier label in seconds · find the exposure controls in section 8 · notice the unlabelled bottle'] },
      ],
      footer: 'The professional question is always the same: “show me the sheet.”',
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Canada — WHMIS', lines: ['Workplace Hazardous Materials Information System', 'Hazardous Products Act + Hazardous Products Regulations', 'Health Canada · CCOHS public material'] },
        { title: 'United States — HazCom', lines: ['OSHA Hazard Communication Standard', '29 CFR 1910.1200', 'GHS labels and data sheets on American workplaces'] },
        { title: 'Brazil — NR-26', lines: ['Norma Regulamentadora 26 (gov.br)', 'GHS classification and preventive labelling', 'The FDS — the Brazilian SDS'] },
      ],
      footer: 'Three statutes, three enforcement systems — one language underneath: the GHS, the UN Globally Harmonized System.',
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The sources', lines: ['Spine: the UN GHS itself (UNECE) — pictograms, classes, label elements, the 16-section SDS', 'Health Canada / CCOHS · OSHA · NR-26 on gov.br and Fundacentro', 'ABNT NBR 14725: topic reference only — never copied, never closely paraphrased'] },
        { title: 'The deliberate exclusions', lines: ['No product-specific handling — that is the employer’s training', 'No respirator fit testing — regulated and face-to-face', 'No exposure limits as working numbers — they live in SDS section 8 and your region’s law'] },
        { title: 'The triad and the Compass', lines: ['HF1 (the human) · DG1 (the load) · CS1 (the chemicals in your hands)', 'Compass sheet C16, “Chemical Safety”: the nine pictograms and the SDS map at a glance', 'Review stamp: checked against the official sources, December 2026'] },
      ],
    },
  },

  // ——— Module 1 ———
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Physical hazards', lines: ['Harm to the world around the product', 'Burn · explode · feed a fire · burst under pressure · heat itself · eat through metal', 'The victim: the hangar, the aircraft, the equipment'] },
        { title: 'Health hazards', lines: ['Harm to the body', 'Poison in a single exposure · burn skin and eyes · teach an allergy · damage an organ · cause cancer', 'The victim: you — today, or years from now'] },
        { title: 'Environmental hazards', lines: ['Harm to the living world beyond the fence', 'Hazards to the aquatic environment · hazard to the ozone layer', 'Not every regime adopts them for workplace labels (WHMIS does not require the environment pictogram)'] },
      ],
      footer: 'A product is classified for every hazard it actually has, in every family it touches.',
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The rule', lines: ['Category 1 is the most severe division of the class', 'The higher the category number, the less severe — inside that class', 'Categories never compare across classes'] },
        { title: 'What the category drives', lines: ['The signal word — Danger, Warning, or none', 'The hazard statement — “Fatal if inhaled” is a different category speaking than “Harmful if inhaled”', 'The pictogram — whether the symbol is allocated, and which one'] },
        { title: 'Where the boundaries come from', lines: ['Definitional: the classification criteria in each GHS class chapter', 'Properties of the substance, established by test and evidence', 'Not workplace numbers: use, frequency or care does not move a category'] },
      ],
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Flammable liquids and solids', lines: ['MEK, acetone, alcohol cleaners, fuels, paints and thinners', 'Classified by the properties of the liquid and its vapour — not by whether a match has been struck'] },
        { title: 'Oxidisers', lines: ['May not burn themselves, but feed fire — oxygen is the standing example', 'Peroxide hardeners from the composite shop belong to this neighbourhood'] },
        { title: 'Gases under pressure', lines: ['Compressed · liquefied · dissolved · refrigerated liquefied', 'The hazard is stored pressure itself — nitrogen is in this class while neither flammable nor toxic'] },
        { title: 'Corrosive to metals', lines: ['Chemically attack and damage metals — the wrong alkaline cleaner on aluminium structure', 'A physical class: the victim is the material'] },
        { title: 'Self-heating', lines: ['Heats by reaction with air; can ignite with no external energy source', 'The classic case: the pile of oil- and resin-soaked rags'] },
      ],
      footer: 'The family’s common thread: the product harms by releasing energy or attacking material.',
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Acute toxicity', lines: ['A single or short exposure can kill or seriously harm', 'Judged by route: swallowed · skin · inhaled — categories 1 to 5', 'Skull and crossbones for the severe categories; exclamation mark for “Harmful…”'] },
        { title: 'Corrosion and irritation', lines: ['Corrosion: irreversible destruction of living tissue — skin corrosion, serious eye damage', 'Irritation: reversible inflammation of skin or eyes', 'The category draws exactly that line: irreversible versus reversible'] },
        { title: 'Sensitisation', lines: ['The taught allergy, in two acts: induction, then elicitation', 'Respiratory and skin sensitisers are classified separately', 'Epoxy hardeners, resins, sealants, some paint components'] },
      ],
      footer: 'Two clocks: acute toxicity and corrosion bill you on the spot; sensitisation keeps a ledger and bills you later.',
    },
  },
  '1.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Category 1A — known', lines: ['Known human carcinogen', 'Rests largely on human evidence', 'Danger · “May cause cancer.”'] },
        { title: 'Category 1B — presumed', lines: ['Presumed human carcinogen', 'Rests largely on animal evidence', 'Danger · “May cause cancer.”'] },
        { title: 'Category 2 — suspected', lines: ['Suspected human carcinogen', 'The evidence is limited: suggestive, not convincing enough for category 1', '“Suspected of causing cancer.”'] },
      ],
      footer: 'The categories grade the strength of the evidence — not potency, and not an individual’s risk. Latency: effects can arrive years, often decades, after the exposure.',
    },
  },

  // ——— Module 2 ———
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Exploding bomb — explosives, the most violent self-reactives' },
        { n: 2, title: 'Flame — flammables' },
        { n: 3, title: 'Flame over circle — oxidisers' },
        { n: 4, title: 'Gas cylinder — gases under pressure' },
        { n: 5, title: 'Skull and crossbones — acute toxicity, severe' },
        { n: 6, title: 'Corrosion — skin corrosion, serious eye damage' },
        { n: 7, title: 'Health hazard — carcinogens, respiratory sensitisers, systemic harm' },
        { n: 8, title: 'Exclamation mark — irritation, skin sensitisation, “harmful” level' },
        { n: 9, title: 'Environment — hazards to the aquatic environment' },
      ],
      footer: 'Nine pictograms, black on white in a red diamond. A container can wear several; precedence drops a less severe one a more severe one already covers. Described in words here — the official designs are reproduced in the lesson.',
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Danger', lines: ['For the more severe hazard categories', 'If any hazard earns Danger, the label says Danger — alone'] },
        { title: 'Warning', lines: ['For the less severe categories', 'Never added alongside Danger (PT labels: Perigo / Atenção)'] },
        { title: 'No signal word', lines: ['Some classified hazards carry none', 'No signal word does not say “safe” — it says “read the rest of me”'] },
      ],
      footer: 'Only one signal word per label. It ranks; it does not describe.',
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Product identifier', sub: 'The name exactly as on the SDS — the link between container and sheet' },
        { title: 'Pictogram(s)', sub: 'Every hazard family the product carries, after precedence' },
        { title: 'Signal word', sub: 'Danger, Warning, or none' },
        { title: 'Hazard statement(s)', sub: 'The standardised sentences describing each hazard' },
        { title: 'Precautionary statement(s)', sub: 'Prevent · respond · store · dispose' },
        { title: 'Supplier identification', sub: 'Name, address and contact of the responsible party' },
      ],
      footer: 'The label is a summary with an address: the headline, the rank, the operative sentences — and the pointers to the full text.',
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Product identifier', lines: ['The same name as the SDS'] },
        { title: 'Information for the safe handling of the product', lines: ['The hazards and precautions in brief — pictograms welcome'] },
        { title: 'A statement that a safety data sheet is available', lines: ['The WHMIS form of the workplace label; HazCom and NR-26 reach the same place by their own roads'] },
      ],
      footer: 'The immediate-use exception is narrow: the portable container in the hand of the employee who filled it, for that task, now — not the bottle left for the next shift. A workplace label is written for the stranger.',
    },
  },
  '2.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Diamonds', sub: 'Which families?' },
        { title: 'Signal word', sub: 'How severe at worst?' },
        { title: 'H statements', sub: 'Exactly what harm, by what route?' },
        { title: 'P statements', sub: 'Prevention · response · storage · disposal — what do I wear, do, avoid, and do if it goes wrong?' },
        { title: 'Hands on the product', sub: 'Only then' },
      ],
      footer: 'Read the response statements while your eyes are dry and your hands are clean.',
    },
  },

  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Identification' },
        { n: 2, title: 'Hazard(s) identification' },
        { n: 3, title: 'Composition / information on ingredients' },
        { n: 4, title: 'First-aid measures' },
        { n: 5, title: 'Fire-fighting measures' },
        { n: 6, title: 'Accidental release measures' },
        { n: 7, title: 'Handling and storage' },
        { n: 8, title: 'Exposure controls / personal protection' },
        { n: 9, title: 'Physical and chemical properties' },
        { n: 10, title: 'Stability and reactivity' },
        { n: 11, title: 'Toxicological information' },
        { n: 12, title: 'Ecological information' },
        { n: 13, title: 'Disposal considerations' },
        { n: 14, title: 'Transport information' },
        { n: 15, title: 'Regulatory information' },
        { n: 16, title: 'Other information — including the revision date' },
      ],
      footer: 'Sixteen sections, one fixed order everywhere — set by GHS Annex 4 and transposed by HazCom (Appendix D), the HPR and NR-26’s FDS. The order itself is the first safety feature.',
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Section 2 — Hazard(s) identification', lines: ['The classification in full: classes, categories, pictograms, signal word, statements', 'The label is section 2, condensed for a container', 'Read it before the work — the hazard is never a surprise'] },
        { title: 'Section 4 — First-aid measures', lines: ['What to do, by route of exposure: inhalation · skin · eyes · ingestion', 'The most important symptoms and effects; whether immediate medical attention is needed', 'Read it before you need it — first aid remembered from another product is a guess'] },
      ],
      footer: 'Section 2 before the cap comes off; section 4 before you ever need it.',
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Section 7 — Handling and storage', lines: ['Precautions for safe handling of this product', 'Conditions for safe storage, including incompatibilities', 'Product-specific by design: the instruction that protects you is in this product’s sheet'] },
        { title: 'Section 8 — Exposure controls / PPE', lines: ['Exposure limits — they live here AND in your region’s law; this course teaches the address, never the value', 'Engineering controls — ventilation and the like, before anything is worn', 'PPE specified per product — the right glove for one solvent is the wrong glove for another'] },
      ],
      footer: 'Section 8 is not first aid: a splash sends you to section 4. The two-minute habit, before a new task: 7 then 8.',
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Section 11 — Toxicological information', lines: ['Likely routes of exposure, symptoms, delayed and immediate effects', 'Carcinogenicity stated with its basis — where “may cause cancer” is spelled out', 'Sensitisation, target-organ effects and aspiration hazard documented, not merely announced'] },
        { title: 'Not section 11', lines: ['Disposal is section 13', 'First aid is section 4', 'Exposure limits are section 8', 'Composition is section 3 · revision date is section 16'] },
      ],
      footer: 'The pictogram warns; section 11 testifies.',
    },
  },
  '3.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Match the identifier', sub: 'Label against section 1 — the same words, or you hold the wrong sheet' },
        { title: 'Check the version', sub: 'Revision date in section 16 — the current version wins' },
        { title: 'Go to the five hangar sections', sub: '2 · 4 · 7 · 8 · 11, in that working order' },
        { title: 'Read before the work', sub: 'At the bench, before the cap comes off' },
        { title: 'Follow your employer’s program for the rest', sub: 'The sheet gives the product’s facts; the program gives the shop’s procedure' },
      ],
      footer: 'Identifier, version, five sections, before the work — on any sheet you will ever be handed.',
    },
  },

  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The GHS face', lines: ['Typically flammable liquids — flame pictogram, commonly Danger', 'Exclamation mark: skin and eye irritation, narcotic effects', 'Blends differ: read the can in your hand'] },
        { title: 'The route: skin', lines: ['Dermal absorption — entry through the skin, while nothing hurts', 'Defatting: the solvent strips the skin’s own protective oils', 'Defatting dermatitis — and cracked skin is a weaker barrier'] },
        { title: 'The classic error', lines: ['Using the solvent itself as hand cleaner', 'Bare hands in the parts washer; a solvent-soaked rag in a pocket', 'Wash hands with soap and water — never with the product'] },
      ],
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The GHS face', lines: ['Typically the exclamation mark — irritation and skin sensitisation, Warning common', 'Some hardeners: corrosion pictogram and Danger', 'Some systems: health hazard pictogram (respiratory sensitiser)'] },
        { title: 'Sensitisation', lines: ['Not irritation: the immune system learns to react', 'Years of handling can be the training period', 'Once sensitised, even a small contact can trigger the response'] },
        { title: 'The hidden half: the hardener', lines: ['The second component that makes the base cure', 'Frequently the more reactive, corrosive or sensitising half', 'Cyanoacrylates: bond skin instantly; vapours irritate eyes and airways'] },
      ],
      footer: '“It has never bothered me” is not evidence of safety — it is the description of how sensitisation works.',
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The GHS face', lines: ['Chromate primers: typically carcinogenicity Category 1', 'Health hazard pictogram · Danger · “May cause cancer.”', 'Often also flammable liquids — flame beside the silhouette'] },
        { title: 'The route: spray makes it airborne', lines: ['Brushed or rolled: skin contact, and dust from later sanding', 'Sprayed: a fine mist hangs in the air — inhalation rises to first place', 'The hazard did not change; the route did'] },
        { title: 'Where the evidence lives', lines: ['SDS section 11 — toxicological information', 'Category 1 is the evidence grade, not a style of warning', 'The classic error: reading “May cause cancer” as boilerplate'] },
      ],
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Uncured — the hazard lives here', lines: ['Liquid resin and liquid hardener: reactive chemicals', 'Exclamation mark — irritation and skin sensitisation', 'Amine hardeners: typically corrosion pictogram, Danger, sensitisers'] },
        { title: 'Cured — a solid', lines: ['The chemistry has reacted into a solid laminate', 'Not the sensitiser the liquids were', 'Handling a finished part is not the exposure handling its wet resin was'] },
        { title: 'Cured, under the sander — dust', lines: ['Sanding, drilling, trimming: fine particles of resin and fibre', 'Irritates skin, eyes and respiratory tract; breathed in at the bench', 'The state of the material, not its name, tells you the hazard'] },
      ],
      footer: 'Ask first: cured or not?',
    },
  },
  '4.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Hydraulic fluids — phosphate-ester (Skydrol type)', lines: ['Typically the exclamation mark, Warning common', 'Routes: the eyes and the skin — the splash wiped away and forgotten'] },
        { title: 'Fuels and oils', lines: ['Jet A: flammable liquid; health hazard pictogram for aspiration hazard — never siphon by mouth', 'Avgas contains benzene — a Category 1 carcinogen', 'Used engine oil: service loads it with contaminants; a skin hazard in its own right'] },
        { title: 'De-icing fluids and cleaners', lines: ['Glycols: harmful if swallowed — an ingestion and housekeeping hazard; never a drink bottle', 'Alkaline cleaners: typically corrosive — corrosion pictogram, Danger'] },
        { title: 'The gases', lines: ['Oxygen: an oxidiser (flame over circle) — it does not burn; it makes other materials burn fiercely', 'Nitrogen: a gas under pressure and an asphyxiant — displaces oxygen without colour, smell or warning'] },
      ],
      footer: 'The shelf does not grade by spectacle: read the quiet products as carefully as the loud ones.',
    },
  },

  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Inhalation — the breathing door', lines: ['Vapours, spray mists, dusts, fumes', 'The door ventilation guards — and the door nobody sees open'] },
        { title: 'Skin — the forgotten door', lines: ['Some products injure the skin itself; others pass through intact skin into the body', 'Nothing hurts at first — that silence is why it is forgotten'] },
        { title: 'Eyes — the smallest door, the fastest harm', lines: ['A target in itself: a splash skin would shrug off can injure an eye in seconds', 'Unguarded at exactly the moment — pouring overhead, opening a pressurised line'] },
        { title: 'Ingestion — the mouth door', lines: ['Product on the hands, then a sandwich; the drink beside the bench; the reused drink bottle', 'It does not look like a route — it looks like lunch'] },
      ],
      footer: 'Acute: the short, high event. Chronic: the low, repeated event. Latency: the gap in which the harm is set in motion but not yet felt.',
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The vocabulary', lines: ['Nitrile — the familiar shop glove', 'Butyl — valued where other materials perform poorly', 'Neoprene — a broad working history', 'Latex (natural rubber) — itself a sensitiser for some wearers'] },
        { title: 'Breakthrough', lines: ['The chemical works through the material, usually with no visible change', 'Measured in minutes or hours, not in shifts', 'A glove is a consumable with a clock, not armour'] },
        { title: 'Degradation', lines: ['Chemical attack on the material itself: softening, swelling, brittleness', 'The visible cousin of invisible breakthrough', 'Who names the glove: SDS section 8, and your employer’s program'] },
      ],
      footer: 'A glove is not a glove is not a glove: the material must match the chemical family.',
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Safety glasses', lines: ['Guard against flying particles and glancing contact from the front', 'Sides open — a splash from above, below or the side walks straight past', 'Not splash protection'] },
        { title: 'Goggles', lines: ['Seal against the face — a closed barrier at every angle', 'The splash protection section 8 and the program call for', 'A distinction of seal, not of style'] },
        { title: 'The eyewash', lines: ['Its location is knowledge held in advance', 'Walk to it once with your eyes open, on a quiet day', 'No splash is ever merely wiped and forgotten'] },
      ],
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'The principle', lines: ['First defences are not worn on the face: the product chosen, the ventilation, the way the task is done', 'A respirator enters when those are not enough — section 8 states it; the employer’s program decides and provides'] },
        { title: 'Fit testing — the legal owner', lines: ['A respirator protects only where it seals; a seal is verified, not assumed', 'Regulated, face-to-face, on the actual wearer with the actual equipment', 'This course teaches recognition, never selection or dimensioning'] },
        { title: 'The dust mask is not a programme', lines: ['A loose nuisance mask: not selected against section 8, not fit-tested, not maintained under a program', 'Something on the face, mistaken for protection, while the door stands open'] },
      ],
      footer: 'Your skill is the sentence, not the device: “Section 8 calls for respiratory protection — where is the program’s equipment and my fit test?”',
    },
  },
  '5.5': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Protection off, in the right order', sub: 'Disposables off without touching their contaminated outside to skin' },
        { title: 'Contaminated clothing changed at work', sub: 'Kept out of the family laundry — take-home exposure stops here' },
        { title: 'Hands and exposed skin washed', sub: 'Soap and water — never solvent' },
        { title: 'Food and drink only after washing', sub: 'And only away from the work area — no food at the bench, ever' },
      ],
      footer: 'Wash before eating, drinking, smoking or vaping, and at the end of the task and the shift. Hygiene is not housekeeping; it is the dose.',
    },
  },

  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Segregation by family', lines: ['Stored grouped and separated by hazard family — classification expressed in space', 'Alphabetical, supplier, size or frequency order answers a stock question, not a safety question'] },
        { title: 'The flammables cabinet', lines: ['The dedicated cabinet provided for flammable liquids and aerosols', 'Any closed cabinet is not its equivalent — tidiness is not protection', 'Which cabinet, where, what limits: regional law and the employer’s program'] },
        { title: 'Section 7 + quantity discipline', lines: ['SDS section 7 is the product’s own storage instruction — read it before shelving', 'Keep at the bench only what the work genuinely needs', 'The smallest stock in the open; the rest in its family’s place'] },
      ],
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Oxidiser away from flammable', lines: ['The oxidiser feeds fire; stored together, the fire is already half-assembled', 'Kept apart without exception — small quantities, tidy shelves and long habit make none'] },
        { title: 'Acids away from bases', lines: ['Opposing corrosive families; their meeting is a vigorous reaction — heat and spattering', '“Both are corrosives, so one shelf” is exactly backwards'] },
        { title: 'Acid and cyanide-bearing salts — recognition only', lines: ['Can generate a highly toxic gas', 'Recognise and never create the pair: stop and raise it through the employer’s program'] },
        { title: 'Never mix cleaners', lines: ['Alkaline with acidic can produce heat, spattering or harmful gases — and destroys the product’s known identity', 'A product is used as its maker directed, alone, or it is not used'] },
      ],
      footer: 'The same logic as dangerous-goods segregation, at bench scale: the regimes differ; the chemistry does not.',
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'One motion: fill it, label it', lines: ['Product identifier (as on the SDS) · safe-handling information · statement that an SDS is available', 'Written for the stranger: the night shift, the apprentice, the cleaner, the firefighter'] },
        { title: 'The immediate-use exception is narrow', lines: ['The container in your hand, in your task, now', 'The moment it leaves your hand and your task, the label is owed'] },
        { title: 'The bottle you find unlabelled is an unknown', lines: ['Do not use it, open it to smell it, pour it back or guess', 'Keep people away as needed; report it through the employer’s program'] },
        { title: 'The drink-bottle prohibition', lines: ['A container that held food or drink never holds a chemical product', 'The shape itself says “safe to drink” — stronger than any writing on it'] },
      ],
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'steps',
      steps: [
        { title: 'Protect people first', sub: 'Anyone exposed, hurt, or in the way of being hurt — before “how do I clean this?”' },
        { title: 'Isolate the area', sub: 'Keep others out; do not let the spill be walked or driven through' },
        { title: 'Notify per the employer’s program', sub: 'The program, not improvisation, decides who responds, with what' },
        { title: 'Contain only if trained, equipped AND safe', sub: 'All three, judged honestly — otherwise the first three steps are the whole job' },
      ],
      footer: 'Awareness level only: this course gives no cleanup procedures. The calm reading that defines your boundary: SDS sections 6 and 8.',
    },
  },
  '6.5': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'Oily rags and self-heating', lines: ['Piled wet, a rag pile warms from inside and can ignite with no spark or flame applied', 'The fire starts hours later, in an empty shop — the discipline is applied at the moment of wiping'] },
        { title: 'Contaminated absorbents inherit the hazard', lines: ['A pad soaked in a flammable solvent is flammable waste; a wipe carrying a corrosive is corrosive waste', 'Absorbing a product changes its form, not its classification'] },
        { title: 'Waste containers get labels too', lines: ['The collector, mover and emptier are strangers who deserve the same honesty', 'An unlabelled waste drum is an unlabelled bottle at larger scale'] },
        { title: 'One road out', lines: ['Through the employer’s program, under regional waste law', 'Never the drain · never the general bin'] },
      ],
      footer: 'The residue is still a hazardous product — classified by the hazard it still carries.',
    },
  },

  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'A proper name', lines: ['WHMIS — Workplace Hazardous Materials Information System — is Canada’s system only', 'A technician in Miami works under HazCom; in São Paulo, under NR-26'] },
        { title: 'The law underneath', lines: ['Hazardous Products Act — the statute: sale, import, supplier duties', 'Hazardous Products Regulations — classification criteria, label and SDS content', 'Health Canada administers; CCOHS publishes the public education material'] },
        { title: 'Labels in WHMIS form', lines: ['Supplier label: bilingual (English and French), with the initial supplier identifier', 'Workplace label: product identifier · safe-handling information · statement that an SDS is available'] },
        { title: 'The employer’s duty', lines: ['Education and training, product-specific: the actual products, sheets and procedures of that workplace', 'This course is not WHMIS training and does not replace it'] },
      ],
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'One standard, one citation', lines: ['OSHA’s Hazard Communication Standard — 29 CFR 1910.1200', 'The GHS in American law; not WHMIS under another name'] },
        { title: 'The written hazard communication program', lines: ['A document, not a habit: chemical list · labels and warnings · SDS access · information and training'] },
        { title: 'Labels and SDS access', lines: ['Shipped containers: the supplier label; workplace containers: workplace labelling, with its narrow immediate-use exception', 'SDSs readily accessible — in the work area, each shift, without delay or permission'] },
        { title: 'Training: before, and again', lines: ['Before initial assignment — before first exposure', 'Again when new chemical hazards are introduced'] },
        { title: 'Editions change', lines: ['The 2024 update aligned HazCom with a later GHS revision, with phased compliance across 2026–2028', 'Check the current one before relying on any summary — including this lesson'] },
      ],
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'stack',
      items: [
        { title: 'NR-26', lines: ['Segurança e Saúde no Trabalho: Produtos Químicos — a Norma Regulamentadora, official text on gov.br', 'Brazil’s own transposition of the GHS — not a translation of WHMIS or HazCom'] },
        { title: 'What NR-26 adopts', lines: ['The GHS system of classification for chemical products at work', 'Preventive labelling (rotulagem preventiva) of classified products'] },
        { title: 'The FDS', lines: ['Ficha com Dados de Segurança — the Brazilian SDS', 'The same 16-section architecture, the same job'] },
        { title: 'ABNT NBR 14725', lines: ['The sold Brazilian technical standard aligned with the GHS', 'Topic reference only in this house — never copied, never closely paraphrased'] },
        { title: 'The employer’s duties', lines: ['Products classified and labelled · current FDS held and accessible · workers trained on the actual products they handle', 'This course is not NR-26 training'] },
      ],
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'grid',
      items: [
        { n: 1, title: 'Inventory — a current list of the products actually present' },
        { n: 2, title: 'Labels — supplier labels intact; workplace labels on filled containers' },
        { n: 3, title: 'Accessible, current SDSs — the SDS, or the FDS in Brazil' },
        { n: 4, title: 'Specific training — on the actual products, sheets and procedures' },
        { n: 5, title: 'A named owner — the person or role who keeps the program working' },
      ],
      footer: 'One convergent skeleton under WHMIS, HazCom and NR-26 — and convergent is not interchangeable: a program lawful in one jurisdiction is evidence of nothing in another.',
    },
  },
  '7.5': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Canada — Justice Laws', lines: ['The HPA and HPR in force, consolidated by the Department of Justice', 'Health Canada and CCOHS explain; the consolidated text is the law'] },
        { title: 'United States — eCFR and OSHA', lines: ['The current text of 29 CFR 1910.1200, updated daily', 'OSHA publishes the standard, its appendices and its guidance'] },
        { title: 'Brazil — gov.br', lines: ['NR-26 in force: the official text on the federal portal', 'If a summary says otherwise, gov.br is right and the summary is old'] },
      ],
      footer: 'This course’s review stamp: checked against the official sources in December 2026, rechecked each January in the triad check. The sheet in force and the law in force win over any course — including this one.',
    },
  },
};
