// Brief de cada ferramenta: partes nomeadas PT/EN + como ler passo a passo.
// Mostrado antes dos exercícios de cada folha (pedido Charles 20/dez/2026).
const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="11" fill="#f06414"/><text x="${x}" y="${y+4}" font-size="12" font-weight="bold" fill="#fff" text-anchor="middle">${n}</text>`;
const lbl=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" font-size="13" fill="#123" text-anchor="${a}">${t}</text>`;

const caliperSvgBrief=`<svg viewBox="0 0 640 230" role="img" aria-label="Paquímetro e suas partes numeradas">
<rect x="30" y="70" width="560" height="34" fill="#eef3f8" stroke="#123"/>
${Array.from({length:29},(_,i)=>`<line x1="${50+i*19}" y1="70" x2="${50+i*19}" y2="${i%5?84:94}" stroke="#123"/>`).join('')}
<path d="M70 104 L70 180 L100 180 L100 104" fill="#dbe9f5" stroke="#123"/>
<path d="M250 104 L250 180 L220 180 L220 104" fill="#fff7e6" stroke="#a60"/>
<path d="M70 70 L70 34 L96 34 L96 70" fill="#dbe9f5" stroke="#123"/>
<path d="M250 70 L250 34 L224 34 L224 70" fill="#fff7e6" stroke="#a60"/>
<rect x="205" y="60" width="150" height="62" fill="#fff7e6" stroke="#a60"/>
${Array.from({length:11},(_,i)=>`<line x1="${222+i*12}" y1="122" x2="${222+i*12}" y2="${i===6?92:106}" stroke="${i===6?'#c0392b':'#456'}" stroke-width="${i===6?3:1}"/>`).join('')}
<rect x="590" y="82" width="42" height="8" fill="#456"/>
<circle cx="330" cy="52" r="10" fill="#fff" stroke="#123"/><circle cx="292" cy="138" r="13" fill="#fff" stroke="#123"/>
${num(470,52,1)}${lbl(470,34,'régua · main scale')}
${num(160,196,2)}${lbl(160,220,'mandíbulas externas · outside jaws')}
${num(160,52,3)}${lbl(160,22,'mandíbulas internas · inside jaws')}
${num(280,160,4)}${lbl(280,196,'nônio · vernier')}
${num(330,52,5)}${lbl(372,44,'trava · lock','start')}
${num(612,112,6)}${lbl(612,136,'haste · depth rod')}
${num(292,138,7)}${lbl(352,150,'botão · thumb roller','start')}
</svg>`;

const micSvgBrief=`<svg viewBox="0 0 640 240" role="img" aria-label="Micrômetro e suas partes numeradas">
<path d="M150 40 L150 190 Q150 215 190 215 L300 215 L300 185 L205 185 Q180 185 180 160 L180 70 L300 70 L300 40 Z" fill="#dbe9f5" stroke="#123"/>
<rect x="285" y="82" width="26" height="34" fill="#456"/>
<rect x="360" y="82" width="90" height="34" fill="#456"/>
<rect x="450" y="72" width="90" height="54" fill="#eef3f8" stroke="#123"/>
${Array.from({length:9},(_,i)=>`<line x1="${462+i*10}" y1="99" x2="${462+i*10}" y2="${i%2?84:76}" stroke="#123"/>`).join('')}
<line x1="450" y1="99" x2="540" y2="99" stroke="#123"/>
<rect x="540" y="62" width="52" height="74" fill="#fff7e6" stroke="#a60"/>
${Array.from({length:7},(_,i)=>`<line x1="540" y1="${72+i*10}" x2="${i===3?578:562}" y2="${72+i*10}" stroke="${i===3?'#c0392b':'#456'}" stroke-width="${i===3?3:1}"/>`).join('')}
<rect x="592" y="82" width="34" height="34" rx="8" fill="#fff" stroke="#123"/>
<circle cx="495" cy="150" r="10" fill="#fff" stroke="#123"/>
${num(215,205,1)}${lbl(215,232,'arco · frame')}
${num(298,64,2)}${lbl(298,42,'batente · anvil')}
${num(405,64,3)}${lbl(405,42,'fuso · spindle')}
${num(495,52,4)}${lbl(495,32,'bainha · sleeve')}
${num(566,52,5)}${lbl(566,32,'tambor · thimble')}
${num(609,140,6)}${lbl(609,166,'catraca · ratchet')}
${num(495,150,7)}${lbl(495,182,'trava · lock')}
</svg>`;

