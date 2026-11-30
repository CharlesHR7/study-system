'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, LanguageSwitcher } from '@/lib/i18n';

import { Button } from '@/components/ui/button';

const SUPPORT_URL = process.env.NEXT_PUBLIC_SUPPORT_URL;

/**
 * SiteHeader / SiteFooter — the shared public chrome.
 * Markup mirrors the home page (src/app/page.tsx) exactly: navy header band
 * with logo, nav, language switcher and auth actions; navy footer band.
 * Navy is used ONLY as these bookends — page content lives on the light
 * blueprint background between them.
 */
export function SiteHeader() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href={ROUTES.landing} className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl border border-white/14 bg-white/10 flex items-center justify-center overflow-hidden">
            <Image src="/home/logo.svg" alt="HANGAR 101" width={26} height={26} priority />
          </div>

          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">HANGAR 101</div>
            <div className="text-[11px] text-white/70">
              {t('hmTagline')}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <Link className="hover:text-white" href={ROUTES.pricing}>
            {t('hmPricing')}
          </Link>
          <Link className="hover:text-white" href={ROUTES.instructions}>
            {t('hmInstructions')}
          </Link>
          <Link className="hover:text-white" href={ROUTES.about}>
            {t('hmAbout')}
          </Link>
          <Link className="hover:text-white" href={ROUTES.help}>
            {t('hmHelp')}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button
            asChild
            variant="outline"
            className="rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href={ROUTES.login}>{t('prSignIn')}</Link>
          </Button>
          <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
            <Link href={ROUTES.register} className="flex items-center gap-2">
              {t('prCreate')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="bg-[#0b1e3a]">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-[#cbd5e1]">
        <div>
          © {new Date().getFullYear()} HANGAR 101 — {t('hmFooter')}
        </div>
        <div className="flex items-center gap-4">
          <Link className="hover:text-white" href={ROUTES.terms}>
            {t('prTerms')}
          </Link>
          <Link className="hover:text-white" href={ROUTES.privacy}>
            {t('prPrivacy')}
          </Link>
          <Link className="hover:text-white" href={ROUTES.feedback}>
            {t('hmFeedback')}
          </Link>
          {SUPPORT_URL ? (
            <a
              className="hover:text-white"
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('supFooter')}
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
