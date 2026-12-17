// src/lib/families.ts
//
// REGISTRO ÚNICO DE FAMÍLIAS E PRODUTOS (Esqueleto da Vitrine, estágio 0 —
// 30/nov/2026, design aprovado pelo Charles em
// ~/workspace/hangar101/esqueleto-vitrine/DESIGN.md, seção 2).
//
// TODAS as superfícies de apresentação e venda leem daqui: a landing, o
// saguão (ChooserDoors), o /pricing, a revisão de compra e Meus Planos
// (os dois últimos via checkoutClient, que deriva os mapas DESTE
// registro). Preço, contagem de questões, estado (live/coming) e ordem
// das famílias mudam NUM LUGAR SÓ — lançamento e correção de preço viram
// dados, não layout.
//
// O que este registro NÃO é: fonte do valor COBRADO. Quem cobra é o
// Stripe (price IDs nas envs STRIPE_PRICE_*, ver lib/stripe.ts); as
// strings aqui são a vitrine e precisam espelhar os IDs configurados —
// divergência entre os dois é bug de lançamento, não estado normal.
//
// Nomes e descrições exibidos continuam saindo do dicionário i18n (as
// superfícies mapeiam produto → chave, como sempre); o registro guarda
// os FATOS: id, família, preços, contagens, validade, estado.

import { FAM_COURSES } from './fam/courses';

export type FamilyId = 'ame' | 'faa' | 'anac' | 'easa' | 'fam';
export type FamilyStatus = 'live' | 'coming';

export interface RegistryProduct {
  /** Id de checkout: CheckoutProduct das licenças, 'fam-<aeronave>' no FAM. */
  id: string;
  /** Questões reais do banco deste produto (verdade da vitrine). */
  questions?: number;
  /** Passe único: fundador exibido + regular riscado (ausente = sem par). */
  oneTime?: { founding: string; regular?: string };
  /** Mensal, quando existe. Ausente = produto SEM mensal, sem exceção na UI.
   *  `regular` só onde o Charles já definiu (FAA bundle); nos demais o
   *  mensal regular nasce na virada de 1/jun/2027 (ver stripe-precos.md). */
  monthly?: { founding: string; regular?: string };
  /** Meses de acesso do passe único (licenças 12; FAM 6 nas compras novas). */
  validityMonths: number;
  /** Passes de licença incluem o logbook profissional. */
  includesLogbook?: boolean;
  /** Bundle: ids dos produtos-membro (a economia é COMPUTADA daqui). */
  bundleOf?: string[];
}

export interface Family {
  id: FamilyId;
  name: string;
  /**
   * Questões ÚNICAS da família, quando a soma por produto conta o mesmo
   * item mais de uma vez (EASA: os bancos de módulo são partilhados entre
   * trilhos — a soma por trilho, 9.596, conta cada questão partilhada uma
   * vez por trilho que a serve; o banco único tem 2.592). Os AGREGADOS
   * públicos (total da landing, cabeçalho da família) usam este número;
   * as contagens por produto/trilho mantêm-se as servidas em cada banco.
   * Correcção D14-02 (14/dez/2026, verificação do parecer externo).
   */
  uniqueQuestions?: number;
  /** Medalhão nacional (aro dourado) da porta/pill/cartão. */
  emblem: string;
  /** A ÚNICA chave do lançamento: 'coming' → 'live' acende a família. */
  status: FamilyStatus;
  /** ANAC força PT-BR dentro da área dela; o resto segue o site. */
  locale: 'site' | 'pt-BR';
  /** Home da família no app (ausente enquanto não existe área). */
  homeRoute?: string;
  products: RegistryProduct[];
}

const LICENCE_98 = { founding: 'C$98.40', regular: 'C$128.20' };
const LICENCE_98_MONTHLY = { founding: 'C$11.20' };
const SMALL_38 = { founding: 'C$38.20', regular: 'C$48.40' };
const SMALL_38_MONTHLY = { founding: 'C$4.40' };
const FAA_EXAM = { founding: 'C$36.40', regular: 'C$47.20' };

