/* Prática inteligente — reabertura de questão já respondida
 * (dono, 23/dez/2026, "Corrigir agora").
 *
 * Bug apanhado pelo dono a testar como aluno: na prática, a questão
 * respondida TRAVA (desenho: feedback imediato), mas ao navegar para
 * fora e voltar ela reabria DESMARCADA e SEM feedback — e continuava
 * travada por dentro, por isso o clique não fazia nada ("questão
 * morta"). Causa: recordedSelectionFor só restaurava a resposta no
 * modo teste; na prática a navegação limpava selectedAnswer e punha
 * showFeedback=false, contra a intenção documentada no próprio
 * código ("na prática a questão reabre travada, com o feedback já
 * dado").
 *
 * Guardas:
 *  G1 comportamento de recordedSelectionFor (função extraída do
 *     fonte e executada): prática+respondida+travada → devolve a
 *     resposta registrada, o acerto e answered=true; prática por
 *     responder (ou sem trava) → limpa; teste → comportamento de
 *     sempre; flashcard → sempre limpa;
 *  G2 cablagem da navegação: handleNextQuestion e
 *     handlePreviousQuestion ligam o feedback da prática ao registo
 *     (setShowFeedback(rec.answered)) — exactamente 2 sítios;
 *  G3 a trava da prática continua intacta: handleAnswerSelect
 *     devolve cedo com a questão travada (o clique NÃO muda a
 *     resposta) e responder na prática continua a travar;
 *  G4 os fluxos de arranque/reinício continuam a limpar respostas e
 *     travas (setUserAnswers([]) e setLockedQuestions({}) ≥5 sítios);
 *  G5 a porta de render do feedback da prática não mudou
 *     (studyMode === 'practice' && showFeedback).
 *
 * Correr da raiz: node scripts/test-practice-reopen.mjs
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const src = fs.readFileSync('src/components/study/AdvancedEngine.tsx', 'utf8');

/* ---- G1: executar a função real extraída do fonte ---- */
const fnStart = src.indexOf('const recordedSelectionFor');
check('G1 recordedSelectionFor existe no fonte', fnStart >= 0);
const fnEnd = src.indexOf('\n  };', fnStart);
const fnTs = src.slice(fnStart, fnEnd + '\n  };'.length);
const fnJs = ts.transpileModule(fnTs, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const makeSelector = new Function(
  'studyMode',
  'userAnswers',
  'lockedQuestions',
  `${fnJs}\nreturn recordedSelectionFor;`,
);

const Q1 = { id: 'q1' };
const Q2 = { id: 'q2' };
const ANSWERS = [{ questionId: 'q1', selectedAnswer: 'B', isCorrect: false }];

// Prática: respondida e travada → reabre com a resposta e o feedback.
{
  const sel = makeSelector('practice', ANSWERS, { q1: true });
  const rec = sel(Q1);
  check(
    'G1 prática respondida+travada restaura a resposta registrada',
    rec.value === 'B' && rec.correct === false && rec.answered === true,
    JSON.stringify(rec),
  );
}
// Prática: por responder → limpa (comportamento de sempre).
{
  const sel = makeSelector('practice', ANSWERS, { q1: true });
  const rec = sel(Q2);
  check(
    'G1 prática por responder reabre limpa',
    rec.value === '' && rec.answered === false,
    JSON.stringify(rec),
  );
}
// Prática: registo sem trava (estado inconsistente) → não restaura.
{
  const sel = makeSelector('practice', ANSWERS, {});
  const rec = sel(Q1);
  check(
    'G1 prática com registo mas sem trava não restaura',
    rec.value === '' && rec.answered === false,
    JSON.stringify(rec),
  );
}
// Teste: respondida → restaura (comportamento de sempre, 30/nov/2026).
{
  const sel = makeSelector('test', ANSWERS, {});
  const rec = sel(Q1);
  check(
    'G1 teste respondida restaura a resposta registrada',
    rec.value === 'B' && rec.correct === false,
    JSON.stringify(rec),
  );
}
// Teste: por responder → limpa.
{
  const sel = makeSelector('test', ANSWERS, {});
  const rec = sel(Q2);
  check(
    'G1 teste por responder reabre limpa',
    rec.value === '' && rec.answered === false,
    JSON.stringify(rec),
  );
}
// Flashcard: mesmo com registo, nunca restaura seleção.
{
  const sel = makeSelector('flashcard', ANSWERS, { q1: true });
  const rec = sel(Q1);
  check(
    'G1 flashcard nunca restaura seleção',
    rec.value === '' && rec.answered === false,
    JSON.stringify(rec),
  );
}

/* ---- G2: cablagem da navegação ---- */
const navWiring = src.split('setShowFeedback(rec.answered)').length - 1;
check(
  'G2 next/previous ligam o feedback da prática ao registo (2 sítios)',
  navWiring === 2,
  `encontrados=${navWiring}`,
);
for (const name of ['handleNextQuestion', 'handlePreviousQuestion']) {
  const i = src.indexOf(`const ${name}`);
  const body = src.slice(i, src.indexOf('\n  };', i));
  check(
    `G2 ${name} usa recordedSelectionFor + setShowFeedback(rec.answered)`,
    body.includes('recordedSelectionFor(') &&
      body.includes('setShowFeedback(rec.answered)'),
  );
}

/* ---- G3: a trava da prática está intacta ---- */
{
  const i = src.indexOf('const handleAnswerSelect');
  const body = src.slice(i, src.indexOf('\n  };', i));
  check(
    'G3 handleAnswerSelect devolve cedo na questão travada da prática',
    /studyMode === 'practice' && lockedQuestions\[currentQuestion\.id\]\) \{\s*return;/.test(
      body,
    ),
  );
  check(
    'G3 responder na prática continua a travar a questão',
    src.includes(
      'setLockedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }))',
    ),
  );
}

/* ---- G4: arranques/reinícios limpam respostas e travas ---- */
const clearsAnswers = src.split('setUserAnswers([])').length - 1;
const clearsLocks = src.split('setLockedQuestions({})').length - 1;
check(
  'G4 fluxos de arranque/reinício limpam as respostas (≥5 sítios)',
  clearsAnswers >= 5,
  `encontrados=${clearsAnswers}`,
);
check(
  'G4 fluxos de arranque/reinício limpam as travas (≥5 sítios)',
  clearsLocks >= 5,
  `encontrados=${clearsLocks}`,
);

/* ---- G5: porta de render do feedback ---- */
check(
  "G5 feedback da prática continua gated por showFeedback",
  src.includes("studyMode === 'practice' && showFeedback"),
);

console.log(
  `\n${checks - failures}/${checks} verificações · ${failures} falhas`,
);
process.exit(failures > 0 ? 1 : 0);
