'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, Lock } from 'lucide-react';

import type { FamCourse } from '@/lib/fam/courses';
import { useFamCourseComplete } from '@/lib/fam/completion';
import {
  COURSE_TIERS,
  COURSE_TIER_NAME_KEYS,
  courseMedalCourse,
  type CourseStanding,
  type CourseTier,
} from '@/lib/courseMedals';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { useFamAccess } from '@/components/fam/FamGate';
import { CourseMedalPin } from '@/components/fam/CourseMedalPin';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type StatusResponse = {
  status: {
    tiersHeld: CourseTier[];
    standing: {
      bestPct: number;
      bestTier: CourseTier | null;
      attemptsToBest: number;
      totalAttempts: number;
    } | null;
    retryAt: string | null;
    hasOpenSession: boolean;
  };
  board: { top: CourseStanding[]; recent: CourseStanding[] };
};

function formatWhen(iso: string, lang: string): string {
  try {
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/**
 * Cartão "Medalhas de Curso — a Prova Final" da página do curso
 * (K-17, Fase 1 = montra no HF1): os dois degraus legíveis desde o
 * primeiro dia (conclusão ≥70% · medalhas por escalão), a coleção do
 * próprio aluno, o estado da próxima tentativa e o quadro compacto
 * (Top 5 + recentes) que puxa pro Mural. Dados de servidor via
 * /api/fam/<slug>/final/status — fail-soft (sem tabelas, estado vazio).
 */
export default function FinalTestCard({ course }: { course: FamCourse }) {
  const { t, lang } = useLang();
  const reg = courseMedalCourse(course.slug);
  const { ready, premium } = useFamAccess(course);
  const courseComplete = useFamCourseComplete(course);
  const [data, setData] = useState<StatusResponse | null>(null);

  useEffect(() => {
    if (!reg) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/fam/${course.slug}/final/status`, {
          cache: 'no-store',
        });
        const j = await res.json().catch(() => null);
        if (alive && j?.ok) setData({ status: j.status, board: j.board });
      } catch {
        /* fail-soft */
      }
    })();
    return () => {
      alive = false;
    };
  }, [course.slug, reg]);

  if (!reg) return null;

  const st = data?.status;
  const cooldownActive = st?.retryAt ? new Date(st.retryAt).getTime() > Date.now() : false;
  const held = new Set(st?.tiersHeld ?? []);

  return (
    <Card className="rounded-[20px] border-[#f59e0b] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="px-5 pb-2 pt-5">
        <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
          <Award className="h-5 w-5 text-[#b45309]" />
          {t('cmCardTitle')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-5 pb-5 text-sm text-[#334155]">
        <p>{t('cmCardDesc')}</p>

        <div className="flex flex-wrap items-end gap-4">
          {COURSE_TIERS.map((tier) => (
            <div key={tier} className="flex flex-col items-center gap-1">
              <CourseMedalPin tier={tier} label={reg.shortLabel} dim={!held.has(tier)} />
              <span className="text-xs font-semibold text-[#0b1e3a]">
                {t(COURSE_TIER_NAME_KEYS[tier])}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs font-medium text-[#64748b]">{t('cmTierLine')}</p>

        <ul className="space-y-1 text-[13px]">
          <li className={courseComplete ? 'font-medium text-[#15803d]' : ''}>
            {courseComplete ? '✓ ' : '• '}
            {t('cmStep1')}
          </li>
          <li>{'• '}{t('cmStep2')}</li>
        </ul>

        {st?.standing?.bestTier ? (
          <p className="font-medium text-[#0b1e3a]">
            {t('cmYourBest').replace('{score}', String(st.standing.bestPct))} ·{' '}
            {st.standing.totalAttempts === 1
              ? t('cmAttemptOneWord')
              : t('cmAttemptsWord').replace('{count}', String(st.standing.totalAttempts))}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          {!ready ? null : !premium ? (
            <p className="inline-flex items-center gap-1.5 font-medium text-[#92400e]">
              <Lock className="h-3.5 w-3.5" /> {t('cmLockedAccess')}
            </p>
          ) : cooldownActive ? (
            <p className="font-medium text-[#92400e]">
              {t('cmCooldown').replace('{when}', formatWhen(st!.retryAt!, lang))}
            </p>
          ) : !courseComplete ? (
            <p className="inline-flex items-center gap-1.5 font-medium text-[#92400e]">
              <Lock className="h-3.5 w-3.5" /> {t('cmLockedComplete')}
            </p>
          ) : (
            <Button
              asChild
              className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
            >
              <Link href={ROUTES.famCourseSub(course.slug, 'final')}>
                {st?.hasOpenSession ? t('cmResumeFinal') : t('cmStartFinal')}
              </Link>
            </Button>
          )}
          <Button
            asChild
            variant="outline"
            className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]"
          >
            <Link href={ROUTES.famCourseSub(course.slug, 'mural')}>{t('cmSeeMural')}</Link>
          </Button>
        </div>

        {data && data.board.top.length > 0 ? (
          <div className="grid gap-4 border-t border-[#e6ebf1] pt-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                {t('cmMuralTopTitle')}
              </p>
              <ol className="space-y-1.5">
                {data.board.top.map((r, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px]">
                    <span className="w-5 text-right font-bold text-[#64748b]">{i + 1}</span>
                    <span className="min-w-0 flex-1 truncate font-medium text-[#0b1e3a]">
                      {r.displayName || r.username}
                      {r.isMe ? ' ★' : ''}
                    </span>
                    <span>{t(COURSE_TIER_NAME_KEYS[r.bestTier])}</span>
                    <span className="font-display font-extrabold text-[#0b1e3a]">{r.bestPct}%</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                {t('cmMuralRecentTitle')}
              </p>
              <ul className="space-y-1.5">
                {data.board.recent.map((r, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px]">
                    <span className="min-w-0 flex-1 truncate font-medium text-[#0b1e3a]">
                      {r.displayName || r.username}
                      {r.isMe ? ' ★' : ''}
                    </span>
                    <span>{t(COURSE_TIER_NAME_KEYS[r.bestTier])}</span>
                    <span className="font-display font-extrabold text-[#0b1e3a]">{r.bestPct}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        <p className="border-t border-[#e6ebf1] pt-3 text-xs text-[#64748b]">
          {t('cmBoundaryShort')} {t(reg.boundaryKey)}
        </p>
      </CardContent>
    </Card>
  );
}
