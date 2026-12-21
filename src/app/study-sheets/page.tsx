import Link from 'next/link';
import { Check } from 'lucide-react';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import {
  FREE_SHEETS_BY_LICENCE,
  SHEET_PACK_PRODUCT,
  STUDY_SHEETS,
  countForLicence,
  getStudySheet,
  studySheetMeta,
  type SheetLicence,
} from '@/lib/studySheets/data';
import { checkoutReviewHref } from '@/lib/checkoutClient';
import type { CheckoutProduct } from '@/lib/checkoutClient';
import StudySheetsHero from '@/components/study-sheets/StudySheetsHero';
import { pathItemsAll, publicCanOpen } from '@/lib/studySheets/pathServer';
import HouseEntry from '@/components/study-sheets/HouseEntry';

// Study Sheets — página pública (20/dez/2026, ordem do Charles:
// produzir tudo, um único deploy). Primeira tela diz o que é; 3
// folhas grátis sem conta por licença (a união é o piloto aprovado);
// incluídas no passe de cada licença; pack avulso por licença
// C$39,90/12 meses. Sem promessa de aprovação — a promessa é o
// método: a folha ensina → o banco treina → o simulado prova.
export const metadata = {
  title: 'Study Sheets — as notas antes do banco de questões | Hangar 101',
  description:
    '79 folhas, um tópico por folha: o caso real, a nota que ensina na ordem da apostila oficial, a pegadinha de prova marcada, 6 questões de fixação e revisão espaçada. Incluídas no passe de cada licença; pack avulso C$39,90/12 meses. 3 folhas grátis por licença, sem conta.',
  alternates: { canonical: '/study-sheets' },
};

const LICENCE_LABEL: Record<SheetLicence, string> = {
  ame: 'AME — Transport Canada',
  faa: 'FAA A&P',
  anac: 'ANAC MMA',
  easa: 'EASA Part-66',
};

const FREE_BLURB: Record<string, string> = {
  C01: 'Conversões: o erro de unidade que pôs um 767 a planar — e que é o distrator padrão do tópico.',
  C04: 'Hardware e torque: 84 parafusos 0,66 mm mais finos tiraram um para-brisa a 17.300 pés.',
  C06: 'Corrosão: a célula que come o avião por dentro — ânodo, cátodo, eletrólito e caminho metálico.',
  C09: 'Peso e balanceamento: CG é momento total ÷ peso total — com os pesos e sinais do estado novo.',
  C10: 'Eletricidade básica: segue a corrente — série, paralelo e o disjuntor que protege o fio.',
  P05: 'Ignição: o P-lead partido que deixa o magneto “quente” com o interruptor em OFF.',
};

