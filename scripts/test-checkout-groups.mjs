/* Blocos do seletor da revisão de compra (decisão do proprietário,
   15/dez/2026): a lista plana do /app/checkout passa a agrupar por
   família, na ordem AME (Transport Canada) · A&P (FAA) · ANAC ·
   EASA One · FAM One, com o bloco do produto pré-selecionado aberto.

   Guarda, com os dados REAIS do registro (lib/families +
   lib/fam/courses via loader TS mínimo):
   1. A ordem dos blocos e a composição de cada um — no AME, a ordem
      ditada pelo proprietário: M · E · S · REGS · Balloons · Bundle ·
      Logbook (Balloons é licença TC: fica no bloco AME).
   2. O bloco FAM tem SÓ os 8 cursos de aeronaves compráveis — os 4
      Training (gratuitos na fundação, sem preço Stripe) ficam fora
      de TODOS os blocos.
   3. Os 21 produtos de licença de sempre continuam selecionáveis,
      cada um em exactamente um bloco, sem duplicados.
   4. blockForProduct/isCheckoutSelectable resolvem a pré-seleção por
      URL (?product=easa-a / ?product=fam-atr72 abrem o bloco certo).
   5. As chaves i18n novas existem nas 4 línguas e a página usa os
      blocos (aria-expanded, bloco inicial aberto), sem a lista plana.
   Run from the repo root:  node scripts/test-checkout-groups.mjs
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
  if (!cond) {
    failures++;
    console.log(`  ✗ ${label}${extra ? ` — ${extra}` : ''}`);
  }
}

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

// --- Loader TS mínimo: transpila e avalia módulos relativos,
// resolvendo imports .json com os ficheiros reais. ---
const cache = new Map();
function loadTs(absPath) {
  if (cache.has(absPath)) return cache.get(absPath).exports;
  const mod = { exports: {} };
  cache.set(absPath, mod);
  const src = fs.readFileSync(absPath, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const localRequire = (req) => {
    if (req.endsWith('.json')) {
      return JSON.parse(
        fs.readFileSync(path.resolve(path.dirname(absPath), req), 'utf8'),
      );
    }
    if (req.startsWith('.')) {
      const base = path.resolve(path.dirname(absPath), req);
      for (const cand of [`${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')]) {
        if (fs.existsSync(cand)) return loadTs(cand);
      }
      throw new Error(`cannot resolve ${req} from ${absPath}`);
    }
    if (req.startsWith('@/')) {
      return loadTs(path.join(root, 'src', `${req.slice(2)}.ts`));
    }
    return require(req);
  };
  new Function('require', 'module', 'exports', out)(localRequire, mod, mod.exports);
  return mod.exports;
}

const groups = loadTs(path.join(root, 'src/lib/checkoutGroups.ts'));
const client = loadTs(path.join(root, 'src/lib/checkoutClient.ts'));

const { CHECKOUT_BLOCKS, CHECKOUT_SELECTABLE, blockForProduct, isCheckoutSelectable } = groups;

// 1. Ordem e composição dos blocos
check(
  'ordem dos blocos: ame, faa, anac, easa, fam, training, courses',
  JSON.stringify(CHECKOUT_BLOCKS.map((b) => b.family)) ===
    JSON.stringify(['ame', 'faa', 'anac', 'easa', 'fam', 'training', 'courses']),
  CHECKOUT_BLOCKS.map((b) => b.family).join(','),
);
const byFamily = Object.fromEntries(CHECKOUT_BLOCKS.map((b) => [b.family, b.products]));
check(
  'AME: M · E · S · REGS · Balloons · Bundle · Logbook (ordem do proprietário)',
  JSON.stringify(byFamily.ame) ===
    JSON.stringify(['m', 'e', 's', 'regs', 'balloons', 'bundle', 'logbook']),
  byFamily.ame.join(','),
);
check(
  'FAA: general · airframe · powerplant · bundle',
  JSON.stringify(byFamily.faa) ===
    JSON.stringify(['faa-general', 'faa-airframe', 'faa-powerplant', 'faa-bundle']),
);
check(
  'ANAC: basico · cel · gmp · avi · bundle',
  JSON.stringify(byFamily.anac) ===
    JSON.stringify(['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi', 'anac-bundle']),
);
check(
  'EASA: a · b1 · b2 · b3 · bundle',
  JSON.stringify(byFamily.easa) ===
    JSON.stringify(['easa-a', 'easa-b1', 'easa-b2', 'easa-b3', 'easa-bundle']),
);

// 2. FAM: só aeronaves compráveis. Training (21/dez/2026): os 6
// cursos pagos + o pacote ganham bloco próprio; o HF1 é a demo —
// fora do seletor, não se vende.
check(
  'FAM: os 8 cursos de aeronaves, na ordem do catálogo',
  JSON.stringify(byFamily.fam) ===
    JSON.stringify([
      'fam-a220', 'fam-b767', 'fam-a320', 'fam-a330',
      'fam-b727', 'fam-a350', 'fam-atr72', 'fam-b737',
    ]),
  byFamily.fam.join(','),
);
check('Training fam-hf1 (demo) fora do seletor', !isCheckoutSelectable('fam-hf1'));
for (const training of ['fam-dgr1', 'fam-cs1', 'fam-insp1', 'fam-fts1', 'fam-ewis1', 'fam-wops1', 'training-bundle']) {
  check(
    `Training ${training} selecionável no bloco training`,
    isCheckoutSelectable(training) && blockForProduct(training)?.family === 'training',
  );
}

// 3. Os 22 produtos de licença continuam, uma vez cada
check(
  'CHECKOUT_SELECTABLE sem duplicados',
  new Set(CHECKOUT_SELECTABLE).size === CHECKOUT_SELECTABLE.length,
);
check(
  'total selecionável = 21 licenças + 8 FAM + 6 Training + 1 pacote Training + 6 cursos/bundles = 42 (packs Study Sheets fora de venda desde 21/dez/2026)',
  CHECKOUT_SELECTABLE.length === 42,
  String(CHECKOUT_SELECTABLE.length),
);
for (const p of ['sheets-ame', 'sheets-faa', 'sheets-anac', 'sheets-easa']) {
  check(
    `pack Study Sheets ${p} NÃO selecionável (fora de venda)`,
    !isCheckoutSelectable(p) && blockForProduct(p) === undefined,
  );
}
for (const p of client.CHECKOUT_PRODUCTS) {
  check(`licença ${p} selecionável`, isCheckoutSelectable(p));
  check(
    `licença ${p} em exactamente um bloco`,
    CHECKOUT_BLOCKS.filter((b) => b.products.includes(p)).length === 1,
  );
}

// 4. Pré-seleção por URL → bloco certo
check("?product=easa-a → bloco easa", blockForProduct('easa-a')?.family === 'easa');
check("?product=fam-atr72 → bloco fam", blockForProduct('fam-atr72')?.family === 'fam');
check("?product=m → bloco ame", blockForProduct('m')?.family === 'ame');
check("?product=balloons → bloco ame", blockForProduct('balloons')?.family === 'ame');
check('produto desconhecido → sem bloco', blockForProduct('nope') === undefined);
for (const cp of ['english', 'math', 'metrology', 'english-bundle', 'licence-math-bundle', 'math-bundle']) {
  check(`?product=${cp} → bloco courses (nunca default M)`, blockForProduct(cp)?.family === 'courses' && isCheckoutSelectable(cp));
}
check('alias bundle-english-math → math-bundle', client.normalizeCheckoutProduct('bundle-english-math') === 'math-bundle');
check('alias bundle-math → licence-math-bundle', client.normalizeCheckoutProduct('bundle-math') === 'licence-math-bundle');
for (const alias of ['licence-math', 'license-math-bundle', 'licence-m-math-bundle', 'm-math-bundle', ' Licence-Math-Bundle ']) {
  check(`alias ${alias} → licence-math-bundle`, client.normalizeCheckoutProduct(alias) === 'licence-math-bundle');
}
check('bundles de cursos são só mensais', client.isMonthlyOnly('english-bundle') && client.isMonthlyOnly('licence-math-bundle') && client.isMonthlyOnly('math-bundle') && !client.isMonthlyOnly('english') && !client.isMonthlyOnly('math') && !client.isMonthlyOnly('metrology'));
check('metrology avulso C$39.90 com mensal C$5.90 (tabela final 21/dez/2026)', client.ONE_TIME_PRICE.metrology === 'C$39.90' && client.hasMonthly('metrology') && client.MONTHLY_PRICE.metrology === 'C$5.90');

// 5. i18n ×4 + página usa os blocos
const i18n = read('src/lib/i18n.tsx');
for (const key of ['coBlockAme', 'coBlockFaa', 'coBlockAnac', 'coBlockEasa', 'coBlockFam', 'coBlockTraining', 'coBlockTrainingDesc', 'coBlockCourses', 'coBlockCoursesDesc', 'coGroupCourses', 'coAccess6', 'coOneTime6']) {
  const n = (i18n.match(new RegExp(`^    ${key}:`, 'gm')) || []).length;
  check(`i18n ${key} nas 4 línguas`, n === 4, `found ${n}`);
}
for (const b of CHECKOUT_BLOCKS) {
  check(
    `cabeçalho do bloco ${b.family} é uma chave coBlock*`,
    /^coBlock(Ame|Faa|Anac|Easa|Fam|Training|Courses)$/.test(b.headerKey),
    b.headerKey,
  );
}
const page = read('src/app/app/checkout/page.tsx');
check('página renderiza CHECKOUT_BLOCKS', page.includes('CHECKOUT_BLOCKS.map'));
check('página sem a lista plana antiga', !page.includes('CHECKOUT_PRODUCTS.map'));
check('blocos colapsáveis com aria-expanded', page.includes('aria-expanded={open}'));
check(
  'bloco inicial = bloco do produto da URL',
  page.includes('blockForProduct(initialProduct)'),
);
check(
  'pré-seleção sincroniza quando searchParams chegam depois do 1º render',
  page.includes('appliedQueryRef') &&
    page.includes('setProduct(initialProduct)') &&
    page.includes('setPlan(initialPlan)'),
);
check(
  'middleware preserva next interno seguro para sessão válida',
  read('src/middleware.ts').includes("searchParams.get('next')") &&
    read('src/middleware.ts').includes('destination.search'),
);
check('FAM usa o tier de produto (não passe de licença)', page.includes('getProductTier'));
check('FAM com nota de 6 meses', page.includes("t('coAccess6')"));

// 6. Ajustes do veredicto de UX (15/dez/2026): sub-grupos, descrições,
//    seleção sempre visível, «Passo 1 de 2»
const byFamilyGroups = Object.fromEntries(
  CHECKOUT_BLOCKS.map((b) => [b.family, b.groups]),
);
check(
  'AME sub-grupos: Licenças (m,e,s,regs,balloons) / Pacote (bundle) / Logbook',
  JSON.stringify(
    byFamilyGroups.ame.map((g) => [g.labelKey, g.products]),
  ) ===
    JSON.stringify([
      ['coGroupLicences', ['m', 'e', 's', 'regs', 'balloons']],
      ['coGroupBundle', ['bundle']],
      ['coGroupLogbook', ['logbook']],
    ]),
  JSON.stringify(byFamilyGroups.ame),
);
for (const fam of ['faa', 'anac', 'easa']) {
  const gs = byFamilyGroups[fam];
  check(
    `${fam}: 2 sub-grupos, bundle separado em último`,
    gs.length === 2 &&
      gs[1].labelKey === 'coGroupBundle' &&
      gs[1].products.length === 1 &&
      gs[1].products[0].endsWith('bundle'),
  );
}
check(
  'FAM: grupo único, sem rótulo',
  byFamilyGroups.fam.length === 1 && !byFamilyGroups.fam[0].labelKey,
);
for (const b of CHECKOUT_BLOCKS) {
  check(
    `grupos de ${b.family} concatenam = produtos do bloco`,
    JSON.stringify(b.groups.flatMap((g) => g.products)) ===
      JSON.stringify(b.products),
  );
  check(
    `descKey de ${b.family}`,
    b.descKey === `coBlock${b.family[0].toUpperCase()}${b.family.slice(1)}Desc`,
    b.descKey,
  );
}
for (const key of [
  'coBlockAmeDesc', 'coBlockFaaDesc', 'coBlockAnacDesc', 'coBlockEasaDesc',
  'coBlockFamDesc', 'coGroupLicences', 'coGroupBundle', 'coGroupLogbook',
  'coStepLabel',
]) {
  const n = (i18n.match(new RegExp(`^    ${key}:`, 'gm')) || []).length;
  check(`i18n ${key} nas 4 línguas`, n === 4, `found ${n}`);
}
check('página mostra a descrição da família', page.includes('t(block.descKey)'));
check('página renderiza os sub-grupos', page.includes('block.groups.map'));
check('página mostra o rótulo do sub-grupo', page.includes('group.labelKey'));
check(
  'seleção visível no cabeçalho do bloco fechado',
  page.includes('!open && block.products.includes(product)'),
);
check('rótulo «Passo 1 de 2» no topo do cartão', page.includes("t('coStepLabel')"));

// 7. Cenários de QA do veredicto — dados e coerções verificáveis
const { ONE_TIME_PRICE, MONTHLY_PRICE, hasMonthly } = client;
check('QA1: M C$128.20 vs Bundle C$248.20 comparáveis no bloco (preço único, tabela final)',
  ONE_TIME_PRICE.m === 'C$128.20' && ONE_TIME_PRICE.bundle === 'C$248.20');
check('QA2: M tem mensal (C$11.20/mês)', hasMonthly('m') && MONTHLY_PRICE.m === 'C$11.20');
check(
  'QA3: EASA B1 e Bundle no mesmo bloco, ambos com mensal (tabela final)',
  blockForProduct('easa-b1') === blockForProduct('easa-bundle') &&
    hasMonthly('easa-b1') && hasMonthly('easa-bundle') &&
    ONE_TIME_PRICE['easa-b1'] === 'C$47.20' &&
    MONTHLY_PRICE['easa-b1'] === 'C$9.90' &&
    ONE_TIME_PRICE['easa-bundle'] === 'C$122.40' &&
    MONTHLY_PRICE['easa-bundle'] === 'C$22.40',
);
const fams = loadTs(path.join(root, 'src/lib/families.ts'));
for (const fp of ['fam-a220', 'fam-a320']) {
  const entry = fams.getProduct(fp);
  check(
    `QA4: ${fp} preço único C$38.40 com mensal C$8.40 no registro (tabela final)`,
    entry?.product.oneTime?.price === 'C$38.40' && entry?.product.monthly?.price === 'C$8.40',
  );
}
{
  const entry = fams.getProduct('fam-dgr1');
  check(
    'QA4b: Training fam-dgr1 C$29.90 / C$5.90 no registro, validade 12',
    entry?.product.oneTime?.price === 'C$29.90' &&
      entry?.product.monthly?.price === 'C$5.90' &&
      entry?.product.validityMonths === 12,
  );
  const hf1 = fams.getProduct('fam-hf1');
  check(
    'QA4c: HF1 (demo) sem preço no registro — não se vende',
    !!hf1 && !hf1.product.oneTime && !hf1.product.monthly,
  );
}
check('QA6: troca de idioma sem reload (i18n por contexto + localStorage)',
  i18n.includes('hangar101.lang') && !i18n.includes('location.reload'));
check('QA7: coerção de plano sem mensal → one-time na página',
  page.includes("setPlan('one-time')"));
check('QA8: estado já-comprado substitui o pagamento',
  page.includes('coAlreadyOwned') && page.includes('isOwned'));
check('QA9: bloqueios de mensal com explicação própria',
  page.includes('coMonthlyBlocked') && page.includes('coMonthlyAlreadyActive'));
check('QA10: upgrade só paga após confirmação',
  page.includes('isUpgrade && !upgradeConfirmed'));
check('QA11: renovação só paga após confirmação com datas',
  page.includes('showRenewal && (!renewal || !renewalConfirmed)') &&
    page.includes('coRenewNewEnd'));
check('QA12: erro do servidor é mostrado, sem quebrar a página',
  page.includes('setErr(') && page.includes('startCheckout'));

console.log(
  failures === 0
    ? `✓ checkout-groups: ${checks}/${checks} verificações`
    : `✗ checkout-groups: ${failures}/${checks} falharam`,
);
process.exit(failures === 0 ? 0 : 1);
