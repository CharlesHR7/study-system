// Metrology for Mechanics — programa completo (20/dez/2026, aprovado "vamos nessa")
// 42 folhas, 6 níveis. Método Hangar refinado: uma mudança por folha, exemplo
// resolvido anotado + ex.1 quase idêntico, backward fading (ex.2 sem o último
// passo, ex.3 sem os dois últimos), ex.4-10 solo, escada de dicas, correção
// até 100% com 1ª tentativa registada à parte, domínio 6/7 solo em 2 dias.
// Gerador visual: paquímetro/micrômetro/relógio comparador em SVG dos parâmetros.
import { rngFrom, pick, ri, fmt, ex } from './helpers.mjs';
export { fmt };
const R=(n,d=4)=>Math.round(n*10**d)/10**d;

/* ---------- SVG instrumentos ---------- */
function caliperSvg(main,vern,res,unit){
  let ticks='';for(let i=0;i<=30;i++){const x=30+i*16;const h=i%10===0?26:i%5===0?18:11;
    ticks+=`<line x1="${x}" y1="38" x2="${x}" y2="${38+h}" stroke="#123" stroke-width="${i%10===0?2:1}"/>${i%10===0?`<text x="${x}" y="30" font-size="12" text-anchor="middle">${main-10+i}</text>`:''}`;}
  const zeroX=30+10*16;let vt='';for(let i=0;i<=10;i++){const x=zeroX+i*15.2;const h=i===vern?30:14;
    vt+=`<line x1="${x}" y1="92" x2="${x}" y2="${92-h}" stroke="${i===vern?'#c0392b':'#456'}" stroke-width="${i===vern?3:1}"/>`;}
  return `<svg viewBox="0 0 560 125" role="img" aria-label="Paquímetro: escala principal e nônio, resolução ${res} ${unit}"><rect x="10" y="36" width="540" height="34" fill="#eef3f8" stroke="#123"/>${ticks}<rect x="${zeroX-8}" y="76" width="175" height="34" fill="#fff7e6" stroke="#a60"/>${vt}<text x="${zeroX}" y="122" font-size="12">0 do nônio</text><text x="430" y="122" font-size="12">resolução ${fmt(res)} ${unit}</text></svg>`;
}
function micSvg(sleeve,thimble,unit){
  let ticks='';for(let i=0;i<=10;i++){const x=40+i*28;ticks+=`<line x1="${x}" y1="55" x2="${x}" y2="${i%2?42:34}" stroke="#123"/><text x="${x}" y="28" font-size="11" text-anchor="middle">${sleeve-5+i}</text>`;}
  let th='';for(let i=-5;i<=5;i++){const y=62+i*9;const v=((thimble+i)%50+50)%50;th+=`<line x1="360" y1="${y}" x2="${i===0?410:392}" y2="${y}" stroke="${i===0?'#c0392b':'#456'}" stroke-width="${i===0?3:1}"/><text x="416" y="${y+4}" font-size="11">${v}</text>`;}
  return `<svg viewBox="0 0 480 125" role="img" aria-label="Micrômetro: bainha e tambor em ${unit}"><rect x="20" y="34" width="320" height="44" fill="#eef3f8" stroke="#123"/>${ticks}<line x1="20" y1="62" x2="340" y2="62" stroke="#123"/><rect x="345" y="8" width="120" height="110" fill="#fff7e6" stroke="#a60"/>${th}<text x="40" y="105" font-size="12">bainha (${unit})</text><text x="360" y="122" font-size="12">tambor</text></svg>`;
}
function dialSvg(divs,total,res,unit){
  const ang=-210+ (divs/total)*300;const rad=ang*Math.PI/180;const x=110+78*Math.cos(rad),y=95+78*Math.sin(rad);
  let ticks='';for(let i=0;i<total;i+=Math.max(1,total/20)){const a=(-210+i/total*300)*Math.PI/180;
    ticks+=`<line x1="${110+82*Math.cos(a)}" y1="${95+82*Math.sin(a)}" x2="${110+92*Math.cos(a)}" y2="${95+92*Math.sin(a)}" stroke="#123"/>${i% (total/5)===0?`<text x="${110+68*Math.cos(a)}" y="${99+68*Math.sin(a)}" font-size="12" text-anchor="middle">${i}</text>`:''}`;}
  return `<svg viewBox="0 0 300 190" role="img" aria-label="Relógio comparador, cada divisão ${res} ${unit}"><circle cx="110" cy="95" r="94" fill="#fff" stroke="#123" stroke-width="3"/>${ticks}<line x1="110" y1="95" x2="${x}" y2="${y}" stroke="#c0392b" stroke-width="4"/><circle cx="110" cy="95" r="7" fill="#123"/><text x="215" y="90" font-size="13">1 divisão</text><text x="215" y="110" font-size="13">= ${fmt(res)} ${unit}</text></svg>`;
}

