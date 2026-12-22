import type {
  FlashcardsAccess,
  PracticeAccess,
  TestAccess,
  PlanTier,
} from '@prisma/client';

// As 16 licenças/provas da casa (AME + FAA + ANAC + EASA). Modelo publicado:
// TODA conta registada começa no gratuito (basic) em todas elas — as
// linhas nascem no registo, e uma linha AUSENTE (conta antiga) vale
// basic, nunca "sem acesso" (decisão do dono, 12/dez/2026, caso
// Cleiton: "não aparece a versão gratuita").
// EASA One (estrutura, 12/dez/2026): as quatro trilhas Part-66 entram
// já na espinha de direitos — nascem basic como as outras. (Os
// módulos estiveram coming_soon até à abertura total de 22/dez/2026;
// ver moduleFlags.)
export const ALL_LICENCE_IDS = [
  'm',
  'e',
  's',
  'balloons',
  'regs',
  'faa-general',
  'faa-airframe',
  'faa-powerplant',
  'anac-basico',
  'anac-cel',
  'anac-gmp',
  'anac-avi',
  'easa-a',
  'easa-b1',
  'easa-b2',
  'easa-b3',
] as const;

export type LicenseId = (typeof ALL_LICENCE_IDS)[number];

export type LicenseExperience = {
  plan: PlanTier;
  flashcards: FlashcardsAccess;
  practice: PracticeAccess;
  test: TestAccess;
  /**
   * Funções do logbook que exigem passe (correção do dono,
   * 12/dez/2026): imprimir, signatários e pedidos de assinatura.
   * Abrir o logbook e REGISTAR tarefas é do gratuito (basic) — esta
   * flag nunca mais fecha a página nem os registos.
   */
  logbook: boolean;
  /** ISO date the current row was granted (API payload only). */
  grantedAt?: string | null;
  /** Purchase data recorded by the Stripe webhook (API payload only). */
  planType?: string | null;
  expiresAt?: string | null;
  amountCents?: number | null;
  currency?: string | null;
  /** Relógio próprio do logbook avulso (assinatura anual), quando há. */
  logbookExpiresAt?: string | null;
};

export type EntitlementClock = {
  plan: PlanTier;
  logbook: boolean;
  expiresAt?: Date | string | null;
  logbookExpiresAt?: Date | string | null;
};

/**
 * Vigência real de uma linha LicenseEntitlement. Margem zero: no instante
 * de `expiresAt` o passe não vale mais. Linhas sem relógio (expiresAt
 * null — basic, legadas, concessões manuais) nunca expiram aqui.
 * O logbook tem relógio próprio (assinatura avulso): vale pelo passe
 * vigente OU pelo seu próprio período, o que estiver ativo.
 */
export function effectiveEntitlement(
  row: EntitlementClock,
  now: Date = new Date(),
): { plan: PlanTier; logbook: boolean; expired: boolean } {
  const expMs = row.expiresAt ? new Date(row.expiresAt).getTime() : null;
  const expired = expMs !== null && expMs <= now.getTime();
  const plan: PlanTier = expired ? 'basic' : row.plan;

  let logbook = !!row.logbook;
  if (logbook) {
    const lbMs = row.logbookExpiresAt ? new Date(row.logbookExpiresAt).getTime() : null;
    if (lbMs !== null) {
      logbook = lbMs > now.getTime() || plan !== 'basic';
    } else if (expired) {
      // O logbook veio junto do passe que venceu e não tem relógio próprio.
      logbook = false;
    }
  }

  return { plan, logbook, expired };
}

/**
 * O utilizador já tem as funções do logbook activas em ALGUMA linha?
 * (09-SEX-01, 18/dez/2026 — decisão do proprietário: é lacuna, guarda
 * no servidor.) A régua é a mesma de effectiveEntitlement, linha a
 * linha: assinatura avulsa vigente (relógio próprio), logbook incluído
 * num passe vigente, ou concessão sem relógio contam como activo;
 * tudo vencido = inactivo, e comprar de novo é renovação legítima.
 * Usado pela guarda anti-duplicado de /api/checkout: segunda compra
 * do logbook avulso com acesso já activo seria segunda subscrição
 * pelo mesmo acesso — cobrança dupla.
 */
export function hasActiveLogbook(
  rows: EntitlementClock[],
  now: Date = new Date(),
): boolean {
  return rows.some((row) => effectiveEntitlement(row, now).logbook);
}

/**
 * Funções do logbook de UMA licença (imprimir, signatários e pedidos
 * de assinatura desse logbook) — função pura, sem sessão nem BD.
 * Vale a flag `logbook` da licença DESSE logbook, ou a linha avulsa
 * 'logbook' (GRANT_LOGBOOK_KEY, de grant de validador). A compra
 * avulsa do logbook acende a flag em TODAS as linhas (webhook), e o
 * passe da própria licença acende a flag na sua linha — por isso a
 * verificação por licença chega.
 *
 * Furo corrigido (22/dez/2026, ordem do dono): a versão anterior
 * aceitava a flag de QUALQUER licença (`some(e => e.logbook)`), e
 * como comprar um passe acende a flag na linha desse passe, um passe
 * de Balloons (sem logbook nenhum) destravava imprimir e pedir
 * assinaturas no logbook M. Um passe de outra licença NÃO destrava
 * as funções deste logbook.
 */
export function logbookFeaturesAllowed(
  entitlements: Record<string, { logbook?: boolean | null } | undefined>,
  licenceId?: string | null,
): boolean {
  const key = String(licenceId ?? '').trim().toLowerCase();
  if (key && entitlements[key]?.logbook) return true;
  if (entitlements['logbook']?.logbook) return true;
  return false;
}

// Central mapping (no complicated counters in DB)
export function experienceForPlan(plan: PlanTier): Omit<LicenseExperience, 'plan'> {
  if (plan === 'premium') {
    return {
      flashcards: 'unlimited',
      practice: 'unlimited',
      test: 'unlimited',
      logbook: true,
    };
  }

  if (plan === 'standard') {
    return {
      flashcards: 'unlimited',
      practice: 'unlimited',
      test: 'weekly_limit',
      logbook: false,
    };
  }

  // basic
  return {
    flashcards: 'daily_limit',
    practice: 'cooldown',
    test: 'weekly_limit',
    logbook: false,
  };
}

export function defaultLicenseExperience(plan: PlanTier = 'basic'): LicenseExperience {
  return { plan, ...experienceForPlan(plan) };
}

export function planCaps(plan: PlanTier) {
  // Client uses this for perceived limits (MVP). Backend keeps only plan + access types.
  if (plan === 'premium') {
    return { flashcardsPerDay: Infinity, practicePerDay: Infinity, testsPerWeek: Infinity };
  }
  if (plan === 'standard') {
    return { flashcardsPerDay: Infinity, practicePerDay: Infinity, testsPerWeek: 3 };
  }
  // basic — decisão do dono, 21/dez/2026 ("O cara testa só pelo modo
  // demo"): o free tier de PRÁTICA acabou. Sem passe ativo da licença,
  // Flashcards/Prática/Teste não têm cota nenhuma — a única amostra
  // gratuita da casa é o MODO DEMO (demo jogável da home + /sample-quiz).
  // Tetos 0/0/0: o servidor recusa o arranque (429) e não serve o deck
  // (403); a porta que o aluno vê é a de Unlock. Contas com passe
  // (standard/premium) não mudam nada.
  return { flashcardsPerDay: 0, practicePerDay: 0, testsPerWeek: 0 };
}
