'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Trophy } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { MERIT_WORLD_NAME_KEYS, meritWorld } from '@/lib/merit';

export type MeritNoticeData = {
  world: string;
  firstInWorld: boolean;
  position: number | null;
};

/**
 * Aviso NA HORA na tela de resultado do teste (addenda do Charles,
 * 30/nov/2026): quando um teste fecha acima de 90% e o evento de
 * mérito é gravado pela PRIMEIRA vez naquele exame, a tela anuncia a
 * badge com o medalhão do mundo — e, se o evento colocou o aluno no
 * quadro, a posição ("You're #3 in the Licence M ranking"). Sem
 * posição no Top 10, celebra a badge e diz que o mérito conta pro
 * ranking — nunca inventa posição. Repetição do mesmo exame não
 * dispara aviso nenhum (o servidor deduplica e responde
 * recorded:false, e este componente nem é montado).
 *
 * Apresentação (ordem do dono, 2/dez/2026, 23:13): bloco de
 * CELEBRAÇÃO bem evidente — medalhão grande em aro dourado, cartão
 * destacado, título de conquista e posição em destaque. "Se for só
 * um textozinho passa batido." Só apresentação: a lógica de mérito
 * (quem ganha, dedupe, API) não mora aqui.
 */
export function MeritNotice({ notice }: { notice: MeritNoticeData }) {
  const { t } = useLang();
  const w = meritWorld(notice.world);
  const nameKey = MERIT_WORLD_NAME_KEYS[notice.world];
  const worldName = nameKey ? t(nameKey) : notice.world;

  return (
    <section
      role="status"
      aria-live="polite"
      className="relative overflow-hidden rounded-[28px] border-[3px] border-amber-400 bg-gradient-to-b from-amber-100 via-amber-50 to-white px-5 py-7 text-center shadow-[0_16px_40px_rgba(217,119,6,0.30)]"
    >
      {/* Brilhos decorativos nos cantos */}
      <Sparkles
        aria-hidden
        className="pointer-events-none absolute left-4 top-4 h-7 w-7 text-amber-400/70"
      />
      <Sparkles
        aria-hidden
        className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 text-amber-400/70"
      />
      <Sparkles
        aria-hidden
        className="pointer-events-none absolute right-6 top-5 h-5 w-5 text-amber-300/80"
      />

      <p className="flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-700">
        <Trophy className="h-4 w-4" />
        {t('rkAchievement')}
        <Trophy className="h-4 w-4" />
      </p>

      {w && (
        <div className="mx-auto mt-5 w-fit rounded-full bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-600 p-[6px] shadow-[0_10px_28px_rgba(217,119,6,0.45)]">
          <img
            src={w.emblem}
            alt=""
            className="h-32 w-32 rounded-full bg-white object-contain"
          />
        </div>
      )}

      <h3 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-[#0d213f] sm:text-3xl">
        {notice.firstInWorld
          ? t('rkBadgeEarned').replace('{world}', worldName)
          : t('rkNewMerit').replace('{world}', worldName)}
      </h3>

      {notice.position ? (
        <p className="mt-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-6 py-2.5 text-lg font-bold text-white shadow-md">
            <Trophy className="h-5 w-5 text-amber-400" />
            {t('rkEnteredRanking')
              .replace('{world}', worldName)
              .replace('{position}', String(notice.position))}
          </span>
        </p>
      ) : (
        <p className="mt-3 text-base font-medium text-[#334155]">
          {t('rkCountsToward').replace('{world}', worldName)}
        </p>
      )}

      <Link
        href={ROUTES.ranking}
        className="mt-6 inline-block rounded-full bg-amber-500 px-7 py-3 text-base font-bold text-white shadow-md transition hover:bg-amber-600"
      >
        {t('rkSeeRanking')}
      </Link>
    </section>
  );
}
