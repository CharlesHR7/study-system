/* Menu móvel sem perturbação dos destaques (feedback do dono,
   19/dez/2026, no telemóvel: "os destaques tavam perturbando a
   vista dos menus"). Defeitos corrigidos:
   1. Painel do menu móvel vivia no fluxo e empurrava o conteúdo
      vários ecrãs; o botão perdia-se na rolagem. Agora: botão
      sticky sob o cabeçalho, painel em overlay com rolagem
      interna e altura limitada.
   2. Âncoras (#history-nation-…) paravam escondidas atrás do
      cabeçalho sticky — scroll-padding-top global.
   3. Cartões Collections do History empilhados a largura inteira
      no telemóvel (~270px) e filas de chips a quebrar em várias
      linhas — agora 3 lado a lado compactos e filas deslizáveis.
   Run from the repo root:  node scripts/test-mobile-menu-layout.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond) {
  if (cond) console.log(`  ok  ${label}`);
  else { failures++; console.log(`FAIL  ${label}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const sidebar = read('src/components/layout/AppSidebar.tsx');
check('menu móvel: botão sticky sob o cabeçalho', sidebar.includes('sticky top-[4.25rem] z-20 mb-4 lg:hidden'));
check('menu móvel: painel em overlay (absolute), não no fluxo', sidebar.includes('absolute inset-x-0 top-full z-20'));
check('menu móvel: painel com altura limitada e rolagem interna', sidebar.includes('max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain'));
check('desktop: cartão sticky da barra intacto', sidebar.includes('sticky top-24 hidden shrink-0') && sidebar.includes('w-[264px]'));

const layout = read('src/app/app/layout.tsx');
check('layout: zona da barra contents no móvel, bloco sticky em desktop', layout.includes('contents lg:block lg:sticky lg:top-24 lg:shrink-0'));
check('layout: cabeçalho sticky z-30 intacto', layout.includes('sticky top-0 z-30'));

const globals = read('src/app/globals.css');
check('âncoras: scroll-padding-top abaixo do cabeçalho', globals.includes('scroll-padding-top: 5.75rem'));

const portal = read('src/components/history/HistoryTimeline.tsx');
check('history: Collections 3 lado a lado também no telemóvel', portal.includes('grid grid-cols-3 gap-2') && !portal.includes('grid-cols-1 gap-2 sm:grid-cols-3'));
check('history: ajuda dos cartões escondida no telemóvel', portal.includes('mt-0.5 hidden text-xs sm:block'));
check('history: filas de chips deslizáveis no telemóvel', (portal.match(/overflow-x-auto/g) || []).length >= 6);
check('history: chips não espremem nem quebram', portal.includes('shrink-0 whitespace-nowrap rounded-full'));

if (failures > 0) {
  console.log(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log('\nAll mobile menu layout checks passed.');
