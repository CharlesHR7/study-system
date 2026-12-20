// Math for Mechanics — programa completo (currículo 19/dez/2026)
// 68 números base + desdobramentos aprovados + extensões EXT = 84 folhas físicas.
// Geradores parametrizados determinísticos por semente (F37-8K2Q).
import { rngFrom, fmt } from './helpers.mjs';
import { LEVEL0 } from './sheets-level0.mjs';
import { LEVEL1 } from './sheets-level1.mjs';
import { LEVEL2 } from './sheets-level2.mjs';
import { LEVEL3 } from './sheets-level3.mjs';
import { LEVEL4 } from './sheets-level4.mjs';
import { LEVEL5 } from './sheets-level5.mjs';

export { fmt };
export const SHEETS=[...LEVEL0,...LEVEL1,...LEVEL2,...LEVEL3,...LEVEL4,...LEVEL5];
export const LEVELS=[...new Set(SHEETS.map(s=>s.level))];

export function makeSeed(sheetId, rand=Math.random){
  const chars='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';
  for(let i=0;i<4;i++)s+=chars[Math.floor(rand()*chars.length)];
  return `F${sheetId}-${s}`;
}
export function generateSheet(sheet, seed){
  const r=rngFrom(seed+':'+sheet.id);
  const exs=[], seen=new Set();
  let guard=0;
  while(exs.length<10 && guard++<2000){
    const ex=sheet.gen(r, exs.length);
    if(seen.has(ex.prompt)) continue;
    seen.add(ex.prompt); exs.push(ex);
  }
  return exs;
}
export function generateReview(sheet, seed){ return generateSheet(sheet, seed)[3]; }

/* ---------- resposta do aluno ---------- */
export function parseAnswer(raw){
  if(raw==null) return null;
  let s=String(raw).trim().toLowerCase().replace(/\s+/g,' ');
  if(!s) return null;
  const frac=s.match(/^(-?\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if(frac && !s.includes('lb') && (frac[3]===''||/^[a-z]/i.test(frac[3]))){
    const den=parseFloat(frac[2].replace(',','.'));
    if(den!==0) return {value:parseFloat(frac[1].replace(',','.'))/den, unit:(frac[3]||'').trim()};
  }
  const num=s.match(/^(-?\d+(?:[.,]\d+)?)\s*(.*)$/);
  if(!num) return null;
  return {value:parseFloat(num[1].replace(',','.')), unit:(num[2]||'').trim()};
}
const normUnit=u=>String(u).toLowerCase().replace(/\s/g,'').replace('ohms','Ω').replace('ohm','Ω');
export function checkAnswer(ex, raw){
  if(/^\/\d+$/.test(ex.unit)&&typeof raw==='string') raw=raw.replace(new RegExp('\\s*'+ex.unit.replace('/','\\/')+'\\s*$'),'');
  const p=parseAnswer(raw);
  if(!p) return {ok:false,kind:'blank',msg:'Sem resposta — faça no rascunho e digite a solução.'};
  let value=p.value, unitOk=true;
  const want=normUnit(ex.unit), got=normUnit(p.unit);
  if(got && got!==want){
    const alt=ex.altUnits||{};
    const key=Object.keys(alt).find(k=>normUnit(k)===got);
    if(key!==undefined) value=p.value*alt[key];
    else unitOk=false;
  }
  const tol=Math.max(Math.abs(ex.answer)*(ex.tol??0.01), ex.absTol??0);
  const close=Math.abs(value-ex.answer)<=tol;
  if(close && unitOk) return {ok:true,kind:'ok',msg:'Certo.'};
  if(close && !unitOk) return {ok:false,kind:'unit',msg:`Número certo, unidade errada — a resposta é em ${ex.unit}. Confira a unidade pedida no enunciado.`};
  const ans=`A resposta certa é ${fmt(ex.answer)} ${ex.unit}.`;
  // armadilhas clássicas do padrão (operação errada conhecida)
  for(const t of ex.traps||[]){
    const tt=Math.max(Math.abs(t.value)*0.02, ex.absTol??0, 1e-9);
    if(Math.abs(value-t.value)<=tt && Math.abs(t.value-ex.answer)>tol)
      return {ok:false,kind:'trap',msg:`${t.msg} ${ans}`};
  }
  // sinal trocado: mesmo tamanho, sinal oposto
  if(ex.answer!==0 && Math.abs(value+ex.answer)<=tol)
    return {ok:false,kind:'sign',msg:`Sinal trocado: o tamanho está certo, o sinal não. ${ans} Confira se o resultado devia ser positivo ou negativo.`};
  // conversão / casa decimal: razão limpa de 10/100/1000 ou fator de unidade equivalente
  if(ex.answer!==0 && value!==0){
    const ratio=value/ex.answer;
    const factors=[10,100,1000,0.1,0.01,0.001,...Object.values(ex.altUnits||{}),...Object.values(ex.altUnits||{}).map(v=>1/v)];
    const f=factors.find(f=>f!==1 && Math.abs(ratio-f)<=Math.abs(f)*0.02);
    if(f!==undefined)
      return {ok:false,kind:'conversion',msg:`Parece erro de conversão ou de casa decimal: a sua resposta está ${f>1?fmt(f)+'× maior':fmt(1/f)+'× menor'} que a certa. ${ans} Confira as unidades antes de substituir na fórmula.`};
  }
  return {ok:false,kind:'wrong',msg:`Ainda não. ${ans}${ex.hint?' Dica do padrão: '+ex.hint:''} Refaça no rascunho e tente outra folha, com números novos.`};
}

/* Domínio baseado no solo (ajuste 20/dez/2026, parecer externo):
   ex.1–3 guiados são aprendizagem e não mascaram nada — a folha só
   é dominada com pelo menos 6 dos 7 exercícios sozinho (ex.4–10)
   certos. O total continua a ser mostrado (guiados x/3 · sozinho y/7). */
export const SOLO_PASS=6;
export function sheetScore(results){
  const guided=results.slice(0,3).filter(r=>r.ok).length;
  const solo=results.slice(3,10).filter(r=>r.ok).length;
  return {guided,solo,total:guided+solo,mastered:solo>=SOLO_PASS};
}
