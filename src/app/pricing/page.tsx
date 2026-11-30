'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Plane,
  Radio,
  Wrench,
  Wind,
  Check,
  Heart,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import {
  MONTHLY_PRICE,
  ONE_TIME_PRICE,
  REGULAR_PRICE,
  checkoutReviewHref,
  hasMonthly,
  type CheckoutPlan,
  type CheckoutProduct,
} from '@/lib/checkoutClient';
import { PlanOption } from '@/components/student/PlansSection';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlassCard, GlassPanel } from '@/components/ui/glass';

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2 text-sm text-[#334155]">
      <Check className="h-4 w-4 text-[#d97706] shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}

function Plan({
  title,
  price,
  regularPrice,
  save,
  subtitle,
  monthly,
  features,
  highlight,
  footer,
}: {
  title: string;
  price: string;
  regularPrice?: string;
  save?: string;
  subtitle: string;
  monthly?: string;
  features: string[];
  highlight?: boolean;
  footer?: React.ReactNode;
}) {
  return (
    <GlassCard className={highlight ? 'ring-2 ring-[#f59e0b]' : ''}>
      <div className="p-7 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="text-[#0d213f] font-semibold text-lg">{title}</div>
          {save ? (
            <span className="shrink-0 rounded-full bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-[#111827]">
              {save}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0d213f]">{price}</span>
          {regularPrice ? (
            <s className="text-base font-medium text-[#94a3b8]">{regularPrice}</s>
          ) : null}
        </div>
        <div>
          <div className="text-[#64748b] text-sm">{subtitle}</div>
          {monthly ? (
            <div className="text-sm font-semibold text-[#b45309] mt-0.5">{monthly}</div>
          ) : null}
        </div>
        <div className="space-y-2.5">
          {features.map((f) => (
            <Feature key={f}>{f}</Feature>
          ))}
        </div>
        {footer}
      </div>
    </GlassCard>
  );
}

/**
 * Cartão COMPRÁVEL (30/nov/2026): a escolha acontece AQUI, na página —
 * no cartão da licença, QUAL licença (M/E/S); onde existe mensal, a
 * forma (único × mensal) — e o preço exibido acompanha a seleção. O
 * botão Buy carrega EXATAMENTE essa seleção (produto + forma) pra
 * revisão de compra (/app/checkout), passando por registro/login se
 * precisar. Antes os cartões eram vitrine pura: preço e features sem
 * NENHUM botão — não havia o que "selecionar" (a raiz do relato do
 * Douglas). Rótulos explícitos por regra do dono: único = "One-time ·
 * 12 months access" (não é vitalício); mensal = assinatura que renova.
 */
function BuyPlanCard({
  kind,
  title,
  save,
  subtitle,
  monthlyHint,
  features,
  highlight,
}: {
  kind: 'licence' | 'bundle' | 'regs' | 'balloons' | 'logbook' | 'faa-licence' | 'faa-bundle';
  title: string;
  save?: string;
  subtitle: string;
  monthlyHint?: string;
  features: string[];
  highlight?: boolean;
}) {
  const { t } = useLang();
  const [licence, setLicence] = useState<CheckoutProduct>('m');
  const [faaExam, setFaaExam] = useState<CheckoutProduct>('faa-general');
  const [plan, setPlan] = useState<CheckoutPlan>('one-time');

  const product: CheckoutProduct =
    kind === 'licence' ? licence : kind === 'faa-licence' ? faaExam : kind;
  const monthlyAvailable = hasMonthly(product);
  const effPlan: CheckoutPlan = monthlyAvailable ? plan : 'one-time';
  const price =
    effPlan === 'monthly'
      ? `${MONTHLY_PRICE[product]}${t('stPerMonth')}`
      : kind === 'logbook'
        ? `${ONE_TIME_PRICE[product]} ${t('prPerYear')}`
        : ONE_TIME_PRICE[product];
  const regular = effPlan === 'one-time' ? REGULAR_PRICE[product] : undefined;

  return (
    <GlassCard className={highlight ? 'ring-2 ring-[#f59e0b]' : ''}>
      <div className="p-7 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="text-[#0d213f] font-semibold text-lg">{title}</div>
          {save ? (
            <span className="shrink-0 rounded-full bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-[#111827]">
              {save}
            </span>
          ) : null}
        </div>

        {kind === 'licence' && (
          <div className="flex gap-2" role="radiogroup" aria-label={t('coChooseProduct')}>
            {(['m', 'e', 's'] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={licence === k}
                onClick={() => setLicence(k)}
                className={[
                  'h-10 flex-1 rounded-xl border text-sm font-bold transition-colors',
                  licence === k
                    ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                    : 'border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]',
                ].join(' ')}
              >
                {k.toUpperCase()}
              </button>
            ))}
          </div>
        )}

        {kind === 'faa-licence' && (
          <div className="flex gap-2" role="radiogroup" aria-label={t('coChooseProduct')}>
            {(
              [
                ['faa-general', 'General'],
                ['faa-airframe', 'Airframe'],
                ['faa-powerplant', 'Powerplant'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={faaExam === k}
                onClick={() => setFaaExam(k)}
                className={[
                  'h-10 flex-1 rounded-xl border text-[13px] font-bold transition-colors',
                  faaExam === k
                    ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                    : 'border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]',
                ].join(' ')}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0d213f]">{price}</span>
          {regular ? (
            <s className="text-base font-medium text-[#94a3b8]">{regular}</s>
          ) : null}
        </div>

        <div>
          {effPlan === 'monthly' ? (
            <div className="text-sm font-semibold text-[#b45309]">
              {t('acnPlanMonthly')}
            </div>
          ) : (
            <>
              <div className="text-[#64748b] text-sm">{subtitle}</div>
              {monthlyHint ? (
                <div className="text-sm font-semibold text-[#b45309] mt-0.5">
                  {monthlyHint}
                </div>
              ) : null}
            </>
          )}
        </div>

        {monthlyAvailable && (
          <div className="space-y-2" role="radiogroup" aria-label={t('plChoosePlan')}>
            <PlanOption
              active={effPlan === 'one-time'}
              onSelect={() => setPlan('one-time')}
              title={`${t('plFoundingPass')} — ${ONE_TIME_PRICE[product]}`}
              subtitle={t('plOneTimeLabel')}
            />
            <PlanOption
              active={effPlan === 'monthly'}
              onSelect={() => setPlan('monthly')}
              title={`${t('stMonthly')} — ${MONTHLY_PRICE[product]}${t('stPerMonth')}`}
              subtitle={t('acnPlanMonthly')}
            />
          </div>
        )}

        <div className="space-y-2.5">
          {features.map((f) => (
            <Feature key={f}>{f}</Feature>
          ))}
        </div>

        <Button asChild className="btn-amber w-full">
          <Link href={checkoutReviewHref(product, effPlan)}>
            {t('prBuy')} — {price}
          </Link>
        </Button>
      </div>
    </GlassCard>
  );
}

const SUPPORT_URL = process.env.NEXT_PUBLIC_SUPPORT_URL;

/**
 * Voluntary-support block — renders ONLY when NEXT_PUBLIC_SUPPORT_URL is
 * set (Charles's campaign link). Unset/empty = nothing, no dead space.
 */
function SupportBlock() {
  const { t } = useLang();
  if (!SUPPORT_URL) return null;
  return (
    <div className="card-std p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Heart className="h-5 w-5 text-[#d97706] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-[#0d213f] font-semibold">{t('supTitle')}</div>
            <p className="text-sm text-[#334155]">{t('supBody')}</p>
          </div>
        </div>
        <Button asChild className="btn-amber shrink-0">
          <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
            {t('supButton')}
          </a>
        </Button>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const { t } = useLang();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 space-y-6">
        <GlassPanel className="p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3">
              <div className="eyebrow flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                {t('prBadge')}
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0d213f]">
                {t('prH1')}
              </h1>
              <p className="text-[#334155] max-w-2xl">
                {t('prHero')}
              </p>
            </div>

            <div className="flex gap-2">
              <Button asChild className="btn-amber">
                <Link href={ROUTES.register}>
                  {t('prCreate')} <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-outline-light">
                <Link href={ROUTES.login}>{t('prSignIn')}</Link>
              </Button>
            </div>
          </div>
        </GlassPanel>

        {/* Licence tiles */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 items-start">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-[#0d213f]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-semibold">REGS</span>
              <Badge className="ml-auto border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
                {t('prGlobal')}
              </Badge>
            </div>
            <p className="text-sm text-[#64748b] mt-2">{t('prRegsTile')}</p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-[#0d213f]"><Plane className="h-4 w-4" /><span className="font-semibold">M</span></div>
            <p className="text-sm text-[#64748b] mt-2">{t('prMTile')}</p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-[#0d213f]"><Radio className="h-4 w-4" /><span className="font-semibold">E</span></div>
            <p className="text-sm text-[#64748b] mt-2">{t('prETile')}</p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-[#0d213f]"><Wrench className="h-4 w-4" /><span className="font-semibold">S</span></div>
            <p className="text-sm text-[#64748b] mt-2">{t('prSTile')}</p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-[#0d213f]"><Wind className="h-4 w-4" /><span className="font-semibold">{t('hmBalloons')}</span></div>
            <p className="text-sm text-[#64748b] mt-2">{t('prBTile')}</p>
          </GlassCard>
        </div>

        {/* Plans — cartões compráveis: seleção NA página + botão Buy
            que carrega a seleção pra revisão de compra. */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
          <BuyPlanCard
            kind="licence"
            title={t('hmPlanLicence')}
            save={t('prSaveLicence')}
            subtitle={t('prSub99')}
            monthlyHint={t('prOrMonthly1199')}
            features={[
              t('prF1'),
              t('prF2'),
              t('prF3'),
              t('prF4'),
            ]}
          />
          <BuyPlanCard
            kind="bundle"
            title={t('hmPlanBundle')}
            save={t('prSaveBundle')}
            subtitle={t('prSub199')}
            monthlyHint={t('prOrMonthly2199')}
            highlight
            features={[
              t('prF5'),
              t('prF6'),
              t('prF7'),
              t('prF8'),
            ]}
          />
          <BuyPlanCard
            kind="regs"
            title={t('hmPlanRegs')}
            save={t('prSaveSmall')}
            subtitle={t('prSub39')}
            monthlyHint={t('prOrMonthly499')}
            features={[
              t('prF9'),
              t('prF10'),
              t('prF11'),
            ]}
          />
          <BuyPlanCard
            kind="balloons"
            title={t('hmPlanBalloons')}
            save={t('prSaveSmall')}
            subtitle={t('prSub39')}
            monthlyHint={t('prOrMonthly499')}
            features={[
              t('prF12'),
              t('prF2'),
              t('prF11'),
            ]}
          />
          <BuyPlanCard
            kind="logbook"
            title={t('hmPlanLogbook')}
            subtitle={t('prSubLogbook')}
            features={[
              t('prF13'),
              t('prF14'),
              t('prF15'),
            ]}
          />
          <Plan
            title={t('prFreeTitle')}
            price="C$0"
            subtitle={t('prSubFree')}
            features={[
              t('prF16'),
              t('prF17'),
              t('prF18'),
            ]}
            footer={
              <Button asChild variant="outline" className="btn-outline-light w-full">
                <Link href={ROUTES.register}>{t('prCreate')}</Link>
              </Button>
            }
          />
        </div>

        <p className="text-center text-sm font-medium text-[#b45309]">
          {t('foundingEndsNote')}
        </p>

        {/* FAA One (LIVE 30/nov/2026) — seção própria. Preços aprovados
            pelo Charles em 30/nov/2026 (âncora no mercado dos EUA, em
            CAD): prova avulsa é COMPRA ÚNICA (sem mensal — o cartão não
            mostra seletor de forma); o mensal mora só no pacote A&P. */}
        <div className="space-y-4 pt-2">
          <h2 className="text-xl font-extrabold tracking-tight text-[#0d213f]">
            {t('prFaaHeading')}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 items-start">
            <BuyPlanCard
              kind="faa-licence"
              title={t('hmPlanFaaLicence')}
              save={t('prSaveFaaLicence')}
              subtitle={t('prSub99')}
              features={[
                t('prFaaF1'),
                t('prFaaF2'),
                t('prFaaF3'),
                t('prFaaF4'),
              ]}
            />
            <BuyPlanCard
              kind="faa-bundle"
              title={t('hmPlanFaaBundle')}
              save={t('prSaveFaaBundle')}
              subtitle={t('prSub199')}
              monthlyHint={t('prOrMonthlyFaaBundle')}
              highlight
              features={[
                t('prFaaB1'),
                t('prFaaF1'),
                t('prFaaF2'),
                t('prFaaF4'),
              ]}
            />
          </div>
        </div>

        <GlassPanel className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="text-[#0d213f] font-semibold">{t('prWhyTitle')}</div>
              <p className="text-sm text-[#334155]">
                {t('prWhyBody')}
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-[#0d213f] font-semibold">{t('prRegsTitle')}</div>
              <p className="text-sm text-[#334155]">
                {t('prRegsBody')}
              </p>
            </div>
          </div>
        </GlassPanel>

        <SupportBlock />

        <div className="flex items-center justify-between text-sm text-[#64748b]">
          <Link className="hover:text-[#0d213f]" href={ROUTES.landing}>
            {t('prBack')}
          </Link>
          <div className="flex items-center gap-4">
            <Link className="hover:text-[#0d213f]" href={ROUTES.terms}>{t('prTerms')}</Link>
            <Link className="hover:text-[#0d213f]" href={ROUTES.privacy}>{t('prPrivacy')}</Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
