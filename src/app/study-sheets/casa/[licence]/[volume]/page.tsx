import { notFound } from 'next/navigation';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import {
  examCut,
  isSheetLicence,
  pathItemsForLicence,
  pathVolume,
  publicCanOpen,
} from '@/lib/studySheets/pathServer';
import { SHEET_COURSES } from '@/lib/studySheets/data';
import VolumeView from '@/components/study-sheets/VolumeView';

// Página pública do volume: cabeçalho, estatísticas, separadores
// Curso · Prática · Exame — a amostra grátis do volume joga sem
// conta; o resto vive no passe da licença.
export default async function PublicVolumePage({
  params,
}: {
  params: Promise<{ licence: string; volume: string }>;
}) {
  const { licence, volume } = await params;
  if (!isSheetLicence(licence)) notFound();
  const base = '/study-sheets';
  const items = pathItemsForLicence(licence, base, publicCanOpen, '/study-sheets#passe');
  const vol = pathVolume(licence, volume, items);
  if (!vol) notFound();
  const cut = examCut(licence);
  const course = SHEET_COURSES[licence];
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <VolumeView
          licence={licence}
          volume={vol}
          examFacts={course.examFacts}
          cutPct={cut.pct}
          cutOfficial={cut.official}
          base={base}
        />
      </div>
      <SiteFooter />
    </div>
  );
}
