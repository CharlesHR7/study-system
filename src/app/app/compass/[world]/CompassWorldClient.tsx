'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Compass, Lock, BookOpen } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { compassWorld, type CompassSubject } from '@/lib/compass';
import { MERIT_WORLD_NAME_KEYS } from '@/lib/merit';
import { ROUTES } from '@/lib/routes';
import {
  getStudentState,
  canAccessModuleFromState,
  type StudentState,
} from '@/lib/entitlementsClient';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Bússola do mundo (Charles, 30/nov/2026): PRIMEIRO a proposta (o que é
// a Bússola + o princípio de que ela não substitui o original), DEPOIS o
// material (a lista de assuntos). Proposta e lista são visíveis a
// qualquer logado; o conteúdo de cada assunto segue o modelo de acesso
// (amostra aberta / passe da licença / em produção).
export default function CompassWorldClient({ worldKey }: { worldKey: string }) {
  const { t } = useLang();
  const world = compassWorld(worldKey);
  const [student, setStudent] = useState<StudentState | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState();
      if (alive) setStudent(s);
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (!world) return null;

  const nameKey = MERIT_WORLD_NAME_KEYS[world.key];
  const worldName = nameKey ? t(nameKey) : world.key;

  const chip = (s: CompassSubject) => {
    if (s.sample) {
      return (
        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
          {t('cpFreeSample')}
        </span>
      );
    }
    if (!s.content) {
      return (
        <span className="rounded-full bg-[#f7f8fa] border border-[#d7dee8] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b]">
          {t('cpInProduction')}
        </span>
      );
    }
    if (canAccessModuleFromState(student, s.gateKey)) {
      return (
        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
          {t('cpGuideAvailable')}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#f7f8fa] border border-[#d7dee8] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b]">
        <Lock className="h-3 w-3" />
        {t('cpInPass')}
      </span>
    );
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-[#0d213f]">
          <Compass className="h-6 w-6 text-[#d97706]" />
          {t('cpTitle')} — {worldName}
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">{t('cpSubtitle')}</p>
      </div>

      {/* 1) A PROPOSTA */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpProposalTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#334155]">
          <p>{t('cpProposal1')}</p>
        </CardContent>
      </Card>

      <Card className="rounded-[30px] border-amber-300 bg-amber-50">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base text-[#92400e]">
            <BookOpen className="h-4 w-4" />
            {t('cpPrincipleTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#78350f]">
          <p>{t('cpPrinciple')}</p>
        </CardContent>
      </Card>

      {/* 2) O MATERIAL — lista de assuntos deste mundo */}
      <div>
        <h2 className="mb-3 text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('cpSubjectsTitle')}
        </h2>
        <div className="space-y-3">
          {world.subjects.map((s) => (
            <Link
              key={s.key}
              href={ROUTES.compassSubject(world.key, s.key)}
              className="block"
            >
              <Card className="rounded-[30px] border-[#d7dee8] bg-white transition-all hover:bg-[#f7f8fa] hover:shadow-md cursor-pointer">
                <CardContent className="flex items-center gap-3 py-4">
                  <img
                    src={world.emblem}
                    alt=""
                    className="h-8 w-8 shrink-0 rounded-full object-contain"
                  />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[#0d213f]">
                    {t('cpTitle')} — {t(s.nameKey)}
                  </span>
                  {chip(s)}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
