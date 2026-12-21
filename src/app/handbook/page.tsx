import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { T, type DictKey } from '@/lib/i18n';
import type { HandbookId } from '@/lib/handbooks';
import HandbookForm from '@/components/handbook/HandbookForm';

// Página pública dos guias gratuitos da casa. O Handbook Part-66
// nasceu no plano de ataque (16/dez/2026); no mesmo dia o
// proprietário mandou replicar a receita para as outras três
// licenças — AME (Transport Canada), A&P (FAA) e MMA (ANAC, guia em
// português). Os quatro PDFs são escrita original da casa
// (public/handbook/*.pdf); a captura reutiliza a infra existente
// (tabela Feedback + aviso Resend, via /api/handbook, com o guia
// identificado no pedido) — sem backend novo. Um cartão por guia,
// cada um com o seu formulário.

export const metadata: Metadata = {
  title: 'Free Licence Handbooks — AME, A&P, MMA and Part-66 | Hangar 101',
  description:
    'Four free original guides from Hangar 101: the AME Handbook (Transport Canada), the A&P Handbook (FAA), O Manual do MMA (ANAC, in Portuguese) and the Part-66 Handbook (EASA) — the ratings, the real exam formats and a study plan for each licence.',
  alternates: { canonical: '/handbook' },
};

interface GuideSpec {
  id: HandbookId;
  titleKey: DictKey;
  introKey: DictKey;
  insideKeys: readonly DictKey[];
}

const GUIDES: readonly GuideSpec[] = [
  {
    id: 'ame',
    titleKey: 'hbTcTitle',
    introKey: 'hbTcIntro',
    insideKeys: ['hbTcInside1', 'hbTcInside2', 'hbTcInside3', 'hbTcInside4', 'hbTcInside5'],
  },
  {
    id: 'ap',
    titleKey: 'hbApTitle',
    introKey: 'hbApIntro',
    insideKeys: ['hbApInside1', 'hbApInside2', 'hbApInside3', 'hbApInside4', 'hbApInside5'],
  },
  {
    id: 'mma',
    titleKey: 'hbMmaTitle',
    introKey: 'hbMmaIntro',
    insideKeys: ['hbMmaInside1', 'hbMmaInside2', 'hbMmaInside3', 'hbMmaInside4', 'hbMmaInside5'],
  },
  {
    id: 'part66',
    titleKey: 'pbTitle',
    introKey: 'pbIntro',
    insideKeys: ['pbInside1', 'pbInside2', 'pbInside3', 'pbInside4', 'pbInside5'],
  },
] as const;

function GuideCard({ guide }: { guide: GuideSpec }) {
  return (
    <Card className="flex flex-col rounded-[24px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardContent className="flex flex-1 flex-col gap-4 px-5 py-5">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]">
            <T k="pbBadge" />
          </span>
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
            <T k={guide.titleKey} />
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">
            <T k={guide.introKey} />
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[#0b1e3a]">
            <BookOpen className="h-4 w-4 text-[#b45309]" /> <T k="pbInsideTitle" />
          </h3>
          <ul className="space-y-2">
            {guide.insideKeys.map((k) => (
              <li key={k} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <T k={k} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto border-t border-[#e2e8f0] pt-4">
          <HandbookForm handbook={guide.id} />
        </div>
      </CardContent>
    </Card>
  );
}

export default function HandbookPage() {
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

        <div className="space-y-6">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]">
              <T k="pbBadge" />
            </span>
            <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
              <T k="hbPageTitle" />
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#334155]">
              <T k="hbPageIntro" />
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {GUIDES.map((g) => (
              <GuideCard key={g.id} guide={g} />
            ))}
          </div>

          {/* Ponte para a rota brasileira MMA → AME (16/dez/2026):
              quem chega do carrossel do Instagram (Post 19) aterra
              aqui; o guia completo do processo — com a secção do
              logbook de tarefas — vive em /become-ame-brazil. */}
          <Card className="rounded-[24px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardContent className="flex flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
                  <T k="hbBrazilT" />
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-[#334155]">
                  <T k="hbBrazilP" />
                </p>
              </div>
              <Button asChild className="shrink-0 rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={ROUTES.becomeAmeBrazil} className="flex items-center gap-2">
                  <T k="hbBrazilLink" />
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
