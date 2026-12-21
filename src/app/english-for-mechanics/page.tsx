import React from 'react';
import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import RepeatDrill from '@/components/english/RepeatDrill';
import MethodNotes from '@/components/english/MethodNotes';

// English for Mechanics — 3 lições de amostra públicas (sem conta),
// autorizadas pelo Charles em 19/dez/2026 para mostrar a cliente.
// Método: diálogo da vida real do hangar → notas → 5 chunks →
// shadowing → exercícios → missão. Texto 100% da casa.

export const metadata = {
  title: 'English for Mechanics — inglês para falantes de português · 3 lições grátis | Hangar 101',
  description:
    'Curso de inglês feito para falantes de português, dentro da aviação: diálogos do hangar, áudio, frases prontas e missão real. Três lições completas grátis, sem conta — do primeiro dia ao walkaround.',
  alternates: { canonical: '/english-for-mechanics' },
};

type Line = { who: string; en: string; pt: string };
type Lesson = {
  n: string; title: string; outcome: string; img: string; imgAlt: string;
  audio?: string; diagram?: boolean; dialogue: Line[]; notes: string[];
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
  {
    n: 'Lição 9', title: 'Walkaround: Small Aircraft — Volta ao avião pequeno',
    outcome: 'Hoje você sai capaz de fazer a volta a um avião pequeno nomeando as partes — e reportar o que encontrou.',
    img: '/english/walkaround.webp', imgAlt: 'Avião pequeno na rampa com mecânicos fazendo walkaround',
    audio: '/english/lesson9-dialogue.mp3', diagram: true,
    dialogue: [
      { who: 'Mike', en: 'OK, Rafael. Walkaround with me. Start at the nose.', pt: 'OK, Rafael. Volta ao avião comigo. Comece pelo nariz.' },
      { who: 'Rafael', en: 'At the nose. Propeller and spinner look good.', pt: 'No nariz. Hélice e cone parecem bons.' },
      { who: 'Mike', en: 'Check the cowling. Any oil leak?', pt: 'Confira a capotagem. Algum vazamento de óleo?' },
      { who: 'Rafael', en: 'No leak. The cowling is clean and dry.', pt: 'Sem vazamento. A capotagem está limpa e seca.' },
      { who: 'Mike', en: 'Good. Now the windshield, then the wing.', pt: 'Bom. Agora o para-brisa, depois a asa.' },
      { who: 'Rafael', en: 'Windshield is clear. Leading edge… wait. I see a small dent here.', pt: 'Para-brisa limpo. Bordo de ataque… espera. Vejo uma pequena mossa aqui.' },
      { who: 'Mike', en: 'Good eye. Point to it. Take a photo, please.', pt: 'Bom olho. Aponte para ela. Tire uma foto, por favor.' },
      { who: 'Rafael', en: 'Photo taken. Is it a problem?', pt: 'Foto tirada. É um problema?' },
      { who: 'Mike', en: 'Probably old, but we report everything.', pt: 'Provavelmente antiga, mas a gente reporta tudo.' },
      { who: 'Rafael', en: 'Report everything. Got it. Aileron and flap next?', pt: 'Reportar tudo. Entendi. Aileron e flap a seguir?' },
      { who: 'Mike', en: 'Yes. Move them slowly. Then the landing gear and the tire.', pt: 'Sim. Mova devagar. Depois o trem de pouso e o pneu.' },
      { who: 'Rafael', en: 'Aileron moves free. Tire looks good. Chocks are in.', pt: 'Aileron move livre. Pneu parece bom. Calços colocados.' },
      { who: 'Mike', en: 'Tail next. Rudder, elevator — and watch your head.', pt: 'Cauda a seguir. Leme, profundor — e cuidado com a cabeça.' },
      { who: 'Rafael', en: 'Rudder free, elevator free. Pitot tube is clear, antenna is OK.', pt: 'Leme livre, profundor livre. Tubo pitot livre, antena OK.' },
      { who: 'Mike', en: 'Good walkaround, Rafael. Slow and careful.', pt: 'Boa volta, Rafael. Devagar e com cuidado.' },
      { who: 'Rafael', en: 'Slow and careful. Like a good mechanic.', pt: 'Devagar e com cuidado. Como um bom mecânico.' },
    ],
    notes: [
      'As partes, na ordem da volta: nose (nariz) · propeller (hélice) · spinner (cone) · cowling (capotagem) · windshield (para-brisa) · wing (asa) · leading edge (bordo de ataque) · aileron · flap · landing gear (trem de pouso) · tire (pneu) · tail (cauda) · rudder (leme) · elevator (profundor) · pitot tube · antenna.',
      '“I see a small dent here” — descrever o que encontrou: I see + coisa + here. Troque: a leak (vazamento), a crack (trinca), ice (gelo).',
      '“Look good / looks good” — parecem bons / parece bom. E “clean and dry” para sem vazamento.',
      '“Good eye” — bom olho, elogio de hangar para quem encontra defeito. Guarde para usar.',
      '“We report everything” — reportamos tudo. Não decidir sozinho se é problema: apontar, fotografar, reportar.',
    ],
    chunks: [
      ['Start at the nose.', 'Comece pelo nariz.'],
      ['I see a small dent here.', 'Vejo uma pequena mossa aqui.'],
      ['Any oil leak?', 'Algum vazamento de óleo?'],
      ['Watch your head.', 'Cuidado com a cabeça.'],
      ['We report everything.', 'A gente reporta tudo.'],
    ],
    exercises: [
      'Nomeie: nariz = ? · hélice = ? · asa = ? · bordo de ataque = leading ? · trem de pouso = landing ? · cauda = ? · leme = ?',
      'Traduza em voz alta: Vejo um vazamento aqui. · O pneu parece bom. · Cuidado com a cabeça. · Tire uma foto, por favor.',
      'Reordene: nose / the / at / Start → ? · dent / a / see / I / small / here → ? · everything / report / We → ?',
      'Responda em inglês: Where do they start? · What does Rafael find on the wing? · What does Mike ask him to do?',
    ],
    answers: 'Nomeie: nose · propeller · wing · edge · gear · tail · rudder. Traduza: I see a leak here. · The tire looks good. · Watch your head. · Take a photo, please. Reordene: Start at the nose. · I see a small dent here. · We report everything. Responda: At the nose. · A small dent. · Take a photo (and report it).',
    mission: 'Descreva em inglês uma coisa que você vê no trabalho: “I see…” — qualquer coisa, em voz alta. Depois nomeie 5 partes do avião mais perto de você.',
  },
];

