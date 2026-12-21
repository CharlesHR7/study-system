'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award } from 'lucide-react';

import {
  COURSE_TIERS,
  COURSE_TIER_NAME_KEYS,
  courseMedalCourse,
  type CourseTier,
} from '@/lib/courseMedals';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { CourseMedalPin } from '@/components/fam/CourseMedalPin';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type MyMedals = {
  course: string;
  tiersHeld: CourseTier[];
  bestPct: number;
  bestTier: CourseTier | null;
  totalAttempts: number;
}[];

/**
 * Vitrine de Medalhas de Curso da Minha Conta (K-17): secção própria,
 * distinta das Medalhas de Mérito das licenças. Por curso, os QUATRO
 * escalões — os ganhos a cores, os que faltam apagados: a coleção
 * mostra a subida inteira (acumulação: um escalão superior concede
 * todos os inferiores) e o caminho que falta. Dados de servidor via
 * /api/course-medals/me — fail-soft.
 */
export default function CourseMedalsCard() {
  const { t } = useLang();
  const [medals, setMedals] = useState<MyMedals>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/course-medals/me', { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (alive && j?.ok) setMedals(j.medals ?? []);
      } catch {
        /* fail-soft: vitrine vazia */
      } finally {
        if (alive) setLoaded(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 font-display font-extrabold tracking-tight text-[#0b1e3a]">
          <Award className="h-5 w-5 text-[#b8860b]" />
          {t('cmMyMedalsTitle')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!loaded ? (
          <p className="text-sm text-[#64748b]">…</p>
        ) : medals.length === 0 ? (
          <p className="text-sm text-[#64748b]">{t('cmNoMedalsYet')}</p>
        ) : (
          medals.map((m) => {
            const reg = courseMedalCourse(m.course);
            if (!reg) return null;
            const held = new Set(m.tiersHeld);
            return (
              <div key={m.course} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0b1e3a]">{t(reg.nameKey)}</p>
                  <p className="text-xs text-[#64748b]">
                    {t('cmMedalBestLabel')} {m.bestPct}% ·{' '}
                    {m.totalAttempts === 1
                      ? t('cmAttemptOneWord')
                      : t('cmAttemptsWord').replace('{count}', String(m.totalAttempts))}
                  </p>
                </div>
                <div className="flex flex-wrap items-end gap-4">
                  {COURSE_TIERS.map((tier) => (
                    <div key={tier} className="flex flex-col items-center gap-1">
                      <CourseMedalPin
                        tier={tier}
                        label={reg.shortLabel}
                        size="sm"
                        dim={!held.has(tier)}
                      />
                      <span className="text-[11px] font-semibold text-[#0b1e3a]">
                        {t(COURSE_TIER_NAME_KEYS[tier])}
                      </span>
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a] hover:bg-[#e6ebf1]"
                >
                  <Link href={ROUTES.famCourseSub(m.course, 'mural')}>{t('cmSeeMural')}</Link>
                </Button>
              </div>
            );
          })
        )}
        <p className="border-t border-[#e6ebf1] pt-3 text-xs text-[#64748b]">
          {t('cmBoundaryShort')}
        </p>
      </CardContent>
    </Card>
  );
}
