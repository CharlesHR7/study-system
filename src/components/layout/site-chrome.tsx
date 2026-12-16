'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, Mail, User } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, LanguageSwitcher } from '@/lib/i18n';
import { FunnelClickTracker } from '@/components/analytics/FunnelClickTracker';

import { Button } from '@/components/ui/button';

const SUPPORT_URL = process.env.NEXT_PUBLIC_SUPPORT_URL;

// Envelope da caixa de correspondência — MESMO comportamento do cabeçalho
// do app (src/app/app/layout.tsx), replicado aqui porque as páginas
// públicas não vivem dentro da casca do app: ícone de envelope sempre
// visível pra quem tem sessão, selo âmbar com o nº de NÃO lidos,
// atualizado a cada navegação. Só é montado quando há sessão.
function NotificationMailbox() {
  const { t } = useLang();
  const pathname = usePathname();
  const [unread, setUnread] = React.useState(0);
  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/notifications', { cache: 'no-store' });
        if (!alive || !res.ok) return;
        const j = await res.json().catch(() => ({}));
        if (!alive || !j.ok) return;
        setUnread(j.unread ?? 0);
      } catch {
        // sem rede — o envelope fica, só o selo não atualiza
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname]);
  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      className="relative h-10 text-white/80 hover:text-white hover:bg-white/10"
    >
      <Link href={ROUTES.notifications} aria-label={t('ntTitle')}>
        <Mail className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f59e0b] px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </Link>
    </Button>
  );
}

/**
 * SiteHeader / SiteFooter — the shared public chrome.
 * Markup mirrors the home page (src/app/page.tsx) exactly: navy header band
 * with logo, nav, language switcher and auth actions; navy footer band.
 * Navy is used ONLY as these bookends — page content lives on the light
 * blueprint background between them.
 *
 * Session-aware (owner-approved Option A, Etapa C, 4 Dec 2026): with a
 * valid session the Entrar/Criar conta buttons give way to "Voltar ao
 * Lobby", account access and the mailbox envelope — the same actions the
 * app header offers. Without a session the guest header renders EXACTLY
 * as before. Pages that already resolve the session server-side pass it
 * in via the `signedIn` prop (no new server-side resolution anywhere);
 * the other pages leave the prop undefined and the header asks the
 * session endpoint client-side, like the app shell's session guard does.
 */
export function SiteHeader({ signedIn: signedInProp }: { signedIn?: boolean }) {
  const { t } = useLang();
  const [signedIn, setSignedIn] = React.useState(!!signedInProp);

  // Session check for the pages that do NOT resolve the session
  // server-side. Mirrors the session guard in src/app/app/layout.tsx:
  // ask the endpoint the app already exposes (/api/auth/me — 200 for a
  // live session, 401 for a missing/expired/dead one). Fail-soft: a
  // network failure or any unexpected status leaves the header in the
  // guest state — a public page must never break or mislead because a
  // session fetch failed. When the page passes `signedIn`, the server
  // already answered and this fetch is skipped entirely.
  React.useEffect(() => {
    if (signedInProp !== undefined) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!alive) return;
        if (res.status === 200) setSignedIn(true);
        else if (res.status === 401) setSignedIn(false);
        // qualquer outro estado — fica como convidado (fail-soft)
      } catch {
        // offline / transient — leave the header as it is (guest)
      }
    })();
    return () => {
      alive = false;
    };
  }, [signedInProp]);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
      {/* D6: ouvinte delegado dos cliques nas prateleiras
          (data-funnel-shelf) — não renderiza nada. */}
      <FunnelClickTracker />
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
          {signedIn ? (
            <>
              <NotificationMailbox />
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="h-10 text-white/80 hover:text-white hover:bg-white/10"
              >
                <Link href={ROUTES.account}>
                  <User className="h-4 w-4 mr-1" />
                  {t('myAccount')}
                </Link>
              </Button>
              <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
                <Link href={ROUTES.appHome}>{t('libBack')}</Link>
              </Button>
            </>
          ) : (
            <>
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
            </>
          )}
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
