/* Skills Math/Metrology — geração no servidor (21/dez/2026, fecho do
   furo §2.3 da auditoria de acessos): os módulos de dados dos dois
   cursos (lib/math/sheets*.mjs, lib/metrology/sheets.mjs,
   lib/metrology/briefs.mjs) NÃO podem ser importados por código de
   cliente — foi assim que o curso inteiro (folhas pagas de Nível 5
   incluídas) viajou nos bundles JS públicos. A geração, a correção
   e a escada de dicas vivem em lib/{math,metrology}/server.ts atrás
   de /api/{math,metrology}/* com sessão + entitlement.
   Este teste fixa o inventário para o furo não voltar em silêncio.
   Run from the repo root:  node scripts/test-skills-server-generation.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const DATA_MODULES = [
  'lib/math/sheets.mjs',
  'lib/math/sheets-level',
  'lib/metrology/sheets.mjs',
  'lib/metrology/briefs.mjs',
];

// Ficheiros de cliente ('use client') debaixo de src/components e
// src/app: nenhum pode importar (runtime) os módulos de dados.
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(e.name)) out.push(full);
  }
  return out;
}
const clientFiles = [...walk('src/components'), ...walk('src/app')].filter((f) =>
  read(f).startsWith("'use client'"),
);
check('inventário de cliente não vazio', clientFiles.length > 20, `(${clientFiles.length})`);
for (const f of clientFiles) {
  const src = read(f);
  for (const mod of DATA_MODULES) {
    // import de runtime (não `import type`, que é apagado na compilação)
    const re = new RegExp(`^import\\s+(?!type\\b)[^;]*${mod.replace(/\./g, '\\.')}`, 'm');
    check(`${f} não importa ${mod}`, !re.test(src));
  }
}

// As rotas existem e estão atrás de sessão + entitlement.
for (const course of ['math', 'metrology']) {
  for (const route of ['sheet', 'items', 'check', 'hint']) {
    const p = `src/app/api/${course}/${route}/route.ts`;
    check(`${p} existe`, fs.existsSync(p));
    if (!fs.existsSync(p)) continue;
    const src = read(p);
    check(`${p} exige sessão`, /getSessionUser\(\)/.test(src));
    check(
      `${p} exige entitlement`,
      course === 'math' ? /hasMathAccess\(\)/.test(src) : /hasMetrologyAccess\(\)/.test(src),
    );
  }
  const server = read(`src/lib/${course}/server.ts`);
  check(`lib/${course}/server.ts é server-only`, /import 'server-only'/.test(server));
  check(
    `lib/${course}/server.ts importa os dados`,
    course === 'math' ? /from '\.\/sheets\.mjs'/.test(server) : /from '\.\/sheets\.mjs'/.test(server) && /from '\.\/briefs\.mjs'/.test(server),
  );
  // As vistas (payload/items) montam-se campo a campo: a resposta e
  // as armadilhas do exercício nunca entram num objeto servido.
  check(`lib/${course}/server.ts não serve a resposta do exercício`, !/answer:\s*ex\.answer/.test(server));
  check(`lib/${course}/server.ts não serve as armadilhas`, !/traps:\s*ex\.traps/.test(server));
}

console.log(failures ? `\n${failures} FALHA(S)` : '\nTUDO OK');
process.exit(failures ? 1 : 0);
