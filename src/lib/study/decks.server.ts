// src/lib/study/decks.server.ts
//
// SERVER-ONLY deck builders (pre-launch audit A2).
//
// The question banks used to be statically imported by client pages, which
// shipped the entire bank — answers included — in the JS bundles to anyone.
// Now the banks are read from disk on the server and served only through
// /api/study/deck, which requires a session + licence entitlement.
//
// Each builder replicates, line for line, the section-building logic that
// previously lived in the corresponding study page, so the study UX is
// unchanged.

import 'server-only';

import fs from 'fs/promises';
import path from 'path';

import type { DeckSection, RawQuestion } from '@/components/study/AdvancedEngine';
import { EASA_TRACKS } from '@/lib/easa';

export type DeckPayload = {
  title: string;
  description: string;
  sections: DeckSection[];
};

const DATA_DIR = path.join(process.cwd(), 'data');

// Missão 4 · F11 (peça segura): o cache de ficheiros JSON lidos de
// data/ tinha um Map SEM limite — cada instância serverless guardava
// para sempre tudo o que já tinha parseado. Agora tem teto de
// entradas com evacuação FIFO (o Map preserva a ordem de inserção):
// ao exceder o teto, sai a entrada mais antiga. Evacuar é seguro —
// readJson volta a ler do disco em caso de miss (fail-soft intacto:
// um erro de leitura continua a propagar-se como antes, nunca serve
// dados inventados). Sem TTL: o conteúdo de data/ só muda em deploy,
// e um deploy arranca processos novos; o teto resolve o crescimento
// sem introduzir re-parses periódicos nem risco de servir versões
// mistas a meio de um pedido.
const CACHE_MAX_ENTRIES = 512;

const cache = new Map<string, unknown>();