/* ---------- fábricas de geradores ---------- */
const ctxs=['eixo','pino','bucha','disco de freio','haste','parafuso','rolamento','flange'];
function genConv(r,i){const thou=i%3===2;const mm=ri(r,2,80)/ (i%2?2:1);
  if(thou){const t=ri(r,5,400);return ex({prompt:`Um limite de desgaste é ${t} thou (milésimos de polegada). Quanto é em polegadas decimais?`,answer:R(t/1000),unit:'in',absTol:0.00005,tol:0.001,
    steps:[`Thou é apelido de milésimo: 1 thou = 0,001 in.`,`${t} thou são ${t} milésimos: ${t} ÷ 1000 = ${fmt(t/1000)} in.`,`No hangar, "cinco thou" é 0,005 in — nunca 0,05.`],hint:'Divida por 1000.',traps:[{value:t/100,msg:'Você dividiu por 100. Thou é milésimo: divida por 1000.'}]});}
  if(i%2){return ex({prompt:`Uma medida de manual é ${fmt(mm)} mm. Converta para polegadas (1 in = 25,4 mm).`,answer:R(mm/25.4),unit:'in',absTol:0.0005,tol:0.002,
    steps:[`Polegada é maior que milímetro, então o número tem que diminuir.`,`Divida pelos 25,4 mm que cabem numa polegada: ${fmt(mm)} ÷ 25,4 = ${fmt(mm/25.4)} in.`],hint:'mm → in: divida por 25,4.',traps:[{value:mm*25.4,msg:'Você multiplicou. mm para polegada divide.'}]});}
  const inch=ri(r,1,40)/8;return ex({prompt:`Um pino mede ${fmt(inch)} in. Quanto é em milímetros?`,answer:R(inch*25.4,3),unit:'mm',absTol:0.02,tol:0.002,
    steps:[`Cada polegada tem 25,4 mm.`,`${fmt(inch)} × 25,4 = ${fmt(inch*25.4)} mm.`],hint:'in → mm: multiplique por 25,4.',traps:[{value:inch/25.4,msg:'Você dividiu. Polegada para mm multiplica.'}]});}
function genCaliperMm(res){return (r,i)=>{const main=ri(r,8,95);const vern=ri(r,0,Math.round(1/res)-1);const ans=R(main+vern*res,3);
  return ex({prompt:`Leia o paquímetro (resolução ${fmt(res)} mm) medindo um ${pick(r,ctxs)}. A escala principal antes do zero do nônio marca ${main} mm e a linha ${vern} do nônio coincide. Qual é a medida?`,answer:ans,unit:'mm',absTol:res/2,tol:0.001,svg:caliperSvg(main,vern,res,'mm'),
  steps:[`Primeiro a parte inteira: o zero do nônio passou de ${main} mm.`,`Agora a fração: a linha ${vern} coincide, e cada linha vale ${fmt(res)} mm: ${vern} × ${fmt(res)} = ${fmt(vern*res)} mm.`,`Some: ${main} + ${fmt(vern*res)} = ${fmt(ans)} mm.`],hint:'Inteiro da escala + linha que coincide × resolução.',
  traps:[{value:main+vern/10,msg:'Você somou décimos. Cada linha do nônio vale a resolução, não 0,1.'},{value:main-1+vern*res,msg:'Você pegou o mm anterior. Vale o último mm antes do zero do nônio.'}]});}}
function genCaliperIn(r,i){const main=ri(r,2,30)/10;const vern=ri(r,0,24);const ans=R(main+vern*0.001,4);
  return ex({prompt:`Paquímetro em polegadas, resolução 0,001 in. Escala principal: ${fmt(main)} in; linha ${vern} do nônio coincide. Medida?`,answer:ans,unit:'in',absTol:0.0005,tol:0.001,svg:caliperSvg(Math.round(main*10),vern,0.001,'in'),
  steps:[`Parte principal: ${fmt(main)} in.`,`Nônio: ${vern} × 0,001 = ${fmt(vern*0.001)} in.`,`Total: ${fmt(ans)} in (${vern} thou além da marca).`],hint:'Some os thou do nônio.',traps:[{value:main+vern*0.01,msg:'Cada linha vale 0,001, não 0,01.'}]});}
function genMicMm(vernier){return (r,i)=>{const sleeve=ri(r,2,48);const half=i%2?0.5:0;const th=ri(r,0,49);const v=vernier?ri(r,0,9):0;
  const ans=R(sleeve+half+th*0.01+v*0.001,4);
  return ex({prompt:`Micrômetro 0–50 mm${vernier?' com vernier (0,001 mm)':''} num ${pick(r,ctxs)}: bainha mostra ${sleeve} mm${half?', traço de meio milímetro visível':', sem meio milímetro'}, tambor na divisão ${th}${vernier?`, vernier coincide na linha ${v}`:''}. Medida?`,answer:ans,unit:'mm',absTol:vernier?0.0005:0.005,tol:0.0005,svg:micSvg(sleeve,th,'mm'),
  steps:[`Bainha: ${sleeve} mm${half?' + 0,5 do traço de meio = '+fmt(sleeve+0.5):''}.`,`Tambor: cada divisão 0,01 mm; ${th} × 0,01 = ${fmt(th*0.01)} mm.`,vernier?`Vernier: ${v} × 0,001 = ${fmt(v*0.001)} mm.`:`Sem vernier, paramos nos centésimos.`,`Total: ${fmt(ans)} mm.`],hint:'Bainha + meio (se visível) + tambor × 0,01.',
  traps:[{value:sleeve+th*0.01+(half?0:0.5),msg:'Confira o traço de meio milímetro na bainha.'},{value:sleeve+half+th*0.1,msg:'Tambor vale 0,01 por divisão, não 0,1.'}]});}}
