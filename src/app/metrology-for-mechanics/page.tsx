import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { SHEETS } from '@/lib/metrology/sheets.mjs';
import { METROLOGY_SAMPLE_IDS } from '@/lib/metrology/progress';
import MetrologySheetPlayer from '@/components/metrology/MetrologySheetPlayer';
import MetrologyHero from '@/components/metrology/MetrologyHero';

// Metrology for Mechanics — página pública (deploy autorizado pelo
// Charles em 20/dez/2026). Primeira tela diz o que é + preço/acesso;
// 3 folhas de amostra completas e jogáveis sem conta (1, 7, 15 —
// com o brief da ferramenta); Nível 0 grátis para registrados;
// completo avulso C$39,90/12 meses, add-on sobre qualquer bundle
// (os bundles mensais não incluem Metrology). Hero nas 4 línguas
// (MetrologyHero).
export const metadata = {
  title: 'Metrology for Mechanics — 3 folhas grátis | Hangar 101',
  description:
    'Medir como profissional — paquímetro, micrômetro, relógio comparador, tolerâncias — pelo método Hangar: brief da ferramenta, uma mudança por folha, exemplo anotado e ajuda a sumir de trás para a frente, correção até 100%, domínio 6/7 sozinho em 2 dias: 42 folhas, pacote do dia de ~20 min. Três folhas completas grátis, sem conta.',
  alternates: { canonical: '/metrology-for-mechanics' },
};

const SAMPLE_BLURBS: Record<string, string> = {
  '1': 'Thou: os milésimos de polegada que o hangar fala todo dia — “cinco thou” sem virar 0,05.',
  '7': 'Paquímetro em mm: a escala principal dá o inteiro, a linha do nônio que coincide entrega a fração. Com o brief completo da ferramenta.',
  '15': 'Micrômetro: bainha, traço de meio milímetro e tambor — a ordem certa, sem esquecer o 0,5. Direto do Nível 2, para espreitar onde a escada chega.',
};

export default function MetrologyForMechanicsPage() {
  const samples = METROLOGY_SAMPLE_IDS.map((id) => SHEETS.find((s) => s.id === id)).filter(
    (s): s is NonNullable<typeof s> => !!s,
  );
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1 space-y-6">
        <MetrologyHero />

        <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-7 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-10 md:py-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            Por que este método funciona
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a] md:text-3xl">
            Uma ferramenta por vez. Um padrão por folha.
          </h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            É o método Hangar, inspirado em folhas de passos pequenos, aplicado à medição do
            mecânico — para aprender sozinho, no seu ritmo: nada de aula longa de teoria. Cada
            folha abre o brief da ferramenta — diagrama numerado, partes nomeadas em português e
            inglês, como ler passo a passo e os cuidados — e muda uma coisa só em relação à
            anterior. Você domina um padrão de cada vez, com números novos, até fazer 6 dos 7
            sozinho na 1ª tentativa em 2 dias diferentes (os guiados não mascaram). A folha
            dominada volta na revisão espaçada (1→3→7→14→30 dias). Pacote do dia fechado, ~20
            minutos: revisões + confirmação ou reforço + 1 folha nova — terminar é a vitória do
            dia. No curso, um diagnóstico rápido coloca você um passo abaixo do seu limite, para
            partir fácil.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              [
                'Brief antes do exercício',
                'Ninguém lê um micrômetro sem conhecer as partes. Cada folha apresenta a ferramenta primeiro — bainha, tambor, catraca, vernier — e só depois pede a leitura.',
              ],
              [
                'A mãozinha que some',
                'O exemplo resolvido é anotado; o ex. 1 é quase idêntico; no ex. 2 falta só o último passo; no ex. 3 faltam os dois últimos. Do 4 ao 10, sozinho. A ajuda some de trás para a frente.',
              ],
              [
                'Números novos, sempre',
                'Cada tentativa gera medidas diferentes (com semente, para conferir a folha impressa) e desenhos dos instrumentos. Decorar a resposta não adianta: o que se repete é a leitura.',
              ],
              [
                'Rascunho seu, solução aqui',
                'Verificar só assinala o erro e o tipo — sinal trocado, casa decimal, conversão — sem revelar a resposta. Você corrige só a parte errada até 100%; a solução só abre após a 2ª falha. A 1ª tentativa fica registrada à parte.',
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-5 py-4">
                <h3 className="font-bold text-[#0b1e3a]">{t}</h3>
                <p className="mt-1.5 text-slate-700">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-slate-700">
            A escada: <b>Nível 0 · Medir bem</b> (6 folhas, grátis para registrados) →{' '}
            <b>Nível 1 · Paquímetro</b> → <b>Nível 2 · Micrômetro</b> →{' '}
            <b>Nível 3 · Relógio e folgas</b> → <b>Nível 4 · Tolerâncias e ajustes</b> →{' '}
            <b>Nível 5 · No hangar</b> — decisão serve/condena, calibração, repetibilidade, caso
            final. Sem garantia e sem magia: quem fecha o pacote de ~20 min por dia domina a
            escada; quem não faz, não domina. Experimente as três amostras abaixo e sinta o
            método na própria mão.
          </p>
        </section>

        {samples.map((s) => (
          <section
            key={s.id}
            className="rounded-[24px] border border-[#d7dee8] bg-slate-50 px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
              Amostra grátis · sem conta · {s.level}
            </p>
            <p className="mt-2 text-slate-700">{SAMPLE_BLURBS[s.id]}</p>
            <div className="mt-4">
              <MetrologySheetPlayer
                sheetId={s.id}
                mode="sample"
                backHref="/metrology-for-mechanics"
                backLabel="← Metrology for Mechanics"
              />
            </div>
          </section>
        ))}

        <section className="rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-7 md:px-10 md:py-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            A parte honesta
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a] md:text-3xl">
            Built on evidence. Driven by practice.
          </h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Repetição espaçada, um padrão de cada vez, ajuda que desaparece aos poucos — técnicas
            com suporte em pesquisa, as mesmas que fazem o aprendizado por passos pequenos
            funcionar há décadas. As folhas dão a estrutura. Mas nenhum método mede por você: o
            progresso vem de aparecer, ler o instrumento no rascunho e repetir com números novos.
            Sem atalhos.
          </p>
        </section>

        <section className="rounded-[24px] bg-[#0b1e3a] px-5 py-8 text-center text-white md:px-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Gostou? A escada continua daqui.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Crie sua conta grátis e abra o Nível 0 inteiro (6 folhas). O curso completo de 42
            folhas: C$39,90 por 12 meses, avulso — funciona como add-on sobre qualquer bundle
            (os bundles mensais não incluem Metrology).
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/auth/register?source=metrology_sample"
              className="inline-block rounded-full bg-amber-500 px-7 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400"
            >
              Criar conta grátis
            </Link>
            <Link
              href="/app/metrology"
              className="inline-block rounded-full border border-white/30 px-7 py-3 font-bold text-white"
            >
              Ir para o curso
            </Link>
          </div>
          <p className="mt-3 text-sm text-slate-400">Sem cartão para começar.</p>
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}
