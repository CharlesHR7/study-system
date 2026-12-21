import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ClipboardCheck } from 'lucide-react';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { getFamCourse, getFamModule, parseFamModuleParam } from '@/lib/fam/courses';
import { loadLessonSections } from '@/lib/fam/lessons';
import { loadHf1DesignedModule } from '@/lib/fam/hf1Designed';
import Hf1DesignedLesson, { Hf1GlossaryCard } from '@/components/fam/Hf1DesignedLesson';

// Aulas do curso demo (HF1) para visitantes anónimos: o MESMO
// conteúdo da app (loadLessonSections), renderizado no servidor sem
// sessão — a porta de acesso é a régua DEMO (foundingAccess.ts).
// Sem tracker/progresso: guardar progresso exige conta.
export const dynamic = 'force-dynamic';

export default async function DemoLessonsPage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: raw } = await params;
  const course = getFamCourse('hf1');
  if (!course) notFound();
  const num = parseFamModuleParam(course, raw);
  if (num === null) notFound();
  const mod = getFamModule(course, num);
  if (!mod) notFound();

  const sections = await loadLessonSections(course.slug, num);

  // Página desenhada do HF1 (21/dez/2026): o visitante anónimo vê o
  // mesmo formato da app — blocos estruturados + media por lição.
  const hf1Designed = await loadHf1DesignedModule(num);
  const hf1ById = new Map(hf1Designed.lessons.map((l) => [l.id, l] as const));
  const displaySections = sections
    .map((s) =>
      s.title === null
        ? { ...s, html: s.html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '') }
        : s,
    )
    .filter(
      (s) => s.title !== null || s.html.replace(/<[^>]+>/g, '').trim().length > 0,
    );

  const prev = num > 0 ? getFamModule(course, num - 1) : undefined;
  const next = num < course.modules.length - 1 ? getFamModule(course, num + 1) : undefined;

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <div className="mx-auto w-full max-w-4xl space-y-5">
          <Link href="/demo/human-factors-one" className="text-sm font-semibold text-[#0c1f3f] underline underline-offset-4">
            ← Human Factors One · curso demo
          </Link>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
              Módulo {mod.id} · curso demo
            </div>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0c1f3f]">
              {mod.title}
            </h1>
          </div>

          {displaySections.map((s, i) => {
            const designed = hf1ById.get(s.id);
            const isGlossary = hf1Designed.glossaryId === s.id && hf1Designed.glossary;
            return (
              <section key={i} className="rounded-[20px] border border-[#d7dee8] bg-white p-5 md:p-7">
                {designed ? (
                  <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-[#0c1f3f]">
                    <Hf1DesignedLesson lesson={designed} />
                  </div>
                ) : isGlossary ? (
                  <Hf1GlossaryCard rows={hf1Designed.glossary!} />
                ) : (
                  <>
                    {s.title ? (
                      <h2 className="mb-3 font-display text-xl font-extrabold text-[#0c1f3f]">{s.title}</h2>
                    ) : null}
                    <div
                      className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-[#0c1f3f]"
                      dangerouslySetInnerHTML={{ __html: s.html }}
                    />
                  </>
                )}
              </section>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3">
            {prev ? (
              <Link href={`/demo/human-factors-one/${prev.num}/lessons`} className="inline-flex items-center gap-2 text-sm font-bold text-[#0c1f3f]">
                <ArrowLeft className="h-4 w-4" /> {prev.title}
              </Link>
            ) : <span />}
            <Link
              href={`/demo/human-factors-one/${num}/test`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0c1f3f] px-5 py-2.5 text-sm font-bold text-white"
            >
              <ClipboardCheck className="h-4 w-4" /> Praticar este módulo
            </Link>
            {next ? (
              <Link href={`/demo/human-factors-one/${next.num}/lessons`} className="inline-flex items-center gap-2 text-sm font-bold text-[#0c1f3f]">
                {next.title} <ArrowRight className="h-4 w-4" />
              </Link>
            ) : <span />}
          </div>

          <p className="text-center text-sm text-slate-500">
            Está a estudar como visitante: o progresso não fica guardado.{' '}
            <Link href="/auth/register?source=hf1_demo" className="font-semibold text-[#0c1f3f] underline underline-offset-4">
              Crie a conta
            </Link>{' '}
            para guardar o progresso e fazer a prova final com medalha.
          </p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
