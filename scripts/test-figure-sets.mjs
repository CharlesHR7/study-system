/* Figuras-conjunto nas lições desenhadas (proprietário, 21/dez/2026
   17:15): um parágrafo só de imagens (≥2) — os rótulos de perigo do
   Dangerous Goods, os pictogramas GHS do Chemical Safety — renderizava
   cada imagem em bloco, em largura total, EMPILHADA: um "salto" enorme
   de scroll no telemóvel. Esta guarda fixa:
   1. a matriz pura de figureSets.ts: conjunto ≥2 agrupa; imagem única
      e parágrafo misto NÃO são tocados; a legenda "*Figure — …*" é
      reconhecida e fundida como legenda única do <figure>;
   2. a ligação: o parser desenhado (hf1Designed.ts, partilhado por
      Training inteiro, HF1, Balloons e REGS) aplica o agrupamento, e o
      componente da página desenhada traz a grelha compacta responsiva
      (minmax(96px, 148px) — 3 colunas no telemóvel, mais no desktop,
      sem esticar os rótulos);
   3. a auditoria de conteúdo: TODAS as linhas multi-imagem dos
      lessons.md estão em cursos servidos pelo parser desenhado
      (dgr1 módulo 01 ×4 conjuntos; cs1 módulos 01–02 ×3 conjuntos) —
      se um conjunto novo aparecer fora do parser, a guarda falha.
   Run from the repo root:  node scripts/test-figure-sets.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

/* ---- 1. matriz pura ---- */
console.log('figureSets matrix:');
{
  const src = read('src/lib/fam/figureSets.ts');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync('/tmp/figureSets-test.cjs', out);
  const lib = require('/tmp/figureSets-test.cjs');
  const { figureSetImgs, figureCaptionInner, buildFigureSetHtml } = lib;
  check('funções exportadas',
    [figureSetImgs, figureCaptionInner, buildFigureSetHtml].every((f) => typeof f === 'function'));

  const seven = Array.from({ length: 7 }, (_, i) => `<img src="/figures/dgr/label-${i}.svg" alt="label ${i}" width="140">`).join(' ');
  const set = figureSetImgs(`<p>${seven}</p>`);
  check('conjunto de 7 rótulos é reconhecido', Array.isArray(set) && set.length === 7);
  check('imagem única NÃO é conjunto', figureSetImgs('<p><img src="/a.jpg" alt="a" width="420"></p>') === null);
  check('parágrafo misto (texto + 2 imagens) NÃO é conjunto',
    figureSetImgs('<p>texto <img src="/a.svg"> <img src="/b.svg"></p>') === null);
  check('parágrafo de texto NÃO é conjunto', figureSetImgs('<p>Some prose.</p>') === null);

  const cap = figureCaptionInner('<p><em>Figure — the Division 4.1 labels (standard design).</em></p>');
  check('legenda "*Figure — …*" reconhecida', typeof cap === 'string' && cap.includes('Figure —'));
  check('itálico que não é legenda NÃO casa', figureCaptionInner('<p><em>On the ramp notes.</em></p>') === null);

  const html = buildFigureSetHtml(set, cap);
  check('figura montada: grelha + 7 imagens + 1 legenda',
    html.startsWith('<figure class="h101-figset">') &&
    html.includes('h101-figset-grid') &&
    (html.match(/<img/g) ?? []).length === 7 &&
    (html.match(/<figcaption>/g) ?? []).length === 1);
  const noCap = buildFigureSetHtml(set, null);
  check('sem legenda no texto, figura sem figcaption', !noCap.includes('<figcaption>'));
}

/* ---- 2. ligação (parser + componente) ---- */
console.log('wiring:');
{
  const parser = read('src/lib/fam/hf1Designed.ts');
  check('parser importa figureSets', parser.includes("from './figureSets'"));
  check('parser aplica figureSetImgs/buildFigureSetHtml',
    parser.includes('figureSetImgs(html)') && parser.includes('buildFigureSetHtml(imgs, caption)'));
  check('parser funde a legenda do bloco seguinte', parser.includes('figureCaptionInner(await marked.parse(next.text))'));
  const comp = read('src/components/fam/Hf1DesignedLesson.tsx');
  check('componente traz a grelha compacta (96px–148px)',
    comp.includes('repeat(auto-fill, minmax(96px, 148px))') && comp.includes('.h101-figset'));
}

/* ---- 3. auditoria de conteúdo ---- */
console.log('content audit:');
{
  const famDir = 'data/fam';
  const multiFiles = [];
  for (const course of fs.readdirSync(famDir)) {
    const cdir = `${famDir}/${course}`;
    if (!fs.statSync(cdir).isDirectory()) continue;
    for (const mod of fs.readdirSync(cdir)) {
      const f = `${cdir}/${mod}/lessons.md`;
      if (!fs.existsSync(f)) continue;
      const multi = read(f).split('\n').filter((l) => (l.match(/<img/g) ?? []).length >= 2).length;
      if (multi > 0) multiFiles.push(`${course}/${mod}:${multi}`);
    }
  }
  check('conjuntos só onde o parser desenhado os serve (dgr1/01 ×4, cs1/01 ×2, cs1/02 ×1)',
    JSON.stringify(multiFiles) === JSON.stringify(['cs1/module-01:2', 'cs1/module-02:1', 'dgr1/module-01:4']),
    `=${multiFiles.join(', ')}`);
  const dgr = read('data/fam/dgr1/module-01/lessons.md');
  check('dgr1 módulo 01 mantém as 4 legendas "Figure —"',
    (dgr.match(/\*Figure —/g) ?? []).length === 4);
}

console.log(`\n${checks - failures}/${checks} checks passed`);
if (failures > 0) { console.log('FIGURE SETS: FAIL'); process.exit(1); }
console.log('FIGURE SETS: ALL OK');
