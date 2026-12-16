'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { EASA_TRACKS, type EasaLicenceId } from '@/lib/easa';
import { getFamily } from '@/lib/families';

const TRACK_NAME_KEY: Record<EasaLicenceId, DictKey> = {
  'easa-a': 'apEasaAName',
  'easa-b1': 'apEasaB1Name',
  'easa-b2': 'apEasaB2Name',
  'easa-b3': 'apEasaB3Name',
};
const TRACK_DESC_KEY: Record<EasaLicenceId, DictKey> = {
  'easa-a': 'apEasaADesc',
  'easa-b1': 'apEasaB1Desc',
  'easa-b2': 'apEasaB2Desc',
  'easa-b3': 'apEasaB3Desc',
};
const TRACK_ROUTE: Record<EasaLicenceId, string> = {
  'easa-a': ROUTES.easaA,
  'easa-b1': ROUTES.easaB1,
  'easa-b2': ROUTES.easaB2,
  'easa-b3': ROUTES.easaB3,
};

/**
 * EASA One — home (a "portaria" da família EASA, irmã do FAA One).
 * Quatro trilhas de categoria Part-66 (A, B1, B2, B3), cada uma uma
 * licença com os seus módulos de estudo. ESTRUTURA (12/dez/2026) e
 * LANÇAMENTO no mesmo dia (flip aprovado pelo proprietário): os
 * módulos de lançamento estão activos; os restantes ficam
 * coming_soon até o banco de cada um passar o pipeline de qualidade.
 * Desenho em
 * ~/workspace/hangar101/auditoria/desenho-easa-one-2026-12-12.md.
 */
export default function EasaHomePage() {
  const { t } = useLang();
  // Flip (12/dez/2026): com a família 'live', o cartão "Em
  // construção" dá lugar ao cartão "Aberto" — os módulos continuam a
  // abrir progressivamente, um a um, pelas flags.
  const familyLive = getFamily('easa').status === 'live';

  return (
    <div className="space-y-6">
      {/* Voltar para o Lobby — o mesmo padrão das páginas editoriais. */}
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
          <Image src="/emblems/easa.png" alt="EASA One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>{t('easaFamBadge')}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            {t('easaFamTitle')}
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            {t('easaFamIntro')}
          </p>
        </div>
      </div>

      {/* Em construção ('coming') ou Aberto ('live', flip 12/dez/2026) */}
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-base text-[#0d213f]">{t(familyLive ? 'easaOpenTitle' : 'easaBuildingTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#334155]">{t(familyLive ? 'easaOpenBody' : 'easaBuildingBody')}</p>
        </CardContent>
      </Card>

      {/* As quatro trilhas */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('easaTracksHeading')}
        </h2>
        <p className="text-xs text-[#64748b]">
          {t('easaTracksNote')}
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          {EASA_TRACKS.map((track) => (
            <Link
              key={track.licenceId}
              href={TRACK_ROUTE[track.licenceId]}
              className="card-link-focus block transition hover:-translate-y-0.5"
            >
              <Card className="h-full rounded-[26px] border-[#d7dee8] bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base text-[#0d213f]">
                    <span>{t(TRACK_NAME_KEY[track.licenceId])}</span>
                    <ArrowRight className="h-4 w-4 text-[#64748b]" />
                  </CardTitle>
                  <CardDescription className="text-sm text-[#334155]">
                    {t(TRACK_DESC_KEY[track.licenceId])} {track.subcategories} · {track.modules.length} modules
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Exam Readiness Check (item 3 do plano de ataque, 16/dez/2026):
          diagnóstico cronometrado de 20 questões em 20 minutos sobre os
          módulos abertos da trilha, pontuado no servidor contra o
          corte real Part-66 de 75%. */}
      <section>
        <Link href="/app/easa/readiness" className="card-link-focus block transition hover:-translate-y-0.5">
          <Card className="rounded-[30px] border-[#f59e0b]/50 bg-amber-50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base text-[#0d213f]">
                <span>{t('rcTitle')}</span>
                <ArrowRight className="h-4 w-4 text-[#92400e]" />
              </CardTitle>
              <CardDescription className="text-sm text-[#334155]">{t('rcIntro')}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </section>

      {/* Nota obrigatória: preparação; quem licencia é a autoridade. */}
      <section>
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-base text-[#0d213f]">{t('easaNoteTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[#334155]">{t('easaNoteBody')}</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
