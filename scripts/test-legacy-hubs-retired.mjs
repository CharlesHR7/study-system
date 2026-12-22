/* Choosers antigos aposentados (observação do dono, 21/dez/2026
   18:22): "tem algumas rotas levando ainda àqueles antigos módulos
   chooser". As páginas /app/m/hub, /app/e/hub e /app/s/hub (escolha de
   módulo do estilo antigo, cartões de vidro / linhas com Locked por
   escrito) saíram. Esta guarda fixa:
   1. as três páginas já não existem no disco;
   2. o middleware redireciona as três rotas em 308 para a home do
      espaço aberta no separador Matérias (#subjects) — a escolha de
      módulo do modelo novo — ANTES da porta de autenticação;
   3. nenhuma ligação interna aponta para os choosers (nem constantes
      ROUTES.*Hub de M/E/S, nem o cartão-porta nas homes E/S);
   4. /app/balloons/hub NÃO é um chooser: é o próprio Centro de Estudos
      (BregsStudy), destino vivo do cartão da home Balloons — fica.
   Run from the repo root:  node scripts/test-legacy-hubs-retired.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label}${extra ? ` — ${extra}` : ''}`);
  }
}

// 1. Páginas fora do disco.
for (const w of ['m', 'e', 's']) {
  check(`/app/${w}/hub page removed`, !exists(`src/app/app/${w}/hub/page.tsx`));
}

// 2. Redirect 308 no middleware, antes da porta de autenticação.
const mw = read('src/middleware.ts');
const hubIdx = mw.indexOf('legacyHub');
const authIdx = mw.indexOf('const isPrivate');
check('middleware has the legacy-hub redirect', hubIdx > -1);
check('hub redirect runs before the auth gate', hubIdx > -1 && authIdx > hubIdx);
check(
  'hub redirect targets the space home #subjects with 308',
  /url\.hash = 'subjects'/.test(mw) && /legacyHub\[1\]/.test(mw),
);

// 3. Sem ligações internas para os choosers.
const routes = read('src/lib/routes.ts');
check('ROUTES.mHub removed', !/^\s*mHub:/m.test(routes));
check('ROUTES.eHub removed', !/^\s*eHub:/m.test(routes));
check('ROUTES.sHub removed', !/^\s*sHub:/m.test(routes));
const licenceHome = read('src/components/spaces/LicenceSpaceHome.tsx');
check('LicenceSpaceHome has no hub door card', !/config\.hub/.test(licenceHome));
for (const w of ['e', 's']) {
  check(`/app/${w} page passes no hub config`, !/hub:\s*\{/.test(read(`src/app/app/${w}/page.tsx`)));
}

// 4. Balloons hub = Centro de Estudos, fica.
check('/app/balloons/hub still renders BregsStudy', /BregsStudy/.test(read('src/app/app/balloons/hub/page.tsx')));

console.log(failures === 0 ? `\nALL OK (${checks} checks)` : `\n${failures} FAILURES (${checks} checks)`);
process.exit(failures === 0 ? 0 : 1);
