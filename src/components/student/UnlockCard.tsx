'use client';

// src/components/student/UnlockCard.tsx
//
// CARTÃO DE DESBLOQUEIO — Esqueleto da Vitrine, estágio 2 (30/nov/2026,
// design aprovado pelo Charles, seção 6): a peça de venda principal,
// que mora no topo da página de cada licença/prova, logo abaixo do
// cabeçalho. UM cartão, UM produto (o da página), UM botão — o botão
// carrega a seleção exata (produto + forma) pra MESMA revisão de
// compra do /pricing (/app/checkout). O bundle da família aparece só
// como LINHA DE TEXTO com link sob o cartão, nunca como segundo botão.
//
// Estados:
// - Não tem o passe → o cartão de venda (preço fundador grande +
//   regular riscado + selo do corte EXATO, tudo do registro único
//   lib/families; forma único × mensal dentro do cartão, só quando o
//   produto tem mensal — prova avulsa do FAA não tem).
// - Já tem o passe → só uma LINHA DE ESTADO fina (nome + vigência),
//   sem cartão, sem botão. Venda some quando a compra acontece.
// - Carregando / snapshot indisponível → nada (nunca oferecer compra a
//   quem talvez já tenha o passe).

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import {
  MONTHLY_PRICE,
  ONE_TIME_PRICE,
  REGULAR_PRICE,
  checkoutReviewHref,
  hasMonthly,
  type CheckoutPlan,
  type CheckoutProduct,
} from '@/lib/checkoutClient';
import {
  bundleProduct,
  bundleSaveVsSeparately,
  getProduct,
  oneTimeCut,
} from '@/lib/families';
import {
  getLicenseExperience,
  getStudentState,
  type StudentState,
} from '@/lib/entitlementsClient';
import { PlanOption } from '@/components/student/PlansSection';

import { Button } from '@/components/ui/button';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

// Nome completo do produto (os mesmos rótulos de Meus Planos).
const TITLE_KEY: Partial<Record<CheckoutProduct, DictKey>> = {
  m: 'apMName',
  e: 'apEName',
  s: 'apSName',
  balloons: 'hmBalloons',
  'faa-general': 'apFaaGeneralName',
  'faa-airframe': 'apFaaAirframeName',
  'faa-powerplant': 'apFaaPowerplantName',
  'anac-basico': 'apAnacBasicoName',
  'anac-cel': 'apAnacCelName',
  'anac-gmp': 'apAnacGmpName',
  'anac-avi': 'apAnacAviName',
  'easa-a': 'apEasaAName',
  'easa-b1': 'apEasaB1Name',
  'easa-b2': 'apEasaB2Name',
  'easa-b3': 'apEasaB3Name',
};

// Nome curto pro rótulo do botão ("Unlock M — C$98.40", design 6.1).
// Letras de licença e nomes das provas FAA são nomes próprios, iguais
// nos três idiomas; Balloons vem do dicionário.
const SHORT_NAME: Partial<Record<CheckoutProduct, string>> = {
  m: 'M',
  e: 'E',
  s: 'S',
  regs: 'REGS',
  'faa-general': 'General',
  'faa-airframe': 'Airframe',
  'faa-powerplant': 'Powerplant',
  'anac-basico': 'Básico',
  'anac-cel': 'Célula',
  'anac-gmp': 'GMP',
  'anac-avi': 'Aviônicos',
  'easa-a': 'A',
  'easa-b1': 'B1',
  'easa-b2': 'B2',
  'easa-b3': 'B3',
};

// Nome do bundle da família (linha de texto sob o cartão).
const BUNDLE_NAME_KEY: Partial<Record<string, DictKey>> = {
  ame: 'hmPlanBundle',
  faa: 'apFaaBundleName',
  anac: 'apAnacBundleName',
  easa: 'apEasaBundleName',
};

