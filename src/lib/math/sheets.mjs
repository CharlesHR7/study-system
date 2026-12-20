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
  if(close && !unitOk) return {ok:false,kind:'unit',msg:`Número certo, unidade errada — a resposta é em ${ex.unit}.`};
  for(const t of ex.traps||[]){
    const tt=Math.max(Math.abs(t.value)*0.02, ex.absTol??0, 1e-9);
    if(Math.abs(value-t.value)<=tt && Math.abs(t.value-ex.answer)>tol)
      return {ok:false,kind:'trap',msg:t.msg};
  }
  return {ok:false,kind:'wrong',msg:`Ainda não. A resposta certa é ${fmt(ex.answer)} ${ex.unit}. Releia o passo a passo do exercício 1 com calma e tente outra folha, com números novos.`};
}
