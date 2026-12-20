// Math for Mechanics — regressão do lançamento (20/dez/2026)
import { readFileSync } from 'node:fs';
import { SHEETS, generateSheet, makeSeed, checkAnswer } from '../src/lib/math/sheets.mjs';
let fail=0; const ok=(c,m)=>{console.log((c?'  ok  ':'FAIL  ')+m); if(!c)fail++};
ok(SHEETS.length===84,'84 folhas');
ok(new Set(SHEETS.map(s=>s.level)).size===6,'6 níveis');
ok(SHEETS.filter(s=>s.level.startsWith('Nível 0')).length===13,'Nível 0 = 13 folhas grátis registado');
for(const id of ['3','11A','37']) ok(SHEETS.some(s=>s.id===id),`amostra ${id} existe`);
for(const sh of [SHEETS[0],SHEETS[40],SHEETS[83]]){
  const exs=generateSheet(sh,makeSeed(sh.id,()=>0.42));
  ok(exs.length===10,`folha ${sh.id}: 10 exercícios`);
  ok(exs.every(e=>checkAnswer(e,String(e.answer).replace('.',',')).ok),`folha ${sh.id}: respostas aceites vírgula`);
}
const src=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
ok(src('src/lib/mathAccess.ts').includes("licenseId: 'math'"),'entitlement math');
ok(src('src/lib/mathAccess.ts').includes('isSiteAdmin'),'dono/admin direto');
ok(src('src/app/math-for-mechanics/page.tsx').includes('C$39,90'),'página pública preço avulso');
ok(src('src/app/math-for-mechanics/page.tsx').includes('C$16,90'),'página pública bundle');
ok(src('src/lib/stripe.ts').includes('STRIPE_PRICE_MATH_BUNDLE_MONTHLY'),'env bundle math');
console.log(fail?`\n${fail} FAIL`:'\nALL PASS'); process.exit(fail?1:0);
