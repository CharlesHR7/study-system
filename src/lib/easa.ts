// src/lib/easa.ts
//
// EASA One — matriz Part-66 (estrutura, 12/dez/2026).
//
// Fonte única da ESTRUTURA da família: categorias-trilha, os módulos de
// cada uma e a configuração REAL de exame de cada módulo (Appendix II ao
// Anexo III (Part-66) do Regulamento (UE) n.º 1321/2014, redacção do
// Regulamento (UE) 2023/989). Desenho completo em
// ~/workspace/hangar101/auditoria/desenho-easa-one-2026-12-12.md.
//
// Âmbito v1 (estrutura): trilhas A, B1, B2 (incl. B2L) e B3. A categoria
// C não tem conjunto de módulos próprio (exige os conhecimentos de B1 ou
// de B2) e não é licença na app; B1.E/Módulo 18 e a categoria L ficam
// para decisão de âmbito do proprietário (fase 2). Os módulos são a
// UNIÃO dos conjuntos das subcategorias da trilha — as variantes
// (11A/11B/11C, 11 vs 12, 15 vs 16) viram secções dentro do deck do
// módulo na fase de conteúdo, com o banco etiquetado por nível (1/2/3)
// e subcategoria. As QUESTÕES são sempre em inglês (regra do dono,
// 12/dez/2026); só a interface se localiza.

import { getModuleFlag, type ModuleStatus } from './moduleFlags';

export type EasaLicenceId = 'easa-a' | 'easa-b1' | 'easa-b2' | 'easa-b3';

export type EasaModuleId =
  | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9'
  | 'm10' | 'm11' | 'm12' | 'm13' | 'm14' | 'm15' | 'm16' | 'm17';

export interface EasaModuleInfo {
  id: EasaModuleId;
  /** Número oficial do módulo no Appendix I. */
  number: number;
  /** Título oficial (EN — títulos de módulo não se traduzem, como as questões). */
  title: string;
  /** Prova real nesta trilha (Appendix II): questões MCQ e minutos. */
  examQuestions: number;
  examMinutes: number;
  /** Questões de ensaio no exame real (só o Módulo 7: 2, em todas as categorias). */
  essays?: number;
  /** Nota ao formato (variantes de subcategoria, ratings B2L…). */
  examNote?: string;
}

export interface EasaTrack {
  licenceId: EasaLicenceId;
  /** Nome curto da trilha (EN, como os nomes das outras licenças). */
  name: string;
  /** Subcategorias cobertas pela trilha. */
  subcategories: string;
  modules: EasaModuleInfo[];
}

const M = (
  n: number,
  title: string,
  examQuestions: number,
  examMinutes: number,
  extra?: Partial<EasaModuleInfo>,
): EasaModuleInfo => ({ id: `m${n}` as EasaModuleId, number: n, title, examQuestions, examMinutes, ...extra });

// Títulos oficiais (Appendix I) — reutilizados por todas as trilhas.
const T = {
  m1: 'Mathematics',
  m2: 'Physics',
  m3: 'Electrical Fundamentals',
  m4: 'Electronic Fundamentals',
  m5: 'Digital Techniques / Electronic Instrument Systems',
  m6: 'Materials and Hardware',
  m7: 'Maintenance Practices',
  m8: 'Basic Aerodynamics',
  m9: 'Human Factors',
  m10: 'Aviation Legislation',
  m11: 'Aeroplane Aerodynamics, Structures and Systems',
  m12: 'Helicopter Aerodynamics, Structures and Systems',
  m13: 'Aircraft Aerodynamics, Structures and Systems',
  m14: 'Propulsion',
  m15: 'Gas Turbine Engine',
  m16: 'Piston Engine',
  m17: 'Propeller',
} as const;

const ESSAY_M7 = { essays: 2, examNote: 'Plus 2 essay questions (20 min each) in the real exam.' } as const;

