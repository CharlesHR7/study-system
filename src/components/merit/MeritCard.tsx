'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trophy } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import type { MeritMedal } from '@/lib/merit';
import { MeritMedals } from '@/components/merit/MeritMedals';
import { RankingVisibilityToggle } from '@/components/merit/RankingVisibilityToggle';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Cartão "Medalhas de mérito" da Minha Conta (caixa de medalhas do
 * desenho da portaria): as badges de mérito por licença do usuário,
 * o opt-out dos rankings e a porta pro ranking. Busca os dados em
 * /api/merit/me — dado de servidor, separado do restante da conta.
 */
export default function MeritCard() {
  const { t } = useLang();
  const [medals, setMedals] = useState<MeritMedal[]>([]);
  const [hidden, setHidden] = useState(false);
  const [showRealName, setShowRealName] = useState(false);
  const [loaded, setLoaded] = useState(false);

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
        // fail-soft: cartão mostra o estado vazio
      } finally {
        if (alive) setLoaded(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 font-display font-extrabold tracking-tight text-[#0b1e3a]">
          <Trophy className="h-5 w-5 text-[#d97706]" />
          {t('rkMedalsTitle')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {loaded ? (
          <MeritMedals medals={medals} />
        ) : (
          <p className="text-sm text-[#64748b]">{t('rkLoading')}</p>
        )}

        <div className="border-t border-[#e6ebf1] pt-4">
          <RankingVisibilityToggle
            hidden={hidden}
            onChange={setHidden}
            showRealName={showRealName}
            onShowRealNameChange={setShowRealName}
          />
        </div>

        <Button
          asChild
          size="sm"
          variant="outline"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a] hover:bg-[#e6ebf1]"
        >
          <Link href={ROUTES.ranking}>{t('rkSeeRanking')}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
