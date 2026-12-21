import { notFound } from 'next/navigation';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import {
  examCut,
  isSheetLicence,
  pathItemsForLicence,
  pathVolumesForLicence,
  publicCanOpen,
} from '@/lib/studySheets/pathServer';
import PracticeHub from '@/components/study-sheets/PracticeHub';

// Hub público de prática da casa: as três portas sobre as folhas
// acessíveis sem conta (a amostra grátis) e o progresso por volume.
export default async function PublicPracticePage({
  params,
}: {
  params: Promise<{ licence: string }>;
}) {
  const { licence } = await params;
  if (!isSheetLicence(licence)) notFound();
  const base = '/study-sheets';
  const items = pathItemsForLicence(licence, base, publicCanOpen, '/study-sheets#passe');
  const volumes = pathVolumesForLicence(licence, items);
  const cut = examCut(licence);
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <PracticeHub
          licence={licence}
          volumes={volumes}
          items={items}
          cutPct={cut.pct}
          cutOfficial={cut.official}
          base={base}
        />
      </div>
      <SiteFooter />
    </div>
  );
}
