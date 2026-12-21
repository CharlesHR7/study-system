'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Crown } from 'lucide-react';

import {
  COURSE_TIER_NAME_KEYS,
  courseMedalCourse,
  type CourseStanding,
} from '@/lib/courseMedals';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { CourseMedalPin, CourseTierChip } from '@/components/fam/CourseMedalPin';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Board = {
  top: CourseStanding[];
  recent: CourseStanding[];
  me: (CourseStanding & { hidden: boolean }) | null;
};

function formatDate(iso: string, lang: string): string {
  try {
    return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en', {
      dateStyle: 'medium',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

/**
 * O Mural do curso (K-17): a parede de honra interna — quem aprovou
 * na Prova Final, ordenado por escalão → nota → tentativas → data.
 * O nº de tentativas aparece ao lado da nota: é a moeda de
 * credibilidade do ranking. Fecha sempre com a regra e a fronteira.
 */
export default function MuralClient({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const reg = courseMedalCourse(slug)!;
  const [board, setBoard] = useState<Board | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/fam/${slug}/mural`, { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (alive && j?.ok) setBoard(j.board as Board);
      } catch {
        /* fail-soft: quadro vazio */
      } finally {
        if (alive) setLoaded(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [slug]);

  const courseName = t(reg.nameKey);
  const champion = board?.top[0] ?? null;

  const attemptsText = (r: CourseStanding) =>
    r.attemptsToBest === 1
      ? t('cmInAttemptOne')
      : t('cmInAttempts').replace('{count}', String(r.attemptsToBest));

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-8">
      <div>
        <Link
          href={ROUTES.famCourse(slug)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" /> {t('cmBackToCourse')}
        </Link>
        <h1 className="mt-2 font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">
          {t('cmMuralTitle').replace('{course}', courseName)}
        </h1>
        <p className="mt-1 text-sm text-[#334155]">{t('cmMuralSubtitle')}</p>
      </div>

      {!loaded ? (
        <p className="text-sm text-[#64748b]">…</p>
      ) : !board || board.top.length === 0 ? (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="px-5 py-6 text-sm text-[#334155]">
            {t('cmMuralEmpty')}
          </CardContent>
        </Card>
      ) : (
        <>
          {champion && (
            <Card className="rounded-[20px] border-[#f59e0b] bg-[#fffdf7] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
              <CardContent className="flex items-center gap-4 px-5 py-5">
                <CourseMedalPin tier={champion.bestTier} label={reg.shortLabel} size="lg" />
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#92400e]">
                    <Crown className="h-3.5 w-3.5" /> {t('cmMuralChampion')}
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#0b1e3a]">
                    {champion.displayName || champion.username}
                    {champion.isMe ? ' ★' : ''}
                  </p>
                  <p className="text-sm text-[#334155]">
                    {t(COURSE_TIER_NAME_KEYS[champion.bestTier])} · {champion.bestPct}% ·{' '}
                    {attemptsText(champion)} · {formatDate(champion.bestAt, lang)}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{t('cmMuralTopTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <ol className="divide-y divide-[#eef1f5]">
                {board.top.map((r, i) => (
                  <li
                    key={`${r.displayName || r.username}-${i}`}
                    className={`flex items-center gap-3 py-2.5 text-sm ${
                      r.isMe ? 'font-semibold text-[#0b1e3a]' : 'text-[#334155]'
                    }`}
                  >
                    <span className="w-7 shrink-0 text-right font-display font-extrabold text-[#64748b]">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {r.displayName || r.username}
                      {r.isMe ? ' ★' : ''}
                    </span>
                    <CourseTierChip
                      tier={r.bestTier}
                      label={reg.shortLabel}
                      tierName={t(COURSE_TIER_NAME_KEYS[r.bestTier])}
                    />
                    <span className="w-14 shrink-0 text-right font-display font-extrabold text-[#0b1e3a]">
                      {r.bestPct}%
                    </span>
                    <span className="hidden w-36 shrink-0 text-right text-xs text-[#64748b] sm:block">
                      {attemptsText(r)}
                    </span>
                    <span className="hidden w-28 shrink-0 text-right text-xs text-[#64748b] md:block">
                      {formatDate(r.bestAt, lang)}
                    </span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{t('cmMuralRecentTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <ul className="flex flex-wrap gap-2">
                {board.recent.map((r, i) => (
                  <li
                    key={`${r.displayName || r.username}-${i}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1.5 text-xs text-[#334155]"
                  >
                    <span className="font-semibold text-[#0b1e3a]">{r.displayName || r.username}</span>
                    <span>
                      {t(COURSE_TIER_NAME_KEYS[r.bestTier])} · {r.bestPct}%
                    </span>
                    <span className="text-[#64748b]">{formatDate(r.bestAt, lang)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </>
      )}

      <div className="space-y-2 text-xs text-[#64748b]">
        <p>{t('cmMuralRules')}</p>
        <p>{t('cmBoundaryShort')}</p>
        <p>{t(reg.boundaryKey)}</p>
      </div>
    </div>
  );
}
