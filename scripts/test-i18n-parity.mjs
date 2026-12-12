/* Paridade de idiomas da INTERFACE (12/dez/2026, entrada do francês):
   o francês entrou como 4.º idioma de interface com paridade TOTAL com
   pt/es (decisão do proprietário, 12/dez/2026) — nenhuma superfície pode
   ficar com 3 idiomas. As QUESTÕES nunca são traduzidas (ficam em
   inglês); esta guarda cobre só a interface: dicionário, conteúdo da
   Bússola, rótulos dos diagramas e formatação de números/datas.
   Falha se: faltar a chave `fr` em qualquer objeto {en,pt,es}; os
   conjuntos de chaves do dicionário divergirem entre idiomas; os
   marcadores {…} de uma chave diferirem do inglês; a forma (shape) do
   conteúdo da Bússola divergir entre idiomas; ou restar uma expressão
   de locale Intl sem o ramo `fr`.
   Run from the repo root:  node scripts/test-i18n-parity.mjs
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

function loadAst(path) {
  return ts.createSourceFile(path, fs.readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
}
function literalValue(node, warnings, file) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map((e) => literalValue(e, warnings, file));
  if (ts.isObjectLiteralExpression(node)) {
    const obj = {};
    for (const prop of node.properties) {
      if (ts.isPropertyAssignment(prop)) obj[prop.name.text ?? prop.name.getText()] = literalValue(prop.initializer, warnings, file);
      else warnings.push(`${file}: prop não-atribuição ${prop.getText().slice(0, 50)}`);
    }
    return obj;
  }
  warnings.push(`${file}: nó não-literal ${node.getText().slice(0, 60)}`);
  return null;
}
const tokens = (s) => (String(s).match(/\{[^{}]*\}/g) || []).sort();

// ---------- 1. i18n.tsx: tipo, switcher, persistência ----------
const i18nSrc = fs.readFileSync('src/lib/i18n.tsx', 'utf8');
check("Lang inclui 'fr'", /export type Lang = 'en' \| 'pt' \| 'es' \| 'fr'/.test(i18nSrc));
check('LANGS inclui o botão FR', i18nSrc.includes("{ code: 'fr', label: 'FR' }"));
check("provider aceita 'fr' guardado", i18nSrc.includes("saved === 'fr'"));

// ---------- 2. Dicionário: conjuntos de chaves + marcadores ----------
{
  const warnings = [];
  const sf = loadAst('src/lib/i18n.tsx');
  let dictNode = null;
  sf.forEachChild((n) => {
    if (ts.isVariableStatement(n)) {
      for (const d of n.declarationList.declarations) {
        if (d.name.getText() === 'dict') dictNode = ts.isAsExpression(d.initializer) ? d.initializer.expression : d.initializer;
      }
    }
  });
  const dict = {};
  for (const prop of dictNode.properties) dict[prop.name.text ?? prop.name.getText()] = literalValue(prop.initializer, warnings, 'i18n');
  check('dicionário tem os 4 idiomas', ['en', 'pt', 'es', 'fr'].every((l) => l in dict), Object.keys(dict).join(','));
  const enKeys = Object.keys(dict.en);
  for (const loc of ['pt', 'es', 'fr']) {
    const keys = Object.keys(dict[loc]);
    const missing = enKeys.filter((k) => !(k in dict[loc]));
    const extra = keys.filter((k) => !(k in dict.en));
    check(`dict.${loc}: mesmo conjunto de chaves que en (${enKeys.length})`, missing.length === 0 && extra.length === 0, `missing=${missing.slice(0, 5)} extra=${extra.slice(0, 5)}`);
    const badPh = enKeys.filter((k) => k in dict[loc] && JSON.stringify(tokens(dict.en[k])) !== JSON.stringify(tokens(dict[loc][k])));
    check(`dict.${loc}: marcadores {…} iguais ao en em todas as chaves`, badPh.length === 0, badPh.slice(0, 5).join(','));
    const badEmpty = enKeys.filter((k) => k in dict[loc] && dict.en[k] !== '' && dict[loc][k] === '');
    check(`dict.${loc}: nenhum valor vazio onde o en tem texto`, badEmpty.length === 0, badEmpty.slice(0, 5).join(','));
  }
  check('dicionário sem nós não-literais', warnings.length === 0, warnings.slice(0, 3).join(' | '));
}

// ---------- 3. Bússola: os 4 idiomas com a mesma forma ----------
function shapeDiff(a, b, path, out) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) { out.push(`${path}: comprimento`); return; }
    a.forEach((v, i) => shapeDiff(v, b[i], `${path}[${i}]`, out));
    return;
  }
  if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') { out.push(`${path}: tipo`); return; }
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    if (JSON.stringify(ka) !== JSON.stringify(kb)) { out.push(`${path}: chaves ${ka} vs ${kb}`); return; }
    for (const k of ka) shapeDiff(a[k], b[k], `${path}.${k}`, out);
  }
}
{
  const warnings = [];
  const sf = loadAst('src/lib/compass.ts');
  const subjects = {};
  sf.forEachChild((n) => {
    if (ts.isVariableStatement(n)) {
      for (const d of n.declarationList.declarations) {
        if ((d.type ? d.type.getText() : '').includes('Record<Lang, CompassSubjectContent>')) {
          const v = literalValue(d.initializer, warnings, 'compass');
          if (v && typeof v === 'object' && !Array.isArray(v)) subjects[d.name.getText()] = v;
        }
      }
    }
  });
  const names = Object.keys(subjects);
  check('bússola: assuntos com conteúdo encontrados', names.length > 0, `${names.length}`);
  for (const name of names) {
    const rec = subjects[name];
    check(`bússola ${name}: tem en/pt/es/fr`, ['en', 'pt', 'es', 'fr'].every((l) => l in rec), Object.keys(rec).join(','));
    for (const loc of ['pt', 'es', 'fr']) {
      if (!(loc in rec)) continue;
      const diffs = [];
      shapeDiff(rec.en, rec[loc], name, diffs);
      check(`bússola ${name}.${loc}: mesma forma que en`, diffs.length === 0, diffs.slice(0, 3).join(' | '));
    }
  }
}

// ---------- 4. Qualquer objeto {en,pt,es} em src tem de ter fr ----------
{
  const files = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name)) files.push(p);
    }
  };
  walk('src');
  const offenders = [];
  const visit = (node, file) => {
    if (ts.isObjectLiteralExpression(node)) {
      const keys = node.properties.filter(ts.isPropertyAssignment).map((p) => p.name.text ?? p.name.getText());
      if (keys.includes('en') && keys.includes('pt') && keys.includes('es') && !keys.includes('fr')) {
        offenders.push(`${file}: {${keys.join(',')}}`);
      }
    }
    node.forEachChild((c) => visit(c, file));
  };
  for (const f of files) visit(loadAst(f), f);
  check('nenhum objeto {en,pt,es} sem fr em src/', offenders.length === 0, offenders.slice(0, 6).join(' | '));
}

// ---------- 5. Expressões Intl com ramo fr ----------
{
  const lines = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name)) {
        fs.readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
          if (line.includes("lang === 'pt' ? 'pt-BR'") && !line.includes("lang === 'fr'")) lines.push(`${p}:${i + 1}`);
        });
      }
    }
  };
  walk('src');
  check("toda a expressão Intl 'pt-BR' tem ramo 'fr'", lines.length === 0, lines.slice(0, 6).join(' | '));
  const cs = fs.readFileSync('src/lib/communityStats.ts', 'utf8');
  check("communityStats LOCALES inclui fr: 'fr-CA'", cs.includes("fr: 'fr-CA'"));
}

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