function genMicIn(r,i){const sleeve=ri(r,1,20)/10;const th=ri(r,0,24);const v=ri(r,0,9);const ans=R(sleeve+th*0.001+v*0.0001,5);
  return ex({prompt:`Micrômetro em polegadas (vernier 0,0001 in): bainha ${fmt(sleeve)} in, tambor ${th}, vernier linha ${v}. Medida?`,answer:ans,unit:'in',absTol:0.00005,tol:0.0005,svg:micSvg(Math.round(sleeve*10),th,'in'),
  steps:[`Bainha: ${fmt(sleeve)} in.`,`Tambor: ${th} thou = ${fmt(th*0.001)} in.`,`Vernier: ${v} décimos de thou = ${fmt(v*0.0001)} in.`,`Total: ${fmt(ans)} in.`],hint:'Bainha + thou + décimos de thou.',traps:[{value:sleeve+th*0.01,msg:'Tambor em polegada vale 0,001 por divisão.'}]});}
function genDial(res,unit,total){return (r,i)=>{const d=ri(r,2,total-2);const ans=R(d*res,5);
  return ex({prompt:`Relógio comparador zerado, ponteiro andou ${d} divisões (cada uma ${fmt(res)} ${unit}). Qual é o deslocamento?`,answer:ans,unit,absTol:res/2,tol:0.001,svg:dialSvg(d,total,res,unit),
  steps:[`O relógio não mede tamanho absoluto: mede quanto andou desde o zero.`,`${d} divisões × ${fmt(res)} ${unit} = ${fmt(ans)} ${unit}.`],hint:'Divisões × valor da divisão.',traps:[{value:d*res*10,msg:'Casa decimal: confira o valor de cada divisão.'}]});}}
function genDiff(label,unit,lo,hi,step=1){return (r,i)=>{const a=R(ri(r,lo,hi)+ri(r,0,99)/100,2),b=R(a+ri(r,1,45)/100,2);const ans=R(b-a,5);
  return ex({prompt:`${label}: leitura menor ${fmt(a)} ${unit}, leitura maior ${fmt(b)} ${unit}. Qual é a variação total?`,answer:ans,unit,absTol:0.001,tol:0.002,
  steps:[`Variação é distância entre os extremos.`,`${fmt(b)} − ${fmt(a)} = ${fmt(ans)} ${unit}.`],hint:'Maior menos menor.',traps:[{value:(a+b)/2,msg:'Isso é a média. Variação é maior − menor.'}]});}}
function genLimits(r,i){const nom=ri(r,10,90);const plus=ri(r,1,20)/100,minus=ri(r,0,15)/100;const kind=i%3;
  if(kind===0)return ex({prompt:`Cota ${nom} mm +${fmt(plus)}/−${fmt(minus)}. Qual é o limite máximo?`,answer:R(nom+plus,3),unit:'mm',absTol:0.005,
   steps:[`O + é quanto pode passar do nominal.`,`${nom} + ${fmt(plus)} = ${fmt(nom+plus)} mm.`],hint:'Nominal + tolerância superior.'});
  if(kind===1)return ex({prompt:`Cota ${nom} mm +${fmt(plus)}/−${fmt(minus)}. Qual é o limite mínimo?`,answer:R(nom-minus,3),unit:'mm',absTol:0.005,
   steps:[`O − é quanto pode ficar abaixo.`,`${nom} − ${fmt(minus)} = ${fmt(nom-minus)} mm.`],hint:'Nominal − tolerância inferior.'});
  return ex({prompt:`Cota ${nom} mm +${fmt(plus)}/−${fmt(minus)}. Qual é a largura da faixa de tolerância?`,answer:R(plus+minus,3),unit:'mm',absTol:0.005,
   steps:[`Primeiro os limites: mínimo ${nom} − ${fmt(minus)} = ${fmt(nom-minus)} mm; máximo ${nom} + ${fmt(plus)} = ${fmt(nom+plus)} mm.`,`Faixa é do mínimo ao máximo, os dois lados juntos.`,`${fmt(plus)} + ${fmt(minus)} = ${fmt(plus+minus)} mm de faixa.`],hint:'Some os dois lados.',traps:[{value:Math.abs(plus-minus),msg:'Faixa soma os dois lados, não subtrai.'}]});}
function genClearance(r,i){const hole=ri(r,20,80)+ri(r,1,30)/100;const shaft=hole-ri(r,-10,40)/100;const ans=R(hole-shaft,3);
  return ex({prompt:`Furo mede ${fmt(hole)} mm e eixo mede ${fmt(shaft)} mm. Qual é a folga (furo − eixo)? Negativo significa interferência.`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Folga é o espaço que sobra: furo menos eixo.`,`${fmt(hole)} − ${fmt(shaft)} = ${fmt(ans)} mm.`,ans<0?'Negativo: o eixo é maior — ajuste com interferência, monta com prensa/calor.':'Positivo: sobra espaço — ajuste com folga.'],hint:'Furo − eixo.',traps:[{value:shaft-hole,msg:'Sinal trocado: folga = furo − eixo.'}]});}
function genZero(r,i){const zero=ri(r,-8,8)/100||0.03;const read=ri(r,500,4000)/100;const ans=R(read-zero,3);
  return ex({prompt:`Fechado, o instrumento marca ${fmt(zero)} mm (erro de zero). Medindo a peça marca ${fmt(read)} mm. Qual é a medida corrigida?`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Se fechado ele já marca ${fmt(zero)}, esse pedaço está em toda leitura.`,`Tire o erro: ${fmt(read)} − (${fmt(zero)}) = ${fmt(ans)} mm.`],hint:'Leitura − erro de zero.',traps:[{value:read+zero,msg:'Você somou o erro. Correção subtrai o erro de zero.'}]});}
