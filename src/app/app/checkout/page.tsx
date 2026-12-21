'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import {
  MONTHLY_PRICE,
  ONE_TIME_PRICE,
  hasMonthly,
  isMonthlyOnly,
  monthlyPriceOf,
  normalizeCheckoutProduct,
  oneTimePriceOf,
  startCheckout,
  type CheckoutPlan,
  type CheckoutProduct,
} from '@/lib/checkoutClient';
import {
  CHECKOUT_BLOCKS,
  blockForProduct,
  isCheckoutSelectable,
  isFamProduct,
} from '@/lib/checkoutGroups';
import { FAM_COURSES } from '@/lib/fam/courses';
import { isTrainingProduct } from '@/lib/purchaseRules';
import {
  getLicenseExperience,
  getProductTier,
  getStudentState,
  type StudentState,
} from '@/lib/entitlementsClient';
import { activeCoverage, grantTargetsFor, TRAINING_COURSE_PRODUCTS } from '@/lib/purchaseRules';
import { PlanOption } from '@/components/student/PlansSection';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Revisão de compra (o "carrinho", 30/nov/2026): destino dos botões Buy
 * da página pública /pricing. O produto e a forma (único × mensal)
 * chegam JÁ escolhidos na página pública (?product=&plan=) e aparecem
 * selecionados aqui — o comprador confirma ou troca NESTA tela, com o
 * preço sempre visível, e UM botão leva ao /api/checkout de sempre
 * (Stripe). O que está selecionado aqui é exatamente o que é
 * cobrado: nada de default escondido herdado de outro cartão.
 *
 * Sem sessão, o middleware desvia pro login com este endereço no
 * `next`, e o endereço sobrevive a login, registro e Google — a
 * revisão é sempre o passo seguinte à conta.
 *
 * Blocos por família (decisão do proprietário, 15/dez/2026): o
 * seletor agrupa os produtos por família (AME · A&P/FAA · ANAC ·
 * EASA · FAM) em secções colapsáveis — a do produto pré-selecionado
 * nasce aberta. Os cursos FAM de aeronaves entram no seletor (antes
 * compravam-se directo da página do curso, sem revisão); o resto do
 * fluxo é o mesmo: confirmar aqui → /api/checkout → Stripe.
 */

type TFn = (key: DictKey) => string;

function productName(t: TFn, p: string): string {
  switch (p) {
    case 'm':
      return t('apMName');
    case 'e':
      return t('apEName');
    case 's':
      return t('apSName');
    case 'regs':
      return `REGS (${t('prGlobal')})`;
    case 'balloons':
      return t('hmBalloons');
    case 'bundle':
      return t('hmPlanBundle');
    case 'logbook':
      return t('hmPlanLogbook');
    case 'faa-general':
      return t('apFaaGeneralName');
    case 'faa-airframe':
      return t('apFaaAirframeName');
    case 'faa-powerplant':
      return t('apFaaPowerplantName');
    case 'faa-bundle':
      return t('apFaaBundleName');
    case 'anac-basico':
      return t('apAnacBasicoName');
    case 'anac-cel':
      return t('apAnacCelName');
    case 'anac-gmp':
      return t('apAnacGmpName');
    case 'anac-avi':
      return t('apAnacAviName');
    case 'anac-bundle':
      return t('apAnacBundleName');
    case 'easa-a':
      return t('apEasaAName');
    case 'easa-b1':
      return t('apEasaB1Name');
    case 'easa-b2':
      return t('apEasaB2Name');
    case 'easa-b3':
      return t('apEasaB3Name');
    case 'easa-bundle':
      return t('apEasaBundleName');
    case 'english':
      return t('shEnglish');
    case 'math':
      return t('shMath');
    case 'metrology':
      return t('shMetrology');
    case 'english-bundle':
      return t('pvBundleEnglishT');
    case 'licence-math-bundle':
      return t('pvBundleMathT');
    case 'math-bundle':
      return t('pvBundleAllT');
    case 'training-bundle':
      return t('pvTrainingBundleT');
    default:
      // Cursos FAM: o título vem do registro de cursos (metadata),
      // como no catálogo e no /pricing — não há chave i18n por curso.
      return FAM_COURSES.find((c) => c.product === p)?.title ?? p;
  }
}

