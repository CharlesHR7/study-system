// Fórum da comunidade — "Dúvidas & Respostas" (Charles, 2026-12-02).
// Quadros gerais ao lado do Hub One: o Hub continua técnico (panes por
// aeronave, com vouches); o fórum é a conversa geral e de estudo, onde
// os utilizadores se ajudam SEM o dono ser o respondedor. Os quadros
// são constantes da casa (não tabela): nascem e mudam por decisão do
// dono, como as sementes de aeronaves do Hub.

import type { DictKey } from '@/lib/i18n';

export type ForumBoard = {
  slug: string;
  nameKey: DictKey;
  descKey: DictKey;
  /** Só a casa (admin/moderador) abre tópicos — avisos oficiais. */
  houseOnly?: boolean;
};

export const FORUM_BOARDS: ForumBoard[] = [
  { slug: 'avisos', nameKey: 'fmBoardAvisos', descKey: 'fmBoardAvisosDesc', houseOnly: true },
  { slug: 'comeca-aqui', nameKey: 'fmBoardStart', descKey: 'fmBoardStartDesc' },
  { slug: 'duvidas', nameKey: 'fmBoardGeneral', descKey: 'fmBoardGeneralDesc' },
  { slug: 'estudo-ame', nameKey: 'fmBoardAme', descKey: 'fmBoardAmeDesc' },
  { slug: 'estudo-faa', nameKey: 'fmBoardFaa', descKey: 'fmBoardFaaDesc' },
  { slug: 'estudo-anac', nameKey: 'fmBoardAnac', descKey: 'fmBoardAnacDesc' },
  { slug: 'fam', nameKey: 'fmBoardFam', descKey: 'fmBoardFamDesc' },
  { slug: 'tutoriais', nameKey: 'fmBoardTutorials', descKey: 'fmBoardTutorialsDesc' },
];

export function forumBoardBySlug(slug: string): ForumBoard | null {
  return FORUM_BOARDS.find((b) => b.slug === slug) ?? null;
}

/** Mundos que servem de tag livre num tópico (além dos slugs de aeronave do Hub). */
export const FORUM_WORLD_TAGS = ['ame', 'faa', 'anac', 'fam'] as const;

/** Rótulo visível de uma tag: mundo (nome próprio) ou aeronave (mapa do Hub). */
export function forumTagLabel(
  tag: string,
  aircraftLabels: Record<string, string>,
): string {
  const worlds: Record<string, string> = {
    ame: 'AME One',
    faa: 'FAA One',
    anac: 'ANAC One',
    fam: 'FAM One',
  };
  return worlds[tag] ?? aircraftLabels[tag] ?? tag.toUpperCase();
}

// ─── Anti-spam de escrita (lição Discourse, versão casa) ────────────
// Conta nova (< 7 dias) nasce limitada: tetos diários apertados e SEM
// links externos. Conta estabelecida tem tetos folgados mas reais —
// ninguém posta 200 respostas num dia a ajudar colegas. Os tetos são
// por contagem simples no banco (janelas de 1h/24h), sem tabela nova.
export const FORUM_NEW_ACCOUNT_DAYS = 7;

export type ForumWriteLimits = {
  topicsPerDay: number;
  repliesPerDay: number;
  repliesPerHour: number;
  linksAllowed: boolean;
};

export const FORUM_LIMITS_NEW: ForumWriteLimits = {
  topicsPerDay: 3,
  repliesPerDay: 20,
  repliesPerHour: 10,
  linksAllowed: false,
};

export const FORUM_LIMITS_ESTABLISHED: ForumWriteLimits = {
  topicsPerDay: 10,
  repliesPerDay: 200,
  repliesPerHour: 30,
  linksAllowed: true,
};

export function forumTextHasLink(text: string): boolean {
  return /(https?:\/\/|www\.)/i.test(text);
}
