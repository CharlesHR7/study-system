/* Gráfico de evolução — regra de visibilidade (dono, 16/dez/2026).
   O dono não encontrou o gráfico na própria conta (1 prova por
   matéria) e ordenou: "deixa visível mesmo com apenas uma e
   mostra onde o cara tá" + "antes também como zerado". A regra
   guardada aqui, nos três estados:
   (a) ZERO provas qualificantes → o ExamTrendCard renderiza o
       estado zerado (título + pgTrendEmpty), nunca some;
   (b) UMA prova numa matéria → a matéria entra no gráfico e a
       linha sobe da origem (0%) até à nota (dono, 16/dez/2026 —
       "uma linha traçando do zero até onde a pessoa já está",
       sobre o print da própria conta; substitui o ponto solto);
       a legenda mostra nome + nota mais recente;
   (c) DUAS+ provas → a linha continua de prova em prova, sempre
       a nascer da mesma origem no zero.
   E o cartão está presente também no ramo "sem progresso no
   servidor" (conta nova) quando a API respondeu.
   Run from the repo root:  node scripts/test-exam-trend-visibility.mjs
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

const card = read('src/components/progress/ProgressCard.tsx');
const i18n = read('src/lib/i18n.tsx');

/* --- a régua de entrada: ≥1 prova qualificante, nunca ≥2 --- */
const threshold = card.match(/mod\.examSeries\.length >= (\d+)/);
check(
  'matéria entra no gráfico com >= 1 prova qualificante',
  threshold !== null && threshold[1] === '1',
  threshold ? `encontrado >= ${threshold[1]}` : 'padrão não encontrado',
);
check(
  'a régua antiga (>= 2 para entrar) desapareceu',
  !/examSeries\.length >= 2/.test(card),
);
check(
  'o cartão já não está condicionado a trendLicences.length > 0',
  !card.includes('trendLicences.length > 0'),
);
check(
  'ExamTrendCard renderiza incondicionalmente no ramo do servidor',
  /<ExamTrendCard licences=\{trendLicences\} t=\{t\} fmtDate=\{fmtDate\} \/>/.test(card),
);

/* --- (a) estado zerado: ramo licences vazias + chave i18n ×4 --- */
check(
  'ExamTrendCard tem o ramo de estado zerado (licences.length === 0)',
  card.includes('licences.length === 0') && card.includes("t('pgTrendEmpty')"),
);
check(
  'o estado zerado não desenha SVG (sem eixos/pontos inventados)',
  card.indexOf("t('pgTrendEmpty')") < card.indexOf('<svg') ||
    !card.slice(card.indexOf('licences.length === 0'), card.indexOf("t('pgTrendEmpty')")).includes('<svg'),
);
const emptyKeys = i18n.match(/pgTrendEmpty:/g) ?? [];
check('pgTrendEmpty existe nas 4 línguas', emptyKeys.length === 4, `encontradas ${emptyKeys.length}`);
check(
  "pgTrendEmpty EN é o texto aprovado",
  i18n.includes(
    "pgTrendEmpty: 'No full-deck exams yet — your trend line starts with your first one.'",
  ),
);
check(
  'cartão zerado também no ramo sem progresso (conta nova, API ok)',
  /available === true && \(\s*<ExamTrendCard/.test(card),
);

/* --- (b) um ponto: linha desde a origem, círculo só na prova --- */
check(
  'cada linha nasce na origem 0% (ponto de origem antes das provas)',
  card.includes('const lineCoords = [{ cx: PAD_L, cy: y(0) }, ...coords];'),
);
check(
  'a polyline desenha com origem + provas (lineCoords.length >= 2: há linha já com 1 prova)',
  card.includes('lineCoords.length >= 2'),
);
check(
  'a régua antiga (coords.length >= 2, ponto solto sem linha) desapareceu',
  !card.includes('coords.length >= 2'),
);
check(
  'os círculos desenham só nas provas reais (a origem não leva círculo)',
  card.includes('<circle') && card.includes('coords.map((c, i) =>'),
);
check(
  'sem amplitude temporal, as provas deslocam um lugar (o lugar 0 é da origem)',
  card.includes('cx: x(Date.parse(p.date), i + 1, s.points.length + 1),'),
);
check(
  'legenda mostra nome + nota mais recente da matéria',
  card.includes('s.points[s.points.length - 1].pct'),
);

/* --- simulação da régua de qualificação (espelho da do componente) ---
   Uma licença qualifica se alguma matéria tiver examSeries com
   >= 1 ponto E houver nota de corte; a lista vazia = estado zerado. */
function qualifies(examSeriesList, passMark) {
  const subjects = examSeriesList.filter((s) => s && s.length >= 1);
  return subjects.length > 0 && passMark !== null;
}
check(
  'simulação (b): 1 prova qualifica a licença',
  qualifies([[ { date: '2026-12-14', pct: 87 } ]], 70) === true,
);
check(
  'simulação (c): 2+ provas qualificam a licença',
  qualifies([[{ date: '2026-12-01', pct: 60 }, { date: '2026-12-14', pct: 87 }]], 70) === true,
);
check(
  'simulação (a): 0 provas em todo o lado = estado zerado (não qualifica)',
  qualifies([[], []], 70) === false && qualifies([], 70) === false,
);
check(
  'simulação: sem nota de corte conhecida a licença não entra (FAM, examSeries null)',
  qualifies([null], null) === false,
);

/* --- simulação da geometria da origem (espelho das fórmulas do
   componente: PAD_L=8, PAD_T=16, plotW=504, plotH=154) --- */
const ySim = (pct) => 16 + 154 * (1 - Math.min(100, Math.max(0, pct)) / 100);
const xUniformSim = (idx, n) => 8 + (n <= 1 ? 504 / 2 : (504 * idx) / (n - 1));
check(
  'simulação origem: 0% fica no fundo do gráfico e a nota sobe (87% acima da origem)',
  ySim(0) === 170 && ySim(87) < ySim(0),
);
check(
  'simulação (b): 1 prova sem amplitude temporal — origem à esquerda (x=8), prova à direita',
  xUniformSim(0 + 1, 1 + 1) === 512,
);
check(
  'simulação (c): 2 provas sem amplitude temporal — lugares 1 e 2 de 3, origem no lugar 0',
  xUniformSim(1, 3) === 260 && xUniformSim(2, 3) === 512,
);

console.log(failures === 0 ? '\nALL EXAM-TREND VISIBILITY CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
