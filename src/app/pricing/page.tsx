'use client';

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
}: {
  title: string;
  price: string;
  regularPrice?: string;
  save?: string;
  subtitle: string;
  monthly?: string;
  features: string[];
  highlight?: boolean;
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

        {/* Plans */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
          <Plan
            title={t('hmPlanLicence')}
            price="C$98.40"
            regularPrice="C$128.20"
            save={t('prSaveLicence')}
            subtitle={t('prSub99')}
            monthly={t('prOrMonthly1199')}
            features={[
              t('prF1'),
              t('prF2'),
              t('prF3'),
              t('prF4'),
            ]}
          />
          <Plan
            title={t('hmPlanBundle')}
            price="C$198.40"
            regularPrice="C$248.20"
            save={t('prSaveBundle')}
            subtitle={t('prSub199')}
            monthly={t('prOrMonthly2199')}
            highlight
            features={[
              t('prF5'),
              t('prF6'),
              t('prF7'),
              t('prF8'),
            ]}
          />
          <Plan
            title={t('hmPlanRegs')}
            price="C$38.20"
            regularPrice="C$48.40"
            save={t('prSaveSmall')}
            subtitle={t('prSub39')}
            monthly={t('prOrMonthly499')}
            features={[
              t('prF9'),
              t('prF10'),
              t('prF11'),
            ]}
          />
          <Plan
            title={t('hmPlanBalloons')}
            price="C$38.20"
            regularPrice="C$48.40"
            save={t('prSaveSmall')}
            subtitle={t('prSub39')}
            monthly={t('prOrMonthly499')}
            features={[
              t('prF12'),
              t('prF2'),
              t('prF11'),
            ]}
          />
          <Plan
            title={t('hmPlanLogbook')}
            price={`C$48.20 ${t('prPerYear')}`}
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
          />
        </div>

        <p className="text-center text-sm font-medium text-[#b45309]">
          {t('foundingEndsNote')}
        </p>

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
