import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';
import { getSessionUser } from '@/lib/serverAuth';
import { T } from '@/lib/i18n';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

const LAST_UPDATED = '2026-12-05';

// Metadata da Fase 1 (decisão 6, 16/dez/2026): ver /instructions.
export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'The terms of use of Hangar 101: accounts, passes and subscriptions, the 7-day refund guarantee, and responsibilities.',
  alternates: { canonical: '/terms' },
};

export default async function TermsPage() {
  // Retorno consciente da sessão: logado → Lobby; deslogado → Home (landing).
  const user = await getSessionUser();
  const backHref = user ? ROUTES.appHome : ROUTES.landing;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader signedIn={!!user} />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={backHref} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <T k={user ? 'libBack' : 'pgBackHome'} />
            </Link>
          </Button>

          <div className="section-tag">
            <T k="pgLegal" />
          </div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <FileText className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">
                <T k="pgLegal" />
              </div>
              <h1 className="page-title">
                <T k="tmTitle" />
              </h1>
              <p className="page-intro">
                <T k="pgLastUpdated" vars={{ date: LAST_UPDATED }} />
              </p>
            </div>
          </div>
        </div>

        <Card className="card-std">
          <CardHeader>
            <CardTitle className="font-display text-[#0d213f]">
              <T k="tmCardTitle" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="pgEffective" vars={{ date: LAST_UPDATED }} />
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 text-sm leading-relaxed text-[#334155]">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS1H" />
              </h2>
              <p>
                <T k="tmS1P1" />
              </p>
              <p>
                <T k="tmS1P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS2H" />
              </h2>
              <p>
                <T k="tmS2P1" />
              </p>
              <p>
                <T k="tmS2P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS3H" />
              </h2>
              <p>
                <T k="tmS3P1" />
              </p>
              <p>
                <T k="tmS3P2" />
              </p>
              <p>
                <T k="tmS3P3" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS4H" />
              </h2>
              <p>
                <T k="tmS4P1" />
              </p>
              <p>
                <T k="tmS4P2" />
              </p>
              <p>
                <T k="tmS4P3" />
              </p>
              <p>
                <T k="tmS4P4" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmRoomsH" />
              </h2>
              <p>
                <T k="tmRoomsP1" />
              </p>
              <p>
                <T k="tmRoomsP2" />
              </p>
              <p>
                <T k="tmRoomsP3" />
              </p>
              <p>
                <T k="tmRoomsP4" />
              </p>
              <p>
                <T k="tmRoomsP5" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS5H" />
              </h2>
              <p>
                <T k="tmS5P1" />
              </p>
              <p>
                <T k="tmS5P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS6H" />
              </h2>
              <p>
                <T k="tmS6P1" />
              </p>
              <p>
                <T k="tmS6P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS7H" />
              </h2>
              <p>
                <T k="tmS7P1" />
              </p>
              <p>
                <T k="tmS7P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="tmS8H" />
              </h2>
              <p>
                <T k="tmS8P1" />
              </p>
            </section>

            {/* Bottom cross-link */}
            <section className="pt-6 border-t border-[#d7dee8]">
              <div className="inset-panel space-y-3">
                <p className="text-sm text-[#64748b]">
                  <T k="tmCrossText" />
                </p>

                <Button asChild variant="outline" className="btn-outline-light">
                  <Link href={ROUTES.privacy}>
                    <T k="tmCrossBtn" />
                  </Link>
                </Button>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
      <SiteFooter />
    </div>
  );
}