const dialSvgBrief=`<svg viewBox="0 0 640 250" role="img" aria-label="Relógio comparador e suas partes numeradas">
<circle cx="210" cy="115" r="100" fill="#fff" stroke="#123" stroke-width="4"/>
<circle cx="210" cy="115" r="88" fill="none" stroke="#a60" stroke-width="3"/>
${Array.from({length:20},(_,i)=>{const a=i/20*2*Math.PI;return `<line x1="${210+78*Math.cos(a)}" y1="${115+78*Math.sin(a)}" x2="${210+88*Math.cos(a)}" y2="${115+88*Math.sin(a)}" stroke="#123"/>`}).join('')}
<line x1="210" y1="115" x2="262" y2="58" stroke="#c0392b" stroke-width="4"/>
<circle cx="210" cy="115" r="8" fill="#123"/>
<circle cx="210" cy="158" r="20" fill="#eef3f8" stroke="#123"/><line x1="210" y1="158" x2="222" y2="146" stroke="#123" stroke-width="3"/>
<rect x="198" y="212" width="24" height="26" fill="#456"/>
<line x1="210" y1="238" x2="210" y2="248" stroke="#123" stroke-width="5"/>
<rect x="380" y="205" width="180" height="26" rx="6" fill="#dbe9f5" stroke="#123"/>
<line x1="330" y1="115" x2="470" y2="205" stroke="#456" stroke-width="8"/>
${num(120,40,1)}${lbl(120,20,'aro · bezel')}
${num(282,48,2)}${lbl(330,42,'ponteiro · pointer','start')}
${num(250,158,3)}${lbl(282,162,'contador de voltas · revolution counter','start')}
${num(246,225,4)}${lbl(282,229,'haste · stem / plunger','start')}
${num(470,190,5)}${lbl(470,172,'base magnética · magnetic base')}
${num(400,150,6)}${lbl(430,140,'braço / suporte · stand','start')}
</svg>`;

const feelerSvg=`<svg viewBox="0 0 640 230" role="img" aria-label="Calibre de folga e suas partes numeradas">
<circle cx="130" cy="150" r="34" fill="#dbe9f5" stroke="#123"/>
${[-38,-24,-10,4,18].map((a,i)=>`<g transform="rotate(${a} 130 150)"><rect x="130" y="${140-i*2}" width="390" height="13" rx="6" fill="${i===2?'#fff7e6':'#eef3f8'}" stroke="#123"/><text x="470" y="${151-i*2}" font-size="13">0,${(i+2)*5}</text></g>`).join('')}
<circle cx="130" cy="150" r="9" fill="#123"/>
${num(130,105,1)}${lbl(130,82,'cabo / leque · handle / fan')}
${num(430,80,2)}${lbl(430,58,'lâminas · blades / leaves')}
${num(540,150,3)}${lbl(540,186,'espessura marcada · marked thickness')}
${num(300,205,4)}${lbl(300,226,'ponta da lâmina · blade tip')}
</svg>`;

