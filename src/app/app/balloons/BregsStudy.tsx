'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';
import { useLang } from '@/lib/i18n';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';

type Deck = { title: string; description: string; sections: DeckSection[] };

// BREGS study experience, shared by /app/balloons/bregs and
// /app/balloons/hub (the Balloons home "Open Study Hub" card links to the
// hub, so the hub renders this page directly instead of bouncing back to
// the menu). Questions are served by /api/study/deck (session +
// entitlement checked on the server) — the bank no longer ships in the
// client bundle. Mirrors the REGS study page (src/app/app/regs/page.tsx).
export default function BregsStudy() {
  const { t } = useLang();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=balloons&module=bregs');
        const data = await res.json().catch(() => null);
        if (alive && res.ok && data?.ok) setDeck(data.deck as Deck);
        else if (alive && data?.error === 'limit_reached') setLocked(true);
        else if (alive) setLoadError(true);
      } catch {
        if (alive) setLoadError(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const title = deck?.title ?? 'Balloons – Licence B';

  return (
    <EntitlementGuard moduleKey="balloons.bregs" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="balloons"
          moduleId="balloons"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          defaultTestQuestionCount={50}
        />
      ) : locked ? (
        <DeckLocked licenseId="balloons" title={title} />
      ) : loadError ? (
        <div className="p-4 md:p-8 space-y-3">
          <p className="text-sm text-[#334155]">{t('rgLoadError')}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56]"
          >
            {t('rgReload')}
          </button>
        </div>
      ) : (
        <div className="p-4 md:p-8 text-sm text-[#334155]">{t('fbLoading')}</div>
      )}
    </EntitlementGuard>
  );
}
