/* Etapa 3 do redesign (16/dez/2026, aprovação do dono — "Manda ver" /
   "Aprovado"; mocks auditoria/mock-limpeza-2026-12-16/espaco.html +
   espaco-easa.html; veredicto §8.5, §9; checklist (iii), (iv) estado
   honesto EASA, (viii) anatomia do espaço). Guarda no código:
   (1) anatomia dos cinco espaços: breadcrumb → cabeçalho → tabs →
       PRÓXIMO PASSO → matérias/módulos → progresso → acesso, por
       marcadores data-space-* em ordem no fonte;
   (2) AME M: os dois blocos de progresso FISICAMENTE separados com
       os rótulos exactos das métricas (exam-results /
       content-completion), gráfico = o ExamTrendCard da conta
       (importado, não copiado), fonte única getProgressSummary +
       getUserSpaces; seen/mastered rotulados em separado;
   (3) NENHUM "overall progress" (nem variantes) nas superfícies
       novas;
   (4) EASA: secção de progresso honesta — sem gráfico (nenhum
       ExamTrendCard/svg de tendência), sem percentagens (nenhum
       pctMastered/% solto na peça), sem 0%; próximo passo = primeiro
       módulo aberto das flags; módulos por abrir = incluídos no
       passe; chip "not tracked yet";
   (5) breadcrumb presente nas cinco páginas de espaço;
   (6) paridade de destinos de /app/m: SP/AF/PP, REGS ?from=m,
       Compass do mundo m, UnlockCard, nota de estudo — todos
       alcançáveis da página do espaço;
   (7) ProgressCard da conta INTOCADO como casa dos achievements
       (continua montado na conta; o espaço é o terceiro ponto de
       acesso aos mesmos dados).
   Run from the repo root:  node scripts/test-redesign-stage3.mjs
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

const chrome = read('src/components/spaces/SpaceChrome.tsx');
const mHome = read('src/components/spaces/MSpaceHome.tsx');
const licenceHome = read('src/components/spaces/LicenceSpaceHome.tsx');
const mProgress = read('src/components/spaces/MSpaceProgress.tsx');
const mPage = read('src/app/app/m/page.tsx');
const easaHome = read('src/components/spaces/EasaSpaceHome.tsx');
const progressCard = read('src/components/progress/ProgressCard.tsx');
const account = read('src/app/app/account/page.tsx');
const i18n = read('src/lib/i18n.tsx');

/* (1)+(5) anatomia e breadcrumb */
check('cromagem: breadcrumb com data-space-breadcrumb', chrome.includes('data-space-breadcrumb'));
check('cromagem: cabeçalho + tabs + cartão de acesso partilhados',
  chrome.includes('data-space-header') && chrome.includes('data-space-tabs') && chrome.includes('data-space-access'));
for (const [label, src] of [['AME M', mHome], ['EASA', easaHome]]) {
  const order = ['data-space-next-step', label === 'AME M' ? 'data-space-subjects' : 'data-space-modules', 'data-space-progress'];
  const idx = order.map((m) => src.indexOf(m));
  check(`${label}: ordem próximo passo → conteúdos → progresso`,
    idx.every((v) => v >= 0) && idx[0] < idx[1] && idx[1] < idx[2], JSON.stringify(idx));
  check(`${label}: usa SpaceBreadcrumb/SpaceHeader/SpaceTabs/SpaceAccessCard`,
    ['SpaceBreadcrumb', 'SpaceHeader', 'SpaceTabs', 'SpaceAccessCard'].every((c) => src.includes(c)));
}
for (const t of ['a', 'b1', 'b2', 'b3']) {
  const p = read(`src/app/app/easa-${t}/page.tsx`);
  check(`easa-${t}: página servidora fina sobre a concha partilhada`,
    p.includes('EasaSpaceHome') && p.includes('getUserSpaces') && p.includes('getHubUser'));
}
check('AME M: página servidora lê read-model + getProgressSummary (fonte única)',
  mPage.includes('getUserSpaces') && mPage.includes('getProgressSummary') && mPage.includes('getHubUser'));
check('AME M: tabs Overview/Subjects/Practice/Tests/Progress',
  ['spOverview', 'spSubjects', 'spPractice', 'spTests', 'spProgress'].every((k) => mHome.includes(`'${k}'`)));
check('EASA: tabs Overview/Modules/Practice/Tests/Progress',
  ['spOverview', 'spModules', 'spPractice', 'spTests', 'spProgress'].every((k) => easaHome.includes(`'${k}'`)));

/* (2) AME M — dois blocos separados, métricas rotuladas */
check('progresso M: bloco exam-results presente', mProgress.includes('data-space-progress-block="exam-results"'));
check('progresso M: bloco content-completion presente', mProgress.includes('data-space-progress-block="content-completion"'));
check('progresso M: blocos são elementos irmãos distintos (grid de 2 cartões)',
  (mProgress.match(/data-space-progress-block=/g) || []).length === 2);
check('progresso M: gráfico é o ExamTrendCard da conta (importado, não copiado)',
  mProgress.includes("from '@/components/progress/ProgressCard'") && mProgress.includes('<ExamTrendCard'));
