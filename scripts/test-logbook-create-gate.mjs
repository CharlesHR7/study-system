/* Logbook creation gate — modelo do dono (correção 12/dez/2026).
   Histórico: a Missão 4 · F5 exigia o entitlement de logbook na
   CRIAÇÃO (403 sem passe), o que trancava o basic fora do módulo
   inteiro. O dono corrigiu o modelo: criar o logbook e REGISTAR
   tarefas é do GRATUITO; o passe só destrava imprimir, adicionar o
   mecânico signatário e pedir assinaturas — gated nas rotas próprias
   via canUseLogbookFeatures (ver test-logbook-free-tier.mjs).
   Este guard fixa o lado da criação: sessão obrigatória, logbook
   existente devolvido (propriedade preservada — quem cancelou
   mantém o logbook), criação amarrada ao utilizador da sessão e
   NENHUM gate de plano nesta rota.
   Source-level guard (a rota precisa de sessão + BD para correr).
   Run from the repo root:  node scripts/test-logbook-create-gate.mjs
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

const route = fs.readFileSync('src/app/api/logbook/create/route.ts', 'utf8');

check('route still requires a session first (401)', /getSessionUser\(\)/.test(route) && /status: 401/.test(route));
check('existing logbook is still returned (ownership preserved)', /prisma\.logbook\.findFirst/.test(route) && /bound: true/.test(route));
check('creation still binds the logbook to the session user', /data: \{ userId: user\.id, licenceKey \}/.test(route) && /data: \{ userId: user\.id, licenceKey: null \}/.test(route));

// O modelo novo: NENHUM gate de plano na criação — o basic cria o
// logbook dele. As funções do passe vivem gated nas OUTRAS rotas.
check('no plan gate on creation (owner model 12/dez/2026)', !/canAccessModule\(access/.test(route) && !/canUseLogbookFeatures\(access/.test(route) && !/not included in your current plan/.test(route));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll logbook-create checks passed.');
