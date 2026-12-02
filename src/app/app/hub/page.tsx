'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Plane,
  Radio,
  Hammer,
  Wind,
  Lock,
  Unlock,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

import TickerTips from '@/components/TickerTips';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  CardContent,
} from '@/components/ui/card';

import {
  canAccessModuleFromState,
  getStudentState,
  hasProductPremium,
  type StudentState,
} from '@/lib/entitlementsClient';
import { FAM_COURSES } from '@/lib/fam/courses';
import { useLang } from '@/lib/i18n';
import { ROUTES, type LicenseId } from '@/lib/routes';

type Item = {
  licenseId: LicenseId;
  name: string;
  desc: string;
  href: string;
  statusKeys: string[];
  badgeText?: string;
};

type FoundQuestion = {
  qid: string;
  examCode?: string;
  topicTitle?: string;
  question: string;
};

type FindResult =
  | { status: 'loading' }
  | { status: 'ok'; q: FoundQuestion }
  | { status: 'notfound' | 'locked' | 'error' };

export default function StudyChooserPage() {
  const { t, lang } = useLang();

  // Legado: "Meus Planos" morava no fim desta página (âncora #plans) e
  // mudou pra dentro de Minha Conta em 29/nov/2026. Links antigos pra
  // /app/hub#plans (favoritos, e-mails) caem direto na casa nova.
  useEffect(() => {
    if (window.location.hash === '#plans') {
      window.location.replace(ROUTES.plans);
    }
  }, []);

  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // "Find a Question (by ID)" on the /app home pushes /app/hub?find=<id>.
  // Consume the param here: look the ID up through the existing
  // session + entitlement-gated /api/question-by-id endpoint and surface
  // the found question at the top of the hub.
  const [findId, setFindId] = useState<string | null>(null);
  const [findResult, setFindResult] = useState<FindResult | null>(null);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('find');
    if (!id) return;

    let alive = true;
    setFindId(id);
    setFindResult({ status: 'loading' });

    (async () => {
      try {
        const res = await fetch(
          `/api/question-by-id?id=${encodeURIComponent(id)}`,
          { cache: 'no-store' },
        );
        if (!alive) return;
        if (res.status === 404) {
          setFindResult({ status: 'notfound' });
        } else if (res.status === 403) {
          setFindResult({ status: 'locked' });
        } else if (!res.ok) {
          setFindResult({ status: 'error' });
        } else {
          const data = await res.json().catch(() => null);
          if (data?.ok && data.question) {
            setFindResult({ status: 'ok', q: data.question as FoundQuestion });
          } else {
            setFindResult({ status: 'error' });
          }
        }
      } catch {
        if (alive) setFindResult({ status: 'error' });
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  function dismissFind() {
    setFindId(null);
    setFindResult(null);
    // Strip ?find= so a refresh does not re-run the lookup.
    window.history.replaceState(null, '', ROUTES.appHub);
  }

  const tips = useMemo(
    () => [t('apTip1'), t('apTip2'), t('apTip3'), t('apTip4'), t('apTip5')],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang]
  );

  const items: Item[] = useMemo(
    () => [
      {
        licenseId: 'regs',
        name: `REGS (${t('prGlobal')})`,
        desc: t('apRegsDesc'),
        href: `${ROUTES.regs}?from=hub`,
        statusKeys: ['regs.core'],
        badgeText: t('prGlobal'),
      },
      {
        licenseId: 'm',
        name: t('apMName'),
        desc: t('apMDesc'),
        href: ROUTES.m,
        statusKeys: [
          'm.standard-practices',
          'm.airframe',
          'm.powerplant',
          'm.logbook',
        ],
      },
      {
        licenseId: 'e',
        name: t('apEName'),
        desc: t('apEDesc'),
        href: ROUTES.e,
        statusKeys: [
          'e.standard-practices',
          'e.rating-avionics',
          'e.logbook',
        ],
      },
      {
        licenseId: 's',
        name: t('apSName'),
        desc: t('apSDesc'),
        href: ROUTES.s,
        statusKeys: [
          's.standard-practices',
          's.rating-structures',
          's.logbook',
        ],
      },
      {
        licenseId: 'balloons',
        name: t('hmBalloons'),
        desc: t('apBDesc'),
        href: ROUTES.balloons,
        statusKeys: ['balloons.bregs', 'balloons.logbook'],
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang]
  );

  async function refreshStudent() {
    try {
      setError(null);
      setRefreshing(true);
      const s = await getStudentState({ force: true });
      setStudent(s);
      setReady(true);
    } catch {
      setError(t('apRefreshError'));
      setReady(true);
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const s = await getStudentState();
        if (!alive) return;
        setStudent(s);
        setReady(true);
      } catch {
        if (!alive) return;
        setError(t('apLoadError'));
        setReady(true);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // Access comes ONLY from the licence-plan map (single source of truth).
  const calcStatus = (keys: string[]) => {
    if (!ready) return { unlocked: 0, total: keys.length };
    const unlocked = keys.filter((k) => canAccessModuleFromState(student, k)).length;
    return { unlocked, total: keys.length };
  };

  const iconFor = (licenseId: LicenseId) => {
    if (licenseId === 'regs') return ShieldCheck;
    if (licenseId === 'm') return Plane;
    if (licenseId === 'e') return Radio;
    if (licenseId === 's') return Hammer;
    return Wind;
  };

  return (
    <div className="space-y-6">
      {/* Top actions + status — this bar keeps only the page's own
          Refresh action and any load error (one button per destination
          per screen; "My Plans" lives inside My Account). */}
      <div className="flex items-center justify-between">
        <div className="text-xs text-[#334155]">
          {ready ? (
            error ? (
              <span className="text-red-700">{error}</span>
            ) : null
          ) : (
            t('fbLoading')
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={refreshStudent}
            variant="outline"
            size="sm"
            className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
            disabled={!ready || refreshing}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`}
            />
            {t('apRefresh')}
          </Button>
        </div>
      </div>

      {/* Find a Question (by ID) result — consumes ?find= from the home */}
      {findId && findResult ? (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between gap-2 text-sm text-[#0d213f]">
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                {t('fbQuestionId')}:{' '}
                <span className="font-mono">{findId}</span>
              </span>
              <button
                type="button"
                onClick={dismissFind}
                aria-label="Dismiss"
                className="rounded-full p-1 text-[#64748b] hover:bg-[#f7f8fa] hover:text-[#0d213f]"
              >
                <X className="h-4 w-4" />
              </button>
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-sm text-[#334155]">
            {findResult.status === 'loading' ? (
              <p>{t('fqSearching')}</p>
            ) : findResult.status === 'ok' ? (
              <>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
                  <Badge
                    className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                    variant="secondary"
                  >
                    {t('fqFound')}
                  </Badge>
                  {findResult.q.examCode ? (
                    <span>{findResult.q.examCode}</span>
                  ) : null}
                  {findResult.q.topicTitle ? (
                    <span>• {findResult.q.topicTitle}</span>
                  ) : null}
                </div>

                <p className="text-[#0d213f]">{findResult.q.question}</p>

                <Button
                  asChild
                  size="sm"
                  className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                >
                  <Link
                    href={`/question/${encodeURIComponent(findResult.q.qid)}`}
                  >
                    {t('fqOpen')}
                  </Link>
                </Button>
              </>
            ) : findResult.status === 'notfound' ? (
              <p>{t('fqNotFound')}</p>
            ) : findResult.status === 'locked' ? (
              <>
                <p>{t('fqLocked')}</p>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
                >
                  <Link href={ROUTES.plans}>{t('myPlans')}</Link>
                </Button>
              </>
            ) : (
              <p>{t('fqError')}</p>
            )}
          </CardContent>
        </Card>
      ) : null}

      {/* Ticker */}
      <div className="rounded-[22px] border border-[#d7dee8] bg-white backdrop-blur-md p-2 shadow-sm">
        <TickerTips tips={tips} />
      </div>

      {/* Licence cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((it) => {
          const { unlocked, total } = calcStatus(it.statusKeys);
          const allUnlocked = ready && unlocked === total;

          const Icon = iconFor(it.licenseId);

          return (
            <Link key={it.href} href={it.href} className="block">
              <Card
                className="
                  relative h-full cursor-pointer overflow-hidden rounded-[30px]
                  border-[#d7dee8] bg-white backdrop-blur-md
                  transition-all hover:bg-[#e6ebf1] hover:shadow-md
                "
              >
                {/* Stronger readability overlay inside each card */}
                <div className="absolute inset-0 bg-[radial-gradient(700px_320px_at_20%_10%,rgba(255,255,255,0.07),transparent_60%)] pointer-events-none" />

                <div className="relative">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between gap-2 text-sm text-[#0d213f]">
                      <span className="flex items-center gap-2">
                        <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                          <Icon className="h-4 w-4 text-[#0d213f]" />
                        </span>
                        <span className="leading-tight">{it.name}</span>
                      </span>

                      {!ready ? (
                        <Badge
                          className="border-[#d7dee8] bg-white text-[#0d213f]"
                          variant="outline"
                        >
                          …
                        </Badge>
                      ) : allUnlocked ? (
                        <Badge
                          className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                          variant="secondary"
                        >
                          <Unlock className="h-3 w-3" />
                          {t('apUnlocked')}
                        </Badge>
                      ) : (
                        <Badge
                          className="gap-1 border-[#d7dee8] bg-white text-[#0d213f]"
                          variant="outline"
                        >
                          <Lock className="h-3 w-3" />
                          {unlocked}/{total}
                        </Badge>
                      )}
                    </CardTitle>

                    <CardDescription className="text-xs text-[#0d213f]">
                      {it.desc}
                    </CardDescription>
                  </CardHeader>

                  {it.badgeText ? (
                    <div className="px-6 -mt-1">
                      <Badge
                        className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]"
                        variant="outline"
                      >
                        {it.badgeText}
                      </Badge>
                    </div>
                  ) : null}

                  <CardFooter className="pt-0">
                    {/* Button is visual; Link already wraps the card */}
                    <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                      {t('apOpen')}
                    </div>
                  </CardFooter>

                  <CardContent className="pt-0 text-[12px] text-[#334155] space-y-2">
                    <p>{t('apCardNote1')}</p>
                    <p>{t('apCardNote2')}</p>
                  </CardContent>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* FAM One — separate product line (aircraft familiarization) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
            {t('apFamHeading')}
          </h2>
          <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
            {t('apSeparateLine')}
          </Badge>
        </div>

        <Link href={ROUTES.fam} className="block">
          <Card className="relative h-full cursor-pointer overflow-hidden rounded-[30px] border-[#f59e0b] bg-white backdrop-blur-md transition-all hover:bg-[#fef3c7]/40 hover:shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between gap-2 text-sm text-[#0d213f]">
                <span className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                    <Plane className="h-4 w-4 text-white" />
                  </span>
                  <span className="leading-tight">{t('apFamCatalog')}</span>
                </span>

                {!ready ? (
                  <Badge className="border-[#d7dee8] bg-white text-[#0d213f]" variant="outline">
                    …
                  </Badge>
                ) : FAM_COURSES.some((c) => hasProductPremium(student, c.product)) ? (
                  <Badge
                    className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                    variant="secondary"
                  >
                    <Unlock className="h-3 w-3" />
                    {t('apUnlocked')}
                  </Badge>
                ) : (
                  <Badge className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
                    {t('apFreeSample')}
                  </Badge>
                )}
              </CardTitle>

              <CardDescription className="text-xs text-[#0d213f]">
                {t('apFamCardDesc')}
              </CardDescription>
            </CardHeader>

            <CardFooter className="pt-0">
              <div className="w-full rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm py-2 text-center">
                {t('apOpenFam')}
              </div>
            </CardFooter>
          </Card>
        </Link>
      </div>

      {/* Hub One — community by aircraft (separate line) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
            {t('hbCommunityTitle')}
          </h2>
          <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
            {t('apCommunity')}
          </Badge>
        </div>

        <Link href={ROUTES.hubOne} className="block">
          <Card className="relative h-full cursor-pointer overflow-hidden rounded-[30px] border-[#d7dee8] bg-white backdrop-blur-md transition-all hover:bg-[#f7f8fa] hover:shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between gap-2 text-sm text-[#0d213f]">
                <span className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                    <Users className="h-4 w-4 text-white" />
                  </span>
                  <span className="leading-tight">{t('apHubCardTitle')}</span>
                </span>
                <Badge
                  className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                  variant="secondary"
                >
                  {t('apHubIncluded')}
                </Badge>
              </CardTitle>

              <CardDescription className="text-xs text-[#0d213f]">
                {t('apHubCardDesc')}
              </CardDescription>
            </CardHeader>

            <CardFooter className="pt-0">
              <div className="w-full rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm py-2 text-center">
                {t('apOpenHub')}
              </div>
            </CardFooter>
          </Card>
        </Link>
      </div>

      {/* "Meus Planos" NÃO mora mais aqui: mudou pra dentro de Minha
          Conta (/app/account#plans) em 29/nov/2026 — esta página é só
          as portas de estudo. Links antigos com #plans são tratados
          no efeito no topo do componente. */}
    </div>
  );
}
