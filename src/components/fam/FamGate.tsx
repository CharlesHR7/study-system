// src/components/fam/FamGate.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Lock, Unlock, ArrowLeft } from 'lucide-react';

import {
  getStudentState,
  hasProductPremium,
  type StudentState,
} from '@/lib/entitlementsClient';
import { FAM_COURSE, FAM_PRODUCT_KEY, isFamModuleFree } from '@/lib/fam/a220';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/** Loads the student snapshot and derives FAM One (fam-a220) access. */
export function useFamAccess() {
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const s = await getStudentState({ force: true });
        if (!alive) return;
        setStudent(s);
      } finally {
        if (!alive) return;
        setReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const premium = hasProductPremium(student, FAM_PRODUCT_KEY);

  return {
    ready,
    student,
    premium,
    canAccessModule: (num: number) => isFamModuleFree(num) || premium,
  };
}

function LockedCard({ title, moduleNum }: { title: string; moduleNum: number }) {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  async function buy() {
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licence: FAM_PRODUCT_KEY }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.url) {
        window.location.href = data.url as string;
        return;
      }
      // Preço/checkout ainda não configurado (Stripe live vem depois):
      // degrada sem quebrar a página.
      setNote(
        'Checkout opens soon — FAM One sales are not live yet. Modules 0 and 1 stay fully open as your free sample.',
      );
    } catch {
      setNote(
        'Checkout opens soon — FAM One sales are not live yet. Modules 0 and 1 stay fully open as your free sample.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="p-4 md:p-8">
      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#0d213f]">
            <Lock className="h-5 w-5" />
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3 text-sm text-[#334155]">
          <p>
            Module {moduleNum} is part of the full <strong>FAM One — A220 Familiarization</strong>{' '}
            course. Modules 0 and 1 are free for everyone; the full course unlocks every module,
            lesson and test.
          </p>

          <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3 space-y-1">
            <div className="text-sm text-[#0d213f]">
              <strong>{FAM_COURSE.price}</strong> one-time · Founding price{' '}
              <strong>{FAM_COURSE.foundingPrice}</strong>
            </div>
            <div className="text-xs text-[#64748b]">
              {FAM_COURSE.moduleCount} modules · {FAM_COURSE.lessonCount} lessons ·{' '}
              {FAM_COURSE.questionCount} questions · yours to keep, no subscription.
            </div>
          </div>

          {note ? (
            <div className="rounded-2xl border border-[#f59e0b] bg-[#fef3c7] p-3 text-xs text-[#92400e]">
              {note}
            </div>
          ) : null}

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              onClick={buy}
              disabled={busy}
              className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              <Unlock className="h-4 w-4 mr-2" />
              {busy ? 'Opening checkout…' : `Unlock the full course — ${FAM_COURSE.price}`}
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
            >
              <Link href={ROUTES.famA220}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to the course
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function FamGate({
  moduleNum,
  title,
  children,
}: {
  moduleNum: number;
  title: string;
  children: React.ReactNode;
}) {
  const { ready, canAccessModule } = useFamAccess();

  if (isFamModuleFree(moduleNum)) return <>{children}</>;

  if (!ready) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          </CardHeader>
          <CardContent className="text-[#334155] text-sm">Loading…</CardContent>
        </Card>
      </div>
    );
  }

  if (!canAccessModule(moduleNum)) {
    return <LockedCard title={title} moduleNum={moduleNum} />;
  }

  return <>{children}</>;
}
