// src/lib/entitlementsClient.ts

import { defaultLicenseExperience, type LicenseExperience } from '@/lib/planEntitlements';

/**
 * Client-side student snapshot
 *
 * Backend returns:
 * - entitlements: flat list of moduleKeys ("m.powerplant", "regs.core"...)
 * - licenseEntitlements: map by licenseId -> experience object
 */
export type StudentState = {
  /**
   * Admin do site (dono ou admin concedido), derivado no SERVIDOR
   * por isSiteAdmin — nunca afirmado pelo cliente. Destrava só a
   * PRÉ-VISUALIZAÇÃO de módulos coming_soon; a imposição real é das
   * rotas /api/study/* (12/dez/2026).
   */
  isAdmin: boolean;
  entitlements: string[];
  licenseEntitlements: Record<string, LicenseExperience>;
  /** Product-line tiers for non-licence products (ex.: "fam-a220"). */
  products: Record<string, 'basic' | 'premium'>;
  /**
   * Pacotes com compra ATIVA gravada ('bundle' | 'faa-bundle') — é o
   * que permite a Meus Planos marcar as licenças-membro como
   * "via Bundle" em vez de duplicar a compra (Esqueleto, estágio 3).
   */
  bundlesOwned: string[];
};

let _cache: StudentState | null = null;
let _inflight: Promise<StudentState | null> | null = null;
let _reqSeq = 0;

function normKey(s: string) {
  return String(s ?? '').trim().toLowerCase().replace(/_/g, '-');
}

export function normalizeModuleKey(moduleKey: string): string {
  const raw = String(moduleKey ?? '').trim();
  if (!raw.includes('.')) return normKey(raw);

  const [licenseRaw, modRaw] = raw.split('.');
  return `${normKey(licenseRaw)}.${normKey(modRaw)}`;
}

export async function getStudentState(opts?: { force?: boolean }): Promise<StudentState | null> {
  const force = !!opts?.force;

  if (!force && _cache) return _cache;
  // Dedupe: concurrent callers (forced or not) share ONE in-flight request.
  // Previously a forced call started a second fetch that raced the first to
  // write _cache, so two components mounting together could settle on
  // different snapshots of the same account.
  if (_inflight) return _inflight;

  const reqId = ++_reqSeq;

  _inflight = (async () => {
    try {
      const res = await fetch('/api/me/student', {
        method: 'GET',
        cache: 'no-store',
      });
      if (!res.ok) return null;

      const data = await res.json().catch(() => null);

      const entRaw = data?.entitlements;
      const entitlements: string[] = Array.isArray(entRaw)
        ? entRaw.map(normalizeModuleKey).filter(Boolean)
        : [];

      const leRaw = data?.licenseEntitlements;
      const licenseEntitlements: Record<string, LicenseExperience> =
        leRaw && typeof leRaw === 'object' ? leRaw : {};

      const productsRaw = data?.products;
      const products: Record<string, 'basic' | 'premium'> =
        productsRaw && typeof productsRaw === 'object' ? productsRaw : {};

      const bundlesRaw = data?.bundlesOwned;
      const bundlesOwned: string[] = Array.isArray(bundlesRaw)
        ? bundlesRaw.filter((b: unknown): b is string => typeof b === 'string')
        : [];

      const next: StudentState = {
        isAdmin: data?.isAdmin === true,
        entitlements,
        licenseEntitlements,
        products,
        bundlesOwned,
      };

      // Only the most recent request may populate the cache, and a failed
      // fetch (null) never does — a transient failure must not poison the
      // snapshot other components read.
      if (reqId === _reqSeq) _cache = next;
      return next;
    } catch {
      return null;
    } finally {
      if (_inflight !== null) _inflight = null;
    }
  })();

  return _inflight;
}

export function hasModuleFromState(state: StudentState | null, moduleKey: string): boolean {
  if (!state) return false;
  if (!Array.isArray(state.entitlements)) return false;

  return state.entitlements.includes(normalizeModuleKey(moduleKey));
}

/**
 * License-first access check.
 *
 * AME ONE sells access per LICENCE (product). A user "has access" to a module
 * when they own a plan for that licence.
 *
 * Logbook is special: the page and the entries are free for every
 * registered account; the experience's `logbook` flag gates only the
 * pass features (print, signatories, signature requests).
 */
export function hasLicenseFromState(state: StudentState | null, licenseId: string): boolean {
  if (!state) return false;
  const id = normKey(licenseId);
  return !!state.licenseEntitlements?.[id];
}

/**
 * IDs de licença cujo PASSE conta como "passe de licença" da casa —
 * AME (m/e/s/balloons/regs), FAA (as 3 provas), ANAC (os 4 módulos) e
 * EASA (as 4 trilhas Part-66, estrutura de 12/dez/2026 — os passes
 * nascem na decisão comercial do proprietário; a lista já as conhece
 * para a síntese basic do lado do cliente valer também para elas).
 * FAM (linhas fam-*) e o logbook avulso NÃO são passes de licença:
 * são linhas de produto separadas e não contam aqui.
 */
