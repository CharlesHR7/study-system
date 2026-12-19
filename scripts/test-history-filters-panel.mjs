// Filtros do History atrás de botão (dono, 19/dez/2026: página
// pública "muito suja" no telemóvel). Componente partilhado:
// /aviation-history e /app/history ganham o mesmo tratamento.
import { readFileSync } from 'node:fs';
const portal = readFileSync('src/components/history/HistoryTimeline.tsx', 'utf8');
let fail = 0;
const check = (name, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) fail++; };
check('painel recolhido por defeito', portal.includes('const [filtersOpen, setFiltersOpen] = useState(false)'));
check('botão Filters com aria-expanded/controls', portal.includes('aria-expanded={filtersOpen}') && portal.includes('aria-controls="history-filters-panel"') && portal.includes('id="history-filters-panel"'));
check('contador + resumo de filtros activos no botão', portal.includes('activeFilterLabels.length') && portal.includes("activeFilterLabels.join(' · ')"));
check('pesquisa fora do painel (sempre visível)', portal.indexOf('Search aircraft') < portal.indexOf('history-filters-panel'));
check('colecções/eras/função/vista dentro do painel', ['Collections', 'All eras', 'All roles', 'Expand all'].every((t) => portal.lastIndexOf(t) > portal.indexOf('id="history-filters-panel"')));
check('funcionalidade preservada (filtros e âncoras)', portal.includes('setCategory') && portal.includes('setEra') && portal.includes('setRole') && portal.includes('setView') && portal.includes('#history-line-') && portal.includes('#history-nation-'));
if (fail) process.exit(1);
console.log('ALL PASS');
