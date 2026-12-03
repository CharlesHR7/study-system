import type { ReactNode } from 'react';

import NewsVisitMarker from '@/components/news/NewsVisitMarker';

/**
 * Layout das News (AD-14, Missão 4): só carrega o marcador de visita —
 * entrar na secção apaga o selo de novidades do cartão no saguão (o
 * usuário viu o que havia). O mesmo desenho dos layouts da History e
 * do fórum. Não muda rotas nem o miolo das páginas.
 */
export default function NewsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <NewsVisitMarker />
      {children}
    </>
  );
}
