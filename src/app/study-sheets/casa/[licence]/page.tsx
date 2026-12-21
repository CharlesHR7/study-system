import { notFound } from 'next/navigation';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import {
  isSheetLicence,
  pathItemsForLicence,
  publicCanOpen,
  shelfPricing,
} from '@/lib/studySheets/pathServer';
import { volumesForLicence } from '@/lib/studySheets/volumes';
import { SHEET_COURSES } from '@/lib/studySheets/data';
import HouseShelf from '@/components/study-sheets/HouseShelf';

// Prateleira pública da casa: um cartão por volume (na FAA, um
// por handbook), avulso vs. bundle. Sem conta, só a amostra grátis
// abre — o resto mostra o cadeado honesto e a porta dos packs.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ licence: string }>;
}) {
  const { licence } = await params;
  if (!isSheetLicence(licence)) return {};
  return {
    title: `Study Sheets ${SHEET_COURSES[licence].name} — a prateleira da casa | Hangar 101`,
    alternates: { canonical: `/study-sheets/casa/${licence}` },
  };
}

export default async function PublicHousePage({
  params,
}: {
  params: Promise<{ licence: string }>;
}) {
  const { licence } = await params;
  if (!isSheetLicence(licence)) notFound();
  const base = '/study-sheets';
  const items = pathItemsForLicence(licence, base, publicCanOpen, '/study-sheets#packs');
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <HouseShelf
          licence={licence}
          items={items}
          volumes={volumesForLicence(licence)}
          access={[]}
          base={base}
          pricing={shelfPricing(licence)}
        />
      </div>
      <SiteFooter />
    </div>
  );
}
