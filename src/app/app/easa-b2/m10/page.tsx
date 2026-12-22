'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';
import EasaM10CourseCard from '@/components/spaces/EasaM10CourseCard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';

type Deck = { title: string; description: string; sections: DeckSection[] };

// EASA Part-66 Module 10 (Category B2): a prova real tem 44 questões
// de escolha múltipla em 55 minutos, aprovação a 75% (Appendix II).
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
        const res = await fetch('/api/study/deck?license=easa-b2&module=m10');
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

  const title = deck?.title ?? 'Module 10 – Aviation Legislation (Category B2)';

  return (
    <>
      {/* O Curso do Módulo 10 (21/dez/2026): curso desenhado da casa
          incluído no passe da trilha — cartão de entrada sobre o motor. */}
      <EasaM10CourseCard licenceId="easa-b2" />
    <EntitlementGuard moduleKey="easa-b2.m10" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="easa-b2"
          moduleId="m10"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          defaultTestQuestionCount={44}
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
    </>
  );
}
