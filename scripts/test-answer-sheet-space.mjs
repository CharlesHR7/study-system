/* Regressão do defeito de 16/dez/2026 — o ESPAÇO DAS LETRAS da
   folha de respostas.

   O motor serve cada questão com as alternativas permutadas
   (espaço EXIBIDO); o servidor recomputa a folha contra o gabarito
   do banco (espaço do BANCO, HIGH-1 7/dez/2026). Entre 7 e
   16/dez/2026 a folha viajava no espaço exibido → coincidência
   ~25% → as notas de teste gravadas colapsaram para o acaso
   (a prova real de 87% do dono gravou 18% — 16/90).

   Este teste simula uma prova embaralhada de ponta a ponta com as
   funções de PRODUÇÃO (lib/optionShuffle.shuffleQuestionOptions +
   lib/meritEligibility.scoreAnswerSheet):
     - o aluno responde LENDO OS TEXTOS (como na tela): escolhe, no
       espaço exibido, a alternativa cujo texto é a que ele quer;
     - a folha ANTIGA (letra exibida, sem conversão) tem de
       colapsar para perto do acaso — documenta o defeito;
     - a folha NOVA (convertida por displayToBankKey, o caminho do
       AdvancedEngine) tem de gravar EXACTAMENTE a nota verdadeira,
       em qualquer permutação.
   Run from the repo root:  node scripts/test-answer-sheet-space.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function loadLib(path, out) {
  const src = fs.readFileSync(path, 'utf8');
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

const shuffleLib = loadLib('src/lib/optionShuffle.ts', '/tmp/optionShuffle.cjs');
const meritLib = loadLib('src/lib/meritEligibility.ts', '/tmp/meritEligibilitySheet.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

// RNG determinístico (mulberry32) — permutações reproduzíveis.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LETTERS = ['A', 'B', 'C', 'D'];

// Banco fabricado: 90 questões, gabaritos a rodar A–D, textos
// únicos por alternativa (o aluno lê textos, não letras).
function buildBank() {
  const bank = [];
  for (let i = 0; i < 90; i++) {
    const options = {};
    for (const L of LETTERS) options[L] = `q${i}-option-${L}`;
    bank.push({
      id: `Q-${i}`,
      options,
      correctAnswer: LETTERS[i % 4],
      explanation: {
        correct: 'porque sim',
        whyOthersAreWrong: { A: 'x', B: 'y', C: 'z', D: 'w' },
      },
    });
  }
  return bank;
}

// O aluno: acerta as primeiras `trueCorrect` questões (escolhe o
// TEXTO certo), erra as seguintes até `answered` (escolhe um texto
// errado qualquer) e deixa o resto em branco.
function simulateExam(bank, rng, { trueCorrect = 78, answered = 90 } = {}) {
  const deckKeys = new Map(bank.map((q) => [q.id, q.correctAnswer]));
  const oldSheet = [];
  const newSheet = [];
  bank.forEach((q, i) => {
    const served = shuffleLib.shuffleQuestionOptions(q, rng);
    // Invariante do mapa inverso: a letra exibida do gabarito
    // converte de volta para o gabarito do banco.
    if (served.displayToBankKey[served.correctAnswer] !== q.correctAnswer) {
      throw new Error(`mapa inverso quebrado em ${q.id}`);
    }
    if (i >= answered) {
      oldSheet.push({ questionId: q.id, chosen: null });
      newSheet.push({ questionId: q.id, chosen: null });
      return;
    }
    // A alternativa que o aluno QUER, identificada pelo texto.
    const wantedBankLetter =
      i < trueCorrect
        ? q.correctAnswer
        : LETTERS.find((L) => L !== q.correctAnswer);
    const wantedText = q.options[wantedBankLetter];
    const displayedLetter = LETTERS.find((L) => served.options[L] === wantedText);
    oldSheet.push({ questionId: q.id, chosen: displayedLetter });
    newSheet.push({
      questionId: q.id,
      chosen: shuffleLib.toBankKey(served.displayToBankKey, displayedLetter),
    });
  });
  return {
    oldScore: meritLib.scoreAnswerSheet(deckKeys, oldSheet),
    newScore: meritLib.scoreAnswerSheet(deckKeys, newSheet),
  };
}

console.log('prova embaralhada — aluno forte (78/90 verdadeiros = 87%):');
for (const seed of [1, 7, 42, 2026, 987654]) {
  const { oldScore, newScore } = simulateExam(buildBank(), mulberry32(seed));
  check(
    `seed ${seed}: folha NOVA grava exactamente 78/90`,
    newScore && newScore.total === 90 && newScore.correct === 78,
    JSON.stringify(newScore),
  );
  check(
    `seed ${seed}: folha ANTIGA colapsa (documenta o defeito)`,
    oldScore && oldScore.correct < 45,
    JSON.stringify(oldScore),
  );
}

console.log('prova com brancos — 60 certas, 20 erradas, 10 em branco:');
{
  const { newScore } = simulateExam(buildBank(), mulberry32(555), {
    trueCorrect: 60,
    answered: 80,
  });
  check(
    'folha NOVA: total 90 (brancos contam), correct 60',
    newScore && newScore.total === 90 && newScore.correct === 60,
    JSON.stringify(newScore),
  );
}

console.log('permutação identidade (random sempre ~1):');
{
  const identity = () => 0.999999;
  const { oldScore, newScore } = simulateExam(buildBank(), identity);
  check(
    'sem permutação efectiva, folha nova e antiga coincidem em 78/90',
    newScore?.correct === 78 && oldScore?.correct === 78,
    `new=${JSON.stringify(newScore)} old=${JSON.stringify(oldScore)}`,
  );
}

console.log('toBankKey defensivo:');
check('sem mapa, devolve a própria letra', shuffleLib.toBankKey(undefined, 'C') === 'C');
check('mapa sem a letra, devolve a própria letra', shuffleLib.toBankKey({ A: 'B' }, 'D') === 'D');
check('com mapa, converte', shuffleLib.toBankKey({ C: 'A' }, 'C') === 'A');

if (failures > 0) {
  console.log(`\n${failures} FALHA(S)`);
  process.exit(1);
}
console.log('\nTodas as verificações passaram.');
