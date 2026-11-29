'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, CreditCard, Users } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import LogoutButton from '@/components/auth/LogoutButton';
import { LanguageSwitcher, useLang } from '@/lib/i18n';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useLang();
  const router = useRouter();
  const pathname = usePathname();

  // Session guard. The middleware only runs on real requests, so a tab the
  // browser restores from its snapshot (Android Chrome does this
  // aggressively) can render this shell — header, Logout and all — with a
  // session that is already dead, and the user only finds out when the
  // first tap bounces to /auth/login. Ask the session endpoint the app
  // already exposes (/api/auth/me — 401 for a missing/expired/dead
  // session) and resolve a dead session immediately, keeping the
  // middleware's next= convention so login returns the user to this page.
  // A network failure must never log anyone out: only an explicit 401
  // redirects.
  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!alive || res.status !== 401) return;
        const next = pathname || ROUTES.appHome;
        router.replace(`${ROUTES.login}?next=${encodeURIComponent(next)}`);
      } catch {
        // offline / transient — leave the page as it is
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname, router]);

  return (
    <div className="min-h-screen relative">
      {/* Top App Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
        <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Left: Brand */}
          <Link href={ROUTES.appHome} className="flex items-center gap-2 min-w-0">
            <div className="h-9 w-9 shrink-0 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center overflow-hidden">
              {/* ✅ Your logo in public/home/logo.svg */}
              <img
                src="/home/logo.svg"
                alt="AME ONE"
                className="h-6 w-6 object-contain"
              />
            </div>

            <div className="leading-tight min-w-0">
              <div className="text-sm font-semibold text-white">AME ONE</div>
              <div className="text-[11px] text-white/60 truncate">
                {t('platformTagline')}
              </div>
            </div>
          </Link>

          {/* Right: Actions */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 min-w-0">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white/80 hover:text-white hover:bg-white/10"
            >
              <Link href={ROUTES.hubOne}>
                <Users className="h-4 w-4 mr-1" />
                Hub One
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white/80 hover:text-white hover:bg-white/10"
            >
              <Link href={`${ROUTES.appHub}#plans`}>
                <User className="h-4 w-4 mr-1" />
                {t('myPlans')}
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white/80 hover:text-white hover:bg-white/10"
            >
              <Link href={ROUTES.account}>
                <CreditCard className="h-4 w-4 mr-1" />
                {t('myAccount')}
              </Link>
            </Button>

            <LanguageSwitcher />

            <LogoutButton />
          </div>
        </div>
      </header>

      <Separator />

      {/* Main App Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
