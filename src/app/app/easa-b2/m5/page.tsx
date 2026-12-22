'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';
import EasaM5CourseCard from '@/components/spaces/EasaM5CourseCard';

type Deck = { title: string; description: string; sections: DeckSection[] };

// EASA Part-66 Module 5 (Category B2): a prova real tem 72 questões
// de escolha múltipla em 90 minutos, aprovação a 75% (Appendix II).
// As questões são servidas por /api/study/deck (sessão + direito
// verificados no servidor) — o banco nunca vai no bundle do cliente.
export default function EasaStudyPage() {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=easa-b2&module=m5');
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

  const title = deck?.title ?? 'Module 5 – Digital Techniques / Electronic Instrument Systems (Category B2)';

  return (
    <EntitlementGuard moduleKey="easa-b2.m5" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="easa-b2"
          moduleId="m5"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          courseSlot={<EasaM5CourseCard licenceId="easa-b2" bare />}
          defaultTestQuestionCount={72}
        />
      ) : locked ? (
        <DeckLocked licenseId="easa-b2" title={title} />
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
