'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n';

// Hero público do Metrology for Mechanics (20/dez/2026): primeira
// tela diz o que é, o que é grátis (3 folhas sem conta + Nível 0
// registado) e o preço completo — avulso C$39,90/12 meses, add-on
// sobre qualquer bundle (os bundles não o incluem) — nas 4 línguas
// (mtHero*).
export default function MetrologyHero() {
  const { t } = useLang();
  return (
    <header className="rounded-[30px] bg-[#0c1f3f] px-5 py-8 text-white md:px-10 md:py-12">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
        Hangar 101 · Metrology for Mechanics
      </p>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
        {t('mtHeroTitleA')}
        <br />
        <span className="text-orange-400">{t('mtHeroTitleB')}</span>.
      </h1>
      <p className="mt-4 max-w-2xl text-slate-200">{t('mtHeroSub')}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/10 px-4 py-3">
          <b className="block text-lg">{t('mtHeroFreeT')}</b>
          <span className="text-sm text-slate-300">{t('mtHeroFreeD')}</span>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-3">
          <b className="block text-lg">{t('mtHeroLevel0T')}</b>
          <span className="text-sm text-slate-300">{t('mtHeroLevel0D')}</span>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-3">
          <b className="block text-lg">{t('mtHeroFullT')}</b>
          <span className="text-sm text-slate-300">{t('mtHeroFullD')}</span>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/auth/register?source=metrology_sample"
          className="rounded-full bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600"
        >
          {t('mtHeroRegister')}
        </Link>
        <Link
          href="/app/metrology"
          className="rounded-full border border-white/30 px-7 py-3 font-bold text-white"
        >
          {t('mtHeroCourse')}
        </Link>
      </div>
      <p className="mt-3 text-sm text-slate-400">{t('mtHeroNoCard')}</p>
    </header>
  );
}
