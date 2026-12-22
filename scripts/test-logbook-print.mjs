/* Impressão do logbook = DOCUMENTO, não a página (dono, 22/dez/2026,
   ao ver a própria impressão: "está saindo impresso a cara da aba").

   Especificação dele, por itens:
   1. Só o documento imprime (folha de rosto + folhas do logbook) —
      nada de área de conta, menus ou mobiliário da página.
   2. Página 1 = folha de rosto Hangar 101 (identidade marinho/âmbar,
      nome/logótipo da casa, título do logbook e nome do candidato).
   3. Quebras limpas: nada cortado a meio — linhas e secções com
      break-inside: avoid e cabeçalhos de tabela repetidos por página.
   4. Imprime SEMPRE com todas as secções/atas expandidas, qualquer
      que seja o estado no ecrã (beforeprint com flushSync — sem ele
      o setState podia não renderizar antes da fotografia da página —
      e restauro no afterprint).
   5. O documento em si é o logbook convencional (cabeçalho do
      candidato, tabelas de tarefas e de signatários) — os campos
      viram linhas de documento na impressão.

   Sem browser neste ambiente, a guarda é de fonte sobre o
   LogbookUI partilhado por M/E/S/Balloons (os wrappers importam-no),
   no padrão da casa. A confirmação visual da pré-visualização de
   impressão fica para a passagem com browser (conta com passe).
   Run from the repo root:  node scripts/test-logbook-print.mjs
*/
import fs from 'node:fs';
import path from 'node:path';

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks++;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures++;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(path.join(process.cwd(), p), 'utf8');
const ui = read('src/app/app/m/logbook/LogbookUI.tsx');

console.log('1. só o documento imprime (moldura da app fora):');
check('regra :has(.logbook-root) esconde o header da app', ui.includes('body:has(.logbook-root) header'));
check('esconde a zona da barra lateral (irmã do main)', ui.includes('div:has(> main .logbook-root) > div'));
check('contentor da app sem largura máxima/enchimento', ui.includes('div:has(> div > main .logbook-root)'));
check('separadores da moldura fora', ui.includes('[data-slot="separator-root"]'));
check('@page com margens de documento', /@page\s*\{\s*margin:/.test(ui));
check('invólucro do logbook sem enchimento na impressão', ui.includes('.logbook-print-outer'));

console.log('2. folha de rosto Hangar 101:');
check('logótipo é o da casa (/logo.png)', ui.includes("const LOGO_SRC = '/logo.png'"));
check('marca antiga fora do documento', !ui.includes('AME ONE') && !ui.includes('ame-one-logo'));
check('capa com HANGAR 101 e faixa marinho/âmbar', ui.includes('HANGAR 101') && ui.includes('logbook-cover-band') && ui.includes('bg-amber-500'));
check('capa é a página 1 (print-only + quebra a seguir)', /COVER \(PRINT ONLY\)[\s\S]{0,700}print-only break-after-page/.test(ui));
{
  const coverStart = ui.indexOf('COVER (PRINT ONLY)');
  const cover = ui.slice(coverStart, coverStart + 4000);
  check('capa traz o título do logbook', cover.includes('LOGBOOK') && cover.includes('Maintenance Task Log'));
  check('capa traz o nome do candidato', cover.includes('applicantName'));
  check('capa traz o número de processo', cover.includes('fileNumber'));
}

console.log('3. quebras limpas:');
check('linhas nunca cortadas a meio', /\.logbook-root tr \{\s*break-inside: avoid/.test(ui));
check('cabeçalhos de tabela repetem por página', /\.logbook-root thead \{\s*display: table-header-group/.test(ui));

console.log('4. tudo expandido ao imprimir:');
check('beforeprint expande com flushSync', ui.includes('flushSync') && ui.includes("addEventListener('beforeprint', expandForPrint)"));
check('expande grupos ATA e signatários', ui.includes('setExpandedGroups(TASK_GROUPS.map(() => true))') && ui.includes('setSignatoriesExpanded(true)'));
check('afterprint repõe o estado do ecrã', ui.includes("addEventListener('afterprint', restoreAfterPrint)"));
check('matchMedia(print) como reforço', ui.includes("window.matchMedia('print')"));

console.log('5. documento convencional:');
check('campos viram linhas de documento (border-bottom, sem fundo)', /\.logbook-root input:not\(\[type="checkbox"\]\)[\s\S]{0,200}border-bottom: 1px solid #000/.test(ui));
check('cabeçalho do candidato nas páginas de conteúdo mantém-se', ui.includes('PrintContentHeader'));
for (const lic of ['e', 's', 'balloons']) {
  const wrapper = read(`src/app/app/${lic}/logbook/LogbookClientWrapper.tsx`);
  check(`logbook ${lic} reutiliza o mesmo LogbookUI`, wrapper.includes("from '@/app/app/m/logbook/LogbookUI'"));
}

console.log('6. defeitos da verificação autenticada (Compra Teste, 22/dez/2026):');
{
  const shellHeader = read('src/components/AppShellHeader.tsx');
  check('AppShellHeader tem a classe app-shell-header', shellHeader.includes('app-shell-header flex items-center'));
  check('regra :has(.logbook-root) esconde o cabeçalho da secção', ui.includes('body:has(.logbook-root) .app-shell-header'));
  check('folha de rosto cabe numa página (250mm, não 1050px)', ui.includes('min-h-[250mm]') && !ui.includes('min-h-[1050px]'));
  check('capa deriva a licença do próprio logbook (licenceKey)', ui.includes("licenceKey === 'balloons'") && ui.includes('ownLicenceType'));
  check('estado da capa nasce na licença própria', /useState<CoverLicenceType>\(\s*ownLicenceType,?\s*\)/.test(ui) && /type CoverLicenceType = 'M' \| 'E' \| 'S' \| 'B' \| 'A' \| 'B1' \| 'B2' \| 'B3'/.test(ui));
  check('sem selector livre da licença da capa', !ui.includes('setLicenceType(e.target.value'));
  check('carregamentos corrigem valores divergentes', (ui.match(/setLicenceType\(ownLicenceType\)/g) ?? []).length >= 2);
}

console.log(`\n${checks} verificações, ${failures} falhas`);
process.exit(failures ? 1 : 0);
