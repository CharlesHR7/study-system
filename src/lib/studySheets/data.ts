// src/lib/studySheets/data.ts
//
// Study Sheets (20/dez/2026 — produção completa, ordem do Charles:
// "produzir tudo e fazemos um único deploy"). As 79 folhas Compass
// promovidas ao padrão v3/v4 do piloto aprovado: caso real a abrir
// (+ link pro Case da revista quando existe), nota que ensina o
// subtópico na ordem da apostila oficial (fonte + código da prova no
// cabeçalho do painel), ilustração rica gerada sem texto dentro com
// selos numerados em código, DIAGRAMA TÉCNICO SVG exato onde o
// assunto pede precisão, pegadinhas classificadas, faixa de números,
// fixação de 6 questões e cartões SRS. Dados gerados por
// scripts/build-study-sheets-data.mjs a partir do piloto e dos lotes
// de produção — NÃO editar sheets.json à mão.

import { COMPASS_SHEETS, type CompassSheetMeta } from '@/lib/compassSheetsIndex';
import rawMeta from './sheets-meta.json';

// ATENÇÃO (auditoria de acessos, 21/dez/2026): este módulo é
// importado por componentes de CLIENTE — só pode conter metadados
// leves (sheets-meta.json: id/título/hook/arte/contagens, gerado por
// scripts/build-study-sheets-data.mjs). O corpo completo das folhas
// vive em data.server.ts (server-only). NUNCA voltar a importar
// sheets.json aqui: foi assim que o conteúdo pago foi parar a um
// chunk estático público.

export type StudySheetTrap = { type: string; title: string; text: string };
export type StudySheetFixation = {
  q: string;
  options: string[];
  answer: number;
  why: string;
  /** Índice da pegadinha da folha que esta questão trabalha (quando há). */
  trap?: number | null;
  /** Índice do cartão SRS ligado a esta questão (quando há). */
  cardIndex?: number | null;
};
export type StudySheetCard = { front: string; back: string };

/** Unidade do resumão legado Compass (correção de rumo, 20/dez/2026):
 * a folha nova reembala este texto — não o substitui. */
export type StudySheetLegacyUnit = { title: string; items: string[] };
export type StudySheetLegacyFormulas = {
  header: string[] | null;
  rows: string[][];
  items?: string[];
} | null;
export type StudySheetBankLink = {
  license: string;
  module: string;
  route: string;
  label: string;
  count: number;
};
export type StudySheetErrorBasis = {
  official: { exams: { exam: string; pass: number; source: string }[]; note: string } | null;
  bank: { mappedQuestions: number; decks: string[]; legacyTrapThemes: number };
  /** Telemetria central de alunos não existe — nunca afirmar o contrário. */
  telemetry: 'none-central';
};

/** Foto real do caso (registo de mídia verificado PD/CC/OGL), com
 *  legenda que ensina em 3 partes: o que vês → por que aconteceu →
 *  o que a prova cobra. Só existe nas folhas com foto verificada. */
export type StudySheetCasePhoto = {
  src: string;
  page: string;
  credit: { pt: string; en: string };
  license: string;
  see: { pt: string; en: string };
  why: { pt: string; en: string };
  exam: { pt: string; en: string };
};

export type StudySheet = {
  id: string;
  world: string;
  title: string;
  en: string;
  hook: string;
  case: { title: string; text: string; source: string; lesson: string };
  casePhoto?: StudySheetCasePhoto;
  caseLink: { page: string | null; title: string | null; training: string | null };
  note: string[];
  /** Painel completo (ilustração numerada + diagrama técnico + como funciona), HTML da casa. */
  diagram: string;
  traps: StudySheetTrap[];
  numbers: string[];
  fixation: StudySheetFixation[];
  cards: StudySheetCard[];
  artFile: string;
  next?: string;
  /** Resumão Compass legado, verbatim (a base desta folha). */
  legacyUnits: StudySheetLegacyUnit[];
  legacyConcepts: { term: string; text: string }[];
  legacyFormulas: StudySheetLegacyFormulas;
  /** Pegadinhas legadas (§5) verbatim — os pontos de falha conhecidos. */
  legacyTraps: string[];
  legacyBankNote: string | null;
  /** Ligação ao banco: prática do tópico por deck (sheetIds das questões). */
  bankLinks: StudySheetBankLink[];
  bankTotal: number;
  errorBasis: StudySheetErrorBasis;
};

export type SheetLicence = 'ame' | 'faa' | 'anac' | 'easa';

export const SHEET_LICENCES: SheetLicence[] = ['ame', 'faa', 'anac', 'easa'];

/** Produto (pack avulso) e entitlement de cada licença. */
export const SHEET_PACK_PRODUCT: Record<SheetLicence, string> = {
  ame: 'sheets-ame',
  faa: 'sheets-faa',
  anac: 'sheets-anac',
  easa: 'sheets-easa',
};

/** Licenças-passe (linhas LicenseEntitlement) que compõem cada família. */
export const SHEET_FAMILY_LICENCES: Record<SheetLicence, string[]> = {
  ame: ['m', 'e', 's', 'balloons', 'regs'],
  faa: ['faa-general', 'faa-airframe', 'faa-powerplant'],
  anac: ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'],
  easa: ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'],
};

const META_BY_ID = new Map<string, CompassSheetMeta>(
  COMPASS_SHEETS.map((m) => [m.id, m]),
);

/** Metadados leves de uma folha — o máximo que o cliente pode ver
 * sem entitlement: identificação, título, gancho público, arte e
 * contagens. O corpo (caso/nota/fixação/SRS/legado) é do servidor. */
