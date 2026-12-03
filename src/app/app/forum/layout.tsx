import type { ReactNode } from 'react';

import ForumVisitMarker from '@/components/forum/ForumVisitMarker';

/**
 * Layout do fórum (2026-12-03): só carrega o marcador de visita —
 * entrar no fórum apaga o selo de novidades do cartão no saguão
 * (o usuário viu o que havia). Não muda rotas nem o miolo das páginas.
 */
export default function ForumLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ForumVisitMarker />
      {children}
    </>
  );
}
