// src/lib/purchaseRules.ts
//
// F17 (decisão do dono, 3/dez/2026) — regras PURAS de coexistência
// entre o passe único de 12 meses e o plano mensal da MESMA licença:
//
//   1. Passe único ACTIVO para uma licença → o MENSAL dessa licença
//      não se vende (a guarda vive no servidor, em /api/checkout —
//      lição F1 da Missão 4: nada disto pode depender do cliente).
//   2. Mensal ACTIVO para uma licença → o passe de 12 meses é
//      oferecido como UPGRADE: confirmação explícita do utilizador,
//      DESCONTO proporcional pelos dias não usados do mês já pago e,
//      ao activar, cancelamento da subscrição mensal daquela licença
//      (nunca cobrar duas vezes pelo mesmo acesso).
//   3. Emenda + correcção do dono (3/dez/2026): o valor proporcional
//      NÃO é crédito nem saldo guardado — entra como DESCONTO DIRECTO
//      no preço do pacote de 12 meses no momento do upgrade
//      (preço final = preço do pacote − desconto). É calculado no
//      servidor a partir da subscrição/período REAL —
//        desconto = valor pago no período × (tempo restante ÷ período)
//      limitado ao valor pago nesse período, aplicado uma vez.
//   4. Extensão do dono (3/dez/2026, 15:58) — SEGUNDO MENSAL
//      BLOQUEADO: mensal ACTIVO cobrindo qualquer licença-alvo → o
//      mensal desse produto não se vende outra vez
//      (MONTHLY_ALREADY_ACTIVE). Uma segunda subscrição Stripe da
//      mesma licença seria cobrança dupla.
//   5. Correcção do dono (3/dez/2026, 16:00 — substitui a extensão
//      das 15:58) — RENOVAÇÃO SOMA TEMPO, COM AVISO: o segundo passe
//      único NÃO é bloqueado. A recompra com passe ACTIVO ESTENDE:
//      a concessão soma a duração à data de fim ACTUAL de cada
//      licença coberta (novo fim = max(fim actual, agora) + duração;
//      passe vencido começa de agora; pacote com fins diferentes
//      estende cada licença do seu próprio fim). E a revisão de
//      compra mostra o aviso com as datas ANTES de pagar — sem
//      aviso, sem venda.
//   6. Correcção do dono (3/dez/2026, ~16:30) — NO UPGRADE, SÓ O
//      DESCONTO: a fórmula de extensão NÃO se aplica às licenças
//      CONVERTIDAS por upgrade. Quem vive de um plano mensal e compra
//      o passe de 12 meses começa o passe NA COMPRA (agora +
//      duração): os dias não usados do mês já são compensados pelo
//      desconto proporcional — estender do fim do período mensal
//      contá-los-ia DUAS VEZES. A distinção é por licença (origem do
//      alvo: 'upgrade' vs 'renew' vs 'new', ver grantOriginFor), por
//      isso o caso misto trata cada licença pela sua régua.
//
// Sem imports e sem acesso a banco/Stripe de propósito (o mesmo
// padrão de lib/refundPolicy.ts): as rotas e o webhook buscam as
// linhas/subscrições e aplicam as decisões daqui;
// scripts/test-purchase-rules.mjs exercita tudo com dados fabricados.
//
// As listas de licenças espelham lib/stripe.ts (ALL_LICENCES,
// ALL_FAA_LICENCES, ALL_ANAC_LICENCES, ALL_EASA_LICENCES) e os alvos espelham o
// grantTargets do webhook — se um dia mudarem lá, mudam aqui também
// (o teste de sanidade abaixo fixa os alvos dos pacotes).

export const AME_LICENCES = ['m', 'e', 's', 'balloons', 'regs'];
export const FAA_LICENCES = ['faa-general', 'faa-airframe', 'faa-powerplant'];
export const ANAC_LICENCES = ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'];
export const EASA_LICENCES = ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'];

/** Os 6 cursos Training vendidos (21/dez/2026): produtos fam-* da
 *  categoria 'training' — passe de 12 meses, ao contrário dos 6 do
 *  FAM aeronave (ver passDurationMonths). */
export const TRAINING_COURSE_PRODUCTS = [
  'fam-dgr1',
  'fam-cs1',
  'fam-insp1',
  'fam-fts1',
  'fam-ewis1',
  'fam-wops1',
];

