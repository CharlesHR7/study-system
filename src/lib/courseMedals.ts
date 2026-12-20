// src/lib/courseMedals.ts
//
// Medalhas de Curso — registro e regras PURAS do sistema de emblemas
// de curso (item K-17; desenho: auditoria/parecer-badge-mrm-2026-12-06.md
// + adenda de escalões por metais e provas por agência, aprovados pelo
// proprietário em 6/dez/2026 ~18:05). Client-safe: nenhum acesso a
// banco aqui; a camada de servidor é lib/courseMedalsServer.ts.
//
// O sistema (uniforme em todo o site):
//   - cada curso com Medalhas tem uma PROVA FINAL verificada no
//     servidor (sessão gravada, score recomputado — padrão F3);
//   - quem aprova na Prova Final ganha a medalha do seu ESCALÃO e
//     entra no Mural do curso nesse dia;
//   - escalões por metais, em bandas de 10 pontos A PARTIR DO CORTE
//     DESSE curso: Latão [corte, corte+9] · Bronze [corte+10, corte+19]
//     · Prata [corte+20, 99] · Ouro 100;
//   - ACUMULAÇÃO (regra final do proprietário, 6/dez/2026 ~18:05):
//     "uma medalha não substitui a outra, ela agrega" — atingir um
//     escalão superior concede AUTOMATICAMENTE todos os inferiores;
//     a coleção do aluno guarda TODAS as medalhas da subida. O melhor
//     escalão governa a posição no Mural; a vitrine mostra a coleção.
//   - tentativas repetíveis com intervalo de 24 h e sorteio novo; o
//     nº de tentativas até à melhor nota é EXIBIDO no Mural (a subida
//     é legítima e visível).
//
// Fronteira (01 — dura): medalha de curso é marca de conquista de
// estudo DENTRO desta comunidade — nunca certificação, qualificação
// ou habilitação. O texto-acompanhante (chaves cmBoundary*) viaja com
// a medalha em todas as superfícies. Emblemas internos ao site: sem
// página pública, sem link partilhável.
//
// Faseamento: Fase 1 = Human Factors One (montra). Fase 2 = frota
// FAM One + Mural da Casa. Fase 3 = percursos de licença (provas no
// padrão da agência). Cursos futuros entram neste registro.

import type { DictKey } from '@/lib/i18n';

export type CourseTier = 'latao' | 'bronze' | 'prata' | 'ouro';

/** Ordem dos escalões, do mais baixo ao mais alto. */
export const COURSE_TIERS: CourseTier[] = ['latao', 'bronze', 'prata', 'ouro'];

export function tierRank(tier: CourseTier): number {
  return COURSE_TIERS.indexOf(tier);
}

export function isCourseTier(v: unknown): v is CourseTier {
  return v === 'latao' || v === 'bronze' || v === 'prata' || v === 'ouro';
}

/**
 * Escalão de uma nota (percentual arredondado 0..100) num curso com o
 * corte dado. Abaixo do corte → null (sem medalha). Bandas de 10 a
 * partir do corte; Ouro é só o 100.
 */
export function tierForScore(pct: number, passMark: number): CourseTier | null {
  if (!Number.isFinite(pct) || pct < passMark) return null;
  if (pct >= 100) return 'ouro';
  if (pct >= passMark + 20) return 'prata';
  if (pct >= passMark + 10) return 'bronze';
  return 'latao';
}

/**
 * ACUMULAÇÃO: os escalões que uma conquista de `tier` coloca na
 * coleção — o próprio e todos os inferiores ("se o cara atingir os
 * níveis superiores, automaticamente já ganha as anteriores").
 */
export function tiersAtOrBelow(tier: CourseTier): CourseTier[] {
  return COURSE_TIERS.slice(0, tierRank(tier) + 1);
}

/** Chave i18n do nome de cada escalão. */
export const COURSE_TIER_NAME_KEYS: Record<CourseTier, DictKey> = {
  latao: 'cmTierLatao',
  bronze: 'cmTierBronze',
  prata: 'cmTierPrata',
  ouro: 'cmTierOuro',
};

