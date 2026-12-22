'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';
import Ancbas1CourseCard from '@/components/spaces/Ancbas1CourseCard';

type Deck = { title: string; description: string; sections: DeckSection[] };

// As questões são servidas por /api/study/deck (sessão + entitlement
// conferidos no servidor) — o banco nunca vai no bundle do cliente.
// Molde do exame teórico da ANAC: caderno de 20 questões por matéria,
// aprovação com nota ≥ 7 (70% — a nota de corte do motor), cronômetro
// de 1 minuto por questão (régua do motor).
export default function AnacStudyPage() {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=anac-basico&module=basico');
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

  const title = deck?.title ?? 'Básico – MMA (ANAC)';

  return (
    <EntitlementGuard moduleKey="anac-basico.basico" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="anac-basico"
          moduleId="basico"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          defaultTestQuestionCount={20}
          courseSlot={<Ancbas1CourseCard licenceId="anac-basico" bare />}
        />
      ) : locked ? (
        <DeckLocked licenseId="anac-basico" title={title} />
      ) : loadError ? (
        <div className="p-4 md:p-8 space-y-3">
          <p className="text-sm text-[#334155]">
            Não foi possível carregar as questões. Confira sua conexão e
            tente de novo.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56]"
          >
            Recarregar
          </button>
        </div>
      ) : (
        <div className="p-4 md:p-8 text-sm text-[#334155]">Carregando…</div>
      )}
    </EntitlementGuard>
  );
}
