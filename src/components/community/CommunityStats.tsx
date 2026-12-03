'use client';

import { useEffect, useState } from 'react';

import { useLang, type DictKey } from '@/lib/i18n';
import {
  fillCount,
  isCommunityStats,
  onlineKey,
  registeredKey,
  type CommunityStats as Stats,
} from '@/lib/communityStats';

/**
 * Missão 4 · NF-02 — pílulas públicas da comunidade ("N aviadores
 * registados · N sessões activas"), na landing (variante `dark`, sobre a
 * faixa navy) e no Lobby (variante `light`). Os números vêm de
 * GET /api/community/stats — contagens reais, sem inflação.
 *
 * Comportamento assíncrono (padrão da casa p/ sinais tardios): o
 * espaço fica RESERVADO (altura mínima fixa) enquanto carrega, e em
 * caso de erro/payload inválido o bloco fica vazio — nunca mostra
 * números duvidosos nem empurra o layout.
 */
export default function CommunityStats({ variant }: { variant: 'dark' | 'light' }) {
  const { t, lang } = useLang();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/community/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && isCommunityStats(data)) setStats(data);
      })
      .catch(() => {
        /* erro de rede/BD: o bloco fica escondido — nunca fabricar */
      });
    return () => {
      alive = false;
    };
  }, []);

  const pill =
    variant === 'dark'
      ? 'border-white/15 bg-white/10 text-white'
      : 'border-[#d7dee8] bg-white text-[#334155] shadow-sm';

  return (
    <div className="flex min-h-[30px] flex-wrap items-center gap-2" aria-live="polite">
      {stats ? (
        <>
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-semibold ${pill}`}
          >
            {fillCount(t(registeredKey(stats.registered) as DictKey), stats.registered, lang)}
          </span>
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${pill}`}
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" aria-hidden />
            {fillCount(t(onlineKey(stats.online) as DictKey), stats.online, lang)}
          </span>
        </>
      ) : null}
    </div>
  );
}
