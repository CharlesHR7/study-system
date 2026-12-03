'use client';

import { useEffect, useState } from 'react';

import { useLang } from '@/lib/i18n';
import type { NewsLobbyActivity } from '@/lib/editorial';
import { NEWS_LAST_VISIT_KEY } from './NewsVisitMarker';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/**
 * Sinal de novidade do cartão Aviation News no saguão (AD-14,
 * Missão 4): EXACTAMENTE o padrão do HistoryCardSignal e dos cartões
 * do Hub/fórum em ChooserDoors — pílula verde com a contagem de
 * notícias publicadas desde a última visita do usuário à secção
 * (carimbo local gravado pelo NewsVisitMarker; sem carimbo neste
 * aparelho, janela fixa honesta de 7 dias). Os instantes vêm do
 * servidor (janela de 30 dias) — número nenhum é inventado no
 * cliente. Sem aperitivo de título: as manchetes já estão listadas
 * no próprio cartão, acima da pílula.
 */
export default function NewsCardSignal({
  activity,
}: {
  activity?: NewsLobbyActivity;
}) {
  const { t } = useLang();
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    if (!activity) return;
    let cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    try {
      const raw = window.localStorage.getItem(NEWS_LAST_VISIT_KEY);
      if (raw) {
        const parsed = Date.parse(raw);
        if (!Number.isNaN(parsed)) cutoff = parsed;
      }
    } catch {
      // sem storage — fica a janela de 7 dias
    }
    setNewCount(activity.recentAts.filter((at) => Date.parse(at) > cutoff).length);
  }, [activity]);

  if (!activity) return null;
  // AD-20 (Missão 4): sem novidades, reserva-se a altura final da
  // pílula — o cartão não muda de altura quando o efeito corre.
  if (newCount === 0) return <div aria-hidden="true" className="mt-3 min-h-[28px]" />;

  return (
    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#16a34a] bg-[#dcfce7] px-2.5 py-1 text-xs font-bold text-[#166534]">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a]" />
      {fill(t(newCount === 1 ? 'chNewsNew1' : 'chNewsNewN'), {
        count: newCount > 99 ? '99+' : newCount,
      })}
    </p>
  );
}
