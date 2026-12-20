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
  if (lessonNeedsEnglish(lesson.n) && !(await hasEnglishAccess())) return (<div className="page-shell space-y-4"><h1 className="text-2xl font-extrabold text-[#0c1f3f]">Lição {lesson.n} — níveis 1–4</h1><p>Esta lição faz parte dos níveis pagos do English for Mechanics. Nível 0 e entrevista continuam grátis para registados.</p><EnglishBuy /></div>);
  const next = ENGLISH_LESSONS.find((l) => l.n === lesson.n + 1);
  return (
    <div className="page-shell space-y-6">
      <Link href="/app/english" className="text-sm font-semibold text-orange-600">← English for Mechanics · Nível {lesson.level}</Link>
      <LessonBlock l={lesson} badge={lesson.level===0 ? 'Nível 0 · grátis registado' : `Nível ${lesson.level} · bundle/standalone`} />
      {next ? <Link href={`/app/english/${next.n}`} className="inline-block rounded-full bg-[#0c1f3f] px-6 py-3 font-bold text-white">Próxima: Lição {next.n} →</Link>
        : <p className="text-slate-600">Próxima lição em produção. Repita esta — revisão é onde o vocabulário vira seu.</p>}
    </div>
  );
}
