// src/lib/checkoutGroups.ts
//
// BLOCOS DO SELETOR DA REVISÃO DE COMPRA (decisão do proprietário,
// 15/dez/2026): a lista plana de produtos do /app/checkout misturava
// as cinco famílias numa lista só e ele achou-a confusa. O seletor
// passa a agrupar por família, nesta ordem — AME (Transport Canada),
// A&P (FAA), ANAC, EASA One, FAM One — derivada do REGISTRO ÚNICO
// (lib/families): a ordem dentro de cada bloco é a ordem do registro,
// que no AME é exactamente a que o proprietário ditou (M · E · S ·
// REGS · Balloons · All Licences Bundle · Logbook avulso).
//
// FAM One: os cursos de aeronaves NÃO passavam por esta revisão —
// compravam-se directo ao Stripe a partir da página do curso
// (FamBuyButton). Entram agora no seletor como o quinto bloco, com o
// MESMO /api/checkout por trás (compra única, 6 meses). Os cursos
// Training (HF1/DGR/CS1/Insp1) NÃO entram: são gratuitos na fundação
// (Alternativa F) e não têm preço Stripe — vender aqui o que não se
// vende seria o bug clássico da casa.

import { FAMILIES, type FamilyId } from './families';
import {
  FAM_COURSES,
  isFoundingFreeCourse,
  isTrainingCourse,
} from './fam/courses';
import type { DictKey } from './i18n';

export interface CheckoutBlock {
  family: FamilyId;
  /** Chave i18n do cabeçalho do bloco. */
  headerKey: DictKey;
  /** Ids de produto na ordem de exibição (licenças ou 'fam-<aeronave>'). */
  products: string[];
}

export const CHECKOUT_BLOCK_HEADERS: Record<FamilyId, DictKey> = {
  ame: 'coBlockAme',
  faa: 'coBlockFaa',
  anac: 'coBlockAnac',
  easa: 'coBlockEasa',
  fam: 'coBlockFam',
};

/** Cursos FAM compráveis: aeronaves, fora do modelo gratuito da fundação. */
export function purchasableFamProducts(): string[] {
  return FAM_COURSES.filter(
    (c) => !isTrainingCourse(c) && !isFoundingFreeCourse(c),
  ).map((c) => c.product);
}

export const CHECKOUT_BLOCKS: CheckoutBlock[] = FAMILIES.map((family) => ({
  family: family.id,
  headerKey: CHECKOUT_BLOCK_HEADERS[family.id],
  products:
    family.id === 'fam'
      ? purchasableFamProducts()
      : family.products.map((p) => p.id),
}));

/** Todos os ids selecionáveis na revisão, na ordem dos blocos. */
export const CHECKOUT_SELECTABLE: string[] = CHECKOUT_BLOCKS.flatMap(
  (b) => b.products,
);

/** O bloco a que um produto pertence (undefined = não selecionável). */
export function blockForProduct(product: string): CheckoutBlock | undefined {
  return CHECKOUT_BLOCKS.find((b) => b.products.includes(product));
}

export function isCheckoutSelectable(product: string): boolean {
  return !!blockForProduct(product);
}

/** É um produto FAM (linha de produto, não passe de licença)? */
export function isFamProduct(product: string): boolean {
  return product.startsWith('fam-');
}
