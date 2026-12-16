/* Guias gratuitos das quatro licenças (16/dez/2026).
   Guarda: (1) a allowlist pura de lib/handbooks.ts — 4 guias, ids
   validados, caminhos de PDF distintos; (2) os 4 PDFs existem em
   public/handbook/ e são PDFs reais; (3) os geradores da casa
   existem em ../handbook/; (4) a rota /api/handbook distingue o
   guia (default Part-66, 400 para id inventado, registo Feedback a
   nomear o guia, evento de funil com meta.handbook); (5) a página
   /handbook oferece os 4 guias, cada um com o seu formulário.
   Run from the repo root:  node scripts/test-handbooks.mjs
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

/* ---------- (1) allowlist pura, executada de verdade ---------- */
const src = read('src/lib/handbooks.ts');
const compiled = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const mod = { exports: {} };
new Function('module', 'exports', compiled)(mod, mod.exports);
const { HANDBOOK_IDS, HANDBOOKS, parseHandbookId, DEFAULT_HANDBOOK } = mod.exports;

check('são 4 guias', HANDBOOK_IDS.length === 4);
check('ids = part66, ame, ap, mma', ['part66', 'ame', 'ap', 'mma'].every((id) => HANDBOOK_IDS.includes(id)));
check('default é o Part-66', DEFAULT_HANDBOOK === 'part66');
for (const id of HANDBOOK_IDS) {
  check(`parseHandbookId('${id}')`, parseHandbookId(id) === id);
  check(`HANDBOOKS.${id} tem pdfPath em /handbook/`, HANDBOOKS[id].pdfPath.startsWith('/handbook/'));
}
check('parse tolera maiúsculas e espaços', parseHandbookId(' AME ') === 'ame');
check('parse rejeita id inventado', parseHandbookId('easa') === null);
check('parse rejeita não-string', parseHandbookId(42) === null && parseHandbookId(undefined) === null);
const paths = HANDBOOK_IDS.map((id) => HANDBOOKS[id].pdfPath);
check('os 4 caminhos de PDF são distintos', new Set(paths).size === 4);

/* ---------- (2) PDFs reais em public/handbook/ ---------- */
for (const id of HANDBOOK_IDS) {
  const p = 'public' + HANDBOOKS[id].pdfPath;
  const ok = fs.existsSync(p);
  check(`PDF existe: ${p}`, ok);
  if (ok) {
    const buf = fs.readFileSync(p);
    check(`PDF válido e substancial: ${p}`, buf.subarray(0, 4).toString('latin1') === '%PDF' && buf.length > 10000, `${buf.length} bytes`);
  }
}

/* ---------- (3) geradores da casa ---------- */
for (const g of ['build-handbook.mjs', 'build-handbook-ame.mjs', 'build-handbook-ap.mjs', 'build-handbook-mma.mjs']) {
  check(`gerador existe: ../handbook/${g}`, fs.existsSync('../handbook/' + g));
}

/* ---------- (4) rota /api/handbook ---------- */
const route = read('src/app/api/handbook/route.ts');
check('rota valida o guia com parseHandbookId', route.includes('parseHandbookId'));
check('rota assume DEFAULT_HANDBOOK sem declaração', route.includes('DEFAULT_HANDBOOK'));
check('rota responde 400 a id inválido', /Unknown handbook/.test(route) && /status: 400/.test(route));
check('registo Feedback nomeia o guia', route.includes('Guide: ${handbook.label}'));
check('download vem do guia pedido', route.includes('handbook.pdfPath'));
check('funil handbook_lead carrega meta.handbook', /name: 'handbook_lead'[\s\S]*meta: \{ handbook: handbookId \}/.test(route));
check('assunto do email nomeia o guia', route.includes('New request: ${handbook.label}'));

/* ---------- (5) página e formulário ---------- */
const page = read('src/app/handbook/page.tsx');
for (const id of HANDBOOK_IDS) {
  check(`página oferece o guia '${id}'`, page.includes(`id: '${id}'`));
}
check('página passa o guia ao formulário', page.includes('handbook={guide.id}'));
const form = read('src/components/handbook/HandbookForm.tsx');
check('formulário envia o guia no corpo', form.includes('handbook })') || form.includes('handbook }'));
check('formulário tem rótulo de download por guia', form.includes('DOWNLOAD_KEYS'));

/* ---------- (6) chaves i18n dos guias novos ---------- */
const i18n = read('src/lib/i18n.tsx');
const keys = ['hbPageTitle', 'hbPageIntro'];
for (const p of ['hbTc', 'hbAp', 'hbMma']) {
  keys.push(`${p}Title`, `${p}Intro`, `${p}Download`);
  for (let i = 1; i <= 5; i++) keys.push(`${p}Inside${i}`);
}
for (const k of keys) {
  const n = (i18n.match(new RegExp(`\\b${k}:`, 'g')) || []).length;
  check(`chave ${k} nas 4 línguas`, n === 4, `encontradas ${n}`);
}

console.log(failures === 0 ? '\nALL HANDBOOK CHECKS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
