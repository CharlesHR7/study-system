import fs from 'node:fs';
const i18n = fs.readFileSync('src/lib/i18n.tsx','utf8');
const sidebar = fs.readFileSync('src/components/layout/AppSidebar.tsx','utf8');
let fail=0; const check=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n); if(!c)fail++;};
check("sidebar shelf 5 titleKey shMagazine", sidebar.includes("titleKey: 'shMagazine'"));
check("EN Aviation Magazine", i18n.includes("shMagazine: 'Aviation Magazine'"));
check("PT Revista de Aviação", i18n.includes("shMagazine: 'Revista de Aviação'"));
check("ES Revista de Aviación", i18n.includes("shMagazine: 'Revista de Aviación'"));
check("FR Magazine d'aviation", i18n.includes('shMagazine: "Magazine d\'aviation"'));
for (const item of ['Hub One','rkTitle','sbForum','History of Aviation','Aviation News','Investigation Cases','Reference Library'])
  check('item kept: '+item, sidebar.includes(item));
check("landing The House untouched", i18n.includes("shHouseTitle: 'The House'"));

const mag=sidebar.indexOf("id: 'magazine'"), house=sidebar.indexOf("id: 'house'");
const seg=(a,b)=>sidebar.slice(a,b);
check("magazine shelf before house", mag>0 && house>mag);
check("magazine items only editorial", ['History of Aviation','Aviation News','Investigation Cases'].every(i=>seg(mag,house).includes(i)) && !seg(mag,house).includes('Hub One'));
check("house items", ['Hub One','rkTitle','sbForum','Reference Library'].every(i=>seg(house,house+600).includes(i)));
check("tags 05/06", sidebar.includes("tag: 'SHELF 05'") && sidebar.includes("tag: 'SHELF 06'"));
process.exit(fail?1:0);
