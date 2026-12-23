/* Recuperação de acesso — Fases 1+2 (dono, 23/dez/2026:
   "Construir as Fases 1 + 2"). A página /auth/forgot-password
   deixou de ser um beco, os e-mails saem localizados com a marca
   Hangar 101, o reset invalida sessões e tokens irmãos na mesma
   transacção, há e-mail de confirmação, registo de auditoria
   (AuthEvent, fail-soft até ao SQL do dono) e o admin dispara o
   link a partir da caixa de suporte sem ver a senha.

   Método, no estilo da casa (sem base de dados, sem Resend real):
   1. COMPORTAMENTO: o lib puro REAL é transpilado e corre —
      src/lib/authMailText.ts (e-mail do link, e-mail «senha
      alterada» e nota do fio, nas 4 línguas).
   2. FONTE: asserções sobre páginas, rotas, libs, schema e SQL —
      formulário real + confirmação neutra, anti-enumeração,
      endurecimento da transacção do reset, gating do admin.
   Run from the repo root:  node scripts/test-recuperacao-acesso.mjs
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

const read = (p) => fs.readFileSync(p, 'utf8');

// ─── 1. authMailText: os três textos, nas 4 línguas ─────────────
fs.writeFileSync(
  '/tmp/recup-stub-supportMailText.cjs',
  `exports.normalizeMailLang = (v) => (v === 'pt' || v === 'es' || v === 'fr' ? v : 'en');\n`,
);
const mt = transpile('src/lib/authMailText.ts', '/tmp/recup-authMailText.cjs', [
  [/require\("@\/lib\/supportMailText"\)/g, 'require("/tmp/recup-stub-supportMailText.cjs")'],
]);

const RESET_URL = 'https://hangar101.app/auth/reset-password?token=TOKEN_DE_TESTE';
for (const lang of ['en', 'pt', 'es', 'fr']) {
  const m = mt.buildResetPasswordMail({ resetUrl: RESET_URL, lang });
  check(`reset mail ${lang}: assunto com a marca Hangar 101`, m.subject.includes('Hangar 101'), m.subject);
  check(`reset mail ${lang}: sem a marca antiga AME ONE`, !/AME ONE/.test(m.subject + m.text));
  check(`reset mail ${lang}: corpo traz o link`, m.text.includes(RESET_URL));
  const c = mt.buildPasswordChangedMail({ lang, supportUrl: 'https://hangar101.app/help', when: new Date('2026-12-23T16:00:00Z') });
  check(`changed mail ${lang}: assunto com a marca Hangar 101`, c.subject.includes('Hangar 101'), c.subject);
  check(`changed mail ${lang}: corpo liga ao suporte`, c.text.includes('https://hangar101.app/help'));
  const note = mt.buildRecoveryThreadNote(lang);
  check(`nota do fio ${lang}: texto presente`, typeof note === 'string' && note.length > 40);
}
check('reset mail: idioma desconhecido cai para EN', mt.buildResetPasswordMail({ resetUrl: RESET_URL, lang: 'xx' }).subject === mt.buildResetPasswordMail({ resetUrl: RESET_URL, lang: 'en' }).subject);
check('nota do fio PT: menciona os 30 minutos', mt.buildRecoveryThreadNote('pt').includes('30 minutos'));

// ─── 2. Página forgot: formulário real + confirmação neutra ──────
const forgotPage = read('src/app/auth/forgot-password/page.tsx');
check('forgot page: tem formulário', /<form onSubmit=\{onSubmit\}/.test(forgotPage));
check('forgot page: faz POST à rota forgot', forgotPage.includes("fetch('/api/auth/forgot-password'"));
check('forgot page: envia o idioma da interface', /JSON\.stringify\(\{ email: cleanEmail, lang \}\)/.test(forgotPage));
check('forgot page: mostra a confirmação neutra', forgotPage.includes("t('auForgotSentBody')") && forgotPage.includes("t('auForgotSentTitle')"));
check('forgot page: valida o e-mail no cliente', forgotPage.includes("t('auForgotErrEmail')"));

// ─── 3. i18n: o beco morreu nas 4 línguas; chaves novas ×4 ───────
const i18n = read('src/lib/i18n.tsx');
check('i18n: auForgotBody já não diz «não disponível» em língua nenhuma',
  !/not available on this page|não está disponível nesta página|aún no está disponible en esta página|pas encore offerte sur cette page/.test(i18n));
for (const key of ['auForgotSubmit', 'auForgotSentBody', 'auResetTitle', 'auResetNew', 'auResetErrInvalid', 'auResetNewLink', 'auResetDoneNotice']) {
  const n = (i18n.match(new RegExp(`${key}:`, 'g')) ?? []).length;
  check(`i18n: ${key} existe nas 4 línguas`, n === 4, `encontradas ${n}`);
}

// ─── 4. Rota forgot: neutra sempre, sem fuga do URL/token ───────
const forgotRoute = read('src/app/api/auth/forgot-password/route.ts');
check('forgot route: usa a maquinaria partilhada', forgotRoute.includes('requestPasswordReset'));
check('forgot route: responde sempre { ok: true }', /NextResponse\.json\(\{ ok: true \}\)/.test(forgotRoute));
check('forgot route: nunca menciona resetUrl/token na resposta', !/resetUrl|hashToken|generateRawToken/.test(forgotRoute));
check('forgot route: sem o assunto antigo AME ONE', !forgotRoute.includes('AME ONE'));

// ─── 5. Maquinaria partilhada (lib/passwordReset.ts) ────────────
const mech = read('src/lib/passwordReset.ts');
check('maquinaria: token guardado só como hash', mech.includes('token: hashToken(token)'));
check('maquinaria: pedido novo consome os links pendentes', /passwordResetToken\.updateMany\(\{\s*where: \{ userId: user\.id, usedAt: null \}/.test(mech));
check('maquinaria: throttle do forgot mantido', mech.includes("throttleLockMinutes('forgot'") && mech.includes('FORGOT_MAX_REQUESTS'));
check('maquinaria: regista reset_requested', mech.includes("kind: 'reset_requested'"));
check('maquinaria: regista reset_admin_triggered quando é o admin', mech.includes("kind: 'reset_admin_triggered'"));
check('maquinaria: falha de envio registada (não engolida)', mech.includes("kind: 'reset_mail_failed'") && mech.includes('console.error'));
check('maquinaria: envia o e-mail localizado', mech.includes('sendResetPasswordMail'));
check('maquinaria: TTL de 30 minutos mantido', /1000 \* 60 \* 30/.test(mech));

// ─── 6. Rota reset: endurecimento na transacção ─────────────────
const resetRoute = read('src/app/api/auth/reset-password/route.ts');
check('reset route: apaga TODAS as sessões na transacção', /\$transaction\(\[[\s\S]*?prisma\.session\.deleteMany/.test(resetRoute));
check('reset route: consome os tokens irmãos', /passwordResetToken\.updateMany\(\{\s*where: \{ userId: row\.userId, usedAt: null/.test(resetRoute));
check('reset route: regra da casa ≥8 mantida', resetRoute.includes('p.length < 8'));
check('reset route: código INVALID_OR_EXPIRED para a página', resetRoute.includes("code: 'INVALID_OR_EXPIRED'"));
check('reset route: regista reset_completed + password_changed',
  resetRoute.includes("kind: 'reset_completed'") && resetRoute.includes("kind: 'password_changed'"));
check('reset route: envia o e-mail «senha alterada»', resetRoute.includes('sendPasswordChangedMail'));

// ─── 7. Página de reset: i18n + estados + novo link ─────────────
const resetPage = read('src/app/auth/reset-password/page.tsx');
check('reset page: usa o dicionário (useLang)', resetPage.includes('useLang'));
check('reset page: sem cadeias hardcoded antigas', !resetPage.includes('Missing reset token. Please request a new reset link.'));
check('reset page: estado de link inválido/expirado', resetPage.includes("t('auResetErrInvalid')") && resetPage.includes('INVALID_OR_EXPIRED'));
check('reset page: estado de token em falta', resetPage.includes("t('auResetErrMissing')"));
check('reset page: acção «pedir um novo link» para o forgot', resetPage.includes('ROUTES.forgotPassword') && resetPage.includes("t('auResetNewLink')"));
check('reset page: envia o idioma no POST', /JSON\.stringify\(\{ token, newPassword: password, lang \}\)/.test(resetPage));
check('reset page: sucesso volta ao login com aviso', resetPage.includes('?reset=1'));

// ─── 8. Login: aviso pós-reset ───────────────────────────────────
const loginPage = read('src/app/auth/login/page.tsx');
check('login page: mostra o aviso quando ?reset=1', loginPage.includes("searchParams?.get('reset') === '1'") && loginPage.includes("t('auResetDoneNotice')"));

// ─── 9. AuthEvent: fail-soft + SQL + schema ─────────────────────
const authEvent = read('src/lib/authEvent.ts');
check('authEvent: escrita RAW SQL fail-soft (try/catch → false)', /try \{[\s\S]*?\$executeRaw[\s\S]*?\} catch \{\s*return false/.test(authEvent));
check('authEvent: guarda hash do e-mail, nunca o e-mail', authEvent.includes('"emailHash"') && authEvent.includes("createHash('sha256')"));
check('authEvent: kinds da frente presentes',
  ['reset_requested', 'reset_completed', 'password_changed', 'reset_admin_triggered', 'reset_mail_failed'].every((k) => authEvent.includes(`'${k}'`)));
const sql = read('auth-event-prod.sql');
check('SQL: cria a tabela AuthEvent de forma idempotente', sql.includes('CREATE TABLE IF NOT EXISTS "AuthEvent"'));
check('SQL: índices idempotentes', (sql.match(/CREATE INDEX IF NOT EXISTS/g) ?? []).length === 3);
const schema = read('prisma/schema.prisma');
check('schema: modelo AuthEvent declarado', /model AuthEvent \{/.test(schema));

// ─── 10. Admin: disparo a partir da caixa de suporte ────────────
const trigger = read('src/app/api/feedback/[id]/reset-link/route.ts');
check('trigger: admin-gated', trigger.includes('isSiteAdmin'));
check('trigger: corre a mesma maquinaria com triggeredByAdmin', trigger.includes('requestPasswordReset') && trigger.includes('triggeredByAdmin: true'));
check('trigger: deixa a nota localizada no fio', trigger.includes('addCaseMessage') && trigger.includes('buildRecoveryThreadNote'));
check('trigger: sem conta/e-mail responde com explicação clara', trigger.includes('no account with the email') && trigger.includes('no sender email'));
const adminPage = read('src/app/app/admin/feedback/page.tsx');
check('admin page: botão «Send recovery link»', adminPage.includes('Send recovery link'));
check('admin page: chama a rota reset-link do caso', adminPage.includes('/reset-link'));
check('admin page: sem e-mail do remetente, explicação visível', adminPage.includes('No sender email on this case'));

console.log(`\n${checks} checks, ${failures} failure(s).`);
if (failures > 0) process.exit(1);
console.log('All recovery checks passed.');