export type StudySheetMetaLight = {
  id: string;
  world: string;
  title: string;
  en: string;
  hook: string;
  artFile: string;
  bankTotal: number;
  fixationCount: number;
  cardsCount: number;
  next: string | null;
};

export const STUDY_SHEET_META = rawMeta as StudySheetMetaLight[];

const LIGHT_BY_ID = new Map<string, StudySheetMetaLight>(
  STUDY_SHEET_META.map((s) => [s.id, s]),
);

export function studySheetLight(id: string): StudySheetMetaLight | undefined {
  return LIGHT_BY_ID.get(id);
}

export function studySheetMeta(id: string): CompassSheetMeta | undefined {
  return META_BY_ID.get(id);
}

/** A que licenças (packs) uma folha pertence: agência ALL = as quatro. */
export function sheetLicences(id: string): SheetLicence[] {
  const agency = META_BY_ID.get(id)?.agency ?? 'ALL';
  if (agency === 'TC') return ['ame'];
  if (agency === 'FAA') return ['faa'];
  if (agency === 'ANAC') return ['anac'];
  if (agency === 'EASA') return ['easa'];
  return [...SHEET_LICENCES];
}

/** Metadados leves das folhas de uma licença (packs): tronco + agência. */
export function sheetsMetaForLicence(licence: SheetLicence): StudySheetMetaLight[] {
  return STUDY_SHEET_META.filter((s) => sheetLicences(s.id).includes(licence));
}

export function countForLicence(licence: SheetLicence): number {
  return sheetsMetaForLicence(licence).length;
}

/**
 * Folhas grátis: NENHUMA desde 21/dez/2026 — extensão da decisão do
 * dono ("E sem folhas grátis também. O cara testa só pelo modo
 * demo."). Até 20/dez/2026 eram 3 por licença (a união era C01, C04,
 * C06, C09, C10, P05); a amostra gratuita da casa passou a ser só o
 * modo demo. A estrutura fica (vazia) porque o caminho inteiro —
 * listagens, leitor público e leitor da app — pergunta isFreeSheet:
 * sem passe da licença ou pack, a folha mostra a porta de Unlock.
 */
export const FREE_SHEETS_BY_LICENCE: Record<SheetLicence, string[]> = {
  ame: [],
  faa: [],
  anac: [],
  easa: [],
};

export const FREE_SHEET_IDS: string[] = Array.from(
  new Set(Object.values(FREE_SHEETS_BY_LICENCE).flat()),
);

export function isFreeSheet(id: string): boolean {
  return FREE_SHEET_IDS.includes(id);
}

/**
 * Cursos das Study Sheets (cabeçalho de curso, 20/dez/2026 — print do
 * Charles do Módulo 9 da Lockwire: nome do curso + assunto em grande,
 * visual forte, linha de factos do exame, começar/continuar,
 * contadores). Factos de exame SÓ onde a casa os tem verificados:
 * FAA (formato oficial dos três exames), EASA (Appendix II via
 * examConfig/easa.ts), ANAC (matriz oficial: módulos de 60 questões).
 * AME/TC sem linha de exame — não inventamos números oficiais.
 * heroSheetId: folha cuja arte é a imagem do curso (a amostra grátis
 * emblemática da licença).
 */
export type SheetCourseInfo = {
  name: string;
  subject: { en: string; pt: string };
  examFacts?: { en: string; pt: string };
  heroSheetId: string;
};

export const SHEET_COURSES: Record<SheetLicence, SheetCourseInfo> = {
  ame: {
    name: 'AME — Transport Canada',
    subject: {
      en: 'M, E and S licences: standard practices, airframe, powerplant and regulation — the Canadian AME path',
      pt: 'Licenças M, E e S: práticas padrão, estrutura, motores e regulação — o caminho do AME no Canadá',
    },
    heroSheetId: 'C09',
  },
  faa: {
    name: 'FAA A&P',
    subject: {
      en: 'General · Airframe · Powerplant — the three written exams of the FAA mechanic',
      pt: 'General · Airframe · Powerplant — os três exames escritos do mecânico FAA',
    },
    examFacts: {
      en: 'General 60 questions · Airframe 100 · Powerplant 100 — 2 h each · 70% to pass',
      pt: 'General 60 questões · Airframe 100 · Powerplant 100 — 2 h cada · corte de 70%',
    },
    heroSheetId: 'P05',
  },
  anac: {
    name: 'ANAC MMA',
    subject: {
      en: 'Basic · Airframe · Powerplant · Avionics — the MMA modules, sheet by sheet',
      pt: 'Básico · Célula · Motopropulsor · Aviônicos — os módulos do MMA, folha a folha',
    },
    examFacts: {
      en: 'Official matrix: 60-question modules',
      pt: 'Matriz oficial: módulos de 60 questões',
    },
    heroSheetId: 'C06',
  },
  easa: {
    name: 'EASA Part-66',
    subject: {
      en: 'Categories A · B1 · B2 · B3 — the 17 Part-66 modules, one topic per sheet',
      pt: 'Categorias A · B1 · B2 · B3 — os 17 módulos do Part-66, um tópico por folha',
    },
    examFacts: {
      en: 'Per-module exams (Appendix II) · 75% to pass · 75 seconds per question',
      pt: 'Provas por módulo (Appendix II) · corte de 75% · 75 segundos por questão',
    },
    heroSheetId: 'C10',
  },
};
