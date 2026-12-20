'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, BookOpen, ArrowLeft } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { compassWorld, type CompassSubject } from '@/lib/compass';
import { MERIT_WORLD_NAME_KEYS } from '@/lib/merit';
import { ROUTES } from '@/lib/routes';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Bússola do mundo (Charles, 30/nov/2026): PRIMEIRO a proposta (o que é
// a Bússola + o princípio de que ela não substitui o original), DEPOIS o
// material (a lista de assuntos). Proposta, lista e conteúdo são
// visíveis a qualquer logado: a Bússola inteira é GRÁTIS pra qualquer
// conta (decisão final do Charles, 30/nov/2026 ~21:35). O único selo
// nas linhas é o de CONTEÚDO — "em produção" quando o guia ainda não
// existe; selo de acesso não existe mais.
export default function CompassWorldClient({ worldKey }: { worldKey: string }) {
  const { t } = useLang();
  const world = compassWorld(worldKey);

  if (!world) return null;

  const nameKey = MERIT_WORLD_NAME_KEYS[world.key];
  const worldName = nameKey ? t(nameKey) : world.key;

  const chip = (s: CompassSubject) => {
    if (!s.content) {
      return (
        <span className="rounded-full bg-[#f7f8fa] border border-[#d7dee8] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b]">
          {t('cpInProduction')}
        </span>
      );
    }
    return null;
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Voltar à casa da Bússola — o MESMO padrão das páginas
          editoriais: um link só, acima do título. */}
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.compass}>
            <ArrowLeft className="h-4 w-4" /> {t('cpBackToCompass')}
          </Link>
        </Button>
      </div>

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

      {/* Study Sheets desta licença (20/dez/2026): o passo 1 do
          método dentro de cada mundo — a casa das folhas filtra por
          licença; incluídas no passe desta licença ou no pack avulso. */}
      <Link href={ROUTES.compassSheets} className="block">
        <Card className="rounded-[30px] border-[#0d213f] bg-[#0d213f] transition-all hover:shadow-md cursor-pointer">
          <CardContent className="flex items-center gap-3 py-4">
            <BookOpen className="h-5 w-5 shrink-0 text-amber-400" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-white">
                Study Sheets — {t('cpSheetsTitle')}
              </span>
              <span className="block text-xs text-slate-300">{t('cpSheetsCardText')}</span>
            </span>
          </CardContent>
        </Card>
      </Link>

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
