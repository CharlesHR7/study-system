import "server-only";

import { prisma } from "@/lib/prisma";

/**
 * Escopo de produtos de um ReviewerGrant (Charles, 2026-11-29 — extensão 3
 * do painel admin): a concessão deixou de ser só "tudo ou nada".
 *
 * Modelo de dados: coluna `products` (TEXT, JSON array de chaves) na
 * tabela ReviewerGrant.
 * - products = NULL  → concessão PLENA (blanket): todas as licenças +
 *   logbook + todos os cursos FAM. É o formato de TODAS as concessões
 *   legadas (os 8 moderadores fundadores até 28/nov/2027) — elas seguem
 *   valendo exatamente como hoje, sem migração.
 * - products = '["e","fam-a220","logbook"]' → concessão COM ESCOPO: só
 *   aqueles produtos destravam. Concessão com escopo NÃO dá status de
 *   moderador fundador no Hub (esse status é da concessão plena).
 *
 * Chaves de produto: licenças 'm' | 'e' | 's' | 'balloons' | 'regs';
 * FAM 'fam-a220' | 'fam-b767' | 'fam-a320' | 'fam-a330' | 'fam-b727' |
 * 'fam-a350'; e 'logbook' (o logbook avulso / flag de logbook).
 *
 * Enquanto a coluna não existir em produção (SQL pendente), a consulta
 * falha e caímos no comportamento legado: qualquer concessão ativa é
 * plena. Nada muda antes do SQL — e nada quebra.
 */

export const GRANT_LICENCE_KEYS = ["m", "e", "s", "balloons", "regs"] as const;
export const GRANT_FAM_KEYS = [
  "fam-a220",
  "fam-b767",
  "fam-a320",
  "fam-a330",
  "fam-b727",
  "fam-a350",
  "fam-atr72",
  "fam-b737",
] as const;
export const GRANT_LOGBOOK_KEY = "logbook";
export const GRANT_PRODUCT_KEYS: string[] = [
  ...GRANT_LICENCE_KEYS,
  ...GRANT_FAM_KEYS,
  GRANT_LOGBOOK_KEY,
];

export function parseGrantProducts(raw: string | null | undefined): string[] | null {
  if (raw == null) return null; // NULL = plena
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((k): k is string => typeof k === "string" && GRANT_PRODUCT_KEYS.includes(k));
  } catch {
    return [];
  }
}

export type ReviewerGrantScope =
  | { kind: "none" }
  | { kind: "blanket"; expiresAt: Date }
  | { kind: "scoped"; products: Set<string>; expiresAt: Date };

/**
 * Escopo efetivo de um e-mail: união de TODAS as concessões ativas.
 * Se qualquer uma for plena, o escopo é pleno. expiresAt = o maior prazo
 * entre as concessões que compõem o escopo (informativo).
 */
export async function getReviewerGrantScope(
  email: string | null | undefined,
): Promise<ReviewerGrantScope> {
  if (!email) return { kind: "none" };
  const where = {
    email: email.toLowerCase(),
    revokedAt: null,
    expiresAt: { gt: new Date() },
  };
  try {
    const grants = await prisma.reviewerGrant.findMany({
      where,
      select: { products: true, expiresAt: true },
    });
    if (grants.length === 0) return { kind: "none" };
    const maxExpiry = grants.reduce(
      (acc, g) => (g.expiresAt > acc ? g.expiresAt : acc),
      grants[0].expiresAt,
    );
    if (grants.some((g) => g.products == null)) {
      return { kind: "blanket", expiresAt: maxExpiry };
    }
    const products = new Set<string>();
    for (const g of grants) {
      for (const k of parseGrantProducts(g.products) ?? []) products.add(k);
    }
    if (products.size === 0) return { kind: "none" };
    return { kind: "scoped", products, expiresAt: maxExpiry };
  } catch {
    // Coluna `products` ainda não existe (SQL pendente): comportamento
    // legado — qualquer concessão ativa é plena.
    try {
      const grant = await prisma.reviewerGrant.findFirst({
        where,
        orderBy: { expiresAt: "desc" },
        select: { id: true, expiresAt: true },
      });
      if (!grant) return { kind: "none" };
      return { kind: "blanket", expiresAt: grant.expiresAt };
    } catch {
      return { kind: "none" };
    }
  }
}

/** Moderador fundador do Hub = concessão PLENA ativa (não basta escopo). */
export async function hasBlanketReviewerGrant(
  email: string | null | undefined,
): Promise<boolean> {
  const scope = await getReviewerGrantScope(email);
  return scope.kind === "blanket";
}
