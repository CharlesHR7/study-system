// Hub One — constantes e regras da comunidade por aeronave.
// Regras aprovadas (Charles, 2026-11-28): ponto só nasce de VALIDAÇÃO FINAL
// de moderador; marca "funcionou" é só sinal; teto mensal anti-esquema.

export type HubAircraft = {
  slug: string;
  name: string;
  note: string;
};

export const HUB_AIRCRAFT: HubAircraft[] = [
  { slug: 'a220', name: 'Airbus A220', note: 'The first FAM One type — CSeries heritage, PW1500G.' },
  { slug: 'a320', name: 'Airbus A320 Family', note: 'A318–A321, ceo and neo.' },
  { slug: 'b767', name: 'Boeing 767', note: 'Passenger and freighter variants.' },
  { slug: 'a330', name: 'Airbus A330', note: 'ceo and neo, passenger and freighter.' },
  { slug: 'b727', name: 'Boeing 727', note: 'The classic trijet — legacy fleet knowledge.' },
  { slug: 'other', name: 'Other Aircraft', note: 'Anything that does not fit the shelves above.' },
];

export function hubAircraftBySlug(slug: string): HubAircraft | null {
  return HUB_AIRCRAFT.find((a) => a.slug === slug) ?? null;
}

// --- Pontos e cupons (documentado) ---------------------------------------
// 1 solução com validação final = 10 pontos pro autor do post.
// 1 ponto = C$1 de crédito de cupom → 1 solução validada = C$10 de crédito.
// Teto anti-esquema: no máximo 10 posts validados POR AUTOR POR MÊS geram
// pontos; validações além do teto ficam registradas com 0 pontos.
export const HUB_POINTS_PER_VALIDATION = 10;
export const HUB_CREDIT_CENTS_PER_POINT = 100; // 1 ponto = C$1
export const HUB_MONTHLY_POINTED_CAP = 10; // posts/mês que geram pontos

// Escada de níveis (por contribuição CONFIRMADA, nunca por volume):
// Beginner → Contributor (1ª validação final) → Aircraft Specialist
// (3+ soluções validadas NAQUELA aeronave; badge por aeronave).
export const HUB_SPECIALIST_THRESHOLD = 3;

export type HubLevel = 'Beginner' | 'Contributor' | 'Aircraft Specialist';

export const HUB_DISCLAIMER =
  'Hub One is peer experience shared by mechanics. It is NOT a substitute for the AMM or any official manual — always work from approved data.';

export function hubLevelLabel(args: {
  validatedTotal: number;
  specialistAircraft: string[];
}): string {
  if (args.specialistAircraft.length > 0) return 'Aircraft Specialist';
  if (args.validatedTotal >= 1) return 'Contributor';
  return 'Beginner';
}
