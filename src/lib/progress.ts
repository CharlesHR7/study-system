// src/lib/progress.ts
//
// Progresso do aluno no servidor — registro de AGÊNCIAS → LICENÇAS →
// MATÉRIAS e tipos compartilhados (client-safe: nenhum acesso a banco
// aqui; a camada de servidor é lib/progressServer.ts e o sync do
// cliente é lib/progressClient.ts).
//
// Desenho (Charles, 30/nov/2026 — upgrade-backlog.md, seção "Progresso
// do aluno no servidor + página Meu progresso", com os esclarecimentos
// das 09:36/09:37): a chave do tracking é (AGÊNCIA, LICENÇA) — cada
// agência (AME/TC, FAA, ANAC, EASA) e cada licença dentro dela (M, E,
// S, Balloons, REGS no AME) tem progresso PRÓPRIO e isolado: scores,
// sessões, % dominado e histórico NUNCA se misturam entre agências nem
// entre licenças. A página "Meu progresso" agrupa por agência →
// licença → matéria.
//
// Hoje só o AME está no ar, mas o modelo já nasce com a dimensão
// agência: FAA/ANAC/EASA entram depois como novas linhas deste
// registro — sem retrabalho no sync, nas tabelas ou na página.
//
// "Matéria" aqui é o MÓDULO de estudo do motor (moduleId = a chave de
// localStorage que o AdvancedEngine já usa: `${moduleId}_questionScores_v2`).
// O deckKey aponta pro deck do servidor (lib/study/decks.server.ts),
// que é de onde sai o TOTAL de questões da matéria.

import type { DictKey } from '@/lib/i18n';
import { EASA_TRACKS } from '@/lib/easa';

export type ProgressAgency = {
  key: string;
  /** Chave i18n do rótulo da agência (ex.: "AME One · Transport Canada"). */
  nameKey: DictKey;
  emblem: string;
};

export type ProgressModule = {
  /** moduleId do motor de estudo / chave de localStorage. */
  moduleId: string;
  /** Chave do deck no servidor pra contagem do total de questões. */
  deckLicense: string;
  deckModule: string;
  /** Chave i18n do nome da matéria. */
  nameKey: DictKey;
  /**
   * Nº de questões de uma PROVA (modo test) com o deck inteiro neste
   * módulo — o formato da prova do regulador, igual ao
   * defaultTestQuestionCount que a página do módulo passa ao motor
   * (AME 90, REGS/Balloons 50, FAA 100, ANAC 20). Missão 4 · F3: é a
   * régua de COMPLETUDE do mérito no servidor — uma sessão de teste
   * só pode gerar medalha se tiver min(testQuestions, total do deck)
   * questões, ou seja, se nasceu da seleção do deck inteiro.
   */
  testQuestions: number;
};

export type ProgressWorld = {
  /** Chave da licença = licenseId do motor de estudo / entitlements. */
  key: string;
  agency: string;
  /** Chave i18n do nome da licença. */
  nameKey: DictKey;
  modules: ProgressModule[];
};

export const PROGRESS_AGENCIES: ProgressAgency[] = [
  { key: 'ame', nameKey: 'pgAgencyAme', emblem: '/emblems/ame.png' },
  // FAA One lançou em 30/nov/2026 — a agência entra no registro com as
  // três provas em PROGRESS_WORLDS (agency 'faa').
  { key: 'faa', nameKey: 'pgAgencyFaa', emblem: '/emblems/faa.png' },
  // ANAC One lançou em 30/nov/2026 — a agência entra no registro com os
  // quatro módulos em PROGRESS_WORLDS (agency 'anac').
  { key: 'anac', nameKey: 'pgAgencyAnac', emblem: '/emblems/anac.png' },
  // EASA One (alinhamento 21/dez/2026): a agência entra no registro —
  // as 4 trilhas Part-66 estão em PROGRESS_WORLDS (agency 'easa'),
  // geradas da matriz única lib/easa.ts. Era a peça em falta para as
  // páginas de módulo EASA terem progresso no servidor como as AME:
  // sem mundo registado, progressContextFor devolvia null e os
  // botões Prática/Exame iam sem contadores, a Visão geral dizia
  // "resumo indisponível" e o Progresso nascia vazio.
  { key: 'easa', nameKey: 'pgAgencyEasa', emblem: '/emblems/easa.png' },
];

