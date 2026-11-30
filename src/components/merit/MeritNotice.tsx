'use client';

import React from 'react';
import Link from 'next/link';
import { Trophy } from 'lucide-react';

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
 */
export function MeritNotice({ notice }: { notice: MeritNoticeData }) {
  const { t } = useLang();
  const w = meritWorld(notice.world);
  const nameKey = MERIT_WORLD_NAME_KEYS[notice.world];
  const worldName = nameKey ? t(nameKey) : notice.world;

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-[#fffbeb] p-4 text-left">
      {w && (
        <img
          src={w.emblem}
          alt=""
          className="h-12 w-12 shrink-0 rounded-full object-contain"
        />
      )}
      <div className="min-w-0 space-y-1">
        <p className="flex items-center gap-1.5 text-sm font-bold text-[#0d213f]">
          <Trophy className="h-4 w-4 text-[#d97706]" />
          {notice.firstInWorld
            ? t('rkBadgeEarned').replace('{world}', worldName)
            : t('rkNewMerit').replace('{world}', worldName)}
        </p>
        <p className="text-sm text-[#334155]">
          {notice.position
            ? t('rkEnteredRanking')
                .replace('{world}', worldName)
                .replace('{position}', String(notice.position))
            : t('rkCountsToward').replace('{world}', worldName)}
        </p>
        <Link
          href={ROUTES.ranking}
          className="inline-block text-sm font-semibold text-[#b45309] underline"
        >
          {t('rkSeeRanking')}
        </Link>
      </div>
    </div>
  );
}