export function isTrainingProduct(product: string): boolean {
  return product === 'training-bundle' || TRAINING_COURSE_PRODUCTS.includes(product);
}

/**
 * Alvos de concessão de um produto de checkout: o pacote AME libera
 * as 5 licenças; o A&P as 3 provas; o MMA os 4 módulos; o pacote
 * EASA as 4 trilhas Part-66 (fiação comercial, 12/dez/2026); cada
 * habilitação ANAC inclui o Básico; o resto concede só a si próprio.
 */
export function grantTargetsFor(product: string): string[] {
  if (product === 'bundle') return [...AME_LICENCES];
  if (product === 'faa-bundle') return [...FAA_LICENCES];
  if (product === 'anac-bundle') return [...ANAC_LICENCES];
  if (product === 'easa-bundle') return [...EASA_LICENCES];
  if (product === 'english-bundle') return ['m', 'english'];
  if (product === 'english') return ['english'];
  // Math for Mechanics (20/dez/2026): o bundle M + English + Math
  // (C$16,90/mês) concede os três; o english-bundle C$14,90 NÃO
  // ganha matemática (grandfathered). 'math' sozinho é o passe
  // único de 12 meses (C$39,90) — add-on legítimo sobre o
  // english-bundle mensal, porque não toca M nem English.
  if (product === 'math-bundle') return ['m', 'english', 'math'];
  // Licence M + Math (20/dez/2026): espelho do english-bundle —
  // C$14,90/mês, concede M + Math e NÃO inclui English (quem o tem
  // e quer inglês compra o passe único 'english' como add-on).
  if (product === 'licence-math-bundle') return ['m', 'math'];
  if (product === 'math') return ['math'];
  // Metrology for Mechanics (20/dez/2026): avulso C$39,90/12 meses,
  // concede só 'metrology'. É ADD-ON legítimo sobre qualquer bundle
  // mensal (english/licence-math/math-bundle): não toca m/english/
  // math, logo cov.monthlyTargets vem vazio e a guarda de overlap
  // nem entra — zero combinatória anti-dupla nova. Recompra com
  // passe activo RENOVA (soma 12 meses ao fim actual). Desde
  // 21/dez/2026 há mensal avulso C$5,90 (como english/math): as
  // regras F17 tratam-no como qualquer mensal da mesma licença.
  if (product === 'metrology') return ['metrology'];
  // Pacote Training (21/dez/2026): os 6 cursos Training num passe só
  // (C$119,00 único / C$21,20 mensal, 12 meses). Os cursos avulsos
  // concedem só a si próprios (ramo final).
  if (product === 'training-bundle') return [...TRAINING_COURSE_PRODUCTS];
  // Study Sheets (20/dez/2026): pack avulso por licença, C$39,90/12
  // meses, concede só a si próprio ('sheets-ame' etc.). Add-on
  // legítimo sobre qualquer bundle mensal — não toca m/english/math/
  // metrology, logo sem combinatória anti-dupla nova. Recompra com
  // pack activo RENOVA (soma 12 meses ao fim actual), como o Metrology.
  if (product.startsWith('sheets-')) return [product];
  if (product === 'anac-cel' || product === 'anac-gmp' || product === 'anac-avi') {
    return [product, 'anac-basico'];
  }
  return [product];
}

export type EntitlementRowSnapshot = {
  licenseId: string;
  plan: string;
  planType: string | null;
  expiresAtMs: number | null;
};

export type Coverage = {
  /** Licenças-alvo com passe único de 12 meses ACTIVO. */
  oneTimeTargets: string[];
  /** Licenças-alvo com plano mensal ACTIVO. */
  monthlyTargets: string[];
};

/**
 * Cobertura activa de um conjunto de licenças-alvo. Uma linha conta
 * quando está premium, o planType casa com a forma e o relógio ainda
 * não venceu (expiresAt null = sem relógio = activo — as concessões
 * de compra gravam sempre o relógio; planType null é concessão
 * manual/legada e NÃO conta como nenhuma das formas: não bloqueia
 * nem vira upgrade, porque não nasceu de compra nenhuma).
 */
