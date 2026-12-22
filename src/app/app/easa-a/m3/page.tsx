'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';
import EasaM3CourseCard from '@/components/spaces/EasaM3CourseCard';

type Deck = { title: string; description: string; sections: DeckSection[] };

// EASA Part-66 Module 3 (Category A): a prova real tem 20 questões
// de escolha múltipla em 25 minutos, aprovação a 75% (Appendix II).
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
        const res = await fetch('/api/study/deck?license=easa-a&module=m3');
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

  const title = deck?.title ?? 'Module 3 – Electrical Fundamentals (Category A)';

  return (
    <EntitlementGuard moduleKey="easa-a.m3" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="easa-a"
          moduleId="m3"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          courseSlot={<EasaM3CourseCard licenceId="easa-a" bare />}
          defaultTestQuestionCount={20}
        />
      ) : locked ? (
        <DeckLocked licenseId="easa-a" title={title} />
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
