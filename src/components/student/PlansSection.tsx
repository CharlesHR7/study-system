'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import {
  clearStudentCache,
  getLicenseExperience,
  getStudentState,
  type StudentState,
} from '@/lib/entitlementsClient';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type LicenseId = 'regs' | 'm' | 'e' | 's' | 'balloons';
type PlanTier = 'basic' | 'standard' | 'premium';

// Preço fundador MENSAL exibido no botão (espelha os preços aprovados no
// Stripe; o valor cobrado é o do price ID configurado no servidor).
const MONTHLY_PRICE: Record<LicenseId, string> = {
  m: 'C$11.99',
  e: 'C$11.99',
  s: 'C$11.99',
  balloons: 'C$4.99',
  regs: 'C$4.99',
};

// Licence clicks land on the licence HOME menu everywhere (modules +
// logbook; the licence Study Hub is one tap deeper from there) — the same
// target the Study Hub cards use.
const LICENSE_HREF: Record<LicenseId, string> = {
  regs: ROUTES.regs,
  m: ROUTES.m,
  e: ROUTES.e,
  s: ROUTES.s,
  balloons: ROUTES.balloons,
};

const LICENSE_IDS: LicenseId[] = ['regs', 'm', 'e', 's', 'balloons'];

function PlanPill({ tier }: { tier: PlanTier }) {
  const label = tier.toUpperCase();
  const cls =
    tier === 'basic'
      ? 'border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]'
      : tier === 'standard'
        ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
        : 'border-amber-300 bg-amber-100 text-amber-800';

  return <Badge className={`rounded-full border ${cls}`}>{label}</Badge>;
}

function ChoosePlan({
  licenseId,
  onDone,
}: {
  licenseId: LicenseId;
  onDone: () => void;
}) {
  const { t } = useLang();
  const [tier, setTier] = useState<PlanTier>('basic');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(monthly = false) {
    setLoading(true);
    setErr(null);
    try {
      // BASIC is the free tier: selecting it is a plain plan choice.
      // Paid tiers go through Stripe checkout — premium is granted by the
      // webhook after payment, never by a client-side plan switch.
      if (tier === 'basic') {
        const res = await fetch('/api/entitlements/set-plan', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ licenseId, plan: 'basic' }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) {
          throw new Error(data?.message || data?.error || t('plSetPlanError'));
        }

        clearStudentCache();
        onDone();
        return;
      }

      // Mensal: mesma rota, com plan='monthly' (assinatura). Se o preço
      // mensal ainda não estiver configurado no servidor, a rota responde
      // erro e ele aparece abaixo — a página não quebra (padrão FamGate).
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          licence: licenseId,
          plan: monthly ? 'monthly' : 'one-time',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.url) {
        throw new Error(data?.error || t('plCheckoutError'));
      }
      window.location.href = data.url as string;
    } catch (e: any) {
      setErr(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3">
      <div className="mb-2 text-xs text-[#64748b]">{t('plChoosePlan')}</div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex gap-2">
          {(['basic', 'standard', 'premium'] as PlanTier[]).map((tierOption) => (
            <Button
              key={tierOption}
              type="button"
              size="sm"
              variant={tier === tierOption ? 'secondary' : 'outline'}
              className={
                tier === tierOption
                  ? 'border-[#d7dee8] bg-[#e6ebf1] text-[#0d213f] hover:bg-[#dbe3ec]'
                  : 'border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]'
              }
              onClick={() => setTier(tierOption)}
              disabled={loading}
            >
              {tierOption.toUpperCase()}
            </Button>
          ))}
        </div>

        <div className="flex-1" />

        <div className="flex gap-2">
          {tier !== 'basic' && (
            <Button
              size="sm"
              variant="outline"
              className="border-[#d97706] bg-white font-semibold text-[#b45309] hover:bg-[#fef3c7]"
              onClick={() => submit(true)}
              disabled={loading}
            >
              {t('stMonthly')} — {MONTHLY_PRICE[licenseId]}
              {t('stPerMonth')}
            </Button>
          )}

          <Button
            size="sm"
            className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            onClick={() => submit(false)}
            disabled={loading}
          >
            {loading ? t('plSaving') : t('plConfirm')}
          </Button>
        </div>
      </div>

      {!!err && <div className="mt-2 text-xs text-red-700">{err}</div>}
    </div>
  );
}

/**
 * "My plans" — the plan-management half of the former Student Area, folded
 * into the Study Hub so the app has a single door. Same commerce behaviour
 * as the old /app/student page (set-plan for basic, Stripe checkout for
 * paid tiers, one-time and monthly); only the location and the licence
 * click targets changed.
 */
