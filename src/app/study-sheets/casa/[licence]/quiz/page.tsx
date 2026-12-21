import Link from 'next/link';
import { notFound } from 'next/navigation';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import {
  examCut,
  isSheetLicence,
  publicCanOpen,
  quizQuestions,
} from '@/lib/studySheets/pathServer';
import { SHEET_COURSES } from '@/lib/studySheets/data';
import SheetQuiz from '@/components/study-sheets/SheetQuiz';

// Quiz público das folhas: prática/simulado sobre a amostra grátis
// da casa (3 folhas por licença, sem conta).
export default async function PublicQuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ licence: string }>;
  searchParams: Promise<{ volume?: string; mode?: string }>;
}) {
  const { licence } = await params;
  if (!isSheetLicence(licence)) notFound();
  const { volume, mode } = await searchParams;
  const examMode = mode === 'exam' ? 'exam' : 'practice';
  const base = '/study-sheets';
  const { questions, volume: vol } = quizQuestions({
    licence,
    volumeId: volume,
    mode: examMode,
    base,
    canOpen: publicCanOpen,
  });
  const cut = examCut(licence);
  const course = SHEET_COURSES[licence];
  const backHref = vol ? `${base}/casa/${licence}/${vol.id}` : `${base}/casa/${licence}/pratica`;

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        {questions.length ? (
          <SheetQuiz
            title={
              examMode === 'exam'
                ? `Simulado — ${vol ? vol.title.pt : course.name}`
                : `Prática — ${vol ? vol.title.pt : course.name}`
            }
            subtitle={
              examMode === 'exam'
                ? `${questions.length} questões das folhas grátis · ${questions.length} min · corte ${cut.pct}%`
                : `${questions.length} questões de fixação das folhas grátis`
            }
            questions={questions}
            mode={examMode}
            cutPct={cut.pct}
            cutOfficial={cut.official}
            backHref={backHref}
            backLabel={vol ? 'Voltar ao volume' : 'Voltar à prática'}
          />
        ) : (
          <div className="mx-auto max-w-3xl rounded-[24px] border border-[#d7dee8] bg-white p-6 text-center md:p-10">
            <h1 className="font-display text-2xl font-extrabold text-[#0d213f]">
              {course.name}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-slate-600">
              Este âmbito não tem folhas grátis — a amostra de 3 folhas por licença joga na
              prateleira da casa, e o curso completo vive no passe e no pack.
            </p>
            <Link
              href={`${base}/casa/${licence}`}
              className="mt-5 inline-block rounded-full bg-[#0d213f] px-5 py-2.5 font-semibold text-white"
            >
              Voltar à prateleira
            </Link>
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
