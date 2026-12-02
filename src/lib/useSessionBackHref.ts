'use client';

import React from 'react';

import { ROUTES } from '@/lib/routes';

// Session-aware back target for the public pages (owner fix, 2026-12-01):
// the guides and utility pages (become-*, instructions, help, feedback)
// are reached both from the landing (logged out) and from the lobby's
// Resources buttons (logged in). Logged in → back to the lobby (/app);
// logged out → back to the landing (/). Detection mirrors the app shell's
// own session check (/api/auth/me) and is fail-soft: any failure keeps
// the landing target.
export function useSessionBack(): { href: string; toLobby: boolean } {
  const [toLobby, setToLobby] = React.useState(false);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (alive && res.ok) setToLobby(true);
      } catch {
        // fail-soft — keep the landing target
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return { href: toLobby ? ROUTES.appHome : ROUTES.landing, toLobby };
}

export function useSessionBackHref(): string {
  return useSessionBack().href;
}