export default function PlansSection() {
  const { t } = useLang();
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const licenses = useMemo(
    () =>
      LICENSE_IDS.map((id) => ({
        id,
        title:
          id === 'regs'
            ? `REGS (${t('prGlobal')})`
            : id === 'm'
              ? t('apMName')
              : id === 'e'
                ? t('apEName')
                : id === 's'
                  ? t('apSName')
                  : t('hmBalloons'),
        subtitle:
          id === 'regs'
            ? t('apRegsDesc')
            : id === 'm'
              ? t('apMDesc')
              : id === 'e'
                ? t('apEDesc')
                : id === 's'
                  ? t('apSDesc')
                  : t('apBDesc'),
        href: LICENSE_HREF[id],
      })),
    [t],
  );

  async function refresh(force = false) {
    setRefreshing(true);
    try {
      const s = await getStudentState({ force });
      setStudent(s);
    } finally {
      setRefreshing(false);
      setReady(true);
    }
  }

  useEffect(() => {
    refresh(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ownedCount = useMemo(() => {
    if (!student) return 0;
    // "Owned" = a paid (premium) pass. Every account carries basic
    // entitlement rows for all licences (the free tier), so counting rows
    // would tell a free user they own 5/5 licences.
    return licenses.filter(
      (l) => getLicenseExperience(student, l.id)?.plan === 'premium',
    ).length;
  }, [student, licenses]);

  return (
    <section id="plans" className="space-y-4 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm text-[#64748b]">{t('myPlans')}</div>
          <h2 className="text-2xl font-semibold text-[#0d213f]">
            {t('plHeading')}
          </h2>
          <p className="text-sm text-[#64748b]">{t('plSubtitle')}</p>
        </div>

        <Button
          variant="outline"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]"
          onClick={() => refresh(true)}
          disabled={!ready || refreshing}
        >
          {refreshing ? t('plRefreshing') : t('apRefresh')}
        </Button>
      </div>

      {/* While entitlements load, show a neutral skeleton — never render
          ownership / "Not owned" / "Locked" states before the data settles. */}
      {!ready ? (
        <div className="space-y-4" aria-busy="true">
          <Card className="rounded-[30px] border-[#d7dee8] bg-white">
            <CardContent className="px-5 py-4 text-sm text-[#64748b]">
              {t('plLoading')}
            </CardContent>
          </Card>
          {licenses.map((lic) => (
            <Card
              key={lic.id}
              className="rounded-[30px] border-[#d7dee8] bg-white"
            >
              <CardContent className="px-5 py-4">
                <div className="h-4 w-44 animate-pulse rounded bg-[#e6ebf1]" />
                <div className="mt-2 h-3 w-72 max-w-full animate-pulse rounded bg-[#eef1f5]" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !student ? (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
          <CardContent className="space-y-3 px-5 py-4 text-sm text-[#64748b]">
            <p>{t('plLoadError')}</p>
            <Button
              size="sm"
              className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
              onClick={() => refresh(true)}
              disabled={refreshing}
            >
              {refreshing ? t('plRefreshing') : t('plTryAgain')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="rounded-[30px] border-[#d7dee8] bg-white">
            <CardContent className="px-5 py-3 text-sm text-[#64748b]">
              {t('plOwnedLabel')}{' '}
              <span className="text-[#0d213f]">{ownedCount}</span> /{' '}
              {licenses.length}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            {licenses.map((lic) => {
              const exp = getLicenseExperience(student, lic.id);
              const owned = !!exp;
              const tier = (exp?.plan || 'basic') as PlanTier;

              // Safety: never let an undefined href crash the page
              const safeHref = lic.href || ROUTES.appHub;

              return (
                <Card
                  key={lic.id}
                  className="rounded-[30px] border-[#d7dee8] bg-white"
                >
                  <CardHeader className="px-5 pt-4 pb-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-[#0d213f]">
                          {lic.title}
                          {owned ? (
                            <PlanPill tier={tier} />
                          ) : (
                            <Badge className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] text-[#334155]">
                              {t('plNotOwned')}
                            </Badge>
                          )}
                        </CardTitle>

                        <div className="mt-1 text-sm text-[#64748b]">
                          {lic.subtitle}
                        </div>

                        {owned && (
                          <div className="mt-1 text-xs text-[#0d213f]/55">
                            {t('plFlashcards')}:{' '}
                            <span className="text-[#64748b]">
                              {exp.flashcards}
                            </span>{' '}
                            • {t('plPractice')}:{' '}
                            <span className="text-[#64748b]">
                              {exp.practice}
                            </span>{' '}
                            • {t('plTest')}:{' '}
                            <span className="text-[#64748b]">{exp.test}</span> •{' '}
                            {t('plLogbook')}:{' '}
                            <span className="text-[#64748b]">
                              {exp.logbook ? t('plYes') : t('plNo')}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* ✅ Important: if not owned, do NOT render <Link> */}
                      {owned ? (
                        <Button
                          asChild
                          size="sm"
                          className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                        >
                          <Link href={safeHref}>{t('apOpen')}</Link>
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="border border-[#d7dee8] bg-white text-[#64748b]"
                          disabled
                        >
                          {t('plLocked')}
                        </Button>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3 px-5 pb-4 pt-0">
                    {!owned ? (
                      <ChoosePlan
                        licenseId={lic.id}
                        onDone={() => refresh(true)}
                      />
                    ) : (
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Button
                          variant="outline"
                          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]"
                          onClick={() => refresh(true)}
                          disabled={refreshing}
                        >
                          {t('plRefreshStatus')}
                        </Button>

                        <Button
                          asChild
                          className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                        >
                          <Link href={safeHref}>{t('plGoToLicence')}</Link>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