function genAvg(r,i){const base=ri(r,1000,5000)/100;const ds=[0,ri(r,-6,6)/100,ri(r,-6,6)/100];const vals=ds.map(d=>R(base+d,2));const ans=R(vals.reduce((a,b)=>a+b,0)/3,4);
  if(i%2){const range=R(Math.max(...vals)-Math.min(...vals),3);return ex({prompt:`Três leituras da mesma peça: ${vals.map(v=>fmt(v)).join(', ')} mm. Qual é a dispersão (maior − menor)?`,answer:range,unit:'mm',absTol:0.005,
   steps:[`Dispersão mostra repetibilidade: quanto a leitura dança.`,`${fmt(Math.max(...vals))} − ${fmt(Math.min(...vals))} = ${fmt(range)} mm.`],hint:'Maior − menor.'});}
  return ex({prompt:`Três leituras: ${vals.map(v=>fmt(v)).join(', ')} mm. Qual é a média?`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Some as três: ${fmt(vals.reduce((a,b)=>a+b,0))}.`,`Divida por 3: ${fmt(ans)} mm. Média amansa erro de mão, não erro de instrumento.`],hint:'Soma ÷ 3.'});}
function genShim(r,i){const target=ri(r,10,60)/100;const measured=target+ri(r,2,30)/100*(i%2?1:-1);const ans=R(Math.abs(measured-target),3);
  return ex({prompt:`Folga alvo ${fmt(target)} mm, medida atual ${fmt(measured)} mm. De quanto deve mudar o calço (shim), em mm?`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Diferença entre o que tem e o que quer: |${fmt(measured)} − ${fmt(target)}| = ${fmt(ans)} mm.`,measured>target?'Folga grande demais: calço mais grosso nesse tanto (ou ajuste equivalente).':'Folga pequena demais: calço mais fino nesse tanto.'],hint:'|medida − alvo|.'});}
function genStack(r,i){const ts=[ri(r,2,15)/100,ri(r,2,15)/100,ri(r,2,15)/100];const ans=R(ts.reduce((a,b)=>a+b,0),3);
  return ex({prompt:`Três peças empilhadas, tolerâncias ±${ts.map(t=>fmt(t)).join(', ±')} mm. No pior caso, qual é a variação total da pilha (±, em mm)?`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Pior caso: todos os erros empurram pro mesmo lado.`,`Some: ${ts.map(t=>fmt(t)).join(' + ')} = ${fmt(ans)} mm.`],hint:'Pior caso soma tolerâncias.'});}
function genExpansion(r,i){const L=ri(r,100,900);const dT=ri(r,10,60);const alpha=pick(r,[[23,'alumínio'],[12,'aço'],[17,'aço inox']]);const ans=R(alpha[0]*1e-6*L*dT,4);
  return ex({prompt:`Peça de ${alpha[1]} com ${L} mm aquece ${dT} °C (α = ${alpha[0]}×10⁻⁶/°C). Quanto cresce, em mm?`,answer:ans,unit:'mm',absTol:0.005,tol:0.02,
  steps:[`Crescimento = α × comprimento × variação de temperatura.`,`${alpha[0]}×10⁻⁶ × ${L} × ${dT} = ${fmt(ans)} mm.`,`É por isso que medir peça quente mente: espere estabilizar ou corrija.`],hint:'α·L·ΔT.'});}
function genPitch(r,i){const tpi=pick(r,[6,7,8,9,10,11,12,13,14,16,18,20,22,24,26,28,32,36]);const part=pick(r,ctxs);const ans=R(25.4/tpi,4);
  return ex({prompt:`Rosca do ${part} com ${tpi} filetes por polegada (TPI). Qual é o passo em mm?`,answer:ans,unit:'mm',absTol:0.005,tol:0.01,
  steps:[`Passo é distância de um filete ao próximo: uma polegada dividida pelos filetes.`,`25,4 ÷ ${tpi} = ${fmt(ans)} mm.`],hint:'25,4 ÷ TPI.'});}
function genFeeler(r,i){const blades=[ri(r,5,40)/100,ri(r,5,40)/100];const ans=R(blades[0]+blades[1],3);
  return ex({prompt:`Você empilhou lâminas de calibre de folga de ${fmt(blades[0])} mm e ${fmt(blades[1])} mm e o conjunto entra justo. Qual é a folga?`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Lâminas empilhadas somam a espessura.`,`${fmt(blades[0])} + ${fmt(blades[1])} = ${fmt(ans)} mm.`,`Arrasto leve e uniforme = medida; forçar = mentira.`],hint:'Some as lâminas.'});}
function genDecision(r,i){const lim=ri(r,50,300)/100;const meas=R(lim+ri(r,-30,30)/100,2);const ans=R(lim-meas,3);
  return ex({prompt:`Limite máximo de desgaste ${fmt(lim)} mm; peça mede ${fmt(meas)} mm. Qual é a margem até o limite (positivo = ainda serve)?`,answer:ans,unit:'mm',absTol:0.005,
  steps:[`Margem = limite − medida.`,`${fmt(lim)} − ${fmt(meas)} = ${fmt(ans)} mm.`,ans>=0?'Positivo: dentro do limite, registra e segue.':'Negativo: passou do limite — peça fora de serviço, sem discussão.'],hint:'Limite − medida.',traps:[{value:meas-lim,msg:'Sinal trocado: margem = limite − medida.'}]});}