function WalkaroundDiagram() {
  const stops: [number, number, string][] = [
    [400, 42, '1 nose'], [478, 92, '2 cowling'], [478, 150, '3 windshield'],
    [560, 205, '4 wing · leading edge'], [560, 268, '5 aileron · flap'],
    [478, 300, '6 gear · tire'], [452, 408, '7 tail · rudder · elevator'],
  ];
  return (
    <figure className="mt-4 rounded-2xl bg-[#0b1e3a] px-4 py-4">
      <svg viewBox="0 0 800 470" className="w-full h-auto" role="img" aria-label="Mapa do walkaround visto de cima, com X no bordo de ataque onde está a mossa">
        {/* fuselage top view */}
        <ellipse cx="400" cy="235" rx="34" ry="205" fill="#dbe7f5" />
        <circle cx="400" cy="38" r="16" fill="#f97316" />
        <rect x="392" y="10" width="16" height="34" rx="7" fill="#94a3b8" />
        {/* wings */}
        <path d="M400 185 L120 235 L120 262 L400 245 Z" fill="#bcd2ea" />
        <path d="M400 185 L680 235 L680 262 L400 245 Z" fill="#bcd2ea" />
        {/* tail */}
        <path d="M400 400 L300 445 L300 458 L400 438 Z" fill="#bcd2ea" />
        <path d="M400 400 L500 445 L500 458 L400 438 Z" fill="#bcd2ea" />
        <rect x="394" y="398" width="12" height="58" rx="5" fill="#94a3b8" />
        {/* route */}
        <path d="M400 42 C500 60 520 130 545 195 C565 250 520 300 478 330 C450 355 448 390 452 408" fill="none" stroke="#f97316" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
        {stops.map(([x, y, label]) => (
          <g key={label}>
            <circle cx={x} cy={y} r="9" fill="#f97316" stroke="#fff" strokeWidth="2.5" />
            <text x={x + 16} y={y + 5} fill="#fff" fontSize="17" fontWeight="700">{label}</text>
          </g>
        ))}
        {/* fault X on right leading edge */}
        <g stroke="#ef4444" strokeWidth="7" strokeLinecap="round">
          <line x1="520" y1="196" x2="546" y2="222" /><line x1="546" y1="196" x2="520" y2="222" />
        </g>
        <text x="560" y="190" fill="#fca5a5" fontSize="18" fontWeight="800">✕ dent found here</text>
        <text x="400" y="468" fill="#cbd5e1" fontSize="15" textAnchor="middle">walkaround route · top view</text>
      </svg>
      <figcaption className="mt-2 text-sm text-slate-300">O mapa da volta, visto de cima: siga os números do nariz à cauda. O <b className="text-red-300">✕ vermelho</b> é onde o Rafael encontrou a mossa — <i>“I see a small dent here.”</i></figcaption>
    </figure>
  );
}

