/* Régua de domínio nova — 6 níveis + Iniciado (dono, 21/dez/2026
   13:37–13:44, após segunda opinião do ChatGPT e recomendação
   aceite): Não iniciado · Iniciado (auxiliar, sem selo) · Fraco
   <40% · Progredindo 40–59% · Bom 60–74% · Forte 75–99% ·
   Dominado = 100%. Amostra mínima ADAPTATIVA:
   Nmin = min(30, max(5, ⌈10% do total⌉)). A % é dominadas sobre
   o TOTAL elegível do assunto; cobertura e exames são
   indicadores separados, nunca misturados no selo.
   Esta guarda corre a função REAL (strip de tipos em memória) e
   falha se os cortes, a amostra ou os nomes regredirem — incl.
   os nomes rejeitados pelo dono: "Pode melhorar"/"Can improve"
   como selo, "Em desenvolvimento", "Mestre", "Masterizado".
   Run from the repo root:  node scripts/test-mastery-band.mjs
*/
import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const src = read('src/lib/masteryBand.ts');
const chip = read('src/components/spaces/MasteryBandChip.tsx');
const i18n = read('src/lib/i18n.tsx');
const mod = await import(
  'data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src))
);
const { classifyMasteryBand, masteryMinSample } = mod;

/* --- amostra mínima adaptativa --- */
check('Nmin: total 15 → 5', masteryMinSample(15) === 5);
check('Nmin: total 50 → 5', masteryMinSample(50) === 5);
check('Nmin: total 100 → 10', masteryMinSample(100) === 10);
check('Nmin: total 200 → 20', masteryMinSample(200) === 20);
check('Nmin: total 341 → 30 (teto)', masteryMinSample(341) === 30);
check('Nmin: total 806 → 30 (teto)', masteryMinSample(806) === 30);

/* --- estados auxiliares --- */
check('0 vistas → notstarted', classifyMasteryBand(0, 0, 100).kind === 'notstarted');
check(
  '3 vistas numa seção de 100 (Nmin 10) → started, sem %',
  (() => {
    const b = classifyMasteryBand(3, 1, 100);
    return b.kind === 'started' && b.seen === 3 && b.total === 100 && !('pct' in b);
  })(),
);
check(
  '5 vistas numa seção de 341 (Nmin 30) → started (a régua antiga classificava)',
  classifyMasteryBand(5, 0, 341).kind === 'started',
);
check(
  '4 vistas numa seção de 15 (Nmin 5) → started',
  classifyMasteryBand(4, 2, 15).kind === 'started',
);

/* --- os seis níveis, nos cortes fechados --- */
const kind = (seen, mastered, total) => classifyMasteryBand(seen, mastered, total).kind;
check('39% → weak', kind(100, 39, 100) === 'weak');
check('40% → progressing', kind(100, 40, 100) === 'progressing');
check('59% → progressing', kind(100, 59, 100) === 'progressing');
check('60% → good', kind(100, 60, 100) === 'good');
check('74% → good', kind(100, 74, 100) === 'good');
check('75% → strong', kind(100, 75, 100) === 'strong');
check('99% → strong', kind(100, 99, 100) === 'strong');
check(
  'dominadas = total → mastered, pct 100',
  (() => {
    const b = classifyMasteryBand(100, 100, 100);
    return b.kind === 'mastered' && b.pct === 100;
  })(),
);
check(
  'assunto pequeno todo dominado (3/3) → mastered, mesmo abaixo da amostra',
  kind(3, 3, 3) === 'mastered',
);
check(
  'a % é sobre o TOTAL, não sobre as vistas (10 vistas, 5 dominadas, total 100 → 5%)',
  classifyMasteryBand(10, 5, 100).pct === 5,
);

/* --- a fonte e o selo falam a régua nova --- */
check(
  'masteryBand.ts exporta a fórmula adaptativa',
  src.includes('masteryMinSample') && src.includes('Math.ceil(total * 0.1)'),
);
check(
  'o selo cobre os 7 tipos (6 níveis + started)',
  ['notstarted', 'started', 'weak', 'progressing', 'good', 'strong', 'mastered'].every((k) =>
    chip.includes(`'${k}'`),
  ),
);
check(
  'o selo usa as chaves novas e já não usa as antigas',
  chip.includes("t('mdBandProgressing')") &&
    chip.includes("t('mdBandGood')") &&
    chip.includes("t('mdBandStarted')") &&
    chip.includes("t('mdBandNotStarted')") &&
    !chip.includes('mdBandImprove') &&
    !chip.includes('mdBandNoData'),
);

/* --- rótulos nas 4 línguas; nomes rejeitados proibidos como selo --- */
const labels = [
  "mdBandWeak: 'Weak'",
  "mdBandProgressing: 'Progressing'",
  "mdBandGood: 'Good'",
  "mdBandStrong: 'Strong'",
  "mdBandMastered: 'Mastered'",
  "mdBandStarted: 'Started'",
  "mdBandNotStarted: 'Not started'",
  "mdBandWeak: 'Fraco'",
  "mdBandProgressing: 'Progredindo'",
  "mdBandGood: 'Bom'",
  "mdBandStrong: 'Forte'",
  "mdBandMastered: 'Dominado'",
  "mdBandStarted: 'Iniciado'",
  "mdBandNotStarted: 'Não iniciado'",
];
for (const l of labels) check(`i18n tem ${l}`, i18n.includes(l));
for (const key of ['mdBandProgressing', 'mdBandGood', 'mdBandStarted', 'mdBandNotStarted']) {
  const n = i18n.split(`${key}:`).length - 1;
  check(`a chave ${key} existe nas 4 línguas`, n === 4, `(encontradas ${n})`);
}
check(
  'as chaves antigas saíram do dicionário (mdBandImprove/mdBandNoData/mdPerf*)',
  !i18n.includes('mdBandImprove') &&
    !i18n.includes('mdBandNoData') &&
    !i18n.includes('mdPerfImprove') &&
    !i18n.includes('mdPerfStrong') &&
    !i18n.includes('mdPerfWeak'),
);
check(
  '"Can improve" e "Improving" não aparecem como selo em lado nenhum',
  !i18n.includes('Can improve') &&
    !i18n.includes("mdBandImprove: 'Improving'") &&
    !chip.includes('Improving') &&
    !src.includes('Improving'),
);
check(
  '"Pode melhorar" já não é selo (nem chave mdPerf/mdBand com esse valor)',
  !i18n.includes("mdBandImprove: 'Pode melhorar'") &&
    !i18n.includes("mdPerfImprove: 'Pode melhorar'") &&
    !chip.includes('Pode melhorar'),
);
check(
  '"Em desenvolvimento" (rejeitado pelo dono) não é selo',
  !i18n.includes("mdBandProgressing: 'Em desenvolvimento'") && !chip.includes('Em desenvolvimento'),
);
check(
  '"Masterizado" e "Mestre" (rejeitados) não são o selo de topo',
  !i18n.includes("mdBandMastered: 'Masterizado'") &&
    !i18n.includes("mdBandMastered: 'Mestre'") &&
    !chip.includes('Masterizado'),
);

console.log(failures === 0 ? '\nALL MASTERY-BAND CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
