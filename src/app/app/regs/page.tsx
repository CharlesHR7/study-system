'use client';

import React, { useEffect, useState } from 'react';
import EntitlementGuard from '@/components/EntitlementGuard';
import UnlockCard from '@/components/student/UnlockCard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';
import Reg1CourseCard from '@/components/spaces/Reg1CourseCard';
import { useLang } from '@/lib/i18n';

type Deck = { title: string; description: string; sections: DeckSection[] };

// Questions are served by /api/study/deck (session + entitlement checked on
// the server) — the bank no longer ships in the client bundle.
export default function RegsPage() {
  const { t } = useLang();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/study/deck?license=regs&module=core');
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

  const title = deck?.title ?? 'Regulatory Requirements – M';

  return (
    <>
      {/* Cartão de desbloqueio (Esqueleto, estágio 2): no REGS a
          página da licença É a página de estudo — o cartão mora no
          topo dela, acima do motor. */}
      <div className="mx-auto max-w-3xl px-4 pt-6">
        <UnlockCard productId="regs" />
      </div>

      {/* O Curso REGS: cartão Str1CourseCard-style (Reg1CourseCard,
          auditoria de paridade 22/dez/2026) — substitui o cartão em
          linha que aqui vivia; mesmas chaves regCourse*, mesma arte. */}
      <Reg1CourseCard licenceId="regs" />
    <EntitlementGuard moduleKey="regs.core" title={title}>
      {deck ? (
        <AdvancedEngine
          licenseId="regs"
          moduleId="regs"
          moduleTitle={title}
          moduleDescription={deck.description}
          sections={deck.sections}
          defaultTestQuestionCount={50}
        />
      ) : locked ? (
        <DeckLocked licenseId="regs" title={title} />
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
        <div className="p-4 md:p-8 text-sm text-[#334155]">
          {t('fbLoading')}
        </div>
      )}
    </EntitlementGuard>
    </>
  );
}
