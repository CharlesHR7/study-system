'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';

type Deck = { title: string; description: string; sections: DeckSection[] };

// Questions are served by /api/study/deck (session + entitlement checked on
// the server) — the bank no longer ships in the client bundle.
export default function SStandardPracticesPage() {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=s&module=standard-practices');
        const data = await res.json().catch(() => null);
        if (alive && res.ok && data?.ok) setDeck(data.deck as Deck);
        else if (alive) setLoadError(true);
      } catch {
        if (alive) setLoadError(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const title = deck?.title ?? 'S – Standard Practices';

  return (
    <EntitlementGuard moduleKey="s.standard-practices" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="s"
          moduleId="standard-practices-structures"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          enableCredits={false}
          examCost={0}
          defaultTestQuestionCount={90}
        />
      ) : loadError ? (
        <div className="p-4 md:p-8 space-y-3">
          <p className="text-sm text-[#334155]">
            The questions could not be loaded. Please check your connection
            and try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56]"
          >
            Reload
          </button>
        </div>
      ) : (
        <div className="p-4 md:p-8 text-sm text-[#334155]">Loading…</div>
      )}
    </EntitlementGuard>
  );
}
