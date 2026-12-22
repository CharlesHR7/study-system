/* Guarda das Licence bridges (21/dez/2026) — nasce do bug apanhado ao
   vivo pelo dono no EASA M7 (lição de abnormal events, módulo 20):
   os VALORES da bridge (níveis oficiais, formato do exame, nota de
   corte) desapareciam da página. A causa NÃO era dados: o markdown
   tinha os valores todos, em **negrito**; o parser produzia o HTML
   certo; mas a regra genérica `.lesson-prose strong { color:#0d213f }`
   (pensada para fundos claros) pintava os <strong> de azul-marinho
   sobre a barra azul-marinho da bridge — texto presente, invisível.
   A correcção: a bridge marca-se com a classe `h101-bridge` e o
   globals.css força cores claras dentro dela.

   Esta guarda varre TODAS as bridges de TODOS os cursos e falha se:
   1. a correcção CSS/componente regredir (classe ou regra sumir);
   2. alguma bridge tiver dados em falta: negrito vazio, marcadores
      ** por fechar, placeholders por preencher, ou segmentos a
      negrito da fonte que não cheguem ao HTML renderizado;
   3. o texto corrido da bridge mostrar o padrão de slot vazio
      (preposição/dois-pontos colados a pontuação: "at ;", "is: ,").
   Run from the repo root:  node scripts/test-designed-bridges.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label} ${extra}`); }
}

// --- 1. A correcção (componente + CSS) continua no lugar -----------
const component = fs.readFileSync(
  'src/components/fam/Hf1DesignedLesson.tsx',
  'utf8',
);
check(
  'Hf1DesignedLesson: bloco bridge marcado com .h101-bridge',
  /case 'bridge':[\s\S]{0,400}h101-bridge/.test(component),
);
const globals = fs.readFileSync('src/app/globals.css', 'utf8');
const bridgeStrong = globals.match(/\.h101-bridge\s+strong\s*\{([^}]*)\}/);
check(
  'globals.css: regra .h101-bridge strong existe',
  bridgeStrong !== null,
);
check(
  'globals.css: .h101-bridge strong força cor clara com !important',
  bridgeStrong !== null &&
    /!important/.test(bridgeStrong[1]) &&
    /color:\s*(#fff\b|#ffffff\b|white\b|#f8fafc\b)/i.test(bridgeStrong[1]),
  bridgeStrong ? bridgeStrong[1].trim() : 'sem regra',
);
const bridgeEm = globals.match(/\.h101-bridge\s+em\s*\{([^}]*)\}/);
check(
  'globals.css: regra .h101-bridge em força cor clara com !important',
  bridgeEm !== null &&
    /!important/.test(bridgeEm[1]) &&
    /color:/i.test(bridgeEm[1]),
);

// --- 2/3. Varredura das bridges nos dados --------------------------
// Cursos desenhados (ramo em hf1Designed.ts) — a bridge navy é deles.
const DESIGNED = [
  'hf1', 'bal1', 'reg1', 'str1',
  'dgr1', 'cs1', 'insp1', 'fts1', 'ewis1', 'wops1',
  'easa-m10', 'easa-m9', 'easa-m7', 'easa-m6', 'easa-m11', 'easa-m1', 'easa-m2', 'easa-m3', 'easa-m4', 'easa-m5', 'easa-m8', 'easa-m12', 'easa-m13', 'easa-m17',
];

const norm = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function bridgesIn(md) {
  const out = [];
  // Forma desenhada: parágrafo "**Licence bridge:** …" até à linha em
  // branco seguinte (é esta forma que o parser desenhado reconhece).
  const re = /\*\*Licence bridge:\*\*/gi;
  let m;
  while ((m = re.exec(md)) !== null) {
    const rest = md.slice(m.index);
    const end = rest.search(/\n\s*\n/);
    out.push(end === -1 ? rest : rest.slice(0, end));
  }
  // Forma clássica (cursos FAM de aeronave): secção "## Licence bridge"
  // até ao cabeçalho seguinte. Renderiza em prosa sobre cartão branco —
  // não sofre do bug CSS — mas os dados auditam-se na mesma.
  const reH = /^##\s+Licence bridge\b.*$/gim;
  while ((m = reH.exec(md)) !== null) {
    const rest = md.slice(m.index + m[0].length);
    const end = rest.search(/\n##\s/);
    out.push(end === -1 ? rest : rest.slice(0, end));
  }
  return out;
}

