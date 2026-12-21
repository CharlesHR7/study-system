import React from 'react';
import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import MethodNotes from '@/components/english/MethodNotes';

// English for Mechanics — página pública do curso. Desde 21/dez/2026
// (ordem do dono: "nada de graça mais") as 3 lições de amostra que
// viviam aqui fecharam: a amostra da casa é só a demo; o curso abre
// com o passe do English.
// Método: diálogo da vida real do hangar → notas → 5 chunks →
// shadowing → exercícios → missão. Texto 100% da casa.

export const metadata = {
  title: 'English for Mechanics — inglês para falantes de português | Hangar 101',
  description:
    'Curso de inglês feito para falantes de português, dentro da aviação: diálogos do hangar, áudio, frases prontas e missão real — 100 lições em 5 níveis, do primeiro dia ao walkaround. A amostra da casa é a demo.',
  alternates: { canonical: '/english-for-mechanics' },
};

export default function EnglishForMechanicsPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full space-y-6">
        <header className="rounded-[24px] bg-[#0b1e3a] text-white px-5 py-8 md:px-10 md:py-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101 · English for Mechanics · para falantes de português</p>
          <h1 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight md:text-5xl">
            Você não precisa de inglês genérico.<br />Precisa falar <span className="text-amber-400">no hangar</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            Curso de inglês feito para falantes de português. Diálogos da vida real do mecânico — primeiro dia, ferramentas, supervisor, rampa, passover —
            com áudio, frases prontas e missão de verdade. O propósito é um só: <b>fazer você falar de verdade</b>,
            não decorar regra. São <b>100 lições em 5 níveis</b>, mais o módulo de entrevista — o curso abre com o passe do English.
          </p>
          <p className="mt-4 max-w-2xl text-slate-200">
            Inspirado no método clássico de diálogos diários — validado por gerações de alunos no
            mundo inteiro —, adaptado à vida do mecânico: diálogo curto todos os dias, ouvir antes
            de ler, repetir em voz alta até sair natural. Você <b>fala desde a primeira lição</b>,
            não depois de meses de teoria.
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Quer sentir o material da casa antes? A amostra é a <b>demo</b> — aberta, até sem conta.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/demo/human-factors-one" className="rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400">
              Experimentar a demo
            </Link>
            <Link href="/pricing" className="rounded-full border border-white/30 px-6 py-3 font-bold text-white">
              Ver o passe do English
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            {['15 min por dia', 'Ouvir antes de ler', 'Chunks, não gramática', 'Missão real no hangar'].map((s) => (
              <span key={s} className="rounded-full border border-white/25 px-3 py-1">{s}</span>
            ))}
          </div>
        </header>

        <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-7 md:px-10 md:py-9 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Por que este método funciona</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a] md:text-3xl">Você não trava por falta de vocabulário. Trava porque nunca falou a frase em voz alta.</h2>
          <p className="mt-3 text-slate-700 max-w-3xl">
            É o problema de quase todo mecânico brasileiro lá fora: lê o manual, entende a prova —
            mas na hora de pedir uma ferramenta, reportar um defeito ou falar com o supervisor, a frase
            não sai. Inglês genérico não resolve isso, porque ninguém no hangar fala como livro.
            Aqui você aprende <b>o inglês como o nativo fala</b> — <i>grab, buddy, good eye, here you go</i> —
            dentro das situações reais do seu trabalho.
          </p>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {[
              ['Frases inteiras, não palavras soltas', 'O cérebro guarda blocos prontos — chunks. Você não monta “Can I borrow your ratchet?” palavra por palavra na hora do aperto: ela sai inteira, porque já saiu da sua boca dezenas de vezes.'],
              ['Ouvir e repetir, não decorar regra', 'Cada lição é um diálogo curto com áudio. Você ouve, repete por cima copiando o ritmo (shadowing) e só depois olha a tradução. É assim que criança aprende — e é assim que adulto aprende a falar, não a conjugar.'],
              ['Uma situação real por dia', 'Primeiro dia, ferramentas, walkaround, supervisor, passover, entrevista. Quinze minutos por dia numa cena que você vai viver de verdade vale mais que duas horas de gramática no domingo.'],
              ['Missão no hangar de verdade', 'Toda lição termina com uma missão: usar uma frase no trabalho real. A frase que você usou com gente de verdade nunca mais sai da cabeça — ela vira sua.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-5 py-4">
                <h3 className="font-bold text-[#0b1e3a]">{t}</h3>
                <p className="mt-1.5 text-slate-700">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-slate-700 max-w-3xl">
            A meta do curso é levar você do A1 ao B2 — e abrir caminho para o C1. Sem garantia: nível não se compra, constrói-se praticando. Ninguém fica fluente em 30 dias. O que este método entrega é
            <b> comunicação funcional no ambiente de manutenção</b> — você falando desde a primeira
            lição, destravando cena por cena, até o inglês deixar de ser o muro entre você e o
            trabalho lá fora.
          </p>
        </section>

        <MethodNotes />


        <section className="rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-7 md:px-10 md:py-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">A parte honesta</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a] md:text-3xl">Built on evidence. Driven by practice.</h2>
          <p className="mt-3 text-slate-700 max-w-3xl">
            O método usa técnicas com suporte em pesquisa — diálogos progressivos, ouvir, repetir,
            falar em voz alta desde a primeira lição. As lições dão a estrutura e as ferramentas.
            Mas nenhum professor e nenhum método fazem a sua parte por você: o progresso vem de
            aparecer todo dia, praticar e usar o que aprendeu. Sem atalhos, sem magia — se você
            não praticar, não vai melhorar. Nenhum curso muda isso.
          </p>
        </section>

        <section className="rounded-[24px] bg-[#0b1e3a] text-white px-5 py-8 md:px-10 text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">O curso completo abre com o passe.</h2>
          <p className="mt-3 text-slate-200 max-w-xl mx-auto">
            São 100 lições em 5 níveis dentro do Hangar 101, mais o módulo de entrevista —
            no bundle Licença M + Inglês ou só o English. A conta é grátis e a demo é aberta;
            o estudo abre com o passe. Inglês e licença, na mesma casa.
          </p>
          <Link href="/auth/register?source=english_sample"
            className="mt-5 inline-block rounded-full bg-amber-500 px-7 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400">
            Criar conta grátis
          </Link>
          <p className="mt-3 text-sm text-slate-400">Sem cartão para a conta e para a demo.</p>
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}