function genResolution(r,i){const tol=pick(r,[0.02,0.03,0.04,0.05,0.06,0.08,0.1,0.12,0.15,0.2,0.25,0.3,0.4,0.5]);const part=pick(r,ctxs);const ans=R(tol/10,4);
  return ex({prompt:`Tolerância da cota do ${part} é ${fmt(tol)} mm. Pela regra dos 10:1, qual é a resolução máxima aceitável do instrumento, em mm?`,answer:ans,unit:'mm',absTol:0.001,
  steps:[`Instrumento tem que enxergar bem menor que a faixa que julga: um décimo dela.`,`${fmt(tol)} ÷ 10 = ${fmt(ans)} mm ou mais fino.`],hint:'Tolerância ÷ 10.'});}
function genBore(r,i){const nom=ri(r,30,90);const dev=ri(r,-20,35)/100;const ans=R(nom+dev,3);
  return ex({prompt:`Súbito (bore gauge) zerado no padrão de ${nom} mm; no furo o relógio indica desvio de ${dev>=0?'+':''}${fmt(dev)} mm. Qual é o diâmetro do furo?`,answer:ans,unit:'mm',absTol:0.005,svg:dialSvg(Math.abs(Math.round(dev*100)),100,0.01,'mm'),
  steps:[`Súbito compara com o padrão: diâmetro = padrão + desvio.`,`${nom} + (${fmt(dev)}) = ${fmt(ans)} mm.`],hint:'Padrão + desvio (com sinal).',traps:[{value:nom-dev,msg:'Sinal do desvio: some com o sinal que o relógio mostrou.'}]});}
function genEcc(r,i){const tir=ri(r,2,40)/100;const ans=R(tir/2,4);
  return ex({prompt:`Relógio no eixo girando marca variação total (TIR) de ${fmt(tir)} mm. Qual é a excentricidade (deslocamento do centro)?`,answer:ans,unit:'mm',absTol:0.002,
  steps:[`O relógio vê o centro ir e voltar: variação total é o dobro do deslocamento.`,`${fmt(tir)} ÷ 2 = ${fmt(ans)} mm.`],hint:'TIR ÷ 2.',traps:[{value:tir,msg:'TIR é ida e volta: excentricidade é metade.'}]});}

