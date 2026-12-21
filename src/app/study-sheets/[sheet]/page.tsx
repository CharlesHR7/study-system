import Link from 'next/link';
import { notFound } from 'next/navigation';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { compassSheetMeta } from '@/lib/compassSheetsIndex';
import {
  getStudySheet,
  isFreeSheet,
  sheetLicences,
  studySheetMeta,
} from '@/lib/studySheets/data';
import { volumeOfSheet } from '@/lib/studySheets/volumes';
import StudySheetView from '@/components/study-sheets/StudySheetView';

// Folha de amostra pública (20/dez/2026): só as 6 folhas grátis do
// piloto (3 por licença) vivem aqui, completas e jogáveis sem conta.
// Qualquer outra folha → 404 honesto (vive dentro da app, no passe
// da licença ou no pack avulso).
export default async function PublicStudySheetPage({
  params,
}: {
  params: Promise<{ sheet: string }>;
}) {
  const { sheet } = await params;
  const meta = compassSheetMeta(sheet);
  const study = meta ? getStudySheet(meta.id) : undefined;
  if (!study || !isFreeSheet(study.id)) notFound();

  // Contexto do leitor no caminho das casas (versão pública): o
  // índice mostra o volume inteiro; as folhas fora da amostra
  // apontam para a porta dos packs, sem prometer abertura.
  const primary = sheetLicences(study.id)[0];
  const vol = volumeOfSheet(primary, study.id);
  const reader = vol
    ? {
        programme: vol.programme,
        volumeTitle: vol.title.pt,
        backHref: `/study-sheets/casa/${primary}/${vol.id}`,
        indexSheets: vol.sheetIds.map((id) => {
          const s = getStudySheet(id)!;
          const m = studySheetMeta(id);
          return {
            id,
            title: s.title,
            href: isFreeSheet(id)
              ? `/study-sheets/${m?.slug ?? id.toLowerCase()}`
              : '/study-sheets#packs',
          };
        }),
        practiseHref: `/study-sheets/casa/${primary}/pratica`,
      }
    : undefined;

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <div className="mx-auto w-full max-w-6xl space-y-5">
          <Link href="/study-sheets" className="text-sm font-semibold text-[#0c1f3f] underline underline-offset-4">
            ← Study Sheets
          </Link>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-600">
              Folha grátis · {study.world}
            </div>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0c1f3f]">
              {study.id} — {study.title}
            </h1>
            <p className="mt-1.5 text-[15px] text-slate-600">{study.hook}</p>
          </div>
          <StudySheetView
            sheet={study}
            legacyHref={`/app/compass/sheets/${sheet}?legacy=1`}
            reader={reader}
          />
          <section className="rounded-[24px] bg-[#0c1f3f] p-6 text-center text-white">
            <p className="font-display text-lg font-extrabold">
              Esta é 1 de 79 folhas.
            </p>
            <p className="mx-auto mt-1 max-w-lg text-sm text-slate-300">
              As Study Sheets estão incluídas no passe de cada licença — ou no pack avulso
              da licença, C$39,90 por 12 meses.
            </p>
            <Link
              href="/study-sheets"
              className="mt-4 inline-block rounded-full bg-amber-500 px-5 py-2.5 font-bold text-[#0c1f3f]"
            >
              Ver os packs
            </Link>
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
