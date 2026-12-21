import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';

import { loadCompassSheet } from '@/lib/compassSheets.server';
import { compassSheetMeta } from '@/lib/compassSheetsIndex';
import {
  STUDY_SHEET_META,
  sheetLicences,
  studySheetLight,
  studySheetMeta,
  SHEET_PACK_PRODUCT,
} from '@/lib/studySheets/data';
import { getStudySheet } from '@/lib/studySheets/data.server';
import { volumeOfSheet } from '@/lib/studySheets/volumes';
import { hasStudySheetAccess } from '@/lib/studySheetsAccess';
import { checkoutReviewHref } from '@/lib/checkoutClient';
import type { CheckoutProduct } from '@/lib/checkoutClient';
import StudySheetView from '@/components/study-sheets/StudySheetView';
import CompassSheetClient from './CompassSheetClient';

// Folha individual (20/dez/2026): se a folha Compass foi promovida a
// Study Sheet v2, serve o leitor novo (caso → nota → painel →
// pegadinhas → fixação → SRS) com a porta do entitlement; o leitor
// legado fica como reserva para qualquer folha fora do lote.
export default async function CompassSheetPage({
  params,
  searchParams,
}: {
  params: Promise<{ sheet: string }>;
  searchParams: Promise<{ legacy?: string }>;
}) {
  const { sheet } = await params;
  const { legacy } = await searchParams;
  const meta = compassSheetMeta(sheet);
  const study = meta ? getStudySheet(meta.id) : undefined;

  // Legado como reserva (correção de rumo, 20/dez/2026): a folha
  // Compass original completa continua acessível nesta mesma rota
  // com ?legacy=1 — nada foi apagado nem substituído.
  // PORTA (auditoria de acessos, 21/dez/2026): o resumão legado é a
  // base verbatim das Study Sheets — servi-lo sem entitlement a
  // qualquer conta registada furava por completo o paywall do
  // leitor novo (folha paga inteira via ?legacy=1). Mesma régua do
  // leitor: amostra grátis aberta; o resto só com passe da licença
  // ou pack. Sem acesso e com Study Sheet, cai no ramo de baixo,
  // que mostra a porta de compra; sem Study Sheet, 404.
  if (legacy === '1') {
    const loadedLegacy = await loadCompassSheet(sheet);
    if (loadedLegacy) {
      if (await hasStudySheetAccess(loadedLegacy.meta.id)) {
        return (
          <CompassSheetClient
            id={loadedLegacy.meta.id}
            title={loadedLegacy.meta.title}
            blocks={loadedLegacy.blocks}
          />
        );
      }
      if (!study) notFound();
    }
  }

  if (study) {
    const allowed = await hasStudySheetAccess(study.id);
    if (!allowed) {
      const licence = sheetLicences(study.id)[0];
      const pack = SHEET_PACK_PRODUCT[licence] as CheckoutProduct;
      return (
        <div className="mx-auto max-w-3xl space-y-5">
          <section className="rounded-[24px] border border-[#d7dee8] bg-white p-6 text-center md:p-10">
            <Lock className="mx-auto h-8 w-8 text-[#d97706]" />
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#0d213f]">
              {study.id} — {study.title}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-slate-600">
              Esta Study Sheet está incluída no passe da licença e no pack Study Sheets
              desta licença (C$39,90 / 12 meses). A amostra grátis da casa é o modo
              demo — e o passo 1 do método é: a folha ensina → o banco treina → o
              simulado prova.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href={checkoutReviewHref(pack, 'one-time')}
                className="rounded-full bg-[#0d213f] px-5 py-2.5 font-semibold text-white"
              >
                Pack Study Sheets — C$39,90
              </Link>
              <Link
                href="/study-sheets"
                className="rounded-full border border-slate-300 px-5 py-2.5 font-semibold text-[#0d213f]"
              >
                Ver as Study Sheets
              </Link>
            </div>
          </section>
        </div>
      );
    }
    const idx = STUDY_SHEET_META.findIndex((s) => s.id === study.id);
    const nextSheet = STUDY_SHEET_META[idx + 1];
    const nextMeta = nextSheet ? compassSheetMeta(nextSheet.id) : undefined;
    // Contexto do leitor no caminho das casas: a casa primária
    // desta folha, o volume dela, o índice do volume e a volta.
    const base = '/app/compass/sheets';
    const primary = sheetLicences(study.id)[0];
    const vol = volumeOfSheet(primary, study.id);
    const inVolume = vol?.sheetIds ?? [];
    const volPos = inVolume.indexOf(study.id);
    const nextInVolume =
      volPos >= 0 && volPos < inVolume.length - 1 ? inVolume[volPos + 1] : undefined;
    const nextInVolumeMeta = nextInVolume ? studySheetMeta(nextInVolume) : undefined;
    const reader = vol
      ? {
          programme: vol.programme,
          volumeTitle: vol.title.pt,
          backHref: `${base}/casa/${primary}/${vol.id}`,
          indexSheets: inVolume.map((id) => {
            const s = studySheetLight(id)!;
            const m = studySheetMeta(id);
            return {
              id,
              title: s.title,
              href: `${base}/${m?.slug ?? id.toLowerCase()}`,
            };
          }),
          practiseHref: `${base}/casa/${primary}/pratica`,
        }
      : undefined;
    return (
      <div className="mx-auto max-w-6xl space-y-5">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
            Study Sheets · {study.world}
          </div>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0d213f]">
            {study.id} — {study.title}
          </h1>
          <p className="mt-1.5 text-[15px] text-slate-600">{study.hook}</p>
        </div>
        <StudySheetView
          sheet={study}
          legacyHref={`/app/compass/sheets/${sheet}?legacy=1`}
          reader={reader}
          nextHref={
            nextInVolume && nextInVolumeMeta
              ? `/app/compass/sheets/${nextInVolumeMeta.slug}`
              : nextSheet && nextMeta
                ? `/app/compass/sheets/${nextMeta.slug}`
                : undefined
          }
        />
      </div>
    );
  }

  const loaded = await loadCompassSheet(sheet);
  if (!loaded) notFound();
  // Mesma porta do legado (auditoria de acessos, 21/dez/2026): uma
  // folha Compass fora do lote Study Sheets também é conteúdo do
  // pack/passe — fail-closed com a régua geral.
  if (!(await hasStudySheetAccess(loaded.meta.id))) notFound();
  return (
    <CompassSheetClient
      id={loaded.meta.id}
      title={loaded.meta.title}
      blocks={loaded.blocks}
    />
  );
}