export const LICENCE_PASS_IDS = [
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

/**
 * NOTA (30/nov/2026, decisão final do Charles — "Compass todo livre
 * pra qualquer conta"): a Bússola ficou GRÁTIS pra qualquer conta
 * logada, então NENHUM componente da Bússola usa mais este helper —
 * ele fica no código (sem chamadores) porque "tem qualquer passe de
 * licença ativo" continua uma pergunta legítima pra outras telas.
 * Histórico: no modelo intermediário da mesma noite ("comprou
 * qualquer agência fica tudo liberado"), quem tinha QUALQUER passe
 * de licença ativo, de QUALQUER família, destravava a Bússola
 * inteira. O payload do servidor já dobra a vigência no plano
 * (passe vencido chega como 'basic'), então plan === 'premium'
 * significa passe ativo — compra única ou mensal.
 */
export function hasAnyLicencePass(state: StudentState | null): boolean {
  if (!state) return false;
  return LICENCE_PASS_IDS.some(
    (id) => state.licenseEntitlements?.[id]?.plan === 'premium',
  );
}

/**
 * SEM CHAMADORES desde 30/nov/2026: a Bússola é livre pra qualquer
 * conta logada (decisão final do Charles) e a página do assunto não
 * checa acesso nenhum. Mantido pelo mesmo motivo de hasAnyLicencePass.
 * Histórico: desbloqueio de um assunto da Bússola no modelo
 * intermediário — amostra aberta a qualquer logado, ou qualquer
 * passe de licença ativo (hasAnyLicencePass).
 */
export function compassSubjectUnlocked(
  state: StudentState | null,
  subject: { sample?: boolean } | null | undefined,
): boolean {
  if (subject?.sample) return true;
  return hasAnyLicencePass(state);
}

export function canAccessModuleFromState(state: StudentState | null, moduleKey: string): boolean {
  if (!state) return false;

  const key = normalizeModuleKey(moduleKey);
  const [licenseId, moduleId] = key.includes('.') ? key.split('.') : [key, ''];

  // Linha ausente numa licença conhecida = basic (12/dez/2026): o
  // gratuito existe para toda a conta registada. Espelho de
  // serverAuth.canAccessModule.
  const exp =
    state.licenseEntitlements?.[licenseId] ??
    ((LICENCE_PASS_IDS as readonly string[]).includes(licenseId)
      ? defaultLicenseExperience('basic')
      : undefined);
  if (!exp) return false;

  // Logbook module (correção do dono, 12/dez/2026): a página e os
  // registos são do gratuito — qualquer conta registada abre o
  // logbook. A flag `logbook` destrava só as funções do passe
  // (impressão, signatários, pedidos de assinatura) — ver
  // hasLogbookFeaturesFromState. Espelho de serverAuth.canAccessModule.
  if (moduleId === 'logbook') return true;

  // Everything else is unlocked by owning the licence plan.
  return true;
}

/**
 * Funções do logbook que exigem passe (12/dez/2026): imprimir,
 * adicionar o mecânico signatário e pedir assinaturas. Espelho de
 * serverAuth.canUseLogbookFeatures (régua pura: logbookFeaturesAllowed
 * em planEntitlements.ts) — vale a flag da licença DESSE logbook (o
 * passe da própria licença acende-a na sua linha; o avulso acende-a
 * em todas as linhas, no webhook) ou a linha de produto 'logbook'
 * de um grant. Um passe de OUTRA licença NÃO destrava as funções
 * deste logbook (furo corrigido 22/dez/2026: o antigo `some()` sobre
 * todas as linhas deixava um passe de Balloons abrir imprimir/pedir
 * assinatura no logbook M). Linha ausente = basic = sem funções.
 */
export function hasLogbookFeaturesFromState(
  state: StudentState | null,
  licenceId?: string | null,
): boolean {
  if (!state) return false;
  const key = String(licenceId ?? '').trim().toLowerCase();
  if (key && state.licenseEntitlements?.[key]?.logbook) return true;
  if (state.licenseEntitlements?.['logbook']?.logbook) return true;
  return false;
}

export async function hasModule(moduleKey: string): Promise<boolean> {
  const s = await getStudentState({ force: true });
  return hasModuleFromState(s, moduleKey);
}

export function clearStudentCache() {
  _cache = null;
  _inflight = null;
  _reqSeq++; // invalidate any in-flight request so it cannot refill the cache
}

export function getLicenseExperience(state: StudentState | null, licenseId: string) {
  if (!state) return null;
  const exp = state.licenseEntitlements?.[licenseId];
  if (exp) return exp;
  // Sem linha numa licença conhecida, a experiência é a basic
  // (gratuito) — nunca "sem plano" (12/dez/2026).
  return (LICENCE_PASS_IDS as readonly string[]).includes(normKey(licenseId))
    ? defaultLicenseExperience('basic')
    : null;
}

/**
 * Product-line tier check (non-licence products, ex.: FAM One courses).
 * Missing product = 'basic'.
 */
export function getProductTier(
  state: StudentState | null,
  productKey: string,
): 'basic' | 'premium' {
  if (!state) return 'basic';
  return state.products?.[productKey] === 'premium' ? 'premium' : 'basic';
}

export function hasProductPremium(state: StudentState | null, productKey: string): boolean {
  return getProductTier(state, productKey) === 'premium';
}