export const PROGRESS_WORLDS: ProgressWorld[] = [
  {
    key: 'm',
    agency: 'ame',
    nameKey: 'rkWorldM',
    modules: [
      { moduleId: 'standard-practices', deckLicense: 'm', deckModule: 'standard-practices', nameKey: 'cpSubjStandardPractices', testQuestions: 90 },
      { moduleId: 'airframe', deckLicense: 'm', deckModule: 'airframe', nameKey: 'cpSubjAirframe', testQuestions: 90 },
      { moduleId: 'powerplant', deckLicense: 'm', deckModule: 'powerplant', nameKey: 'cpSubjPowerplant', testQuestions: 90 },
    ],
  },
  {
    key: 'e',
    agency: 'ame',
    nameKey: 'rkWorldE',
    modules: [
      { moduleId: 'standard-practices-avionics', deckLicense: 'e', deckModule: 'standard-practices', nameKey: 'cpSubjStandardPractices', testQuestions: 90 },
      { moduleId: 'rating-avionics', deckLicense: 'e', deckModule: 'rating-avionics', nameKey: 'cpSubjAvionics', testQuestions: 90 },
    ],
  },
  {
    key: 's',
    agency: 'ame',
    nameKey: 'rkWorldS',
    modules: [
      { moduleId: 'standard-practices-structures', deckLicense: 's', deckModule: 'standard-practices', nameKey: 'cpSubjStandardPractices', testQuestions: 90 },
      { moduleId: 'rating-structures', deckLicense: 's', deckModule: 'rating-structures', nameKey: 'cpSubjStructures', testQuestions: 90 },
    ],
  },
  {
    key: 'balloons',
    agency: 'ame',
    nameKey: 'rkWorldBalloons',
    modules: [
      { moduleId: 'balloons', deckLicense: 'balloons', deckModule: 'bregs', nameKey: 'cpSubjBregs', testQuestions: 50 },
    ],
  },
  {
    key: 'regs',
    agency: 'ame',
    nameKey: 'rkWorldRegs',
    modules: [
      { moduleId: 'regs', deckLicense: 'regs', deckModule: 'core', nameKey: 'pgModRegs', testQuestions: 50 },
    ],
  },
  // FAA One (30/nov/2026): cada prova é um mundo de UM módulo (o deck da
  // própria prova) — progresso isolado por (faa, prova), como o desenho
  // desta página sempre previu.
  {
    key: 'faa-general',
    agency: 'faa',
    nameKey: 'rkWorldFaaGeneral',
    modules: [
      { moduleId: 'general', deckLicense: 'faa-general', deckModule: 'general', nameKey: 'pgModFaaGeneral', testQuestions: 100 },
    ],
  },
  {
    key: 'faa-airframe',
    agency: 'faa',
    nameKey: 'rkWorldFaaAirframe',
    modules: [
      { moduleId: 'airframe', deckLicense: 'faa-airframe', deckModule: 'airframe', nameKey: 'pgModFaaAirframe', testQuestions: 100 },
    ],
  },
  {
    key: 'faa-powerplant',
    agency: 'faa',
    nameKey: 'rkWorldFaaPowerplant',
    modules: [
      { moduleId: 'powerplant', deckLicense: 'faa-powerplant', deckModule: 'powerplant', nameKey: 'pgModFaaPowerplant', testQuestions: 100 },
    ],
  },
  // ANAC One (30/nov/2026): cada módulo do MMA é um mundo de UM deck
  // (o do próprio módulo) — progresso isolado por (anac, módulo).
  {
    key: 'anac-basico',
    agency: 'anac',
    nameKey: 'rkWorldAnacBasico',
    modules: [
      { moduleId: 'basico', deckLicense: 'anac-basico', deckModule: 'basico', nameKey: 'pgModAnacBasico', testQuestions: 20 },
    ],
  },
  {
    key: 'anac-cel',
    agency: 'anac',
    nameKey: 'rkWorldAnacCel',
    modules: [
      { moduleId: 'cel', deckLicense: 'anac-cel', deckModule: 'cel', nameKey: 'pgModAnacCel', testQuestions: 20 },
    ],
  },
  {
    key: 'anac-gmp',
    agency: 'anac',
    nameKey: 'rkWorldAnacGmp',
    modules: [
      { moduleId: 'gmp', deckLicense: 'anac-gmp', deckModule: 'gmp', nameKey: 'pgModAnacGmp', testQuestions: 20 },
    ],
  },
  {
    key: 'anac-avi',
    agency: 'anac',
    nameKey: 'rkWorldAnacAvi',
    modules: [
      { moduleId: 'avi', deckLicense: 'anac-avi', deckModule: 'avi', nameKey: 'pgModAnacAvi', testQuestions: 20 },
    ],
  },
  // EASA One (21/dez/2026): cada trilha Part-66 é um mundo e cada
  // módulo um deck dentro dela — gerados da matriz única
  // (lib/easa.ts: módulos e nº de questões da prova real, Appendix
  // II), para o registro nunca divergir da estrutura da família.
  // deckLicense/deckModule = a chave do deck em decks.server.ts
  // (easa-<trilha>/<módulo>); testQuestions = as questões da prova
  // real da trilha, a régua de completude das provas qualificantes
  // (a mesma semântica das outras casas: min(testQuestions, total)).
  ...EASA_TRACKS.map((track) => ({
    key: track.licenceId,
    agency: 'easa',
    nameKey: (
      {
        'easa-a': 'rkWorldEasaA',
        'easa-b1': 'rkWorldEasaB1',
        'easa-b2': 'rkWorldEasaB2',
        'easa-b3': 'rkWorldEasaB3',
      } as const
    )[track.licenceId],
    modules: track.modules.map((m) => ({
      moduleId: m.id,
      deckLicense: track.licenceId,
      deckModule: m.id,
      nameKey: `pgModEasa${m.id.toUpperCase()}` as DictKey,
      testQuestions: m.examQuestions,
    })),
  })),
];

