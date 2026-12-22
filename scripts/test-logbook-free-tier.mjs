/* Logbook no gratuito — modelo do dono (correção 12/dez/2026).
   Palavras do dono: a conta basic ABRE o logbook e FAZ REGISTOS; as
   ÚNICAS coisas barradas no gratuito são (1) impressão, (2) adicionar
   o mecânico que vai endorsar/assinar, (3) solicitação de
   assinaturas — essas três exigem passe (ou o plano só-logbook).

   Method, in the house style (fabricated data only, no database):
   1. BEHAVIOUR: the REAL client lib (src/lib/entitlementsClient.ts,
      transpiled with the REAL planEntitlements.ts) decides, for a
      fabricated basic state, a missing-row state and a premium
      state: page/entries access (canAccessModuleFromState) vs. pass
      features (hasLogbookFeaturesFromState).
   2. SOURCE assertions tie the model to the server: canAccessModule
      opens '<lic>.logbook'; canUseLogbookFeatures reads the flag;
      the create route has NO plan gate (basic CAN create — and
      entries flow through /api/logbook/state, which has no features
      gate either); the six feature routes (signatory management ×5
      + signature requests) refuse basic with 403; the read routes
      (signatories/list, signed-tasks) stay ungated so a cancelled
      student still SEES the logbook and its signatories; LogbookUI
      renders print / signatory controls / request button locked
      (with the pass link) when the features flag is off.

   Run from the repo root:  node scripts/test-logbook-free-tier.mjs
*/
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

/* ---- 1. BEHAVIOUR: the real client entitlement lib ---- */
console.log('entitlementsClient — behaviour:');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lbfree-'));
for (const name of ['planEntitlements', 'entitlementsClient']) {
  let src = fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  src = src.replaceAll('@/lib/planEntitlements', './planEntitlements');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(path.join(tmpDir, `${name}.js`), out);
}
const client = require(path.join(tmpDir, 'entitlementsClient.js'));
const { defaultLicenseExperience } = require(path.join(tmpDir, 'planEntitlements.js'));

const basicState = {
  entitlements: [],
  products: {},
  bundlesOwned: [],
  licenseEntitlements: { e: defaultLicenseExperience('basic') },
};
const missingRowState = {
  entitlements: [],
  products: {},
  bundlesOwned: [],
  licenseEntitlements: {},
};
const premiumState = {
  entitlements: [],
  products: {},
  bundlesOwned: [],
  licenseEntitlements: { e: { ...defaultLicenseExperience('premium'), logbook: true } },
};
const standaloneState = {
  entitlements: [],
  products: {},
  bundlesOwned: [],
  licenseEntitlements: { e: { ...defaultLicenseExperience('basic'), logbook: true } },
};

check('basic CAN open the logbook page (entries)', client.canAccessModuleFromState(basicState, 'e.logbook') === true);
check('missing-row account CAN open the logbook page', client.canAccessModuleFromState(missingRowState, 'e.logbook') === true);
check('basic CANNOT use pass features (print / signer / requests)', client.hasLogbookFeaturesFromState(basicState, 'e') === false);
check('missing-row account CANNOT use pass features', client.hasLogbookFeaturesFromState(missingRowState, 'e') === false);
check('premium CAN use pass features', client.hasLogbookFeaturesFromState(premiumState, 'e') === true);
check('standalone logbook plan CAN use pass features on a basic row', client.hasLogbookFeaturesFromState(standaloneState, 'e') === true);
check('null state grants nothing', client.canAccessModuleFromState(null, 'e.logbook') === false && client.hasLogbookFeaturesFromState(null, 'e') === false);

