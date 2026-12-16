import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Info,
  ArrowLeft,
  Target,
  BookOpen,
  Coins,
  Users,
  AlertTriangle,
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

// Metadata da Fase 1 (decisão 6, 16/dez/2026): ver /instructions.
export const metadata: Metadata = {
  title: 'About Hangar 101',
  description:
    'Hangar 101 is an independent study house for aircraft maintenance professionals: licence exam banks, aircraft familiarization and continuing training, built by a working AME.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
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
            <T k="abTag" />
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
                <T k="abTag" />
              </div>
              <h1 className="page-title">
                <T k="abTitle" />
              </h1>
              <p className="page-intro">
                <T k="abIntro" />
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Mission */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Target className="h-5 w-5" />
                <T k="abMissionT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="abMissionD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                <T k="abMissionP1" />
              </p>
              <p className="text-sm text-[#334155]">
                <T k="abMissionP2" />
              </p>
            </CardContent>
          </Card>

          {/* Who it's for */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Users className="h-5 w-5" />
                <T k="abWhoT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="abWhoD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>
                  • <T k="abWho1" />
                </li>
                <li>
                  • <T k="abWho2" />
                </li>
                <li>
                  • <T k="abWho3" />
                </li>
                <li>
                  • <T k="abWho4" />
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* How it works */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                <T k="abHowT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="abHowD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                <T k="abHowP1" />
              </p>

              <div className="inset-panel space-y-2">
                <div className="text-sm font-semibold text-[#0d213f]">
                  <T k="abHowModes" />
                </div>
                <p className="text-sm text-[#334155]">
                  <T k="abHowModesP" />
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Credits philosophy */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Coins className="h-5 w-5" />
                <T k="abCreditsT" />
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                <T k="abCreditsD" />
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                <T k="abCreditsP1" />
              </p>
              <ul className="text-sm text-[#334155] space-y-2">
                <li>
                  • <T k="abCredits1" />
                </li>
                <li>
                  • <T k="abCredits2" />
                </li>
                <li>
                  • <T k="abCredits3" />
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              <T k="abDiscT" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="abDiscD" />
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="callout-amber">
              <p className="text-sm text-[#0d213f]">
                <T k="abDiscP1" />
              </p>
              <p className="text-sm text-[#0d213f] mt-2">
                <T k="abDiscP2" />
              </p>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.instructions}>
              <T k="pgAppInstructions" />
            </Link>
          </Button>
          <Button asChild className="btn-amber">
            <Link href={ROUTES.appHub}>
              <T k="pgGoToStudy" />
            </Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