function LessonBlock({ l }: { l: Lesson }) {
  return (
    <section className="rounded-[24px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={l.img} alt={l.imgAlt} className="w-full aspect-[16/7] object-cover" />
      <div className="px-5 py-6 md:px-8 md:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{l.n} · amostra grátis · 15 minutos</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a] md:text-3xl">{l.title}</h2>
        <p className="mt-2 text-slate-600">{l.outcome}</p>
        {l.diagram ? <WalkaroundDiagram /> : null}

        <h3 className="mt-7 font-bold text-[#0b1e3a]">1 · O diálogo — ouça primeiro, depois leia junto</h3>
        {l.audio ? (
          <audio controls preload="metadata" src={l.audio} className="mt-3 w-full" />
        ) : (
          <p className="mt-2 text-sm text-slate-500">Leia em voz alta, papel por papel — o áudio desta lição chega com o curso completo.</p>
        )}
        <div className="mt-4 space-y-2">
          {l.dialogue.map((d, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-1 md:gap-4 rounded-xl bg-slate-50 px-4 py-2.5">
              <p className="text-slate-800"><b className="text-[#0b1e3a]">{d.who}:</b> {d.en}</p>
              <p className="text-slate-500 text-sm md:text-base">{d.pt}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-7 font-bold text-[#0b1e3a]">2 · Notas rápidas</h3>
        <ul className="mt-2 space-y-1.5 text-slate-700 list-disc pl-5">
          {l.notes.map((n, i) => <li key={i}>{n}</li>)}
        </ul>

        <h3 className="mt-7 font-bold text-[#0b1e3a]">3 · Os 5 chunks — frases prontas, de cor</h3>
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          {l.chunks.map(([en, pt], i) => (
            <div key={i} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="font-bold text-[#0b1e3a]">{en}</p>
              <p className="text-sm text-slate-600">{pt}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-7 font-bold text-[#0b1e3a]">4 · Shadowing — repita por cima</h3>
        <p className="mt-2 text-slate-700">Ouça (ou leia) uma vez sem falar. Depois repita cada fala do Rafael <b>junto</b>, em voz alta, copiando o ritmo. Inverta: seja o Mike. Por fim, feche o texto e diga os 5 chunks de memória. Travou? Volta ao passo 1 e lê de novo — repetir é o método, não sinal de falha.</p>

        <h3 className="mt-7 font-bold text-[#0b1e3a]">5 · Exercícios — em voz alta, gabarito só depois</h3>
        <ol className="mt-2 space-y-1.5 text-slate-700 list-decimal pl-5">
          {l.exercises.map((e, i) => <li key={i}>{e}</li>)}
        </ol>
        <details className="mt-3 rounded-xl bg-slate-50 px-4 py-3">
          <summary className="cursor-pointer font-semibold text-[#0b1e3a]">Gabarito (só depois de tentar)</summary>
          <p className="mt-2 text-slate-700">{l.answers}</p>
        </details>

        <h3 className="mt-7 font-bold text-[#0b1e3a]">6 · Missão no hangar</h3>
        <p className="mt-2 rounded-xl bg-[#0b1e3a] text-white px-4 py-3">{l.mission}</p>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">7 · Fale em voz alta — ouça e repita</h3>
        <p className="mt-2 text-slate-700">Um chunk de cada vez: ouça, toque no microfone verde e repita. Feedback palavra a palavra, e cada tentativa fica guardada no seu progresso.</p>
        <RepeatDrill lesson={parseInt(l.n.replace(/\D/g,''))||0} chunks={l.chunks} nextHref="/app/english" nextLabel="Continuar no curso →" />
      </div>
    </section>
  );
}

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
            não decorar regra. Abaixo, <b>três lições completas, grátis e sem conta</b>. Faça a primeira agora.
          </p>
          <p className="mt-4 max-w-2xl text-slate-200">
            Inspirado no método clássico de diálogos diários — validado por gerações de alunos no
            mundo inteiro —, adaptado à vida do mecânico: diálogo curto todos os dias, ouvir antes
            de ler, repetir em voz alta até sair natural. Você <b>fala desde a primeira lição</b>,
            não depois de meses de teoria.
          </p>
          <p className="mt-2 text-sm text-slate-300">
            As amostras abaixo são a <b>Lição 1</b> (primeiro dia), a <b>Lição 5</b> (ferramentas) e a <b>Lição 9</b> (walkaround num avião pequeno)
            do curso — você começa do zero e já espreita onde vai chegar em poucos dias.
          </p>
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
            trabalho lá fora. Experimente as três lições abaixo e sinta a diferença na própria boca.
          </p>
        </section>

        <MethodNotes />

        {LESSONS.map((l) => <LessonBlock key={l.n} l={l} />)}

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
          <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Gostou? O curso completo continua daqui.</h2>
          <p className="mt-3 text-slate-200 max-w-xl mx-auto">
            Crie sua conta grátis e continue: são 100 lições em 5 níveis dentro do Hangar 101 —
            Nível 0 grátis para registrados (lições 1–20), curso completo de 100 lições no bundle/standalone, mais o módulo de entrevista.
            Inglês e licença, na mesma casa.
          </p>
          <Link href="/auth/register?source=english_sample"
            className="mt-5 inline-block rounded-full bg-amber-500 px-7 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400">
            Criar conta grátis
          </Link>
          <p className="mt-3 text-sm text-slate-400">Sem cartão para começar.</p>
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}
