import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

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

const LAST_UPDATED = '2026-12-01';

// Metadata da Fase 1 (decisão 6, 16/dez/2026): ver /instructions.
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Hangar 101 handles your data: what we collect, why we collect it, and your rights over it.',
  alternates: { canonical: '/privacy' },
};

export default async function PrivacyPage() {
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
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">
                <T k="pgLegal" />
              </div>
              <h1 className="page-title">
                <T k="pvTitle" />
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
              <T k="pvCardTitle" />
            </CardTitle>
            <CardDescription className="text-[#64748b]">
              <T k="pgEffective" vars={{ date: LAST_UPDATED }} />
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 text-sm leading-relaxed text-[#334155]">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS1H" />
              </h2>
              <p>
                <T k="pvS1P1" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS2H" />
              </h2>
              <p>
                <T k="pvS2P1" />
              </p>
              <p>
                <T k="pvS2P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS3H" />
              </h2>
              <p>
                <T k="pvS3P1" />
              </p>
              <p>
                <T k="pvS3P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS4H" />
              </h2>
              <p>
                <T k="pvS4P1" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS5H" />
              </h2>
              <p>
                <T k="pvS5P1" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS6H" />
              </h2>
              <p>
                <T k="pvS6P1" />
              </p>
              <p>
                <T k="pvS6P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS7H" />
              </h2>
              <p>
                <T k="pvS7P1" />
              </p>
              <p>
                <T k="pvS7P2" />
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                <T k="pvS8H" />
              </h2>
              <p>
                <T k="pvS8P1" />
                <Link
                  className="text-[#1d4ed8] underline underline-offset-4 hover:text-[#0d213f]"
                  href={ROUTES.help}
                >
                  <T k="pvS8Link" />
                </Link>
                .
              </p>
            </section>

            {/* Bottom cross-link */}
            <section className="pt-6 border-t border-[#d7dee8]">
              <div className="inset-panel space-y-3">
                <p className="text-sm text-[#64748b]">
                  <T k="pvCrossText" />
                </p>

                <Button asChild variant="outline" className="btn-outline-light">
                  <Link href={ROUTES.terms}>
                    <T k="pvCrossBtn" />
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
