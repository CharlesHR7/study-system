'use client';

/**
 * HeroDemo — a demo jogável da hero (Variante C aprovada pelo dono,
 * 20/dez/2026), ligada ao BANCO DE AMOSTRA da casa desde 22/dez/2026.
 *
 * Decisão do dono (22/dez/2026): a única coisa grátis da casa é o
 * curso demo Human Factors One e o banco que ele próprio criou para
 * a amostra — o resto é tudo pago. Até aqui a hero servia 3 questões
 * REAIS de um banco de exame, escritas no próprio componente nas 4
 * línguas. Isso acabou: as questões vêm agora de GET
 * /api/sample-quiz — o mesmo banco fechado e sacrificial do Sample
 * Quiz (data/sample/sample-quiz.json, SQ-001…SQ-030) — e a correção
 * é verificada no servidor (POST /api/sample-quiz), uma resposta de
 * cada vez, com explicação e referência. Nenhuma questão de banco
 * real é servida nesta página, em nenhuma língua: o banco da amostra
 * é monolingue (inglês) por desenho, e o chrome da demo fala as 4
 * línguas da casa. A hero joga as 3 primeiras do sorteio; a amostra
 * completa (10 questões) vive em /sample-quiz.
 * Guarda permanente: scripts/test-public-demos.mjs.
 */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang, type Lang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

type SampleQuestion = {
  id: string;
  stem: string;
  options: { id: string; text: string }[];
  sectionTitle: string;
  topicTitle: string;
};

type CheckResult = {
  correct: boolean;
  correctOptionId: string;
  correctText: string;
  explanation: string;
  chosenWhyWrong: string | null;
  reference: string | null;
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
  fullSample: string;
  loading: string;
  errorText: string;
  whyYours: string;
  referenceTag: string;
};

const HERO_DRAW = 3;

