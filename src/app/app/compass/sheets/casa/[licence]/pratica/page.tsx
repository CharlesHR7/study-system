import { notFound } from 'next/navigation';

import { openSheetIdsForUser, studySheetLicencesForUser } from '@/lib/studySheetsAccess';
import {
  appCanOpen,
  examCut,
  isSheetLicence,
  pathItemsForLicence,
  pathVolumesForLicence,
} from '@/lib/studySheets/pathServer';
import PracticeHub from '@/components/study-sheets/PracticeHub';

// Hub de prática da casa (app): contadores, continuar, as três
// portas e o progresso por volume com anéis.
export default async function CompassPracticePage({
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
  const volumes = pathVolumesForLicence(licence, items);
  const cut = examCut(licence);
  return (
    <PracticeHub
      licence={licence}
      volumes={volumes}
      items={items}
      cutPct={cut.pct}
      cutOfficial={cut.official}
      base={base}
    />
  );
}
