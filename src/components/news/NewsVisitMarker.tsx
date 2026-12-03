'use client';

import { useEffect } from 'react';

/** Chave do marcador local de última visita às News (por aparelho). */
export const NEWS_LAST_VISIT_KEY = 'hangar101.newsLastVisit';

/**
 * Carimba a última visita às News neste aparelho (AD-14, Missão 4).
 * Mora no layout de /app/news: entrar na secção actualiza o carimbo,
 * e o cartão Aviation News no saguão conta as notícias publicadas
 * posteriores a ele — o selo estilo WhatsApp, o mesmo padrão do
 * HubVisitMarker, do ForumVisitMarker e do HistoryVisitMarker. Sem
 * storage disponível, não faz nada: o cartão cai na janela fixa de
 * 7 dias. Não renderiza nada.
 */
export default function NewsVisitMarker() {
  useEffect(() => {
    try {
      window.localStorage.setItem(NEWS_LAST_VISIT_KEY, new Date().toISOString());
    } catch {
      // storage indisponível — o selo usa a janela fixa
    }
  }, []);
  return null;
}
