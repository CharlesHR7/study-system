'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n';

// Hero público do Math for Mechanics (20/dez/2026): primeira tela
// diz o que é, o que é grátis (3 folhas sem conta + Nível 0
// registrado) e os preços completos — Math avulso C$39,90/12 meses,
// bundle Licença M + Math C$14,90/mês e bundle completo
// Licença M + English + Math C$16,90/mês — nas 4 línguas (mfHero*).
export default function MathHero() {
  const { t } = useLang();
  return (
    <header className="rounded-[24px] bg-[#0b1e3a] px-5 py-8 text-white md:px-10 md:py-12">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
        Hangar 101 · Math for Mechanics
      </p>
      <h1 className="mt-3 font-display text-3xl font-black tracking-tight leading-tight md:text-5xl">
        {t('mfHeroTitleA')}
        <br />
        <span className="text-amber-400">{t('mfHeroTitleB')}</span>.
      </h1>
      <p className="mt-4 max-w-2xl text-slate-200">{t('mfHeroSub')}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/10 px-4 py-3">
          <b className="block font-display text-lg font-extrabold">{t('mfHeroFreeT')}</b>
          <span className="text-sm text-slate-300">{t('mfHeroFreeD')}</span>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-3">
          <b className="block font-display text-lg font-extrabold">{t('mfHeroLevel0T')}</b>
          <span className="text-sm text-slate-300">{t('mfHeroLevel0D')}</span>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-3">
          <b className="block font-display text-lg font-extrabold">{t('mfHeroFullT')}</b>
          <span className="text-sm text-slate-300">{t('mfHeroFullD')}</span>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/auth/register?source=math_sample"
          className="rounded-full bg-amber-500 px-7 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400"
        >
          {t('mfHeroRegister')}
        </Link>
        <Link
          href="/app/math"
          className="rounded-full border border-white/30 px-7 py-3 font-bold text-white"
        >
          {t('mfHeroCourse')}
        </Link>
      </div>
      <p className="mt-3 text-sm text-slate-400">{t('mfHeroNoCard')}</p>
    </header>
  );
}
