'use client';

import React from 'react';
import { BookOpen } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import UnlockCard from '@/components/student/UnlockCard';
import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import {
  getEasaTrack,
  easaModuleStatus,
  trackAvailability,
  type EasaModuleId,
} from '@/lib/easa';
import { getFamily } from '@/lib/families';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

// EASA One — home da trilha Category A (estrutura, 12/dez/2026): os
// módulos Part-66 da categoria, cada um no tamanho real do Appendix II.
// Os módulos abrem um a um, conforme as flags (moduleFlags).
// Fiação comercial (12/dez/2026): os produtos da família existem
// no registro (lib/families) e o cartão de desbloqueio aparece
// quando a família virar 'live' — flip do proprietário.
export default function EasaLicenceHomePage() {
  const { t } = useLang();
  const track = getEasaTrack('easa-a')!;

  // Fiação comercial (12/dez/2026): a família só vende quando o
  // registro virar 'live' (flip do dono) — até lá fica o cartão
  // "Em construção". A disponibilidade e o estado de cada módulo
  // lêem-se das flags via lib/easa, nunca de texto escrito aqui.
  const familyLive = getFamily('easa').status === 'live';
  const avail = trackAvailability('easa-a');
  const statusBadge = (moduleId: string) =>
    easaModuleStatus('easa-a', moduleId as EasaModuleId) === 'active'
      ? t('pvLive')
      : t('hmComingSoon');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <span>{t('apEasaAName')}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          {t('apEasaAName')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('apEasaADesc')} {track.subcategories}
        </p>
      </div>

      {/* Desbloqueio (família 'live') ou Em construção ('coming') */}
      {familyLive ? (
        <UnlockCard productId="easa-a" />
      ) : (
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-base text-[#0d213f]">{t('easaBuildingTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[#334155]">{t('easaBuildingBody')}</p>
          </CardContent>
        </Card>
      )}

      {/* Os módulos da trilha */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('easaModulesHeading')}
        </h2>

        <p className="text-sm text-[#334155]">
          {fill(t('easaAvailSummary'), {
            available: avail.available.length,
            total: avail.total,
          })}
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title={t(('easaM' + 1 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 16, min: 20 })}
            href={ROUTES.module('easa-a', 'm1')}
            moduleKey="easa-a.m1"
            badgeText={statusBadge('m1')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 2 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 32, min: 40 })}
            href={ROUTES.module('easa-a', 'm2')}
            moduleKey="easa-a.m2"
            badgeText={statusBadge('m2')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 3 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 20, min: 25 })}
            href={ROUTES.module('easa-a', 'm3')}
            moduleKey="easa-a.m3"
            badgeText={statusBadge('m3')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 5 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 20, min: 25 })}
            href={ROUTES.module('easa-a', 'm5')}
            moduleKey="easa-a.m5"
            badgeText={statusBadge('m5')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 6 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 52, min: 65 })}
            href={ROUTES.module('easa-a', 'm6')}
            moduleKey="easa-a.m6"
            badgeText={statusBadge('m6')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 7 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 76, min: 95 }) + ' Plus 2 essay questions (20 min each) in the real exam.'}
            href={ROUTES.module('easa-a', 'm7')}
            moduleKey="easa-a.m7"
            badgeText={statusBadge('m7')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 8 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 24, min: 30 })}
            href={ROUTES.module('easa-a', 'm8')}
            moduleKey="easa-a.m8"
            badgeText={statusBadge('m8')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 9 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 28, min: 35 })}
            href={ROUTES.module('easa-a', 'm9')}
            moduleKey="easa-a.m9"
            badgeText={statusBadge('m9')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 10 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 32, min: 40 })}
            href={ROUTES.module('easa-a', 'm10')}
            moduleKey="easa-a.m10"
            badgeText={statusBadge('m10')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 11 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 108, min: 135 }) + ' A1/A2 only. Paper sizes: 11A (turbine) 108 questions, 11B (piston) 72 questions — variants become deck sections. ' + t('easaM11ALevelNote')}
            href={ROUTES.module('easa-a', 'm11')}
            moduleKey="easa-a.m11"
            badgeText={statusBadge('m11')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 12 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 100, min: 125 }) + ' A3/A4 only.'}
            href={ROUTES.module('easa-a', 'm12')}
            moduleKey="easa-a.m12"
            badgeText={statusBadge('m12')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 15 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 60, min: 75 }) + ' A1/A3 only (turbine).'}
            href={ROUTES.module('easa-a', 'm15')}
            moduleKey="easa-a.m15"
            badgeText={statusBadge('m15')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 16 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 52, min: 65 }) + ' A2/A4 only (piston).'}
            href={ROUTES.module('easa-a', 'm16')}
            moduleKey="easa-a.m16"
            badgeText={statusBadge('m16')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 17 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 20, min: 25 }) + ' A1/A2 only.'}
            href={ROUTES.module('easa-a', 'm17')}
            moduleKey="easa-a.m17"
            badgeText={statusBadge('m17')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>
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
