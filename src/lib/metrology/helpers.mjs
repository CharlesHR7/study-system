// Helpers partilhados dos geradores Metrology for Mechanics.
export function hashSeed(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);return(h^=h>>>16)>>>0}}
export function rngFrom(seed){const f=hashSeed(seed);let a=f();return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
export const ri=(r,min,max,step=1)=>min+step*Math.floor(r()*((max-min)/step+1));
export const fmt=(n,d=4)=>{if(!isFinite(n))return'—';let s=(Math.round(n*10**d)/10**d).toString();return s.replace('.',',')};
export const gcd=(a,b)=>b?gcd(b,a%b):a;
export const lcm=(a,b)=>a*b/gcd(a,b);
export const round=(n,d=2)=>Math.round(n*10**d)/10**d;
// Exercício padrão: garante campos mínimos.
export const ex=(o)=>({tol:0.01,traps:[],...o});
