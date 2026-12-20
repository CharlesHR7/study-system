/* Revisão das questões erradas no resultado do TESTE (19/dez/2026).
   Alexander Francisco: "não mostra as que eu errei" — ele tinha usado
   o modo PROVA e quer estudar pelos testes. Decisão do dono
   (19/dez/2026): DURANTE a prova continua molde TC (sem feedback),
   mas DEPOIS de finalizar, os resultados mostram as erradas —
   pergunta, tua resposta, resposta certa e explicação — igual à
   prática.

   Guarda: MissedQuestionsReview nas DUAS telas (practiceResults e
   results da prova).

   Run from the repo root:  node scripts/test-exam-wrong-review.mjs
*/
import fs from 'node:fs';

const src = fs.readFileSync('src/components/study/AdvancedEngine.tsx', 'utf8');
let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'ok' : 'FAIL'} - ${name}`);
  if (!ok) failures++;
};

check('componente MissedQuestionsReview definido', /function MissedQuestionsReview\(/.test(src));
const uses = (src.match(/<MissedQuestionsReview /g) || []).length;
check(`renderizado nas 2 telas (prática + pós-prova), usos=${uses}`, uses === 2);

const practiceAt = src.indexOf("screenMode === 'practiceResults'");
const resultsAt = src.indexOf("screenMode === 'results'");
const firstUse = src.indexOf('<MissedQuestionsReview ');
check('uso na tela de prática', practiceAt > -1 && firstUse > practiceAt && firstUse < resultsAt);
check('aparece nos resultados pós-prova', resultsAt > -1 && src.slice(resultsAt).includes('<MissedQuestionsReview '));

for (const key of ['rsMissedTitle', 'rsMissedNone', 'rsYourAnswer', 'stCorrectAnswer']) {
  check(`chave i18n ${key} no bloco`, src.includes(`t('${key}')`));
}
check('mostra explicação da certa', src.includes('question.explanation?.correct'));
check('mostra por que as outras estão erradas', src.includes('<WhyOthersIncorrect question={question} />'));
check('filtra só respostas erradas', src.includes('!ans.isCorrect'));

if (failures) { console.error(`${failures} failure(s)`); process.exit(1); }
console.log('all ok');
