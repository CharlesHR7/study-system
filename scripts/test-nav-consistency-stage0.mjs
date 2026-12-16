/* Etapa 0 do redesign (16/dez/2026, aprovação do dono — "Manda ver" /
   "Aprovado"): consistência da navegação. Guarda no código:
   (1) o menu Worlds do cabeçalho DERIVA do registo de famílias
   (lib/families) — família `live` é link, família `coming` é o selo
   "em breve"; NENHUMA lista `soon` escrita à mão pode voltar (o
   defeito D1: "EASA One" ficou "coming soon" no menu depois de a
   família entrar no ar em 12/dez/2026);
   (2) o cabeçalho reconhece a área EASA: as páginas /app/easa* têm
   wordmark EASA ONE e porta /app/easa (defeito D2: caíam no ramo
   residual e mostravam AME ONE);
   (3) TODAS as famílias do registo estão `live` com homeRoute que
   existe como rota real — se uma família voltar a `coming`, os
   ramos `coming` do Lobby (ChooserDoors) e do menu voltam a ser o
   comportamento correcto e esta guarda continua verde; o que ela
   proíbe é a CONTRADIÇÃO entre superfícies;
   (4) sidebar e Lobby continuam a derivar as famílias dos registos
   (a prova cruzada de que as três superfícies lêem a mesma fonte).
   Inventário completo: auditoria/inventario-navegacao-etapa0-2026-12-16.md
   Run from the repo root:  node scripts/test-nav-consistency-stage0.mjs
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
const read = (p) => fs.readFileSync(p, 'utf8');

const layout = read('src/app/app/layout.tsx');
const sidebar = read('src/components/layout/AppSidebar.tsx');
const chooser = read('src/components/chooser/ChooserDoors.tsx');
const families = read('src/lib/families.ts');

/* (1) WorldsMenu deriva do registo — sem lista `soon` hardcoded */
check(
  'layout: WorldsMenu importa FAMILIES do registo',
  layout.includes("import { FAMILIES } from '@/lib/families'"),
);
check(
  'layout: WorldsMenu deriva live/coming de FAMILIES por status',
  layout.includes("FAMILIES.filter((f) => f.status === 'live')") &&
    layout.includes("FAMILIES.filter((f) => f.status === 'coming')"),
);
check(
  'layout: nenhuma lista de mundos "em breve" escrita à mão',
  !/const soon = \[/.test(layout),
);
check(
  'layout: o selo "em breve" do menu usa a chave fmComingSoon (padrão único)',
  layout.includes("t('fmComingSoon')"),
);

/* (2) área EASA no cabeçalho */
check(
  "layout: detecção de área tem o ramo '/app/easa'",
  layout.includes("pathname?.startsWith('/app/easa')"),
);
check(
  'layout: wordmark EASA ONE com porta ROUTES.easa',
  layout.includes("wordmark: 'EASA ONE'") && layout.includes('href: ROUTES.easa'),
);
check(
  "layout: tipo da área do WorldsMenu inclui 'easa'",
  layout.includes("'easa'"),
);

/* (3) registo: famílias live com homeRoute real */
const familyBlocks = [...families.matchAll(/id: '(ame|faa|anac|easa|fam)',[\s\S]*?homeRoute: '([^']+)'/g)];
check(
  'registo: as 5 famílias declaram homeRoute',
  familyBlocks.length === 5,
  `encontradas ${familyBlocks.length}`,
);
for (const [, id, homeRoute] of familyBlocks) {
  const seg = homeRoute.replace('/app/', 'src/app/app/') + '/page.tsx';
  check(`registo: homeRoute de ${id} (${homeRoute}) existe`, fs.existsSync(seg), seg);
}

/* (4) as outras superfícies lêem a mesma fonte */
check(
  'sidebar: famílias de licença derivam de FAMILIES',
  sidebar.includes('FAMILIES.filter') && sidebar.includes('f.homeRoute'),
);
check(
  'Lobby: portas ANAC/EASA ramificam por status do registo',
  chooser.includes("ANAC.status === 'coming'") && chooser.includes("EASA.status === 'coming'"),
);

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
