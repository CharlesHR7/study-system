import React from 'react';
import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

// English for Mechanics — 2 lições de amostra públicas (sem conta),
// autorizadas pelo Charles em 19/dez/2026 para mostrar a cliente.
// Método: diálogo da vida real do hangar → notas → 5 chunks →
// shadowing → exercícios → missão. Texto 100% da casa.

export const metadata = {
  title: 'English for Mechanics — 2 lições grátis | Hangar 101',
  description:
    'Aprenda inglês dentro da aviação: diálogos do hangar, áudio, frases prontas e missão real. Duas lições completas grátis, sem conta — do primeiro dia às ferramentas.',
  alternates: { canonical: '/english-for-mechanics' },
};

type Line = { who: string; en: string; pt: string };
type Lesson = {
  n: string; title: string; outcome: string; img: string; imgAlt: string;
  audio?: string; dialogue: Line[]; notes: string[];
  chunks: [string, string][]; exercises: string[]; answers: string; mission: string;
};

const LESSONS: Lesson[] = [
  {
    n: 'Lição 1', title: 'First Day at the Hangar — Primeiro dia no hangar',
    outcome: 'Hoje você sai capaz de cumprimentar, dizer seu nome e dizer: “I’m the new technician.”',
    img: '/english/first-day.webp', imgAlt: 'Mecânico novo chegando ao hangar com sua caixa de ferramentas',
    audio: '/english/lesson1-dialogue.mp3',
    dialogue: [
      { who: 'Rafael', en: 'Good morning.', pt: 'Bom dia.' },
      { who: 'Mike', en: 'Good morning. Can I help you?', pt: 'Bom dia. Posso ajudar você?' },
      { who: 'Rafael', en: 'Yes, please. I’m Rafael. I’m the new technician.', pt: 'Sim, por favor. Eu sou o Rafael. Sou o técnico novo.' },
      { who: 'Mike', en: 'Nice to meet you, Rafael. I’m Mike.', pt: 'Prazer em conhecer você, Rafael. Eu sou o Mike.' },
      { who: 'Rafael', en: 'Nice to meet you too.', pt: 'Prazer também.' },
      { who: 'Mike', en: 'Welcome to the hangar. Is this your first day?', pt: 'Bem-vindo ao hangar. É o seu primeiro dia?' },
      { who: 'Rafael', en: 'Yes, it is. I’m a little nervous.', pt: 'Sim, é. Estou um pouco nervoso.' },
      { who: 'Mike', en: 'Don’t worry. Everyone is nervous on the first day.', pt: 'Não se preocupe. Todo mundo fica nervoso no primeiro dia.' },
      { who: 'Rafael', en: 'Thank you. Where do I go now?', pt: 'Obrigado. Para onde eu vou agora?' },
      { who: 'Mike', en: 'Come with me. The supervisor is in the office.', pt: 'Venha comigo. O supervisor está no escritório.' },
      { who: 'Rafael', en: 'OK. Do I need my documents?', pt: 'Está bem. Preciso dos meus documentos?' },
      { who: 'Mike', en: 'Yes. Your passport and your licence, please.', pt: 'Sim. Seu passaporte e sua licença, por favor.' },
      { who: 'Rafael', en: 'Here they are.', pt: 'Aqui estão.' },
      { who: 'Mike', en: 'Perfect. Let’s go.', pt: 'Perfeito. Vamos.' },
    ],
    notes: [
      '“I’m the new technician” — a frase mais importante do seu primeiro dia. I’m é I am contraído; no trabalho é sempre I’m.',
      '“Nice to meet you” — prazer em conhecer você. A resposta: “Nice to meet you too” (too = também).',
      '“Can I help you?” — frase padrão de quem recebe alguém.',
      '“Don’t worry” — não se preocupe. Você vai ouvir muito. Um dia vai dizer a outro novato.',
      '“Here they are” — entregando documentos (mais de um). Um só: “Here it is.”',
    ],
    chunks: [
      ['Good morning. I’m Rafael.', 'Bom dia. Eu sou o Rafael. (troque pelo seu nome)'],
      ['I’m the new technician.', 'Sou o técnico novo.'],
      ['Nice to meet you.', 'Prazer em conhecer você.'],
      ['Where do I go now?', 'Para onde eu vou agora?'],
      ['Thank you very much.', 'Muito obrigado.'],
    ],
    exercises: [
      'Complete: Good ______. · Can I ______ you? · I’m the new ______. · Nice to ______ you. · Where do I ______ now?',
      'Traduza em voz alta: Sou o técnico novo. · É o meu primeiro dia. · Estou um pouco nervoso. · Preciso dos meus documentos?',
      'Reordene: new / I’m / technician / the → ? · go / Where / I / now / do? → ?',
      'Responda em inglês: Is this Rafael’s first day? · Where is the supervisor?',
    ],
    answers: 'Complete: morning · help · technician · meet · go. Traduza: I’m the new technician. · It’s my first day. · I’m a little nervous. · Do I need my documents? Reordene: I’m the new technician. · Where do I go now? Responda: Yes, it is. · In the office.',
    mission: 'Amanhã, cumprimente alguém com “Good morning” e diga seu nome em inglês — mesmo que a conversa continue em português depois.',
  },
  {
    n: 'Lição 5', title: 'Tools: The Names — Ferramentas: os nomes',
    outcome: 'Hoje você sai capaz de nomear as ferramentas mais comuns e pedir uma emprestada — sem apontar e sem travar.',
    img: '/english/tools-names.webp', imgAlt: 'Ferramentas de mecânico etiquetadas em inglês sobre a bancada',
    audio: '/english/lesson5-dialogue.mp3',
    dialogue: [
      { who: 'Mike', en: 'OK, Rafael. Open your toolbox. What do you have?', pt: 'OK, Rafael. Abra sua caixa de ferramentas. O que você tem?' },
      { who: 'Rafael', en: 'Wrenches, sockets, screwdrivers…', pt: 'Chaves de boca, soquetes, chaves de fenda…' },
      { who: 'Mike', en: 'Good. This is a ratchet. And these are pliers.', pt: 'Bom. Isto é uma catraca. E estes são alicates.' },
      { who: 'Rafael', en: 'Ratchet. Pliers. And this?', pt: 'Catraca. Alicates. E isto?' },
      { who: 'Mike', en: 'Safety-wire pliers. For safety wire. Very important.', pt: 'Alicate de freno. Para arame de freno. Muito importante.' },
      { who: 'Rafael', en: 'Safety wire. In Brazil we say “freno”.', pt: 'Arame de freno. No Brasil a gente diz “freno”.' },
      { who: 'Mike', en: 'Here it is safety wire. Do you have a flashlight?', pt: 'Aqui é safety wire. Você tem uma lanterna?' },
      { who: 'Rafael', en: 'Yes, and a hammer. The ladder is over there.', pt: 'Sim. E um martelo, e uma escada está ali.' },
      { who: 'Mike', en: 'Can I borrow your ratchet for a minute?', pt: 'Posso pegar sua catraca emprestada por um minuto?' },
      { who: 'Rafael', en: 'Sure. Here you go.', pt: 'Claro. Aqui está.' },
      { who: 'Mike', en: 'Thanks. A good box is a mechanic’s best friend.', pt: 'Obrigado. Uma boa caixa é a melhor amiga do mecânico.' },
      { who: 'Rafael', en: 'My toolbox is old, but it still works well.', pt: 'Minha caixa de ferramentas é velha, mas ainda funciona bem.' },
    ],
    notes: [
      'Os nomes de cor: wrench (chave de boca) · socket (soquete) · ratchet (catraca) · screwdriver (chave de fenda) · pliers (alicate) · hammer (martelo) · flashlight (lanterna) · ladder (escada).',
      'Safety wire — o arame de freno. E o alicate dele: safety-wire pliers. Sem esses dois nomes, você não trabalha lá fora.',
      '“Can I borrow…?” — pedir emprestado. Resposta boa: “Sure. Here you go.”',
      'Gíria de hangar: “box” é a caixa de ferramentas. “My box” = minha caixa. Todo mecânico fala assim.',
      '“What do you have?” / “Do you have…?” — serve para ferramenta, peça e documento.',
    ],
    chunks: [
      ['What do you have?', 'O que você tem?'],
      ['Do you have a flashlight?', 'Você tem uma lanterna?'],
      ['Can I borrow your ratchet?', 'Posso pegar sua catraca emprestada?'],
      ['Sure. Here you go.', 'Claro. Aqui está.'],
      ['This is a ratchet.', 'Isto é uma catraca. (troque a ferramenta)'],
    ],
    exercises: [
      'Nomeie: chave de boca = ? · catraca = ? · alicate = ? · lanterna = ? · arame de freno = safety ? · escada = ?',
      'Traduza em voz alta: Você tem um martelo? · Posso pegar sua chave emprestada? · Isto é um soquete.',
      'Reordene: borrow / Can / I / ratchet / your? → ? · have / you / Do / flashlight / a? → ?',
      'Responda em inglês: What does Rafael have in his box? · What does Mike borrow?',
    ],
    answers: 'Nomeie: wrench · ratchet · pliers · flashlight · wire · ladder. Traduza: Do you have a hammer? · Can I borrow your wrench? · This is a socket. Reordene: Can I borrow your ratchet? · Do you have a flashlight? Responda: Wrenches, sockets, screwdrivers, a flashlight and a hammer. · Rafael’s ratchet.',
    mission: 'Nomeie em inglês, em voz alta, 5 ferramentas da sua caixa real. Amanhã, mais 5.',
  },
];

