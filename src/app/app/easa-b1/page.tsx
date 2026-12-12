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

// EASA One — home da trilha Category B1 (estrutura, 12/dez/2026): os
// módulos Part-66 da categoria, cada um no tamanho real do Appendix II.
// Os módulos abrem um a um, conforme as flags (moduleFlags).
// Fiação comercial (12/dez/2026): os produtos da família existem
// no registro (lib/families) e o cartão de desbloqueio aparece
// quando a família virar 'live' — flip do proprietário.
export default function EasaLicenceHomePage() {
  const { t } = useLang();
  const track = getEasaTrack('easa-b1')!;

  // Fiação comercial (12/dez/2026): a família só vende quando o
  // registro virar 'live' (flip do dono) — até lá fica o cartão
  // "Em construção". A disponibilidade e o estado de cada módulo
  // lêem-se das flags via lib/easa, nunca de texto escrito aqui.
  const familyLive = getFamily('easa').status === 'live';
  const avail = trackAvailability('easa-b1');
  const statusBadge = (moduleId: string) =>
    easaModuleStatus('easa-b1', moduleId as EasaModuleId) === 'active'
      ? t('pvLive')
      : t('hmComingSoon');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <span>{t('apEasaB1Name')}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          {t('apEasaB1Name')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('apEasaB1Desc')} {track.subcategories}
        </p>
      </div>

      {/* Desbloqueio (família 'live') ou Em construção ('coming') */}
      {familyLive ? (
        <UnlockCard productId="easa-b1" />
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
            description={fill(t('easaModuleLine'), { q: 32, min: 40 })}
            href={ROUTES.module('easa-b1', 'm1')}
            moduleKey="easa-b1.m1"
            badgeText={statusBadge('m1')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 2 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 52, min: 65 })}
            href={ROUTES.module('easa-b1', 'm2')}
            moduleKey="easa-b1.m2"
            badgeText={statusBadge('m2')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 3 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 52, min: 65 })}
            href={ROUTES.module('easa-b1', 'm3')}
            moduleKey="easa-b1.m3"
            badgeText={statusBadge('m3')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 4 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 20, min: 25 })}
            href={ROUTES.module('easa-b1', 'm4')}
            moduleKey="easa-b1.m4"
            badgeText={statusBadge('m4')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 5 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 40, min: 50 })}
            href={ROUTES.module('easa-b1', 'm5')}
            moduleKey="easa-b1.m5"
            badgeText={statusBadge('m5')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 6 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 80, min: 100 })}
            href={ROUTES.module('easa-b1', 'm6')}
            moduleKey="easa-b1.m6"
            badgeText={statusBadge('m6')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 7 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 80, min: 100 }) + ' Plus 2 essay questions (20 min each) in the real exam.'}
            href={ROUTES.module('easa-b1', 'm7')}
            moduleKey="easa-b1.m7"
            badgeText={statusBadge('m7')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 8 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 24, min: 30 })}
            href={ROUTES.module('easa-b1', 'm8')}
            moduleKey="easa-b1.m8"
            badgeText={statusBadge('m8')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 9 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 28, min: 35 })}
            href={ROUTES.module('easa-b1', 'm9')}
            moduleKey="easa-b1.m9"
            badgeText={statusBadge('m9')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 10 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 44, min: 55 })}
            href={ROUTES.module('easa-b1', 'm10')}
            moduleKey="easa-b1.m10"
            badgeText={statusBadge('m10')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 11 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 140, min: 175 }) + ' B1.1/B1.2 only. Paper sizes: 11A (turbine) 140 questions, 11B (piston) 100 questions — variants become deck sections.'}
            href={ROUTES.module('easa-b1', 'm11')}
            moduleKey="easa-b1.m11"
            badgeText={statusBadge('m11')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 12 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 128, min: 160 }) + ' B1.3/B1.4 only.'}
            href={ROUTES.module('easa-b1', 'm12')}
            moduleKey="easa-b1.m12"
            badgeText={statusBadge('m12')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 15 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 92, min: 115 }) + ' B1.1/B1.3 only (turbine).'}
            href={ROUTES.module('easa-b1', 'm15')}
            moduleKey="easa-b1.m15"
            badgeText={statusBadge('m15')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 16 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 76, min: 95 }) + ' B1.2/B1.4 only (piston).'}
            href={ROUTES.module('easa-b1', 'm16')}
            moduleKey="easa-b1.m16"
            badgeText={statusBadge('m16')}
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 17 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 32, min: 40 }) + ' B1.1/B1.2 only.'}
            href={ROUTES.module('easa-b1', 'm17')}
            moduleKey="easa-b1.m17"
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
