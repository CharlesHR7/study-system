// Metrology for Mechanics — regressão do lançamento (20/dez/2026)
import { readFileSync } from 'node:fs';
import {
  SHEETS, LEVELS, generateSheet, generateWorkedExample, generateParallelExample,
  generateShortSet, makeSeed, checkAnswer, sheetScore, fmt,
} from '../src/lib/metrology/sheets.mjs';
import { TOOL_BRIEFS, briefForSheet } from '../src/lib/metrology/briefs.mjs';
import {
  annotateSteps, fadingFor, hintLadder, recordQualifyingDay,
  placementFromCheckpoints, buildDailyPackage, summarizeTelemetry,
} from '../src/lib/metrology/method.mjs';
let fail = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : 'FAIL  ') + m); if (!c) fail++; };

ok(SHEETS.length === 42, '42 folhas');
ok(LEVELS.length === 6, '6 níveis');
ok(SHEETS.filter((s) => s.level.startsWith('Nível 0')).length === 6, 'Nível 0 = 6 folhas grátis registado');
for (const id of ['1', '7', '15']) ok(SHEETS.some((s) => s.id === id), `amostra ${id} existe`);
ok(SHEETS.every((s) => s.change && s.change.length > 5), 'uma mudança por folha (change nas 42)');
ok(Object.keys(TOOL_BRIEFS).length === 7, '7 briefs de ferramenta');
ok(SHEETS.every((s) => { const b = briefForSheet(s); return b.svg.includes('<svg') && b.parts.length >= 3 && b.read.length >= 3 && b.care.length >= 1; }),
  'brief em cada folha (diagrama, partes, como ler, cuidados)');
ok(briefForSheet(SHEETS[6]).key === 'caliper' && briefForSheet(SHEETS[14]).key === 'micrometer'
  && briefForSheet(SHEETS[28]).key === 'feeler' && briefForSheet(SHEETS[29]).key === 'bore'
  && briefForSheet(SHEETS[34]).key === 'thread', 'brief mapeado folha a folha');

// Motor: todas as folhas geram 10 itens com respostas aceites
let items = 0;
for (const sh of SHEETS) {
  for (const seed of ['TEST-1', 'TEST-2']) {
    const exs = generateSheet(sh, seed);
    if (exs.length !== 10) ok(false, `folha ${sh.id}: 10 exercícios`);
    for (const e of exs) {
      items++;
      if (!checkAnswer(e, `${String(e.answer).replace('.', ',')} ${e.unit}`).ok) {
        ok(false, `folha ${sh.id}: resposta aceite (${e.prompt.slice(0, 40)}…)`);
      }
    }
  }
}
ok(items === 42 * 2 * 10, `${items} itens gerados verificados`);
ok(generateShortSet(SHEETS[0], 'TEST-1').length === 5, 'conjunto curto = 5 itens');

// Método refinado
{
  const sh = SHEETS[6];
  const example = generateWorkedExample(sh, 'TEST-1');
  const exs = generateSheet(sh, 'TEST-1');
  ok(annotateSteps(example, sh).every((a) => a.why.startsWith('Porquê')), 'exemplo anotado com porquê');
  ok(fadingFor(exs[0], 0).missing === 0, 'ex.1 quase idêntico (resolução inferível)');
  ok(fadingFor(exs[1], 1).missing === 1 && fadingFor(exs[1], 1).shown.length === exs[1].steps.length - 1,
    'ex.2 falta último passo');
  ok(fadingFor(exs[2], 2).missing === 2, 'ex.3 faltam dois últimos');
  const parallel = generateParallelExample(sh, 'TEST-1', 3, exs[3].prompt);
  ok(parallel.prompt !== exs[3].prompt, 'exemplo paralelo com números diferentes');
  ok(hintLadder(sh, exs[3], parallel, fmt).map((h) => h.level).join() === '1,2,3,4',
    'escada pergunta→apontar→paralelo→solução');
  ok(!checkAnswer(exs[3], '999999').msg.includes(fmt(exs[3].answer)), 'verificar não revela resposta');
  ok(sheetScore(Array(10).fill({ ok: true }), [0, 0, 0, 4, 4, 0, 0, 0, 0, 0]).solo === 5,
    'dica máxima não conta solo');
  const d1 = recordQualifyingDay([], '2026-12-20', true, true);
  const dSame = recordQualifyingDay(d1.days, '2026-12-20', true, true);
  const d2 = recordQualifyingDay(d1.days, '2026-12-21', true, true);
  ok(!d1.mastered && !dSame.countedToday && d2.mastered, 'domínio 6/7 solo em 2 dias diferentes');
  const place = placementFromCheckpoints([
    { sheetId: '1', passed: true }, { sheetId: '7', passed: true },
    { sheetId: '15', passed: false }, { sheetId: '23', passed: false },
    { sheetId: '31', passed: false }, { sheetId: '37', passed: false },
  ]);
  ok(place.startId === '14', 'diagnóstico: partida um passo abaixo do limite');
  const pkg = buildDailyPackage(SHEETS, {}, '2026-12-20', null);
  ok(pkg.totalMinutes <= 25 && pkg.items.some((i) => i.kind === 'new'), 'pacote diário fechado ~20min');
  const tele = summarizeTelemetry([
    { sheetId: '7', firstTotal: 4, firstSolo: 2, errorKinds: { trap: 3 }, hintLevelsUsed: 2, durationSec: 600 },
    { sheetId: '7', firstTotal: 5, firstSolo: 3, errorKinds: { sign: 2 }, hintLevelsUsed: 1, durationSec: 540 },
  ]);
  ok(tele[0].flag !== null, 'telemetria assinala passo grande (erro alto repetido)');
}

