'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';

type Deck = { title: string; description: string; sections: DeckSection[] };

// Questions are served by /api/study/deck (session + entitlement checked on
// the server) — the bank no longer ships in the client bundle.
export default function RegsPage() {
  const [deck, setDeck] = useState<Deck | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=regs&module=core');
        const data = await res.json().catch(() => null);
        if (alive && res.ok && data?.ok) setDeck(data.deck as Deck);
      } catch {
        // Guard renders the locked/loading state on its own.
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const title = deck?.title ?? 'Regulatory Requirements – M';

  return (
    <EntitlementGuard moduleKey="regs.core" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="m"
          moduleId="regs"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          enableCredits={false}
          examCost={0}
          defaultTestQuestionCount={50}
        />
      ) : (
        <div className="p-4 md:p-8 text-sm text-[#334155]">Loading…</div>
      )}
    </EntitlementGuard>
  );
}