const mkSheet=(id,level,title,en,idea,formula,method,gen)=>({id:String(id),level,title,en,idea,formula,method,gen});
const L0='Nível 0 · Medir bem',L1='Nível 1 · Paquímetro',L2='Nível 2 · Micrômetro',L3='Nível 3 · Relógio e folgas',L4='Nível 4 · Tolerâncias e ajustes',L5='Nível 5 · No hangar';
export const SHEETS=[
mkSheet(1,L0,'Thou: milésimos de polegada','Units & thou','Medir é comparar com uma régua combinada. Nesta folha, só uma mudança: o thou, milésimo de polegada, virando polegada decimal.','1 in = 25,4 mm · 1 thou = 0,001 in','Converta devagar e confira o tamanho: número em polegada é menor que em mm.',genConv),
mkSheet(2,L0,'Resolução e regra 10:1','Resolution','Instrumento grosso não julga tolerância fina, como balança de banheiro não pesa carta.','resolução ≤ tolerância ÷ 10','Escolha instrumento que enxergue um décimo da faixa.',genResolution),
mkSheet(3,L0,'Erro de zero','Zero error','Se fechado ele já marca algo, esse algo entra em toda medida. Confira o zero antes, sempre.','medida = leitura − erro de zero','Feche, leia o zero, corrija com sinal.',genZero),
mkSheet(4,L0,'Média de três leituras','Repeatability','Uma leitura é opinião; três leituras mostram a mão e a peça.','média = soma ÷ n · dispersão = maior − menor','Meça 3 vezes, olhe média e dispersão.',genAvg),
mkSheet(5,L0,'Limite máximo da cota','Limits','Nominal é o desejo; limite é a lei. Nesta folha, só o limite máximo.','máx = nominal + sup · mín = nominal − inf','Calcule os dois limites antes de medir.',genLimits),
mkSheet(6,L0,'Margem até o limite','Wear margin','Não basta "passou": saiba quanto sobra até o limite de desgaste.','margem = limite − medida','Positivo serve, negativo condena.',genDecision),
mkSheet(7,L1,'Paquímetro mm 0,05','Caliper 0.05 mm','O nônio é uma régua esperta: a linha que coincide entrega a fração do milímetro.','medida = mm inteiros + linha × 0,05','Zero do nônio dá o inteiro; linha coincidente dá a fração.',genCaliperMm(0.05)),
mkSheet(8,L1,'Paquímetro mm 0,02','Caliper 0.02 mm','Mesmo truque, nônio mais fino: cada linha vale dois centésimos.','medida = mm + linha × 0,02','Confira a resolução gravada antes de ler.',genCaliperMm(0.02)),
mkSheet(9,L1,'Paquímetro em polegadas','Caliper inch','Em polegada o nônio entrega thou: milésimos além da marca principal.','medida = principal + linha × 0,001 in','Some os thou sem transformar em centésimos.',genCaliperIn),
mkSheet(10,L1,'Paquímetro: zero e correção','Caliper zero','Mandíbula suja ou gasta desloca o zero e contamina tudo.','corrigida = leitura − zero','Feche limpo, confira, corrija.',genZero),
mkSheet(11,L1,'Dispersão da medida externa','Outside measure','Diâmetro se mede em vários pontos: peça oval não tem um número só.','dispersão = maior − menor','Gire a peça, repita, registre extremos.',genAvg),
mkSheet(12,L1,'Profundidade e degrau','Depth & step','A haste de profundidade e o degrau medem onde a mandíbula não entra.','margem = limite − medida','Apoie firme, sem inclinar o paquímetro.',genDecision),
mkSheet(13,L1,'Converter mm → polegada','Convert reading','Manual em polegada, paquímetro em mm: converta uma vez, com calma.','in = mm ÷ 25,4','Converta a leitura, não a tolerância no chute.',genConv),
mkSheet(14,L1,'Escolher: paquímetro basta?','Tool choice','Tolerância fina pede instrumento fino. Regra 10:1 decide sem achismo.','resolução ≤ tol ÷ 10','Se não enxerga, não julga.',genResolution),
mkSheet(15,L2,'Micrômetro mm 0,01','Micrometer mm','O parafuso micrométrico transforma giro em avanço miúdo: tambor conta centésimos.','medida = bainha + meio? + tambor × 0,01','Bainha, traço de meio, tambor — nessa ordem.',genMicMm(false)),
mkSheet(16,L2,'Micrômetro com vernier 0,001','Vernier micrometer','O vernier na bainha espreme o último milésimo do tambor.','+ linha do vernier × 0,001','Só depois de bainha e tambor certos.',genMicMm(true)),
mkSheet(17,L2,'Micrômetro em polegadas','Micrometer inch','Bainha em décimos, tambor em thou, vernier em décimos de thou.','medida = bainha + thou + 0,0001×linha','Três parcelas, sem misturar casas.',genMicIn),
mkSheet(18,L2,'Zero do micrômetro e padrão','Mic zero & standard','Confira com padrão ou fechado: erro de zero aqui é centésimo que condena peça boa.','corrigida = leitura − zero','Catraca com o mesmo toque, sempre.',genZero),
mkSheet(19,L2,'Ovalização do eixo','Out-of-round','Meça o eixo em dois planos: diferença é ovalização, desgaste disfarçado.','ovalização = maior − menor','Mesma seção, ângulos diferentes.',genDiff('Diâmetros na mesma seção do eixo','mm',20,60)),
mkSheet(20,L2,'Conicidade','Taper','Diâmetro mudando ao longo do comprimento é cone onde devia ser cilindro.','conicidade = D maior − D menor','Meça nas duas pontas da seção.',genDiff('Diâmetros nas pontas da seção','mm',20,60)),
mkSheet(21,L2,'Eixo dentro do limite?','Shaft limits','Micrômetro lê, limite decide. Margem positiva é vida útil restante.','margem = limite − medida','Registre margem, não só "ok".',genDecision),
mkSheet(22,L2,'Converter polegada → mm','Convert mic reading','Centésimo de mm não é thou. Converta com 25,4 e confira a casa.','mm = in × 25,4','Uma conversão, uma conferência.',genConv),
mkSheet(23,L3,'Relógio comparador mm','Dial indicator mm','Relógio não mede tamanho: mede movimento desde o zero que você deu.','deslocamento = divisões × 0,01 mm','Zere, mova, conte divisões.',genDial(0.01,'mm',100)),
mkSheet(24,L3,'Relógio em polegadas','Dial indicator inch','Cada divisão, um thou. Ponteiro anda, você conta milésimos.','deslocamento = divisões × 0,001 in','Confira o valor da divisão no mostrador.',genDial(0.001,'in',100)),
mkSheet(25,L3,'Runout total (TIR)','Total runout','Girando a peça, o relógio dança entre mínimo e máximo: essa dança é o TIR.','TIR = leitura maior − menor','Uma volta completa, devagar.',genDiff('Leituras do relógio numa volta','mm',0,50)),
mkSheet(26,L3,'Excentricidade','Eccentricity','TIR é ida e volta do centro; excentricidade é só o deslocamento.','excentricidade = TIR ÷ 2','Metade da variação total.',genEcc),
mkSheet(27,L3,'Folga axial (endplay)','Endplay','Empurra e puxa o eixo: o relógio conta a folga axial total.','endplay = leitura empurrado − puxado','Força leve, sem flexionar suporte.',genDiff('Leituras empurrando e puxando o eixo','mm',0,80)),
mkSheet(28,L3,'Backlash de engrenagem','Backlash','Trave uma engrenagem, balance a outra: o jogo entre dentes é o backlash.','backlash = extremo maior − menor','Relógio tangente ao dente.',genDiff('Leituras nos extremos do jogo','mm',0,60)),
mkSheet(29,L3,'Calibre de folga (feeler)','Feeler gauge','Lâmina que entra com arrasto leve mede a folga sem eletrônica nenhuma.','folga = soma das lâminas','Nunca force: forçar abre a folga.',genFeeler),
mkSheet(30,L3,'Súbito comparador (bore gauge)','Bore gauge','Zerado no padrão, o súbito diz quanto o furo foge dele, com sinal.','diâmetro = padrão + desvio','Balance para achar o ponto verdadeiro.',genBore),
mkSheet(31,L4,'Folga ou interferência','Clearance / interference','Furo menos eixo: positivo sobra espaço, negativo aperta. Sinal é o ajuste.','folga = furo − eixo','Leia o sinal antes do tamanho.',genClearance),
mkSheet(32,L4,'Faixa de tolerância','Tolerance band','Faixa larga perdoa; faixa estreita exige processo e instrumento à altura.','faixa = sup + inf','Some os dois lados da tolerância.',genLimits),
mkSheet(33,L4,'Pilha de tolerâncias','Tolerance stack-up','Cada peça erra um pouco; na montagem os erros podem somar todos pro mesmo lado.','pior caso = soma das tolerâncias','Projete pro pior caso, não pra esperança.',genStack),
mkSheet(34,L4,'Calço mais grosso','Shimming','Calço certo transforma folga errada em folga de manual, no tanto exato.','mudança = |medida − alvo|','Grosso ou fino conforme o sinal.',genShim),
mkSheet(35,L4,'Passo de rosca','Thread pitch','Filetes por polegada viram passo em mm dividindo a polegada.','passo = 25,4 ÷ TPI','Confira com calibre de rosca.',genPitch),
mkSheet(36,L4,'Temperatura e medida','Thermal expansion','Metal quente cresce e mente na medida. Estabilize ou corrija.','ΔL = α · L · ΔT','Peça e instrumento na mesma temperatura.',genExpansion),
mkSheet(37,L5,'Decisão: serve ou condena','Serviceable decision','Medir bem termina em decisão registrada: margem até o limite, sem meio-termo.','margem = limite − medida','Negativo condena, positivo registra.',genDecision),
mkSheet(38,L5,'Calibração e zero em campo','Field zero check','Instrumento sem calibração válida é opinião cara. Zero confira sempre; etiqueta confira antes.','corrigida = leitura − zero','Vencida a calibração, não mede peça de voo.',genZero),
mkSheet(39,L5,'Repetibilidade no hangar','Hangar repeatability','Três leituras dançando denunciam mão, sujeira ou peça — descubra qual.','dispersão = maior − menor','Dispersão grande invalida a média.',genAvg),
mkSheet(40,L5,'Válvula: calço mais fino','Valve clearance shim','Folga medida contra alvo: o calço muda exatamente a diferença.','mudança = |medida − alvo|','Meça frio, conforme o manual.',genShim),
mkSheet(41,L5,'Track de hélice / runout','Prop track','Ponta de pá fora do plano aparece como variação total no relógio ou régua.','variação = maior − menor','Mesmo ponto de referência, todas as pás.',genDiff('Leituras das pontas das pás','mm',0,40)),
mkSheet(42,L5,'Caso final: eixo, furo e decisão','Final case','Junte tudo: folga do ajuste decide montagem, vida e segurança.','folga = furo − eixo','Sinal, tamanho e registro.',genClearance),
];
export const LEVELS=[...new Set(SHEETS.map(s=>s.level))];
// Uma mudança por folha vs a anterior (passo marginal). Sub-padrões isolados
// antes de misturar: `lock` fixa a variante do gerador nesta folha.
const CHANGES={
1:'Só thou → polegada decimal (÷1000).',2:'Nova ideia: resolução é um décimo da tolerância.',3:'Nova ideia: subtrair o erro de zero, com sinal.',
4:'Só média de três leituras.',5:'Só limite máximo (nominal + superior).',6:'Nova ideia: margem = limite − medida, sinal decide.',
7:'Nova ferramenta: nônio 0,05 mm (inteiro + linha × resolução).',8:'Só muda a resolução: nônio 0,02 mm.',9:'Só muda a unidade: nônio em thou (0,001 in).',
10:'Mesma correção de zero, agora no paquímetro.',11:'Só dispersão (maior − menor) da medida externa.',12:'Mesma margem, agora em profundidade/degrau.',
13:'Só conversão mm → polegada (÷25,4).',14:'Mesma regra 10:1, agora para escolher o paquímetro.',15:'Nova ferramenta: micrômetro mm, bainha + meio + tambor × 0,01.',
16:'Só acrescenta o vernier de 0,001 mm.',17:'Só muda a unidade: bainha + thou + décimos de thou.',18:'Mesma correção de zero, agora no micrômetro com padrão.',
19:'Nova leitura: ovalização = maior − menor na mesma seção.',20:'Só muda onde mede: conicidade entre as pontas.',21:'Mesma margem, agora decidindo o eixo.',
22:'Só conversão polegada → mm (×25,4).',23:'Nova ferramenta: relógio mede deslocamento, divisões × 0,01 mm.',24:'Só muda a unidade: divisões × 0,001 in.',
25:'Nova leitura: TIR numa volta completa.',26:'Só metade do TIR: excentricidade.',27:'Mesma variação, agora empurrando/puxando (endplay).',
28:'Mesma variação, agora no jogo dos dentes (backlash).',29:'Nova ferramenta: soma das lâminas do calibre de folga.',30:'Nova leitura: padrão + desvio com sinal (súbito).',
31:'Nova ideia: folga = furo − eixo, sinal é o ajuste.',32:'Só a largura da faixa (superior + inferior).',33:'Nova ideia: pior caso soma as tolerâncias da pilha.',
34:'Só calço mais grosso (folga grande demais).',35:'Nova conversão: passo = 25,4 ÷ TPI.',36:'Nova correção: crescimento térmico α·L·ΔT.',
37:'Aplicação: decisão serve/condena pela margem.',38:'Aplicação: zero e calibração em campo.',39:'Aplicação: dispersão denuncia mão, sujeira ou peça.',
40:'Só calço mais fino (folga de válvula pequena demais).',41:'Aplicação: variação das pontas das pás (track).',42:'Caso final misto: folga do ajuste e decisão registrada.'};
const LOCKS={1:2,4:0,5:0,11:1,13:1,22:0,32:2,34:1,39:1,40:0};
for(const sh of SHEETS){sh.change=CHANGES[sh.id];if(LOCKS[sh.id]!==undefined)sh.lock=LOCKS[sh.id];}
const lockIdx=(sheet,i)=>sheet.lock??i;
export function makeSeed(sheetId,rand=Math.random){const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=c[Math.floor(rand()*c.length)];return `F${sheetId}-${s}`;}
// Exemplo resolvido anotado que abre a folha (não conta para a nota).
export function generateWorkedExample(sheet,seed){const r=rngFrom(seed+':exemplo:'+sheet.id);return sheet.gen(r,lockIdx(sheet,0));}
// Exemplo paralelo da escada de dicas: mesmo padrão, números diferentes do item.
export function generateParallelExample(sheet,seed,index,avoidPrompt){
  for(let k=0;k<25;k++){const r=rngFrom(`${seed}:paralelo:${sheet.id}:${index}:${k}`);const e=sheet.gen(r,lockIdx(sheet,index));if(e.prompt!==avoidPrompt)return e;}
  return generateWorkedExample(sheet,seed);}