export default function StudySheetsPage() {
  const freeIds = Array.from(new Set(Object.values(FREE_SHEETS_BY_LICENCE).flat()));
  const freeSheets = freeIds
    .map((id) => getStudySheet(id))
    .filter((s): s is NonNullable<typeof s> => !!s);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1 space-y-6">
        <StudySheetsHero />

        {/* O caminho das casas (20/dez/2026, padrão aprovado): a
            entrada das 4 casas — cada casa abre a sua prateleira de
            volumes; sem conta, a amostra grátis de cada casa joga. */}
        <HouseEntry
          items={pathItemsAll('/study-sheets', publicCanOpen, '/study-sheets#packs')}
          access={[]}
          base="/study-sheets"
        />

        <section className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-7 shadow-sm md:px-10 md:py-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
            Como funciona cada folha
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0c1f3f] md:text-3xl">
            Um tópico. Uma folha. Tudo à vista.
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              [
                'O caso real abre',
                'Cada folha começa pelo acidente ou pelo defeito real que mostra por que aquele tópico importa — com link pro caso completo na revista, quando ele tem um. Quem sabe o porquê, estuda diferente.',
              ],
              [
                'A nota ensina a apostila',
                'O subtópico explicado na ordem do manual oficial — fonte e código da prova no topo — com ilustração numerada, as peças nomeadas em português e inglês e o bloco “como funciona”. Não é resumo por alto: é a página da apostila, ensinada.',
              ],
              [
                'Diagrama exato onde precisa',
                'Onde o assunto pede precisão — esquema elétrico, geometria do CG, célula de corrosão, circuito do magneto — entra um diagrama técnico com símbolos e ligações certas, conferido contra a fonte oficial. Ilustração mostra; diagrama prova.',
              ],
              [
                'Pegadinha marcada + fixação',
                'As armadilhas do tópico vêm marcadas e classificadas (unidade, palavra, número, exceção, conceito, passo). A folha fecha com 6 questões de fixação com o porquê na hora — e os pontos-chave viram cartões de revisão espaçada (erro → amanhã; acerto → 3→7→14→30 dias). Domínio: ≥5/6 na 1ª tentativa em 2 dias diferentes.',
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-slate-50 px-5 py-4">
                <h3 className="font-bold text-[#0c1f3f]">{t}</h3>
                <p className="mt-1.5 text-slate-700">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="gratis"
          className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-7 shadow-sm md:px-10 md:py-9"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
            Grátis, sem conta
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0c1f3f] md:text-3xl">
            3 folhas por licença — completas e jogáveis
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {freeSheets.map((s) => {
              const slug = studySheetMeta(s.id)?.slug ?? s.id.toLowerCase();
              return (
                <Link
                  key={s.id}
                  href={`/study-sheets/${slug}`}
                  className="block rounded-2xl border border-[#d7dee8] px-5 py-4 transition hover:border-amber-400 hover:shadow-md"
                >
                  <div className="text-xs font-bold uppercase tracking-wide text-[#64748b]">
                    {s.id} · {s.world}
                  </div>
                  <div className="mt-1 font-bold text-[#0c1f3f]">{s.title}</div>
                  <p className="mt-1 text-sm text-slate-600">{FREE_BLURB[s.id] ?? s.hook}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          id="packs"
          className="scroll-mt-24 rounded-[30px] border border-[#d7dee8] bg-white px-5 py-7 shadow-sm md:px-10 md:py-9"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
            Os packs por licença
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0c1f3f] md:text-3xl">
            Incluído no passe — ou avulso, C$39,90
          </h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Quem tem o passe da licença já tem as Study Sheets dela incluídas, sem custo
            extra. Sem o passe, cada licença tem o seu pack avulso: compra única,
            12 meses, o tronco comum conta em todos os packs.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {(Object.keys(LICENCE_LABEL) as SheetLicence[]).map((licence) => {
              const product = SHEET_PACK_PRODUCT[licence] as CheckoutProduct;
              return (
                <div key={licence} className="rounded-2xl bg-slate-50 px-5 py-5">
                  <div className="font-bold text-[#0c1f3f]">Study Sheets — {LICENCE_LABEL[licence]}</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#0c1f3f]">
                    C$39.90
                    <span className="ml-2 align-middle font-sans text-sm font-medium text-slate-500">
                      / 12 meses · {countForLicence(licence)} folhas
                    </span>
                  </div>
                  <div className="mt-2 flex gap-2 text-sm font-medium text-emerald-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {FREE_SHEETS_BY_LICENCE[licence].length} folhas grátis sem conta — e
                      incluído no passe {LICENCE_LABEL[licence]}
                    </span>
                  </div>
                  <Link
                    href={checkoutReviewHref(product, 'one-time')}
                    className="mt-4 inline-block rounded-full bg-[#0c1f3f] px-5 py-2.5 font-semibold text-white"
                  >
                    Comprar o pack
                  </Link>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-slate-500">
            Total da casa: {STUDY_SHEETS.length} folhas únicas — o tronco comum (práticas
            padrão, célula, motor e aviónica) serve as quatro licenças; cada agência soma as
            suas folhas de regulação e de profundidade.
          </p>
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}
