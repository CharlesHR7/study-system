'use client';

import { useEffect } from 'react';

/** Chave do marcador local de última visita ao fórum (por aparelho). */
export const FORUM_LAST_VISIT_KEY = 'hangar101.forumLastVisit';

/**
 * Carimba a última visita ao fórum neste aparelho (Charles, 2026-12-03).
 * Mora no layout de /app/forum: entrar em qualquer página do fórum
 * actualiza o carimbo, e o cartão Dúvidas & Respostas no saguão conta
 * os tópicos de outros autores posteriores a ele — o selo estilo
 * WhatsApp, o mesmo padrão do HubVisitMarker. Sem storage disponível,
 * não faz nada: o cartão cai na janela fixa de 7 dias. Não renderiza
 * nada.
 */
export default function ForumVisitMarker() {
  useEffect(() => {
    try {
      window.localStorage.setItem(FORUM_LAST_VISIT_KEY, new Date().toISOString());
    } catch {
      // storage indisponível — o selo usa a janela fixa
    }
  }, []);
  return null;
}