/**
 * Cores dos metais (medalhão SVG + chips): fundo / aro / texto.
 * Os tons `dim*` são a versão APAGADA (escalão ainda não ganho) de
 * CADA metal — pálidos e dessaturados, mas com a MATIZ do próprio
 * metal preservada: os quatro escalões leem-se distintos mesmo por
 * ganhar (achado do proprietário, 6/dez/2026 ~22:23 — antes o estado
 * apagado era um cinzento único para os quatro e a escada de metais
 * desaparecia da vitrine).
 */
export const TIER_METAL: Record<
  CourseTier,
  {
    face: string;
    rim: string;
    ink: string;
    dimFace: string;
    dimRim: string;
    dimInk: string;
    chipBg: string;
    chipBorder: string;
    chipInk: string;
  }
> = {
  latao: {
    face: '#c9a86a',
    rim: '#8f713f',
    ink: '#3d2f14',
    dimFace: '#e7dab9',
    dimRim: '#b3a077',
    dimInk: '#7d6c44',
    chipBg: '#f7efdb',
    chipBorder: '#c9a86a',
    chipInk: '#6b5626',
  },
  bronze: {
    face: '#cf8a4e',
    rim: '#8c5a24',
    ink: '#3d2410',
    dimFace: '#eed2b4',
    dimRim: '#bd9a76',
    dimInk: '#87663f',
    chipBg: '#f9ecdd',
    chipBorder: '#cf8a4e',
    chipInk: '#7c4a1e',
  },
  prata: {
    face: '#d7dde3',
    rim: '#8d99a5',
    ink: '#2c3844',
    dimFace: '#e8edf2',
    dimRim: '#b6c0ca',
    dimInk: '#8494a3',
    chipBg: '#eef1f4',
    chipBorder: '#aeb9c2',
    chipInk: '#4a5a68',
  },
  ouro: {
    face: '#f2c230',
    rim: '#b8860b',
    ink: '#4a3205',
    dimFace: '#f8e8ac',
    dimRim: '#c9ab54',
    dimInk: '#8c701f',
    chipBg: '#fdf3d0',
    chipBorder: '#e3b505',
    chipInk: '#7a5b06',
  },
};

export type CourseMedalCourse = {
  /** Slug do curso no motor FAM (chave do registro). */
  slug: string;
  /** Etiqueta curta no rosto da medalha ("HF1"). */
  shortLabel: string;
  /** Chave i18n do nome do curso. */
  nameKey: DictKey;
  /** Nota de corte DESSE curso (os escalões começam aqui). */
  passMark: number;
  /** Nº de questões da Prova Final (padrão da casa: 40). */
  finalSize: number;
  /** Questões por módulo no sorteio estratificado. */
  perModule: number;
  /**
   * Chave i18n do texto-acompanhante da fronteira anti-certificação
   * DESTE curso (variante treinamento no HF1; a frota ganha a sua
   * variante de familiarização na Fase 2). Viaja com a medalha em
   * todas as superfícies.
   */
  boundaryKey: DictKey;
};

