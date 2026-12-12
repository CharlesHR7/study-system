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
import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { getEasaTrack } from '@/lib/easa';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

// EASA One — home da trilha Category B3 (estrutura, 12/dez/2026): os
// módulos Part-66 da categoria, cada um no tamanho real do Appendix II.
// Todos coming_soon até o banco de cada um passar o pipeline de
// qualidade (lançamento 10/fev/2027). Sem cartão de desbloqueio: os
// produtos da família nascem na decisão comercial do proprietário.
export default function EasaLicenceHomePage() {
  const { t } = useLang();
  const track = getEasaTrack('easa-b3')!;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <span>{t('apEasaB3Name')}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          {t('apEasaB3Name')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('apEasaB3Desc')} {track.subcategories}
        </p>
      </div>

      {/* Em construção */}
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-base text-[#0d213f]">{t('easaBuildingTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#334155]">{t('easaBuildingBody')}</p>
        </CardContent>
      </Card>

      {/* Os módulos da trilha */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('easaModulesHeading')}
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title={t(('easaM' + 1 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 32, min: 40 })}
            href={ROUTES.module('easa-b3', 'm1')}
            moduleKey="easa-b3.m1"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 2 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 32, min: 40 })}
            href={ROUTES.module('easa-b3', 'm2')}
            moduleKey="easa-b3.m2"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 3 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 24, min: 30 })}
            href={ROUTES.module('easa-b3', 'm3')}
            moduleKey="easa-b3.m3"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 4 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 20, min: 25 })}
            href={ROUTES.module('easa-b3', 'm4')}
            moduleKey="easa-b3.m4"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 5 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 20, min: 25 })}
            href={ROUTES.module('easa-b3', 'm5')}
            moduleKey="easa-b3.m5"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 6 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 80, min: 100 })}
            href={ROUTES.module('easa-b3', 'm6')}
            moduleKey="easa-b3.m6"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 7 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 80, min: 100 }) + ' Plus 2 essay questions (20 min each) in the real exam.'}
            href={ROUTES.module('easa-b3', 'm7')}
            moduleKey="easa-b3.m7"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 8 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 24, min: 30 })}
            href={ROUTES.module('easa-b3', 'm8')}
            moduleKey="easa-b3.m8"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 9 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 28, min: 35 })}
            href={ROUTES.module('easa-b3', 'm9')}
            moduleKey="easa-b3.m9"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 10 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 44, min: 55 })}
            href={ROUTES.module('easa-b3', 'm10')}
            moduleKey="easa-b3.m10"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 11 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 60, min: 75 }) + ' Paper 11C (B3 aeroplanes), 60 questions.'}
            href={ROUTES.module('easa-b3', 'm11')}
            moduleKey="easa-b3.m11"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 16 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 76, min: 95 })}
            href={ROUTES.module('easa-b3', 'm16')}
            moduleKey="easa-b3.m16"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
          <ModuleShortcutCard
            title={t(('easaM' + 17 + 'Name') as DictKey)}
            description={fill(t('easaModuleLine'), { q: 32, min: 40 })}
            href={ROUTES.module('easa-b3', 'm17')}
            moduleKey="easa-b3.m17"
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