/**
 * Mundo FAM One: linha irmã das licenças (não é licença de agência).
 * Os módulos são dinâmicos (`fam-<curso>-m<id>`, gerados pelo motor
 * nos testes de módulo do FAM) e o total do banco não é contado no
 * servidor — a página mostra vistas/dominadas e sessões, sem barra
 * contra o total. O progresso do FAM fica isolado no mundo 'fam',
 * como já acontecia no Study Progress local.
 */
export const FAM_WORLD_KEY = 'fam';
export const FAM_AGENCY_KEY = 'ame';

export function progressAgency(key: string | null | undefined): ProgressAgency | null {
  if (!key) return null;
  return PROGRESS_AGENCIES.find((a) => a.key === key) ?? null;
}

export function progressWorld(key: string | null | undefined): ProgressWorld | null {
  if (!key) return null;
  return PROGRESS_WORLDS.find((w) => w.key === key) ?? null;
}

export function progressModule(worldKey: string, moduleId: string): ProgressModule | null {
  const w = progressWorld(worldKey);
  return w?.modules.find((m) => m.moduleId === moduleId) ?? null;
}

/** (agência, licença) válido pra gravação? 'fam' vale como mundo à parte. */
export function isProgressTarget(agency: string, world: string): boolean {
  if (world === FAM_WORLD_KEY) return agency === FAM_AGENCY_KEY;
  const w = progressWorld(world);
  return !!w && w.agency === agency;
}

