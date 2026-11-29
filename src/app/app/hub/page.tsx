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
  User,
  RefreshCw,
  ShieldCheck,
  Users,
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
  hasModuleFromState,
  hasProductPremium,
  type StudentState,
} from '@/lib/entitlementsClient';
import { FAM_PRODUCT_KEY } from '@/lib/fam/a220';
import { ROUTES, type LicenseId } from '@/lib/routes';

type Item = {
  licenseId: LicenseId;
  name: string;
  desc: string;
  href: string;
  statusKeys: string[];
  badgeText?: string;
};

export default function StudyChooserPage() {
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const tips = useMemo(
    () => [
      'Bring pencil, eraser and a basic calculator to the exam.',
      'Read the full question first, then read ALL options.',
      'Eliminate the most incorrect answers before choosing.',
      'Study official Transport Canada references for deep understanding.',
      'Use flashcards for memory + practice mode for speed.',
    ],
    []
  );

  const items: Item[] = useMemo(
    () => [
      {
        licenseId: 'regs',
        name: 'REGS (Global)',
        desc: 'Unlock once → CARs + Standards (shared across licences).',
        href: ROUTES.regs,
        statusKeys: ['regs.core'],
        badgeText: 'Global',
      },
      {
        licenseId: 'm',
        name: 'M — Airplane & Helicopter',
        desc: 'Standard Practices, Airframe, Powerplant and Logbook',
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
        name: 'E — Avionics',
        desc: 'Standard Practices, Rating (Avionics) and Logbook',
        href: ROUTES.e,
        statusKeys: [
          'e.standard-practices',
          'e.rating-avionics',
          'e.logbook',
        ],
      },
      {
        licenseId: 's',
        name: 'S — Structures',
        desc: 'Standard Practices, Rating (Structures) and Logbook',
        href: ROUTES.s,
        statusKeys: [
          's.standard-practices',
          's.rating-structures',
          's.logbook',
        ],
      },
      {
        licenseId: 'balloons',
        name: 'Balloons',
        desc: 'BREGS and Logbook',
        href: ROUTES.balloons,
        statusKeys: ['balloons.bregs', 'balloons.logbook'],
      },
    ],
    []
  );

  async function refreshStudent() {
    try {
      setError(null);
      setRefreshing(true);
      const s = await getStudentState({ force: true });
      setStudent(s);
      setReady(true);
    } catch {
      setError('Failed to refresh student state');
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
        setError('Failed to load student state');
        setReady(true);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // Credits system is deprecated in the licence-first model.

  const calcStatus = (keys: string[]) => {
    if (!ready) return { unlocked: 0, total: keys.length };
    const unlocked = keys.filter(
      (k) => canAccessModuleFromState(student, k) || hasModuleFromState(student, k)
    ).length;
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
      {/* Top actions + status */}
      <div className="flex items-center justify-between">
        <div className="text-xs text-[#334155]">
          {ready ? (
            <>
              Plans are per licence. Manage access in <span className="text-[#0d213f]">Student Area</span>.
              {error ? <span className="ml-3 text-red-700">{error}</span> : null}
            </>
          ) : (
            'Loading…'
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
            Refresh
          </Button>

          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
          >
            <Link href={ROUTES.student} className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Student Area
            </Link>
          </Button>
        </div>
      </div>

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
                          Unlocked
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
                      Open
                    </div>
                  </CardFooter>

                  <CardContent className="pt-0 text-[12px] text-[#334155] space-y-2">
                    <p>
                      Some questions are inspired by real exam style. For best
                      results, always study the official Transport Canada
                      materials for deeper understanding.
                    </p>
                    <p>
                      Strategy: read the full question, read all options,
                      eliminate the most incorrect answers, then choose the best
                      remaining option.
                    </p>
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
            FAM One — Aircraft Familiarization
          </h2>
          <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
            Separate line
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
                  <span className="leading-tight">FAM One — Course Catalog</span>
                </span>

                {!ready ? (
                  <Badge className="border-[#d7dee8] bg-white text-[#0d213f]" variant="outline">
                    …
                  </Badge>
                ) : hasProductPremium(student, FAM_PRODUCT_KEY) ? (
                  <Badge
                    className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                    variant="secondary"
                  >
                    <Unlock className="h-3 w-3" />
                    Unlocked
                  </Badge>
                ) : (
                  <Badge className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
                    Free sample
                  </Badge>
                )}
              </CardTitle>

              <CardDescription className="text-xs text-[#0d213f]">
                Learn one aircraft at a time: short lessons + a test on the same engine.
                First course: Airbus A220 (Modules 0–1 free).
              </CardDescription>
            </CardHeader>

            <CardFooter className="pt-0">
              <div className="w-full rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm py-2 text-center">
                Open FAM One
              </div>
            </CardFooter>
          </Card>
        </Link>
      </div>

      {/* Hub One — community by aircraft (separate line) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
            Hub One — Community by Aircraft
          </h2>
          <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
            Community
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
                  <span className="leading-tight">Hub One — Faults &amp; Fixes</span>
                </span>
                <Badge
                  className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                  variant="secondary"
                >
                  Included with your account
                </Badge>
              </CardTitle>

              <CardDescription className="text-xs text-[#0d213f]">
                Real faults and how they were fixed, organized by aircraft. Validated
                solutions earn points and coupon credit.
              </CardDescription>
            </CardHeader>

            <CardFooter className="pt-0">
              <div className="w-full rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm py-2 text-center">
                Open Hub One
              </div>
            </CardFooter>
          </Card>
        </Link>
      </div>
    </div>
  );
}
