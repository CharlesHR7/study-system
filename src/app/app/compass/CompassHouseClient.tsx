'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Compass, Lock, BookOpen } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  COMPASS_HOUSE_AREAS,
  compassSubject,
  compassWorld,
  type CompassSubject,
} from '@/lib/compass';
import { MERIT_WORLD_NAME_KEYS } from '@/lib/merit';
import { ROUTES } from '@/lib/routes';
import {
  getStudentState,
  canAccessModuleFromState,
  type StudentState,
} from '@/lib/entitlementsClient';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Bússola da CASA (Charles, 30/nov/2026): o resumão por cima dos mundos.
// O conhecimento técnico é comum a todas as agências — só o nome muda —
// então a casa apresenta as QUATRO ÁREAS UNIVERSAIS e aponta pro
// conteúdo canônico que já existe nos mundos (nada duplicado, nada
// removido; os cartões por licença seguem onde estão). Regulamentação
// NÃO entra: cada agência tem suas regras, e os guias de REGS ficam
// dentro da licença AME.
export default function CompassHouseClient() {
  const { t } = useLang();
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

  // O MESMO selo de estado das páginas de mundo: amostra aberta /
  // disponível no passe / incluído no passe / em produção.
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
          {t('cpTitle')} — {t('cpHouseName')}
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">{t('cpHouseSubtitle')}</p>
      </div>

      {/* 1) A PROPOSTA DA CAMADA DA CASA */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpProposalTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#334155]">
          <p>{t('cpHouseIntro')}</p>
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

      {/* 2) AS QUATRO ÁREAS UNIVERSAIS — cada uma aponta pro guia
          canônico que já existe no mundo dono do assunto. */}
      <div>
        <h2 className="mb-3 text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('cpHouseAreasTitle')}
        </h2>
        <div className="space-y-6">
          {COMPASS_HOUSE_AREAS.map((area) => (
            <div key={area.key}>
              <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
                {area.aliases}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#64748b]">{t(area.introKey)}</p>
              <div className="mt-3 space-y-3">
                {area.links.map((link) => {
                  const world = compassWorld(link.world);
                  const subject = compassSubject(link.world, link.subject);
                  if (!world || !subject) return null;
                  const worldNameKey = MERIT_WORLD_NAME_KEYS[world.key];
                  return (
                    <Link
                      key={`${link.world}/${link.subject}`}
                      href={ROUTES.compassSubject(world.key, subject.key)}
                      className="block"
                    >
                      <Card className="rounded-[30px] border-[#d7dee8] bg-white transition-all hover:bg-[#f7f8fa] hover:shadow-md cursor-pointer">
                        <CardContent className="flex items-center gap-3 py-4">
                          <img
                            src={world.emblem}
                            alt=""
                            className="h-8 w-8 shrink-0 rounded-full object-contain"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-[#0d213f]">
                              {t('cpTitle')} — {t(subject.nameKey)}
                            </span>
                            {worldNameKey ? (
                              <span className="block truncate text-xs text-[#64748b]">
                                {t(worldNameKey)}
                              </span>
                            ) : null}
                          </span>
                          {link.deepDive ? (
                            <span className="rounded-full bg-[#eef1f5] px-2.5 py-0.5 text-[11px] font-bold text-[#0d213f]">
                              {t('cpDeepDive')}
                            </span>
                          ) : null}
                          {chip(subject)}
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-[#64748b]">{t('cpHouseRegsNote')}</p>
      </div>
    </div>
  );
}