export function activeCoverage(
  rows: EntitlementRowSnapshot[],
  targets: string[],
  nowMs: number,
): Coverage {
  const oneTimeTargets: string[] = [];
  const monthlyTargets: string[] = [];
  for (const row of rows) {
    if (!targets.includes(row.licenseId)) continue;
    if (row.plan !== 'premium') continue;
    if (row.expiresAtMs !== null && row.expiresAtMs <= nowMs) continue;
    if (row.planType === 'one-time') oneTimeTargets.push(row.licenseId);
    else if (row.planType === 'monthly') monthlyTargets.push(row.licenseId);
  }
  return { oneTimeTargets, monthlyTargets };
}

export type PurchaseDecision =
  | { kind: 'allow' }
  | { kind: 'block-monthly'; coveredBy: string[] }
  | { kind: 'block-monthly-duplicate'; coveredBy: string[] }
  | { kind: 'block-english-bundle-overlap'; coveredBy: string[] }
  | { kind: 'block-licence-math-bundle-overlap'; coveredBy: string[] }
  | { kind: 'block-math-bundle-overlap'; coveredBy: string[] }
  | { kind: 'renew'; oneTimeTargets: string[] }
  | { kind: 'upgrade'; monthlyTargets: string[]; oneTimeTargets: string[] };

/**
 * A decisão F17 (+ extensão e correcção do dono de 3/dez/2026) para
 * uma tentativa de compra:
 *  - plan 'monthly' + qualquer alvo com passe único activo → BLOQUEIA
 *    (MONTHLY_BLOCKED_BY_PASS, a regra original).
 *  - plan 'monthly' + qualquer alvo com mensal activo → BLOQUEIA
 *    (MONTHLY_ALREADY_ACTIVE — segundo mensal = cobrança dupla).
 *  - plan 'one-time' + qualquer alvo com mensal activo → UPGRADE
 *    (confirmação + desconto + cancelamento do mensal); os alvos que
 *    já têm passe único activo viajam no mesmo resultado, porque a
 *    concessão dessas licenças ESTENDE (regra seguinte), enquanto a
 *    concessão dos alvos convertidos do mensal começa na compra —
 *    no upgrade, os dias não usados pagam-se SÓ pelo desconto
 *    (correcção do dono, 3/dez/2026, ~16:30).
 *  - plan 'one-time' + qualquer alvo com passe único activo (e
 *    nenhum mensal) → RENEW: a compra segue, a concessão soma a
 *    duração ao fim actual de cada licença coberta, e a revisão de
 *    compra mostra o aviso com as datas antes de pagar.
 *  - resto → permitido. Cobertura VENCIDA não conta (activeCoverage
 *    ignora linhas expiradas): passe ou mensal vencidos voltam a ser
 *    compráveis, e a concessão de um passe vencido começa de agora.
 */
