'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import EntitlementGuard from '@/components/EntitlementGuard';
import UnlockCard from '@/components/student/UnlockCard';

import AdvancedEngine, { DeckSection } from '@/components/study/AdvancedEngine';
import DeckLocked from '@/components/study/DeckLocked';
import { CardArtBand } from '@/components/student-home/SpaceBits';
import { cardArtFor } from '@/lib/cardArt';
import { getLicenseExperience, getStudentState } from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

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

  // Estado visual do cartão do curso (adenda da arte, 21/dez/2026):
  // a MESMA leitura do UnlockCard — premium da licença = a cores;
  // sem passe = preto e branco + cadeado. Enquanto o estado carrega,
  // a faixa nasce neutra, sem cadeado.
  const [courseLocked, setCourseLocked] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState();
      if (!alive || !s) return;
      const exp = getLicenseExperience(s, 'regs');
      setCourseLocked(exp?.plan !== 'premium');
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      {/* Cartão de desbloqueio (Esqueleto, estágio 2): no REGS a
          página da licença É a página de estudo — o cartão mora no
          topo dela, acima do motor. */}
      <div className="mx-auto max-w-3xl px-4 pt-6">
        <UnlockCard productId="regs" />
      </div>

      {/* O Curso REGS (21/dez/2026): curso desenhado no molde do
          HF1/Balões, dentro do passe REGS — cartão de entrada no
          modelo novo, como o da home Balloons. */}
      <div className="mx-auto max-w-3xl px-4 pt-4">
        <Link
          href={ROUTES.famCourse('reg1')}
          className="card-link-focus block transition hover:-translate-y-0.5"
        >
          <div className="flex flex-col overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
            <CardArtBand art={cardArtFor('ame-regs')} emblem="/emblems/ame.png" label="" locked={courseLocked} />
            <div className="flex flex-col p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
                  <GraduationCap className="h-4 w-4 text-[#0d213f]" />
                </span>
                <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f] md:text-lg">
                  {t('regCourseT')}
                </div>
              </div>
              <p className="mt-2 text-xs text-[#64748b] md:text-sm">{t('regCourseD')}</p>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[#334155]">
                <li>{t('regCourseL1')}</li>
                <li>{t('regCourseL2')}</li>
                <li>{t('regCourseL3')}</li>
              </ul>
              <div className="pt-4">
                <span className="inline-flex h-10 items-center rounded-xl bg-[#f59e0b] px-4 text-sm font-bold text-[#0d213f]">
                  {t('regCourseOpen')}
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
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
