import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { SHEETS } from '@/lib/math/sheets.mjs';
import { MATH_SAMPLE_IDS } from '@/lib/math/progress';
import MathSheetPlayer from '@/components/math/MathSheetPlayer';
import MathHero from '@/components/math/MathHero';

// Math for Mechanics — página pública (deploy autorizado pelo Charles
// em 20/dez/2026). Primeira tela diz o que é + preço/acesso; 3 folhas
// de amostra completas e jogáveis sem conta (3, 11A, 37); Nível 0
// grátis para registrados; completo C$39,90/12 meses, bundle
// Licença M + Math C$14,90/mês ou bundle completo Licença M +
// English + Math C$16,90/mês. Hero nas 4 línguas (MathHero).
export const metadata = {
  title: 'Math for Mechanics — 3 folhas grátis | Hangar 101',
  description:
    'A matemática que as provas de mecânico cobram, pelo método Hangar — uma mudança por folha, exemplo anotado e ajuda a sumir de trás para a frente, correção até 100%, domínio 6/7 sozinho em 2 dias: 84 folhas, pacote do dia de ~20 min. Três folhas completas grátis, sem conta.',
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
        <MathHero />

        <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-7 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-10 md:py-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            Por que este método funciona
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a] md:text-3xl">
            Um padrão por folha. Repetir até sair sozinho.
          </h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            É o método Hangar, inspirado em folhas de passos pequenos, aplicado à matemática do mecânico — para aprender sozinho, no seu ritmo: nada de aula longa de teoria.
            Primeiro a ideia, explicada como quem ensina uma criança — depois a conta, devagar.
            Cada folha muda uma coisa só em relação à anterior. Você domina um padrão de cada vez, com
            números novos, até fazer 6 dos 7 sozinho na 1ª tentativa em 2 dias diferentes (os guiados
            não mascaram). A folha dominada volta na revisão espaçada (1→3→7→14→30 dias). Pacote do
            dia fechado, ~20 minutos: 1 folha nova + revisões — terminar é a vitória do dia. No curso,
            um diagnóstico rápido coloca você um passo abaixo do seu limite, para partir fácil.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              [
                'A mãozinha que some',
                'Ex. 1 é o exemplo resolvido e anotado; o ex. 2 é quase idêntico e falta só o último passo; no ex. 3 faltam os dois últimos. Do 4 ao 10, sozinho. A ajuda some de trás para a frente — você nunca fica dependente dela.',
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
                'A conta faz-se no papel, como na prova. Aqui digita-se só a solução. Verificar só assinala os erros: você corrige só os errados até 100%, e a solução só aparece após a 2ª falha. Travou? Escada de ajuda — pergunta, exemplo, exemplo paralelo, solução. A 1ª tentativa fica registrada à parte.',
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-5 py-4">
                <h3 className="font-bold text-[#0b1e3a]">{t}</h3>
                <p className="mt-1.5 text-slate-700">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-slate-700">
            A escada: <b>Nível 0 · Sobrevivência</b> (13 folhas, grátis para registrados) →{' '}
            <b>Nível 1 · Medidas e fórmulas</b> → <b>Nível 2 · Geometria do hangar</b> →{' '}
            <b>Nível 3 · Física aplicada</b> → <b>Nível 4 · Elétrica e digital</b> →{' '}
            <b>Nível 5 · Prova e hangar</b>. Sem garantia e sem magia: quem fecha o pacote de ~20 min por dia
            domina a escada em três meses; quem não faz, não domina. Experimente as três amostras
            abaixo e sinta o método na própria mão.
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
              <MathSheetPlayer
                sheetId={s.id}
                mode="sample"
                backHref="/math-for-mechanics"
                backLabel="← Math for Mechanics"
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
            com suporte em pesquisa, as mesmas que fazem o aprendizado por passos pequenos funcionar há décadas. As
            folhas dão a estrutura. Mas nenhum método faz a sua parte por você: o progresso vem de
            aparecer, fazer a folha no rascunho e repetir com números novos. Sem atalhos.
          </p>
        </section>

        <section className="rounded-[24px] bg-[#0b1e3a] px-5 py-8 text-center text-white md:px-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Gostou? A escada continua daqui.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Crie sua conta grátis e abra o Nível 0 inteiro (13 folhas). O curso completo de 84
            folhas: C$39,90 por 12 meses, no bundle Licença M + Math por C$14,90/mês, ou no
            bundle completo Licença M + English + Math por C$16,90/mês. Matemática, inglês e
            licença, na mesma casa.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/auth/register?source=math_sample"
              className="inline-block rounded-full bg-amber-500 px-7 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400"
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
