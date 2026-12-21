import { openSheetIdsForUser, studySheetLicencesForUser } from '@/lib/studySheetsAccess';
import { appCanOpen, pathItemsAll } from '@/lib/studySheets/pathServer';
import HouseEntry from '@/components/study-sheets/HouseEntry';

// Entrada das casas das Study Sheets (20/dez/2026, padrão
// aprovado): o aluno escolhe a casa (a licença) e retoma de onde
// parou. O acesso vem do servidor (passe da licença, pack avulso
// ou amostra grátis) — o cadeado é honesto; a rota da folha volta
// a conferir o acesso ao abrir.
export default async function CompassSheetsPage() {
  const access = (await studySheetLicencesForUser()) ?? [];
  const openSheets = await openSheetIdsForUser();
  const base = '/app/compass/sheets';
  const items = pathItemsAll(base, appCanOpen(openSheets), `${base}/:slug`);
  return <HouseEntry items={items} access={access} base={base} />;
}
