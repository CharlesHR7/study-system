/* D6 — instrumentação do funil (16/dez/2026).
   Guarda: (1) a validação pura de eventos do cliente (lib/funnel.ts)
   aceita só a allowlist e limita todos os campos; (2) os eventos com
   sessão gravam-se no SERVIDOR nas APIs próprias e NÃO são aceites
   pela porta do cliente; (3) a gravação é fail-soft (try/catch, sem
   throw) — analytics nunca parte um fluxo; (4) as ligações estão
   todas no sítio: Analytics no layout, rota /api/events, eventos no
   handbook/checkout/sample-quiz, tracker no cabeçalho. (O readiness
   check foi fechado pelo dono em 21/dez/2026 — guarda própria abaixo.)
   Run from the repo root:  node scripts/test-funnel-events.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../package.json', import.meta.url));
const ts = require('typescript');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

function read(p) {
  return fs.readFileSync(p, 'utf8');
}

/* ---------- (1)+(2) validação pura, executada de verdade ---------- */
const funnelSrc = read('src/lib/funnel.ts');
const compiled = ts.transpileModule(funnelSrc, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const funnelModule = { exports: {} };
new Function('module', 'exports', compiled)(funnelModule, funnelModule.exports);
const { parseClientEvent, CLIENT_FUNNEL_EVENTS, SERVER_FUNNEL_EVENTS } = funnelModule.exports;

check('parseClientEvent exportado', typeof parseClientEvent === 'function');

const click = parseClientEvent({
  name: 'shelf_click',
  shelf: 'exams',
  target: 'AME One',
  path: '/',
  lang: 'pt',
  meta: { a: 1 },
});
check('clique válido aceite', !!click && click.shelf === 'exams' && click.lang === 'pt');
check(
  'clique sem prateleira rejeitado',
  parseClientEvent({ name: 'shelf_click', target: 'x' }) === null,
);
check(
  'clique com prateleira inventada rejeitado',
  parseClientEvent({ name: 'shelf_click', shelf: 'vault' }) === null,
);
check(
  'evento desconhecido rejeitado',
  parseClientEvent({ name: 'purchase', shelf: 'exams' }) === null,
);
for (const serverEvent of SERVER_FUNNEL_EVENTS) {
  check(
    `evento de servidor NÃO aceite ao cliente: ${serverEvent}`,
    parseClientEvent({ name: serverEvent }) === null,
  );
}
check(
  'sample_quiz_start aceite sem prateleira',
  !!parseClientEvent({ name: 'sample_quiz_start', path: '/sample-quiz' }),
);
const clamped = parseClientEvent({
  name: 'sample_quiz_complete',
  lang: 'xx',
  path: '/' + 'a'.repeat(500),
  meta: { big: 'b'.repeat(300), n: 42, ok: true, bad: { nested: 1 } },
});
check('língua inválida cai para null', !!clamped && clamped.lang === null);
check('path limitado a 200', !!clamped && clamped.path.length === 200);
check(
  'meta: string limitada, número/bool ficam, objecto cai',
  !!clamped &&
    clamped.meta.big.length === 80 &&
    clamped.meta.n === 42 &&
    clamped.meta.ok === true &&
    !('bad' in clamped.meta),
);
check('corpo não-objecto rejeitado', parseClientEvent('shelf_click') === null);
check(
  'CLIENT_FUNNEL_EVENTS = 4 eventos de cliente',
  CLIENT_FUNNEL_EVENTS.length === 4,
);

/* ---------- (3) gravação fail-soft ---------- */
const serverSrc = read('src/lib/funnel.server.ts');
check('recordFunnelEvent existe', /export async function recordFunnelEvent/.test(serverSrc));
check(
  'recordFunnelEvent é fail-soft (try/catch com return false)',
  /try \{[\s\S]*\$executeRawUnsafe[\s\S]*\} catch \{\s*return false;/.test(serverSrc),
);
check('insert parametriza (sem interpolação)', !/VALUES \(\$\{/.test(serverSrc));

/* ---------- (4) ligações ---------- */
const layout = read('src/app/layout.tsx');
check(
  'layout monta <Analytics/> da Vercel',
  layout.includes("from '@vercel/analytics/react'") && layout.includes('<Analytics />'),
);

const eventsRoute = read('src/app/api/events/route.ts');
check('rota /api/events valida com parseClientEvent', eventsRoute.includes('parseClientEvent'));
check('rota /api/events responde 204', /status: 204/.test(eventsRoute));
check(
  'rota emite o cookie h101_vid (httpOnly, 1 ano)',
  eventsRoute.includes('FUNNEL_COOKIE') && eventsRoute.includes('httpOnly: true'),
);

check(
  'readiness check FECHADO (dono, 21/dez/2026): rota removida e eventos fora da lista do servidor',
  !fs.existsSync('src/app/api/study/readiness/route.ts') &&
    !fs.existsSync('src/app/app/easa/readiness/page.tsx') &&
    !SERVER_FUNNEL_EVENTS.includes('readiness_start') &&
    !SERVER_FUNNEL_EVENTS.includes('readiness_complete'),
);
const handbook = read('src/app/api/handbook/route.ts');
check('handbook grava handbook_lead no servidor', handbook.includes("name: 'handbook_lead'"));
check(
  'handbook_lead distingue o guia pedido (meta.handbook)',
  /meta: \{ handbook: handbookId \}/.test(handbook),
);
const checkout = read('src/app/api/checkout/route.ts');
check('checkout grava checkout_start no servidor', checkout.includes("name: 'checkout_start'"));

const quiz = read('src/components/sample/SampleQuiz.tsx');
check(
  'sample quiz declara start/complete no cliente',
  quiz.includes("trackFunnelEvent('sample_quiz_start'") &&
    quiz.includes("trackFunnelEvent('sample_quiz_complete'"),
);

const chrome = read('src/components/layout/site-chrome.tsx');
check('cabeçalho público monta o FunnelClickTracker', chrome.includes('<FunnelClickTracker />'));
const tracker = read('src/components/analytics/FunnelClickTracker.tsx');
check(
  'tracker ouve cliques em [data-funnel-shelf]',
  tracker.includes("closest?.('[data-funnel-shelf]')") || tracker.includes('data-funnel-shelf'),
);

const schema = read('prisma/schema.prisma');
check('schema declara o modelo FunnelEvent', /model FunnelEvent \{/.test(schema));
const sql = read('funnel-events-prod.sql');
check(
  'SQL do dono cria a tabela (idempotente)',
  sql.includes('CREATE TABLE IF NOT EXISTS "FunnelEvent"'),
);

const pkg = JSON.parse(read('package.json'));
check(
  'dependência @vercel/analytics declarada',
  typeof pkg.dependencies['@vercel/analytics'] === 'string',
);

console.log(failures === 0 ? '\nALL FUNNEL CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
