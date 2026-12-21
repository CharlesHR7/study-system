/* Botões da página do módulo (dono, 21/dez/2026 13:09–13:16,
   aprovado no mock e na colagem do Progresso da Licence M).
   A régua:
   - o CABEÇALHO do módulo mantém-se (título, os 4 cartões de
     números e a barra "o teu progresso neste módulo");
   - ABAIXO dele, os botões Visão geral · Curso · Prática ·
     Exame · Progresso, cada um com UMA coisa isolada;
   - Prática e Exame mostram o NÚMERO de tentativas no botão e,
     dentro, o REGISTO das últimas tentativas com data e
     resultado (no Exame, com o veredito face à nota de corte);
   - o Progresso são DOIS cartões separados (Resultados de
     exames / Conclusão de conteúdo), como o Progresso da
     licença — nunca fundidos;
   - a antiga FAIXA de desempenho fundida (estatísticas +
     gráfico no mesmo bloco) desapareceu.
   Esta guarda falha se a faixa voltar, se um botão sumir ou se
   os registos saírem dos separadores.
   Run from the repo root:  node scripts/test-module-tabs.mjs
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
const exists = (p) => fs.existsSync(p);

const engine = read('src/components/study/AdvancedEngine.tsx');
const panel = read('src/components/study/ModuleProgressPanel.tsx');
const records = read('src/components/study/ModuleAttemptRecords.tsx');
const i18n = read('src/lib/i18n.tsx');

/* --- a faixa fundida desapareceu --- */
check(
  'ModulePerformanceStrip foi apagado',
  !exists('src/components/study/ModulePerformanceStrip.tsx'),
);
check(
  'AdvancedEngine já não importa nem renderiza a faixa',
  !engine.includes('ModulePerformanceStrip'),
);

/* --- o cabeçalho mantém-se: números + barra de progresso --- */
check(
  'o cabeçalho mantém os cartões de números (mdStatBank/mdStatSeen)',
  engine.includes("t('mdStatBank')") && engine.includes("t('mdStatSeen')"),
);
check(
  'o cabeçalho mantém a barra de progresso do módulo (mdProgress)',
  engine.includes("t('mdProgress')") && engine.includes('masteredBarPct'),
);

/* --- os cinco botões, na ordem do dono --- */
const tabOrder = ['overview', 'curso', 'pratica', 'exame', 'progresso'].map(
  (id) => engine.indexOf(`id: '${id}'`),
);
check(
  'os cinco botões existem (overview/curso/pratica/exame/progresso)',
  tabOrder.every((i) => i >= 0),
);
check(
  'a ordem dos botões é Visão geral · Curso · Prática · Exame · Progresso',
  tabOrder.every((v, i, a) => i === 0 || v > a[i - 1]),
);
check(
  'Prática e Exame levam o número de tentativas do resumo do servidor',
  engine.includes('count: progressMod ? progressMod.practices : null') &&
    engine.includes('count: progressMod ? progressMod.tests : null'),
);
check(
  'o estado dos separadores aceita os cinco valores e ?tab= vence',
  engine.includes("'overview' | 'curso' | 'pratica' | 'exame' | 'progresso'") &&
    engine.includes("tab === 'progresso'"),
);

/* --- registos de tentativas dentro de Prática e Exame --- */
check(
  'AdvancedEngine renderiza o registo na Prática e no Exame',
  (engine.match(/<ModuleAttemptRecords/g) ?? []).length === 2 &&
    engine.includes('mode="practice"') &&
    engine.includes('mode="test"'),
);
check(
  'o registo mostra data e resultado; no exame, o veredito Aprovado/Reprovado',
  records.includes('fmtSession(s.createdAt)') &&
    records.includes("t('ltPassed')") &&
    records.includes("t('mdNotPassed')") &&
    records.includes('s.pct >= passMark'),
);

/* --- Progresso: dois cartões separados, como o da licença --- */
check(
  'o painel Progresso tem os dois blocos separados (data-attributes)',
  panel.includes('data-module-progress-block="exam-results"') &&
    panel.includes('data-module-progress-block="content-completion"'),
);
check(
  'o painel usa os textos e a régua do Progresso da licença',
  panel.includes("t('spExamBlockT')") &&
    panel.includes("t('spContentBlockT')") &&
    panel.includes("t('spMasteryRule')") &&
    panel.includes("t('spDifferentQ')") &&
    panel.includes('classifyMasteryBand'),
);
check(
  'o painel mostra os assuntos do próprio módulo com vistas X/Y',
  panel.includes('topicBreakdown.map') && panel.includes("t('pgSeen')"),
);

/* --- a fonte é única: useModuleProgress lê /api/progress --- */
const hook = read('src/components/study/useModuleProgress.ts');
check(
  'useModuleProgress lê GET /api/progress e filtra as sessões do módulo',
  hook.includes("fetch('/api/progress'") && hook.includes('s.moduleId === moduleId'),
);
check(
  'AdvancedEngine consome useModuleProgress',
  engine.includes('useModuleProgress(progressCtx, moduleId, screenMode)'),
);

/* --- rótulos novos nas 4 línguas; "Can improve" proibido --- */
for (const key of ['mdTabOverview', 'mdSummaryT', 'mdAttemptsPractice', 'mdAttemptsExam', 'mdNotPassed']) {
  const n = i18n.split(`${key}:`).length - 1;
  check(`a chave ${key} existe nas 4 línguas`, n === 4, `(encontradas ${n})`);
}
check(
  '"Can improve" não aparece no dicionário nem nos componentes novos',
  !i18n.includes('Can improve') &&
    !panel.includes('Can improve') &&
    !records.includes('Can improve'),
);
check(
  '"Pode melhorar" já não é selo em lado nenhum (régua de 6 níveis, 21/dez/2026 13:44)',
  !i18n.includes("mdBandImprove: 'Pode melhorar'") &&
    !i18n.includes("mdPerfImprove: 'Pode melhorar'") &&
    !panel.includes('Pode melhorar') &&
    !records.includes('Pode melhorar'),
);
check(
  'os estados EN são Not started / Started / Weak / Progressing / Good / Strong / Mastered',
  i18n.includes("mdBandWeak: 'Weak'") &&
    i18n.includes("mdBandProgressing: 'Progressing'") &&
    i18n.includes("mdBandGood: 'Good'") &&
    i18n.includes("mdBandStrong: 'Strong'") &&
    i18n.includes("mdBandMastered: 'Mastered'") &&
    i18n.includes("mdBandStarted: 'Started'") &&
    i18n.includes("mdBandNotStarted: 'Not started'"),
);

console.log(failures === 0 ? '\nALL MODULE-TABS CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