const boreSvg=`<svg viewBox="0 0 640 275" role="img" aria-label="Súbito comparador e suas partes numeradas">
<circle cx="320" cy="62" r="52" fill="#fff" stroke="#123" stroke-width="4"/>
<line x1="320" y1="62" x2="348" y2="30" stroke="#c0392b" stroke-width="4"/><circle cx="320" cy="62" r="7" fill="#123"/>
<rect x="306" y="112" width="28" height="92" fill="#eef3f8" stroke="#123"/>
<rect x="286" y="196" width="68" height="30" fill="#dbe9f5" stroke="#123"/>
<line x1="286" y1="211" x2="238" y2="211" stroke="#123" stroke-width="7"/>
<line x1="354" y1="211" x2="402" y2="211" stroke="#c0392b" stroke-width="7"/>
<path d="M292 226 Q320 244 348 226" fill="none" stroke="#a60" stroke-width="5"/>
<circle cx="520" cy="205" r="42" fill="none" stroke="#456" stroke-width="12"/>
${num(382,40,1)}${lbl(410,36,'relógio · dial indicator','start')}
${num(352,150,2)}${lbl(384,154,'haste / corpo · stem / body','start')}
${num(232,190,3)}${lbl(232,168,'ponta fixa · fixed contact')}
${num(410,190,4)}${lbl(410,168,'ponta móvel · movable contact')}
${num(320,248,5)}${lbl(320,262,'guias centradoras · centering shoes')}
${num(520,150,6)}${lbl(520,128,'anel padrão · setting master')}
</svg>`;

const threadSvg=`<svg viewBox="0 0 640 230" role="img" aria-label="Calibre de rosca e suas partes numeradas">
<circle cx="120" cy="150" r="32" fill="#dbe9f5" stroke="#123"/>
${[0,1,2].map(i=>`<g transform="rotate(${-24+i*20} 120 150)"><rect x="120" y="140" width="360" height="20" fill="${i===1?'#fff7e6':'#eef3f8'}" stroke="#123"/><path d="${Array.from({length:18},(_,j)=>`L${300+j*10} ${j%2?140:128}`).join(' ').replace(/^L/,'M')}" fill="none" stroke="#123"/><text x="200" y="155" font-size="14">${12+i*4} TPI</text></g>`).join('')}
${num(120,105,1)}${lbl(120,82,'leque · fan')}
${num(330,80,2)}${lbl(330,58,'lâmina dentada · toothed blade')}
${num(470,185,3)}${lbl(470,212,'dentes = passo · teeth = pitch')}
${num(205,190,4)}${lbl(205,216,'marcação TPI · TPI marking')}
</svg>`;

const generalSvg=`<svg viewBox="0 0 640 220" role="img" aria-label="Medir bem: escala, zero, resolução e limites">
<rect x="50" y="80" width="540" height="42" fill="#eef3f8" stroke="#123"/>
${Array.from({length:27},(_,i)=>`<line x1="${70+i*20}" y1="80" x2="${70+i*20}" y2="${i%5?96:108}" stroke="#123"/>`).join('')}
<line x1="70" y1="66" x2="70" y2="136" stroke="#c0392b" stroke-width="4"/>
<rect x="270" y="150" width="180" height="26" fill="#e3f6ea" stroke="#149a4c"/>
<line x1="270" y1="142" x2="270" y2="184" stroke="#149a4c" stroke-width="3"/><line x1="450" y1="142" x2="450" y2="184" stroke="#149a4c" stroke-width="3"/><line x1="360" y1="142" x2="360" y2="184" stroke="#123" stroke-dasharray="5 4"/>
${num(70,52,1)}${lbl(110,46,'zero · zero','start')}
${num(320,58,2)}${lbl(320,38,'escala / resolução · scale / resolution')}
${num(360,198,3)}${lbl(360,216,'faixa entre limites · tolerance band')}
${num(540,150,4)}${lbl(540,176,'etiqueta de calibração · calibration label')}
</svg>`;

