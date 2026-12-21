import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { compassSheetMeta } from '@/lib/compassSheetsIndex';
import { studySheetLight } from '@/lib/studySheets/data';

// Porta pública da folha (21/dez/2026): já não há folhas grátis —
// até 20/dez/2026 as 6 folhas do piloto viviam aqui completas e
// jogáveis sem conta; a decisão do dono ("o cara testa só pelo
// modo demo; e sem folhas grátis também") fechou a amostra das
// folhas. Folha que existe → a porta de Unlock honesta (título e
// gancho públicos, o corpo vive no passe da licença ou no pack);
// folha que não existe → 404.
export default async function PublicStudySheetPage({
  params,
}: {
  params: Promise<{ sheet: string }>;
}) {
  const { sheet } = await params;
  const meta = compassSheetMeta(sheet);
  const light = meta ? studySheetLight(meta.id) : undefined;
  if (!light) notFound();

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1">
        <div className="mx-auto w-full max-w-6xl space-y-5">
          <Link href="/study-sheets" className="text-sm font-semibold text-[#0c1f3f] underline underline-offset-4">
            ← Study Sheets
          </Link>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
              Study Sheets · {light.world}
            </div>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0c1f3f]">
              {light.id} — {light.title}
            </h1>
            <p className="mt-1.5 text-[15px] text-slate-600">{light.hook}</p>
          </div>
          <section className="rounded-[24px] border border-[#d7dee8] bg-white p-6 text-center md:p-10">
            <Lock className="mx-auto h-8 w-8 text-[#d97706]" />
            <p className="mx-auto mt-3 max-w-xl font-display text-lg font-extrabold text-[#0c1f3f]">
              Esta folha abre com o passe da licença ou com o pack Study Sheets.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              As Study Sheets estão incluídas no passe de cada licença — ou no pack avulso
              da licença, C$39,90 por 12 meses. A amostra grátis da casa é o modo demo:
              questões reais, sem conta.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/study-sheets#packs"
                className="rounded-full bg-[#0c1f3f] px-5 py-2.5 font-semibold text-white"
              >
                Ver os packs
              </Link>
              <Link
                href="/sample-quiz"
                className="rounded-full border border-slate-300 px-5 py-2.5 font-semibold text-[#0c1f3f]"
              >
                Experimentar a demo
              </Link>
            </div>
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
