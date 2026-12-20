// src/lib/merit.ts
//
// Ranking por licença — registro dos MUNDOS e tipos compartilhados
// (client-safe: nenhum acesso a banco aqui; a camada de servidor é
// lib/meritServer.ts).
//
// Desenho (Charles, 29/nov/2026 — portaria/DESIGN.md §"RANKING POR
// LICENÇA" + emenda das badges de mérito): cada licença/mundo tem seu
// Top 10 contando SÓ eventos de mérito — os mesmos que concedem a
// badge de mérito daquele mundo:
//   1) 'exam'        — nota ACIMA de 90% numa PROVA (modo teste) do
//                      app daquela licença, com a seleção do deck em
//                      Full (deck inteiro) — ajuste do dono, 2/dez/2026:
//                      practice/flashcard nunca geram mérito e volta
//                      parcial também não (automático; cada exame
//                      conta UMA vez);
//   2) 'question'    — questão contribuída e ACEITA no banco;
//   3) 'exam_result' — resultado real de prova compartilhado
//                      voluntariamente e aceito.
// Volume bruto de estudo NUNCA conta (nada de grinding). Exibição por
// nome de usuário, com opt-out; o nome completo só aparece com o
// opt-in explícito do próprio usuário (showRealName, 19/dez/2026).
//
// Mundos de hoje: as 5 licenças do AME One. FAA/ANAC/EASA entram
// depois como novas linhas deste registro (chave = o licenseId que o
// motor de estudo já usa) — sem retrabalho no ranking.

export type MeritKind = 'exam' | 'question' | 'exam_result';

export type MeritWorld = {
  /** Chave do mundo = licenseId do motor de estudo / entitlements. */
  key: string;
  /** Família reguladora (define o medalhão nacional da badge). */
  one: 'ame' | 'faa' | 'anac' | 'easa';
  /** Medalhão nacional exibido ao lado de quem tem mérito no mundo. */
  emblem: string;
};

export const MERIT_WORLDS: MeritWorld[] = [
  { key: 'm', one: 'ame', emblem: '/emblems/ame.png' },
  { key: 'e', one: 'ame', emblem: '/emblems/ame.png' },
  { key: 's', one: 'ame', emblem: '/emblems/ame.png' },
  { key: 'balloons', one: 'ame', emblem: '/emblems/ame.png' },
  { key: 'regs', one: 'ame', emblem: '/emblems/ame.png' },
  // FAA One (lançado 30/nov/2026): o motor reporta com o licenseId de
  // cada prova e cada uma tem o seu Top 10 + medalhão da águia.
  { key: 'faa-general', one: 'faa', emblem: '/emblems/faa.png' },
  { key: 'faa-airframe', one: 'faa', emblem: '/emblems/faa.png' },
  { key: 'faa-powerplant', one: 'faa', emblem: '/emblems/faa.png' },
  // ANAC One (lançado 30/nov/2026): cada módulo do MMA é um mundo com
  // seu Top 10 e o medalhão da harpia.
  { key: 'anac-basico', one: 'anac', emblem: '/emblems/anac.png' },
  { key: 'anac-cel', one: 'anac', emblem: '/emblems/anac.png' },
  { key: 'anac-gmp', one: 'anac', emblem: '/emblems/anac.png' },
  { key: 'anac-avi', one: 'anac', emblem: '/emblems/anac.png' },
  // Futuro (quando o irmão lançar):
  // { key: 'easa-...', one: 'easa', emblem: '/emblems/easa.png' },
];

export const MERIT_WORLD_KEYS = MERIT_WORLDS.map((w) => w.key);

// Chave do dicionário i18n com o nome de exibição de cada mundo.
import type { DictKey } from '@/lib/i18n';

export const MERIT_WORLD_NAME_KEYS: Record<string, DictKey> = {
  m: 'rkWorldM',
  e: 'rkWorldE',
  s: 'rkWorldS',
  balloons: 'rkWorldBalloons',
  regs: 'rkWorldRegs',
  'faa-general': 'rkWorldFaaGeneral',
  'faa-airframe': 'rkWorldFaaAirframe',
  'faa-powerplant': 'rkWorldFaaPowerplant',
  'anac-basico': 'rkWorldAnacBasico',
  'anac-cel': 'rkWorldAnacCel',
  'anac-gmp': 'rkWorldAnacGmp',
  'anac-avi': 'rkWorldAnacAvi',
};

export function meritWorld(key: string | null | undefined): MeritWorld | null {
  if (!key) return null;
  return MERIT_WORLDS.find((w) => w.key === key) ?? null;
}

export const MERIT_KINDS: MeritKind[] = ['exam', 'question', 'exam_result'];

export function isMeritKind(v: unknown): v is MeritKind {
  return v === 'exam' || v === 'question' || v === 'exam_result';
}

/** Linha do quadro público (Top 10) de um mundo. */
export type MeritBoardRow = {
  username: string;
  /** Nome exibido: completo só com opt-in; senão o username. */
  displayName: string;
  showRealName: boolean;
  events: number;
  byKind: Record<MeritKind, number>;
  isMe: boolean;
};

/** Medalha do próprio usuário num mundo (caixa de medalhas). */
export type MeritMedal = {
  world: string;
  events: number;
  byKind: Record<MeritKind, number>;
};

/** Posição do usuário num mundo (null = fora do quadro público). */
export type MeritStanding = {
  world: string;
  events: number;
  position: number | null; // 1-based, só se estiver no Top 10 público
  hidden: boolean;
  showRealName: boolean;
};