const DEMO: Record<Lang, DemoDict> = {
  pt: {
    title: 'Experimente agora — sem conta',
    sub: '3 questões do banco de amostra da casa — o conjunto feito só para a demo. Responda e veja a correção na hora.',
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
    done3: 'Você acertou as 3. É esse o ritmo da casa: questão ligada, correção que ensina, fonte nomeada.',
    done2: 'Você acertou 2 de 3. A amostra completa tem 10 questões — e o estudo completo abre com o passe de cada licença.',
    doneLow: 'Você acertou {score} de 3. Sem problema: é para isso que o curso existe. Você lê a folha em passos pequenos e volta às questões até dominar.',
    freeNote: 'Estas questões são do banco de amostra da casa, escrito só para a demo. Os bancos reais — questões, folhas e prática — abrem com o passe de cada licença.',
    start: 'Comece grátis',
    fullSample: 'Fazer a amostra completa (10 questões)',
    loading: 'A carregar as questões da amostra…',
    errorText: 'A amostra não carregou. Tente a amostra completa:',
    whyYours: 'Por que a sua não é',
    referenceTag: 'Referência',
  },
  en: {
    title: 'Try it now — no account',
    sub: '3 questions from the house sample set — the set written only for the demo. Answer and see the correction right away.',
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
    done3: "You got all 3. That's the house rhythm: linked question, a correction that teaches, the source named.",
    done2: 'You got 2 of 3. The full sample has 10 questions — and full study opens with each licence’s pass.',
    doneLow: 'You got {score} of 3. No problem: that is what the course is for. You read the sheet in small steps and come back to its questions until you master them.',
    freeNote: 'These questions come from the house sample set, written only for the demo. The real banks — questions, sheets and practice — open with each licence’s pass.',
    start: 'Start free',
    fullSample: 'Take the full sample (10 questions)',
    loading: 'Loading the sample questions…',
    errorText: 'The sample did not load. Try the full sample:',
    whyYours: 'Why yours is not it',
    referenceTag: 'Reference',
  },
  es: {
    title: 'Pruébalo ahora — sin cuenta',
    sub: '3 preguntas del banco de muestra de la casa — el conjunto hecho solo para la demo. Responde y mira la corrección al instante.',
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
    done3: 'Acertaste las 3. Ese es el ritmo de la casa: pregunta enlazada, corrección que enseña, fuente nombrada.',
    done2: 'Acertaste 2 de 3. La muestra completa tiene 10 preguntas — y el estudio completo se abre con el pase de cada licencia.',
    doneLow: 'Acertaste {score} de 3. Sin problema: para eso existe el curso. Lees la hoja en pasos pequeños y vuelves a sus preguntas hasta dominarlas.',
    freeNote: 'Estas preguntas son del banco de muestra de la casa, escrito solo para la demo. Los bancos reales — preguntas, fichas y práctica — se abren con el pase de cada licencia.',
    start: 'Empieza gratis',
    fullSample: 'Hacer la muestra completa (10 preguntas)',
    loading: 'Cargando las preguntas de la muestra…',
    errorText: 'La muestra no cargó. Prueba la muestra completa:',
    whyYours: 'Por qué la tuya no es',
    referenceTag: 'Referencia',
  },
  fr: {
    title: 'Essayez maintenant — sans compte',
    sub: "3 questions de la banque d'échantillon de la maison — l'ensemble écrit uniquement pour la démo. Répondez et voyez la correction tout de suite.",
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
    done3: "Vous avez les 3. C'est le rythme de la maison : question reliée, correction qui enseigne, source nommée.",
    done2: 'Vous avez 2 sur 3. L’échantillon complet compte 10 questions — et l’étude complète s’ouvre avec le pass de chaque licence.',
    doneLow: "Vous avez {score} sur 3. Aucun problème : c'est pour ça que le cours existe. Vous lisez la fiche en petits pas et vous revenez à ses questions jusqu'à les maîtriser.",
    freeNote: "Ces questions viennent de la banque d'échantillon de la maison, écrite uniquement pour la démo. Les vraies banques — questions, fiches et pratique — s’ouvrent avec le pass de chaque licence.",
    start: 'Commencez gratuitement',
    fullSample: "Faire l'échantillon complet (10 questions)",
    loading: "Chargement des questions de l'échantillon…",
    errorText: "L'échantillon n'a pas chargé. Essayez l'échantillon complet :",
    whyYours: "Pourquoi la vôtre n'est pas la bonne",
    referenceTag: 'Référence',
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
  const [questions, setQuestions] = useState<SampleQuestion[]>([]);
  const [phase, setPhase] = useState<'loading' | 'error' | 'playing'>('loading');
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<CheckResult | null>(null);
  const [checking, setChecking] = useState(false);

  const load = useCallback(async () => {
    setPhase('loading');
    try {
      const res = await fetch('/api/sample-quiz');
      const data = await res.json();
      if (!data?.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error('bad payload');
      }
      setQuestions((data.questions as SampleQuestion[]).slice(0, HERO_DRAW));
      setIdx(0);
      setScore(0);
      setPicked(null);
      setFeedback(null);
      setPhase('playing');
    } catch {
      setPhase('error');
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const done = phase === 'playing' && questions.length > 0 && idx >= questions.length;
  const q = phase === 'playing' && !done ? questions[idx] : null;
  const correctPos =
    q && feedback ? q.options.findIndex((o) => o.id === feedback.correctOptionId) : -1;

  async function answer(optionId: string) {
    if (!q || picked !== null || checking) return;
    setPicked(optionId);
    setChecking(true);
    try {
      const res = await fetch('/api/sample-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: q.id, optionId }),
      });
      const data = await res.json();
      if (!data?.ok) throw new Error('check failed');
      const result = data as CheckResult;
      setFeedback(result);
      if (result.correct) setScore((s) => s + 1);
    } catch {
      setPicked(null);
    } finally {
      setChecking(false);
    }
  }

  function next() {
    setPicked(null);
    setFeedback(null);
    setIdx((v) => v + 1);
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
        {phase === 'loading' ? (
          <p className="py-8 text-center text-sm text-[#64748b]">{d.loading}</p>
        ) : phase === 'error' ? (
          <div className="py-6 text-center">
            <p className="text-sm text-[#64748b]">{d.errorText}</p>
            <Link
              href={ROUTES.sampleQuiz}
              className="mt-4 inline-flex min-h-[2.25rem] items-center rounded-lg bg-[#0b1e3a] px-5 py-2.5 font-display text-sm font-extrabold text-white"
            >
              {d.fullSample}
            </Link>
          </div>
        ) : done ? (
          <div className="py-2 text-center">
            <div className="font-display text-5xl font-black text-[#0b1e3a]">
              {score}
              <span className="text-2xl text-[#64748b]"> / {questions.length}</span>
            </div>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#64748b]">
              {score === questions.length
                ? d.done3
                : score === questions.length - 1
                  ? d.done2
                  : fill(d.doneLow, { score })}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Link
                href={ROUTES.register}
                className="inline-flex min-h-[2.25rem] items-center rounded-lg bg-[#f59e0b] px-5 py-2.5 font-display text-sm font-extrabold text-[#0b1e3a]"
              >
                {d.start}
              </Link>
              <Link
                href={ROUTES.sampleQuiz}
                className="inline-flex min-h-[2.25rem] items-center rounded-lg border-[1.5px] border-[#0b1e3a] bg-white px-5 py-2.5 font-display text-sm font-extrabold text-[#0b1e3a]"
              >
                {d.fullSample}
              </Link>
              <button
                type="button"
                onClick={() => void load()}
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
                  style={{ width: `${Math.round((idx / questions.length) * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#64748b]">
                {fill(d.progress, { i: idx + 1, score })}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[q.sectionTitle, q.topicTitle].filter(Boolean).map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-[#f59e0b] bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400e]"
                >
                  {m}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[17px] font-semibold leading-relaxed text-[#1e293b]">
              {q.stem}
            </p>
            <div className="mt-4 grid gap-2">
              {q.options.map((o, i) => {
                const isCorrect = feedback !== null && i === correctPos;
                const isWrong = feedback !== null && picked === o.id && !feedback.correct;
                return (
                  <button
                    key={o.id}
                    type="button"
                    disabled={picked !== null || checking}
                    onClick={() => void answer(o.id)}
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
                    <span className="flex-1">{o.text}</span>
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
            {feedback ? (
              <div>
                <div
                  className={`mt-4 rounded-[10px] border p-4 ${
                    feedback.correct
                      ? 'border-[#bbf7d0] bg-[#f0fdf4]'
                      : 'border-[#fecaca] bg-[#fef2f2]'
                  }`}
                >
                  <div className="font-display text-[15px] font-extrabold text-[#0b1e3a]">
                    {feedback.correct ? d.right : d.wrong}
                  </div>
                  {!feedback.correct && feedback.chosenWhyWrong ? (
                    <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                      <span className="font-semibold">{d.whyYours}: </span>
                      {feedback.chosenWhyWrong}
                    </p>
                  ) : null}
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">{feedback.explanation}</p>
                  {feedback.reference ? (
                    <div className="mt-2 font-mono text-[11.5px] text-[#64748b]">
                      {d.referenceTag}: {feedback.reference}
                    </div>
                  ) : null}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-[13px] font-bold text-[#64748b]">{d.note}</span>
                  <span className="flex-1" />
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex min-h-[2.25rem] items-center rounded-lg bg-[#0b1e3a] px-5 py-2.5 font-display text-sm font-extrabold text-white"
                  >
                    {idx === questions.length - 1 ? d.result : d.next}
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
