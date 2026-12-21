import { notFound } from 'next/navigation';

import { openSheetIdsForUser, studySheetLicencesForUser } from '@/lib/studySheetsAccess';
import {
  appCanOpen,
  isSheetLicence,
  pathItemsForLicence,
  shelfPricing,
} from '@/lib/studySheets/pathServer';
import { volumesForLicence } from '@/lib/studySheets/volumes';
import HouseShelf from '@/components/study-sheets/HouseShelf';

// Prateleira da casa (app): um cartão por volume, avulso vs.
// bundle com os preços do registo.
export default async function CompassHousePage({
  params,
}: {
  params: Promise<{ licence: string }>;
}) {
  const { licence } = await params;
  if (!isSheetLicence(licence)) notFound();
  const access = (await studySheetLicencesForUser()) ?? [];
  const openSheets = await openSheetIdsForUser();
  const base = '/app/compass/sheets';
  const items = pathItemsForLicence(licence, base, appCanOpen(openSheets), `${base}/:slug`);
  return (
    <HouseShelf
      licence={licence}
      items={items}
      volumes={volumesForLicence(licence)}
      access={access}
      base={base}
      pricing={shelfPricing(licence)}
    />
  );
}
