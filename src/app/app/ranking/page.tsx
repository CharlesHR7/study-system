'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Trophy, ArrowLeft } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import {
  MERIT_WORLDS,
  MERIT_WORLD_NAME_KEYS,
  meritWorld,
  type MeritBoardRow,
  type MeritMedal,
  type MeritStanding,
} from '@/lib/merit';
import { MeritMedals, meritBreakdownText, meritEventsText } from '@/components/merit/MeritMedals';
import { RankingVisibilityToggle } from '@/components/merit/RankingVisibilityToggle';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Ranking por licença (Charles, 29/nov/2026; no ar 30/nov/2026):
// Top 10 de MÉRITO por mundo — só os eventos que concedem a badge
// (exame >90%, questão aceita no banco, resultado real aceito), cada
// exame contando uma vez. Username por defeito, nome completo só com
// opt-in do próprio, e opt-out total. A porta é o
// troféu da barra superior do app.
export default function RankingPage() {
  const { t } = useLang();
  const [world, setWorld] = useState('m');
  const [board, setBoard] = useState<MeritBoardRow[]>([]);
  const [me, setMe] = useState<MeritStanding | null>(null);
  const [medals, setMedals] = useState<MeritMedal[]>([]);
  const [hidden, setHidden] = useState(false);
  const [showRealName, setShowRealName] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadBoard = useCallback(async (w: string) => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/merit/ranking?world=${encodeURIComponent(w)}`, {
        cache: 'no-store',
      });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.ok) throw new Error('load');
      setBoard(j.board ?? []);
      setMe(j.me ?? null);
      if (j.me) {
        setHidden(!!j.me.hidden);
        setShowRealName(!!j.me.showRealName);
      }
    } catch {
      setError(true);
      setBoard([]);
      setMe(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBoard(world);
  }, [world, loadBoard]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/merit/me', { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (!alive || !j?.ok) return;
        setMedals(j.medals ?? []);
        setHidden(!!j.hidden);
        setShowRealName(!!j.showRealName);
      } catch {
        // fail-soft
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const worldName = (key: string) => {
    const k = MERIT_WORLD_NAME_KEYS[key];
    return k ? t(k) : key;
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> {t('libBack')}
          </Link>
        </Button>
      </div>

      <section className="rounded-[24px] bg-[#0b1e3a] p-6 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</div>
        <h1 className="mt-2 flex items-center gap-2 font-display text-3xl font-black tracking-tight">
          <Trophy className="h-7 w-7 text-amber-400" />
          {t('rkTitle')}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{t('rkSubtitle')}</p>
      </section>

      {/* Como o mérito funciona — as regras na própria página. */}
      <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">{t('rkHowTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5 text-sm text-[#334155]">
          <p>{t('rkHow1')}</p>
          <p>{t('rkHow2')}</p>
          <p>{t('rkHow3')}</p>
        </CardContent>
      </Card>

      {/* Seletor de mundo: um chip por licença. */}
      <div className="flex flex-wrap gap-2">
        {MERIT_WORLDS.map((w) => {
          const active = w.key === world;
          return (
            <button
              key={w.key}
              type="button"
              onClick={() => setWorld(w.key)}
              className={
                active
                  ? 'flex items-center gap-2 rounded-full bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white'
                  : 'flex items-center gap-2 rounded-full border border-[#d7dee8] bg-white px-4 py-2 text-sm font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]'
              }
            >
              <img src={w.emblem} alt="" className="h-5 w-5 rounded-full object-contain" />
              {worldName(w.key)}
            </button>
          );
        })}
      </div>

      {/* Quadro Top 10 do mundo escolhido. */}
      <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 font-display font-extrabold tracking-tight text-[#0b1e3a]">
            {(() => {
              const w = meritWorld(world);
              return w ? (
                <img src={w.emblem} alt="" className="h-7 w-7 rounded-full object-contain" />
              ) : null;
            })()}
            {worldName(world)} — Top 10
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-[#64748b]">{t('rkLoading')}</p>
          ) : error ? (
            <p className="text-sm text-[#64748b]">{t('rkLoadError')}</p>
          ) : board.length === 0 ? (
            <p className="text-sm text-[#64748b]">{t('rkBoardEmpty')}</p>
          ) : (
            <ol className="divide-y divide-[#eef1f5]">
              {board.map((row, i) => (
                <li key={`${row.username}-${i}`} className="flex items-center gap-3 py-2.5">
                  <span
                    className={
                      i < 3
                        ? 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-800'
                        : 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7f8fa] text-sm font-semibold text-[#64748b]'
                    }
                  >
                    {i + 1}
                  </span>
                  {(() => {
                    const w = meritWorld(world);
                    return w ? (
                      <img
                        src={w.emblem}
                        alt=""
                        className="h-8 w-8 shrink-0 rounded-full object-contain"
                      />
                    ) : null;
                  })()}
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-[#0b1e3a]">
                      {row.displayName || row.username}
                      {row.showRealName && row.displayName !== row.username && (
                        <span className="ml-2 text-xs font-medium text-[#64748b]">
                          @{row.username}
                        </span>
                      )}
                      {row.isMe && (
                        <span className="ml-2 rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                          {t('rkYou')}
                        </span>
                      )}
                    </span>
                    <span className="block text-xs text-[#64748b]">
                      {meritBreakdownText(row.byKind, t) || meritEventsText(row.events, t)}
                    </span>
                  </span>
                  <span className="ml-auto text-sm font-bold text-[#0b1e3a]">
                    {row.events}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </CardContent>
      </Card>

      {/* Standing do próprio usuário neste mundo + opt-out. */}
      {me && (
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
              {t('rkYourStanding').replace('{world}', worldName(world))}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-[#334155]">
              {me.hidden ? (
                t('rkHiddenState')
              ) : me.position ? (
                <span className="font-semibold text-[#0b1e3a]">
                  {t('rkPosition').replace('{position}', String(me.position))}
                </span>
              ) : (
                t('rkNotTop10')
              )}
              {me.events > 0 && (
                <span className="text-[#64748b]"> · {meritEventsText(me.events, t)}</span>
              )}
            </p>
            <div className="border-t border-[#e6ebf1] pt-4">
              <RankingVisibilityToggle
                hidden={hidden}
                onChange={(next) => {
                  setHidden(next);
                  loadBoard(world);
                }}
                showRealName={showRealName}
                onShowRealNameChange={(next) => {
                  setShowRealName(next);
                  loadBoard(world);
                }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Caixa de medalhas do usuário (todos os mundos). */}
      <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">{t('rkMedalsTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <MeritMedals medals={medals} />
        </CardContent>
      </Card>
    </div>
  );
}
