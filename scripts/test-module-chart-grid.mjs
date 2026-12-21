/* Grelha rotulada nos DOIS gráficos de evolução (dono, 21/dez/2026
   11:14 + correção 12:12). A régua: a escala percentual visível —
   linhas de grelha em 70/80/90/100% com o rótulo de cada linha —
   vive nos dois sítios onde o aluno vê a evolução das notas:
   (a) o ExamTrendCard do Progresso (ProgressCard) e (b) o gráfico
   da FAIXA do módulo (páginas /app/m/* e equivalentes), que é o
   componente partilhado ExamEvolutionChart — o mesmo que os
   separadores Testes dos espaços usam em tom claro.
   A primeira passagem (11:14) pôs a grelha só em (a); o dono foi
   conferir (b) ao vivo e não a viu — "Não tá funcionando". Esta
   guarda impede a regressão silenciosa: se a grelha sair do
   componente partilhado, ou se a faixa deixar de o usar, falha.
   Run from the repo root:  node scripts/test-module-chart-grid.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const chart = read('src/components/study/ExamEvolutionChart.tsx');
const strip = read('src/components/study/ModulePerformanceStrip.tsx');
const progress = read('src/components/progress/ProgressCard.tsx');

/* --- (b) o componente partilhado tem a grelha rotulada --- */
check(
  'ExamEvolutionChart desenha a grelha [70, 80, 90, 100]',
  chart.includes('[70, 80, 90, 100].map((g) =>'),
);
check(
  'cada linha da grelha leva o rótulo percentual ({g}%)',
  chart.includes('{g}%') && chart.includes('textAnchor="end"'),
);
check(
  'a marca de aprovação continua tracejada, por cima da grelha',
  chart.indexOf('[70, 80, 90, 100]') < chart.indexOf('strokeDasharray="5 4"') &&
    chart.includes('passMark !== null'),
);

/* --- a faixa do módulo usa o componente partilhado (não um
   gráfico próprio sem grelha) --- */
check(
  'ModulePerformanceStrip importa e renderiza ExamEvolutionChart',
  strip.includes("import ExamEvolutionChart from '@/components/study/ExamEvolutionChart'") &&
    strip.includes('<ExamEvolutionChart'),
);
check(
  'a faixa não desenha SVG próprio (um só componente de gráfico)',
  !strip.includes('<svg'),
);

/* --- os espaços usam o mesmo componente (tom claro) --- */
for (const home of ['MSpaceHome', 'LicenceSpaceHome', 'ExamSpaceHome']) {
  const src = read(`src/components/spaces/${home}.tsx`);
  check(
    `${home} usa ExamEvolutionChart (a grelha chega aos separadores Testes)`,
    src.includes('<ExamEvolutionChart'),
  );
}

/* --- (a) o Progresso mantém a grelha dele: os dois sítios --- */
check(
  'ExamTrendCard (ProgressCard) mantém a grelha [70, 80, 90, 100]',
  progress.includes('[70, 80, 90, 100].map((g) =>'),
);

console.log(failures === 0 ? '\nALL MODULE-CHART GRID CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
