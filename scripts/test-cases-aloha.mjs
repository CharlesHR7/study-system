/* Protótipo Cases (19/dez/2026, branch cases-aloha-prototipo).
   Casos em código, zero SQL. Run: node scripts/test-cases-aloha.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const lib = read('src/lib/cases.ts');
check('caso Aloha presente', lib.includes("slug: 'aloha-243'"));
for (const h of ['What happened', 'What the investigation found', 'The cause (official)', 'The maintenance lesson'])
  check(`secção: ${h}`, lib.includes(h));
check('fonte oficial citada', lib.includes('NTSB/AAR-89/03'));
check('liga Inspection One', lib.includes('/app/training/insp1'));
check('liga Human Factors One', lib.includes('/app/training/hf1'));
check('liga History', lib.includes("href: '/app/history'"));

const page = read('src/app/app/cases/page.tsx');
check('página exige login', page.includes('getHubUser') && page.includes('ROUTES.login'));
check('página renderiza secções e ligações', page.includes('c.sections.map') && page.includes('c.links.map'));

check('rota registada', read('src/lib/routes.ts').includes("cases: '/app/cases'"));
check('sidebar tem Investigation Cases', read('src/components/layout/AppSidebar.tsx').includes("label: 'Investigation Cases'"));

const schema = read('prisma/schema.prisma');
check('sem modelo novo no schema (zero SQL)', !schema.includes('model CaseEntry'));

console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
process.exit(failures ? 1 : 0);
