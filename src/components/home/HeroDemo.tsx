'use client';

/**
 * HeroDemo — a demo jogável da hero (Variante C aprovada pelo dono,
 * 20/dez/2026): 3 questões reais do banco, do tema Ignição (folha
 * P05 · Powerplant FAA), com correção na hora e a fonte da correção
 * nomeando a folha. Sem conta, sem cadastro. As questões e as
 * correções são as do mock aprovado; textos PT-BR / EN-US /
 * ES neutro / FR França.
 */
import { useState } from 'react';
import Link from 'next/link';
import { useLang, type Lang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

type DemoQ = {
  meta: [string, string, string];
  text: string;
  opts: string[];
  correct: number;
  why: string;
  src: string;
};

type DemoDict = {
  title: string;
  sub: string;
  chip: string;
  progress: string;
  right: string;
  wrong: string;
  correctTag: string;
  yoursTag: string;
  next: string;
  result: string;
  again: string;
  note: string;
  done3: string;
  done2: string;
  doneLow: string;
  freeNote: string;
  start: string;
  questions: DemoQ[];
};

const DEMO: Record<Lang, DemoDict> = {
  pt: {
    title: 'Experimente agora — sem conta',
    sub: '3 questões reais do banco, do tema Ignição (folha P05 · Powerplant FAA). Responda e veja a correção na hora.',
    chip: 'Demo · sem cadastro',
    progress: 'Questão {i} de 3 · acertos: {score}',
    right: 'Isso mesmo.',
    wrong: 'Não foi dessa vez — e é assim que se aprende.',
    correctTag: 'Correta',
    yoursTag: 'A sua',
    next: 'Próxima questão →',
    result: 'Ver o resultado',
    again: 'Jogar de novo',
    note: 'Na casa, cada folha liga às suas questões do banco — você lê, pratica e prova.',
    done3: 'Você acertou as 3. É esse o ritmo da casa: folha curta, questão ligada, correção que ensina.',
    done2: 'Você acertou 2 de 3. Na casa, a folha P05 explica o ponto que escapou — e as questões dela treinam até fixar.',
    doneLow: 'Você acertou {score} de 3. Sem problema: é para isso que a folha existe. Você lê a P05 em passos pequenos e volta às questões dela até dominar.',
    freeNote: 'A demo é a amostra grátis da casa: o estudo completo — questões, folhas e prática — abre com o passe de cada licença.',
    start: 'Comece grátis',
    questions: [
      {
        meta: ['FAA · Powerplant', 'Folha P05 · Ignição', 'FAA-H-8083-32B'],
        text: 'Quando você desliga um magneto no interruptor de ignição, o que acontece de verdade?',
        opts: [
          'Você corta a energia da bateria que alimenta o magneto',
          'Você aterra o circuito primário pelo fio P (P-lead)',
          'Você abre o circuito secundário das velas',
          'Você desliga o motor de partida',
        ],
        correct: 1,
        why: 'O magneto é autossuficiente: ele gera a própria energia, sem bateria. Desligar no interruptor é aterrar o circuito primário pelo fio P — é esse aterramento que impede a faísca.',
        src: 'Fonte da correção: folha P05 — Ignição: o essencial (Study Sheets FAA)',
      },
      {
        meta: ['FAA · Powerplant', 'Folha P05 · Ignição', 'Caso real · Camas, 2009'],
        text: 'O fio P (P-lead) de um magneto está partido. Qual é o perigo real dessa falha?',
        opts: [
          'O magneto para de gerar faísca e o motor não liga',
          'A bateria descarrega durante o voo',
          'O interruptor não consegue aterrar o magneto: girando a hélice, o motor pode ligar sozinho',
          'As velas esquentam além do limite',
        ],
        correct: 2,
        why: 'Sem o fio P, o interruptor não aterra nada — o magneto continua "quente". Em 2009, em Camas (EUA), um Beech A23-24 ligou sozinho enquanto o piloto girava a hélice à mão, com chaves fora e interruptores desligados. O NTSB encontrou o P-lead do magneto esquerdo partido.',
        src: 'Fonte da correção: folha P05 — Ignição: o essencial · caso investigado pelo NTSB',
      },
      {
        meta: ['FAA · Powerplant', 'Folha P05 · Ignição', 'FAA-H-8083-32B'],
        text: 'No cheque de magnetos antes da decolagem, você seleciona um magneto de cada vez. O que você está verificando?',
        opts: [
          'Se a bateria está carregando',
          'Se cada magneto funciona sozinho e qual é a queda de RPM de cada um',
          'Se o motor de partida gira na velocidade certa',
          'Se o fio P está aterrado nos dois magnetos',
        ],
        correct: 1,
        why: 'Cada cilindro tem duas velas, uma por magneto. Selecionando um magneto de cada vez, você confirma que os dois sistemas funcionam de forma independente e compara a queda de RPM com os limites do manual — é o cheque que pega magneto fraco antes do voo, e não durante.',
        src: 'Fonte da correção: folha P05 — Ignição: o essencial (Study Sheets FAA)',
      },
    ],
  },
  en: {
    title: 'Try it now — no account',
    sub: '3 real questions from the bank, on Ignition (sheet P05 · FAA Powerplant). Answer and see the correction right away.',
    chip: 'Demo · no sign-up',
    progress: 'Question {i} of 3 · score: {score}',
    right: "That's right.",
    wrong: "Not this time — and that's how you learn.",
    correctTag: 'Correct',
    yoursTag: 'Yours',
    next: 'Next question →',
    result: 'See the result',
    again: 'Play again',
    note: 'In the house, every sheet links to its bank questions — you read, practice and prove.',
    done3: "You got all 3. That's the house rhythm: short sheet, linked question, a correction that teaches.",
    done2: 'You got 2 of 3. In the house, sheet P05 explains the point that slipped away — and its questions train you until it sticks.',
    doneLow: 'You got {score} of 3. No problem: that is what the sheet is for. You read P05 in small steps and come back to its questions until you master them.',
    freeNote: 'The demo is the free sample of the house: full study — questions, sheets and practice — opens with each licence’s pass.',
    start: 'Start free',
    questions: [
      {
        meta: ['FAA · Powerplant', 'Sheet P05 · Ignition', 'FAA-H-8083-32B'],
        text: 'When you switch a magneto OFF at the ignition switch, what actually happens?',
        opts: [
          'You cut the battery power that feeds the magneto',
          'You ground the primary circuit through the P-lead',
          'You open the secondary circuit to the plugs',
          'You turn off the starter motor',
        ],
        correct: 1,
        why: 'A magneto is self-contained: it generates its own energy, no battery. Switching OFF grounds the primary circuit through the P-lead — that grounding is what stops the spark.',
        src: 'Correction source: sheet P05 — Ignition: the essentials (FAA Study Sheets)',
      },
      {
        meta: ['FAA · Powerplant', 'Sheet P05 · Ignition', 'Real case · Camas, 2009'],
        text: "A magneto's P-lead is broken. What is the real danger of that failure?",
        opts: [
          'The magneto stops sparking and the engine will not start',
          'The battery drains during the flight',
          'The switch cannot ground the magneto: turning the propeller by hand can start the engine on its own',
          'The plugs overheat beyond their limit',
        ],
        correct: 2,
        why: 'Without the P-lead, the switch grounds nothing — the magneto stays hot. In 2009, in Camas (USA), a Beech A23-24 started by itself while the pilot was turning the propeller by hand, keys out and switches off. The NTSB found the left magneto\u2019s P-lead broken.',
        src: 'Correction source: sheet P05 — Ignition: the essentials · case investigated by the NTSB',
      },
      {
        meta: ['FAA · Powerplant', 'Sheet P05 · Ignition', 'FAA-H-8083-32B'],
        text: 'During the pre-takeoff magneto check, you select one magneto at a time. What are you checking?',
        opts: [
          'Whether the battery is charging',
          'Whether each magneto works on its own, and the RPM drop of each one',
          'Whether the starter motor turns at the right speed',
          'Whether the P-lead is grounded on both magnetos',
        ],
        correct: 1,
        why: 'Each cylinder has two plugs, one per magneto. Selecting one at a time confirms both systems work independently and lets you compare the RPM drop with the manual limits — the check that catches a weak magneto before the flight, not during it.',
        src: 'Correction source: sheet P05 — Ignition: the essentials (FAA Study Sheets)',
      },
    ],
  },
  es: {
    title: 'Pruébalo ahora — sin cuenta',
    sub: '3 preguntas reales del banco, del tema Encendido (hoja P05 · Powerplant FAA). Responde y mira la corrección al instante.',
    chip: 'Demo · sin registro',
    progress: 'Pregunta {i} de 3 · aciertos: {score}',
    right: 'Eso es.',
    wrong: 'Esta vez no — y así es como se aprende.',
    correctTag: 'Correcta',
    yoursTag: 'La tuya',
    next: 'Pregunta siguiente →',
    result: 'Ver el resultado',
    again: 'Jugar de nuevo',
    note: 'En la casa, cada hoja se enlaza con sus preguntas del banco: lees, practicas y lo pruebas.',
    done3: 'Acertaste las 3. Ese es el ritmo de la casa: hoja corta, pregunta enlazada, corrección que enseña.',
    done2: 'Acertaste 2 de 3. En la casa, la hoja P05 explica el punto que se escapó — y sus preguntas entrenan hasta fijarlo.',
    doneLow: 'Acertaste {score} de 3. Sin problema: para eso existe la hoja. Lees la P05 en pasos pequeños y vuelves a sus preguntas hasta dominarlas.',
    freeNote: 'La demo es la muestra gratuita de la casa: el estudio completo — preguntas, fichas y práctica — se abre con el pase de cada licencia.',
    start: 'Empieza gratis',
    questions: [
      {
        meta: ['FAA · Powerplant', 'Hoja P05 · Encendido', 'FAA-H-8083-32B'],
        text: 'Cuando apagas un magneto en el interruptor de encendido, ¿qué pasa de verdad?',
        opts: [
          'Cortas la energía de la batería que alimenta el magneto',
          'Pones a tierra el circuito primario por el cable P (P-lead)',
          'Abres el circuito secundario de las bujías',
          'Apagas el motor de arranque',
        ],
        correct: 1,
        why: 'El magneto es autosuficiente: genera su propia energía, sin batería. Apagar en el interruptor es poner a tierra el circuito primario por el cable P — esa puesta a tierra es lo que impide la chispa.',
        src: 'Fuente de la corrección: hoja P05 — Encendido: lo esencial (Study Sheets FAA)',
      },
      {
        meta: ['FAA · Powerplant', 'Hoja P05 · Encendido', 'Caso real · Camas, 2009'],
        text: 'El cable P (P-lead) de un magneto está roto. ¿Cuál es el peligro real de esa falla?',
        opts: [
          'El magneto deja de generar chispa y el motor no arranca',
          'La batería se descarga durante el vuelo',
          'El interruptor no puede poner a tierra el magneto: girando la hélice, el motor puede arrancar solo',
          'Las bujías se calientan más allá del límite',
        ],
        correct: 2,
        why: 'Sin el cable P, el interruptor no pone nada a tierra — el magneto sigue "caliente". En 2009, en Camas (EE. UU.), un Beech A23-24 arrancó solo mientras el piloto giraba la hélice a mano, con las llaves fuera y los interruptores apagados. La NTSB encontró roto el P-lead del magneto izquierdo.',
        src: 'Fuente de la corrección: hoja P05 — Encendido: lo esencial · caso investigado por la NTSB',
      },
      {
        meta: ['FAA · Powerplant', 'Hoja P05 · Encendido', 'FAA-H-8083-32B'],
        text: 'En la verificación de magnetos antes del despegue, seleccionas un magneto a la vez. ¿Qué estás verificando?',
        opts: [
          'Si la batería está cargando',
          'Si cada magneto funciona solo y cuál es la caída de RPM de cada uno',
          'Si el motor de arranque gira a la velocidad correcta',
          'Si el cable P está a tierra en los dos magnetos',
        ],
        correct: 1,
        why: 'Cada cilindro tiene dos bujías, una por magneto. Seleccionando uno a la vez, confirmas que los dos sistemas funcionan de forma independiente y comparas la caída de RPM con los límites del manual — la verificación que detecta un magneto débil antes del vuelo, no durante.',
        src: 'Fuente de la corrección: hoja P05 — Encendido: lo esencial (Study Sheets FAA)',
      },
    ],
  },
  fr: {
    title: 'Essayez maintenant — sans compte',
    sub: "3 vraies questions de la banque, sur le thème Allumage (fiche P05 · Powerplant FAA). Répondez et voyez la correction tout de suite.",
    chip: 'Démo · sans inscription',
    progress: 'Question {i} sur 3 · bonnes réponses : {score}',
    right: "C'est ça.",
    wrong: "Pas cette fois — et c'est comme ça qu'on apprend.",
    correctTag: 'Bonne réponse',
    yoursTag: 'La vôtre',
    next: 'Question suivante →',
    result: 'Voir le résultat',
    again: 'Rejouer',
    note: 'Dans la maison, chaque fiche est reliée à ses questions de la banque — vous lisez, vous pratiquez et vous prouvez.',
    done3: "Vous avez les 3. C'est le rythme de la maison : fiche courte, question reliée, correction qui enseigne.",
    done2: 'Vous avez 2 sur 3. Dans la maison, la fiche P05 explique le point qui a échappé — et ses questions entraînent jusqu’à le fixer.',
    doneLow: "Vous avez {score} sur 3. Aucun problème : c'est pour ça que la fiche existe. Vous lisez la P05 en petits pas et vous revenez à ses questions jusqu'à les maîtriser.",
    freeNote: "La démo est l’échantillon gratuit de la maison : l’étude complète — questions, fiches et pratique — s’ouvre avec le pass de chaque licence.",
    start: 'Commencez gratuitement',
    questions: [
      {
        meta: ['FAA · Powerplant', 'Fiche P05 · Allumage', 'FAA-H-8083-32B'],
        text: "Quand vous coupez un magnéto à l'interrupteur d'allumage, que se passe-t-il vraiment ?",
        opts: [
          "Vous coupez l'énergie de la batterie qui alimente le magnéto",
          'Vous mettez le circuit primaire à la masse par le fil P (P-lead)',
          'Vous ouvrez le circuit secondaire des bougies',
          'Vous arrêtez le démarreur',
        ],
        correct: 1,
        why: "Le magnéto est autonome : il génère sa propre énergie, sans batterie. Couper à l'interrupteur, c'est mettre le circuit primaire à la masse par le fil P — c'est cette mise à la masse qui empêche l'étincelle.",
        src: "Source de la correction : fiche P05 — Allumage : l'essentiel (Study Sheets FAA)",
      },
      {
        meta: ['FAA · Powerplant', 'Fiche P05 · Allumage', 'Cas réel · Camas, 2009'],
        text: "Le fil P (P-lead) d'un magnéto est rompu. Quel est le vrai danger de cette panne ?",
        opts: [
          "Le magnéto cesse de produire l'étincelle et le moteur ne démarre pas",
          'La batterie se décharge pendant le vol',
          "L'interrupteur ne peut pas mettre le magnéto à la masse : en tournant l'hélice, le moteur peut démarrer tout seul",
          'Les bougies chauffent au-delà de la limite',
        ],
        correct: 2,
        why: "Sans le fil P, l'interrupteur ne met rien à la masse — le magnéto reste « chaud ». En 2009, à Camas (États-Unis), un Beech A23-24 a démarré tout seul pendant que le pilote tournait l'hélice à la main, clés retirées et interrupteurs coupés. Le NTSB a trouvé le P-lead du magnéto gauche rompu.",
        src: "Source de la correction : fiche P05 — Allumage : l'essentiel · cas enquêté par le NTSB",
      },
      {
        meta: ['FAA · Powerplant', 'Fiche P05 · Allumage', 'FAA-H-8083-32B'],
        text: "Lors de l'essai des magnétos avant le décollage, vous sélectionnez un magnéto à la fois. Que vérifiez-vous ?",
        opts: [
          'Si la batterie charge',
          'Si chaque magnéto fonctionne seul, et la chute de régime de chacun',
          'Si le démarreur tourne à la bonne vitesse',
          'Si le fil P est à la masse sur les deux magnétos',
        ],
        correct: 1,
        why: "Chaque cylindre a deux bougies, une par magnéto. En sélectionnant un magnéto à la fois, vous confirmez que les deux systèmes fonctionnent indépendamment et vous comparez la chute de régime aux limites du manuel — l'essai qui détecte un magnéto faible avant le vol, pas pendant.",
        src: "Source de la correction : fiche P05 — Allumage : l'essentiel (Study Sheets FAA)",
      },
    ],
  },
};

function fill(s: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)),
    s,
  );
}