/** Contexto de progresso a partir do licenseId do motor de estudo. */
export function progressContextFor(
  licenseId: string | null | undefined,
  moduleId: string,
): { agency: string; world: string } | null {
  if (licenseId) {
    const w = progressWorld(licenseId);
    return w ? { agency: w.agency, world: w.key } : null;
  }
  if (moduleId.startsWith('fam-')) return { agency: FAM_AGENCY_KEY, world: FAM_WORLD_KEY };
  return null;
}

// ---------------------------------------------------------------------
// Tipos do payload de resumo (GET /api/progress)
// ---------------------------------------------------------------------

/** Um ponto do gráfico de evolução: uma prova qualificante (data + %). */
export type ProgressExamPoint = {
  /** Data da prova (ISO). */
  date: string;
  /** Nota da prova (0–100). */
  pct: number;
};

export type ProgressSessionRow = {
  id: string;
  moduleId: string;
  mode: 'practice' | 'test';
  total: number;
  correct: number;
  pct: number;
  createdAt: string; // ISO
};

export type ProgressModuleSummary = {
  moduleId: string;
  /** Total de questões do banco nesta matéria (null = FAM/dinâmico). */
  total: number | null;
  /** Questões com score registrado (vistas). */
  seen: number;
  /** Questões dominadas (score >= 3, a régua do mapa local). */
  mastered: number;
  /** % dominado sobre o total do banco (null quando total é null). */
  pctMastered: number | null;
  tests: number;
  practices: number;
  /**
   * Questões trabalhadas nas sessões de PRÁTICA desta matéria (soma
   * dos totais de todas as sessões de prática registradas — não só
   * das recentes listadas em sessions). Aditivo (21/dez/2026) para o
   * separador Prática dos espaços; opcional para não obrigar os
   * construtores antigos.
   */
  practicedQuestions?: number;
  /** Tendência simples: primeira × última nota de TESTE da matéria. */
  firstTestPct: number | null;
  latestTestPct: number | null;
  /**
   * Média por prova (dono, 16/dez/2026 — ideia vinda de dois alunos:
   * a app concorrente mostra a percentagem média das provas feitas).
   * Só contam as provas QUALIFICANTES: sessões de teste com o total
   * da prova de deck inteiro (min(testQuestions, total do deck) — a
   * MESMA régua de completude do Personal Best/mérito, em
   * lib/meritEligibility.ts). Campos null = mundo sem régua de
   * completude (FAM: módulos dinâmicos, sem total de deck) ou deck
   * ilegível; examCount 0 = régua conhecida mas nenhuma prova
   * qualificante ainda.
   */
  examCount: number | null;
  /** Personal Best: a maior nota entre as provas qualificantes. */
  bestExamPct: number | null;
  /** Média aritmética (arredondada) das notas das provas qualificantes. */
  avgExamPct: number | null;
  /** Média das 10 provas qualificantes mais recentes. */
  recentAvgExamPct: number | null;
  /** Nota de corte do exame neste mundo (contexto da média). */
  passMark: number | null;
  /**
   * Série desta matéria para o gráfico de evolução por licença
   * (dono, 16/dez/2026, referência do gráfico do CELPIP AI Coach):
   * as provas qualificantes desta matéria (mesma régua da média),
   * um ponto por prova em ordem de data CRESCENTE. O gráfico agrupa
   * as séries por licença — uma linha por matéria. null = sem régua
   * de completude (FAM) ou deck ilegível; [] = régua conhecida mas
   * nenhuma prova qualificante ainda.
   */
  examSeries: ProgressExamPoint[] | null;
};

export type ProgressWorldSummary = {
  world: string;
  modules: ProgressModuleSummary[];
  sessions: ProgressSessionRow[];
};

export type ProgressAgencySummary = {
  agency: string;
  worlds: ProgressWorldSummary[];
};

export type ProgressSummary = {
  agencies: ProgressAgencySummary[];
};