let sweptDesigned = 0;
let sweptTotal = 0;
const problems = [];

function auditBridge(course, file, para, idx) {
  const where = `${course}/${file} bridge#${idx + 1}`;
  // Marcadores ** balanceados (nº par).
  const stars = (para.match(/\*\*/g) || []).length;
  if (stars % 2 !== 0) problems.push(`${where}: ** por fechar (${stars})`);
  // Placeholders por preencher.
  if (/\*\*\s*\*\*|\{\{|\}\}|\$\{|TBD|\bXXX\b|\[\s*\]/.test(para)) {
    problems.push(`${where}: placeholder/negrito vazio na fonte`);
  }
  // Segmentos a negrito da fonte.
  const srcBold = [...para.matchAll(/\*\*([^*]+)\*\*/g)].map((x) => norm(x[1]));
  if (srcBold.some((t) => t.length === 0)) {
    problems.push(`${where}: segmento a negrito vazio`);
  }
  // Os mesmos segmentos têm de aparecer como <strong> no HTML.
  const html = marked.parse(para);
  const htmlBold = [...html.matchAll(/<strong>([\s\S]*?)<\/strong>/g)].map(
    (x) => norm(x[1]),
  );
  const missing = srcBold.filter((t) => !htmlBold.includes(t));
  if (missing.length > 0) {
    problems.push(
      `${where}: valores que não chegam ao HTML: ${missing
        .map((t) => `"${t.slice(0, 60)}"`)
        .join(' · ')}`,
    );
  }
  // Padrão de slot vazio no texto corrido (fonte sem marcadores).
  // Só padrões que NUNCA são legítimos: preposição colada a ; ou ,
  // ("at ;", "of ,"), dois-pontos/travessão colados a ; ou ",", e
  // espaço duplo antes de pontuação (o rasto de um valor **…** que
  // caiu: "pass mark of  —"). Frases normais ("are. The", "It is,
  // instead", "the model it is; fly…") NÃO disparam — verificado
  // contra as 262 bridges reais.
  const plain = para.replace(/\*\*/g, '');
  if (
    /\b(at|of)\s*[;,]/.test(plain) ||
    /:\s*;/.test(plain) ||
    /—\s*[;,]/.test(plain) ||
    /\s{2,}([;,.—])/.test(plain)
  ) {
    problems.push(`${where}: padrão de slot vazio no texto ("at ;" / "of  —")`);
  }
}

const famRoot = 'data/fam';
for (const course of fs.readdirSync(famRoot).sort()) {
  const courseDir = path.join(famRoot, course);
  if (!fs.statSync(courseDir).isDirectory()) continue;
  for (const entry of fs.readdirSync(courseDir).sort()) {
    if (!/^module-/.test(entry)) continue;
    const file = path.join(courseDir, entry, 'lessons.md');
    if (!fs.existsSync(file)) continue;
    const md = fs.readFileSync(file, 'utf8');
    bridgesIn(md).forEach((para, i) => {
      sweptTotal += 1;
      if (DESIGNED.includes(course)) sweptDesigned += 1;
      auditBridge(course, `${entry}/lessons.md`, para, i);
    });
  }
}

check(
  `bridges varridas nos cursos desenhados: ${sweptDesigned}`,
  sweptDesigned >= 100,
  '(esperado 100+; 0 ou muito menos = varredura partida)',
);
check(
  `bridges varridas no total (desenhadas + clássicas): ${sweptTotal}`,
  sweptTotal >= 250,
  '(esperado 250+; muito menos = forma de bridge por capturar)',
);
check(
  'nenhuma bridge com slot vazio / valor perdido',
  problems.length === 0,
  problems.slice(0, 12).join('\n      '),
);
if (problems.length > 12) {
  console.log(`      … e mais ${problems.length - 12} problemas`);
}

console.log(
  failures === 0
    ? `\nALL OK — ${sweptDesigned} bridges desenhadas, ${sweptTotal} no total, todas completas.`
    : `\n${failures} FALHA(S)`,
);
process.exit(failures === 0 ? 0 : 1);
