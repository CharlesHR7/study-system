// src/lib/entitlementsClient.ts

import type { LicenseExperience } from '@/lib/planEntitlements';

/**
 * Client-side student snapshot
 *
 * Backend returns:
 * - entitlements: flat list of moduleKeys ("m.powerplant", "regs.core"...)
 * - licenseEntitlements: map by licenseId -> experience object
 */
export type StudentState = {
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

function emptyState(): StudentState {
  return { entitlements: [], licenseEntitlements: {}, products: {}, bundlesOwned: [] };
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
 * Logbook is special: only accessible when the licence experience includes logbook.
 */
export function hasLicenseFromState(state: StudentState | null, licenseId: string): boolean {
  if (!state) return false;
  const id = normKey(licenseId);
  return !!state.licenseEntitlements?.[id];
}

/**
 * IDs de licença cujo PASSE conta como "passe de licença" da casa —
 * AME (m/e/s/balloons/regs), FAA (as 3 provas) e ANAC (os 4 módulos).
 * EASA entra nesta lista quando existir. FAM (linhas fam-*) e o
 * logbook avulso NÃO são passes de licença: são linhas de produto
 * separadas e não contam aqui.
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
] as const;

/**
 * A Bússola é UM produto da casa (decisão do Charles, 30/nov/2026 —
 * "comprou qualquer agência fica tudo liberado"): quem tem QUALQUER
 * passe de licença ativo, de QUALQUER família, destrava a Bússola
 * inteira, em todos os mundos. O payload do servidor já dobra a
 * vigência no plano (passe vencido chega como 'basic'), então
 * plan === 'premium' significa passe ativo — compra única ou mensal.
 */
export function hasAnyLicencePass(state: StudentState | null): boolean {
  if (!state) return false;
  return LICENCE_PASS_IDS.some(
    (id) => state.licenseEntitlements?.[id]?.plan === 'premium',
  );
}

/**
 * Desbloqueio de um assunto da Bússola: amostra aberta a qualquer
 * logado, ou qualquer passe de licença ativo (hasAnyLicencePass).
 * O gateKey do assunto continua nomeando a licença de origem do guia
 * (é ela que a oferta do gate vende) — o ACESSO não depende mais dele.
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

  const exp = state.licenseEntitlements?.[licenseId];
  if (!exp) return false;

  // Logbook requires the logbook flag in the plan.
  if (moduleId === 'logbook') return !!exp.logbook;

  // Everything else is unlocked by owning the licence plan.
  return true;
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
  return state.licenseEntitlements?.[licenseId] ?? null;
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