function productRowSubtitle(t: TFn, p: string): string {
  // FAM aeronave: passe de 6 meses; Training: 12 meses (tabela final
  // 21/dez/2026 — ambos com mensal, mostrado na mesma linha).
  if (isFamProduct(p)) {
    const label = isTrainingProduct(p) ? t('plOneTimeLabel') : t('coOneTime6');
    const monthly = monthlyPriceOf(p);
    return monthly
      ? `${label} ${oneTimePriceOf(p) ?? ''} · ${t('stMonthly')} ${monthly}${t('stPerMonth')}`
      : `${label} ${oneTimePriceOf(p) ?? ''}`;
  }
  const cp = p as CheckoutProduct;
  if (cp === 'logbook') {
    return `${ONE_TIME_PRICE[cp]} · ${t('coLogbookNote')} · ${t('stMonthly')} ${MONTHLY_PRICE[cp]}${t('stPerMonth')}`;
  }
  if (isMonthlyOnly(cp)) return `${t('stMonthly')} ${MONTHLY_PRICE[cp]}${t('stPerMonth')}`;
  if (hasMonthly(cp)) {
    return `${t('plOneTimeLabel')} ${ONE_TIME_PRICE[cp]} · ${t('stMonthly')} ${MONTHLY_PRICE[cp]}${t('stPerMonth')}`;
  }
  return `${t('plOneTimeLabel')} ${ONE_TIME_PRICE[cp]}`;
}

const ALL_LICENCE_KEYS: CheckoutProduct[] = ['m', 'e', 's', 'balloons', 'regs'];
const ALL_FAA_KEYS: CheckoutProduct[] = ['faa-general', 'faa-airframe', 'faa-powerplant'];
const ALL_ANAC_KEYS: CheckoutProduct[] = ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'];
const ALL_EASA_KEYS: CheckoutProduct[] = ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'];

function isOwned(student: StudentState | null, p: string): boolean {
  if (!student) return false;
  // FAM é linha de produto (products), não passe de licença.
  if (isFamProduct(p)) return getProductTier(student, p) === 'premium';
  if (p === 'bundle') {
    return ALL_LICENCE_KEYS.every(
      (k) => getLicenseExperience(student, k)?.plan === 'premium',
    );
  }
  if (p === 'faa-bundle') {
    return ALL_FAA_KEYS.every(
      (k) => getLicenseExperience(student, k)?.plan === 'premium',
    );
  }
  if (p === 'anac-bundle') {
    return ALL_ANAC_KEYS.every(
      (k) => getLicenseExperience(student, k)?.plan === 'premium',
    );
  }
  if (p === 'training-bundle') {
    return TRAINING_COURSE_PRODUCTS.every(
      (k) => getLicenseExperience(student, k)?.plan === 'premium',
    );
  }
  if (p === 'english-bundle' || p === 'math-bundle' || p === 'licence-math-bundle') {
    const keys =
      p === 'math-bundle'
        ? ['m', 'english', 'math']
        : p === 'licence-math-bundle'
          ? ['m', 'math']
          : ['m', 'english'];
    return keys.every((k) => getLicenseExperience(student, k)?.plan === 'premium');
  }
  if (p === 'easa-bundle') {
    return ALL_EASA_KEYS.every(
      (k) => getLicenseExperience(student, k)?.plan === 'premium',
    );
  }
  return getLicenseExperience(student, p)?.plan === 'premium';
}

// F17 (3/dez/2026): cobertura actual do produto, a partir do snapshot
// do aluno — a MESMA régua pura do servidor (lib/purchaseRules). A UI
// só antecipa o que o servidor vai decidir: mensal bloqueado com
// passe único activo; único sobre mensal activo = upgrade.
function coverageFor(student: StudentState | null, p: string) {
  if (!student) return { oneTimeTargets: [] as string[], monthlyTargets: [] as string[] };
  const targets = grantTargetsFor(p);
  const rows = targets.map((id) => {
    const exp = getLicenseExperience(student, id);
    return {
      licenseId: id,
      plan: exp?.plan ?? 'basic',
      planType: exp?.planType ?? null,
      expiresAtMs: exp?.expiresAt ? Date.parse(exp.expiresAt) : null,
    };
  });
  return activeCoverage(rows, targets, Date.now());
}

type UpgradeQuote = {
  monthlyPaidCents: number;
  discountCents: number;
  oneTimeCents: number | null;
  finalCents: number | null;
  currency: string;
  subscriptions: unknown[];
};

type RenewalQuote = {
  months: number;
  items: { licence: string; currentEnd: string; newEnd: string }[];
};

function fmtMoney(cents: number, currency: string, lang: string): string {
  return new Intl.NumberFormat(
    lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
    { style: 'currency', currency: (currency || 'cad').toUpperCase() },
  ).format(cents / 100);
}

