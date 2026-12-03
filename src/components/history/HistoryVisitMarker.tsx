'use client';

import { useEffect } from 'react';

/** Chave do marcador local de última visita à History (por aparelho). */
export const HISTORY_LAST_VISIT_KEY = 'hangar101.historyLastVisit';

/**
 * Carimba a última visita à History neste aparelho (Charles,
 * 2026-12-03). Mora no layout de /app/history: entrar em qualquer
 * página da secção actualiza o carimbo, e o cartão History of
 * Aviation no saguão conta as histórias publicadas posteriores a
 * ele — o selo estilo WhatsApp, o mesmo padrão do HubVisitMarker e
 * do ForumVisitMarker. Sem storage disponível, não faz nada: o
 * cartão cai na janela fixa de 7 dias. Não renderiza nada.
 */
export default function HistoryVisitMarker() {
  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_LAST_VISIT_KEY, new Date().toISOString());
    } catch {
      // storage indisponível — o selo usa a janela fixa
    }
  }, []);
  return null;
}