export const COURSE_MEDAL_COURSES: CourseMedalCourse[] = [
  {
    slug: 'hf1',
    shortLabel: 'HF1',
    nameKey: 'cmCourseHf1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTraining',
  },
  {
    // Dangerous Goods One (K-18, produção integral 6/dez/2026): o
    // segundo curso Training entra no mesmo sistema — Prova Final da
    // casa (40 questões, 5/módulo), corte 70, acumulação — com a sua
    // variante de fronteira (cmBoundaryTrainingDgr: não substitui o
    // treinamento regulatório de mercadorias perigosas, ex. CBTA, que
    // o empregador/operador deve fornecer + o aviso regional).
    slug: 'dgr1',
    shortLabel: 'DGR',
    nameKey: 'cmCourseDgr1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTrainingDgr',
  },
  {
    // Chemical Safety One (K-19, produção integral 6/dez/2026): o
    // terceiro curso Training entra no mesmo sistema — Prova Final da
    // casa (40 questões, 5/módulo), corte 70, acumulação — com a sua
    // variante de fronteira (cmBoundaryTrainingCs1: não substitui o
    // treinamento de produtos perigosos que a lei exige do empregador,
    // específico aos produtos reais, às suas FDS reais e à área real).
    slug: 'cs1',
    shortLabel: 'CS1',
    nameKey: 'cmCourseCs1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTrainingCs1',
  },
  {
    // Aircraft Inspection One (produção integral 13/dez/2026): o
    // quarto curso Training entra no mesmo sistema — Prova Final da
    // casa (40 questões, 5/módulo), corte 70, acumulação — com a sua
    // variante de fronteira (cmBoundaryTrainingInsp1: não substitui
    // o programa de manutenção aprovado do empregador nem os dados
    // aprovados correntes — AMM/SRM/MEL — da aeronave à tua frente).
    slug: 'insp1',
    shortLabel: 'INSP',
    nameKey: 'cmCourseInsp1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTrainingInsp1',
  },
  {
    // Winter Operations One (produção integral 16/dez/2026, plano de ataque
    // item 2): entra no mesmo sistema K-17 — Prova Final da casa
    // (40 quest\u00f5es, 5/módulo), corte 70, acumulação —
    // com a sua variante de fronteira (cmBoundaryTrainingWops1).
    slug: 'wops1',
    shortLabel: 'WOPS',
    nameKey: 'cmCourseWops1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTrainingWops1',
  },
  {
    // EWIS One (produção integral 16/dez/2026, plano de ataque
    // item 2): entra no mesmo sistema K-17 — Prova Final da casa
    // (40 quest\u00f5es, 5/módulo), corte 70, acumulação —
    // com a sua variante de fronteira (cmBoundaryTrainingEwis1).
    slug: 'ewis1',
    shortLabel: 'EWIS',
    nameKey: 'cmCourseEwis1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTrainingEwis1',
  },
  {
    // Fuel Tank Safety One (produção integral 16/dez/2026, plano de ataque
    // item 2): entra no mesmo sistema K-17 — Prova Final da casa
    // (40 quest\u00f5es, 5/módulo), corte 70, acumulação —
    // com a sua variante de fronteira (cmBoundaryTrainingFts1).
    slug: 'fts1',
    shortLabel: 'FTS',
    nameKey: 'cmCourseFts1',
    passMark: 70,
    finalSize: 40,
    perModule: 5,
    boundaryKey: 'cmBoundaryTrainingFts1',
  },
  // Fase 2 (frota FAM One) e Fase 3 (licenças, padrão da agência)
  // entram como novas linhas deste registro — sem retrabalho.
];

export function courseMedalCourse(slug: string | null | undefined): CourseMedalCourse | null {
  if (!slug) return null;
  return COURSE_MEDAL_COURSES.find((c) => c.slug === slug) ?? null;
}

/** Linha do Mural / standing de um aluno num curso. */
export type CourseStanding = {
  username: string;
  /** Nome exibido: completo só com opt-in; senão o username. */
  displayName: string;
  showRealName: boolean;
  /** Melhor percentual (só entra no Mural quem aprovou). */
  bestPct: number;
  /** Melhor escalão já alcançado (governa a posição). */
  bestTier: CourseTier;
  /** Nº da tentativa em que a melhor nota foi alcançada. */
  attemptsToBest: number;
  /** Total de tentativas submetidas. */
  totalAttempts: number;
  /** Data (ISO) da melhor nota. */
  bestAt: string;
  isMe: boolean;
};

/**
 * Ordenação do Mural (desenho aprovado): escalão ↓ → melhor nota ↓ →
 * menos tentativas até ela ↑ → data mais antiga ↑. Retorna <0 se `a`
 * fica acima de `b`.
 */
export function compareStandings(
  a: Pick<CourseStanding, 'bestTier' | 'bestPct' | 'attemptsToBest' | 'bestAt'>,
  b: Pick<CourseStanding, 'bestTier' | 'bestPct' | 'attemptsToBest' | 'bestAt'>,
): number {
  return (
    tierRank(b.bestTier) - tierRank(a.bestTier) ||
    b.bestPct - a.bestPct ||
    a.attemptsToBest - b.attemptsToBest ||
    new Date(a.bestAt).getTime() - new Date(b.bestAt).getTime()
  );
}
