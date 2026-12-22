/* Correção dos dois furos de acesso provados ao vivo (22/dez/2026,
   ordem do dono "Corrige já os dois furos de acesso") — passagem
   autenticada como Compra Teste (conta só com Balloons + HF1):

   FURO 1 — folhas pagas inteiras via ?legacy=1 (P05 e C01):
   a decisão antiga de abertura testava `sheetLicences` contra
   houseOpen ANTES das ligações a módulos; nas folhas de agência
   ALL (46 das 79) sheetLicences devolve as 4 casas, e a casa AME
   da Compra Teste vinha derivada do passe de Balloons pré-corte
   (Balloons contava como linha-fonte da família AME). Resultado:
   qualquer casa aberta abria todas as folhas ALL. Correção:
   (a) a decisão pura sheetOpensFor (src/lib/studySheets/sheetGate.ts)
   decide folhas ligadas a módulos PELAS LIGAÇÕES (licença granular
   ou casa da licença ligada aberta por inteiro); (b) Balloons já
   não é linha-fonte da casa AME em studySheetsAccess — o seu passe
   deriva só a licença 'balloons'.

   FURO 2 — logbook M: imprimir + pedir assinatura abertos sem
   entitlement de logbook: canUseLogbookFeatures (servidor) e o
   espelho hasLogbookFeaturesFromState (cliente) aceitavam a flag
   `logbook` de QUALQUER licença (some()); como comprar um passe
   acende a flag na linha desse passe, o passe de Balloons abria as
   funções do logbook M — no servidor (sign-request/create incluído)
   e na UI (botão Print a sério, Request signature ativo, e a folha
   imprimível via Ctrl+P). Correção: a régua pura
   logbookFeaturesAllowed (planEntitlements.ts) — vale a flag da
   licença DESSE logbook ou a linha avulsa 'logbook'; o avulso
   acende a flag em todas as linhas no webhook, por isso chega.

   Este teste: (1) corre as DUAS funções puras reais (transpiladas)
   sobre personas fabricadas com os dados reais (ligações de
   moduleSheets.ts, agências do índice Compass, famílias de
   data.ts); (2) asserções de fonte de que os chamadores usam as
   réguas novas e de que os fallbacks antigos desapareceram.
   Run from the repo root:  node scripts/test-access-holes-fix.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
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
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(path.join(process.cwd(), p), 'utf8');

function load(rel, out) {
  const src = read(rel);
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

// ---------- (1a) logbookFeaturesAllowed: personas ----------
console.log('logbook: a flag de OUTRA licença não destrava as funções deste logbook:');
const P = load('src/lib/planEntitlements.ts', '/tmp/planEntitlementsGates.cjs');
const { logbookFeaturesAllowed } = P;
check('planEntitlements exporta logbookFeaturesAllowed', typeof logbookFeaturesAllowed === 'function');

// Compra Teste: passe de Balloons (a compra acende logbook na linha
// balloons) + HF1 — no logbook M tem de estar FECHADO (era o furo).
const compraTesteEnt = { balloons: { logbook: true }, 'fam-hf1': { logbook: false } };
check('Compra Teste (só Balloons) → logbook M fechado', logbookFeaturesAllowed(compraTesteEnt, 'm') === false);
check('Compra Teste → logbook da própria licença balloons aberto', logbookFeaturesAllowed(compraTesteEnt, 'balloons') === true);
// Passe M: aberto no logbook M, fechado no de outra licença.
check('passe M → logbook M aberto', logbookFeaturesAllowed({ m: { logbook: true } }, 'm') === true);
check('passe M → logbook E fechado', logbookFeaturesAllowed({ m: { logbook: true } }, 'e') === false);
// Avulso do logbook: o webhook acende a flag em TODAS as linhas.
const avulsoEnt = { m: { logbook: true }, e: { logbook: true }, s: { logbook: true }, balloons: { logbook: true }, regs: { logbook: false } };
check('avulso do logbook → aberto em qualquer logbook', logbookFeaturesAllowed(avulsoEnt, 'm') === true && logbookFeaturesAllowed(avulsoEnt, 'e') === true);
// Grant com escopo de logbook: linha 'logbook'.
check("grant 'logbook' → aberto", logbookFeaturesAllowed({ logbook: { logbook: true } }, 'm') === true);
// Basic / sem linhas: fechado.
check('basic → fechado', logbookFeaturesAllowed({ m: { logbook: false } }, 'm') === false);
check('sem linhas → fechado', logbookFeaturesAllowed({}, 'm') === false);

// ---------- (1b) sheetOpensFor com dados reais ----------
console.log('folhas: folhas ligadas decidem pelas ligações (dados reais):');
const G = load('src/lib/studySheets/sheetGate.ts', '/tmp/sheetGate.cjs');
const { sheetOpensFor } = G;
check('sheetGate exporta sheetOpensFor', typeof sheetOpensFor === 'function');

// Ligações reais folha→licenças, de moduleSheets.ts.
const msSrc = read('src/lib/studySheets/moduleSheets.ts');
const links = new Map();
{
  const parts = msSrc.split(/\n\s*"([a-z0-9-]+:[a-z0-9-]+)":\s*\[/);
  for (let i = 1; i < parts.length; i += 2) {
    const licence = parts[i].split(':')[0];
    const body = parts[i + 1].split('\n  ]')[0];
    for (const m of body.matchAll(/sheetId:\s*"([^"]+)"/g)) {
      if (!links.has(m[1])) links.set(m[1], new Set());
      links.get(m[1]).add(licence);
    }
  }
}
check('ligações reais lidas de MODULE_SHEETS', links.size >= 60, `(${links.size})`);
check('P05 ligada a m e faa-powerplant', links.get('P05')?.has('m') && links.get('P05')?.has('faa-powerplant'));
check('C01 ligada a m', links.get('C01')?.has('m'));
check('R-TC05 ligada a balloons', links.get('R-TC05')?.has('balloons'));

// Agências reais do índice Compass → casas da folha (espelho de sheetLicences).
const idxSrc = read('src/lib/compassSheetsIndex.ts');
const agency = {};
for (const m of idxSrc.matchAll(/"id":\s*"([^"]+)"[\s\S]*?"agency":\s*"([^"]+)"/g)) agency[m[1]] = m[2];
const HOUSES = ['ame', 'faa', 'anac', 'easa'];
const housesOf = (id) =>
  agency[id] === 'TC' ? ['ame'] : agency[id] === 'FAA' ? ['faa'] : agency[id] === 'ANAC' ? ['anac'] : agency[id] === 'EASA' ? ['easa'] : [...HOUSES];
check('P05 e C01 são folhas de agência ALL (era aí o curto-circuito)', agency['P05'] === 'ALL' && agency['C01'] === 'ALL');

// Famílias reais de data.ts → casa de cada licença.
const dataSrc = read('src/lib/studySheets/data.ts');
const famBlock = /SHEET_FAMILY_LICENCES[^=]*=\s*\{([\s\S]*?)\};/.exec(dataSrc)?.[1] ?? '';
const houseOf = new Map();
for (const m of famBlock.matchAll(/(\w+):\s*\[([^\]]*)\]/g)) {
  for (const id of m[2].matchAll(/'([^']+)'/g)) houseOf.set(id[1], m[1]);
}
check('famílias reais lidas de data.ts', houseOf.get('m') === 'ame' && houseOf.get('faa-powerplant') === 'faa');

const opens = (detail, id) =>
  sheetOpensFor(
    {
      houseOpen: new Set(detail.houseOpen ?? []),
      granularLicences: new Set(detail.granularLicences ?? []),
      granularHouses: new Set(detail.granularHouses ?? []),
    },
    housesOf(id),
    links.has(id) ? [...links.get(id)] : undefined,
    (lic) => houseOf.get(lic),
  );

// Personas (detalhe tal como sheetAccessDetailForUser o produz AGORA):
const compraTeste = { granularLicences: ['balloons'] }; // Balloons pré-corte já não deriva a casa AME
check('Compra Teste → P05 FECHADA (era o furo)', opens(compraTeste, 'P05') === false);
check('Compra Teste → C01 FECHADA (era o furo)', opens(compraTeste, 'C01') === false);
check('Compra Teste → R-TC05 (folha de Balloons) aberta', opens(compraTeste, 'R-TC05') === true);
const rafaelPreCorte = { houseOpen: ['ame'] }; // passe E pré-corte: família AME inteira
check('Rafael (E pré-corte) → P05 aberta (ligada a e/m, casa AME)', opens(rafaelPreCorte, 'P05') === true);
check('Rafael (E pré-corte) → C01 aberta', opens(rafaelPreCorte, 'C01') === true);
const khalilPosCorte = { granularLicences: ['m'], granularHouses: ['ame'] }; // passe M pós-corte
check('Khalil (M pós-corte) → P05 aberta (ligada a m)', opens(khalilPosCorte, 'P05') === true);
check('Khalil (M pós-corte) → C01 aberta (ligada a m)', opens(khalilPosCorte, 'C01') === true);
check('Khalil (M pós-corte) → R-TC05 FECHADA (não é a licença dele)', opens(khalilPosCorte, 'R-TC05') === false);
const packFaa = { houseOpen: ['faa'] }; // pack avulso FAA comprado antes da saída de venda
check('pack FAA → P05 aberta (ligada a faa-powerplant)', opens(packFaa, 'P05') === true);
check('pack FAA → C01 aberta (ligada a faa-general, casa FAA)', opens(packFaa, 'C01') === true);
// Folha sem ligação a módulos: régua antiga da casa mantém-se.
{
  const allIds = Object.keys(agency);
  const unlinked = allIds.filter((id) => !links.has(id)).sort();
  check('existem folhas sem ligação a módulos', unlinked.length > 0, `(${unlinked.length})`);
  const sample = unlinked.find((id) => agency[id] === 'ALL') ?? unlinked[0];
  check(`sem ligação (${sample}) → Compra Teste fechada`, opens(compraTeste, sample) === false);
  check(`sem ligação (${sample}) → passe da casa aberto`, opens(khalilPosCorte, sample) === true || opens(rafaelPreCorte, sample) === true);
}

// ---------- (2) asserções de fonte ----------
console.log('fonte: chamadores nas réguas novas, fallbacks antigos fora:');
const serverAuth = read('src/lib/serverAuth.ts');
check('canUseLogbookFeatures delega em logbookFeaturesAllowed', /canUseLogbookFeatures[\s\S]*?logbookFeaturesAllowed\(access\.licenseEntitlements/.test(serverAuth));
check('serverAuth sem o fallback some() do logbook', !serverAuth.includes('Object.values(access.licenseEntitlements).some((e) => e.logbook)'));
const entClient = read('src/lib/entitlementsClient.ts');
check('espelho do cliente sem o fallback some() do logbook', !/Object\.values\(state\.licenseEntitlements[\s\S]{0,80}logbook/.test(entClient));
const ssa = read('src/lib/studySheetsAccess.ts');
check("studySheetsAccess: Balloons fora das linhas-fonte da família", ssa.includes("id !== 'balloons'"));
check("studySheetsAccess: Balloons deriva a própria licença", ssa.includes("granularLicences.add('balloons')"));
check('studySheetsAccess: detailOpensSheet delega em sheetOpensFor', ssa.includes('sheetOpensFor('));
const sheetPage = read('src/app/app/sheets/[sheet]/page.tsx');
check('página da folha: vista legada passa por hasStudySheetAccess', sheetPage.includes('hasStudySheetAccess(loadedLegacy.meta.id)'));
const signReq = read('src/app/api/sign-request/create/route.ts');
check('sign-request/create mantém o gate no servidor', signReq.includes('canUseLogbookFeatures('));
const logbookCreate = read('src/app/api/logbook/create/route.ts');
check('criar logbook continua sem gate de passe (grátis)', !logbookCreate.includes('canUseLogbookFeatures('));

console.log(`\n${checks} verificações, ${failures} falhas`);
process.exit(failures ? 1 : 0);
