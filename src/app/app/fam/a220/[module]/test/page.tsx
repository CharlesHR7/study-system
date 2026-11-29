'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import AdvancedEngine, {
  type DeckSection,
  type RawQuestion,
} from '@/components/study/AdvancedEngine';
import FamGate from '@/components/fam/FamGate';

import { getFamModule, parseFamModuleParam } from '@/lib/fam/a220';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FamTestPage() {
  const { t } = useLang();
  const params = useParams<{ module: string }>();
  const num = parseFamModuleParam(String(params?.module ?? ''));
  const mod = num === null ? undefined : getFamModule(num);

  // Questions come from /api/fam/a220/questions (session + entitlement
  // checked on the server) — the bank no longer ships in the client bundle.
  const [questions, setQuestions] = useState<RawQuestion[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!mod) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/fam/a220/questions?module=${mod.id}`);
        const data = await res.json().catch(() => null);
        if (alive && res.ok && data?.ok) setQuestions(data.questions as RawQuestion[]);
        else if (alive) setLoadError(true);
      } catch {
        if (alive) setLoadError(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [mod]);

  const sections: DeckSection[] = useMemo(() => {
    if (!mod || !questions) return [];
    return [
      {
        id: `fam-a220-m${mod.id}`,
        title: `${t('fmModule')} ${mod.id} — ${mod.title}`,
        shortTitle: mod.id,
        subtitle: 'FAM One · Airbus A220 Familiarization',
        topics: mod.lessons
          .filter((l) => l.toLowerCase().startsWith('lesson'))
          .map((l) => l.replace(/^Lesson\s+[\d.]+\s+—\s+/, '')),
        weight: 1,
        questions,
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mod, questions, t]);

  if (!mod) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">{t('fmModuleNotFound')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-[#334155]">
            <p>{t('fmModuleNotExist')}</p>
            <Button
              asChild
              className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
            >
              <Link href={ROUTES.famA220}>{t('fmBackToCourse')}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const title = `${t('fmModule')} ${mod.num} — ${mod.title}`;

  return (
    <FamGate moduleNum={mod.num} moduleTitle={mod.title}>
      {questions ? (
        <AdvancedEngine
          moduleId={`fam-a220-m${mod.id}`}
          moduleTitle={title}
          moduleDescription={`${t('fmTestDescA')} ${mod.id}${t('fmTestDescB')}`}
          sections={sections}
          backHref={ROUTES.famA220}
          enableCredits={false}
          examCost={0}
          defaultTestQuestionCount={questions.length}
        />
      ) : loadError ? (
        <div className="p-4 md:p-8 space-y-3">
          <p className="text-sm text-[#334155]">
            The questions could not be loaded. Please check your connection
            and try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56]"
          >
            Reload
          </button>
        </div>
      ) : (
        <div className="p-4 md:p-8 text-sm text-[#334155]">Loading…</div>
      )}
    </FamGate>
  );
}