/* ---- 2. SOURCE: server mirror + route gates ---- */
console.log('server + routes — source:');
const serverAuth = fs.readFileSync('src/lib/serverAuth.ts', 'utf8');
check("serverAuth.canAccessModule opens '<lic>.logbook' for any licence holder", /if \(moduleId === 'logbook'\) return true;/.test(serverAuth));
check('serverAuth.canUseLogbookFeatures delegates to the pure rule (logbookFeaturesAllowed)', /export function canUseLogbookFeatures[\s\S]*?logbookFeaturesAllowed\(access\.licenseEntitlements/.test(serverAuth));
const planEnt = fs.readFileSync('src/lib/planEntitlements.ts', 'utf8');
check('logbookFeaturesAllowed reads the flag of THAT licence (no any-licence fallback)', /export function logbookFeaturesAllowed[\s\S]*?entitlements\[key\]\?\.logbook/.test(planEnt) && !/Object\.values\(entitlements\)\.some/.test(planEnt));
check('serverAuth exports the shared locked error', /export const LOGBOOK_FEATURES_LOCKED_ERROR/.test(serverAuth));

const create = fs.readFileSync('src/app/api/logbook/create/route.ts', 'utf8');
check('logbook/create has NO plan gate (basic creates)', !/canAccessModule\(access|canUseLogbookFeatures\(access/.test(create));

const state = fs.readFileSync('src/app/api/logbook/state/route.ts', 'utf8');
check('logbook/state (entries mirror) has NO features gate — entries stay writable', !/canUseLogbookFeatures/.test(state) && /getOwnedLogbook/.test(state));

const FEATURE_ROUTES = [
  'src/app/api/signatories/upsert/route.ts',
  'src/app/api/signatories/send-verify/route.ts',
  'src/app/api/signatory/create/route.ts',
  'src/app/api/signatory/[id]/update/route.ts',
  'src/app/api/signatory/[id]/send-verify/route.ts',
  'src/app/api/sign-request/create/route.ts',
];
for (const f of FEATURE_ROUTES) {
  const src = fs.readFileSync(f, 'utf8');
  check(`${f.split('/api/')[1]} refuses basic (canUseLogbookFeatures + 403)`,
    /canUseLogbookFeatures\(access/.test(src) && /LOGBOOK_FEATURES_LOCKED_ERROR/.test(src) && /status: 403/.test(src));
}

for (const f of ['src/app/api/signatories/list/route.ts', 'src/app/api/logbook/signed-tasks/route.ts']) {
  const src = fs.readFileSync(f, 'utf8');
  check(`${f.split('/api/')[1]} stays a read (no features gate — cancelled student still sees the logbook)`, !/canUseLogbookFeatures/.test(src));
}

/* ---- 3. SOURCE: LogbookUI locks ---- */
console.log('LogbookUI — source:');
const ui = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
check('UI resolves features from the student state', /hasLogbookFeaturesFromState\(s, licenceKey\)/.test(ui));
check('UI print button only fires window.print() when NOT locked', /featuresLocked \? \([\s\S]{0,300}licenceUnlockHref\(licenceKey\)[\s\S]{0,300}\) : \([\s\S]{0,200}window\.print\(\)/.test(ui));
/* The locked print block: assert the RULE inside the featuresLocked
   fragment, not text proximity. The old form pinned `.logbook-root`
   within 300 chars of `featuresLocked && (` — a long comment inside
   the block (the styled-jsx note, 22/dez/2026) pushed the selector
   past the window and the guard failed while the behaviour was
   correct. Slice the fragment and test the @media print rule itself. */
const lockedFragStart = ui.indexOf('{featuresLocked && (');
const lockedFrag = lockedFragStart >= 0 ? ui.slice(lockedFragStart, ui.indexOf('</>', lockedFragStart)) : '';
check('UI blocks print media when locked (.logbook-root display none)',
  /@media print/.test(lockedFrag) && /\.logbook-root\s*\{\s*display:\s*none/.test(lockedFrag));
check('UI signatory notice carries the pass link', /Signatories are included with a pass/.test(ui) && /See the pass that unlocks this module/.test(ui));
check('UI signatory inputs disabled when locked', (ui.match(/disabled=\{featuresLocked\}/g) ?? []).length >= 5);
check('UI hides the signatory select + request button when locked', (ui.match(/\{!featuresLocked && \(/g) ?? []).length >= 3);
check('UI requestSignature() refuses when locked (defence in depth)', /const requestSignature = async[\s\S]{0,200}if \(featuresLocked\)/.test(ui));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll logbook-free-tier checks passed.');