export default function HeroDemo() {
  const { lang } = useLang();
  const d = DEMO[lang] ?? DEMO.en;
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const done = idx >= d.questions.length;
  const q = done ? null : d.questions[idx];

  function answer(i: number) {
    if (picked !== null || !q) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    setIdx((v) => v + 1);
  }

  function restart() {
    setIdx(0);
    setScore(0);
    setPicked(null);
  }

  return (
    <div className="overflow-hidden rounded-[14px] border-2 border-[#0b1e3a] bg-white">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e3ddcb] px-5 py-4 md:px-7">
        <div>
          <div className="font-display text-lg font-black text-[#0b1e3a]">{d.title}</div>
          <p className="mt-0.5 max-w-xl text-sm leading-relaxed text-[#64748b]">{d.sub}</p>
        </div>
        <span className="rounded-full border border-[#f59e0b] bg-[#fef3c7] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#92400e]">
          {d.chip}
        </span>
      </div>
      <div className="px-5 py-5 md:px-7">
        {done ? (
          <div className="py-2 text-center">
            <div className="font-display text-5xl font-black text-[#0b1e3a]">
              {score}
              <span className="text-2xl text-[#64748b]"> / 3</span>
            </div>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#64748b]">
              {score === 3 ? d.done3 : score === 2 ? d.done2 : fill(d.doneLow, { score })}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Link
                href={ROUTES.register}
                className="inline-flex min-h-[2.25rem] items-center rounded-lg bg-[#f59e0b] px-5 py-2.5 font-display text-sm font-extrabold text-[#0b1e3a]"
              >
                {d.start}
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-[2.25rem] items-center rounded-lg border-[1.5px] border-[#0b1e3a] bg-white px-5 py-2.5 font-display text-sm font-extrabold text-[#0b1e3a]"
              >
                {d.again}
              </button>
            </div>
            <p className="mt-4 text-xs text-[#64748b]">{d.freeNote}</p>
          </div>
        ) : q ? (
          <div>
            <div className="flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e7e2d4]">
                <div
                  className="h-full rounded-full bg-[#f59e0b] transition-all"
                  style={{ width: `${Math.round((idx / d.questions.length) * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#64748b]">
                {fill(d.progress, { i: idx + 1, score })}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {q.meta.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-[#f59e0b] bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400e]"
                >
                  {m}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[17px] font-semibold leading-relaxed text-[#1e293b]">
              {q.text}
            </p>
            <div className="mt-4 grid gap-2">
              {q.opts.map((o, i) => {
                const isCorrect = picked !== null && i === q.correct;
                const isWrong = picked === i && i !== q.correct;
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => answer(i)}
                    className={`flex items-center gap-3 rounded-[10px] border-[1.5px] px-4 py-3 text-left text-[15px] font-semibold transition ${
                      isCorrect
                        ? 'border-[#15803d] bg-[#dcfce7] text-[#14532d]'
                        : isWrong
                          ? 'border-[#b91c1c] bg-[#fef2f2] text-[#7f1d1d]'
                          : 'border-[#d9d3c3] bg-white text-[#1e293b] hover:border-[#0b1e3a]'
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b1e3a] font-mono text-xs font-bold text-white">
                      {'ABCD'[i]}
                    </span>
                    <span className="flex-1">{o}</span>
                    {isCorrect ? (
                      <span className="text-[11px] font-extrabold uppercase">{d.correctTag}</span>
                    ) : null}
                    {isWrong ? (
                      <span className="text-[11px] font-extrabold uppercase">{d.yoursTag}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
            {picked !== null ? (
              <div>
                <div
                  className={`mt-4 rounded-[10px] border p-4 ${
                    picked === q.correct
                      ? 'border-[#bbf7d0] bg-[#f0fdf4]'
                      : 'border-[#fecaca] bg-[#fef2f2]'
                  }`}
                >
                  <div className="font-display text-[15px] font-extrabold text-[#0b1e3a]">
                    {picked === q.correct ? d.right : d.wrong}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">{q.why}</p>
                  <div className="mt-2 font-mono text-[11.5px] text-[#64748b]">{q.src}</div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-[13px] font-bold text-[#64748b]">{d.note}</span>
                  <span className="flex-1" />
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex min-h-[2.25rem] items-center rounded-lg bg-[#0b1e3a] px-5 py-2.5 font-display text-sm font-extrabold text-white"
                  >
                    {idx === d.questions.length - 1 ? d.result : d.next}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