function fmtDate(iso: string, lang: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(
    lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
    { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' },
  ).format(d);
}

function CheckoutReview() {
  const { t, lang } = useLang();
  const params = useSearchParams();

  const rawProduct = normalizeCheckoutProduct(params?.get('product') ?? '');
  const initialProduct: string = isCheckoutSelectable(rawProduct)
    ? rawProduct
    : 'm';
  const initialPlan: CheckoutPlan =
    isMonthlyOnly(initialProduct) ||
    (params?.get('plan') === 'monthly' && hasMonthly(initialProduct))
      ? 'monthly'
      : 'one-time';

  const [product, setProduct] = useState<string>(initialProduct);
  // Blocos do seletor (15/dez/2026): só o bloco do produto
  // pré-selecionado nasce aberto; os outros abrem a toque.
  const [openBlocks, setOpenBlocks] = useState<Record<string, boolean>>(() => {
    const fam = blockForProduct(initialProduct)?.family ?? 'ame';
    return { [fam]: true };
  });
  const toggleBlock = (family: string) =>
    setOpenBlocks((prev) => ({ ...prev, [family]: !prev[family] }));
  const [plan, setPlan] = useState<CheckoutPlan>(initialPlan);
  // A URL é a fonte da pré-seleção. Em navegação cliente/hidratação os
  // searchParams podem chegar depois do primeiro render; sem esta
  // sincronização o estado inicial ficava preso no default Licence M
  // mesmo com ?product=licence-math-bundle&plan=monthly. Aplicar uma
  // vez por query distinta, para não atropelar uma troca manual depois.
  const appliedQueryRef = useRef<string | null>(null);
  const queryKey = params?.toString() ?? '';
  useEffect(() => {
    if (appliedQueryRef.current === queryKey) return;
    appliedQueryRef.current = queryKey;
    setProduct(initialProduct);
    setPlan(initialPlan);
    const fam = blockForProduct(initialProduct)?.family ?? 'ame';
    setOpenBlocks({ [fam]: true });
  }, [initialPlan, initialProduct, queryKey]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentState | null>(null);
  const [quote, setQuote] = useState<UpgradeQuote | null>(null);
  const [quoteFailed, setQuoteFailed] = useState(false);
  const [upgradeConfirmed, setUpgradeConfirmed] = useState(false);
  const [renewal, setRenewal] = useState<RenewalQuote | null>(null);
  const [renewalWaived, setRenewalWaived] = useState(false);
  const [renewalConfirmed, setRenewalConfirmed] = useState(false);

  // Produto sem mensal nunca fica com 'monthly' selecionado (desde
  // 21/dez/2026 todos os produtos vendidos têm mensal; a régua fica
  // para produtos futuros sem mensal).
  useEffect(() => {
    if (isMonthlyOnly(product)) setPlan('monthly');
    else if (!hasMonthly(product)) setPlan('one-time');
  }, [product]);

  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState({ force: false });
      if (alive) setStudent(s);
    })();
    return () => {
      alive = false;
    };
  }, []);

  // Cobertura (upgrade/renovação/bloqueios): desde 21/dez/2026 os
  // cursos FAM/Training também têm mensal e passe — a mesma régua
  // pura corre para eles (alvos = o próprio produto; pacote Training
  // = os 6 cursos), como no servidor.
  const cov = coverageFor(student, product);
  const monthlyBlocked = cov.oneTimeTargets.length > 0;
  const hasMonthlyCoverage = cov.monthlyTargets.length > 0;
  // Extensão do dono (3/dez/2026, 15:58): segundo mensal bloqueado —
  // monthlyDuplicate é "mensal já activo" (bloqueia o segundo mensal).
  const monthlyDuplicate = cov.monthlyTargets.length > 0;
  const hasPassCoverage = cov.oneTimeTargets.length > 0;

  // F17: com passe único activo, o mensal nem é selecionável — a
  // revisão cai para o passe único e explica porquê (o servidor
  // recusaria de qualquer maneira). O mesmo quando o mensal já está
  // activo: a saída é o upgrade, não uma segunda subscrição.
  useEffect(() => {
    if ((monthlyBlocked || monthlyDuplicate) && plan === 'monthly') setPlan('one-time');
  }, [monthlyBlocked, monthlyDuplicate, plan]);

  const owned = isOwned(student, product) && !hasMonthlyCoverage;
  // Desde 21/dez/2026 english/math/metrology TÊM mensal avulso: o
  // passe único sobre o mensal avulso é upgrade como outro qualquer
  // (a exclusão antiga existia porque o mensal deles só vivia em
  // bundle — nesse caso a decisão do servidor é bloqueio de overlap,
  // e a cotação responde isUpgrade=false, sem painel enganador).
  const isUpgrade = plan === 'one-time' && hasMonthlyCoverage && product !== 'logbook';
  const selectedBlocked = plan === 'monthly' && (monthlyBlocked || monthlyDuplicate);

  // A conta do upgrade vem do servidor (valores reais da subscrição);
  // sem ela, o painel mostra a nota de transparência e a confirmação
  // continua obrigatória.
  useEffect(() => {
    setUpgradeConfirmed(false);
    if (!isUpgrade) {
      setQuote(null);
      setQuoteFailed(false);
      return;
    }
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/checkout/upgrade-quote?product=${product}`, {
          cache: 'no-store',
        });
        const data = await res.json().catch(() => null);
        if (!alive) return;
        if (res.ok && data?.isUpgrade) {
          setQuote({
            monthlyPaidCents: Number(data.monthlyPaidCents) || 0,
            discountCents: Number(data.discountCents) || 0,
            oneTimeCents: typeof data.oneTimeCents === 'number' ? data.oneTimeCents : null,
            finalCents: typeof data.finalCents === 'number' ? data.finalCents : null,
            currency: typeof data.currency === 'string' ? data.currency : 'cad',
            subscriptions: Array.isArray(data.subscriptions) ? data.subscriptions : [],
          });
          setQuoteFailed(false);
        } else {
          setQuote(null);
          setQuoteFailed(true);
        }
      } catch {
        if (alive) {
          setQuote(null);
          setQuoteFailed(true);
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [isUpgrade, product]);

  // RENOVAÇÃO SOMA TEMPO, COM AVISO (correcção do dono, 3/dez/2026,
  // 16:00): com passe único activo a cobrir parte do produto, a
  // compra ESTENDE — e o aviso com as datas (fim actual → novo fim,
  // calculadas no servidor) tem de ser visto e confirmado ANTES de
  // pagar. Sem as datas do servidor, o botão fica desactivado: sem
  // aviso, sem venda. (Quando o produto já está totalmente detido
  // por passe, o bloco `owned` substitui a compra neste ecrã.)
  const isRenewal =
    plan === 'one-time' && hasPassCoverage && !owned && product !== 'logbook';
  useEffect(() => {
    setRenewalConfirmed(false);
    setRenewalWaived(false);
    if (!isRenewal) {
      setRenewal(null);
      return;
    }
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/checkout/renewal-quote?product=${product}`, {
          cache: 'no-store',
        });
        const data = await res.json().catch(() => null);
        if (!alive) return;
        if (res.ok && data?.isRenewal && Array.isArray(data.items)) {
          setRenewal({
            months: Number(data.months) || 12,
            items: data.items,
          });
        } else if (res.ok) {
          // O servidor diz que não há renovação (snapshot local
          // desactualizado): compra normal, sem aviso.
          setRenewal(null);
          setRenewalWaived(true);
        } else {
          setRenewal(null);
        }
      } catch {
        if (alive) setRenewal(null);
      }
    })();
    return () => {
      alive = false;
    };
  }, [isRenewal, product]);
  const showRenewal = isRenewal && !renewalWaived;

  const monthly = plan === 'monthly' && hasMonthly(product);
  const upgradeFinalLabel =
    isUpgrade && quote?.finalCents !== null && quote?.finalCents !== undefined
      ? fmtMoney(quote.finalCents, quote.currency, lang)
      : null;
  const priceLabel = upgradeFinalLabel ?? (monthly
    ? `${monthlyPriceOf(product)}${t('stPerMonth')}`
    : oneTimePriceOf(product) ?? '');
  // O prazo de acesso dito com todas as letras: passe único = 12 meses
  // da compra, NÃO vitalício; mensal = assinatura que renova; logbook
  // = assinatura anual ou mensal; curso FAM = 6 meses da compra;
  // curso Training = 12 meses da compra.
  const periodNote = isTrainingProduct(product)
    ? monthly
      ? t('acnPlanMonthly')
      : t('coAccess12')
    : isFamProduct(product)
      ? monthly
        ? t('acnPlanMonthly')
        : t('coAccess6')
      : product === 'logbook'
        ? monthly
          ? t('acnPlanMonthly')
          : t('coLogbookNote')
        : monthly
          ? t('acnPlanMonthly')
          : t('coAccess12');

  async function proceed() {
    setLoading(true);
    setErr(null);
    try {
      const url = await startCheckout(product as CheckoutProduct, plan);
      window.location.href = url;
    } catch (e: any) {
      setErr(String(e?.message || t('plCheckoutError')));
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href={ROUTES.pricing}>
          <ArrowLeft className="h-4 w-4" />
          {t('coBackToPricing')}
        </Link>
      </Button>

      <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="px-5 pb-2 pt-4">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            {t('coStepLabel')}
          </div>
          <CardTitle className="font-display text-2xl font-black tracking-tight text-[#0b1e3a]">{t('coTitle')}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5 px-5 pb-5">
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
              {t('coChooseProduct')}
            </div>
            <div className="space-y-3" role="radiogroup" aria-label={t('coChooseProduct')}>
              {CHECKOUT_BLOCKS.map((block) => {
                const open = !!openBlocks[block.family];
                return (
                  <section
                    key={block.family}
                    className="overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => toggleBlock(block.family)}
                      aria-expanded={open}
                      className="flex w-full items-start justify-between gap-2 bg-[#f7f8fa] px-3 py-2.5 text-left"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-[#0b1e3a]">
                          {t(block.headerKey)}
                        </span>
                        <span className="block text-xs text-[#64748b]">
                          {t(block.descKey)}
                        </span>
                        {!open && block.products.includes(product) ? (
                          <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#b45309]">
                            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
                            {productName(t, product)}
                          </span>
                        ) : null}
                      </span>
                      <ChevronDown
                        className={`mt-0.5 h-4 w-4 shrink-0 text-[#64748b] transition-transform ${open ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {open ? (
                      <div
                        className="space-y-3 p-2"
                        role="group"
                        aria-label={t(block.headerKey)}
                      >
                        {block.groups.map((group, gi) => (
                          <div key={gi} className="space-y-2">
                            {block.groups.length > 1 && group.labelKey ? (
                              <div className="flex items-center gap-2 px-1 pt-1">
                                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748b]">
                                  {t(group.labelKey)}
                                </span>
                                <span className="h-px flex-1 bg-[#e2e8f0]" />
                              </div>
                            ) : null}
                            {group.products.map((p) => (
                              <PlanOption
                                key={p}
                                active={product === p}
                                onSelect={() => setProduct(p)}
                                title={productName(t, p)}
                                subtitle={productRowSubtitle(t, p)}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </section>
                );
              })}
            </div>
          </div>

          {hasMonthly(product) ? (
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                {t('plChoosePlan')}
              </div>
              <div className="space-y-2" role="radiogroup" aria-label={t('plChoosePlan')}>
                {!isMonthlyOnly(product) ? (
                  <PlanOption
                    active={plan === 'one-time'}
                    onSelect={() => setPlan('one-time')}
                    title={`${t('plPassOneTime')} — ${oneTimePriceOf(product) ?? ''}`}
                    subtitle={
                      isFamProduct(product) && !isTrainingProduct(product)
                        ? t('coOneTime6')
                        : t('plOneTimeLabel')
                    }
                  />
                ) : null}
                <div className={monthlyBlocked || monthlyDuplicate ? 'pointer-events-none opacity-50' : undefined}>
                  <PlanOption
                    active={plan === 'monthly'}
                    onSelect={() => setPlan('monthly')}
                    title={`${t('stMonthly')} — ${monthlyPriceOf(product)}${t('stPerMonth')}`}
                    subtitle={t('acnPlanMonthly')}
                  />
                </div>
              </div>
              {monthlyBlocked ? (
                <div className="mt-2 rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] p-3 text-sm text-[#92400e]">
                  {t('coMonthlyBlocked')}
                </div>
              ) : null}
              {!monthlyBlocked && monthlyDuplicate ? (
                <div className="mt-2 rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] p-3 text-sm text-[#92400e]">
                  {t('coMonthlyAlreadyActive')}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-mono text-2xl font-bold text-[#0b1e3a]">
                {priceLabel}
              </span>
            </div>
            <div className="mt-1 text-sm text-[#334155]">
              {productName(t, product)} · {periodNote}
            </div>
          </div>

          {isUpgrade ? (
            <div className="space-y-3 rounded-[20px] border border-[#0b1e3a] bg-[#f7f8fa] p-4">
              <div className="text-sm font-bold text-[#0b1e3a]">
                {t('coUpgradeTitle')}
              </div>
              <p className="text-sm text-[#334155]">{t('coUpgradeIntro')}</p>
              {quote ? (
                <dl className="space-y-1.5 text-sm text-[#334155]">
                  {quote.oneTimeCents !== null ? (
                    <div className="flex items-baseline justify-between gap-3">
                      <dt>{t('coUpgradePassPrice')}</dt>
                      <dd className="font-mono font-semibold text-[#0b1e3a]">
                        {fmtMoney(quote.oneTimeCents, quote.currency, lang)}
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex items-baseline justify-between gap-3">
                    <dt>{t('coUpgradeMonthlyPaid')}</dt>
                    <dd className="font-mono">
                      {fmtMoney(quote.monthlyPaidCents, quote.currency, lang)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt>{t('coUpgradeDiscount')}</dt>
                    <dd className="font-mono font-semibold text-emerald-700">
                      −{fmtMoney(quote.discountCents, quote.currency, lang)}
                    </dd>
                  </div>
                  {quote.finalCents !== null ? (
                    <div className="flex items-baseline justify-between gap-3 border-t border-[#d7dee8] pt-1.5">
                      <dt className="font-semibold text-[#0b1e3a]">{t('coUpgradeFinal')}</dt>
                      <dd className="font-mono text-base font-bold text-[#0b1e3a]">
                        {fmtMoney(quote.finalCents, quote.currency, lang)}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : (
                <p className="text-sm text-[#334155]">
                  {quoteFailed ? t('coUpgradeDiscountNote') : '…'}
                </p>
              )}
              {quote && quote.subscriptions.length > 0 ? (
                <p className="text-sm text-[#334155]">{t('coUpgradeCancelNote')}</p>
              ) : null}
              <label className="flex cursor-pointer items-start gap-2.5 text-sm font-medium text-[#0b1e3a]">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-amber-500"
                  checked={upgradeConfirmed}
                  onChange={(e) => setUpgradeConfirmed(e.target.checked)}
                />
                <span>{t('coUpgradeConfirm')}</span>
              </label>
            </div>
          ) : null}

          {showRenewal ? (
            <div className="space-y-3 rounded-[20px] border border-[#0b1e3a] bg-[#f7f8fa] p-4">
              <div className="text-sm font-bold text-[#0b1e3a]">
                {t('coRenewTitle')}
              </div>
              <p className="text-sm text-[#334155]">{t('coRenewIntro')}</p>
              {renewal ? (
                <dl className="space-y-2.5 text-sm text-[#334155]">
                  {renewal.items.map((i) => (
                    <div key={i.licence} className="space-y-0.5">
                      <div className="font-semibold text-[#0b1e3a]">
                        {productName(t, i.licence)}
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt>{t('coRenewCurrentEnd')}</dt>
                        <dd className="font-mono">{fmtDate(i.currentEnd, lang)}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt>{t('coRenewNewEnd')}</dt>
                        <dd className="font-mono font-semibold text-[#0b1e3a]">
                          {fmtDate(i.newEnd, lang)}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-sm text-[#334155]">…</p>
              )}
              <label className="flex cursor-pointer items-start gap-2.5 text-sm font-medium text-[#0b1e3a]">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-amber-500"
                  checked={renewalConfirmed}
                  disabled={!renewal}
                  onChange={(e) => setRenewalConfirmed(e.target.checked)}
                />
                <span>{t('coRenewConfirm')}</span>
              </label>
            </div>
          ) : null}

          {owned ? (
            <div className="space-y-3">
              <div className="rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] p-3 text-sm text-[#92400e]">
                {t('coAlreadyOwned')}
              </div>
              <Button asChild className="w-full rounded-full border border-[#0b1e3a] bg-[#0b1e3a] font-bold text-white hover:bg-[#122e56]">
                <Link href={ROUTES.plans}>{t('myPlans')}</Link>
              </Button>
            </div>
          ) : (
            <Button
              className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
              onClick={proceed}
              disabled={
                loading ||
                selectedBlocked ||
                (isUpgrade && !upgradeConfirmed) ||
                (showRenewal && (!renewal || !renewalConfirmed))
              }
            >
              {loading
                ? t('plSaving')
                : isUpgrade
                  ? `${t('coUpgradeCta')} — ${priceLabel}`
                  : `${t('coProceedPayment')} — ${priceLabel}`}
            </Button>
          )}

          {!!err && <div className="text-sm text-red-700">{err}</div>}
        </CardContent>
      </Card>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutReview />
    </Suspense>
  );
}
