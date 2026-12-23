/* Landing nova — construída do zero a 21/dez/2026 (ordem do
   Charles, mock aprovado no molde Lockwire): hero de ação única
   (a demo) + seletor de casas + faixa de números UMA vez + vitrine
   de prints + tabela Sem/Com + demo jogável + preços da TABELA FINAL de
   21/dez/2026 (preço único, sem fundador, mensal em tudo) + FAQ
   + CTA final. A home-distribuidora anterior (zonas/prateleiras/
   revista) saiu — cada prateleira vive na sua página e no chrome.
   Run: node scripts/test-home-reorg.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const home = read('src/components/home/HomePage.tsx');

check('herói: tagline aprovada + ação única (a demo)',
  home.includes('A house for') && home.includes('href="#demo"') && home.includes('ctaDemo'));
check('seletor de casas na hero (4 casas + detalhe + abrir a casa)',
  home.includes('housesLabel') && home.includes('openHouse') && home.includes("useState<HouseId>"));
check('números honestos computados (total único, sem número à mão)',
  home.includes('totalUniqueQuestions') &&
  home.includes('examQuestions + famQuestions + trainingQuestions') &&
  !home.includes('12,077') && !home.includes('12077'));
check('faixa de números uma vez (sem CommunityStats, sem mini-stats da hero)',
  !home.includes('CommunityStats') && !home.includes('hcMiniQ'));
check('vitrine de prints das páginas (PagePrints)', home.includes('<PagePrints />'));
check('hero sem mascote (decisão final do dono 22/dez noite: coluna única, largura toda)',
  !home.includes('/mascot-hero.webp') && !home.includes('MascotCard') &&
  !home.includes('lg:grid-cols-[minmax(0,820px)_minmax(0,1fr)]'));
check('tabela Sem/Com o Hangar 101 nas 4 línguas',
  home.includes('Sem o Hangar 101') && home.includes('Without Hangar 101') &&
  home.includes('Sin Hangar 101') && home.includes('Sans Hangar 101'));
check('demo jogável (HeroDemo) + ponte para a demo completa HF1',
  home.includes('<HeroDemo />') && home.includes('/demo/human-factors-one'));
check('preços da tabela final 21/dez (AME 128.2/248.2 · EASA 9.9 · ANAC 4.9 · Training 119)',
  home.includes('128.2') && home.includes('248.2') && home.includes('9.9') &&
  home.includes('4.9') && home.includes('119') && home.includes('22.4'));
check('sem fundador nem preços antigos na landing',
  !/founding|fundador|fondateur/i.test(home) &&
  !home.includes('198.40') && !home.includes('61.20') &&
  !home.includes('36.40') && !home.includes('31 de maio'));
check('sem consultoria (o dono não faz consultorias)',
  !/consultor|consultancy|consultation/i.test(home));
check('compra isolada por licença explícita + período do passe claro',
  home.includes('priceLead') && home.includes('pricePeriod'));
check('idiomas só listados, nas 4 línguas',
  home.includes('Inglês, Francês, Português e Espanhol.') &&
  home.includes('English, French, Portuguese and Spanish.') &&
  home.includes('Inglés, Francés, Portugués y Español.') &&
  home.includes('Anglais, français, portugais et espagnol.'));
check('ordem aprovada: vitrine < demo < preços < FAQ',
  home.indexOf('<PagePrints />') < home.indexOf('<HeroDemo />') &&
  home.indexOf('<HeroDemo />') < home.indexOf('id="precos"') &&
  home.indexOf('id="precos"') < home.indexOf('id="faq"'));
check('sem secções da home antiga (zonas/prateleiras/revista)',
  !home.includes('id="zones"') && !home.includes('id="exams"') &&
  !home.includes('id="magazine"') && !home.includes('id="house"'));
check('botões de compra → painéis/checkout existentes (/pricing)',
  home.includes('ROUTES.pricing'));
check('chrome partilhado (SiteHeader/SiteFooter)',
  home.includes('<SiteHeader />') && home.includes('<SiteFooter />'));

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);
