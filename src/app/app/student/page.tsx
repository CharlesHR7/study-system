'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import {
  clearStudentCache,
  getLicenseExperience,
  getStudentState,
  hasLicenseFromState,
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

const LICENSES: {
  id: LicenseId;
  title: string;
  subtitle: string;
  href: string;
}[] = [
  {
    id: 'regs',
    title: 'REGS (Global)',
    subtitle: 'Unlock once → CARs + Standards (shared across licences).',
    href: ROUTES.regs, // ✅ TC-like route key
  },
  {
    id: 'm',
    title: 'M — Airplane & Helicopter',
    subtitle: 'Standard Practices, Airframe, Powerplant and Logbook.',
    href: ROUTES.mHub, // ✅ TC-like route key
  },
  {
    id: 'e',
    title: 'E — Avionics',
    subtitle: 'Standard Practices, Rating (Avionics) and Logbook.',
    href: ROUTES.eHub, // ✅ TC-like route key
  },
  {
    id: 's',
    title: 'S — Structures',
    subtitle: 'Standard Practices, Rating (Structures) and Logbook.',
    href: ROUTES.sHub, // ✅ TC-like route key
  },
  {
    id: 'balloons',
    title: 'Balloons',
    subtitle: 'BREGS and Logbook.',
    href: ROUTES.balloonsHub, // ✅ TC-like route key
  },
];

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
          throw new Error(data?.message || data?.error || 'Failed to set plan');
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
        throw new Error(data?.error || 'Checkout is not available yet');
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
      <div className="mb-2 text-xs text-[#64748b]">
        Choose plan
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex gap-2">
          {(['basic', 'standard', 'premium'] as PlanTier[]).map((t) => (
            <Button
              key={t}
              type="button"
              size="sm"
              variant={tier === t ? 'secondary' : 'outline'}
              className={
                tier === t
                  ? 'border-[#d7dee8] bg-[#e6ebf1] text-[#0d213f] hover:bg-[#dbe3ec]'
                  : 'border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]'
              }
              onClick={() => setTier(t)}
              disabled={loading}
            >
              {t.toUpperCase()}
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
            {loading ? 'Saving…' : 'Confirm'}
          </Button>
        </div>
      </div>

      {!!err && <div className="mt-2 text-xs text-red-700">{err}</div>}
    </div>
  );
}

export default function StudentPage() {
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);
  const [refreshing, setRefreshing] = useState(false);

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
    return LICENSES.filter(
      (l) => getLicenseExperience(student, l.id)?.plan === 'premium',
    ).length;
  }, [student]);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm text-[#64748b]">Student Area</div>
            <h1 className="text-2xl font-semibold text-[#0d213f]">
              Your licences & plans
            </h1>
            <p className="text-sm text-[#64748b]">
              AME ONE sells access per licence (Transport Canada mindset). Pick a
              plan per licence.
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]"
              onClick={() => refresh(true)}
              disabled={!ready || refreshing}
            >
              {refreshing ? 'Refreshing…' : 'Refresh'}
            </Button>

            <Button
              asChild
              className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              <Link href={ROUTES.appHub}>Open Hub</Link>
            </Button>
          </div>
        </div>

        {/* While entitlements load, show a neutral skeleton — never render
            ownership / "Not owned" / "Locked" states before the data settles. */}
        {!ready ? (
          <div className="space-y-4" aria-busy="true">
            <Card className="rounded-[30px] border-[#d7dee8] bg-white">
              <CardContent className="px-5 py-4 text-sm text-[#64748b]">
                Loading your licences…
              </CardContent>
            </Card>
            {LICENSES.map((lic) => (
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
              <p>We could not load your licences. Check your connection and try again.</p>
              <Button
                size="sm"
                className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                onClick={() => refresh(true)}
                disabled={refreshing}
              >
                {refreshing ? 'Refreshing…' : 'Try again'}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
          <CardContent className="px-5 py-3 text-sm text-[#64748b]">
            Owned licences:{' '}
            <span className="text-[#0d213f]">{ownedCount}</span> / {LICENSES.length}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4">
          {LICENSES.map((lic) => {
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
                            Not owned
                          </Badge>
                        )}
                      </CardTitle>

                      <div className="mt-1 text-sm text-[#64748b]">
                        {lic.subtitle}
                      </div>

                      {owned && (
                        <div className="mt-1 text-xs text-[#0d213f]/55">
                          Flashcards:{' '}
                          <span className="text-[#64748b]">
                            {exp.flashcards}
                          </span>{' '}
                          • Practice:{' '}
                          <span className="text-[#64748b]">{exp.practice}</span>{' '}
                          • Test:{' '}
                          <span className="text-[#64748b]">{exp.test}</span> •
                          Logbook:{' '}
                          <span className="text-[#64748b]">
                            {exp.logbook ? 'yes' : 'no'}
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
                        <Link href={safeHref}>Open</Link>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="border border-[#d7dee8] bg-white text-[#64748b]"
                        disabled
                      >
                        Locked
                      </Button>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 px-5 pb-4 pt-0">
                  {!owned ? (
                    <ChoosePlan licenseId={lic.id} onDone={() => refresh(true)} />
                  ) : (
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <Button
                        variant="outline"
                        className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#f7f8fa]"
                        onClick={() => refresh(true)}
                        disabled={refreshing}
                      >
                        Refresh status
                      </Button>

                      <Button
                        asChild
                        className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                      >
                        <Link href={safeHref}>Go to licence</Link>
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
    </div>
  );
}
