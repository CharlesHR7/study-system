'use client';

import { useEffect } from 'react';

/** Chave do marcador local de última visita ao Hub (por aparelho). */
export const HUB_LAST_VISIT_KEY = 'hangar101.hubLastVisit';

/**
 * Carimba a última visita ao Hub neste aparelho (Charles, 2026-12-02).
 * Mora no layout de /app/hub-one: entrar em qualquer página do Hub
 * actualiza o carimbo, e o cartão do Hub no saguão conta os posts de
 * outros autores posteriores a ele — o selo estilo WhatsApp. Sem
 * storage disponível, não faz nada: o cartão cai na janela fixa de
 * 7 dias. Não renderiza nada.
 */
export default function HubVisitMarker() {
  useEffect(() => {
    try {
      window.localStorage.setItem(HUB_LAST_VISIT_KEY, new Date().toISOString());
    } catch {
      // storage indisponível — o selo usa a janela fixa
    }
  }, []);
  return null;
}