export function generateSheet(sheet,seed){
  const example=generateWorkedExample(sheet,seed);
  const r=rngFrom(seed+':'+sheet.id);const pool=[],seen=new Set([example.prompt+'|'+example.answer]);let g=0;
  while(pool.length<24&&g++<3000){const e=sheet.gen(r,lockIdx(sheet,pool.length));const k=e.prompt+'|'+e.answer;if(seen.has(k))continue;seen.add(k);pool.push(e);}
  // Ex.1 quase idêntico ao exemplo: mesmo padrão, resposta mais próxima.
  const dist=e=>example.answer!==0&&e.answer!==0&&Math.sign(e.answer)===Math.sign(example.answer)
    ?Math.abs(Math.log(Math.abs(e.answer/example.answer))):Math.abs(e.answer-example.answer);
  let bi=0;pool.forEach((e,i)=>{if(dist(e)<dist(pool[bi]))bi=i;});
  const first=pool.splice(bi,1)[0];
  return [first,...pool.slice(0,9)];}
export function generateReview(sheet,seed){return generateSheet(sheet,seed)[3];}
export function generateShortSet(sheet,seed){return generateSheet(sheet,seed).slice(3,8);}
export function parseAnswer(raw){if(raw==null)return null;let s=String(raw).trim().toLowerCase().replace(/\s+/g,' ');if(!s)return null;
  const fr=s.match(/^(-?\d+)\s*\/\s*(\d+)\s*(.*)$/);if(fr)return{value:parseInt(fr[1])/parseInt(fr[2]),unit:(fr[3]||'').trim()};
  const m=s.match(/^(-?\d+(?:[.,]\d+)?)\s*(.*)$/);if(!m)return null;return{value:parseFloat(m[1].replace(',','.')),unit:(m[2]||'').trim()};}