export const FAMILIES: Family[] = [
  {
    id: 'ame',
    name: 'AME One',
    emblem: '/emblems/ame.png',
    status: 'live',
    locale: 'site',
    homeRoute: '/app/hub',
    products: [
      // Contagens auditadas contra os bancos servidos (walk de data/,
      // método da guarda AV-11) a 14/dez/2026: m 797, e 996, s 284 —
      // o registro estava parado antes dos lotes Eismin (+285 no E) e da
      // produção Human Factors (+20 em cada banco TC, 6/dez/2026).
      // +4 a 14/dez/2026 (lote helicópteros batch 2, ordem do dono):
      // AF-140-033..036 na secção 14 do Airframe–M (32→36) — m 797→801.
      // +38 no M e +7 no S a 16/dez/2026 (reforço Standard Practices,
      // ordem do dono — primeira turma pagante, exame TC a 13/jan/2027):
      // SP-M 170→208 (lote tie-down/mooring + lacunas SPM 2.10–2.19,
      // 1.x, 3.x, 10.x) e SP-S 140→147 (espelho tie-down) — m 801→839,
      // s 284→291. Auditoria dupla e reequilíbrio de comprimento no
      // relatório auditoria/relatorio-reforco-standard-practices-2026-12-16.md.
      // +3 no M e +3 no S a 16/dez/2026 (pente fino Standard Practices,
      // adendo do dono): itens novos de amarração de hidroavião EM TERRA
      // (SP-080-032..034 e espelho ST-090-018..020) — SP-M 208→211,
      // SP-S 147→150 — m 839→845, s 291→297. Relatório em
      // auditoria/relatorio-pente-fino-standard-practices-2026-12-16.md.
      // +21 no M e +19 no S a 16/dez/2026 (engrossamento por
      // profundidade Standard Practices, ordem do dono — cobrir os
      // assuntos sem encher linguiça): SP-M 211→232 (células vazias
      // SPM 2.9/2.11 + tópicos a 1 item + valores/procedimento) e
      // SP-S 150→169 (células SPS vazias + espelhos) — m 845→866,
      // s 297→316. Relatório em
      // auditoria/relatorio-engrossamento-profundidade-sp-2026-12-16.md.
      // +128 no M a 16/dez/2026 (Onda 1 do programa Superar o M2
      // Canada, ordem do dono): turbinas Powerplant-M §§36–39
      // 62→150 (+30/+19/+22/+17) e helicópteros Airframe-M §14
      // 36→76 (+40, incl. 14.3 rigging construído do zero) —
      // m 866→994. Relatório em
      // auditoria/relatorio-onda1-turbinas-helicopteros-2026-12-16.md.
      // +175 no M a 16/dez/2026 (Onda 2 do programa Superar o M2
      // Canada): hélices §42 45→110 (+65), pressurização/AC/
      // aquecimento/oxigénio §24 15→80 (+65) e física/matemática
      // SP §1 20→65 (+45) — m 994→1169. Relatório em
      // auditoria/relatorio-onda2-superar-m2canada-2026-12-16.md.
      // +851 a 16/dez/2026 (Onda 3 do programa Superar o M2
      // Canada — deploy único, palavra do dono 18:30 CST):
      // aerodinâmica §11 e controlos §13 15→95 cada, hidráulica/
      // trem/freios §§22–23 30→130, estruturas 91→135, eléctrica/
      // instrumentos §§27–30 60→125, hardware SP 86→135, sistemas
      // de motor 64→110 e REGS 176→538 (ver 'regs' abaixo) —
      // caminho M (m + regs) 1345→2193, acima dos 2.169 do
      // M2 Canada. Contagens verificadas nos ficheiros servidos
      // (metadata): SP 341 + AF 806 + PP 508 = m 1655 (a figura
      // anterior, 1169, estava +3 sobre os ficheiros servidos,
      // 1166 — corrigido aqui). Relatório em
      // auditoria/relatorio-onda3-superar-m2canada-2026-12-16.md.
      // Correcção 17/dez/2026 (achado 08-QUI-01 da equipa; palavra
      // do dono 10:27 CST): recontagem por walk de TODOS os
      // ficheiros servidos (data/, drafts/ e metadata excluídos),
      // IDs deduplicados globalmente — a única duplicação entre
      // bancos é a dos módulos EASA partilhados entre trilhos
      // (2.592 IDs). O S tem 313 questões SERVIDAS (SP 169 +
      // Structures 144), não 316: o registo carregava +3 herdados
      // da cadeia de lotes, a mesma espécie de erro corrigida no
      // M a 16/dez. Todos os outros bancos conferem ao item com
      // este registo. Total ÚNICO verdadeiro da plataforma:
      // exames 9.494 (AME 3.542 + FAA 1.545 + ANAC 1.815 + EASA
      // 2.592 contadas uma vez) + FAM 1.701 + Training 882 =
      // 12.077 — é esse o número que a landing computa daqui e
      // rotula "unique questions in total".
      { id: 'm', questions: 1655, oneTime: LICENCE_98, monthly: LICENCE_98_MONTHLY, validityMonths: 12, includesLogbook: true },
      { id: 'e', questions: 996, oneTime: LICENCE_98, monthly: LICENCE_98_MONTHLY, validityMonths: 12, includesLogbook: true },
      { id: 's', questions: 313, oneTime: LICENCE_98, monthly: LICENCE_98_MONTHLY, validityMonths: 12, includesLogbook: true },
      { id: 'regs', questions: 538, oneTime: SMALL_38, monthly: SMALL_38_MONTHLY, validityMonths: 12, includesLogbook: true },
      { id: 'balloons', questions: 40, oneTime: SMALL_38, monthly: SMALL_38_MONTHLY, validityMonths: 12, includesLogbook: true },
      {
        id: 'bundle',
        oneTime: { founding: 'C$198.40', regular: 'C$248.20' },
        monthly: { founding: 'C$21.20' },
        validityMonths: 12,
        includesLogbook: true,
        bundleOf: ['m', 'e', 's', 'regs', 'balloons'],
      },
      // Logbook avulso: assinatura anual, preço único (sem par fundador/
      // regular e sem mensal — o "oneTime" aqui é o valor anual exibido).
      { id: 'logbook', oneTime: { founding: 'C$48.20' }, validityMonths: 12 },
    ],
  },
  {
    id: 'faa',
    name: 'FAA One',
    emblem: '/emblems/faa.png',
    status: 'live',
    locale: 'site',
    homeRoute: '/app/faa',
    products: [
      // 445 auditado a 14/dez/2026 (walk de data/): 400 + 45 da produção
      // Human Factors (FAA AMG.I.L, 6/dez/2026).
      { id: 'faa-general', questions: 445, oneTime: FAA_EXAM, validityMonths: 12, includesLogbook: true },
      { id: 'faa-airframe', questions: 600, oneTime: FAA_EXAM, validityMonths: 12, includesLogbook: true },
      { id: 'faa-powerplant', questions: 500, oneTime: FAA_EXAM, validityMonths: 12, includesLogbook: true },
      {
        id: 'faa-bundle',
        oneTime: { founding: 'C$94.40', regular: 'C$122.40' },
        monthly: { founding: 'C$13.20', regular: 'C$17.20' },
        validityMonths: 12,
        includesLogbook: true,
        bundleOf: ['faa-general', 'faa-airframe', 'faa-powerplant'],
      },
    ],
  },
  {
    // ANAC One — LIVE (30/nov/2026): preços APROVADOS pelo Charles,
    // ancorados no mercado brasileiro e cobrados em CAD via Stripe
    // (mensal ou anual, como toda a família; a ideia de Hotmart/BRL foi
    // SUPERADA pela decisão dele de 30/nov/2026). Módulo avulso
    // fundador C$13,20 / regular C$17,20; pacote dos 4 módulos
    // C$36,40 / C$47,20; mensal SÓ no pacote (C$5,40 / C$7,20).
    // O Básico é o módulo comum: produto avulso E incluído em cada
    // habilitação (CEL/GMP/AVI) — a inclusão é concedida pelo webhook.
    id: 'anac',
    name: 'ANAC One',
    emblem: '/emblems/anac.png',
    status: 'live',
    locale: 'pt-BR',
    homeRoute: '/app/anac',
    products: [
      // 415 auditado a 14/dez/2026 (walk de data/): 400 + 15 da produção
      // Human Factors (ANAC BAS.15, 6/dez/2026).
      { id: 'anac-basico', questions: 415, oneTime: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      { id: 'anac-cel', questions: 500, oneTime: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      { id: 'anac-gmp', questions: 500, oneTime: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      { id: 'anac-avi', questions: 400, oneTime: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      {
        id: 'anac-bundle',
        oneTime: { founding: 'C$36.40', regular: 'C$47.20' },
        monthly: { founding: 'C$5.40', regular: 'C$7.20' },
        validityMonths: 12,
        includesLogbook: true,
        bundleOf: ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'],
      },
    ],
  },
  {
    // EASA One — FIAÇÃO COMERCIAL do lançamento antecipado PAGO
    // (decisão do proprietário, 12/dez/2026 ~15:21; preços APROVADOS
    // por ele nesse dia — especificação imutável): passe por trilha
    // (A/B1/B2/B3) único fundador C$61,20 / regular C$79,20, mensal
    // fundador C$13,20 / regular C$17,20; pacote das 4 trilhas único
    // fundador C$94,40 / regular C$122,40, mensal fundador C$17,20 /
    // regular C$22,40. Fundador até 31/mai/2027, como toda a casa. O
    // passe único INCLUI os módulos que abrirem depois (sem custo
    // extra) — a disponibilidade por módulo lê-se das flags
    // (lib/moduleFlags), nunca daqui. FLIP EXECUTADO a 12/dez/2026
    // (~17:32, aprovações do proprietário: textos /instructions,
    // duração de 12 meses do passe único e decisão P3 — M11 abre na
    // Categoria A com o aviso de nível): a família está 'live'; com
    // 'live', o /pricing mostra o painel completo com a
    // disponibilidade por módulo e os cartões de desbloqueio acendem.
    // Os preços no Stripe (20 preços + 10 envs na Vercel) são o passo
    // do proprietário em curso — sem envs, o checkout degrada para
    // "price not configured", nunca vende o que não existe.
    // Contagens de questões = questões SERVIDAS no lançamento
    // (contagem honesta de 12/dez/2026: M1 120 + M2 200 + M3 220 +
    // M8 100 + M9 120 + M10 180 = 940, + M11 612 nas trilhas A/B1/B3
    // — a B2 não tem M11); actualizar quando mais módulos abrirem.
    // Por trilho (14/dez/2026, walk de data/): A 2.432 · B1 2.592 ·
    // B2 1.980 · B3 2.592. O BANCO ÚNICO tem 2.592 questões (940 lote 1
    // + 612 M11 + 1.040 lote 2); a soma por trilho (9.596) conta os
    // módulos partilhados uma vez por trilho — os agregados públicos
    // usam `uniqueQuestions`, nunca a soma (correcção D14-02).
    id: 'easa',
    name: 'EASA One',
    uniqueQuestions: 2592,
    emblem: '/emblems/easa.png',
    status: 'live',
    locale: 'site',
    homeRoute: '/app/easa',
    products: [
      { id: 'easa-a', questions: 2432, oneTime: { founding: 'C$61.20', regular: 'C$79.20' }, monthly: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      { id: 'easa-b1', questions: 2592, oneTime: { founding: 'C$61.20', regular: 'C$79.20' }, monthly: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      { id: 'easa-b2', questions: 1980, oneTime: { founding: 'C$61.20', regular: 'C$79.20' }, monthly: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      { id: 'easa-b3', questions: 2592, oneTime: { founding: 'C$61.20', regular: 'C$79.20' }, monthly: { founding: 'C$13.20', regular: 'C$17.20' }, validityMonths: 12, includesLogbook: true },
      {
        id: 'easa-bundle',
        oneTime: { founding: 'C$94.40', regular: 'C$122.40' },
        monthly: { founding: 'C$17.20', regular: 'C$22.40' },
        validityMonths: 12,
        includesLogbook: true,
        bundleOf: ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'],
      },
    ],
  },
  {
    id: 'fam',
    name: 'FAM One',
    emblem: '/emblems/fam.png',
    status: 'live',
    locale: 'site',
    homeRoute: '/app/fam',
    // Os cursos são a fonte (lib/fam/courses, dos metadata.json reais);
    // o registro só os enquadra como produtos da família.
    products: FAM_COURSES.map((c) => ({
      id: c.product,
      questions: c.questionCount,
      oneTime: { founding: c.foundingPrice, regular: c.price },
      validityMonths: 6,
    })),
  },
];

/** Ordem do registro = ordem em toda parte (portas, pills, painéis). */
export const FAMILY_ORDER: FamilyId[] = FAMILIES.map((f) => f.id);

export function getFamily(id: FamilyId): Family {
  return FAMILIES.find((f) => f.id === id)!;
}

export function getProduct(
  id: string,
): { family: Family; product: RegistryProduct } | undefined {
  for (const family of FAMILIES) {
    const product = family.products.find((p) => p.id === id);
    if (product) return { family, product };
  }
  return undefined;
}

/** Produtos "de licença/prova" da família: sem bundle e sem logbook. */
export function licenceProducts(family: Family): RegistryProduct[] {
  return family.products.filter((p) => !p.bundleOf && p.id !== 'logbook');
}

export function bundleProduct(family: Family): RegistryProduct | undefined {
  return family.products.find((p) => p.bundleOf);
}

/** Questões reais da família (soma dos produtos avulsos, sem o bundle). */
export function familyQuestions(family: Family): number {
  return licenceProducts(family).reduce((sum, p) => sum + (p.questions ?? 0), 0);
}

/**
 * Questões ÚNICAS da família para AGREGADOS públicos (total da landing,
 * cabeçalho da família no /pricing): quando a família declara
 * `uniqueQuestions` (EASA — bancos partilhados entre trilhos), é esse o
 * número honesto; nas restantes famílias a soma por produto já conta
 * cada questão uma só vez.
 */
export function familyUniqueQuestions(family: Family): number {
  return family.uniqueQuestions ?? familyQuestions(family);
}

/**
 * Questões de FAMILIARIZAÇÃO FAM One — só os cursos da categoria 'fam'.
 * Os 4 cursos Training (468 questões) NÃO são familiarização (decisão do
 * proprietário, 6/dez/2026) e nunca entram nesta soma, embora partilhem
 * o motor e o registro de cursos (achado D14-01, 14/dez/2026).
 */
export function famFamiliarizationQuestions(): number {
  return FAM_COURSES.filter((c) => c.category === 'fam').reduce(
    (sum, c) => sum + c.questionCount,
    0,
  );
}

/** Menor passe único fundador da família ("Passes from …"). */
export function minOneTimeFounding(family: Family): string | undefined {
  const values = family.products
    .filter((p) => p.oneTime)
    .map((p) => parsePrice(p.oneTime!.founding));
  if (!values.length) return undefined;
  return fmtPrice(Math.min(...values));
}

/** 'C$98.40' → 98.40 */
export function parsePrice(s: string): number {
  return Number(String(s).replace(/[^0-9.]/g, ''));
}

/** 173.2 → 'C$173.20' (en) ou 'C$173,20' (pt/es/fr, como os selos atuais). */
export function fmtPrice(v: number, lang: 'en' | 'pt' | 'es' | 'fr' = 'en'): string {
  const fixed = v.toFixed(2);
  return `C$${lang === 'en' ? fixed : fixed.replace('.', ',')}`;
}

/** Corte EXATO fundador × regular do passe único ('C$29.80'), ou null. */
export function oneTimeCut(
  product: RegistryProduct,
  lang: 'en' | 'pt' | 'es' | 'fr' = 'en',
): string | null {
  if (!product.oneTime?.regular) return null;
  return fmtPrice(
    parsePrice(product.oneTime.regular) - parsePrice(product.oneTime.founding),
    lang,
  );
}

/**
 * Economia COMPUTADA do bundle contra os membros comprados avulsos, ao
 * preço fundador ('C$173.20' no AME; 'C$14.80' no FAA) — a conta sai do
 * registro, nunca é digitada (régua da seção 5.4 do design).
 */
export function bundleSaveVsSeparately(
  bundle: RegistryProduct,
  lang: 'en' | 'pt' | 'es' | 'fr' = 'en',
): string | null {
  if (!bundle.bundleOf || !bundle.oneTime) return null;
  let sum = 0;
  for (const id of bundle.bundleOf) {
    const member = getProduct(id)?.product;
    if (!member?.oneTime) return null;
    sum += parsePrice(member.oneTime.founding);
  }
  return fmtPrice(sum - parsePrice(bundle.oneTime.founding), lang);
}
