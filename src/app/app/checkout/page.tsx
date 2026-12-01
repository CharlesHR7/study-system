'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import {
  CHECKOUT_PRODUCTS,
  MONTHLY_PRICE,
  ONE_TIME_PRICE,
  REGULAR_PRICE,
  hasMonthly,
  startCheckout,
  type CheckoutPlan,
  type CheckoutProduct,
} from '@/lib/checkoutClient';
import {
  getLicenseExperience,
  getStudentState,
  type StudentState,
} from '@/lib/entitlementsClient';
import { PlanOption } from '@/components/student/PlansSection';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Revisão de compra (o "carrinho", 30/nov/2026): destino dos botões Buy
 * da página pública /pricing. O produto e a forma (único × mensal)
 * chegam JÁ escolhidos na página pública (?product=&plan=) e aparecem
 * selecionados aqui — o comprador confirma ou troca NESTA tela, com o
 * preço fundador sempre visível, e UM botão leva ao /api/checkout de
 * sempre (Stripe). O que está selecionado aqui é exatamente o que é
 * cobrado: nada de default escondido herdado de outro cartão.
 *
 * Sem sessão, o middleware desvia pro login com este endereço no
 * `next`, e o endereço sobrevive a login, registro e Google — a
 * revisão é sempre o passo seguinte à conta.
 */

type TFn = (key: DictKey) => string;

function productName(t: TFn, p: CheckoutProduct): string {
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
  }
}

function productRowSubtitle(t: TFn, p: CheckoutProduct): string {
  if (p === 'logbook') return `${ONE_TIME_PRICE[p]} · ${t('coLogbookNote')}`;
  if (hasMonthly(p)) {
    return `${t('plOneTimeLabel')} ${ONE_TIME_PRICE[p]} · ${t('stMonthly')} ${MONTHLY_PRICE[p]}${t('stPerMonth')}`;
  }
  return `${t('plOneTimeLabel')} ${ONE_TIME_PRICE[p]}`;
}

const ALL_LICENCE_KEYS: CheckoutProduct[] = ['m', 'e', 's', 'balloons', 'regs'];
const ALL_FAA_KEYS: CheckoutProduct[] = ['faa-general', 'faa-airframe', 'faa-powerplant'];
const ALL_ANAC_KEYS: CheckoutProduct[] = ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'];

function isOwned(student: StudentState | null, p: CheckoutProduct): boolean {
  if (!student) return false;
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
  return getLicenseExperience(student, p)?.plan === 'premium';
}

function CheckoutReview() {
  const { t } = useLang();
  const params = useSearchParams();

  const rawProduct = params?.get('product') ?? '';
  const initialProduct: CheckoutProduct = (
    CHECKOUT_PRODUCTS as string[]
  ).includes(rawProduct)
    ? (rawProduct as CheckoutProduct)
    : 'm';
  const initialPlan: CheckoutPlan =
    params?.get('plan') === 'monthly' && hasMonthly(initialProduct)
      ? 'monthly'
      : 'one-time';

  const [product, setProduct] = useState<CheckoutProduct>(initialProduct);
  const [plan, setPlan] = useState<CheckoutPlan>(initialPlan);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentState | null>(null);

  // Produto sem mensal (logbook) nunca fica com 'monthly' selecionado.
  useEffect(() => {
    if (!hasMonthly(product)) setPlan('one-time');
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

  const owned = isOwned(student, product);
  const monthly = plan === 'monthly' && hasMonthly(product);
  const priceLabel = monthly
    ? `${MONTHLY_PRICE[product]}${t('stPerMonth')}`
    : ONE_TIME_PRICE[product];
  const regular = !monthly ? REGULAR_PRICE[product] : undefined;
  // O prazo de acesso dito com todas as letras: passe único = 12 meses
  // da compra, NÃO vitalício; mensal = assinatura que renova; logbook
  // = assinatura anual.
  const periodNote =
    product === 'logbook'
      ? t('coLogbookNote')
      : monthly
        ? t('acnPlanMonthly')
        : t('coAccess12');

  async function proceed() {
    setLoading(true);
    setErr(null);
    try {
      const url = await startCheckout(product, plan);
      window.location.href = url;
    } catch (e: any) {
      setErr(String(e?.message || t('plCheckoutError')));
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <Link
        href={ROUTES.pricing}
        className="inline-flex items-center gap-2 rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f] hover:bg-[#f7f8fa]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('coBackToPricing')}
      </Link>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="px-5 pb-2 pt-4">
          <CardTitle className="text-[#0d213f]">{t('coTitle')}</CardTitle>
          <p className="mt-1 text-sm font-medium text-[#b45309]">
            {t('foundingEndsNote')}
          </p>
        </CardHeader>

        <CardContent className="space-y-5 px-5 pb-5">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#64748b]">
              {t('coChooseProduct')}
            </div>
            <div className="space-y-2" role="radiogroup" aria-label={t('coChooseProduct')}>
              {CHECKOUT_PRODUCTS.map((p) => (
                <PlanOption
                  key={p}
                  active={product === p}
                  onSelect={() => setProduct(p)}
                  title={productName(t, p)}
                  subtitle={productRowSubtitle(t, p)}
                />
              ))}
            </div>
          </div>

          {hasMonthly(product) ? (
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                {t('plChoosePlan')}
              </div>
              <div className="space-y-2" role="radiogroup" aria-label={t('plChoosePlan')}>
                <PlanOption
                  active={plan === 'one-time'}
                  onSelect={() => setPlan('one-time')}
                  title={`${t('plFoundingPass')} — ${ONE_TIME_PRICE[product]}`}
                  subtitle={t('plOneTimeLabel')}
                />
                <PlanOption
                  active={plan === 'monthly'}
                  onSelect={() => setPlan('monthly')}
                  title={`${t('stMonthly')} — ${MONTHLY_PRICE[product]}${t('stPerMonth')}`}
                  subtitle={t('acnPlanMonthly')}
                />
              </div>
            </div>
          ) : null}

          <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-mono text-2xl font-bold text-[#0d213f]">
                {priceLabel}
              </span>
              {regular ? (
                <s className="text-sm font-medium text-[#94a3b8]">{regular}</s>
              ) : null}
            </div>
            <div className="mt-1 text-sm text-[#334155]">
              {productName(t, product)} · {periodNote}
            </div>
          </div>

          {owned ? (
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#f59e0b] bg-[#fef3c7] p-3 text-sm text-[#92400e]">
                {t('coAlreadyOwned')}
              </div>
              <Button asChild className="w-full border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]">
                <Link href={ROUTES.plans}>{t('myPlans')}</Link>
              </Button>
            </div>
          ) : (
            <Button
              className="w-full border border-[#d97706] bg-[#d97706] font-semibold text-white hover:bg-[#b45309]"
              onClick={proceed}
              disabled={loading}
            >
              {loading
                ? t('plSaving')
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
