'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';
import EasaM11CourseCard from '@/components/spaces/EasaM11CourseCard';
import { useLang } from '@/lib/i18n';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';

type Deck = { title: string; description: string; sections: DeckSection[] };

// EASA Part-66 Module 11 (Category A): a prova real tem 108 questões
// de escolha múltipla em 135 minutos, aprovação a 75% (Appendix II).
// As questões são servidas por /api/study/deck (sessão + direito
// verificados no servidor) — o banco nunca vai no bundle do cliente.
// AVISO DE NÍVEL (decisão P3 do proprietário, 12/dez/2026): o banco
// do M11 é único para A/B1/B3, calibrado à profundidade B1; na
// Categoria A o módulo abre COM o aviso visível ao aluno
// (easaM11ALevelNote) até existir um suplemento de nível A.
export default function EasaStudyPage() {
  const { t } = useLang();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=easa-a&module=m11');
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

  const title = deck?.title ?? 'Module 11 – Aeroplane Aerodynamics, Structures and Systems (Category A)';

  return (
    <EntitlementGuard moduleKey="easa-a.m11" title={title}>
      {/* Aviso de nível P3 (12/dez/2026): banco calibrado a B1. */}
      <div className="px-4 pt-4 md:px-8 md:pt-8">
        <div className="rounded-2xl border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 text-sm text-[#92400e]">
          {t('easaM11ALevelNote')}
        </div>
      </div>
      {deck ? (
        <AdvancedEngine
          licenseId="easa-a"
          moduleId="m11"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          courseSlot={<EasaM11CourseCard licenceId="easa-a" bare />}
          defaultTestQuestionCount={108}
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