function LessonBlock({ l }: { l: Lesson }) {
  return (
    <section className="rounded-[30px] border border-[#d7dee8] bg-white shadow-sm overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={l.img} alt={l.imgAlt} className="w-full aspect-[16/7] object-cover" />
      <div className="px-5 py-6 md:px-8 md:py-8">
        <p className="text-xs font-bold tracking-[0.18em] text-orange-600 uppercase">{l.n} · amostra grátis · 15 minutos</p>
        <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#0c1f3f]">{l.title}</h2>
        <p className="mt-2 text-slate-600">{l.outcome}</p>

        <h3 className="mt-7 font-bold text-[#0c1f3f]">1 · O diálogo — ouça primeiro, depois leia junto</h3>
        {l.audio ? (
          <audio controls preload="metadata" src={l.audio} className="mt-3 w-full" />
        ) : (
          <p className="mt-2 text-sm text-slate-500">Leia em voz alta, papel por papel — o áudio desta lição chega com o curso completo.</p>
        )}
        <div className="mt-4 space-y-2">
          {l.dialogue.map((d, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-1 md:gap-4 rounded-xl bg-slate-50 px-4 py-2.5">
              <p className="text-slate-800"><b className="text-[#0c1f3f]">{d.who}:</b> {d.en}</p>
              <p className="text-slate-500 text-sm md:text-base">{d.pt}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-7 font-bold text-[#0c1f3f]">2 · Notas rápidas</h3>
        <ul className="mt-2 space-y-1.5 text-slate-700 list-disc pl-5">
          {l.notes.map((n, i) => <li key={i}>{n}</li>)}
        </ul>

        <h3 className="mt-7 font-bold text-[#0c1f3f]">3 · Os 5 chunks — frases prontas, de cor</h3>
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          {l.chunks.map(([en, pt], i) => (
            <div key={i} className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
              <p className="font-bold text-[#0c1f3f]">{en}</p>
              <p className="text-sm text-slate-600">{pt}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-7 font-bold text-[#0c1f3f]">4 · Shadowing — repita por cima</h3>
        <p className="mt-2 text-slate-700">Ouça (ou leia) uma vez sem falar. Depois repita cada fala do Rafael <b>junto</b>, em voz alta, copiando o ritmo. Inverta: seja o Mike. Por fim, feche o texto e diga os 5 chunks de memória. Travou? Volta ao passo 1 e lê de novo — repetir é o método, não sinal de falha.</p>

        <h3 className="mt-7 font-bold text-[#0c1f3f]">5 · Exercícios — em voz alta, gabarito só depois</h3>
        <ol className="mt-2 space-y-1.5 text-slate-700 list-decimal pl-5">
          {l.exercises.map((e, i) => <li key={i}>{e}</li>)}
        </ol>
        <details className="mt-3 rounded-xl bg-slate-50 px-4 py-3">
          <summary className="cursor-pointer font-semibold text-[#0c1f3f]">Gabarito (só depois de tentar)</summary>
          <p className="mt-2 text-slate-700">{l.answers}</p>
        </details>

        <h3 className="mt-7 font-bold text-[#0c1f3f]">6 · Missão no hangar</h3>
        <p className="mt-2 rounded-xl bg-[#0c1f3f] text-white px-4 py-3">{l.mission}</p>
      </div>
    </section>
  );
}

export default function EnglishForMechanicsPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full space-y-6">
        <header className="rounded-[30px] bg-[#0c1f3f] text-white px-5 py-8 md:px-10 md:py-12">
          <p className="text-xs font-bold tracking-[0.2em] text-orange-400 uppercase">Hangar 101 · English for Mechanics</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold leading-tight">
            Você não precisa de inglês genérico.<br />Precisa falar <span className="text-orange-400">no hangar</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            Diálogos da vida real do mecânico — primeiro dia, ferramentas, supervisor, rampa, passover —
            com áudio, frases prontas e missão de verdade. O propósito é um só: <b>fazer você falar de verdade</b>,
            não decorar regra. Abaixo, <b>duas lições completas, grátis e sem conta</b>. Faça a primeira agora.
          </p>
          <p className="mt-4 max-w-2xl text-slate-200">
            Inspirado no método clássico de diálogos diários — validado por gerações de alunos no
            mundo inteiro —, adaptado à vida do mecânico: diálogo curto todos os dias, ouvir antes
            de ler, repetir em voz alta até sair natural. Você <b>fala desde a primeira lição</b>,
            não depois de meses de teoria.
          </p>
          <p className="mt-2 text-sm text-slate-300">
            As amostras abaixo são a <b>Lição 1</b> (primeiro dia) e a <b>Lição 5</b> (ferramentas)
            do curso — você começa do zero e já espreita onde vai chegar em poucos dias.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            {['15 min por dia', 'Ouvir antes de ler', 'Chunks, não gramática', 'Missão real no hangar'].map((s) => (
              <span key={s} className="rounded-full border border-white/25 px-3 py-1">{s}</span>
            ))}
          </div>
        </header>

        {LESSONS.map((l) => <LessonBlock key={l.n} l={l} />)}

        <section className="rounded-[30px] bg-[#0c1f3f] text-white px-5 py-8 md:px-10 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold">Gostou? O curso completo continua daqui.</h2>
          <p className="mt-3 text-slate-200 max-w-xl mx-auto">
            Crie sua conta grátis e continue: o curso completo vive dentro do Hangar 101,
            junto do banco de questões da sua licença. Inglês e licença, na mesma casa.
          </p>
          <Link href="/auth/register?source=english_sample"
            className="mt-5 inline-block rounded-full bg-orange-500 hover:bg-orange-600 px-7 py-3 font-bold text-white">
            Criar conta grátis
          </Link>
          <p className="mt-3 text-sm text-slate-400">Sem cartão para começar.</p>
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}
