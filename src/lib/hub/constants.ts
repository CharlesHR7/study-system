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
  { slug: 'e-jets', name: 'Embraer E-Jets Family (E1/E2)', noteKey: 'hbNoteEJets' },
  { slug: 'other', name: 'Other Aircraft', noteKey: 'hbNoteOther' },
];

export function hubAircraftBySlug(slug: string): HubAircraft | null {
  return HUB_AIRCRAFT.find((a) => a.slug === slug) ?? null;
}

// Semente da tabela HubAircraft (2026-11-29): os espaços originais com
// rótulo curto e fabricante. A tabela é a fonte viva; isto é a semente e
// o FALLBACK seguro quando o banco não responde.
export const HUB_AIRCRAFT_SEEDS: {
  slug: string;
  name: string;
  shortLabel: string;
  manufacturer: string | null;
  noteKey: DictKey;
}[] = [
  { slug: 'a220', name: 'Airbus A220', shortLabel: 'A220', manufacturer: 'Airbus', noteKey: 'hbNoteA220' },
  { slug: 'a320', name: 'Airbus A320 Family', shortLabel: 'A320', manufacturer: 'Airbus', noteKey: 'hbNoteA320' },
  { slug: 'b767', name: 'Boeing 767', shortLabel: 'B767', manufacturer: 'Boeing', noteKey: 'hbNoteB767' },
  { slug: 'a330', name: 'Airbus A330', shortLabel: 'A330', manufacturer: 'Airbus', noteKey: 'hbNoteA330' },
  { slug: 'b727', name: 'Boeing 727', shortLabel: 'B727', manufacturer: 'Boeing', noteKey: 'hbNoteB727' },
  { slug: 'e-jets', name: 'Embraer E-Jets Family (E1/E2)', shortLabel: 'E-Jets', manufacturer: 'Embraer', noteKey: 'hbNoteEJets' },
  { slug: 'other', name: 'Other Aircraft', shortLabel: 'Other', manufacturer: null, noteKey: 'hbNoteOther' },
];

export function hubSeedNoteKey(slug: string): DictKey | null {
  return HUB_AIRCRAFT_SEEDS.find((s) => s.slug === slug)?.noteKey ?? null;
}

/** Normaliza um nome de aeronave pra comparação anti-duplicada. */
export function hubAircraftNameTokens(name: string): string[] {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
}

/**
 * Dois nomes falam da mesma aeronave? Comparação simples e previsível:
 * compartilham um token "forte" (com dígito, ex.: a320, 767, e195) ou
 * todos os tokens do nome mais curto aparecem no outro.
 */
export function hubAircraftNamesSimilar(a: string, b: string): boolean {
  const ta = hubAircraftNameTokens(a);
  const tb = hubAircraftNameTokens(b);
  if (ta.length === 0 || tb.length === 0) return false;
  const strong = (t: string) => /\d/.test(t);
  if (ta.some((t) => strong(t) && tb.includes(t))) return true;
  const [short, long] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  return short.every((t) => long.includes(t));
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

// Divisão 4+1 (Charles, 2026-11-29): quando a solução validada foi
// CONVERTIDA de uma Pergunta, os 5 pontos se dividem — 4 pro autor da
// solução (quem respondeu com o conserto) + 1 pro relator do caso (quem
// perguntou) — "sem a pergunta não teria a resposta". Os dois prêmios
// nascem SÓ na validação final, e o teto mensal vale pros dois lados.
export const HUB_CONVERTED_AUTHOR_POINTS = 4;
export const HUB_CONVERTED_REPORTER_POINTS = 1;

// Escada de níveis (por contribuição CONFIRMADA, nunca por volume):
// Beginner → Contributor (1ª validação final) → Aircraft Specialist
// (5+ soluções validadas NAQUELA aeronave; badge por aeronave).
export const HUB_SPECIALIST_THRESHOLD = 5;

export type HubLevel = 'Beginner' | 'Contributor' | 'Aircraft Specialist';

/** Descritor serializável de pin de nível (conta + bylines do Hub). */
export type HubPinDescriptor = {
  kind: 'admin' | 'founding' | 'moderator' | 'beginner' | 'contributor' | 'specialist' | 'fam';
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
    atr72: 'ATR 72',
    'e-jets': 'E-Jets',
    other: 'Other',
  };
  return known[slug] ?? slug.toUpperCase();
}
