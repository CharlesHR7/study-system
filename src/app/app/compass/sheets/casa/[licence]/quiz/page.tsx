import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';

import { openSheetIdsForUser, studySheetLicencesForUser } from '@/lib/studySheetsAccess';
import {
  appCanOpen,
  examCut,
  isSheetLicence,
  quizQuestions,
} from '@/lib/studySheets/pathServer';
import { SHEET_COURSES } from '@/lib/studySheets/data';
import SheetQuiz from '@/components/study-sheets/SheetQuiz';

// Quiz das folhas (app): prática com feedback dividido ou exame
// simulado das folhas, sobre as folhas acessíveis do âmbito (casa
// inteira ou um volume). Sem folhas acessíveis → porta honesta.
export default async function CompassQuizPage({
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
  const access = (await studySheetLicencesForUser()) ?? [];
  const openSheets = await openSheetIdsForUser();
  const base = '/app/compass/sheets';
  const { questions, volume: vol } = quizQuestions({
    licence,
    volumeId: volume,
    mode: examMode,
    base,
    canOpen: appCanOpen(openSheets),
  });
  const cut = examCut(licence);
  const course = SHEET_COURSES[licence];
  const backHref = vol ? `${base}/casa/${licence}/${vol.id}` : `${base}/casa/${licence}/pratica`;

  if (!questions.length) {
    return (
      <div className="mx-auto max-w-3xl rounded-[24px] border border-[#d7dee8] bg-white p-6 text-center md:p-10">
        <Lock className="mx-auto h-8 w-8 text-[#d97706]" />
        <h1 className="mt-3 font-display text-2xl font-extrabold text-[#0d213f]">
          {course.name} — {examMode === 'exam' ? 'Simulado' : 'Prática'}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-slate-600">
          As questões de fixação deste âmbito vivem nas folhas da licença — incluídas no
          passe e no pack Study Sheets (C$39,90 / 12 meses). A amostra grátis da casa
          é o modo demo.
        </p>
        <Link
          href="/study-sheets"
          className="mt-5 inline-block rounded-full bg-[#0d213f] px-5 py-2.5 font-semibold text-white"
        >
          Ver as Study Sheets
        </Link>
      </div>
    );
  }

  return (
    <SheetQuiz
      title={
        examMode === 'exam'
          ? `Simulado — ${vol ? vol.title.pt : course.name}`
          : `Prática — ${vol ? vol.title.pt : course.name}`
      }
      subtitle={
        examMode === 'exam'
          ? `${questions.length} questões das folhas · ${questions.length} min · corte ${cut.pct}%`
          : `${questions.length} questões de fixação das folhas`
      }
      questions={questions}
      mode={examMode}
      cutPct={cut.pct}
      cutOfficial={cut.official}
      backHref={backHref}
      backLabel={vol ? 'Voltar ao volume' : 'Voltar à prática'}
    />
  );
}
