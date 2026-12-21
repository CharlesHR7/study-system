import { STUDY_SHEETS, isFreeSheet, sheetLicences } from '@/lib/studySheets/data';
import { studySheetMeta } from '@/lib/studySheets/data';
import { studySheetLicencesForUser } from '@/lib/studySheetsAccess';
import StudySheetsHome, {
  type SheetListItem,
} from '@/components/study-sheets/StudySheetsHome';

// Casa das Study Sheets (20/dez/2026): as 79 folhas Compass promovidas
// ao padrão v3/v4. O acesso vem do servidor (passe da licença, pack
// avulso ou amostra grátis) — o cadeado da lista é honesto.
export default async function CompassSheetsPage() {
  const access = (await studySheetLicencesForUser()) ?? [];
  const items: SheetListItem[] = STUDY_SHEETS.map((s) => ({
    id: s.id,
    slug: studySheetMeta(s.id)?.slug ?? s.id.toLowerCase(),
    title: s.title,
    en: s.en,
    world: s.world,
    licences: sheetLicences(s.id),
    free: isFreeSheet(s.id),
    artFile: s.artFile,
    cards: s.cards,
  }));
  return <StudySheetsHome items={items} access={access} />;
}