// Fiação comercial e superfícies
const src = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
ok(src('src/lib/metrologyAccess.ts').includes("licenseId: 'metrology'"), 'entitlement metrology');
ok(src('src/lib/metrologyAccess.ts').includes('isSiteAdmin') && src('src/lib/metrologyAccess.ts').includes("'blanket'"),
  'dono/admin/validador pleno direto');
ok(src('src/lib/stripe.ts').includes("metrology: 'STRIPE_PRICE_METROLOGY'"), 'env STRIPE_PRICE_METROLOGY');
ok(src('src/lib/stripe.ts').includes('STRIPE_PRICE_METROLOGY_MONTHLY'), 'mensal avulso C$5.90 (tabela final 21/dez/2026)');
ok(src('src/lib/checkoutClient.ts').includes("metrology: 'C$39.90'"), 'checkoutClient C$39.90');
ok(src('src/components/metrology/MetrologyBuy.tsx').includes("startCheckout('metrology', 'one-time')")
  && src('src/components/metrology/MetrologyBuy.tsx').includes("startCheckout('metrology', 'monthly')")
  && src('src/components/metrology/MetrologyBuy.tsx').includes('C$39,90'), 'MetrologyBuy avulso 39,90 + mensal 5,90');
ok(src('src/app/metrology-for-mechanics/page.tsx').includes('C$39,90')
  && src('src/app/metrology-for-mechanics/page.tsx').includes('<MetrologyHero />'), 'página pública preço + hero');
ok(src('src/app/pricing/page.tsx').includes("skillFooter('metrology'")
  && src('src/app/pricing/page.tsx').includes('pvBundleNoMetrology'), 'pricing cartão + bundles sem Metrology');
ok(src('src/components/layout/AppSidebar.tsx').includes("'SHELF 09'")
  && src('src/components/layout/AppSidebar.tsx').includes('ROUTES.metrology'), 'sidebar Shelf 09');
ok(src('src/app/sitemap.ts').includes("'/metrology-for-mechanics'"), 'sitemap');
ok(src('src/lib/checkoutGroups.ts').includes("'english', 'math', 'metrology'"), 'checkout selector cursos');
ok(src('src/app/app/checkout/page.tsx').includes("case 'metrology':"), 'checkout título metrology');
ok(src('src/app/app/account/page.tsx').includes("productKey === 'metrology'"), 'conta título compra');
ok(src('src/lib/serverAuth.ts').includes("'english', 'math', 'metrology', 'faa-general'"), 'override dono/validador');
ok(src('src/components/metrology/MetrologySheetPlayer.tsx').includes('MetrologyBrief')
  && src('src/components/metrology/MetrologySheetPlayer.tsx').includes('recordQualifyingDay')
  && src('src/components/metrology/MetrologySheetPlayer.tsx').includes('metrologyLogTelemetry'),
  'player brief/domínio/telemetria');
ok(src('src/components/metrology/MetrologyMap.tsx').includes('buildDailyPackage')
  && src('src/components/metrology/MetrologyMap.tsx').includes('placementFromCheckpoints')
  && src('src/components/metrology/MetrologyMap.tsx').includes('summarizeTelemetry'),
  'mapa pacote/diagnóstico/telemetria');
{
  const i18n = src('src/lib/i18n.tsx');
  for (const k of ['shMetrology', 'pvMetrologyF1', 'pvMetrologyFree', 'pvMetrologyNoBundle',
    'pvBundleNoMetrology', 'hmMetrologyT', 'hmMetrologyP', 'hmMetrologyCta',
    'mtHeroTitleA', 'mtHeroSub', 'mtHeroFreeT', 'mtHeroFullD',
    'insMetrologyT', 'insMetrology1', 'insMetrology2', 'insMetrology3', 'insMetrology5']) {
    ok((i18n.match(new RegExp('^    ' + k + ':', 'gm')) || []).length === 4, k + ' x4 línguas');
  }
  ok(!/kumon/i.test(i18n + src('src/app/metrology-for-mechanics/page.tsx')
    + src('src/components/metrology/MetrologySheetPlayer.tsx')
    + src('src/components/metrology/MetrologyMap.tsx')), 'sem marca externa nos textos públicos');
}
console.log(fail ? `\n${fail} FAIL` : '\nALL PASS');
process.exit(fail ? 1 : 0);
