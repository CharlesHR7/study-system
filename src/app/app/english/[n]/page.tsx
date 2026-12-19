import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ENGLISH_LESSONS } from '@/lib/english-course';
import LessonBlock from '@/components/english/LessonBlock';
export default async function LessonPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const lesson = ENGLISH_LESSONS.find((l) => l.n === Number(n));
  if (!lesson) notFound();
  const next = ENGLISH_LESSONS.find((l) => l.n === lesson.n + 1);
  return (
    <div className="page-shell space-y-6">
      <Link href="/app/english" className="text-sm font-semibold text-orange-600">← English for Mechanics · Nível 0</Link>
      <LessonBlock l={lesson} badge="Nível 0 · grátis registado" />
      {next ? <Link href={`/app/english/${next.n}`} className="inline-block rounded-full bg-[#0c1f3f] px-6 py-3 font-bold text-white">Próxima: Lição {next.n} →</Link>
        : <p className="text-slate-600">Lição 13 em produção. Repita as 12 — revisão é onde o vocabulário vira seu.</p>}
    </div>
  );
}
