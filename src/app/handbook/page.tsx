import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle2 } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { T } from '@/lib/i18n';
import HandbookForm from '@/components/handbook/HandbookForm';

// Página pública do Handbook Part-66 (item 4 do plano de ataque,
// 16/dez/2026): o guia gratuito em troca de nome+email, no padrão
// visual das páginas públicas. O PDF é um ficheiro estático original
// da casa (public/handbook/part66-handbook.pdf); a captura reutiliza
// a infra existente (tabela Feedback + aviso Resend, via
// /api/handbook) — sem backend novo.

export const metadata: Metadata = {
  title: 'The Part-66 Handbook — Free Guide | Hangar 101',
  description:
    'A free original guide to EASA Part-66: the modules, the licence categories, the real exam formats and a study plan that works.',
  alternates: { canonical: '/handbook' },
};

const INSIDE_KEYS = ['pbInside1', 'pbInside2', 'pbInside3', 'pbInside4', 'pbInside5'] as const;

export default function HandbookPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        <div className="page-topbar">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.landing} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <T k="pgBackHome" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <span className="chip-std">
              <T k="pbBadge" />
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-[#0d213f] md:text-4xl">
              <T k="pbTitle" />
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#334155]">
              <T k="pbIntro" />
            </p>

            <Card className="rounded-[24px] border-[#d7dee8] bg-white shadow-sm">
              <CardContent className="space-y-3 px-5 py-5">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#0d213f]">
                  <BookOpen className="h-5 w-5 text-[#b45309]" /> <T k="pbInsideTitle" />
                </h2>
                <ul className="space-y-2">
                  {INSIDE_KEYS.map((k) => (
                    <li key={k} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        <T k={k} />
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="h-fit rounded-[24px] border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
            <CardContent className="px-5 py-5">
              <HandbookForm />
            </CardContent>
          </Card>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
