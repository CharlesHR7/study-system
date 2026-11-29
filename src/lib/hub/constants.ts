// Hub One — constantes e regras da comunidade por aeronave.
// Regras aprovadas (Charles, 2026-11-28): ponto só nasce de VALIDAÇÃO FINAL
// de moderador; marca "funcionou" é só sinal; teto mensal anti-esquema.

import type { DictKey } from '@/lib/i18n';

export type HubAircraft = {
  slug: string;
  name: string;
  noteKey: DictKey;
};

export const HUB_AIRCRAFT: HubAircraft[] = [
  { slug: 'a220', name: 'Airbus A220', noteKey: 'hbNoteA220' },
  { slug: 'a320', name: 'Airbus A320 Family', noteKey: 'hbNoteA320' },
  { slug: 'b767', name: 'Boeing 767', noteKey: 'hbNoteB767' },
  { slug: 'a330', name: 'Airbus A330', noteKey: 'hbNoteA330' },
  { slug: 'b727', name: 'Boeing 727', noteKey: 'hbNoteB727' },
  { slug: 'other', name: 'Other Aircraft', noteKey: 'hbNoteOther' },
];

export function hubAircraftBySlug(slug: string): HubAircraft | null {
  return HUB_AIRCRAFT.find((a) => a.slug === slug) ?? null;
}

// --- Pontos e cupons (documentado) ---------------------------------------
// Progressão DESACELERADA (Charles, 2026-11-28 ~20:22 — substitui os
// números iniciais de 10 pontos/C$10, teto 10/mês, especialista 3):
// 1 solução com validação final = 5 pontos pro autor do post.
// 1 ponto = C$1 de crédito de cupom → 1 solução validada = C$5 de crédito.
// Teto anti-esquema: no máximo 5 posts validados POR AUTOR POR MÊS geram
// pontos (máx. C$25/mês); validações além do teto ficam registradas com
// 0 pontos.
export const HUB_POINTS_PER_VALIDATION = 5;
export const HUB_CREDIT_CENTS_PER_POINT = 100; // 1 ponto = C$1
export const HUB_MONTHLY_POINTED_CAP = 5; // posts/mês que geram pontos

// Escada de níveis (por contribuição CONFIRMADA, nunca por volume):
// Beginner → Contributor (1ª validação final) → Aircraft Specialist
// (5+ soluções validadas NAQUELA aeronave; badge por aeronave).
export const HUB_SPECIALIST_THRESHOLD = 5;

export type HubLevel = 'Beginner' | 'Contributor' | 'Aircraft Specialist';

/** Descritor serializável de pin de nível (conta + bylines do Hub). */
export type HubPinDescriptor = {
  kind: 'admin' | 'founding' | 'beginner' | 'contributor' | 'specialist' | 'fam';
  aircraft?: string;
};

export const HUB_DISCLAIMER =
  'Hub One is peer experience shared by mechanics. It is NOT a substitute for the AMM or any official manual — always work from approved data.';
// A interface exibe o disclaimer traduzido (chave hbDisclaimer, via
// <HubDisclaimer />); esta constante fica como texto-fonte em inglês.

export function hubLevelLabel(args: {
  validatedTotal: number;
  specialistAircraft: string[];
}): string {
  if (args.specialistAircraft.length > 0) return 'Aircraft Specialist';
  if (args.validatedTotal >= 1) return 'Contributor';
  return 'Beginner';
}

/** Rótulo curto da aeronave pros pins (ex.: "A220") — nome próprio, não traduz. */
export function hubAircraftShortLabel(slug: string): string {
  const known: Record<string, string> = {
    a220: 'A220',
    a320: 'A320',
    b767: 'B767',
    a330: 'A330',
    b727: 'B727',
    other: 'Other',
  };
  return known[slug] ?? slug.toUpperCase();
}
