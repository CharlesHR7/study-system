import { notFound } from 'next/navigation';

import { openSheetIdsForUser, studySheetLicencesForUser } from '@/lib/studySheetsAccess';
import {
  appCanOpen,
  examCut,
  isSheetLicence,
  pathItemsForLicence,
  pathVolume,
} from '@/lib/studySheets/pathServer';
import { SHEET_COURSES } from '@/lib/studySheets/data';
import VolumeView from '@/components/study-sheets/VolumeView';

// Página do volume (app): cabeçalho, estatísticas, separadores
// Curso · Prática · Exame.
export default async function CompassVolumePage({
  params,
}: {
  params: Promise<{ licence: string; volume: string }>;
}) {
  const { licence, volume } = await params;
  if (!isSheetLicence(licence)) notFound();
  const access = (await studySheetLicencesForUser()) ?? [];
  const openSheets = await openSheetIdsForUser();
  const base = '/app/compass/sheets';
  const items = pathItemsForLicence(licence, base, appCanOpen(openSheets), `${base}/:slug`);
  const vol = pathVolume(licence, volume, items);
  if (!vol) notFound();
  const cut = examCut(licence);
  const course = SHEET_COURSES[licence];
  return (
    <VolumeView
      licence={licence}
      volume={vol}
      examFacts={course.examFacts}
      cutPct={cut.pct}
      cutOfficial={cut.official}
      base={base}
    />
  );
}
