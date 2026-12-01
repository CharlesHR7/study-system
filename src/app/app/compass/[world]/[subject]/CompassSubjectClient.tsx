'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Compass, Lock, BookOpen, Check, ArrowLeft } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { compassSubject, compassWorld } from '@/lib/compass';
import { MERIT_WORLD_NAME_KEYS } from '@/lib/merit';
import { ROUTES, licenceUnlockHref } from '@/lib/routes';
import {
  getStudentState,
  canAccessModuleFromState,
  type StudentState,
} from '@/lib/entitlementsClient';
import SafetyWireDiagram from '@/components/compass/SafetyWireDiagram';
import FlightControlsDiagram from '@/components/compass/FlightControlsDiagram';
import FourStrokeDiagram from '@/components/compass/FourStrokeDiagram';
import CarsHierarchyDiagram from '@/components/compass/CarsHierarchyDiagram';
import FiveStressesDiagram from '@/components/compass/FiveStressesDiagram';
import RivetedJointDiagram from '@/components/compass/RivetedJointDiagram';
import ElectricalDistributionDiagram from '@/components/compass/ElectricalDistributionDiagram';
import DataBusDiagram from '@/components/compass/DataBusDiagram';
import BalloonAnatomyDiagram from '@/components/compass/BalloonAnatomyDiagram';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Página de um assunto da Bússola (Charles, 30/nov/2026).
// Modelo de acesso (decisão dele, 30/nov):
//   - sem conteúdo ainda → estado honesto "em produção" (visível a
//     qualquer logado; não há conteúdo pra travar);
//   - amostra (sample) → conteúdo aberto a qualquer logado;
//   - demais conteúdos → gate do passe da licença, pela MESMA checagem
//     dos módulos de estudo (canAccessModuleFromState no gateKey).
//     Travado mostra o gate (o que é + como destravar) — NUNCA o conteúdo.
export default function CompassSubjectClient({
  worldKey,
  subjectKey,
}: {
  worldKey: string;
  subjectKey: string;
}) {
  const { t, lang } = useLang();
  const world = compassWorld(worldKey);
  const subject = compassSubject(worldKey, subjectKey);
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  const needsGate = !!subject?.content && !subject.sample;

  useEffect(() => {
    if (!needsGate) {
      setReady(true);
      return;
    }
    let alive = true;
    (async () => {
      try {
        const s = await getStudentState({ force: true });
        if (alive) setStudent(s);
      } finally {
        if (alive) setReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [needsGate]);

  if (!world || !subject) return null;

  const nameKey = MERIT_WORLD_NAME_KEYS[world.key];
  const worldName = nameKey ? t(nameKey) : world.key;
  const title = `${t('cpTitle')} — ${t(subject.nameKey)}`;
  const backHref = ROUTES.compassWorld(world.key);

  const header = (
    <div>
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748b] hover:text-[#0d213f]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('cpBackToCompass')}
      </Link>
      <h1 className="mt-2 flex items-center gap-2 text-2xl font-semibold text-[#0d213f]">
        <Compass className="h-6 w-6 text-[#d97706]" />
        {title}
      </h1>
      <p className="mt-1 text-sm text-[#64748b]">{worldName}</p>
    </div>
  );

  // Sem conteúdo ainda: estado honesto, sem fingir material.
  if (!subject.content) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        {header}
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-[#0d213f]">
              {t('cpInProductionTitle')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#334155]">
            <p>{t('cpInProductionBody')}</p>
            <Button
              asChild
              variant="outline"
              className="border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
            >
              <Link href={ROUTES.library}>{t('cpOpenLibrary')}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const content = subject.content[lang] ?? subject.content.en;
  const unlocked = subject.sample || canAccessModuleFromState(student, subject.gateKey);

  if (needsGate && !ready) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        {header}
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
          <CardContent className="py-6 text-sm text-[#64748b]">{t('cpLoading')}</CardContent>
        </Card>
      </div>
    );
  }

  // Travado pelo passe: mostra o gate (o que é + como destravar), no
  // mesmo padrão do EntitlementGuard — o conteúdo NÃO é renderizado.
  if (!unlocked) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        {header}
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-[#0d213f]">
              <Lock className="h-4 w-4 text-[#64748b]" />
              {t('cpGateTitle').replace('{world}', worldName)}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#334155]">
            <p>{t('cpGateBody').replaceAll('{world}', worldName)}</p>
            {/* Esqueleto, estágio 2 (design 6.3): recurso premium-only
                se apresenta como linha com cadeado + LINK DE TEXTO pro
                cartão de desbloqueio da licença — sem botão de venda. */}
            <p>
              <Link
                href={licenceUnlockHref(subject.gateKey.split('.')[0])}
                className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
              >
                {t('ucGateUnlock').replace('{name}', worldName)}
              </Link>
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                asChild
                variant="outline"
                className="border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
              >
                <Link href={backHref}>{t('cpBackToCompass')}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Conteúdo do guia — formato fixo da Bússola.
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {header}

      {subject.sample && (
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          {t('cpSampleNote')}
        </span>
      )}

      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpWhatIs')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-[#334155]">
          <p>{content.whatIs}</p>
        </CardContent>
      </Card>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpWhatFor')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-[#334155]">
          <p>{content.whatFor}</p>
        </CardContent>
      </Card>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpHowWorks')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-[#334155]">
          {content.howWorks.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {content.illustration && (
            <figure className="pt-2">
              {content.illustration === 'safety-wire' && (
                <SafetyWireDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'flight-controls' && (
                <FlightControlsDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'four-stroke' && (
                <FourStrokeDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'cars-hierarchy' && (
                <CarsHierarchyDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'five-stresses' && (
                <FiveStressesDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'riveted-joint' && (
                <RivetedJointDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'electrical-distribution' && (
                <ElectricalDistributionDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'data-bus' && (
                <DataBusDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustration === 'balloon-anatomy' && (
                <BalloonAnatomyDiagram className="w-full rounded-2xl border border-[#d7dee8]" />
              )}
              {content.illustrationCaption && (
                <figcaption className="mt-2 text-xs text-[#64748b]">
                  {content.illustrationCaption}
                </figcaption>
              )}
            </figure>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpKeyPoints')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {content.keyPoints.map((k, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed text-[#334155]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" />
                <span>{k}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Leia o original — o bloco que fecha toda Bússola: a fonte
          oficial é a leitura obrigatória; a Bússola é o mapa. */}
      <Card className="rounded-[30px] border-amber-300 bg-amber-50">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base text-[#92400e]">
            <BookOpen className="h-4 w-4" />
            {t('cpReadOriginal')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed text-[#78350f]">
          <p>{content.readOriginal}</p>
          <Button
            asChild
            className="border border-[#92400e] bg-[#92400e] text-white hover:bg-[#78350f]"
          >
            <Link href={ROUTES.library}>{t('cpOpenLibrary')}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
