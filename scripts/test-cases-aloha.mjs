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


// Referência dentro do Training (19/dez/2026)
check('mapeamento curso→caso por dados', lib.includes("courseSlugs: ['insp1', 'hf1']") && lib.includes('export function casesForCourse'));
check('resumo da lição presente', lib.includes('lessonSummary'));
check('texto 737 atualizado (sem batch em produção)', !lib.includes('transport batch in production'));
const rel = read('src/components/cases/RelatedCases.tsx');
check('cartão de referência: foto, lição, link ao caso', rel.includes('c.imageUrl') && rel.includes('c.lessonSummary') && rel.includes('#case-${c.slug}'));
check('sem casos mapeados devolve null', rel.includes('cases.length === 0'));
check('página do curso renderiza referência', read('src/app/app/fam/[course]/CoursePageClient.tsx').includes('<RelatedCases courseSlug={course.slug} />'));
check('branding /app/cases é Hangar 101', read('src/app/app/layout.tsx').includes("pathname?.startsWith('/app/cases')"));
const i18n = read('src/lib/i18n.tsx');
check('chaves trCasesRef x4 idiomas', (i18n.match(/trCasesRefTitle:/g) || []).length === 4);
check('insEd2 menciona referência no Training x4', (i18n.match(/reference cards|cartões de referência|tarjetas de referencia|cartes de référence/g) || []).length === 4);

console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
process.exit(failures ? 1 : 0);
