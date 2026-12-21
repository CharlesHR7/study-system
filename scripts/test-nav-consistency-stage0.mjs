/* Etapa 0 do redesign (16/dez/2026, aprovação do dono — "Manda ver" /
   "Aprovado"): consistência da navegação. Guarda no código:
   (1) [Etapa 0] o menu Worlds derivava do registo; [Etapa 1, contrato
   novo] o menu Worlds foi REMOVIDO do cabeçalho — ver bloco (1) abaixo;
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
   (4) a sidebar continua a derivar as famílias do registo (o Lobby
   foi aposentado com o redesign; a prova cruzada vive na sidebar).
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
const families = read('src/lib/families.ts');

/* (1) CONTRATO NOVO — Etapa 1 do redesign (16/dez/2026): o menu
   Worlds foi REMOVIDO do cabeçalho (a navegação global canónica é a
   sidebar, que deriva do registo). O defeito D1 ("EASA One — coming
   soon" num menu) fica impossível por construção: já não há menu de
   mundos no cabeçalho, nem lista `soon` escrita à mão em lado nenhum
   do layout. As verificações originais da Etapa 0 (menu a derivar do
   registo) foram substituídas por estas — o contrato mudou por
   decisão aprovada do dono, não foi apagado. */
check(
  'layout: menu Worlds removido do cabeçalho (Etapa 1)',
  !layout.includes('WorldsMenu') && !layout.includes('navWorlds'),
);
check(
  'layout: nenhuma lista de mundos "em breve" escrita à mão',
  !/const soon = \[/.test(layout),
);
check(
  'layout: cabeçalho não importa o registo de famílias para um menu',
  !layout.includes("from '@/lib/families'"),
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
  "layout: a detecção de área atribui 'easa' às páginas /app/easa*",
  layout.includes("? 'easa'"),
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
/* O Lobby (ChooserDoors) foi aposentado com o redesign (a Student
   Home substituiu-o) e o ficheiro saiu com a família Compass legada
   (ordem do dono, 21/dez/2026): já não há superfície de Lobby para
   ramificar por status — a guarda do ramo `coming` sai com ela. */

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
