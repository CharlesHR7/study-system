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
import rawSheets from './sheets.json';

export type StudySheetTrap = { type: string; title: string; text: string };
export type StudySheetFixation = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};
export type StudySheetCard = { front: string; back: string };

export type StudySheet = {
  id: string;
  world: string;
  title: string;
  en: string;
  hook: string;
  case: { title: string; text: string; source: string; lesson: string };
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

export const STUDY_SHEETS = rawSheets as unknown as StudySheet[];

const BY_ID = new Map<string, StudySheet>(STUDY_SHEETS.map((s) => [s.id, s]));

export function getStudySheet(id: string): StudySheet | undefined {
  return BY_ID.get(id);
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

/** Folhas de uma licença (packs): tronco comum + folhas da agência. */
export function sheetsForLicence(licence: SheetLicence): StudySheet[] {
  return STUDY_SHEETS.filter((s) => sheetLicences(s.id).includes(licence));
}

export function countForLicence(licence: SheetLicence): number {
  return sheetsForLicence(licence).length;
}

/**
 * Amostra grátis SEM conta: 3 folhas por licença (as de maior erro do
 * levantamento — conversões/hardware/peso no tronco, ignição na FAA).
 * A união é o piloto aprovado: C01, C04, C06, C09, C10, P05.
 */
export const FREE_SHEETS_BY_LICENCE: Record<SheetLicence, string[]> = {
  ame: ['C01', 'C04', 'C09'],
  faa: ['P05', 'C10', 'C09'],
  anac: ['C01', 'C06', 'C09'],
  easa: ['C01', 'C06', 'C10'],
};

export const FREE_SHEET_IDS: string[] = Array.from(
  new Set(Object.values(FREE_SHEETS_BY_LICENCE).flat()),
);

export function isFreeSheet(id: string): boolean {
  return FREE_SHEET_IDS.includes(id);
}
