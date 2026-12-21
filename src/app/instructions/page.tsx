import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import {
  Info,
  BookOpen,
  ClipboardList,
  Coins,
  NotebookPen,
  Trophy,
  HelpCircle,
  Navigation,
  ArrowLeft,
  CheckCircle2,
  Mail,
  MessagesSquare,
  Users,
  Newspaper,
  DoorOpen,
  Plane,
  Calculator,
  Ruler,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { getSessionUser } from '@/lib/serverAuth';
import { T } from '@/lib/i18n';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#64748b]" />
      <span className="text-sm text-[#334155]">{children}</span>
    </li>
  );
}

// Metadata da Fase 1 (decisão 6, 16/dez/2026): título/descrição
// próprios + canonical; sem hreflang (a língua é preferência do
// cliente sobre o mesmo URL).
export const metadata: Metadata = {
  title: 'How to Use Hangar 101',
  description:
    'How Hangar 101 works: the demo and the passes, study modes, full exams, medals and the ranking, the logbook, FAM One familiarization, Continuing Training, English for Mechanics, Math for Mechanics and Metrology for Mechanics — the complete guide to the house.',
  alternates: { canonical: '/instructions' },
};

export default async function InstructionsPage() {
  // Retorno consciente da sessão: logado → Lobby; deslogado → Home (landing).
  const user = await getSessionUser();
  const backHref = user ? ROUTES.appHome : ROUTES.landing;

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader signedIn={!!user} />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={backHref}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              <T k={user ? 'libBack' : 'pgBackHome'} />
            </Link>
          </Button>

          <div className="section-tag">
            <T k="insTag" />
          </div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <Info className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">
                <T k="insEyebrow" />
              </div>
              <h1 className="page-title">
                <T k="insTitle" />
              </h1>
              <p className="page-intro">
                <T k="insIntro" />
              </p>
            </div>
          </div>
        </div>

        {/* OVERVIEW + CREDITS */}
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                <T k="insOverviewT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="insOverviewD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2">
                <Bullet>
                  <T k="insOverview1" />
                </Bullet>
                <Bullet>
                  <T k="insOverview2" />
                </Bullet>
                <Bullet>
                  <T k="insOverview3" />
                </Bullet>
              </ul>
            </CardContent>
          </Card>

          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Coins className="h-5 w-5" />
                <T k="insCreditsT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="insCreditsD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insNoCredits" />
                </div>
                <ul className="mt-2 space-y-2">
                  <Bullet>
                    <T k="insNoCredits1" />
                  </Bullet>
                  <Bullet>
                    <T k="insNoCredits2" />
                  </Bullet>
                  <Bullet>
                    <T k="insNoCredits3" />
                  </Bullet>
                </ul>
              </div>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insMayCredits" />
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  <T k="insMayP" />
                </p>
                <p className="mt-2 text-sm text-[#334155]">
                  <T k="insBalanceP" />
                </p>
                <p className="mt-2 text-sm text-[#334155]">
                  <T k="insFamP" />
                </p>
                <p className="mt-2 text-sm text-[#334155]">
                  <T k="insFamAtr" />
                </p>
                <p className="mt-2 text-sm text-[#334155]">
                  <T k="insFamB737" />
                </p>
                <p className="mt-2 text-sm text-[#334155]">
                  <T k="insTrainingInsp1" />
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* STUDY / PRACTICE / TEST */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              <T k="insModesT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insModesD" />
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insStudy" />
              </div>
              <p className="text-sm text-[#334155] mt-1">
                <T k="insStudyP" />
              </p>
            </div>

            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insPractice" />
              </div>
              <p className="text-sm text-[#334155] mt-1">
                <T k="insPracticeP" />
              </p>
            </div>

            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insTest" />
              </div>
              <p className="text-sm text-[#334155] mt-1">
                <T k="insTestP" />
              </p>
            </div>
          </CardContent>
        </Card>

        {/* EASA ONE — secção própria do lançamento (12/dez/2026):
            texto aprovado pelo proprietário nesse dia (rascunho em
            ~/workspace/hangar101/instrucoes-easa-one-draft-2026-12-12.md),
            publicado no flip da família para 'live'. Os módulos abrem
            progressivamente; os preços são os aprovados a 12/dez/2026. */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <Plane className="h-5 w-5" />
              <T k="insEasaT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insEasaD" />
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-[#334155]">
              <T k="insEasa1" />
            </p>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insEasaOpenT" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insEasaOpenP" />
                </p>
              </div>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insEasaPriceT" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insEasaPriceP" />
                </p>
              </div>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insEasaFormatT" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insEasaFormatP" />
                </p>
              </div>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insEasaLangT" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insEasaLangP" />
                </p>
              </div>
            </div>

            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insEasaCertT" />
              </div>
              <p className="text-sm text-[#334155] mt-1">
                <T k="insEasaCertP" />
              </p>
            </div>
          </CardContent>
        </Card>

        {/* MATH FOR MECHANICS — secção própria do lançamento
            (20/dez/2026, Charles): método Hangar (passos pequenos, mãozinha a sumir, aprender sozinho), domínio 6/7 sozinho,
            revisão, imprimir, preços/acesso (Math avulso, bundle
            Licença M + Math C$14,90/mês sem Inglês, bundle completo
            C$16,90/mês) e o aviso de que o bundle Licença M +
            Inglês (C$14,90/mês) não inclui o Math. Texto nas 4
            línguas (insMath*). */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              <T k="insMathT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insMathD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insMath1" />
              </Bullet>
              <Bullet>
                <T k="insMath2" />
              </Bullet>
              <Bullet>
                <T k="insMath3" />
              </Bullet>
              <Bullet>
                <T k="insMath4" />
              </Bullet>
              <Bullet>
                <T k="insMath5" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* METROLOGY FOR MECHANICS — secção própria do lançamento
            (20/dez/2026, Charles): brief da ferramenta, método
            Hangar refinado, domínio 6/7 sozinho em 2 dias, revisão,
            imprimir, preço/acesso (avulso C$39,90/12 meses, add-on
            sobre qualquer bundle; bundles mensais não incluem
            Metrology). Texto nas 4 línguas (insMetrology*). */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <Ruler className="h-5 w-5" />
              <T k="insMetrologyT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insMetrologyD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insMetrology1" />
              </Bullet>
              <Bullet>
                <T k="insMetrology2" />
              </Bullet>
              <Bullet>
                <T k="insMetrology3" />
              </Bullet>
              <Bullet>
                <T k="insMetrology4" />
              </Bullet>
              <Bullet>
                <T k="insMetrology5" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* STUDY SHEETS — secção própria do lançamento (20/dez/2026,
            Charles: "produzir tudo, um único deploy"): as 79 folhas
            Compass promovidas — caso real, nota que ensina na ordem da
            apostila, pegadinhas classificadas, fixação e SRS; incluídas
            no passe de cada licença (packs avulsos fora de venda desde
            21/dez/2026, sem vestígios);
            sem folhas grátis desde 21/dez/2026 (a amostra é a demo).
            Texto nas 4 línguas (insStudySheets*). */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <T k="insStudySheetsT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insStudySheetsD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insStudySheets1" />
              </Bullet>
              <Bullet>
                <T k="insStudySheets2" />
              </Bullet>
              <Bullet>
                <T k="insStudySheets3" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* O CURSO — folhas de estudo (a Bússola como nome/marca foi
            aposentada por ordem do dono, 21/dez/2026: as folhas são o
            curso de cada matéria; textos insCompass* renomeados para a
            linguagem do curso nas 4 línguas) */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <NotebookPen className="h-5 w-5" />
              <T k="insCompassT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insCompassD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insCompass1" />
              </Bullet>
              <Bullet>
                <T k="insCompass2" />
              </Bullet>
              <Bullet>
                <T k="insCompass3" />
              </Bullet>
              <Bullet>
                <T k="insCompass4" />
              </Bullet>
              {/* AV-12 (Missão 4): declaração honesta da fase EN-only das
                  fichas — o mesmo texto exacto (cpSheetsNote) das páginas
                  do Compass, nas 3 línguas da interface. NOTA (regra da
                  casa, 2/dez/2026): esta frase nova na página /instructions
                  reflecte comportamento que JÁ existia (fichas EN-only
                  desde 1/dez/2026); o texto foi proposto/aprovado no âmbito
                  da Missão 4 — ver registo. */}
              <Bullet>
                <T k="cpSheetsNote" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* FORUM — DÚVIDAS & RESPOSTAS */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <MessagesSquare className="h-5 w-5" />
              <T k="insForumT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insForumD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insForum1" />
              </Bullet>
              <Bullet>
                <T k="insForum2" />
              </Bullet>
              <Bullet>
                <T k="insForum3" />
              </Bullet>
              <Bullet>
                <T k="insForum4" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* HUB ONE — AD-05 (Missão 4): secção própria que faltava;
            o Hub só era mencionado de passagem no Overview e por
            contraste na secção do Fórum. Texto conferido contra o
            comportamento actual (pontos/vouches, pins, fila). */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <Users className="h-5 w-5" />
              <T k="insHubT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insHubD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insHub1" />
              </Bullet>
              <Bullet>
                <T k="insHub2" />
              </Bullet>
              <Bullet>
                <T k="insHub3" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* SALAS DA COMUNIDADE — Etapa B (5/dez/2026): bloco novo
            aprovado pelo proprietário (docs/etapa-b/instructions-hub-block.md,
            parte A), junto à secção do Hub One. */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <DoorOpen className="h-5 w-5" />
              <T k="insRoomsT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insRoomsD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insRooms1" />
              </Bullet>
              <Bullet>
                <T k="insRooms2" />
              </Bullet>
              <Bullet>
                <T k="insRooms3" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* NEWS / HISTORY / LIBRARY — AD-05 (Missão 4): a faixa
            editorial do Lobby não tinha secção nem menção
            navegacional nesta página. */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <Newspaper className="h-5 w-5" />
              <T k="insEdT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insEdD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insEd1" />
              </Bullet>
              <Bullet>
                <T k="insEd2" />
              </Bullet>
              <Bullet>
                <T k="insEd3" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* LOGBOOK + SIGNATURE */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              <T k="insLogT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insLogD" />
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-sm text-[#334155]">
              <T k="insLogIntro" />
            </p>

            {/* What it is */}
            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insLogIs" />
              </div>
              <ul className="mt-2 space-y-2">
                <Bullet>
                  <T k="insLogIs1" />
                </Bullet>
                <Bullet>
                  <T k="insLogIs2" />
                </Bullet>
                <Bullet>
                  <T k="insLogIs3" />
                </Bullet>
              </ul>
            </div>

            {/* What it is not */}
            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insLogIsNot" />
              </div>
              <ul className="mt-2 space-y-2">
                <Bullet>
                  <T k="insLogIsNot1" />
                </Bullet>
                <Bullet>
                  <T k="insLogIsNot2" />
                </Bullet>
                <Bullet>
                  <T k="insLogIsNot3" />
                </Bullet>
              </ul>
            </div>

            {/* Navigation */}
            <div className="inset-panel">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insLogNav" />
              </div>
              <ul className="mt-2 space-y-2">
                <Bullet>
                  <T k="insLogNav1" />
                </Bullet>
                <Bullet>
                  <T k="insLogNav2" />
                </Bullet>
                <Bullet>
                  <T k="insLogNav3" />
                </Bullet>
                <Bullet>
                  <T k="insLogNav4" />
                </Bullet>
              </ul>
            </div>

            {/* Signature by email */}
            <div className="inset-panel">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0d213f]">
                <Mail className="h-4 w-4" />
                <T k="insLogSig" />
              </div>

              <p className="mt-2 text-sm text-[#334155]">
                <T k="insLogSigP" />
              </p>

              <ul className="mt-2 space-y-2">
                <Bullet>
                  <T k="insLogSig0" />
                </Bullet>
                <Bullet>
                  <T k="insLogSig1" />
                </Bullet>
                <Bullet>
                  <T k="insLogSig2" />
                </Bullet>
                <Bullet>
                  <T k="insLogSig3" />
                </Bullet>
                <Bullet>
                  <T k="insLogSig4" />
                </Bullet>
              </ul>

              <p className="mt-3 text-sm text-[#334155]"><T k="insLogSigLocal" /></p>

              <div className="mt-3 callout-amber">
                <p className="text-sm text-[#0d213f]">
                  <b><T k="insImportant" /></b>{' '}
                  <T k="insLogSigNote" />
                </p>
              </div>
            </div>

            {/* Responsibility */}
            <div className="callout-amber">
              <div className="text-sm font-semibold text-[#0d213f]">
                <T k="insRespT" />
              </div>
              <p className="mt-2 text-sm text-[#0d213f]">
                <T k="insRespP" />
              </p>
            </div>

            <div className="text-xs text-[#64748b]">
              <T k="insLogNote" />
            </div>
          </CardContent>
        </Card>

        {/* MERIT + RANKINGS */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              <T k="insMeritT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="insMeritD" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <Bullet>
                <T k="insMerit1" />
              </Bullet>
              <Bullet>
                <T k="insMerit2" />
              </Bullet>
              <Bullet>
                <T k="insMerit3" />
              </Bullet>
              <Bullet>
                <T k="insMerit4" />
              </Bullet>
              <Bullet>
                <T k="insMerit5" />
              </Bullet>
            </ul>
          </CardContent>
        </Card>

        {/* NAVIGATION + START */}
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Navigation className="h-5 w-5" />
                <T k="insNavT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="insNavD" />
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <Bullet>
                  <T k="insNav1" />
                </Bullet>
                <Bullet>
                  <T k="insNav2" />
                </Bullet>
                <Bullet>
                  <T k="insNav3" />
                </Bullet>
                <Bullet>
                  <T k="insNav4" />
                </Bullet>
              </ul>
            </CardContent>
          </Card>

          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                <T k="insStartT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="insStartD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insBeginner" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insBeginnerP" />
                </p>
              </div>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insExp" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insExpP" />
                </p>
              </div>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="insCars" />
                </div>
                <p className="text-sm text-[#334155] mt-1">
                  <T k="insCarsP" />
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.help}>
              <T k="pgSupportHelp" />
            </Link>
          </Button>
          <Button asChild className="btn-amber">
            <Link href={ROUTES.appHome}>
              <T k="pgGoToLobby" />
            </Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
