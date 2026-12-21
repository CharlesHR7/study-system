// src/lib/fam/foundingAccess.ts
//
// Modelos de acesso dos cursos Training/FAM — régua do dono,
// 21/dez/2026 ("Nada de graça mais", decisões das 02:15–02:22):
//
// - Human Factors One (fam-hf1) é o CURSO DEMO permanente da casa:
//   o visitante anónimo estuda o curso inteiro na superfície pública
//   /demo/human-factors-one (módulos, aulas e prática), e toda a conta
//   registada nasce com o entitlement do curso — aparece liberado na
//   home, na casa Continuing Training e no Meu Hangar, sem ativação
//   nem compra. Conta só é precisa para GUARDAR progresso e para a
//   prova final registada (medalha). Não depende de janela de
//   fundação: é a demo, ponto final.
// - Os outros 6 cursos Training (dgr1, cs1, insp1, fts1, ewis1, wops1)
//   FECHARAM: saíram do modelo "grátis durante a fundação" e passam a
//   exigir o entitlement premium do próprio produto (compra quando
//   houver rota comercial, grant ou admin). Progresso já guardado
//   fica guardado; o acesso novo é que fecha.
// - Os módulos 0–1 grátis dos cursos FAM pagos também fecharam
//   (isFamModuleFree devolve sempre falso desde 21/dez/2026).

/** O curso demo da casa: aberto a anónimos (leitura/prática) e
 *  entitlement por omissão de todas as contas registadas. */
export const DEMO_FAM_PRODUCTS: ReadonlySet<string> = new Set(['fam-hf1']);

/** True quando o produto é o curso demo da casa. */
export function isDemoFamProduct(product: string): boolean {
  return DEMO_FAM_PRODUCTS.has(product);
}

/**
 * Modelo antigo (Alternative F, 6/dez/2026) — DESATIVADO a
 * 21/dez/2026 pela decisão "nada de graça mais": nenhum curso abre
 * hoje por esta regra. Mantido vazio para os chamadores existentes
 * resolverem "fechado" sem ramos novos.
 */
export const FOUNDING_FREE_PRODUCTS: ReadonlySet<string> = new Set();

/** Ninguém qualifica para o modelo antigo desde 21/dez/2026. */
export function hasFoundingAccess(_accountCreatedAt: Date | null | undefined): boolean {
  return false;
}

/** True quando o produto estava no modelo founding-free (hoje: nenhum). */
export function isFoundingFreeProduct(product: string): boolean {
  return FOUNDING_FREE_PRODUCTS.has(product);
}
