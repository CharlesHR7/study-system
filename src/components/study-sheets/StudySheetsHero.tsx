'use client';

import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { STUDY_SHEET_META } from '@/lib/studySheets/data';

// Hero pública das Study Sheets (20/dez/2026): primeira tela diz o
// que é + números honestos + CTA pros packs (desde 21/dez/2026 não
// há folhas grátis — a amostra da casa é o modo demo). 4 línguas
// (ssHero*), espelho dos heroes de English/Math/Metrology.
export default function StudySheetsHero() {
  const { t } = useLang();
  return (
    <section className="rounded-[30px] bg-[#0c1f3f] px-5 py-9 text-white shadow-sm md:px-10 md:py-12">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
        <FileText className="h-4 w-4" /> {t('ssHeroKicker')}
      </div>
      <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
        {t('ssHeroTitle')}
      </h1>
      <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-slate-200">
        {t('ssHeroSub')}
      </p>
      <div className="mt-6 flex flex-wrap gap-6 font-mono text-sm text-slate-300">
        <span>
          <b className="text-2xl text-white">{STUDY_SHEET_META.length}</b> sheets
        </span>
        <span>
          <b className="text-2xl text-white">{STUDY_SHEET_META.length * 6}</b> fixation questions
        </span>
        <span>
          <b className="text-2xl text-white">{STUDY_SHEET_META.length * 6}</b> review cards
        </span>
      </div>
      <div className="mt-7">
        <Link
          href="#packs"
          className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0c1f3f] transition hover:bg-amber-400"
        >
          {t('ssHeroFree')} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
