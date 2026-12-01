'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, BookOpen, Check, ArrowLeft, ArrowRight } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { compassSubject, compassWorld } from '@/lib/compass';
import { MERIT_WORLD_NAME_KEYS } from '@/lib/merit';
import { ROUTES } from '@/lib/routes';
import SafetyWireDiagram from '@/components/compass/SafetyWireDiagram';
import FlightControlsDiagram from '@/components/compass/FlightControlsDiagram';
import FourStrokeDiagram from '@/components/compass/FourStrokeDiagram';
import TurbineFlowDiagram from '@/components/compass/TurbineFlowDiagram';
import OleoCutawayDiagram from '@/components/compass/OleoCutawayDiagram';
import CarsHierarchyDiagram from '@/components/compass/CarsHierarchyDiagram';
import StandardsProcessDiagram from '@/components/compass/StandardsProcessDiagram';
import FiveStressesDiagram from '@/components/compass/FiveStressesDiagram';
import LoadPathDiagram from '@/components/compass/LoadPathDiagram';
import RivetedJointDiagram from '@/components/compass/RivetedJointDiagram';
import ElectricalDistributionDiagram from '@/components/compass/ElectricalDistributionDiagram';
import VoltageDropDiagram from '@/components/compass/VoltageDropDiagram';
import DataBusDiagram from '@/components/compass/DataBusDiagram';
import BalloonAnatomyDiagram from '@/components/compass/BalloonAnatomyDiagram';
import type { CompassIllustrationKind } from '@/lib/compass';

const ILLUSTRATIONS: Record<
  CompassIllustrationKind,
  React.ComponentType<{ className?: string }>
> = {
  'safety-wire': SafetyWireDiagram,
  'flight-controls': FlightControlsDiagram,
  'four-stroke': FourStrokeDiagram,
  'turbine-flow': TurbineFlowDiagram,
  'oleo-cutaway': OleoCutawayDiagram,
  'cars-hierarchy': CarsHierarchyDiagram,
  'standards-process': StandardsProcessDiagram,
  'five-stresses': FiveStressesDiagram,
  'load-path': LoadPathDiagram,
  'riveted-joint': RivetedJointDiagram,
  'electrical-distribution': ElectricalDistributionDiagram,
  'voltage-drop': VoltageDropDiagram,
  'data-bus': DataBusDiagram,
  'balloon-anatomy': BalloonAnatomyDiagram,
};

import { FAMILIES, minOneTimeFounding } from '@/lib/families';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Famílias de LICENÇA vivas pras escolhas do fim do guia — vêm do
// registro único (lib/families): só status 'live' com home própria.
// FAM One fica fora (é linha de cursos, não de licenças); quando o
// EASA virar 'live' e ganhar homeRoute, ele entra aqui sozinho.
const TEST_FAMILIES = FAMILIES.filter(
  (f) => f.id !== 'fam' && f.status === 'live' && !!f.homeRoute,
);

// Página de um assunto da Bússola (Charles, 30/nov/2026).
// Modelo de acesso (decisão FINAL dele, 30/nov/2026 ~21:35 —
// "Compass todo livre pra qualquer conta"): a Bússola INTEIRA é
// GRÁTIS para qualquer conta logada, em todos os mundos — REGS e
// Balloons incluídos. O conhecimento é global e livre; os passes
// vendem os bancos de questões e as provas. Isto SUPERSEDE os dois
// modelos anteriores (gate por licença de origem; depois "qualquer
// passe libera tudo") — não há gate, selo de acesso nem oferta nesta
// página. O funil é o cartão de fechamento do guia ("Quer testar
// seus conhecimentos?"), que fica como está.
//   - sem conteúdo ainda → estado honesto "em produção" (não há
//     conteúdo pra mostrar; é estado de conteúdo, não trava).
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

  // Conteúdo do guia — formato fixo da Bússola. Aberto a qualquer
  // conta logada (modelo livre, decisão final de 30/nov/2026).
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {header}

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
          {(content.illustrations ??
            (content.illustration
              ? [
                  {
                    kind: content.illustration,
                    caption: content.illustrationCaption ?? '',
                  },
                ]
              : [])
          ).map((ill, i) => {
            const Diagram = ILLUSTRATIONS[ill.kind];
            return (
              <figure key={i} className="pt-2">
                <Diagram className="w-full rounded-2xl border border-[#d7dee8]" />
                {ill.caption && (
                  <figcaption className="mt-2 text-xs text-[#64748b]">
                    {ill.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
          {content.photos && content.photos.length > 0 && (
            <div className="space-y-3 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#d97706]">
                {t('cpPhotos')}
              </p>
              {content.photos.map((photo, i) => (
                <figure key={i}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full rounded-2xl border border-[#d7dee8]"
                    loading="lazy"
                  />
                  <figcaption className="mt-2 text-xs text-[#64748b]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {content.topicMap && content.topicMap.length > 0 && (
        <Card className="rounded-[30px] border-[#d7dee8] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-[#0d213f]">{t('cpTopicMap')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {content.topicMap.map((entry, i) => (
              <div key={i}>
                <p className="text-sm font-semibold text-[#0d213f]">{entry.topic}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                  {entry.summary}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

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

      {/* Fechamento do guia (Charles, 30/nov): uma PERGUNTA e as
          escolhas por agência — o conhecimento é o mesmo em todo
          lugar, o que muda é a prova. Cada escolha leva à home da
          família: quem tem o passe vai direto estudar; quem não tem
          encontra lá o cartão de desbloqueio da família. NENHUM
          checkout aqui, e nenhum destino único de licença de origem.
          Como a Bússola é livre pra qualquer conta (decisão final de
          30/nov/2026), este bloco é O funil de todo guia: o
          conhecimento é grátis, a prova é o produto. */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpTestTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed text-[#334155]">{t('cpTestLine')}</p>
          <div className="space-y-3">
            {TEST_FAMILIES.map((f) => {
              // "A partir de" fundador da família — a MESMA conta do
              // /pricing (minOneTimeFounding sobre o registro), pra o
              // leitor escolher já sabendo o preço, sem descobrir
              // depois do clique.
              const from = minOneTimeFounding(f);
              return (
                <Link key={f.id} href={f.homeRoute!} className="block">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 transition-all hover:bg-[#f7f8fa] hover:shadow-md">
                    <img
                      src={f.emblem}
                      alt=""
                      className="h-8 w-8 shrink-0 rounded-full object-contain"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#0d213f]">
                        {f.name}
                      </span>
                      {from ? (
                        <span className="block truncate text-xs text-[#64748b]">
                          {t('pvPassesFrom').replace('{price}', from)}
                        </span>
                      ) : null}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#64748b]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