function cacheSet(rel: string, parsed: unknown) {
  if (!cache.has(rel) && cache.size >= CACHE_MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(rel, parsed);
}

async function readJson<T>(rel: string): Promise<T> {
  const hit = cache.get(rel);
  if (hit !== undefined) return hit as T;
  const raw = await fs.readFile(path.join(DATA_DIR, rel), 'utf-8');
  const parsed = JSON.parse(raw) as T;
  cacheSet(rel, parsed);
  return parsed;
}

type RefItem = { label: string; ref: string };

type SetMeta = {
  id: string;
  name: string;
  shortTitle?: string;
  subtitle?: string;
  file: string;
  weight?: number;
  outline?: string[];
  references?: RefItem[];
  topics?: string[];
};

type ModuleMetadata = {
  module: string;
  moduleTitle?: string;
  moduleDescription?: string;
  // Exam config mirrors the regulator exactly (standing rule, Charles
  // 2026-11-29): format, question count and pass mark of the real exam —
  // e.g. FAA writtens 100 questions at 70%; ANAC exams per module, pass
  // mark 7.0. Inert while a product is a hidden skeleton; launch pages
  // read it when the product goes live.
  exam?: {
    format?: string;
    regulator?: string;
    questionsPerExam?: number | null;
    passMark?: number;
    passPercent?: number;
    note?: string;
  };
  submodules?: {
    id: string;
    name: string;
    folder?: string;
    sets: SetMeta[];
  }[];
};

function buildSubtitle(set: SetMeta) {
  const base = set.subtitle ?? '';
  const bullets =
    set.outline && set.outline.length ? `• ${set.outline.slice(0, 4).join('\n• ')}` : '';
  const refs =
    set.references && set.references.length
      ? `Refs: ${set.references.map((r) => `${r.label} ${r.ref}`).join(' | ')}`
      : '';

  return [base, bullets, refs].filter(Boolean).join('\n');
}

async function loadFileMap(dir: string, files: string[]): Promise<Record<string, RawQuestion[]>> {
  const map: Record<string, RawQuestion[]> = {};
  for (const f of files) {
    map[f] = await readJson<RawQuestion[]>(`${dir}/${f}`);
  }
  return map;
}

// --- M · Standard Practices (data/m/standard_practices) -------------------
async function buildMStandardPractices(): Promise<DeckPayload> {
  const dir = 'm/standard_practices';
  const m = await readJson<ModuleMetadata>(`${dir}/metadata.json`);
  // 11 files since 6 Dec 2026: file 11.json is the Human Factors set (st11).
  const files = Array.from({ length: 11 }, (_, i) => `${i + 1}.json`);
  const fileMap = await loadFileMap(dir, files);
  const sub = m.submodules?.[0];

  const sections: DeckSection[] =
    sub?.sets?.map((set) => ({
      id: set.id,
      title: set.name,
      shortTitle: set.shortTitle ?? set.id,
      subtitle: buildSubtitle(set),
      weight: set.weight ?? 1,
      questions: fileMap[set.file] ?? [],
    })) ?? [];

  return {
    title: (m.moduleTitle ?? 'Standard Practices – M').replace('M1/M2', 'M'),
    description: (m.moduleDescription ?? '').replace('M1/M2', 'M'),
    sections,
  };
}

// --- M · Airframe (data/m/airframe) ---------------------------------------
async function buildMAirframe(): Promise<DeckPayload> {
  const dir = 'm/airframe';
  const m = await readJson<ModuleMetadata>(`${dir}/metadata.json`);
  const files = Array.from({ length: 20 }, (_, i) => `${i + 11}.json`);
  const fileMap = await loadFileMap(dir, files);
  const sub = m.submodules?.[0];

  const sections: DeckSection[] =
    sub?.sets?.map((set) => ({
      id: set.id,
      title: set.name,
      shortTitle: set.shortTitle ?? set.id,
      subtitle: set.subtitle ?? '',
      topics: set.topics ?? [],
      weight: set.weight ?? 1,
      questions: fileMap[set.file] ?? [],
    })) ?? [];

  return {
    title: m.moduleTitle ?? 'Airframe – M',
    description:
      m.moduleDescription ?? 'Structures, aerodynamics, systems and repairs for AME M.',
    sections,
  };
}

// --- M · Powerplant (data/m/powerplant) -----------------------------------
async function buildMPowerplant(): Promise<DeckPayload> {
  const dir = 'm/powerplant';
  const m = await readJson<ModuleMetadata>(`${dir}/metadata.json`);
  const files = Array.from({ length: 12 }, (_, i) => `${i + 31}.json`);
  const fileMap = await loadFileMap(dir, files);
  const sub = m.submodules?.[0];

  const sections: DeckSection[] =
    sub?.sets?.map((set) => {
      const questions = fileMap[set.file] ?? [];
      return {
        id: set.id,
        title: set.name,
        // Título localizado da secção, quando o metadata o traz
        // (QA logado, 21/dez/2026 — a secção BREGS aparecia em inglês
        // na interface PT).
        titleByLang: (set as { titleByLang?: DeckSection['titleByLang'] })
          .titleByLang,
        shortTitle: set.shortTitle ?? set.id,
        subtitle: buildSubtitle(set),
        weight: set.weight ?? 1,
        questions,
      };
    }) ?? [];

  return {
    title: (m.moduleTitle ?? 'Powerplant – M').replace('M1/M2', 'M'),
    description: (m.moduleDescription ?? '').replace('M1/M2', 'M'),
    sections,
  };
}

// --- E · Standard Practices (data/e/standardpractices) --------------------
async function buildEStandardPractices(): Promise<DeckPayload> {
  const dir = 'e/standardpractices';
  // [id, title, shortTitle, subtitle, file] — files 1–9 are the original
  // house subjects; files 10–20 carry the TP 14038E SPE sections wired in
  // Dec 2026 (E expansion, owner authorization 2026-12-02); files 21–23
  // carry the TP sections certified from the November E drafts in the
  // same cycle (2026-12-02).
  const meta: [string, string, string, string, string][] = [
    ['sp01', '01 – Science & Math', 'Science/Math', 'Basic physics and math for avionics standard practices.', '1.json'],
    ['sp02', '02 – Wiring Practices', 'Wiring', 'Wiring installation, routing, protection and terminations.', '2.json'],
    ['sp03', '03 – Hardware', 'Hardware', 'Fasteners, connectors and other avionics hardware.', '3.json'],
    ['sp04', '04 – Tools & Measuring Devices', 'Tools', 'Hand tools, measuring devices and proper use.', '4.json'],
    ['sp05', '05 – Basic Aircraft Systems', 'Systems', 'Overview of aircraft systems relevant to avionics.', '5.json'],
    ['sp06', '06 – Basic Electricity', 'Electricity', 'Basic electrical concepts, laws and circuit theory.', '6.json'],
    ['sp07', '07 – Basic Electronics', 'Electronics', 'Semiconductors, logic and basic electronic circuits.', '7.json'],
    ['sp08', '08 – Corrosion & Prevention', 'Corrosion', 'Corrosion theory, detection and protection methods.', '8.json'],
    ['sp09', '09 – NDT – Non-Destructive Testing', 'NDT', 'Non-destructive inspection methods applicable to avionics.', '9.json'],
    ['sp10', '2.0 – Aerodynamics', 'Aerodynamics', 'Theory of flight for fixed-wing and rotary-wing aircraft.', '10.json'],
    ['sp11', '4.0 – Aircraft Drawing', 'Drawing', 'Types of drawings, interpretation of drawings, diagrams and charts, and station diagrams.', '11.json'],
    ['sp12', '5.0 – Weight & Balance', 'Weight & Balance', 'Weighing procedures and calculations, and centre-of-gravity design limits and range.', '12.json'],
    ['sp13', '8.0 – Structures', 'Structures', 'Aircraft structures for fixed-wing and rotary-wing aircraft.', '13.json'],
    ['sp14', '9.0 – Flight Controls & Rigging', 'Flight Controls', 'Flight control systems — theory, types and application, including rigging.', '14.json'],
    ['sp15', '11.0 – Handling & Servicing', 'Handling/Servicing', 'Ground servicing equipment, jacking and leveling, flight-line and shop safety, and fire protection.', '15.json'],
    ['sp16', '13.0 – Sheet Metal', 'Sheet Metal', 'Scratch inspection, sealant, special fasteners, and structural and non-structural repairs.', '16.json'],
    ['sp17', '14.0 – Powerplant', 'Powerplant', 'Piston and turbine engine theory and application.', '17.json'],
    ['sp18', '18.0 – Ignition Systems', 'Ignition', 'Low-tension and high-tension ignition systems — theory and application.', '18.json'],
    ['sp19', '21.0 – Starting Systems', 'Starting', 'Electrical starters, starter-generators and turbine engine starters — theory, inspection and servicing.', '19.json'],
    ['sp20', '22.0 – Ice & Rain Protection', 'Ice & Rain', 'Anti-ice, de-ice and ice detection systems, and rain repellent.', '20.json'],
    ['sp21', '1.0 – Standard Practices', 'Standard Practices', 'Aircraft electrical wiring — supports, routing and installation practices.', '21.json'],
    ['sp22', '3.0 – Aircraft Hardware', 'Hardware', 'Connectors and wiring hardware for avionics installations.', '22.json'],
    ['sp23', '23.0 – Electricity and Electronics', 'Electricity/Electronics', 'Basic electricity, batteries, semiconductors and logic for avionics.', '23.json'],
    ['sp24', 'HF – Human Factors in Maintenance', 'Human Factors', 'Human factors in maintenance: error, the models and the Dirty Dozen (FAA-H-8083-30B Ch. 14; TC anchor AWM 566 App. C).', '24.json'],
  ];

  const sections: DeckSection[] = [];
  for (let i = 0; i < meta.length; i++) {
    const [id, title, shortTitle, subtitle, file] = meta[i];
    sections.push({
      id,
      title,
      shortTitle,
      subtitle,
      weight: 1,
      questions: await readJson<RawQuestion[]>(`${dir}/${file}`),
    });
  }

  return {
    title: 'Standard Practices – Avionics (E)',
    description:
      'Build a deck by selecting Standard Practices subjects and study in Flashcard, Practice, or Test mode.',
    sections,
  };
}

// --- E · Rating Avionics (data/e/e-rating) --------------------------------
async function buildERatingAvionics(): Promise<DeckPayload> {
  const dir = 'e/e-rating';
  const meta: [string, string, string][] = [
    ['24', '24.0 – Navigation and Communication Systems', 'Radio waves/signals, antennas, communications, radio-nav, radio altimeter, weather radar, RMI, GPWS, compass, TCAS.'],
    ['25', '25.0 – Autoflight Systems', 'Autopilot, flight management, autothrottle/thrust management, automatic landing, mach trim.'],
    ['26', '26.0 – Electrical Systems', 'Safety procedures, DC/AC generation, batteries, distribution, digital ICs, troubleshooting, wiring diagrams, starter generator.'],
    ['27', '27.0 – Recording and Emergency Systems', 'CVR, FDR, ELT, underwater location device (ULD) – theory, components, inspection/test.'],
    ['28', '28.0 – Instrument Systems', 'Flight instruments and Air Data Computer – theory, construction and inspection.'],
  ];

  const sections: DeckSection[] = [];
  for (const [id, title, subtitle] of meta) {
    sections.push({
      id,
      title,
      shortTitle: id,
      subtitle,
      weight: 1,
      questions: await readJson<RawQuestion[]>(`${dir}/${id}.json`),
    });
  }

  return {
    title: 'E Rating – Avionics (Systems & Theory)',
    description:
      'Select one or more TC sections (24–28) and study them in Flashcard, Practice, or Test mode.',
    sections,
  };
}

// --- S · shared metadata (data/s/metadata.json) ---------------------------
type StructuresSetMeta = {
  id: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  file: string;
  weight?: number;
};

type StructuresMetadata = {
  module: string;
  moduleTitle?: string;
  moduleDescription?: string;
  submodules: {
    id: string;
    name: string;
    folder: string;
    sets: StructuresSetMeta[];
  }[];
};

async function buildSStructures(prefix: 'standardPractices/' | 'systems/'): Promise<DeckSection[]> {
  const metadata = await readJson<StructuresMetadata>('s/metadata.json');
  const allSets = metadata.submodules?.[0]?.sets ?? [];
  const sets = allSets.filter((s) => s.file?.startsWith(prefix));

  const sections: DeckSection[] = [];
  for (const set of sets) {
    let questions: RawQuestion[] = [];
    if (prefix === 'standardPractices/') {
      // "standardPractices/01_standard_practices.json" -> data/s/standardpractices/1.json
      const base = set.file.slice(prefix.length);
      const num = parseInt(base, 10);
      if (Number.isFinite(num)) {
        questions = await readJson<RawQuestion[]>(`s/standardpractices/${num}.json`);
      }
    } else {
      // "systems/13_sheet_metal.json" -> data/s/s-rating/13_sheet_metal.json
      const base = set.file.slice(prefix.length);
      questions = await readJson<RawQuestion[]>(`s/s-rating/${base}`);
    }
    sections.push({
      id: set.id,
      title: set.name,
      shortTitle: set.shortTitle,
      subtitle: set.subtitle,
      weight: set.weight ?? 1,
      questions,
    });
  }
  return sections;
}

async function buildSStandardPractices(): Promise<DeckPayload> {
  return {
    title: 'S – Standard Practices',
    description:
      'Select one or more Standard Practices sections (01–12) and study them in Flashcard, Practice, or Test mode.',
    sections: await buildSStructures('standardPractices/'),
  };
}

async function buildSRatingStructures(): Promise<DeckPayload> {
  return {
    title: 'S Rating – Structures',
    description:
      'Select one or more Structures rating sections (13–20) and study them in Flashcard, Practice, or Test mode.',
    sections: await buildSStructures('systems/'),
  };
}

// --- REGS (data/regs) ------------------------------------------------------
function extractSectionCode(setName: string, fallback?: string) {
  const match = setName.match(/^(\d{1,2}\.0)\b/);
  return match?.[1] ?? fallback ?? '';
}

async function buildRegs(): Promise<DeckPayload> {
  const m = await readJson<ModuleMetadata>('regs/metadata.json');
  const carsQ = await readJson<RawQuestion[]>('regs/CARs.json');
  const stdQ = await readJson<RawQuestion[]>('regs/Standards.json');
  const sub = m.submodules?.[0];

  // Sections are defined by tcSectionCode, not by which file a question
  // happens to sit in: 22 questions live in CARs.json while their code
  // belongs to Standards sets, so filter the pooled union of both files.
  // Pooling is safe — the two files have zero ID overlap and every
  // tcSectionCode maps to exactly one metadata set (code→set is 1:1), so
  // each question is still served exactly once.
  const pooled = [...carsQ, ...stdQ];

  const sections: DeckSection[] =
    sub?.sets?.map((set) => {
      const sectionCode = extractSectionCode(set.name, set.shortTitle);
      const questions = sectionCode
        ? (pooled as any[]).filter((q) => (q?.tcSectionCode ?? '') === sectionCode)
        : [];
      return {
        id: set.id,
        title: set.name,
        shortTitle: set.shortTitle ?? set.id,
        subtitle: set.subtitle ?? '',
        weight: set.weight ?? 1,
        questions: questions as RawQuestion[],
      };
    }) ?? [];

  return {
    title: m.moduleTitle ?? 'Regulatory Requirements – M',
    description:
      m.moduleDescription ??
      'Transport Canada CARs and Standards applicable to the M rating (based on the TC guide).',
    sections,
  };
}

// --- BREGS · Balloons (data/bregs) -----------------------------------------
async function buildBregs(): Promise<DeckPayload> {
  const m = await readJson<ModuleMetadata>('bregs/metadata.json');
  const carsQ = await readJson<RawQuestion[]>('bregs/CARs.json');
  const stdQ = await readJson<RawQuestion[]>('bregs/Standards.json');
  const sub = m.submodules?.[0];

  const sections: DeckSection[] =
    sub?.sets?.map((set) => {
      const all = set.file === 'CARs.json' ? carsQ : stdQ;
      // BREGS sets are numbered "01", "02", … in the set name, and the
      // questions carry the matching TC section code ("1.0", "2.0", …).
      const prefix = set.name.match(/^(\d{1,2})\b/)?.[1];
      const sectionCode = prefix ? `${parseInt(prefix, 10)}.0` : '';
      const filtered = sectionCode
        ? (all as any[]).filter((q) => (q?.tcSectionCode ?? '') === sectionCode)
        : [];
      return {
        id: set.id,
        title: set.name,
        // Título localizado da secção, quando o metadata o traz
        // (QA logado, 21/dez/2026 — a secção BREGS aparecia em inglês
        // na interface PT).
        titleByLang: (set as { titleByLang?: DeckSection['titleByLang'] })
          .titleByLang,
        // BREGS metadata defines no shortTitle (unlike REGS/M/S). Leave it
        // empty — NOT the raw set id — so the section picker falls back to
        // the set name ("01 – Balloon Regulations & Procedures").
        shortTitle: set.shortTitle ?? '',
        subtitle: set.subtitle ?? '',
        weight: set.weight ?? 1,
        // F15 (Missão 4): serve EXACTLY the filtered section — when the
        // filter matches nothing the section is empty, like FAA/ANAC.
        // The old fallback served the WHOLE file whenever the filter
        // came back empty, so any future set whose code has no questions
        // yet would silently duplicate the file across sections.
        questions: filtered as RawQuestion[],
      };
    }) ?? [];

  return {
    title: m.moduleTitle ?? 'Balloons – Licence B',
    description:
      m.moduleDescription ??
      'Hot air balloon regulations, operations, maintenance practices and BREGS requirements.',
    sections,
  };
}

// --- FAA One · General / Airframe / Powerplant (data/faa-*) -----------------
// LIVE (30/nov/2026): one deck per written exam, ACS areas as sections via
// metadata.json. The phase-1 bank (1,544 questions: General 400, Airframe
// 600, Powerplant 544) is published as set files in each folder — the same
// house format as the AME banks. The /api/study/deck entitlement guard runs
// BEFORE these builders with guard keys in the standard licence-first shape
// ('faa-general.general' etc.), resolving to the FAA licence entitlements.
// The builders still tolerate missing metadata/set files by returning empty
// sections instead of throwing, so a partial bank can never crash the route.
async function buildFaaDeck(
  dir: string,
  fallbackTitle: string,
  fallbackDescription: string,
): Promise<DeckPayload> {
  let m: ModuleMetadata;
  try {
    m = await readJson<ModuleMetadata>(`${dir}/metadata.json`);
  } catch {
    return { title: fallbackTitle, description: fallbackDescription, sections: [] };
  }
  const sub = m.submodules?.[0];

  const sections: DeckSection[] = [];
  for (const set of sub?.sets ?? []) {
    let questions: RawQuestion[] = [];
    try {
      questions = await readJson<RawQuestion[]>(`${dir}/${set.file}`);
    } catch {
      questions = [];
    }
    sections.push({
      id: set.id,
      title: set.name,
      shortTitle: set.shortTitle ?? set.id,
      subtitle: buildSubtitle(set),
      weight: set.weight ?? 1,
      questions,
    });
  }

  return {
    title: m.moduleTitle ?? fallbackTitle,
    description: m.moduleDescription ?? fallbackDescription,
    sections,
  };
}

async function buildFaaGeneral(): Promise<DeckPayload> {
  return buildFaaDeck(
    'faa-general',
    'General – FAA (AMG)',
    'FAA Mechanic General written exam (ACS AMG areas): regulations, applied physics and math, drawings, weight and balance, materials, fluid lines, corrosion control, ground operations, inspection and basic electricity.',
  );
}

async function buildFaaAirframe(): Promise<DeckPayload> {
  return buildFaaDeck(
    'faa-airframe',
    'Airframe – FAA (AMA)',
    'FAA Mechanic Airframe written exam (ACS AMA areas): structures and repairs, and airframe systems including hydraulics, landing gear, fuel, electrical, instruments, communications/navigation, ice/rain/fire protection, cabin environment and position/warning.',
  );
}

async function buildFaaPowerplant(): Promise<DeckPayload> {
  return buildFaaDeck(
    'faa-powerplant',
    'Powerplant – FAA (AMP)',
    'FAA Mechanic Powerplant written exam (ACS AMP areas): engine theory and construction, inspection/maintenance/operation, and powerplant systems including induction, exhaust, cooling, lubrication, ignition/starting, fuel metering, engine electrical, fire protection, propellers and APU.',
  );
}

// --- ANAC One · Básico / Célula / GMP / Aviônicos (data/anac-*) -------------
// LIVE (30/nov/2026): one deck per track, blueprint subjects as sections
// via metadata.json (mirrors the data/faa-* shape). The phase-1 bank
// (1,800 questions: Básico 400, Célula 500, GMP 500, Aviônicos 400) is
// published as set files in each folder — imported from the production
// drafts (~/workspace/hangar101/anac-one/drafts), grouped by
// anacSectionCode. The ANAC area is PT-BR by design — fallback
// titles/descriptions are in Portuguese. The /api/study/deck
// entitlement guard runs BEFORE these builders with guard keys in the
// standard licence-first shape ('anac-basico.basico' etc.), resolving
// to the ANAC licence entitlements. The builders still tolerate
// missing metadata/set files by returning empty sections instead of
// throwing, so a partial bank can never crash the route.
async function buildAnacDeck(
  dir: string,
  fallbackTitle: string,
  fallbackDescription: string,
): Promise<DeckPayload> {
  let m: ModuleMetadata;
  try {
    m = await readJson<ModuleMetadata>(`${dir}/metadata.json`);
  } catch {
    return { title: fallbackTitle, description: fallbackDescription, sections: [] };
  }
  const sub = m.submodules?.[0];

  const sections: DeckSection[] = [];
  for (const set of sub?.sets ?? []) {
    let questions: RawQuestion[] = [];
    try {
      questions = await readJson<RawQuestion[]>(`${dir}/${set.file}`);
    } catch {
      questions = [];
    }
    sections.push({
      id: set.id,
      title: set.name,
      shortTitle: set.shortTitle ?? set.id,
      subtitle: buildSubtitle(set),
      weight: set.weight ?? 1,
      questions,
    });
  }

  return {
    title: m.moduleTitle ?? fallbackTitle,
    description: m.moduleDescription ?? fallbackDescription,
    sections,
  };
}

async function buildAnacBasico(): Promise<DeckPayload> {
  return buildAnacDeck(
    'anac-basico',
    'Básico – MMA (ANAC)',
    'Módulo comum do RBAC 65, pré-requisito das habilitações CEL/GMP/AVI: matemática, ciências aplicadas, desenho técnico, inglês técnico, materiais e processos, corrosão e proteção, eletricidade básica, peso e balanceamento, metrologia/ferramentas/inspeção e regulamentação da aviação civil.',
  );
}

async function buildAnacCel(): Promise<DeckPayload> {
  return buildAnacDeck(
    'anac-cel',
    'Célula (CEL) – MMA (ANAC)',
    'Habilitação Célula do MMA (RBAC 65): estruturas e revestimentos, sistemas hidráulicos e pneumáticos, trem de pouso, comandos de voo, pressurização e ar condicionado, proteção contra gelo/chuva/fogo e sistema de combustível (célula).',
  );
}

async function buildAnacGmp(): Promise<DeckPayload> {
  return buildAnacDeck(
    'anac-gmp',
    'Grupo Motopropulsor (GMP) – MMA (ANAC)',
    'Habilitação Grupo Motopropulsor do MMA (RBAC 65): motores a pistão, motores a turbina, hélices e rotores, sistema de combustível (motor), ignição e partida, lubrificação e arrefecimento, admissão/escape e proteção contra fogo.',
  );
}

async function buildAnacAvi(): Promise<DeckPayload> {
  return buildAnacDeck(
    'anac-avi',
    'Aviônicos (AVI) – MMA (ANAC)',
    'Habilitação Aviônicos do MMA (RBAC 65): eletricidade e eletrônica avançada, instrumentos de voo, comunicação, navegação, sistemas digitais e barramentos de dados, piloto automático e vigilância/radar/transponder.',
  );
}

// --- EASA One · trilhas Part-66 A/B1/B2/B3 (estrutura, 12/dez/2026) --------
// Os módulos Part-66 de cada trilha vêm da matriz em lib/easa.ts (fonte
// única, com a configuração de exame do Appendix II). Alguns bancos
// ainda NÃO existem (M12–M17): os construtores seguem o molde
// tolerante do FAA/ANAC — metadata/sets em falta devolvem secções
// vazias, nunca erro. Desde a abertura total de 22/dez/2026 os
// módulos estão 'active' em moduleFlags mesmo sem banco; a
// descrição do módulo declara "Question bank in production" e o
// motor mostra o estado vazio honesto. Dados:
// data/easa-<trilha>/<módulo>/metadata.json (config de exame já
// preenchida; sets vazios onde o banco não existe).
async function buildEasaDeck(
  dir: string,
  fallbackTitle: string,
  fallbackDescription: string,
): Promise<DeckPayload> {
  let m: ModuleMetadata;
  try {
    m = await readJson<ModuleMetadata>(`${dir}/metadata.json`);
  } catch {
    return { title: fallbackTitle, description: fallbackDescription, sections: [] };
  }
  const sub = m.submodules?.[0];

  const sections: DeckSection[] = [];
  for (const set of sub?.sets ?? []) {
    let questions: RawQuestion[] = [];
    try {
      questions = await readJson<RawQuestion[]>(`${dir}/${set.file}`);
    } catch {
      questions = [];
    }
    sections.push({
      id: set.id,
      title: set.name,
      shortTitle: set.shortTitle ?? set.id,
      subtitle: buildSubtitle(set),
      weight: set.weight ?? 1,
      questions,
    });
  }

  return {
    title: m.moduleTitle ?? fallbackTitle,
    description: m.moduleDescription ?? fallbackDescription,
    sections,
  };
}

// --- Registry ---------------------------------------------------------------
export type DeckKey = { license: string; module: string; guardModuleKey: string };

const BUILDERS: Record<string, { guardModuleKey: string; build: () => Promise<DeckPayload> }> = {
  'm/standard-practices': { guardModuleKey: 'm.standard-practices', build: buildMStandardPractices },
  'm/airframe': { guardModuleKey: 'm.airframe', build: buildMAirframe },
  'm/powerplant': { guardModuleKey: 'm.powerplant', build: buildMPowerplant },
  'e/standard-practices': { guardModuleKey: 'e.standard-practices', build: buildEStandardPractices },
  'e/rating-avionics': { guardModuleKey: 'e.rating-avionics', build: buildERatingAvionics },
  's/standard-practices': { guardModuleKey: 's.standard-practices', build: buildSStandardPractices },
  's/rating-structures': { guardModuleKey: 's.rating-structures', build: buildSRatingStructures },
  'regs/core': { guardModuleKey: 'regs.core', build: buildRegs },
  'balloons/bregs': { guardModuleKey: 'balloons.bregs', build: buildBregs },
  // FAA One (live): pass mark is the engine-wide 70% (AdvancedEngine),
  // which already matches the FAA written-exam cut — no per-licence cut
  // config exists or is needed. Test size (100) comes from the study
  // pages' defaultTestQuestionCount; the timer is 1 min/question.
  'faa-general/general': { guardModuleKey: 'faa-general.general', build: buildFaaGeneral },
  'faa-airframe/airframe': { guardModuleKey: 'faa-airframe.airframe', build: buildFaaAirframe },
  'faa-powerplant/powerplant': { guardModuleKey: 'faa-powerplant.powerplant', build: buildFaaPowerplant },
  // ANAC One (live): the ANAC theoretical-exam cut is nota ≥ 7 (70%),
  // which the engine-wide 70% pass mark (AdvancedEngine) already matches
  // — no per-licence cut config exists or is needed. Guard keys in the
  // standard licence-first shape, like the FAA's (the skeleton's
  // 'anac.basico' shape resolved to a licence prefix nobody can hold).
  'anac-basico/basico': { guardModuleKey: 'anac-basico.basico', build: buildAnacBasico },
  'anac-cel/cel': { guardModuleKey: 'anac-cel.cel', build: buildAnacCel },
  'anac-gmp/gmp': { guardModuleKey: 'anac-gmp.gmp', build: buildAnacGmp },
  'anac-avi/avi': { guardModuleKey: 'anac-avi.avi', build: buildAnacAvi },
};

// EASA One (estrutura, 12/dez/2026): o registo dos decks nasce da
// matriz lib/easa.ts — uma entrada por trilha×módulo, com a chave de
// guarda canónica '<licença>.<módulo>' (nunca aliases).
for (const track of EASA_TRACKS) {
  for (const mod of track.modules) {
    BUILDERS[`${track.licenceId}/${mod.id}`] = {
      guardModuleKey: `${track.licenceId}.${mod.id}`,
      build: () =>
        buildEasaDeck(
          `${track.licenceId}/${mod.id}`,
          `Module ${mod.number} – ${mod.title} (${track.name})`,
          `EASA Part-66 Module ${mod.number} (${mod.title}) for ${track.name}: ${mod.examQuestions} multiple-choice questions in ${mod.examMinutes} minutes in the real exam, pass mark 75%. Question bank in production.`,
        ),
    };
  }
}

export function getDeckBuilder(license: string, module: string) {
  return BUILDERS[`${license}/${module}`] ?? null;
}
