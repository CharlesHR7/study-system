'use client';

import Link from 'next/link';
import { ArrowRight, FileSearch } from 'lucide-react';

import { casesForCourse } from '@/lib/cases';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

/**
 * Investigation Cases como referência dentro do Training (Charles,
 * 19/dez/2026): os cursos mostram os casos ligados (courseSlugs em
 * src/lib/cases.ts) como cartões de referência — foto, título, lição
 * de manutenção — no fim da página do curso, sem interromper as
 * lições. O cartão é visível para qualquer conta registada (não é
 * conteúdo do curso nem entra no gating free/premium); a página do
 * caso segue as regras de login existentes. Caso novo entra só por
 * dados em cases.ts.
 */
export default function RelatedCases({ courseSlug }: { courseSlug: string }) {
  const { t } = useLang();
  const cases = casesForCourse(courseSlug);
  if (cases.length === 0) return null;

  return (
    <section aria-label={t('trCasesRefTitle')} className="space-y-3">
      <div>
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
          <FileSearch className="h-4 w-4 text-[#b45309]" />
          {t('trCasesRefTitle')}
        </h2>
        <p className="mt-1 text-xs text-[#64748b]">{t('trCasesRefSub')}</p>
      </div>

      {courseSlug === 'hf1' ? (
        <div className="rounded-[24px] border border-amber-500/40 bg-[#fffbeb] p-4">
          <div className="text-sm font-bold text-[#92400e]">{t('trMrmTitle')}</div>
          <p className="mt-1 text-xs leading-relaxed text-[#334155]">{t('trMrmBody')}</p>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        {cases.map((c) => (
          <Link
            key={c.slug}
            href={`${ROUTES.cases}#case-${c.slug}`}
            className="group overflow-hidden rounded-[24px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition hover:border-[#b45309]"
          >
            {c.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={c.imageUrl}
                alt={c.imageCaption ?? c.title}
                className="h-36 w-full bg-[#e6ebf1] object-cover"
                loading="eager"
              />
            ) : null}
            <div className="space-y-1.5 p-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                {c.aircraft} · {c.year}
              </div>
              <div className="text-sm font-bold leading-snug text-[#0b1e3a]">{c.title}</div>
              {c.mrmLens ? (
                <span className="inline-block rounded-full bg-[#b45309] px-2 py-0.5 text-[10px] font-bold text-white">
                  MRM
                </span>
              ) : null}
              <p className="text-xs leading-relaxed text-[#334155]">{c.lessonSummary}</p>
              <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#1d4ed8] group-hover:underline">
                {t('trCasesRefCta')}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