export function evaluatePurchase(args: {
  rows: EntitlementRowSnapshot[];
  product: string;
  plan: 'one-time' | 'monthly';
  nowMs: number;
}): PurchaseDecision {
  const targets = grantTargetsFor(args.product);
  const cov = activeCoverage(args.rows, targets, args.nowMs);
  if (args.plan === 'monthly') {
    if (cov.oneTimeTargets.length > 0) {
      return { kind: 'block-monthly', coveredBy: cov.oneTimeTargets };
    }
    if (cov.monthlyTargets.length > 0) {
      return { kind: 'block-monthly-duplicate', coveredBy: cov.monthlyTargets };
    }
    return { kind: 'allow' };
  }
  if (cov.monthlyTargets.length > 0) {
    // Bundle overlap (19/dez/2026, auditoria anti-duplicado;
    // generalizado 20/dez/2026 para o Math e para o bundle
    // Licença M + Math): até 20/dez/2026 'english' e 'math' mensais
    // só existiam via bundle; desde 21/dez/2026 há mensal avulso das
    // Skills, por isso a identificação do bundle exige a linha
    // mensal de M (ver a correcção abaixo). As linhas mensais
    // identificam QUAL bundle vive:
    //   english + math (+ m) mensais → math-bundle (M+English+Math,
    //     C$16,90/mês);
    //   m + math mensais, SEM english mensal → licence-math-bundle
    //     (M+Math, C$14,90/mês);
    //   m + english mensais, SEM math mensal → english-bundle
    //     (M+English, C$14,90/mês).
    // Um passe único que toca o bundle mensal mas NÃO o substitui
    // por inteiro (m, english, math, bundle AME sobre qualquer um
    // deles) não o cancela: a selecção de cancelamento
    // (subconjunto) deixava-o vivo e o aluno pagava o bundle
    // inteiro outra vez pelo acesso já comprado. Bloqueia com
    // explicação — o caminho é cancelar o bundle primeiro.
    // Compras que não tocam o bundle seguem normais: 'math' único
    // sobre o english-bundle mensal e 'english' único sobre o
    // licence-math-bundle mensal são ADD-ONs legítimos (não tocam
    // os alvos do bundle, nem sequer entram aqui: cov.monthlyTargets
    // vem vazio) e e/s/FAA… idem sobre qualquer bundle.
    const hasMonthlyRow = (licenseId: string) =>
      args.rows.some(
        (r) =>
          r.licenseId === licenseId &&
          r.plan === 'premium' &&
          r.planType === 'monthly' &&
          (r.expiresAtMs === null || r.expiresAtMs > args.nowMs),
      );
    const mathMonthly = hasMonthlyRow('math');
    const englishMonthly = hasMonthlyRow('english');
    // CORRECÇÃO 21/dez/2026: english/math ganharam mensal AVULSO —
    // uma linha mensal de english (ou math) SEM a linha mensal de M
    // NÃO é bundle nenhum: é o mensal avulso dessa Skill, e o passe
    // único dela é upgrade normal (desconto + cancelamento). A
    // classificação de bundle exige a linha mensal de M viva, que é
    // o que distingue o combo (M+…) do avulso.
    const mMonthly = hasMonthlyRow('m');
    // O bundle mensal vivo e os alvos que ele cobre, pela régua
    // acima: english+math = completo; só math = M+Math; só english
    // = M+English. (M mensal sozinho não é bundle nenhum — segue
    // upgrade normal.)
    const bundle: { targets: string[]; kind: PurchaseDecision['kind'] } | null =
      mMonthly && englishMonthly && mathMonthly
        ? { targets: ['m', 'english', 'math'], kind: 'block-math-bundle-overlap' }
        : mMonthly && mathMonthly
          ? { targets: ['m', 'math'], kind: 'block-licence-math-bundle-overlap' }
          : mMonthly && englishMonthly
            ? { targets: ['m', 'english'], kind: 'block-english-bundle-overlap' }
            : null;
    if (bundle) {
      const touchesBundle = bundle.targets.some((t) => targets.includes(t));
      const replacesBundle = bundle.targets.every((t) => targets.includes(t));
      if (touchesBundle && !replacesBundle) {
        return {
          kind: bundle.kind,
          coveredBy: cov.monthlyTargets,
        } as PurchaseDecision;
      }
    }
    return {
      kind: 'upgrade',
      monthlyTargets: cov.monthlyTargets,
      oneTimeTargets: cov.oneTimeTargets,
    };
  }
  if (cov.oneTimeTargets.length > 0) {
    return { kind: 'renew', oneTimeTargets: cov.oneTimeTargets };
  }
  return { kind: 'allow' };
}

/** Duração (meses) de um passe único: licenças 12; FAM aeronave 6;
 *  Training 12 (cursos e pacote — tabela final 21/dez/2026). */
export function passDurationMonths(product: string): number {
  if (isTrainingProduct(product)) return 12;
  return product.startsWith('fam-') ? 6 : 12;
}

/** Soma meses de calendário (UTC) a um instante — a mesma régua que
 *  o webhook sempre usou (setUTCMonth). */
export function addMonthsMs(fromMs: number, months: number): number {
  const d = new Date(fromMs);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.getTime();
}

export type GrantOrigin = 'upgrade' | 'renew' | 'new';

/**
 * A ORIGEM de um alvo na concessão de um passe único (correcção do
 * dono, 3/dez/2026, ~16:30 — "no upgrade, só o desconto"):
 *  - 'upgrade': a licença vive AGORA de um plano MENSAL activo e é
 *    CONVERTIDA pelo passe — o passe começa na compra; os dias não
 *    usados do mês são compensados SÓ pelo desconto proporcional.
 *  - 'renew': a licença já vive de um PASSE ÚNICO activo — é
 *    RENOVAÇÃO, e a duração soma-se ao fim actual.
 *  - 'new': sem premium vigente nessa forma (sem linha, não-premium,
 *    ou relógio já vencido) — compra normal, começa de agora.
 * Linha premium SEM relógio (concessão manual sem prazo) classifica
 * 'renew' quando não é mensal — mas a concessão nunca lhe toca:
 * computeExtendedExpiryMs devolve null para ela.
 */
