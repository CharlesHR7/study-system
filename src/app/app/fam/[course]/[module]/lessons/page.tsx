import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ClipboardCheck } from 'lucide-react';

import {
  getFamCourse,
  getFamModule,
  isDemoCourse,
  isLicenceCourse,
  isTrainingCourse,
  parseFamModuleParam,
  usesLessonFlow,
} from '@/lib/fam/courses';
import { loadLessonSections } from '@/lib/fam/lessons';
import { loadCourseDesignedModule } from '@/lib/fam/hf1Designed';
import { getSessionUser, getUserAccess, canAccessFamModule } from '@/lib/serverAuth';
import { isOwnerEmail } from '@/lib/siteAdmin';
import { T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { LESSON_SHEETS } from '@/lib/stitching/lessonSheetMap';
import { STITCHING_PILOT_COURSES } from '@/lib/stitching/pilot';
import { openSheetIdsForUser } from '@/lib/studySheetsAccess';
import {
  sheetLicences,
  studySheetLight,
  studySheetMeta,
} from '@/lib/studySheets/data';
import type { DeepDiveLink } from '@/components/fam/FamLessonFlow';
import FamGate from '@/components/fam/FamGate';
import FamLessonFlow, { type FlowSection } from '@/components/fam/FamLessonFlow';
import FamLessonTracker from '@/components/fam/FamLessonTracker';
import FamProgressSync from '@/components/fam/FamProgressSync';

import { Button } from '@/components/ui/button';

// Lesson text is rendered per-request: paid modules must never be baked
// into a static page that any visitor can download (audit A2).
export const dynamic = 'force-dynamic';

export default async function FamLessonsPage({
  params,
}: {
  params: Promise<{ course: string; module: string }>;
}) {
  const { course: slug, module: raw } = await params;
  const course = getFamCourse(slug);
  if (!course) notFound();

  const num = parseFamModuleParam(course, raw);
  if (num === null) notFound();

  const mod = getFamModule(course, num);
  if (!mod) notFound();

  // Server-side entitlement gate: the lesson HTML is only loaded (and only
  // sent to the browser) when this session may access the module. For
  // everyone else the FamGate locked card renders instead — with no lesson
  // content anywhere in the payload.
  const sessionUser = await getSessionUser();
  const access = sessionUser ? await getUserAccess(sessionUser) : null;
  const entitled = !!access && canAccessFamModule(access, course, num);
  // Preview do dono (proprietário, 21/dez/2026): SÓ a conta dele
  // (isOwnerEmail — ADMIN_EMAILS; admins concedidos não entram)
  // abre as lições dos cursos com cadeia para leitura, sem o
  // desbloqueio por 70%. Verificado AQUI, no servidor, a partir da
  // sessão — o cliente recebe o booleano já derivado, nunca o
  // afirma. Abrir não escreve progresso (ver FamLessonFlow).
  const ownerPreview = isOwnerEmail(sessionUser?.email);

  if (!entitled) {
    return (
      <FamGate course={course} moduleNum={num} moduleTitle={mod.title}>
        <div />
      </FamGate>
    );
  }

  const sections = await loadLessonSections(course.slug, num);

  // Costura P2 (F1 piloto AME/TC, 23/dez/2026): os deep dives de cada
  // lição deste módulo, resolvidos no servidor — título, rota e se a
  // folha abre com o passe DESTE aluno (openSheetIdsForUser). Fora
  // dos cursos do piloto, nenhum bloco é calculado nem renderizado.
  const openSheets = STITCHING_PILOT_COURSES.has(course.slug)
    ? await openSheetIdsForUser()
    : null;
  const deepDiveFor = (topicCode: string): DeepDiveLink[] | undefined => {
    if (!openSheets) return undefined;
    const ids = LESSON_SHEETS[`${course.slug}:${mod.id}:${topicCode}`] ?? [];
    const out: DeepDiveLink[] = [];
    for (const id of ids.slice(0, 3)) {
      const light = studySheetLight(id);
      const meta = studySheetMeta(id);
      if (!light || !meta) continue;
      out.push({
        sheetId: id,
        titlePt: light.title,
        titleEn: light.en,
        href: `/app/sheets/${meta.slug}`,
        open: openSheets === 'all' || openSheets.has(id),
        passLabel: (sheetLicences(id)[0] ?? '').toUpperCase(),
      });
    }
    return out.length > 0 ? out : undefined;
  };

  // Página desenhada (HF1, 21/dez/2026; generalizada ao bal1 no
  // mesmo dia): blocos estruturados + media registada por lição,
  // casados por id de secção com as secções de sempre (os ids não
  // mudam — progresso e testes rápidos intactos).
  const hf1Designed = await loadCourseDesignedModule(course.slug, num);
  const hf1ById = new Map(
    (hf1Designed?.lessons ?? []).map((l) => [l.id, l] as const),
  );

  // The markdown files open with their own H1 (the module title), which
  // duplicates this page's H1 heading. Strip it render-side — the lesson
  // content files themselves are not edited.
  const displaySections = sections
    .map((s) =>
      s.title === null
        ? { ...s, html: s.html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '') }
        : s,
    )
    // If an intro was only the H1, don't render an empty card for it.
    .filter(
      (s) => s.title !== null || s.html.replace(/<[^>]+>/g, '').trim().length > 0,
    );

  const prev = num > 0 ? getFamModule(course, num - 1) : undefined;
  const next = num < course.modules.length - 1 ? getFamModule(course, num + 1) : undefined;

  return (
    <FamGate course={course} moduleNum={num} moduleTitle={mod.title}>
      {/* Page-scoped typography override: the rendered lesson markdown must
          use the site sans (Inter), never a serif fallback. Scoped here —
          globals.css is intentionally untouched. Code keeps its mono. */}
      <style>{`
        .fam-lessons .lesson-prose,
        .fam-lessons .lesson-prose p,
        .fam-lessons .lesson-prose li,
        .fam-lessons .lesson-prose h1,
        .fam-lessons .lesson-prose h2,
        .fam-lessons .lesson-prose h3,
        .fam-lessons .lesson-prose h4,
        .fam-lessons .lesson-prose td,
        .fam-lessons .lesson-prose th,
        .fam-lessons .lesson-prose blockquote {
          font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
        }
        .fam-lessons .lesson-prose code {
          font-family: 'IBM Plex Mono', ui-monospace, monospace;
        }
        /* Figuras de lição (K-18: os rótulos/marcas regulados do
           Dangerous Goods One e fotografias creditadas): azulejo
           branco próprio — os rótulos são objetos físicos claros e
           têm de se ler iguais nos dois temas; largura contida. */
        .fam-lessons .lesson-prose img {
          background: #ffffff;
          border: 1px solid #d7dee8;
          border-radius: 10px;
          padding: 6px;
          max-width: 100%;
          height: auto;
        }
      `}</style>
      <div className="fam-lessons space-y-6">
        {/* Header — faixa navy do padrão aprovado da casa */}
        <section className="overflow-hidden rounded-[24px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
          <div className="space-y-3 p-6 md:p-8">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
              {isTrainingCourse(course) ? (
                <T k="trChip" />
              ) : isLicenceCourse(course) ? (
                'AME One'
              ) : (
                'FAM One'
              )}{' '}
              · {course.title} ·{' '}
              <T k="fmModule" /> {mod.id}
              {/* Selo do curso demo (Adenda 4, 21/dez/2026): no
                  curso demo da casa (HF1), o selo é "Curso demo" —
                  marca o curso como montra, para todos. Nos outros
                  cursos, "AMOSTRA GRÁTIS" só quando o acesso É
                  amostra (P1-H): quem tem o curso completo não vê o
                  selo de amostra na página que diz "Curso completo
                  desbloqueado". */}
              {isDemoCourse(course) ? (
                <>
                  {' '}
                  · <T k="fmDemoCourse" />
                </>
              ) : (
                ''
              )}
            </div>

            <h1 className="font-display text-3xl font-black tracking-tight md:text-4xl">
              {mod.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-200">
                {mod.lessonCount} <T k="fmLessonsThenTest" />
              </p>
              <Button
                asChild
                size="sm"
                className="shrink-0 rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
              >
                <Link href={ROUTES.famCourseSub(course.slug, `${mod.id}/test`)}>
                  <ClipboardCheck className="h-4 w-4 mr-2" />
                  <T k="fmTakeTest" /> ({mod.questionCount} <T k="fmQuestions" />)
                </Link>
              </Button>
            </div>

            {/* Section index */}
            <div className="flex flex-wrap gap-1.5 pt-1 pb-1">
              {displaySections
                .filter((s) => s.title)
                .map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="max-w-[240px] truncate whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-100 hover:bg-white/20"
                  >
                    {s.title!.replace(/^Lesson\s+/, '')}
                  </a>
                ))}
            </div>
          </div>
        </section>

        {/* Sincronização do progresso com o servidor (Fase 1 FAA):
            invisível, fail-soft — o registro de verdade das conclusões. */}
        <FamProgressSync courseSlug={course.slug} />

        {/* Module progress: mark lessons done + module test state.
            Feeds the FAM course-completion rule (wings pin).
            QA logado, 21/dez/2026 (P1.8/P1.9): o tracker conta SÓ
            aulas ("Lesson N.M") — o glossário titulava e inflava o
            total (4 aulas → "0/5") — e nos cursos Training rende em
            modo 'status' (sem a lista): a lista única de aulas é a
            do FamLessonFlow, um controlo por destino. */}
        <FamLessonTracker
          courseSlug={course.slug}
          moduleId={mod.id}
          variant={usesLessonFlow(course) ? 'status' : 'full'}
          sections={(() => {
            const titled = displaySections.filter((s) => s.title);
            const lessonsOnly = titled.filter((s) => /^Lesson\s+\d+\.\d+/.test(s.title!));
            return (lessonsOnly.length > 0 ? lessonsOnly : titled).map((s) => ({
              id: s.id,
              title: s.title!,
            }));
          })()}
        />

        {/* Lesson sections. Nos cursos Training, a progressão é por
            lição com teste rápido (regra da tríade, 2026-12-06): o
            FamLessonFlow monta a cadeia de desbloqueio. Nos cursos FAM,
            a renderização é a de sempre, sem cadeia. */}
        {usesLessonFlow(course) ? (
          <FamLessonFlow
            courseSlug={course.slug}
            moduleId={mod.id}
            ownerPreview={ownerPreview}
            sections={displaySections.map((s): FlowSection => {
              const m = s.title?.match(/^Lesson\s+(\d+)\.(\d+)/);
              return {
                id: s.id,
                title: s.title,
                html: s.html,
                topicCode: m ? `${Number(m[1])}.${Number(m[2])}` : null,
                deepDive: m
                  ? deepDiveFor(`${Number(m[1])}.${Number(m[2])}`)
                  : undefined,
                designed: hf1ById.get(s.id) ?? null,
                glossary:
                  hf1Designed && hf1Designed.glossaryId === s.id
                    ? hf1Designed.glossary
                    : null,
              };
            })}
            prevRef={
              prev
                ? { moduleId: prev.id, topicCode: `${num - 1}.${prev.lessonCount}` }
                : null
            }
            nextHref={
              next
                ? ROUTES.famCourseSub(course.slug, `${next.id}/lessons`)
                : ROUTES.famCourse(course.slug)
            }
          />
        ) : (
          <div className="space-y-6">
            {displaySections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-[20px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
              >
                <div
                  className="lesson-prose"
                  dangerouslySetInnerHTML={{ __html: s.html }}
                />
              </section>
            ))}
          </div>
        )}

        {/* Prev / next */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {prev ? (
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]"
            >
              <Link href={ROUTES.famCourseSub(course.slug, `${prev.id}/lessons`)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                <T k="fmModule" /> {prev.id} — {prev.title}
              </Link>
            </Button>
          ) : (
            <span />
          )}

          <Button
            asChild
            variant="outline"
            className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]"
          >
            <Link href={ROUTES.famCourse(course.slug)}>
              <T k="fmAllModules" />
            </Link>
          </Button>

          {next ? (
            <Button
              asChild
              className="rounded-full bg-[#0b1e3a] font-semibold text-white hover:bg-[#122e56]"
            >
              <Link href={ROUTES.famCourseSub(course.slug, `${next.id}/lessons`)}>
                <T k="fmModule" /> {next.id} — {next.title}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </FamGate>
  );
}
