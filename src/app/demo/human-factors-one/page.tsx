import Link from 'next/link';
import { ArrowRight, BookOpen, ClipboardCheck, Lock } from 'lucide-react';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { getFamCourse } from '@/lib/fam/courses';

// O CURSO DEMO da casa (decisão do dono, 21/dez/2026 02:19–02:22):
// Human Factors One inteiro — módulos, aulas e prática — aberto ao
// visitante anónimo, como a demo do Module 9 da Lockwire. Conta só é
// precisa para guardar progresso e para a prova final registada
// (medalha): quem se regista vê o curso LIBERADO dentro da própria
// conta (o entitlement nasce com a conta). O conteúdo servido é o
// MESMO do curso na app — nada é duplicado: as aulas vêm de
// loadLessonSections e a prática da mesma API de questões.
export const metadata = {
  title: 'Human Factors One — o curso demo | Hangar 101',
  description:
    'O curso demo completo da Hangar 101: Human Factors One, 8 módulos com aulas e prática, aberto sem conta. Registe-se para guardar o progresso e fazer a prova final.',
  alternates: { canonical: '/demo/human-factors-one' },
};

export default function DemoHumanFactorsOnePage() {
  const course = getFamCourse('hf1');
  if (!course) return null;
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <div className="mx-auto w-full max-w-6xl space-y-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
              Curso demo · Continuing Training
            </div>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0c1f3f] md:text-4xl">
              {course.title}
            </h1>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-slate-600">
              {course.subtitle} Este é o curso demo da casa: estude o curso inteiro aqui,
              sem conta — módulos, aulas e prática. Se criar a sua conta, o curso aparece
              liberado dentro dela, o progresso fica guardado e a prova final vale medalha.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium text-slate-500">
              <span>{course.moduleCount} módulos</span>
              <span>{course.lessonCount} aulas</span>
              <span>{course.questionCount} questões de prática</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {course.modules.map((m) => (
              <div key={m.num} className="rounded-[20px] border border-[#d7dee8] bg-white p-5">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                  Módulo {m.id}
                </div>
                <div className="mt-1 font-display text-lg font-extrabold text-[#0c1f3f]">{m.title}</div>
                <div className="mt-1 text-sm text-slate-500">
                  {m.lessonCount} aulas · {m.questionCount} questões
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={`/demo/human-factors-one/${m.num}/lessons`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0c1f3f] px-4 py-2 text-sm font-bold text-white"
                  >
                    <BookOpen className="h-4 w-4" /> Aulas
                  </Link>
                  <Link
                    href={`/demo/human-factors-one/${m.num}/test`}
                    className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0c1f3f] px-4 py-2 text-sm font-bold text-[#0c1f3f]"
                  >
                    <ClipboardCheck className="h-4 w-4" /> Prática
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <section className="rounded-[24px] bg-[#0b1e3a] px-5 py-7 text-center text-white md:px-10">
            <Lock className="mx-auto h-6 w-6 text-amber-400" />
            <h2 className="mt-2 font-display text-xl font-extrabold md:text-2xl">
              Progresso e prova final pedem conta — o estudo, não
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Sem conta, nada do que fizer aqui fica guardado. Com a conta, o Human Factors
              One está liberado desde o primeiro dia e a prova final registada vale medalha.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/auth/register?source=hf1_demo"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0b1e3a]"
              >
                Criar conta <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/app/fam/hf1"
                className="inline-block rounded-full border border-white/30 px-6 py-3 font-bold text-white"
              >
                Abrir o curso na minha conta
              </Link>
            </div>
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
