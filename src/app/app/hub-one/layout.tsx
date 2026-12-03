import type { ReactNode } from 'react';

import HubVisitMarker from '@/components/hub/HubVisitMarker';

/**
 * Layout do Hub One (2026-12-02): só carrega o marcador de visita —
 * entrar no Hub apaga o selo de novidades do cartão no saguão
 * (o usuário viu o que havia). Não muda rotas nem o miolo das páginas.
 */
export default function HubOneLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HubVisitMarker />
      {children}
    </>
  );
}
