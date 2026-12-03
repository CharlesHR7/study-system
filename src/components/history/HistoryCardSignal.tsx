'use client';

import { useEffect, useState } from 'react';

import { useLang } from '@/lib/i18n';
import type { HistoryLobbyActivity } from '@/lib/editorial';
import { HISTORY_LAST_VISIT_KEY } from './HistoryVisitMarker';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/**
 * Sinal de novidade do cartão History of Aviation no saguão
 * (Charles, 2026-12-03): o MESMO padrão dos cartões do Hub One e do
 * fórum em ChooserDoors — selo verde com a contagem de histórias
 * publicadas desde a última visita do usuário à secção (carimbo
 * local gravado pelo HistoryVisitMarker; sem carimbo neste aparelho,
 * janela fixa honesta de 7 dias) + aperitivo com o título da história
 * mais recente. Os instantes vêm do servidor (janela de 30 dias) —
 * número nenhum é inventado no cliente. Mora num componente cliente
 * próprio porque o cartão da History vive na faixa editorial da
 * página do saguão (servidor), fora da grelha de portas.
 */
export default function HistoryCardSignal({
  activity,
}: {
  activity?: HistoryLobbyActivity;
}) {
  const { t } = useLang();
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    if (!activity) return;
    let cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    try {
      const raw = window.localStorage.getItem(HISTORY_LAST_VISIT_KEY);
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

  return (
    <>
      {/* AD-20 (Missão 4): altura final da pílula reservada
          (min-h) antes do mount — o aperitivo abaixo não salta. */}
      <div aria-hidden={newCount === 0} className="mt-2 min-h-[28px]">
        {newCount > 0 && (
          <p className="inline-flex items-center gap-1.5 rounded-full border border-[#16a34a] bg-[#dcfce7] px-2.5 py-1 text-xs font-bold text-[#166534]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a]" />
            {fill(t(newCount === 1 ? 'chHistoryNew1' : 'chHistoryNewN'), {
              count: newCount > 99 ? '99+' : newCount,
            })}
          </p>
        )}
      </div>
      {activity.latest && (
        <div className="mt-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
            {t('chHistoryLatest')}
          </div>
          <p className="truncate text-sm font-semibold text-[#0d213f]" title={activity.latest.title}>
            {activity.latest.title}
          </p>
        </div>
      )}
    </>
  );
}
