import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { SHEETS } from '@/lib/math/sheets.mjs';
import { MATH_SAMPLE_IDS } from '@/lib/math/progress';
import MathSheetPlayer from '@/components/math/MathSheetPlayer';

// Math for Mechanics — página pública (deploy autorizado pelo Charles
// em 20/dez/2026). Primeira tela diz o que é + preço/acesso; 3 folhas
// de amostra completas e jogáveis sem conta (3, 11A, 37); Nível 0
// grátis para registados; completo C$39,90/12 meses ou bundle
// Licença M + English + Math C$16,90/mês.
export const metadata = {
  title: 'Math for Mechanics — 3 folhas grátis | Hangar 101',
  description:
    'A matemática que as provas de mecânico cobram, no método Kumon: 84 folhas, 3 exercícios guiados e 7 sozinho, números novos a cada tentativa. Três folhas completas grátis, sem conta.',
  alternates: { canonical: '/math-for-mechanics' },
};

const SAMPLE_BLURBS: Record<string, string> = {
  '3': 'Frações de polegada como os calços (shims) do hangar — somar e tirar espessuras sem travar.',
  '11A': 'Média de medições e de consumos: repartir igual, achar o valor que falta, voltar ao total.',
  '37': 'Torque T = F × d: o torque no parafuso, a força na mão e o tamanho da chave. Direto do Nível 3, para espreitar onde a escada chega.',
};

export default function MathForMechanicsPage() {
  const samples = MATH_SAMPLE_IDS.map((id) => SHEETS.find((s) => s.id === id)).filter(
    (s): s is NonNullable<typeof s> => !!s,
  );
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <div className="page-shell w-full flex-1 space-y-6">
        <header className="rounded-[30px] bg-[#0c1f3f] px-5 py-8 text-white md:px-10 md:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Hangar 101 · Math for Mechanics
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
            Você não precisa de matemática genérica.
            <br />
            Precisa da conta <span className="text-orange-400">da prova e do hangar</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            84 folhas em 6 níveis, no método Kumon: <b>3 exercícios guiados com a mãozinha a
            sumir, 7 sozinho</b>, números novos a cada tentativa. Faça no seu rascunho e digite só
            a solução. Domínio: <b>9/10</b>. Frações de calço, média de medições, torque, lei de
            Ohm, peso e balanceamento — só o que a prova cobra e o hangar usa.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <b className="block text-lg">3 folhas grátis</b>
              <span className="text-sm text-slate-300">
                Sem conta, logo abaixo: Folhas 3, 11A e 37, completas e jogáveis.
              </span>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <b className="block text-lg">Nível 0 grátis registado</b>
              <span className="text-sm text-slate-300">
                Crie a conta grátis e abra as 13 folhas de sobrevivência.
              </span>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              <b className="block text-lg">Completo: C$39,90/12 meses</b>
              <span className="text-sm text-slate-300">
                Ou bundle Licença M + English + Math por C$16,90/mês.
              </span>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/auth/register?source=math_sample"
              className="rounded-full bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600"
            >
              Criar conta grátis
            </Link>
            <Link
              href="/app/math"
              className="rounded-full border border-white/30 px-7 py-3 font-bold text-white"
            >
              Ver o curso (84 folhas)
            </Link>
          </div>
          <p className="mt-3 text-sm text-slate-400">Sem cartão para começar.</p>
        </header>

        <section className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-7 shadow-sm md:px-10 md:py-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
            Por que este método funciona
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0c1f3f] md:text-3xl">
            Um padrão por folha. Repetir até sair sozinho.
          </h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            É o método Kumon aplicado à matemática do mecânico: nada de aula longa de teoria.
            Primeiro a ideia, explicada como quem ensina uma criança — depois a conta, devagar.
            Você domina um padrão de cada vez, com números novos a cada tentativa, até fazer 9/10
            sem ajuda. A folha dominada volta na revisão espaçada (1→3→7→14→30 dias), para não
            esquecer. Imprima a folha, faça no papel, confira aqui.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              [
                'A mãozinha que some',
                'Ex. 1 resolvido passo a passo, ex. 2 parcial, ex. 3 só com dica. Do 4 ao 10, sozinho. Você nunca fica olhando para uma folha em branco sem saber por onde começar — e nunca fica dependente da ajuda.',
              ],
              [
                'Números novos, sempre',
                'Cada tentativa gera números diferentes (com semente, para conferir a folha impressa). Decorar a resposta não adianta: o que se repete é o padrão. Domínio só conta com números novos.',
              ],
              [
                'Só a matemática que importa',
                'Nada de matemática genérica de escola. Cada folha nasce de uma conta real: espessura de calço, média de consumo, torque na chave, corrente no fio, centro de gravidade.',
              ],
              [
                'Rascunho seu, solução aqui',
                'A conta faz-se no papel, como na prova. Aqui digita-se só a solução — vírgula decimal e fração valem. Errou? O feedback diz onde, inclusive a armadilha clássica de cada padrão.',
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-slate-50 px-5 py-4">
                <h3 className="font-bold text-[#0c1f3f]">{t}</h3>
                <p className="mt-1.5 text-slate-700">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-slate-700">
            A escada: <b>Nível 0 · Sobrevivência</b> (13 folhas, grátis registado) →{' '}
            <b>Nível 1 · Medidas e fórmulas</b> → <b>Nível 2 · Geometria do hangar</b> →{' '}
            <b>Nível 3 · Física aplicada</b> → <b>Nível 4 · Elétrica e digital</b> →{' '}
            <b>Nível 5 · Prova e hangar</b>. Sem garantia e sem magia: quem faz uma folha por dia
            domina a escada em três meses; quem não faz, não domina. Experimente as três amostras
            abaixo e sinta o método na própria mão.
          </p>
        </section>

        {samples.map((s) => (
          <section
            key={s.id}
            className="rounded-[30px] border border-[#d7dee8] bg-slate-50 px-5 py-6 shadow-sm md:px-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
              Amostra grátis · sem conta · {s.level}
            </p>
            <p className="mt-2 text-slate-700">{SAMPLE_BLURBS[s.id]}</p>
            <div className="mt-4">
              <MathSheetPlayer
                sheetId={s.id}
                mode="sample"
                backHref="/math-for-mechanics"
                backLabel="← Math for Mechanics"
              />
            </div>
          </section>
        ))}

        <section className="rounded-[30px] border border-orange-200 bg-orange-50 px-5 py-7 md:px-10 md:py-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
            A parte honesta
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0c1f3f] md:text-3xl">
            Built on evidence. Driven by practice.
          </h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Repetição espaçada, um padrão de cada vez, ajuda que desaparece aos poucos — técnicas
            com suporte em pesquisa, as mesmas que fazem o método Kumon funcionar há décadas. As
            folhas dão a estrutura. Mas nenhum método faz a sua parte por você: o progresso vem de
            aparecer, fazer a folha no rascunho e repetir com números novos. Sem atalhos.
          </p>
        </section>

        <section className="rounded-[30px] bg-[#0c1f3f] px-5 py-8 text-center text-white md:px-10">
          <h2 className="text-2xl font-extrabold md:text-3xl">Gostou? A escada continua daqui.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Crie sua conta grátis e abra o Nível 0 inteiro (13 folhas). O curso completo de 84
            folhas: C$39,90 por 12 meses, ou no bundle Licença M + English + Math por
            C$16,90/mês. Matemática, inglês e licença, na mesma casa.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/auth/register?source=math_sample"
              className="inline-block rounded-full bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600"
            >
              Criar conta grátis
            </Link>
            <Link
              href="/app/math"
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