check('progresso M: ExamTrendCard exportado do ProgressCard (um só gráfico)',
  /export function ExamTrendCard/.test(progressCard));
check('progresso M: Best · Latest sobre provas qualificantes (bestExamPct + examSeries)',
  mProgress.includes('bestExamPct') && mProgress.includes('examSeries') && mProgress.includes('spBestLatest'));
check('progresso M: régua de domínio dita em palavras (score >= 3)',
  i18n.includes('counts as mastered when its score reaches 3 or more'));
check('progresso M: nota de que práticas/parciais não entram no gráfico',
  mProgress.includes('spExamNote') && mProgress.includes('spExamNone'));
check('progresso M: as duas medidas respondem a perguntas diferentes (spDifferentQ)',
  mProgress.includes('spDifferentQ'));
check('AME M: seen/mastered rotulados em separado (stSeenOf + stMastered, ContentLine)',
  mHome.includes('ContentLine') && read('src/components/spaces/SubjectCards.tsx').includes('stSeenOf') && read('src/components/spaces/SubjectCards.tsx').includes('stMastered'));
check('AME M: próximo passo vem do agregador (space.subject) com rota da matéria',
  mHome.includes('space.subject') && mHome.includes('SUBJECT_HREF'));
check('AME M: sem actividade → arranque honesto em Standard Practices (spStartFirstD)',
  mHome.includes('spStartFirstD') && mHome.includes('ROUTES.mStandardPractices'));
check('AME M: chip do último exame qualificante por matéria (spExamChip via examSeries)',
  mHome.includes('examSeries') && mHome.includes('SubjectCards') && read('src/components/spaces/SubjectCards.tsx').includes('spExamChip'));

/* (3) nenhum agregado */
for (const [label, src] of [['MSpaceHome', mHome], ['MSpaceProgress', mProgress], ['EasaSpaceHome', easaHome], ['SpaceChrome', chrome]]) {
  check(`${label}: sem "overall progress" nem variantes agregadas`,
    !/overall/i.test(src) && !/progresso geral/i.test(src));
}

/* (4) EASA honesto */
check('EASA: secção de progresso honesta (data-space-progress-honest)', easaHome.includes('data-space-progress-honest'));
check('EASA: cartão honesto com spEasaNotTrackedT/D + chip',
  easaHome.includes('spEasaNotTrackedT') && easaHome.includes('spEasaNotTrackedD') && easaHome.includes('spEasaNotTrackedChip'));
check('EASA: chip "not tracked yet" no cabeçalho', easaHome.includes('spNotTrackedChip'));
check('EASA: SEM gráfico de tendência na peça do espaço', !easaHome.includes('ExamTrendCard'));
check('EASA: SEM percentagens de progresso na peça do espaço',
  !easaHome.includes('pctMastered') && !easaHome.includes('0%'));
check('EASA: próximo passo = primeiro módulo ABERTO (trackAvailability)',
  easaHome.includes('trackAvailability') && easaHome.includes('avail.available[0]'));
check('EASA: módulos por abrir = incluídos no passe (spEasaComingIncluded das flags)',
  easaHome.includes('spEasaComingIncluded') && easaHome.includes('easaModuleStatus'));
check('EASA: módulos gerados do registo da trilha com rotas reais',
  easaHome.includes('track.modules.map') && easaHome.includes('ROUTES.module(licenceId, m.id)'));
check('EASA: cópia honesta diz "no chart and no percentages" (EN)',
  i18n.includes('shows no chart and no percentages rather than inventing them'));

/* (6) paridade de destinos /app/m */
for (const [label, frag] of [
  ['Standard Practices', 'ROUTES.mStandardPractices'],
  ['Airframe', 'ROUTES.mAirframe'],
  ['Powerplant', 'ROUTES.mPowerplant'],
  ['REGS com ?from=m', '`${ROUTES.regs}?from=m`'],
  ['UnlockCard (venda/estado do passe)', '<UnlockCard productId="m" />'],
  ['nota de estudo (guia become-ame)', 'LicenceStudyNote'],
]) check(`paridade /app/m: destino ${label}`, mHome.includes(frag));
check('paridade /app/m: destino compras na conta (SpaceAccessCard → ROUTES.account)',
  mHome.includes('SpaceAccessCard') && chrome.includes('ROUTES.account'));
/* Cartão-porta das folhas REMOVIDO das homes de licença (ordem do
   dono, 21/dez/2026): as folhas entram pelo caminho do curso. */
check('homes de licença: SEM o cartão-porta das folhas (SheetsEntryCard)',
  !mHome.includes('SheetsEntryCard') && !licenceHome.includes('SheetsEntryCard'));
for (const [label, frag] of [
  ['UnlockCard da trilha', 'UnlockCard productId={licenceId}'],
  ['cartão em-construção da família', 'easaBuildingTitle'],
  ['nota EASA', 'easaNoteTitle'],
  ['resumo de disponibilidade', 'easaAvailSummary'],
]) check(`paridade EASA: destino/peça ${label}`, easaHome.includes(frag));

/* (7) conta intacta */
check('conta: ProgressCard continua montado (achievements detail intoctado)',
  account.includes('ProgressCard'));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll Stage-3 space checks passed.');
