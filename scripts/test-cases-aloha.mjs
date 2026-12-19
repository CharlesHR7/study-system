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
const explorer = read('src/components/cases/CasesExplorer.tsx');
check('página usa explorer colapsável', page.includes('<CasesExplorer'));
check('explorer renderiza secções e ligações', explorer.includes('c.sections.map') && explorer.includes('c.links.map'));
check('colapsado: foto/título/agência/lição', explorer.includes('c.lessonSummary') && explorer.includes('c.agency') && explorer.includes('aria-expanded'));
check('deep link abre caso expandido', explorer.includes('case-(.+)') && explorer.includes('hashchange') && explorer.includes('scrollIntoView'));
check('filtro por agência com contagens', explorer.includes('All agencies') && lib.includes('export function caseAgencies'));
check('agência em todos os 9 casos', (lib.match(/agency: '/g) || []).length === 9);
check('agências: NTSB x5 + TSB/AAIB/AAIASB', (lib.match(/agency: 'NTSB'/g) || []).length === 5 && lib.includes("agency: 'TSB Canada'") && lib.includes("agency: 'AAIB (UK)'") && lib.includes("agency: 'AAIASB (Greece)'"));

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


// Lote 2 — cobertura dos Trainings (19/dez/2026)
for (const [slug, course] of [['twa-800','fts1'],['swissair-111','ewis1'],['american-eagle-4184','wops1'],['alaska-261','insp1'],['valujet-592','dgr1'],['helios-522','hf1'],['ba-5390','insp1']]) {
  check(`caso ${slug} presente`, lib.includes(`slug: '${slug}'`));
  check(`caso ${slug} mapeado a ${course}`, lib.includes(`'${course}'`));
}
check('9 casos no total', (lib.match(/slug: '/g) || []).length === 9);
check('todos com imagem editorial', (lib.match(/imageUrl: '\/editorial\//g) || []).length === 9);
check('fontes oficiais do lote', ['AAR-00/03','A98H0003','AAR-96/01','AAR-02/01','AAR-97/06','11/2006','1/1992'].every((r) => lib.includes(r)));

// Voepass 2283 — CENIPA (19/dez/2026, aprovado pelo Charles)
check('caso voepass-2283 presente', lib.includes("slug: 'voepass-2283'"));
check('agência CENIPA (chip de filtro)', lib.includes("agency: 'CENIPA (Brazil)'"));
check('voepass mapeado wops1+hf1', lib.includes("courseSlugs: ['wops1', 'hf1']"));
check('fonte oficial CENIPA A-116', lib.includes('A-116/CENIPA/2024'));
check('sem processo criminal/financeiro no caso', !/indict|criminal case|bankrupt|judicial recovery/i.test(lib.split("slug: 'voepass-2283'")[1] || ''));

// MRM lens (19/dez/2026, escolha do Charles)
check('mrmLens em 6 casos', (lib.match(/mrmLens:/g) || []).length === 6);
for (const slug of ['aloha-243','alaska-261','valujet-592','helios-522','ba-5390','voepass-2283']) {
  const seg = lib.split(`slug: '${slug}'`)[1]?.split("slug: '")[0] || '';
  check(`mrmLens em ${slug}`, seg.includes('mrmLens:'));
}
const explorerMrm = read('src/components/cases/CasesExplorer.tsx');
check('filtro MRM + selo + secção', explorerMrm.includes('MRM lens ·') && explorerMrm.includes('c.mrmLens') && explorerMrm.includes('MRM lens — Maintenance Resource Management'));
check('enquadramento MRM só no hf1', rel.includes("courseSlug === 'hf1'") && rel.includes('trMrmBody'));
check('chaves trMrm x4 idiomas', (i18n.match(/trMrmTitle:/g) || []).length === 4);
check('insEd2 menciona MRM lens x4', (i18n.match(/MRM lens/g) || []).length >= 4);


console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
process.exit(failures ? 1 : 0);

// Lote 2 — cobertura dos Trainings (19/dez/2026)