export function grantOriginFor(
  existing: {
    plan: string;
    planType?: string | null;
    expiresAtMs: number | null;
  } | null,
  nowMs: number,
): GrantOrigin {
  if (!existing || existing.plan !== 'premium') return 'new';
  if (existing.expiresAtMs !== null && existing.expiresAtMs <= nowMs) return 'new';
  if (existing.planType === 'monthly') return 'upgrade';
  return 'renew';
}

/**
 * O novo fim de UMA licença na concessão de um passe único, conforme
 * a ORIGEM do alvo (grantOriginFor) — UMA só fórmula, sem variantes
 * divergentes:
 *   'renew'   → novo fim = max(fim actual, agora) + duração
 *               (RENOVAÇÃO SOMA TEMPO, correcção do dono de
 *               3/dez/2026, 16:00: cada licença do pacote estende do
 *               seu próprio fim);
 *   'upgrade' → novo fim = agora + duração (NO UPGRADE, SÓ O
 *               DESCONTO, correcção do dono de 3/dez/2026, ~16:30:
 *               estender do fim do período mensal contaria os dias
 *               não usados duas vezes — eles já voltaram como
 *               desconto);
 *   'new'     → agora + duração (compra normal).
 * - linha premium SEM relógio (expiresAt null — concessão manual sem
 *   prazo) → devolve null: não se mexe num acesso sem prazo, nunca
 *   se encurta o que não tinha fim.
 */
export function computeExtendedExpiryMs(
  existing: {
    plan: string;
    planType?: string | null;
    expiresAtMs: number | null;
  } | null,
  nowMs: number,
  months: number,
): number | null {
  if (existing && existing.plan === 'premium' && existing.expiresAtMs === null) {
    return null;
  }
  const end =
    existing && existing.plan === 'premium' ? existing.expiresAtMs : null;
  const base =
    grantOriginFor(existing, nowMs) === 'renew' && end !== null && end > nowMs
      ? end
      : nowMs;
  return addMonthsMs(base, months);
}

/**
 * Desconto proporcional do upgrade (emenda + correcção do dono): a fracção NÃO
 * USADA do período já pago.
 *   desconto = valorPago × (fim − agora) ÷ (fim − início)
 * arredondado ao cêntimo, limitado a [0, valorPago]. Período ilegível
 * (fim ≤ início) ou valor ilegível → 0 (sem desconto inventado).
 */
export function computeUpgradeDiscount(args: {
  amountPaidCents: number;
  periodStartMs: number;
  periodEndMs: number;
  nowMs: number;
}): number {
  const amount = Math.floor(Number(args.amountPaidCents));
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const start = Number(args.periodStartMs);
  const end = Number(args.periodEndMs);
  const now = Number(args.nowMs);
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(now)) return 0;
  const period = end - start;
  if (period <= 0) return 0;
  const remaining = Math.min(Math.max(end - now, 0), period);
  const discount = Math.round((amount * remaining) / period);
  return Math.min(Math.max(discount, 0), amount);
}

export type SubscriptionSnapshot = {
  id: string;
  status: string;
  licence: string | null;
  planType: string | null;
};

/**
 * Quais subscrições cancelar quando o upgrade de `product` activa:
 * só subscrições MENSAIS (planType 'monthly' no metadata), vivas
 * (active/trialing/past_due — past_due ainda pode cobrar), que o
 * produto comprado SUBSTITUI POR INTEIRO (os alvos da subscrição são
 * subconjunto dos alvos da compra). A regra do subconjunto protege o
 * caso misto: quem tem mensal de PACOTE e faz upgrade de UMA licença
 * não perde o mensal das outras — essa subscrição não é cancelada
 * nem gera desconto (o upgrade não a substitui). A subscrição do
 * logbook avulso (planType 'subscription') fica sempre intocada.
 */
export function selectMonthlyCancellations(
  subs: SubscriptionSnapshot[],
  product: string,
): string[] {
  const targets = grantTargetsFor(product);
  const out: string[] = [];
  for (const sub of subs) {
    if (!sub.id) continue;
    if (sub.planType !== 'monthly') continue;
    if (sub.status !== 'active' && sub.status !== 'trialing' && sub.status !== 'past_due') {
      continue;
    }
    if (!sub.licence) continue;
    const subTargets = grantTargetsFor(sub.licence);
    if (subTargets.every((t) => targets.includes(t))) out.push(sub.id);
  }
  return out;
}
