import type { ReactNode } from 'react';

import HistoryVisitMarker from '@/components/history/HistoryVisitMarker';

/**
 * Layout da History (2026-12-03): só carrega o marcador de visita —
 * entrar na secção apaga o selo de novidades do cartão no saguão (o
 * usuário viu o que havia). O mesmo desenho do layout do fórum. Não
 * muda rotas nem o miolo das páginas.
 */
export default function HistoryLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HistoryVisitMarker />
      {children}
    </>
  );
}
