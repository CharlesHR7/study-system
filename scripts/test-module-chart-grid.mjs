/* Grelha rotulada de ESCALA INTEIRA nos gráficos de evolução
   (dono, 21/dez/2026 11:14 + correções 12:12 e 13:14). A régua:
   a escala percentual visível — linhas de grelha de 0% a 100%,
   de 10 em 10, com o rótulo de cada linha — vive em todo o lado
   onde o aluno vê a evolução das notas: (a) o ExamTrendCard do
   Progresso (ProgressCard — conta, Progresso da licença e, desde
   21/dez/2026 13:12, o Progresso do módulo) e (b) o componente
   partilhado ExamEvolutionChart, que os separadores Testes dos
   espaços usam em tom claro.
   História: a primeira passagem (11:14) pôs a grelha só em (a)
   e só em 70–100; o dono foi conferir (b) ao vivo e não a viu —
   "Não tá funcionando" (12:12); e às 13:14 corrigiu a régua:
   a grelha cobre a escala INTEIRA, porque "se ele tirar nota
   baixa ele vai precisar visualizar também". Esta guarda impede
   a regressão silenciosa: se a grelha inteira sair de qualquer
   dos componentes, falha.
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

const FULL_GRID = '[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((g) =>';

const chart = read('src/components/study/ExamEvolutionChart.tsx');
const progress = read('src/components/progress/ProgressCard.tsx');
const panel = read('src/components/study/ModuleProgressPanel.tsx');

/* --- (b) o componente partilhado tem a grelha inteira rotulada --- */
check(
  'ExamEvolutionChart desenha a grelha inteira 0–100 de 10 em 10',
  chart.includes(FULL_GRID),
);
check(
  'ExamEvolutionChart já não desenha só a grelha 70–100',
  !chart.includes('[70, 80, 90, 100].map((g) =>'),
);
check(
  'cada linha da grelha leva o rótulo percentual ({g}%)',
  chart.includes('{g}%') && chart.includes('textAnchor="end"'),
);
check(
  'a marca de aprovação continua tracejada, por cima da grelha',
  chart.indexOf('[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]') <
    chart.indexOf('strokeDasharray="5 4"') && chart.includes('passMark !== null'),
);

/* --- os espaços usam o mesmo componente (tom claro) --- */
for (const home of ['MSpaceHome', 'LicenceSpaceHome', 'ExamSpaceHome']) {
  const src = read(`src/components/spaces/${home}.tsx`);
  check(
    `${home} usa ExamEvolutionChart (a grelha chega aos separadores Testes)`,
    src.includes('<ExamEvolutionChart'),
  );
}

/* --- (a) o ExamTrendCard mantém a MESMA grelha inteira --- */
check(
  'ExamTrendCard (ProgressCard) desenha a grelha inteira 0–100 de 10 em 10',
  progress.includes(FULL_GRID),
);
check(
  'ExamTrendCard já não desenha só a grelha 70–100',
  !progress.includes('[70, 80, 90, 100].map((g) =>'),
);
check(
  'a marca de aprovação do ExamTrendCard continua tracejada e rotulada, por cima da grelha',
  progress.indexOf('[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]') <
    progress.indexOf('strokeDasharray="5 4"') &&
    progress.includes("{t('pgPassMark')} {active.passMark}%"),
);

/* --- o Progresso do módulo usa o ExamTrendCard (a mesma grelha) --- */
check(
  'ModuleProgressPanel importa e renderiza ExamTrendCard',
  panel.includes("from '@/components/progress/ProgressCard'") &&
    panel.includes('<ExamTrendCard'),
);
check(
  'ModuleProgressPanel não desenha SVG próprio (um só componente de gráfico)',
  !panel.includes('<svg'),
);

console.log(failures === 0 ? '\nALL MODULE-CHART GRID CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