export const TOOL_BRIEFS={
general:{name:'Medir bem — o instrumento',en:'Measuring well — the instrument',svg:generalSvg,
 what:'Antes de qualquer ferramenta: medir é comparar a peça com uma escala confiável, dentro de limites escritos. Sem zero certo, resolução suficiente e calibração válida, o número é opinião.',
 parts:[['Zero','zero','Ponto de partida. Fechado ou no padrão, tem que marcar zero — ou você corrige o erro.'],
 ['Escala','scale','As marcas que você lê. Confira a unidade gravada: mm, polegada ou thou.'],
 ['Resolução','resolution','O menor passo que o instrumento enxerga. Regra 10:1: um décimo da tolerância ou mais fino.'],
 ['Limites','limits','Mínimo e máximo da cota. Nominal é desejo; limite é lei.'],
 ['Padrão','standard / master','Peça de referência conhecida para conferir zero e leitura.'],
 ['Etiqueta de calibração','calibration label','Validade da calibração. Vencida, não mede peça de voo.']],
 read:['Leia a cota e calcule os limites (mínimo e máximo) antes de medir.',
 'Escolha o instrumento pela regra 10:1 e confira unidade, calibração e limpeza.',
 'Confira o zero (fechado ou no padrão) e anote o erro, se houver.',
 'Meça com a peça e o instrumento na mesma temperatura, sem forçar.',
 'Repita 3 vezes; olhe média e dispersão (maior − menor).',
 'Compare com os limites e registre a margem — não só “ok”.'],
 care:['Sujeira, rebarba e peça quente mentem na medida.','Forçar o instrumento abre folga e inventa número.','Uma leitura só é opinião; repetição mostra a verdade.']},

caliper:{name:'Paquímetro',en:'Caliper (vernier caliper)',svg:caliperSvgBrief,
 figure:{src:'/figures/originals/vernier-caliper-commons-metrology-brief.jpg',
 alt:'Paquímetro vernier — as oito partes numeradas, as escalas principais em centímetros e polegadas e os dois nônos',
 caption:'O instrumento real, numerado: mandíbulas externas (1) medem por fora, mandíbulas internas (2) por dentro, e a haste de profundidade (3) sai pela ponta da régua. A régua traz duas escalas principais — centímetros embaixo (4), polegadas em cima (5) — e o cursor traz o nônio de cada uma: 0,05 mm junto à escala em centímetros (6), 1/128 in junto à de polegada (7); a trava (8) fixa o cursor para a leitura não fugir. Na posição desenhada, o zero do nônio em centímetros passou de 2,4 cm na escala principal, e a linha do nônio que coincide com uma linha da régua soma 0,075 cm — o paquímetro lê 2,475 cm. Inteiro na escala principal, fração na única linha coincidente: é esse o gesto inteiro (diagrama: J. Alves Gaspar / ed g2s, Wikimedia Commons, CC BY 2.5).'},
 what:'Mede fora, dentro, profundidade e degrau com um instrumento só. A régua dá a parte inteira; o nônio, a fração — a linha que coincide entrega o resto.',
 parts:[['Régua / escala principal','main scale / beam','Escala fixa: dá os milímetros (ou décimos de polegada) inteiros.'],
 ['Mandíbulas externas','outside jaws','Medem diâmetro externo e espessura.'],
 ['Mandíbulas internas','inside jaws','Medem diâmetro interno de furos.'],
 ['Nônio','vernier scale','Escala móvel: a linha que coincide com a régua dá a fração (0,05, 0,02 mm ou 0,001 in).'],
 ['Trava','locking screw','Trava o cursor para ler sem a medida fugir.'],
 ['Haste de profundidade','depth rod','Sai pela ponta e mede profundidade de furo e degrau.'],
 ['Botão do polegar','thumb roller','Move o cursor com controle fino, sem empurrar a peça.']],
 read:['Limpe as faces, feche as mandíbulas e confira o zero.',
 'Confira a resolução gravada no nônio (0,05, 0,02 mm ou 0,001 in).',
 'Encoste a peça reta nas mandíbulas certas (externa, interna, profundidade), sem inclinar e sem forçar.',
 'Trave o cursor e tire o instrumento mantendo a abertura.',
 'Leia a escala principal: o último mm inteiro antes do zero do nônio.',
 'Ache a linha do nônio que coincide exatamente com uma linha da régua; multiplique o número dela pela resolução.',
 'Some inteiro + fração. Repita em outro ponto da peça.'],
 care:['Inclinar o paquímetro alonga a medida.','Apertar demais flexiona mandíbula e peça.','Ler a linha errada do nônio é o erro clássico — só uma coincide de verdade.']},

micrometer:{name:'Micrômetro',en:'Micrometer',svg:micSvgBrief,
 what:'Parafuso de precisão: cada volta do tambor avança meio milímetro. Bainha dá os inteiros e o meio, tambor os centésimos, vernier o último milésimo.',
 parts:[['Arco','frame','Corpo em C; segure pela parte isolada para o calor da mão não dilatar.'],
 ['Batente','anvil','Face fixa onde a peça encosta.'],
 ['Fuso','spindle','Face móvel que avança girando; encosta na peça.'],
 ['Bainha','sleeve / barrel','Escala fixa: milímetros inteiros e o traço de meio milímetro.'],
 ['Tambor','thimble','Escala giratória: cada divisão vale 0,01 mm (ou 0,001 in).'],
 ['Catraca','ratchet stop','Limita a força: gire até clicar 2–3 vezes, sempre igual.'],
 ['Trava','spindle lock','Trava o fuso para ler fora da peça.'],
 ['Vernier (quando tem)','vernier','Linhas na bainha que entregam 0,001 mm (ou 0,0001 in).'],
 ['Padrão','setting standard','Barra de comprimento conhecido para conferir o zero.']],
 read:['Limpe batente e fuso; confira o zero fechado ou no padrão.',
 'Abra um pouco maior que a peça e encoste o batente.',
 'Feche só pela catraca, até clicar 2–3 vezes — nunca pelo tambor na força.',
 'Leia a bainha: último mm inteiro visível.',
 'Veja se o traço de meio milímetro apareceu: se sim, some 0,5.',
 'Leia o tambor: divisão alinhada à linha da bainha × 0,01 mm.',
 'Se tiver vernier, some a linha coincidente × 0,001 mm. Total = bainha + meio + tambor + vernier.'],
 care:['Esquecer o 0,5 da bainha é o erro clássico.','Força demais amassa a leitura e a peça.','Calor da mão dilata o arco: segure pelo isolante e meça rápido.']},

dial:{name:'Relógio comparador',en:'Dial indicator',svg:dialSvgBrief,
 what:'Não mede tamanho absoluto: mede movimento desde o zero que você deu. É a ferramenta de runout, folga axial, backlash e variação.',
 parts:[['Aro','bezel','Anel giratório que zera o ponteiro onde você quiser.'],
 ['Ponteiro','pointer / needle','Mostra o deslocamento em divisões do mostrador.'],
 ['Contador de voltas','revolution counter','Ponteirinho que conta voltas inteiras do ponteiro grande.'],
 ['Haste / apalpador','stem / plunger','Sobe e desce com a peça; a ponta encosta na superfície.'],
 ['Base magnética','magnetic base','Prende o suporte numa superfície firme de aço.'],
 ['Braço / suporte','stand / arm','Posiciona o relógio; qualquer flexão vira leitura falsa.'],
 ['Ponta de contato','contact point','Ponta que toca a peça; troque conforme a superfície.']],
 read:['Prenda a base em superfície firme e posicione a ponta perpendicular à superfície.',
 'Dê pré-carga: empurre a haste um pouco para o ponteiro poder andar nos dois sentidos.',
 'Gire o aro e zere o ponteiro.',
 'Mova ou gire a peça devagar, uma volta ou curso completo.',
 'Anote leitura mínima e máxima; variação = maior − menor.',
 'Converta: divisões × valor da divisão (0,01 mm ou 0,001 in, gravado no mostrador).'],
 care:['Suporte flexível dança junto e inventa runout.','Ponta inclinada lê menos que o movimento real.','Sem pré-carga, o ponteiro perde contato no ponto baixo.']},

feeler:{name:'Calibre de folga',en:'Feeler gauge',svg:feelerSvg,
 what:'Lâminas de espessura conhecida que entram na folga. Arrasto leve e uniforme é a medida; forçar é mentira.',
 parts:[['Cabo / leque','handle / fan','Segura o conjunto de lâminas como um canivete.'],
 ['Lâminas','blades / leaves','Cada uma com espessura própria, em mm ou polegada.'],
 ['Espessura marcada','marked thickness','Número gravado na lâmina — confira a unidade antes.'],
 ['Ponta da lâmina','blade tip','Parte que entra na folga; ponta dobrada ou suja engana.']],
 read:['Limpe a folga e as lâminas; confira se a marcação é mm ou polegada.',
 'Comece por uma lâmina perto da folga esperada, paralela às superfícies.',
 'Entre com arrasto leve e uniforme: nem solta, nem forçada.',
 'Teste a próxima mais grossa (não entra ou força) e a mais fina (solta): a folga está entre elas.',
 'Se empilhar lâminas, some as espessuras — e prefira o menor número de lâminas.'],
 care:['Forçar abre a folga e dobra a lâmina.','Lâmina suja ou com rebarba lê mais grossa.','Empilhar muitas lâminas soma erro de cada uma.']},

bore:{name:'Súbito comparador',en:'Bore gauge (dial bore gauge)',svg:boreSvg,
 what:'Mede diâmetro de furo por comparação: zerado num padrão, o relógio diz quanto o furo foge dele, com sinal.',
 parts:[['Relógio comparador','dial indicator','Mostra o desvio em relação ao padrão, positivo ou negativo.'],
 ['Haste / corpo','stem / body','Liga o relógio às pontas; segure pelo cabo isolado.'],
 ['Ponta fixa','fixed contact','Encosta num lado do furo; trocada conforme a faixa.'],
 ['Ponta móvel','movable contact','Encosta no lado oposto e move o relógio.'],
 ['Guias centradoras','centering shoes','Centralizam o instrumento no furo sozinhas.'],
 ['Anel padrão','setting master / ring gauge','Diâmetro conhecido onde você zera antes de medir.']],
 read:['Monte as pontas da faixa certa e zere o relógio no anel padrão (ou com micrômetro).',
 'Entre no furo inclinado e endireite devagar, sem bater as pontas.',
 'Balance o instrumento para frente e para trás: o ponto de inversão do ponteiro é a leitura verdadeira.',
 'Leia o desvio com sinal: positivo = furo maior que o padrão.',
 'Diâmetro = padrão + desvio.',
 'Repita em profundidades e ângulos diferentes: diferença revela ovalização e conicidade.'],
 care:['Sem balancear, lê corda em vez de diâmetro.','Zero no padrão errado contamina todas as leituras.','Sinal trocado condena furo bom — confira o sentido no padrão.']},

thread:{name:'Calibre de rosca',en:'Thread pitch gauge',svg:threadSvg,
 what:'Lâminas dentadas que casam com o perfil da rosca. A que encaixa sem balançar e sem luz entre os dentes diz o passo.',
 parts:[['Leque','fan','Conjunto de lâminas articuladas, como o feeler.'],
 ['Lâmina dentada','toothed blade','Dentes no perfil e passo de uma rosca específica.'],
 ['Dentes = passo','teeth = pitch','Distância entre dentes é o passo da rosca.'],
 ['Marcação TPI / passo','TPI / pitch marking','Filetes por polegada (TPI) ou passo em mm, gravado na lâmina.']],
 read:['Limpe a rosca; sujeira imita passo errado.',
 'Teste lâminas perto do esperado, encostando os dentes na rosca sem forçar.',
 'A certa encaixa em toda a largura, sem balançar e sem fresta de luz.',
 'Leia a marcação: TPI ou passo em mm.',
 'Converta se precisar: passo (mm) = 25,4 ÷ TPI.'],
 care:['Lâmina quase certa balança — continue testando.','Não confunda passo com diâmetro: são medidas diferentes.','Rosca danificada casa com lâmina errada; inspecione antes.']},
};

const TOOL_BY_SHEET={29:'feeler',30:'bore',31:'bore',34:'feeler',35:'thread',40:'feeler',41:'dial',42:'bore'};
export function briefForSheet(sheet){
  const id=Number(sheet.id);
  const key=TOOL_BY_SHEET[id]||(id>=7&&id<=14?'caliper':id>=15&&id<=22?'micrometer':id>=23&&id<=28?'dial':'general');
  return {key,...TOOL_BRIEFS[key]};
}