export const EASA_TRACKS: EasaTrack[] = [
  {
    licenceId: 'easa-a',
    name: 'Category A',
    subcategories: 'A1 · A2 · A3 · A4',
    modules: [
      M(1, T.m1, 16, 20),
      M(2, T.m2, 32, 40),
      M(3, T.m3, 20, 25),
      M(5, T.m5, 20, 25),
      M(6, T.m6, 52, 65),
      M(7, T.m7, 76, 95, ESSAY_M7),
      M(8, T.m8, 24, 30),
      M(9, T.m9, 28, 35),
      M(10, T.m10, 32, 40),
      M(11, T.m11, 108, 135, { examNote: 'A1/A2 only. Paper sizes: 11A (turbine) 108 questions, 11B (piston) 72 questions — variants become deck sections.' }),
      M(12, T.m12, 100, 125, { examNote: 'A3/A4 only.' }),
      M(15, T.m15, 60, 75, { examNote: 'A1/A3 only (turbine).' }),
      M(16, T.m16, 52, 65, { examNote: 'A2/A4 only (piston).' }),
      M(17, T.m17, 20, 25, { examNote: 'A1/A2 only.' }),
    ],
  },
  {
    licenceId: 'easa-b1',
    name: 'Category B1',
    subcategories: 'B1.1 · B1.2 · B1.3 · B1.4',
    modules: [
      M(1, T.m1, 32, 40),
      M(2, T.m2, 52, 65),
      M(3, T.m3, 52, 65),
      M(4, T.m4, 20, 25),
      M(5, T.m5, 40, 50),
      M(6, T.m6, 80, 100),
      M(7, T.m7, 80, 100, ESSAY_M7),
      M(8, T.m8, 24, 30),
      M(9, T.m9, 28, 35),
      M(10, T.m10, 44, 55),
      M(11, T.m11, 140, 175, { examNote: 'B1.1/B1.2 only. Paper sizes: 11A (turbine) 140 questions, 11B (piston) 100 questions — variants become deck sections.' }),
      M(12, T.m12, 128, 160, { examNote: 'B1.3/B1.4 only.' }),
      M(15, T.m15, 92, 115, { examNote: 'B1.1/B1.3 only (turbine).' }),
      M(16, T.m16, 76, 95, { examNote: 'B1.2/B1.4 only (piston).' }),
      M(17, T.m17, 32, 40, { examNote: 'B1.1/B1.2 only.' }),
    ],
  },
  {
    licenceId: 'easa-b2',
    name: 'Category B2',
    subcategories: 'B2 · B2L',
    modules: [
      M(1, T.m1, 32, 40),
      M(2, T.m2, 52, 65),
      M(3, T.m3, 52, 65),
      M(4, T.m4, 40, 50),
      M(5, T.m5, 72, 90),
      M(6, T.m6, 60, 75),
      M(7, T.m7, 60, 75, ESSAY_M7),
      M(8, T.m8, 24, 30),
      M(9, T.m9, 28, 35),
      M(10, T.m10, 44, 55),
      M(13, T.m13, 188, 235, { examNote: 'B2L sits this module per system rating (Appendix II table by rating).' }),
      M(14, T.m14, 32, 40),
    ],
  },
  {
    licenceId: 'easa-b3',
    name: 'Category B3',
    subcategories: 'Piston aeroplanes ≤ 2 000 kg',
    modules: [
      M(1, T.m1, 32, 40),
      M(2, T.m2, 32, 40),
      M(3, T.m3, 24, 30),
      M(4, T.m4, 20, 25),
      M(5, T.m5, 20, 25),
      M(6, T.m6, 80, 100),
      M(7, T.m7, 80, 100, ESSAY_M7),
      M(8, T.m8, 24, 30),
      M(9, T.m9, 28, 35),
      M(10, T.m10, 44, 55),
      M(11, T.m11, 60, 75, { examNote: 'Paper 11C (B3 aeroplanes), 60 questions.' }),
      M(16, T.m16, 76, 95),
      M(17, T.m17, 32, 40),
    ],
  },
];

export function getEasaTrack(licenceId: string): EasaTrack | undefined {
  return EASA_TRACKS.find((t) => t.licenceId === licenceId);
}

export interface EasaTrackAvailability {
  /** Módulos com flag 'active' — servidos AGORA. */
  available: EasaModuleInfo[];
  /** Módulos ainda fechados (coming_soon/manutenção) — abrem depois. */
  pending: EasaModuleInfo[];
  total: number;
}

/**
 * Estado REAL de um módulo, lido da flag (lib/moduleFlags) — a ÚNICA
 * fonte de disponibilidade (fiação comercial, 12/dez/2026).
 */
export function easaModuleStatus(
  licenceId: EasaLicenceId,
  moduleId: EasaModuleId,
): ModuleStatus {
  return getModuleFlag(licenceId, moduleId as never).status;
}

/**
 * Disponibilidade REAL de uma trilha, derivada das flags: nenhuma
 * superfície escreve disponibilidade à mão — o /pricing e as homes
 * das trilhas lêem daqui, por isso o dia em que os módulos virarem
 * 'active' nas flags acende a disponibilidade certa sem código novo.
 */
export function trackAvailability(licenceId: EasaLicenceId): EasaTrackAvailability {
  const modules = getEasaTrack(licenceId)?.modules ?? [];
  const available = modules.filter((m) => easaModuleStatus(licenceId, m.id) === 'active');
  const pending = modules.filter((m) => easaModuleStatus(licenceId, m.id) !== 'active');
  return { available, pending, total: modules.length };
}

/** Chave de guarda canónica de um módulo EASA ('easa-b1.m7'). */
export function easaModuleKey(licenceId: EasaLicenceId, moduleId: EasaModuleId): string {
  return `${licenceId}.${moduleId}`;
}