// Verificar assinala + tipo de erro, sem revelar a resposta: a autocorreção
// vem primeiro; a solução só abre após a 2ª falha no item (ver app).
export function checkAnswer(e,raw){const p=parseAnswer(raw);
  if(!p)return{ok:false,kind:'blank',msg:'Sem resposta — faça no rascunho e digite a solução.'};
  let value=p.value,unitOk=true;const want=e.unit.toLowerCase(),got=p.unit.toLowerCase();
  if(got&&got!==want){const alt={'mm':1,'in':25.4,'"':25.4,'thou':0.0254};if(want==='mm'&&alt[got])value=p.value*alt[got];
    else if(want==='in'&&got==='mm')value=p.value/25.4;else unitOk=false;}
  const tol=Math.max(Math.abs(e.answer)*(e.tol??0.01),e.absTol??0);
  const close=Math.abs(value-e.answer)<=tol;
  if(close&&unitOk)return{ok:true,kind:'ok',msg:'Certo.'};
  if(close&&!unitOk)return{ok:false,kind:'unit',msg:`Número certo, unidade errada — a resposta é em ${e.unit}. Corrija só a unidade.`};
  for(const t of e.traps||[]){if(Math.abs(value-t.value)<=Math.max(Math.abs(t.value)*0.02,e.absTol??0,1e-9)&&Math.abs(t.value-e.answer)>tol)
    return{ok:false,kind:'trap',msg:`${t.msg} Corrija só essa parte e tente de novo.`};}
  if(e.answer!==0&&Math.abs(value+e.answer)<=tol)return{ok:false,kind:'sign',msg:'Sinal trocado. Confira quem subtrai de quem e corrija só o sinal.'};
  if(e.answer!==0&&value!==0){const ratio=value/e.answer;const f=[10,100,1000,0.1,0.01,0.001,25.4,1/25.4].find(f=>Math.abs(ratio-f)<=Math.abs(f)*0.02);
    if(f!==undefined)return{ok:false,kind:'conversion',msg:`Parece erro de conversão ou casa decimal (${f>1?fmt(f)+'× maior':fmt(1/f)+'× menor'}). Confira a casa e corrija.`};}
  return{ok:false,kind:'wrong',msg:'Ainda não. Volte ao passo equivalente do exemplo, ache onde divergiu e corrija só este item.'};}
export const SOLO_PASS=6;
// 1ª tentativa à parte: guiados não mascaram; dica máxima (nível 4) retira
// o crédito de sozinho naquele item.
export function sheetScore(results,hintLevels=[]){
  const guided=results.slice(0,3).filter(r=>r.ok).length;
  const soloRaw=results.slice(3,10).filter(r=>r.ok).length;
  const solo=results.slice(3,10).filter((r,i)=>r.ok&&(hintLevels[i+3]||0)<4).length;
  return{guided,solo,soloRaw,total:guided+soloRaw,qualifies:solo>=SOLO_PASS};}
