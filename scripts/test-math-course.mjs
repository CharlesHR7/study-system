// Math for Mechanics — regressão do lançamento (20/dez/2026)
import { readFileSync } from 'node:fs';
import { SHEETS, generateSheet, makeSeed, checkAnswer, sheetSequence, fadingSteps, hintLadder, sheetScore, masteryStatus, fmt } from '../src/lib/math/sheets.mjs';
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
ok(src('src/lib/stripe.ts').includes('STRIPE_PRICE_LICENCE_MATH_BUNDLE_MONTHLY'),'env bundle licence+math');
ok(src('src/components/math/MathBuy.tsx').includes("buy('licence-math-bundle', 'monthly')")&&src('src/components/math/MathBuy.tsx').includes('C$14,90'),'MathBuy licence+math 14,90');
ok(src('src/components/math/MathBuy.tsx').includes('C$16,90'),'MathBuy completo 16,90');
ok(src('src/app/pricing/page.tsx').includes("'licence-math-bundle'"),'pricing card licence+math');
ok(src('src/app/math-for-mechanics/page.tsx').includes('<MathHero />'),'hero Math i18n');
{const i18n=src('src/lib/i18n.tsx');
 for(const k of ['pvBundleMathT','pvBundleMathF1','pvBundleNoEnglish','mfHeroFreeT','mfHeroFullD'])
  ok((i18n.match(new RegExp('^    '+k+':','gm'))||[]).length===4,k+' x4 linguas');
 ok((i18n.match(/Licen[çc]a M \+ Math|Licence M \+ Math|Licencia M \+ Math/g)||[]).length>=8,'hero/pricing licence+math nas linguas');}
{const seq=sheetSequence('14'); ok(seq.prevId==='13'&&seq.label.includes('Uma mudança só'),'sequência uma mudança por folha');
 const exs=generateSheet(SHEETS[0],'TEST-1');
 ok(fadingSteps(exs[1],1).shown.length===exs[1].steps.length-1&&fadingSteps(exs[1],1).missing===1,'ex2 falta último passo');
 ok(fadingSteps(exs[2],2).missing===2,'ex3 faltam dois últimos');
 ok(hintLadder(exs[3],exs[0]).map(h=>h.kind).join()=='question,point,parallel,solution','escada pergunta→exemplo→paralelo→solução');
 ok(!checkAnswer(exs[3],'999999').msg.includes(fmt(exs[3].answer)),'1ª verificação sem solução');
 ok(checkAnswer(exs[3],'999999',{reveal:true}).msg.includes(fmt(exs[3].answer)),'solução após 2ª falha');
 ok(sheetScore(Array(10).fill({ok:true}),[0,0,0,4,4,0,0,0,0,0]).solo===5,'solução vista não conta solo');
 ok(!masteryStatus(['2026-12-20']).mastered&&masteryStatus(['2026-12-20','2026-12-21']).mastered,'domínio 2 dias diferentes');
 const player=src('src/components/math/MathSheetPlayer.tsx');
 ok(player.includes('masteryDays')&&player.includes('mathRecordTelemetry')&&player.includes('sheetSequence'),'player domínio/telemetria/sequência');
 const map=src('src/components/math/MathMap.tsx');
 ok(map.includes('Diagnóstico rápido')&&map.includes('Pacote de hoje'),'mapa diagnóstico + pacote ~20min');
 ok(!/kumon/i.test(src('src/lib/i18n.tsx')+src('src/app/math-for-mechanics/page.tsx')+player+map),'sem marca Kumon nos textos públicos');
 const i18n=src('src/lib/i18n.tsx');
 for(const k of ['insMath2','insMath3']) ok((i18n.match(new RegExp('^    '+k+':','gm'))||[]).length===4,k+' x4 línguas');}
console.log(fail?`\n${fail} FAIL`:'\nALL PASS'); process.exit(fail?1:0);
