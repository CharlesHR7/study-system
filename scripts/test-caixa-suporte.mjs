/* Caixa de suporte unificada (dono, 22/dez/2026: "Construir assim")
   — casos com categoria, referência humana, fio de conversa e
   respostas ao cliente pelos dois caminhos (caixa na app + e-mail).

   Método, no estilo da casa (sem base de dados, sem Resend real):
   1. COMPORTAMENTO: os libs puros REAIS são transpilados e correm —
      src/lib/feedbackAdmin.ts (categorias, defaults, referência,
      estados e filtros de casos) e src/lib/supportMailText.ts
      (confirmação e resposta ao cliente nas 4 línguas + alerta ao
      dono), mais o parser de params das notificações
      (src/lib/notifications.ts, com stubs de server-only/prisma)
      para o modelo support_reply.
   2. FONTE: asserções sobre as rotas e páginas — /api/contact e
      /api/feedback gravam a meta e enviam confirmação + alerta;
      a rota de resposta do dono escreve fio + notificação + e-mail;
      a rota do caso limita o cliente aos seus casos; os três
      formulários enviam categoria e idioma; o FAQ hpFaq4P já não
      aponta para um e-mail de suporte inexistente (4 línguas).
   Run from the repo root:  node scripts/test-caixa-suporte.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks++;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures++;
    console.log(`  FAIL ${label} ${extra}`);
  }
}

function transpile(relPath, outPath, rewrites = []) {
  const src = fs.readFileSync(relPath, 'utf8');
  let out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  for (const [re, rep] of rewrites) out = out.replace(re, rep);
  fs.writeFileSync(outPath, out);
  delete require.cache[outPath];
  return require(outPath);
}

// ─── 1. feedbackAdmin: categorias, referência, estados, filtros ──
const fa = transpile('src/lib/feedbackAdmin.ts', '/tmp/caixa-feedbackAdmin.cjs');

check('categorias são as 6 aprovadas', fa.SUPPORT_CATEGORIES.join(',') === 'suporte,pagamento,conteudo,sugestao,reclamacao,outro');
check('normalize: valor bom passa', fa.normalizeSupportCategory('pagamento') === 'pagamento');
check('normalize: desconhecido → outro', fa.normalizeSupportCategory('banana') === 'outro');
check('normalize: null → fallback dado', fa.normalizeSupportCategory(null, 'suporte') === 'suporte');
check('orNull: desconhecido → null', fa.supportCategoryOrNull('banana') === null);
check('legado público: question → conteudo', fa.legacyPublicCategory('question') === 'conteudo');
check('legado público: idea → sugestao', fa.legacyPublicCategory('idea') === 'sugestao');
check('legado público: general → outro', fa.legacyPublicCategory('general') === 'outro');
check('legado público: valor da caixa nova não é legado', fa.legacyPublicCategory('suporte') === null);
check('default interno: QUESTION_REPORT → conteudo', fa.defaultCategoryForFeedbackType('QUESTION_REPORT', false) === 'conteudo');
check('default interno: com questionId → conteudo', fa.defaultCategoryForFeedbackType('GENERAL', true) === 'conteudo');
check('default interno: EXAM_REPORT → outro', fa.defaultCategoryForFeedbackType('EXAM_REPORT', false) === 'outro');
check('default interno: GENERAL → suporte', fa.defaultCategoryForFeedbackType('GENERAL', false) === 'suporte');

const ref1 = fa.caseRef('cmk1234567890abcdefwxyz');
check('referência: formato H101-XXXXXX', /^H101-[A-Z0-9]{6}$/.test(ref1), ref1);
check('referência: estável (mesmo id → mesma ref)', fa.caseRef('cmk1234567890abcdefwxyz') === ref1);
check('referência: ids diferentes → refs diferentes', fa.caseRef('cmk1234567890abcdefwxy1') !== fa.caseRef('cmk1234567890abcdefwxy2'));
check('referência: id vazio não parte', fa.caseRef('') === 'H101-000000');

check('estado: DONE antigo lê-se CLOSED', fa.normalizeCaseStatus('DONE') === 'CLOSED');
check('estado: CLOSED → CLOSED', fa.normalizeCaseStatus('CLOSED') === 'CLOSED');
check('estado: ANSWERED → ANSWERED', fa.normalizeCaseStatus('ANSWERED') === 'ANSWERED');
check('estado: desconhecido → NEW', fa.normalizeCaseStatus('XYZ') === 'NEW');

const cases = [
  { id: 'a', category: 'pagamento', status: 'NEW' },
  { id: 'b', category: 'conteudo', status: 'ANSWERED' },
  { id: 'c', category: null, status: 'DONE' },
  { id: 'd', category: 'outro', status: 'CLOSED' },
  { id: 'e', category: 'suporte', status: 'NEW' },
];
const cids = (arr) => arr.map((i) => i.id).join(',');
check('filtro ALL/ALL mantém tudo', cids(fa.filterCases(cases, 'ALL', 'ALL')) === 'a,b,c,d,e');
check('filtro categoria pagamento', cids(fa.filterCases(cases, 'pagamento', 'ALL')) === 'a');
check('filtro categoria outro inclui sem-categoria', cids(fa.filterCases(cases, 'outro', 'ALL')) === 'c,d');
check('filtro estado CLOSED inclui DONE antigo', cids(fa.filterCases(cases, 'ALL', 'CLOSED')) === 'c,d');
check('filtro estado NEW', cids(fa.filterCases(cases, 'ALL', 'NEW')) === 'a,e');
check('filtro combinado conteudo+ANSWERED', cids(fa.filterCases(cases, 'conteudo', 'ANSWERED')) === 'b');

// ─── 2. supportMailText: e-mails ao cliente nas 4 línguas ────────
const smt = transpile('src/lib/supportMailText.ts', '/tmp/caixa-supportMailText.cjs', [
  [/require\(["']@\/lib\/feedbackAdmin["']\)/, 'require("/tmp/caixa-feedbackAdmin.cjs")'],
]);

for (const lang of ['en', 'pt', 'es', 'fr']) {
  const c = smt.buildCaseConfirmation({
    ref: 'H101-ABC123',
    category: 'pagamento',
    message: 'A minha compra não aparece na conta.',
    lang,
  });
  check(`confirmação ${lang}: assunto tem a referência`, c.subject.includes('H101-ABC123'));
  check(`confirmação ${lang}: corpo tem a categoria localizada`, c.text.includes(smt.categoryLabel(lang, 'pagamento')));
  check(`confirmação ${lang}: corpo tem a mensagem do cliente`, c.text.includes('A minha compra não aparece na conta.'));
  const r = smt.buildCaseReplyMail({ ref: 'H101-ABC123', body: 'Já corrigimos, obrigado!', lang });
  check(`resposta ${lang}: assunto tem a referência`, r.subject.includes('H101-ABC123'));
  check(`resposta ${lang}: corpo tem a resposta`, r.text.includes('Já corrigimos, obrigado!'));
}
check('lang desconhecida → en', smt.normalizeMailLang('de') === 'en');
check('categoria desconhecida no rótulo → Outro', smt.categoryLabel('pt', 'banana') === 'Outro (livre)');

const alert = smt.buildOwnerCaseAlert({
  ref: 'H101-ABC123',
  category: 'reclamacao',
  fromEmail: 'aluno@example.com',
  message: 'Quero o reembolso.',
  caseUrl: 'https://hangar101.app/app/admin/feedback',
});
check('alerta ao dono: assunto com ref + categoria', alert.subject.includes('H101-ABC123') && alert.subject.includes('Complaint'));
check('alerta ao dono: corpo com a ligação do caso', alert.text.includes('https://hangar101.app/app/admin/feedback'));
const alertReply = smt.buildOwnerCaseAlert({
  ref: 'H101-ABC123', category: 'suporte', fromEmail: 'a@b.co', message: 'Obrigado!', caseUrl: 'https://x', customerReply: true,
});
check('alerta de resposta do cliente: assunto distingue', alertReply.subject.includes('customer replied'));

// ─── 3. notifications: modelo support_reply ──────────────────────
fs.writeFileSync('/tmp/caixa-stub-empty.cjs', `'use strict'; module.exports = {};`);
fs.writeFileSync('/tmp/caixa-stub-prisma.cjs', `'use strict'; module.exports = { prisma: {} };`);
const notif = transpile('src/lib/notifications.ts', '/tmp/caixa-notifications.cjs', [
  [/require\(["']server-only["']\)/, 'require("/tmp/caixa-stub-empty.cjs")'],
  [/require\(["']@\/lib\/prisma["']\)/, 'require("/tmp/caixa-stub-prisma.cjs")'],
]);
const parsed = notif.parseNotificationParams(
  notif.serializeNotificationParams({ tpl: 'support_reply', ref: 'H101-ABC123', body: 'Resposta do dono' }),
);
check('params support_reply: roundtrip', parsed?.tpl === 'support_reply' && parsed.ref === 'H101-ABC123' && parsed.body === 'Resposta do dono');
check('params support_reply: sem body → cai no snapshot', notif.parseNotificationParams('{"tpl":"support_reply","ref":"H101-ABC123"}') === null);
check(
  'destino da nota support_reply é o caso',
  notif.notificationTarget({ kind: 'support_reply', postId: 'caseid123', aircraft: null, params: parsed }) === '/app/support/caseid123',
);

// ─── 4. Asserções de fonte: rotas, páginas e o FAQ corrigido ─────
const read = (p) => fs.readFileSync(p, 'utf8');

const contact = read('src/app/api/contact/route.ts');
check('contact: grava a meta do caso', contact.includes('setCaseMeta'));
check('contact: envia a confirmação ao cliente', contact.includes('sendCaseConfirmationMail'));
check('contact: alerta ao dono com referência', contact.includes('sendOwnerCaseAlertMail'));
check('contact: resposta inclui a referência', contact.includes('ref }') || contact.includes('ref,'));

const fbRoute = read('src/app/api/feedback/route.ts');
check('feedback POST: grava a meta e confirma', fbRoute.includes('setCaseMeta') && fbRoute.includes('sendCaseConfirmationMail'));
check('feedback POST: alerta ao dono', fbRoute.includes('sendOwnerCaseAlertMail'));
check('feedback GET: funde a meta (categoria)', fbRoute.includes('getCaseMetaMap'));
check('feedback PATCH: CLOSED aceite e DONE mapeia', fbRoute.includes("'CLOSED'") && fbRoute.includes("requested === 'DONE' ? 'CLOSED' : requested"));
check('feedback PATCH: fechar mantém o aviso handled', fbRoute.includes('notifyFeedbackHandled'));

const caseRoute = read('src/app/api/feedback/[id]/route.ts');
check('caso GET: cliente só vê os seus (userId)', caseRoute.includes('caseUserId === user.id'));
check('caso POST: resposta do cliente volta a NEW e avisa o dono', caseRoute.includes("setCaseStatus(id, 'NEW')") && caseRoute.includes('sendOwnerCaseAlertMail'));

const replyRoute = read('src/app/api/feedback/[id]/reply/route.ts');
check('resposta do dono: admin-gated', replyRoute.includes('isSiteAdmin'));
check('resposta do dono: entrega pelos dois caminhos', replyRoute.includes('deliverAdminReply'));

const casesLib = read('src/lib/supportCases.ts');
check('deliverAdminReply: escreve no fio', casesLib.includes('addCaseMessage'));
check('deliverAdminReply: nota na caixa do cliente', casesLib.includes('support_reply') && casesLib.includes('createAppNotification'));
check('deliverAdminReply: e-mail ao cliente', casesLib.includes('sendCaseReplyMail'));
check('deliverAdminReply: estado → ANSWERED', casesLib.includes("setCaseStatus(kase.id, 'ANSWERED')"));

const helpPage = read('src/app/help/page.tsx');
check('/help: selector de categoria da caixa', helpPage.includes('scCatSuporte') && helpPage.includes('category,'));
check('/help: mostra a referência no sucesso', helpPage.includes('scSentRef'));
const pubFb = read('src/app/feedback/page.tsx');
check('/feedback: categorias da caixa (sem as antigas)', pubFb.includes("value: 'reclamacao'") && !pubFb.includes('pfCatGeneral'));
const appFb = read('src/app/app/feedback/page.tsx');
check('/app/feedback: categoria pré-seleccionada conteudo no report', appFb.includes("question: 'conteudo'") && appFb.includes('category,'));
check('/app/feedback: sucesso liga ao caso', appFb.includes('/app/support/') && appFb.includes('scViewCase'));

const i18n = read('src/lib/i18n.tsx');
for (const bad of ['support e-mail shown above', 'e-mail de suporte exibido acima', 'correo de soporte que se muestra arriba', 'courriel de soutien indiqué ci-dessus']) {
  check(`hpFaq4P já não aponta para e-mail inexistente (${bad.slice(0, 18)}…)`, !i18n.includes(bad));
}
for (const key of ['scCatSuporte', 'scCatReclamacao', 'ntSupportReply', 'scMyCases', 'ntLinkCase']) {
  const n = i18n.split(`${key}:`).length - 1;
  check(`i18n: ${key} nas 4 línguas`, n >= 4, `found ${n}`);
}

const sql = read('caixa-suporte-prod.sql');
check('prod.sql: colunas category/email/lang', sql.includes('"category"') && sql.includes('"email"') && sql.includes('"lang"'));
check('prod.sql: tabela FeedbackMessage idempotente', sql.includes('CREATE TABLE IF NOT EXISTS "FeedbackMessage"'));

console.log(`\n${checks} checks, ${failures} failure(s)`);
if (failures) process.exit(1);
console.log('All caixa-suporte checks passed.');
