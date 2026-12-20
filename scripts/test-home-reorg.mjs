/* Home distribuidora — reorganização 20/dez/2026 (estudo
   organização site/produto, aprovado pelo Charles): promessa
   única + números honestos computados + demo jogável sem conta
   + 4 zonas (Licenças/Aeronaves/Habilidades/A Casa) como portas
   iguais; lançamentos fora do topo; revista na zona A Casa.
   Run: node scripts/test-home-reorg.mjs */
import fs from 'node:fs';
let failures = 0;
const check = (label, cond) => { console.log(`${cond ? '  ok ' : 'FAIL '} ${label}`); if (!cond) failures++; };
const read = (p) => fs.readFileSync(p, 'utf8');

const home = read('src/components/home/HomePage.tsx');
const i18n = read('src/lib/i18n.tsx');

check('secção de zonas existe com as 4 portas',
  home.includes('id="zones"') &&
  home.includes("'znLicences'") && home.includes("'znAircraft'") &&
  home.includes("'znSkills'") && home.includes("'znHouse'"));
check('zonas antes das prateleiras (distribuidor)',
  home.indexOf('id="zones"') < home.indexOf('id="exams"'));
check('portas apontam às zonas (#exams/#fam/#skills/#house)',
  home.includes("'#exams'") && home.includes("'#fam'") &&
  home.includes("'#skills'") && home.includes("'#house'"));
check('lançamentos fora do herói (sem cartões New:)',
  !home.includes('hmEnglishT') && !home.includes('hmMathT') && !home.includes('hmMetrologyT'));
check('zona Habilidades com os 3 cursos e textos completos',
  home.includes('id="skills"') &&
  home.includes('hmEnglishP') && home.includes('hmMathP') && home.includes('hmMetrologyP'));
check('demo jogável sem conta no herói (sample quiz)',
  home.includes('ROUTES.sampleQuiz'));
check('números honestos computados (total único, sem número à mão)',
  home.includes('totalUniqueQuestions') && !home.includes('12,077') && !home.includes('12077'));
check('revista depois da Casa',
  home.indexOf('id="house"') < home.indexOf('id="magazine"'));
check('Study Sheets na zona Licenças (banner → /study-sheets)',
  home.includes('ssHeroTitle') && home.includes('href="/study-sheets"'));
check('catálogo ligado a partir das zonas',
  home.includes('ROUTES.catalog'));
check('chaves zn x4 idiomas',
  ['znLicences', 'znAircraft', 'znSkills', 'znHouse', 'znSkillsH', 'znCatalogCta']
    .every((k) => (i18n.match(new RegExp(`${k}:`, 'g')) || []).length === 4));

console.log(failures ? `\n${failures} FAIL` : '\nALL PASS');
process.exit(failures ? 1 : 0);
