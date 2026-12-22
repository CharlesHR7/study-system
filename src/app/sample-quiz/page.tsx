import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { T } from '@/lib/i18n';
import SampleQuiz from '@/components/sample/SampleQuiz';

// Página pública do quiz de amostra AME (sem registo) — a porta de
// entrada gratuita do Hangar 101, no padrão visual das páginas
// públicas (become-ame): SiteHeader/SiteFooter + page-shell.
// O conteúdo interactivo vive em components/sample/SampleQuiz.tsx;
// as respostas são verificadas no servidor (/api/sample-quiz).

export const metadata = {
  title: 'Free AME Sample Quiz — 10 Sample Questions',
  description:
    'Try 10 sample questions in the style of the AME (Transport Canada) licence exams, drawn from a dedicated sample set, with commented explanations. Free, no sign-up: answer and see how the Hangar 101 study system works.',
  alternates: { canonical: '/sample-quiz' },
};

export default function SampleQuizPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        <div className="page-topbar">
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.landing} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <T k="pgBackHome" />
            </Link>
          </Button>
        </div>

        <Card className="rounded-[24px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="px-5 py-6 md:px-8 md:py-8">
            <SampleQuiz />
          </CardContent>
        </Card>
      </div>
      <SiteFooter />
    </div>
  );
}