export default function UnlockCard({ productId }: { productId: CheckoutProduct }) {
  const { t, lang } = useLang();
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);
  const [plan, setPlan] = useState<CheckoutPlan>('one-time');

  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState();
      if (!alive) return;
      setStudent(s);
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (!ready || !student) return null;

  const found = getProduct(productId);
  if (!found) return null;
  const { family, product } = found;

  const exp = getLicenseExperience(student, productId);
  const paid = exp?.plan === 'premium';

  const fmtDate = (iso: string | null | undefined) => {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat(
      lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
      { year: 'numeric', month: 'short', day: 'numeric' },
    ).format(d);
  };

  // ---- Estado "já é meu": linha fina, sem botão (design 6.2). ----
  if (paid) {
    const until = fmtDate(exp?.expiresAt);
    const label =
      exp?.planType === 'monthly' && until
        ? fill(t('ucMonthlyRenews'), { date: until })
        : until
          ? fill(t('ucActiveUntil'), { date: until })
          : t('ucActive');
    return (
      <div
        id="unlock"
        className="flex scroll-mt-28 items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
      >
        <Check className="h-4 w-4 shrink-0" strokeWidth={3} />
        <span>{label}</span>
      </div>
    );
  }

  // ---- Estado de venda: o cartão de desbloqueio (design 6.1). ----
  const monthlyAvailable = hasMonthly(productId);
  const effPlan: CheckoutPlan = monthlyAvailable ? plan : 'one-time';
  const price =
    effPlan === 'monthly'
      ? `${MONTHLY_PRICE[productId]}${t('stPerMonth')}`
      : ONE_TIME_PRICE[productId];
  const regular = effPlan === 'one-time' ? REGULAR_PRICE[productId] : undefined;
  const cut = effPlan === 'one-time' ? oneTimeCut(product, lang) : null;

  const title =
    productId === 'regs'
      ? `REGS (${t('prGlobal')})`
      : TITLE_KEY[productId]
        ? t(TITLE_KEY[productId]!)
        : productId.toUpperCase();
  const short =
    productId === 'balloons' ? t('hmBalloons') : (SHORT_NAME[productId] ?? title);

  // O bundle só como linha de texto com link (design 6.1): aparece
  // quando este produto é membro do bundle da família.
  const bundle = bundleProduct(family);
  const bundleNameKey = BUNDLE_NAME_KEY[family.id];
  const bundleSave =
    bundle?.bundleOf?.includes(productId) && bundle.oneTime
      ? bundleSaveVsSeparately(bundle, lang)
      : null;

  return (
    <section id="unlock" className="scroll-mt-28 space-y-2">
      <div className="rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a] md:text-lg">
            {title}
            <span className="ml-2 inline-block rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 align-middle text-[11px] font-bold tracking-wide text-amber-800">
              {t('ucPremium').toUpperCase()}
            </span>
          </div>
          {cut ? (
            <span className="shrink-0 rounded-full bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-[#111827]">
              −{cut}
            </span>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0b1e3a]">{price}</span>
          {regular ? (
            <s className="text-base font-medium text-[#94a3b8]">{regular}</s>
          ) : null}
        </div>

        {effPlan === 'monthly' ? (
          <div className="mt-1 text-sm font-semibold text-[#b45309]">
            {t('acnPlanMonthly')}
          </div>
        ) : (
          <div className="mt-1 text-sm text-[#64748b]">
            {t('fmFoundingPrice')} · {t('plOneTimeLabel')}
          </div>
        )}

        {monthlyAvailable && (
          <div
            className="mt-4 space-y-2"
            role="radiogroup"
            aria-label={t('plChoosePlan')}
          >
            <PlanOption
              active={effPlan === 'one-time'}
              onSelect={() => setPlan('one-time')}
              title={`${t('plFoundingPass')} — ${ONE_TIME_PRICE[productId]}`}
              subtitle={t('plOneTimeLabel')}
            />
            <PlanOption
              active={effPlan === 'monthly'}
              onSelect={() => setPlan('monthly')}
              title={`${t('stMonthly')} — ${MONTHLY_PRICE[productId]}${t('stPerMonth')}`}
              subtitle={t('acnPlanMonthly')}
            />
          </div>
        )}

        <div className="mt-4 flex gap-2 text-sm text-[#334155]">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" />
          <span>{t('ucFeatures')}</span>
        </div>

        <Button
          asChild
          className="mt-4 w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
        >
          <Link href={checkoutReviewHref(productId, effPlan)}>
            {t('ucUnlock')} {short} — {price}
          </Link>
        </Button>
      </div>

      {bundle && bundleSave && bundleNameKey && bundle.oneTime ? (
        <p className="px-1 text-sm text-[#64748b]">
          {fill(t('ucBundleLine'), {
            name: t(bundleNameKey),
            price: bundle.oneTime.founding,
            save: bundleSave,
            count: bundle.bundleOf?.length ?? 0,
          })}{' '}
          <Link
            href={ROUTES.plans}
            className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            {t('ucSeeInPlans')}
          </Link>
        </p>
      ) : null}
    </section>
  );
}
