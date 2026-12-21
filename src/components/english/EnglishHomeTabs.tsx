'use client';

// src/components/english/EnglishHomeTabs.tsx
//
// SEPARADORES REAIS da home do English for Mechanics (dono,
// 21/dez/2026 — "o site todo", o mesmo princípio da Licence M em
// a0be9f2): a página era uma folha corrida de temas empilhados —
// método, progresso, fila de revisão, mapa de lições, recaps de
// todos os níveis, contextos do hangar e entrevista. Cada tema é
// agora uma vista isolada, endereçável pelo hash:
//   Visão geral → notas do método + módulo de entrevista
//   Lições      → o mapa de lições por nível
//   Progresso   → progresso do aluno + recaps ("o que você já sabe
//                 dizer", por nível)
//   Revisão     → a fila de revisão espaçada (SRS)
//   Contextos   → as cenas do hangar para repetir em voz alta
// O hero do curso (identidade + acesso + compra) fica ACIMA dos
// separadores, como o cabeçalho do espaço na Licence M. As secções
// são compostas no servidor (página) e chegam como nós — este
// componente só decide QUAL se vê.

import React from 'react';

import { SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';

type EnglishTab = 'overview' | 'lessons' | 'progress' | 'review' | 'contexts';
const HASH_TO_TAB: Record<string, EnglishTab> = {
  overview: 'overview',
  'next-step': 'overview',
  lessons: 'lessons',
  progress: 'progress',
  review: 'review',
  contexts: 'contexts',
};
const TAB_TO_HASH: Record<EnglishTab, string> = {
  overview: 'overview',
  lessons: 'lessons',
  progress: 'progress',
  review: 'review',
  contexts: 'contexts',
};

export default function EnglishHomeTabs({
  overview,
  lessons,
  progress,
  review,
  contexts,
}: {
  overview: React.ReactNode;
  lessons: React.ReactNode;
  progress: React.ReactNode;
  review: React.ReactNode;
  contexts: React.ReactNode;
}) {
  const [tab, select] = useSpaceTab(HASH_TO_TAB, TAB_TO_HASH, 'overview');

  return (
    <>
      <SpaceTabs
        label="English for Mechanics"
        tabs={[
          { labelKey: 'spOverview', href: '#overview', active: tab === 'overview', onSelect: () => select('overview') },
          { labelKey: 'enTabLessons', href: '#lessons', active: tab === 'lessons', onSelect: () => select('lessons') },
          { labelKey: 'spProgress', href: '#progress', active: tab === 'progress', onSelect: () => select('progress') },
          { labelKey: 'enTabReview', href: '#review', active: tab === 'review', onSelect: () => select('review') },
          { labelKey: 'enTabContexts', href: '#contexts', active: tab === 'contexts', onSelect: () => select('contexts') },
        ]}
      />
      {tab === 'overview' && <div className="space-y-6">{overview}</div>}
      {tab === 'lessons' && <div className="space-y-6">{lessons}</div>}
      {tab === 'progress' && <div className="space-y-6">{progress}</div>}
      {tab === 'review' && <div className="space-y-6">{review}</div>}
      {tab === 'contexts' && <div className="space-y-6">{contexts}</div>}
    </>
  );
}
