'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';
import Faag1CourseCard from '@/components/spaces/Faag1CourseCard';

type Deck = { title: string; description: string; sections: DeckSection[] };

// Questions are served by /api/study/deck (session + entitlement checked on
// the server) — the bank never ships in the client bundle.
// FAA written-exam mold: 100 questions per mock exam, 70% pass mark
// (engine-wide), timer 1 minute per question (engine rule).
export default function FaaStudyPage() {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=faa-general&module=general');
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

  const title = deck?.title ?? 'General – FAA (AMG)';

  return (
    <EntitlementGuard moduleKey="faa-general.general" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="faa-general"
          moduleId="general"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          defaultTestQuestionCount={100}
          courseSlot={<Faag1CourseCard licenceId="faa-general" bare />}
        />
      ) : locked ? (
        <DeckLocked licenseId="faa-general" title={title} />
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
