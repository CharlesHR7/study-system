import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ENGLISH_LESSONS } from '@/lib/english-course';
import LessonBlock from '@/components/english/LessonBlock';
import { hasEnglishAccess, lessonNeedsEnglish } from '@/lib/englishAccess';
import EnglishBuy from '@/components/english/EnglishBuy';
export default async function LessonPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const lesson = ENGLISH_LESSONS.find((l) => l.n === Number(n));
  if (!lesson) notFound();
  if (lessonNeedsEnglish(lesson.n) && !(await hasEnglishAccess())) return (<div className="page-shell space-y-4"><h1 className="font-display text-2xl font-extrabold text-[#0b1e3a]">Lição {lesson.n} — níveis 1–4</h1><p>Esta lição faz parte dos níveis pagos do English for Mechanics. Nível 0 e entrevista continuam grátis para registrados.</p><EnglishBuy /></div>);
  const next = ENGLISH_LESSONS.find((l) => l.n === lesson.n + 1);
  return (
    <div className="page-shell space-y-6">
      <Link href="/app/english" className="text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">← English for Mechanics · Nível {lesson.level}</Link>
      <LessonBlock l={lesson} badge={lesson.level===0 ? 'Nível 0 · grátis registrado' : `Nível ${lesson.level} · bundle/standalone`} />
      {next ? <Link href={`/app/english/${next.n}`} className="inline-block rounded-full bg-[#0b1e3a] px-6 py-3 font-bold text-white">Próxima: Lição {next.n} →</Link>
        : <p className="text-slate-600">Próxima lição em produção. Repita esta — revisão é onde o vocabulário vira seu.</p>}
    </div>
  );
}
