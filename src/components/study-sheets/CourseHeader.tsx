'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { SheetsProgressSummary } from '@/lib/studySheets/progress';

// Cabeçalho de curso das Study Sheets (20/dez/2026 — print do
// Charles do Módulo 9 da Lockwire: nome do curso + assunto em
// grande, visual forte, linha de factos do exame, começar/continuar
// e contadores de progresso). Cores SÓ da casa: painel navy, acento
// âmbar, arte de uma folha real do curso como imagem do tema.
// Contadores honestos: progresso local deste aparelho (folhas
// lidas/dominadas, questões de fixação feitas e precisão) — sem
// telemetria central, nada é inventado.

export default function CourseHeader({
  name,
  subject,
  examFacts,
  artFile,
  total,
  progress,
  ctaHref,
  ctaLabel,
  pt,
}: {
  name: string;
  subject: string;
  examFacts?: string;
  artFile?: string;
  total: number;
  progress: SheetsProgressSummary;
  ctaHref?: string;
  ctaLabel: string;
  pt: boolean;
}) {
  const stats: { value: string; label: string }[] = [
    {
      value: `${progress.seen}/${total}`,
      label: pt ? 'folhas lidas' : 'sheets read',
    },
    {
      value: String(progress.mastered),
      label: pt ? 'dominadas' : 'mastered',
    },
    {
      value: String(progress.answered),
      label: pt ? 'questões feitas' : 'questions done',
    },
    {
      value: progress.accuracy !== null ? `${progress.accuracy}%` : '—',
      label: pt ? 'precisão' : 'accuracy',
    },
  ];

  return (
    <section className="overflow-hidden rounded-[30px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
      <div className="flex flex-col md:flex-row">
        <div className="min-w-0 flex-1 p-6 md:p-8">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Study Sheets · {pt ? 'curso' : 'course'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            {name}
          </h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-slate-200">{subject}</p>
          {examFacts ? (
            <p className="mt-3 border-l-[3px] border-amber-400 pl-3 text-sm font-medium text-amber-200">
              {examFacts}
            </p>
          ) : null}
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            {stats.map((s) => (
              <span key={s.label}>
                <b className="block font-display text-2xl font-extrabold leading-none">{s.value}</b>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                  {s.label}
                </span>
              </span>
            ))}
          </div>
          {ctaHref ? (
            <div className="mt-6">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0b1e3a] transition hover:bg-amber-400"
              >
                {ctaLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : null}
        </div>
        {artFile ? (
          <div className="relative min-h-[160px] shrink-0 md:w-[38%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/study-sheets-art/${artFile}`}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1e3a]/55 via-transparent to-transparent md:bg-gradient-to-r md:from-[#0b1e3a]/40 md:via-transparent md:to-transparent" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
