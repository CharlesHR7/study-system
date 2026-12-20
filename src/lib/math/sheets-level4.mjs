// Math for Mechanics — Nível 4 · Elétrica e digital (folhas 47–58 + EXT-E1/E2/E3)
// Currículo 19/dez/2026 sec.4 nível 4 + 9.1/9.1.1. Texto original da casa.
// Desenhos de circuito: SVG gerado dos mesmos parâmetros sorteados, preto e
// branco, etiquetas com os valores; a topologia também vai escrita no enunciado.
import { pick, ri, fmt, round, ex } from './helpers.mjs';

const L = 'Nível 4 · Elétrica e digital';
// Exercício com armadilhas limpas: trap que coincide com a resposta (ex. I=1)
// não ensina nada e é removida.
const EX = (o) => ex({ ...o, traps: (o.traps || []).filter(t => Math.abs(t.value - o.answer) > Math.abs(o.answer) * 0.05) });
const OHM = { 'ohm': 1, 'ohms': 1, 'kΩ': 1000 };
const MA = { 'ma': 0.001 };

/* ---------- SVG de circuito (P&B, imprimível) ---------- */
const S = 'stroke="#111" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const T = 'fill="#111" font-family="sans-serif" font-size="13"';
function resH(x, y, len = 48) { // resistor horizontal (zigue-zague), começa em x
  const seg = len / 6; let d = `M${x} ${y}`;
  for (let k = 0; k < 6; k++) d += ` L${x + seg * (k + 0.5)} ${y + (k % 2 ? 8 : -8)} L${x + seg * (k + 1)} ${y}`;
  return `<path d="${d}" ${S}/>`;
}
function resV(x, y, len = 48) { // resistor vertical, começa em y
  const seg = len / 6; let d = `M${x} ${y}`;
  for (let k = 0; k < 6; k++) d += ` L${x + (k % 2 ? 8 : -8)} ${y + seg * (k + 0.5)} L${x} ${y + seg * (k + 1)}`;
  return `<path d="${d}" ${S}/>`;
}
const wire = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S}/>`;
const node = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#111"/>`;
const txt = (x, y, s, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" ${T}>${s}</text>`;
function battery(x, yTop, yBot, label) { // fonte no ramo esquerdo, entre yTop e yBot
  const ym = (yTop + yBot) / 2;
  return wire(x, yTop, x, ym - 12) + wire(x, ym + 12, x, yBot)
    + `<line x1="${x - 16}" y1="${ym - 12}" x2="${x + 16}" y2="${ym - 12}" stroke="#111" stroke-width="2"/>`
    + `<line x1="${x - 7}" y1="${ym + 12}" x2="${x + 7}" y2="${ym + 12}" stroke="#111" stroke-width="5"/>`
    + txt(x, ym + 42, label);
}
const svgWrap = (w, h, label, body) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="#fff" stroke="#111"/>${body}</svg>`;

function seriesSvg(rs, vLabel) { // fonte à esquerda, resistores em linha no topo
  const n = rs.length, W = 150 + n * 110, yT = 55, yB = 155, x0 = 70, x1 = W - 60;
  let b = battery(x0, yT, yB, vLabel) + wire(x0, yB, x1, yB) + wire(x1, yB, x1, yT);
  const span = (x1 - x0) / n;
  for (let k = 0; k < n; k++) {
    const xa = x0 + span * k, xm = xa + span / 2;
    b += wire(xa, yT, xm - 24, yT) + resH(xm - 24, yT) + wire(xm + 24, yT, xa + span, yT);
    b += txt(xm, yT - 18, `R${k + 1} = ${fmt(rs[k])} Ω`);
  }
  b += `<path d="M${x1 - 34} ${yB} l10 -5 v10 z" fill="#111"/>` + txt(x1 - 60, yB + 24, 'corrente I →');
  return svgWrap(W, 200, `Circuito em série: fonte ${vLabel} e ${rs.map((v, k) => `R${k + 1} de ${fmt(v)} ohms`).join(', ')} no mesmo caminho.`, b);
}
function parallelSvg(rs, vLabel) { // ramais verticais entre os mesmos dois nós (trilhos)
  const n = rs.length, W = 190 + n * 110, yT = 50, yB = 170, x0 = 70;
  let b = battery(x0, yT, yB, vLabel) + wire(x0, yT, W - 60, yT) + wire(x0, yB, W - 60, yB);
  for (let k = 0; k < n; k++) {
    const x = 190 + k * 110;
    b += node(x, yT) + node(x, yB) + wire(x, yT, x, 86) + resV(x, 86) + wire(x, 134, x, yB);
    b += txt(x + 14, 105, `R${k + 1}`, 'start') + txt(x + 14, 123, `${fmt(rs[k])} Ω`, 'start');
  }
  return svgWrap(W, 205, `Circuito em paralelo: fonte ${vLabel}; ${rs.map((v, k) => `R${k + 1} de ${fmt(v)} ohms`).join(', ')}, cada um no seu ramal entre os mesmos dois nós.`, b);
}
function mixedSvgA(r1, r2, r3, vLabel) { // R1 em série com o bloco R2//R3
  const yT = 50, yB = 170, x0 = 70, xN = 330, x2 = 430, W = 540;
  let b = battery(x0, yT, yB, vLabel) + wire(x0, yB, x2, yB);
  b += wire(x0, yT, 150, yT) + resH(150, yT) + wire(198, yT, x2, yT);
  b += txt(174, yT - 18, `R1 = ${fmt(r1)} Ω`);
  for (const [x, v, nm] of [[xN, r2, 'R2'], [x2, r3, 'R3']]) {
    b += node(x, yT) + node(x, yB) + wire(x, yT, x, 86) + resV(x, 86) + wire(x, 134, x, yB);
    b += txt(x + 14, 105, nm, 'start') + txt(x + 14, 123, `${fmt(v)} Ω`, 'start');
  }
  return svgWrap(W, 205, `Circuito misto: R1 de ${fmt(r1)} ohms em série com o bloco de R2 de ${fmt(r2)} ohms em paralelo com R3 de ${fmt(r3)} ohms. Fonte ${vLabel}.`, b);
}
function mixedSvgB(a, b_, c, d, vLabel) { // (R1+R2) em paralelo com (R3+R4); d pode ser null
  const yT = 45, yB = 215, x0 = 70, xA = 240, xB = 420, W = 540;
  let s = battery(x0, yT, yB, vLabel) + wire(x0, yT, xB, yT) + wire(x0, yB, xB, yB);
  const branch = (x, rTop, rBot, nTop, nBot) => {
    let g = node(x, yT) + node(x, yB) + wire(x, yT, x, 65) + resV(x, 65) + wire(x, 113, x, 140);
    g += txt(x + 14, 92, `${nTop} = ${fmt(rTop)} Ω`, 'start');
    if (rBot != null) { g += resV(x, 140) + wire(x, 188, x, yB) + txt(x + 14, 168, `${nBot} = ${fmt(rBot)} Ω`, 'start'); }
    else g += wire(x, 140, x, yB);
    return g;
  };
  s += branch(xA, a, b_, 'R1', 'R2') + branch(xB, c, d, 'R3', 'R4');
  const desc = d != null
    ? `R1 de ${fmt(a)} ohms em série com R2 de ${fmt(b_)} ohms, e esse ramo em paralelo com R3 de ${fmt(c)} ohms em série com R4 de ${fmt(d)} ohms`
    : `R1 de ${fmt(a)} ohms em série com R2 de ${fmt(b_)} ohms, e esse ramo em paralelo com R3 de ${fmt(c)} ohms`;
  return svgWrap(W, 245, `Circuito misto: ${desc}. Fonte ${vLabel}.`, s);
}

/* ---------- folha 47: Ohm V = I × R (piloto, reutilizado) ---------- */
function gen47(r, i) {
  const V = pick(r, [12, 14, 24, 28, 115]); const I = pick(r, [0.5, 1, 2, 2.5, 4, 5, 7, 10, 14, 20]);
  const R = V / I, ask = i % 3;
  const idea = `Pensa em água numa mangueira. A tensão (V, em volts) é a força que empurra. A corrente (I, em ampères) é quanta água passa. A resistência (R, em ohms, símbolo Ω) é o quanto a mangueira é apertada: quanto mais apertada, menos água passa com o mesmo empurrão. A lei de Ohm junta os três: V = I × R.`;
  if (ask === 0) return EX({ prompt: `Um circuito de ${V} V alimenta uma carga que puxa ${fmt(I, 1)} A de corrente. Qual é a resistência dessa carga?`,
    answer: R, unit: 'Ω', altUnits: OHM,
    steps: [idea,
      `Você sabe o empurrão (${V} V) e quanta corrente passa (${fmt(I, 1)} A). Falta saber o quanto a carga é "apertada".`,
      `Como V = I × R, para achar o R divida o empurrão pela corrente: ${V} ÷ ${fmt(I, 1)} = ${fmt(R, 2)} Ω.`,
      `Faz sentido: se passa pouca corrente com muito empurrão, a resistência é grande.`],
    hint: 'Divida a tensão pela corrente. O resultado é a resistência, em ohms.',
    traps: [{ value: V * I, msg: 'Você multiplicou. Para achar a resistência, divida o empurrão (V) pela corrente (I).' }] });
  if (ask === 1) return EX({ prompt: `Uma resistência de ${fmt(R, 2)} Ω está ligada a ${V} V. Que corrente passa por ela?`,
    answer: I, unit: 'A', altUnits: MA,
    steps: [idea,
      `Você sabe o empurrão (${V} V) e o aperto (${fmt(R, 2)} Ω). Falta saber quanta corrente passa.`,
      `Como V = I × R, para achar o I divida o empurrão pelo aperto: ${V} ÷ ${fmt(R, 2)} = ${fmt(I, 1)} A.`,
      `Faz sentido: empurrão maior faz passar mais corrente; aperto maior faz passar menos.`],
    hint: 'Divida a tensão pela resistência. O resultado é a corrente, em ampères.',
    traps: [{ value: V * R, msg: 'Você multiplicou. Para achar a corrente, divida o empurrão (V) pelo aperto (R).' }] });
  return EX({ prompt: `Passam ${fmt(I, 1)} A de corrente por uma resistência de ${fmt(R, 2)} Ω. Que tensão há nela?`,
    answer: V, unit: 'V',
    steps: [idea,
      `Você sabe quanta corrente passa (${fmt(I, 1)} A) e o aperto (${fmt(R, 2)} Ω). Falta o empurrão.`,
      `A fórmula já dá o empurrão direto: V = I × R. Multiplique: ${fmt(I, 1)} × ${fmt(R, 2)} ≈ ${V} V.`,
      `Faz sentido: para fazer passar muita corrente por um aperto grande, precisa de muito empurrão.`],
    hint: 'Multiplique a corrente pela resistência. O resultado é a tensão, em volts.',
    traps: [{ value: I / R, msg: 'Você dividiu. A tensão é corrente vezes resistência — multiplique.' }] });
}

/* ---------- folha 48: potência e energia elétrica ---------- */
function gen48(r, i) {
  const idea = `Potência é o ritmo do trabalho: quanta energia a carga gasta por segundo. Como a água da mangueira: empurrão (V) vezes quanta água passa (I) dá a força do jato — P = V × I, em watts (W). Energia é o total gasto: potência vezes tempo, como encher um balde — jato forte por pouco tempo pode encher o mesmo que jato fraco por muito tempo. Energia em watt-hora (Wh): E = P × t.`;
  const kind = i % 6;
  if (kind === 0) { const V = pick(r, [12, 14, 24, 28, 115, 230]); const I = pick(r, [0.5, 1, 2, 2.5, 4, 5, 8, 10, 15, 20]);
    return EX({ prompt: `Uma carga ligada a ${V} V puxa ${fmt(I, 1)} A. Quantos watts ela consome?`,
      answer: V * I, unit: 'W', altUnits: { 'kw': 1000 },
      steps: [idea, `Empurrão de ${V} V e corrente de ${fmt(I, 1)} A.`,
        `Potência é empurrão vezes corrente: P = ${V} × ${fmt(I, 1)} = ${fmt(V * I)} W.`,
        `É esse número que diz se o fio, o fusível e o gerador aguentam a carga.`],
      hint: 'Multiplique tensão por corrente: P = V × I.',
      traps: [{ value: V / I, msg: 'Você dividiu — isso daria a resistência. Potência é V vezes I.' }] }); }
  if (kind === 1) { const V = pick(r, [12, 24, 28, 115, 230]); const I = pick(r, [1, 2, 4, 5, 8, 10, 20]); const P = V * I;
    return EX({ prompt: `Um equipamento de ${fmt(P)} W trabalha em ${V} V. Que corrente ele puxa?`,
      answer: I, unit: 'A', altUnits: MA,
      steps: [idea, `Você sabe a potência (${fmt(P)} W) e o empurrão (${V} V). Falta a corrente.`,
        `Como P = V × I, para achar o I divida: I = ${fmt(P)} ÷ ${V} = ${I} A.`,
        `Conferindo: ${V} V × ${I} A = ${fmt(P)} W. Fecha.`],
      hint: 'Divida a potência pela tensão: I = P ÷ V.',
      traps: [{ value: P * V, msg: 'Você multiplicou. Para achar a corrente, divida a potência pela tensão.' }] }); }
  if (kind === 2) { const I = pick(r, [0.5, 1, 2, 3, 4, 5]); const R = pick(r, [2, 4, 5, 8, 10, 20, 25, 50]);
    return EX({ prompt: `Passam ${fmt(I, 1)} A por um resistor de ${R} Ω. Quantos watts ele dissipa (vira calor)? Use P = I² × R.`,
      answer: I * I * R, unit: 'W', altUnits: { 'kw': 1000 },
      steps: [idea, `A corrente atravessando o aperto vira calor. A fórmula é P = I² × R — repare: a corrente entra ao quadrado.`,
        `Primeiro o quadrado: ${fmt(I, 1)}² = ${fmt(I * I, 2)}. Depois vezes o resistor: ${fmt(I * I, 2)} × ${R} = ${fmt(I * I * R)} W.`,
        `Dobrar a corrente quadruplica o calor — é por isso que fio fino com corrente alta esquenta tanto.`],
      hint: 'Eleve a corrente ao quadrado e multiplique pela resistência.',
      traps: [{ value: I * R, msg: 'Faltou o quadrado: é I² × R, não I × R (isso seria a tensão).' }] }); }
  if (kind === 3) { const V = pick(r, [12, 24, 28, 120]); const R = pick(r, [4, 6, 8, 12, 16, 24, 48]);
    return EX({ prompt: `Um resistor de ${R} Ω está ligado direto a ${V} V. Quantos watts ele dissipa? Use P = V² ÷ R.`,
      answer: V * V / R, unit: 'W', altUnits: { 'kw': 1000 },
      steps: [idea, `Aqui você sabe o empurrão e o aperto, mas não a corrente. A fórmula P = V² ÷ R resolve sem achar a corrente.`,
        `Quadrado da tensão: ${V}² = ${fmt(V * V)}. Divida pelo resistor: ${fmt(V * V)} ÷ ${R} = ${fmt(V * V / R)} W.`,
        `Conferindo pela corrente: I = ${V} ÷ ${R} = ${fmt(V / R, 2)} A, e P = V × I = ${fmt(V * V / R)} W. Mesmo resultado.`],
      hint: 'Eleve a tensão ao quadrado e divida pela resistência.',
      traps: [{ value: V / R, msg: 'Isso é a corrente, em ampères. Para watts, eleve V ao quadrado antes de dividir por R.' }] }); }
  if (kind === 4) { const P = pick(r, [25, 40, 60, 100, 150, 250, 500, 1000]); const t = pick(r, [0.5, 1, 1.5, 2, 2.5, 4, 5, 8, 10]);
    return EX({ prompt: `Uma carga de ${P} W fica ligada por ${fmt(t, 1)} h. Quanta energia ela consome, em watt-hora (Wh)?`,
      answer: P * t, unit: 'Wh', altUnits: { 'kwh': 1000 },
      steps: [idea, `Potência é o ritmo (${P} W); energia é o total depois de ${fmt(t, 1)} h de jato aberto.`,
        `Multiplique ritmo por tempo: E = ${P} × ${fmt(t, 1)} = ${fmt(P * t)} Wh.`,
        `Wh é a "quantidade no balde". É com ela que se calcula quanto tempo a bateria dura.`],
      hint: 'Energia = potência × tempo. Multiplique watts por horas.',
      traps: [{ value: P / t, msg: 'Você dividiu. Energia acumula com o tempo — multiplique P pelo tempo.' }] }); }
  const V = pick(r, [12, 24, 28]); const Ah = pick(r, [10, 20, 25, 40, 50, 70, 100]);
  return EX({ prompt: `Uma bateria de ${V} V tem capacidade de ${Ah} Ah (ampère-hora). Quanta energia ela guarda, em Wh?`,
    answer: V * Ah, unit: 'Wh', altUnits: { 'kwh': 1000 },
    steps: [idea, `Ah é corrente vezes tempo: a bateria entrega, por exemplo, ${Ah} A por 1 h, ou 1 A por ${Ah} h.`,
      `Para virar energia, multiplique pela tensão: E = ${V} V × ${Ah} Ah = ${fmt(V * Ah)} Wh.`,
      `É esse total que você reparte pelas cargas: uma carga de ${fmt(V * Ah / 10)} W duraria umas 10 h nessa bateria.`],
    hint: 'Energia da bateria = tensão × ampère-hora.',
    traps: [{ value: Ah / V, msg: 'Você dividiu. Ah já é corrente × tempo; para energia, multiplique pela tensão.' }] });
}

/* ---------- folha 49: resistências em série (com desenho) ---------- */
function gen49(r, i) {
  const idea = `Em série é uma mangueira só, com vários apertos um depois do outro no mesmo caminho. A mesma água (corrente) passa por todos. Cada aperto soma o seu aperto: a resistência total é só somar, Rt = R1 + R2 + … E o empurrão total se reparte: cada resistor fica com uma parte da tensão, maior parte para o maior resistor.`;
  const n = pick(r, [2, 3, 3, 4]);
  const rs = Array.from({ length: n }, () => pick(r, [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]));
  const Rt = rs.reduce((a, b) => a + b, 0);
  const V = pick(r, [12, 24, 28, 48, 60, 120]);
  const I = V / Rt, kind = i % 4;
  const lista = rs.map((v, k) => `R${k + 1} = ${v} Ω`).join(', ');
  const desenho = `(Desenho: fonte de ${V} V à esquerda; ${lista}, todos em série no mesmo caminho.)`;
  const svg = seriesSvg(rs, `${V} V`);
  if (kind === 0) return EX({ prompt: `Resistores em série: ${lista}. Qual é a resistência total do caminho? ${desenho}`,
    answer: Rt, unit: 'Ω', altUnits: OHM, svg,
    steps: [idea, `Olhe o desenho: um caminho só, sem bifurcação. Cada resistor é um aperto a mais na mesma mangueira.`,
      `Some todos: Rt = ${rs.join(' + ')} = ${Rt} Ω.`,
      `Em série a total é sempre maior que qualquer resistor sozinho — apertos somam.`],
    hint: 'Em série, some todas as resistências.',
    traps: [{ value: rs.reduce((a, b) => a * b, 1) / Rt, msg: 'Isso seria a conta de paralelo. Em série, no mesmo caminho, é só somar.' }] });
  if (kind === 1) return EX({ prompt: `O circuito em série do desenho (${lista}) está ligado a ${V} V. Que corrente passa pelo caminho? ${desenho}`,
    answer: I, unit: 'A', altUnits: MA, svg,
    steps: [idea, `Primeiro junte os apertos num só: Rt = ${rs.join(' + ')} = ${Rt} Ω.`,
      `Agora é um resistor só de ${Rt} Ω com ${V} V de empurrão. Lei de Ohm: I = V ÷ Rt = ${V} ÷ ${Rt} = ${fmt(I, 3)} A.`,
      `Essa corrente é a mesma em todos os resistores — caminho único, água única.`],
    hint: 'Some as resistências e divida a tensão pela total.',
    traps: [{ value: V / rs[0], msg: 'Você usou só o R1. A corrente atravessa todos os resistores: some-os primeiro.' }] });
  if (kind === 2) { const k = ri(r, 0, n - 1); const Vk = I * rs[k];
    return EX({ prompt: `No circuito em série do desenho (${lista}), ligado a ${V} V, quanta tensão cai só no R${k + 1} (${rs[k]} Ω)? ${desenho}`,
      answer: Vk, unit: 'V', svg,
      steps: [idea, `A tensão se reparte entre os resistores, na proporção do tamanho de cada um.`,
        `Corrente do caminho: Rt = ${Rt} Ω, I = ${V} ÷ ${Rt} = ${fmt(I, 3)} A (a mesma em todos).`,
        `Tensão no R${k + 1}: V = I × R${k + 1} = ${fmt(I, 3)} × ${rs[k]} = ${fmt(Vk, 2)} V. Somando as quedas de todos, volta aos ${V} V da fonte.`],
      hint: 'Ache a corrente do caminho e multiplique pelo resistor pedido.',
      traps: [{ value: V / n, msg: 'Você repartiu a tensão em partes iguais. Só seria igual se os resistores fossem iguais — o maior fica com a maior parte.' }] }); }
  const I2 = pick(r, [0.5, 1, 2, 2.5, 4, 5]);
  return EX({ prompt: `Passam ${fmt(I2, 1)} A pelo circuito em série do desenho (${lista}). Que tensão a fonte precisa fornecer? (Desenho: fonte à esquerda; ${lista}, todos em série no mesmo caminho.)`,
    answer: I2 * Rt, unit: 'V', svg: seriesSvg(rs, 'fonte ?'),
    steps: [idea, `Some os apertos: Rt = ${rs.join(' + ')} = ${Rt} Ω.`,
      `Para empurrar ${fmt(I2, 1)} A por ${Rt} Ω: V = I × Rt = ${fmt(I2, 1)} × ${Rt} = ${fmt(I2 * Rt)} V.`,
      `Cada resistor fica com a sua parte dessa tensão; somadas, dão o total da fonte.`],
    hint: 'Some as resistências e multiplique pela corrente.',
    traps: [{ value: I2 * rs[0], msg: 'Você contou só o R1. A fonte empurra a corrente por todos os resistores do caminho.' }] });
}

/* ---------- folha 50A: paralelo — 2 resistores (com desenho) ---------- */
const PAIRS = [[6, 3], [12, 4], [10, 10], [20, 20], [30, 15], [8, 8], [15, 10], [20, 5], [12, 6], [24, 8], [40, 40], [60, 30], [18, 9], [9, 9], [16, 16], [50, 50], [100, 100], [36, 12], [28, 28], [14, 14]];
function gen50A(r, i) {
  const idea = `Em paralelo a mangueira se divide em dois caminhos lado a lado, entre os mesmos dois pontos. Abrir um segundo caminho só pode facilitar a passagem da água — por isso a resistência total fica MENOR que o menor dos dois resistores. A conta é "produto sobre soma": Rt = (R1 × R2) ÷ (R1 + R2). A tensão é a mesma nos dois ramais; a corrente é que se divide, mais pelo caminho mais fácil.`;
  const [r1, r2] = pick(r, PAIRS); const Rt = r1 * r2 / (r1 + r2);
  const V = pick(r, [12, 24, 28, 48]); const kind = i % 4;
  const desenho = `(Desenho: fonte de ${V} V; R1 = ${r1} Ω e R2 = ${r2} Ω em paralelo, cada um no seu ramal entre os mesmos dois nós.)`;
  const svg = parallelSvg([r1, r2], `${V} V`);
  if (kind === 0) return EX({ prompt: `Dois resistores em paralelo: R1 = ${r1} Ω e R2 = ${r2} Ω. Qual é a resistência total? ${desenho}`,
    answer: Rt, unit: 'Ω', altUnits: OHM, svg,
    steps: [idea, `Produto dos dois: ${r1} × ${r2} = ${r1 * r2}. Soma dos dois: ${r1} + ${r2} = ${r1 + r2}.`,
      `Produto sobre soma: Rt = ${r1 * r2} ÷ ${r1 + r2} = ${fmt(Rt, 2)} Ω.`,
      `Teste de sanidade: ${fmt(Rt, 2)} Ω é menor que ${Math.min(r1, r2)} Ω, o menor deles. Em paralelo tem que ser assim — se der maior, a conta está errada.`],
    hint: 'Produto sobre soma: (R1 × R2) ÷ (R1 + R2).',
    traps: [{ value: r1 + r2, msg: 'Você somou direto, como em série. Em paralelo abrir caminho facilita: a total é menor que o menor resistor. Use produto sobre soma.' }] });
  if (kind === 1) return EX({ prompt: `R1 = ${r1} Ω e R2 = ${r2} Ω em paralelo, ligados a ${V} V (desenho). Que corrente total sai da fonte? ${desenho}`,
    answer: V / Rt, unit: 'A', altUnits: MA, svg,
    steps: [idea, `Primeiro a resistência total do bloco: Rt = (${r1} × ${r2}) ÷ (${r1} + ${r2}) = ${fmt(Rt, 2)} Ω.`,
      `Corrente total: I = V ÷ Rt = ${V} ÷ ${fmt(Rt, 2)} = ${fmt(V / Rt, 2)} A.`,
      `Conferindo pelos ramais: ${V} ÷ ${r1} = ${fmt(V / r1, 2)} A num, ${V} ÷ ${r2} = ${fmt(V / r2, 2)} A no outro; somando, ${fmt(V / Rt, 2)} A. Fecha.`],
    hint: 'Ache Rt (produto sobre soma) e divida a tensão por ela.',
    traps: [{ value: V / (r1 + r2), msg: 'Você somou os resistores como série. Em paralelo a total é produto sobre soma — e a corrente sai maior.' }] });
  if (kind === 2) { const k = ri(r, 0, 1); const rk = [r1, r2][k];
    return EX({ prompt: `No desenho, R1 = ${r1} Ω e R2 = ${r2} Ω em paralelo em ${V} V. Que corrente passa só pelo R${k + 1} (${rk} Ω)? ${desenho}`,
      answer: V / rk, unit: 'A', altUnits: MA, svg,
      steps: [idea, `Em paralelo, cada ramal recebe a tensão inteira da fonte: ${V} V no R${k + 1} também.`,
        `Corrente do ramal: I = V ÷ R${k + 1} = ${V} ÷ ${rk} = ${fmt(V / rk, 2)} A.`,
        `O outro ramal não rouba tensão deste — cada caminho sente o empurrão inteiro. Só a corrente total se divide.`],
      hint: 'Cada ramal recebe a tensão toda. Divida V pelo resistor do ramal.',
      traps: [{ value: V / Rt, msg: 'Isso é a corrente total da fonte. A do ramal é só V dividido pelo resistor dele.' }] }); }
  const req = pick(r, [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
  return EX({ prompt: `Dois resistores iguais em paralelo dão resistência total de ${req} Ω. Quanto vale cada resistor? (Desenho: dois ramais iguais entre os mesmos dois nós.)`,
    answer: 2 * req, unit: 'Ω', altUnits: OHM, svg: parallelSvg([2 * req, 2 * req], 'fonte'),
    steps: [idea, `Dois caminhos iguais lado a lado: a água tem o dobro de passagem, então o aperto cai pela metade.`,
      `Se a total é ${req} Ω e ela é metade de cada resistor, cada um vale 2 × ${req} = ${2 * req} Ω.`,
      `Conferindo: (${2 * req} × ${2 * req}) ÷ (${2 * req} + ${2 * req}) = ${req} Ω. Fecha. Regra de bolso: dois iguais em paralelo = metade.`],
    hint: 'Dois iguais em paralelo dão metade. Então cada um é o dobro da total.',
    traps: [{ value: req / 2, msg: 'Você dividiu de novo. A total já é a metade — cada resistor é o dobro dela.' }] });
}

/* ---------- folha 50B: paralelo — vários (com desenho) ---------- */
const SETS = [[6, 3, 2], [12, 6, 4], [30, 15, 10], [10, 10, 10], [20, 20, 20, 20], [12, 12, 12], [60, 30, 20], [8, 8, 8, 8], [24, 12, 8], [15, 15, 15], [100, 50, 25], [18, 9, 6], [40, 40, 40, 40], [9, 9, 9], [5, 5, 5, 5]];
function gen50B(r, i) {
  const idea = `Com vários caminhos em paralelo, a conta que soma fácil não é a resistência — é a facilidade de passagem de cada caminho, que é o inverso: 1/R. Some as facilidades de todos os ramais, 1/Rt = 1/R1 + 1/R2 + …, e no fim vire o resultado de cabeça para baixo (inverta) para voltar a ohms. Esquecer de inverter no fim é o erro clássico desta folha.`;
  const rs = pick(r, SETS); const inv = rs.reduce((a, v) => a + 1 / v, 0); const Rt = 1 / inv;
  const V = pick(r, [12, 24, 28, 60]); const kind = i % 3;
  const lista = rs.map((v, k) => `R${k + 1} = ${v} Ω`).join(', ');
  const desenho = `(Desenho: fonte de ${V} V; ${lista}, cada um no seu ramal entre os mesmos dois nós.)`;
  const svg = parallelSvg(rs, `${V} V`);
  const invTxt = rs.map(v => `1/${v}`).join(' + ');
  if (kind === 0) return EX({ prompt: `Resistores em paralelo: ${lista}. Qual é a resistência total? ${desenho}`,
    answer: Rt, unit: 'Ω', altUnits: OHM, svg,
    steps: [idea, `Some as facilidades (os inversos): 1/Rt = ${invTxt} = ${fmt(inv, 4)}.`,
      `Agora inverta para voltar a ohms: Rt = 1 ÷ ${fmt(inv, 4)} = ${fmt(Rt, 2)} Ω.`,
      `Teste de sanidade: ${fmt(Rt, 2)} Ω é menor que ${Math.min(...rs)} Ω, o menor ramal. Em paralelo, sempre.`],
    hint: 'Some 1/R de cada ramal e inverta o resultado no fim.',
    traps: [{ value: inv, msg: 'Isso é 1/Rt, a soma das facilidades. Falta inverter no fim para voltar a ohms.' },
            { value: rs.reduce((a, b) => a + b, 0), msg: 'Você somou direto, como série. Em paralelo a total é menor que o menor resistor.' }] });
  if (kind === 1) return EX({ prompt: `O bloco em paralelo do desenho (${lista}) está em ${V} V. Que corrente total sai da fonte? ${desenho}`,
    answer: V / Rt, unit: 'A', altUnits: MA, svg,
    steps: [idea, `Facilidade total: 1/Rt = ${invTxt} = ${fmt(inv, 4)}, logo Rt = ${fmt(Rt, 2)} Ω.`,
      `Corrente total: I = ${V} ÷ ${fmt(Rt, 2)} = ${fmt(V / Rt, 2)} A.`,
      `Também dá somando ramal a ramal: ${rs.map(v => `${V}÷${v}`).join(' + ')} = ${fmt(V / Rt, 2)} A. Cada ramal recebe os ${V} V inteiros.`],
    hint: 'Ache Rt pelos inversos e divida a tensão por ela.',
    traps: [{ value: V / rs.reduce((a, b) => a + b, 0), msg: 'Você somou os resistores como série. Em paralelo, some os inversos.' }] });
  const k = ri(r, 0, rs.length - 1);
  return EX({ prompt: `No desenho (${lista} em paralelo, ${V} V), que corrente passa pelo ramal do R${k + 1} (${rs[k]} Ω)? ${desenho}`,
    answer: V / rs[k], unit: 'A', altUnits: MA, svg,
    steps: [idea, `Cada ramal está ligado direto entre os dois nós: recebe os ${V} V inteiros, não uma parte.`,
      `Corrente do ramal: I = ${V} ÷ ${rs[k]} = ${fmt(V / rs[k], 2)} A.`,
      `Os outros ramais não mudam esta corrente — só aumentam a corrente total que a fonte entrega.`],
    hint: 'Tensão inteira no ramal: divida V pelo resistor dele.',
    traps: [{ value: V / Rt, msg: 'Isso é a corrente total. A do ramal é V dividido só pelo resistor dele.' }] });
}

/* ---------- folha 51: série-paralelo misto, redesenhando ---------- */
function gen51(r, i) {
  const idea = `Circuito misto não se resolve de uma vez: resolve-se bloco a bloco, redesenhando. Ache um bloco que é só série ou só paralelo, troque-o por um resistor só (Req), desenhe o circuito novo, mais simples, e repita até sobrar um resistor. Como desmontar um brinquedo por partes: cada redesenho tem um resistor a menos. No fim, confira com Kirchhoff: as correntes que entram num nó somam igual às que saem, e as quedas de tensão somam a tensão da fonte.`;
  const topo = i % 2; // 0: R1 + (R2//R3) · 1: (R1+R2)//(R3+R4 ou R3)
  const V = pick(r, [12, 24, 28, 48, 60]);
  if (topo === 0) {
    const [r2, r3] = pick(r, PAIRS); const req = r2 * r3 / (r2 + r3);
    const r1 = pick(r, [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]); const Rt = r1 + req; const I = V / Rt;
    const svg = mixedSvgA(r1, r2, r3, `${V} V`);
    const desenho = `(Desenho: R1 = ${r1} Ω em série com o bloco de R2 = ${r2} Ω em paralelo com R3 = ${r3} Ω; fonte de ${V} V.)`;
    const redesenho = `Redesenho 1: o bloco R2//R3 vira um resistor só, Req = (${r2} × ${r3}) ÷ (${r2} + ${r3}) = ${fmt(req, 2)} Ω. O circuito novo é R1 = ${r1} Ω em série com Req = ${fmt(req, 2)} Ω — dois resistores num caminho só.`;
    const kind = Math.floor(i / 2) % 3;
    if (kind === 0) return EX({ prompt: `Circuito misto do desenho: qual é a resistência total vista pela fonte? ${desenho}`,
      answer: Rt, unit: 'Ω', altUnits: OHM, svg,
      steps: [idea, redesenho,
        `Redesenho 2 (final): em série, some: Rt = ${r1} + ${fmt(req, 2)} = ${fmt(Rt, 2)} Ω.`,
        `Sanidade: Rt é maior que R1 sozinho (série soma) e o bloco paralelo vale menos que ${Math.min(r2, r3)} Ω. Tudo coerente.`],
      hint: 'Reduza o bloco paralelo primeiro, redesenhe, depois some com o resistor em série.',
      traps: [{ value: r1 + r2 + r3, msg: 'Você somou tudo como série. R2 e R3 estão em paralelo: reduza esse bloco antes (produto sobre soma).' }] });
    if (kind === 1) return EX({ prompt: `No circuito misto do desenho, ligado a ${V} V, que corrente sai da fonte (a que passa pelo R1)? ${desenho}`,
      answer: I, unit: 'A', altUnits: MA, svg,
      steps: [idea, redesenho,
        `Resistência total: Rt = ${r1} + ${fmt(req, 2)} = ${fmt(Rt, 2)} Ω. Corrente da fonte: I = ${V} ÷ ${fmt(Rt, 2)} = ${fmt(I, 3)} A.`,
        `Essa corrente passa inteira pelo R1 e só depois se divide entre R2 e R3.`],
      hint: 'Reduza o bloco, some com R1 e divida a tensão pela total.',
      traps: [{ value: V / (r1 + r2 + r3), msg: 'Você tratou tudo como série. R2//R3 reduz antes de somar com R1.' }] });
    return EX({ prompt: `No circuito misto do desenho, ligado a ${V} V, quanta tensão cai no bloco paralelo (R2//R3)? ${desenho}`,
      answer: I * req, unit: 'V', svg,
      steps: [idea, redesenho,
        `Corrente total: Rt = ${fmt(Rt, 2)} Ω, I = ${V} ÷ ${fmt(Rt, 2)} = ${fmt(I, 3)} A.`,
        `Tensão no bloco: V = I × Req = ${fmt(I, 3)} × ${fmt(req, 2)} = ${fmt(I * req, 2)} V. Conferência (Kirchhoff): no R1 caem ${fmt(I * r1, 2)} V; ${fmt(I * r1, 2)} + ${fmt(I * req, 2)} = ${V} V, a fonte. Fecha.`],
      hint: 'Reduza o bloco a Req, ache a corrente total e multiplique por Req.',
      traps: [{ value: V / 2, msg: 'A tensão não se divide ao meio: divide-se na proporção das resistências (R1 contra o bloco reduzido).' }] });
  }
  const a = pick(r, [2, 4, 6, 8, 10, 12, 20]); const b = pick(r, [2, 4, 6, 8, 10, 12, 20]);
  const c = pick(r, [3, 6, 9, 12, 15, 24, 30]); const withD = r() < 0.6;
  const d = withD ? pick(r, [3, 6, 9, 12, 15, 24]) : null;
  const ramoA = a + b, ramoB = d != null ? c + d : c;
  const Rt = ramoA * ramoB / (ramoA + ramoB); const I = V / Rt;
  const svg = mixedSvgB(a, b, c, d, `${V} V`);
  const descB = d != null ? `R3 = ${c} Ω em série com R4 = ${d} Ω` : `R3 = ${c} Ω sozinho`;
  const desenho = `(Desenho: um ramo com R1 = ${a} Ω em série com R2 = ${b} Ω, em paralelo com outro ramo: ${descB}; fonte de ${V} V.)`;
  const redesenho = `Redesenho 1: cada ramo vira um resistor só. Ramo de cima: ${a} + ${b} = ${ramoA} Ω. Outro ramo: ${d != null ? `${c} + ${d} = ${ramoB}` : ramoB} Ω. O circuito novo é ${ramoA} Ω em paralelo com ${ramoB} Ω.`;
  const kind = Math.floor(i / 2) % 3;
  if (kind === 0) return EX({ prompt: `Circuito misto do desenho: qual é a resistência total vista pela fonte? ${desenho}`,
    answer: Rt, unit: 'Ω', altUnits: OHM, svg,
    steps: [idea, redesenho,
      `Redesenho 2 (final): paralelo de dois, produto sobre soma: Rt = (${ramoA} × ${ramoB}) ÷ (${ramoA} + ${ramoB}) = ${fmt(Rt, 2)} Ω.`,
      `Sanidade: Rt é menor que ${Math.min(ramoA, ramoB)} Ω, o ramo mais fácil. Em paralelo, sempre.`],
    hint: 'Some cada ramo (série), redesenhe, e feche com produto sobre soma.',
    traps: [{ value: ramoA + ramoB, msg: 'Você somou os ramos como série. Os ramos estão em paralelo: produto sobre soma.' }] });
  if (kind === 1) return EX({ prompt: `No circuito misto do desenho, ligado a ${V} V, que corrente total sai da fonte? ${desenho}`,
    answer: I, unit: 'A', altUnits: MA, svg,
    steps: [idea, redesenho,
      `Rt = (${ramoA} × ${ramoB}) ÷ (${ramoA} + ${ramoB}) = ${fmt(Rt, 2)} Ω. Corrente total: I = ${V} ÷ ${fmt(Rt, 2)} = ${fmt(I, 3)} A.`,
      `Conferência (Kirchhoff): ramo de cima ${V} ÷ ${ramoA} = ${fmt(V / ramoA, 2)} A, outro ramo ${V} ÷ ${ramoB} = ${fmt(V / ramoB, 2)} A; somando, ${fmt(I, 2)} A.`],
    hint: 'Reduza os ramos, feche o paralelo e divida a tensão pela total.',
    traps: [{ value: V / (ramoA + ramoB), msg: 'Ramos em paralelo não se somam direto: produto sobre soma.' }] });
  return EX({ prompt: `No circuito misto do desenho, ligado a ${V} V, que corrente passa pelo ramo de R1 + R2? ${desenho}`,
    answer: V / ramoA, unit: 'A', altUnits: MA, svg,
    steps: [idea, redesenho,
      `O ramo R1+R2 está ligado direto na fonte: recebe os ${V} V inteiros sobre ${ramoA} Ω.`,
      `Corrente do ramo: I = ${V} ÷ ${ramoA} = ${fmt(V / ramoA, 2)} A. O outro ramo não muda esta corrente; só aumenta a total da fonte.`],
    hint: 'Some o ramo e divida a tensão inteira por ele.',
    traps: [{ value: I, msg: 'Isso é a corrente total da fonte. A do ramo é V dividido só pela soma do ramo.' }] });
}

/* ---------- EXT-E1: queda de tensão no fio ---------- */
function genE1(r, i) {
  const idea = `O fio também é um resistor pequeno em série com a carga — uma mangueira comprida e um pouco apertada antes da torneira. A corrente atravessando esse aperto perde um pedaço do empurrão no caminho: é a queda de tensão, Vqueda = I × Rfio. O que sobra para a carga é Vcarga = Vfonte − Vqueda. Fio comprido e fino, com corrente alta, rouba tensão e ainda esquenta.`;
  const Vs = pick(r, [14, 28, 28, 14]); const I = pick(r, [2, 4, 5, 8, 10, 12, 15, 20, 25, 30]);
  let Rf = pick(r, [0.02, 0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.4, 0.5]);
  while (I * Rf > Vs * 0.25) Rf = pick(r, [0.02, 0.05, 0.08, 0.1]); // queda realista: 1–25% da fonte
  const drop = I * Rf, kind = i % 4;
  const svg = seriesSvg([Rf], `${Vs} V`);
  const desenho = `(Desenho: fonte de ${Vs} V, o fio como um resistor pequeno de ${fmt(Rf, 2)} Ω em série, e a carga no fim do caminho.)`;
  if (kind === 0) return EX({ prompt: `Um cabo com resistência total de ${fmt(Rf, 2)} Ω alimenta uma carga que puxa ${I} A, numa fonte de ${Vs} V. Quanta tensão se perde no fio (a queda)? ${desenho}`,
    answer: drop, unit: 'V', svg,
    steps: [idea, `O fio é um resistor de ${fmt(Rf, 2)} Ω com ${I} A passando. Lei de Ohm nele:`,
      `Vqueda = I × Rfio = ${I} × ${fmt(Rf, 2)} = ${fmt(drop, 2)} V perdidos no caminho.`,
      `Esses ${fmt(drop, 2)} V viram calor no fio, não trabalho na carga.`],
    hint: 'Queda = corrente × resistência do fio.',
    traps: [{ value: I / Rf, msg: 'Você dividiu. A queda é I vezes R do fio — multiplique.' }] });
  if (kind === 1) return EX({ prompt: `Fonte de ${Vs} V, fio de ${fmt(Rf, 2)} Ω, carga puxando ${I} A. Quanta tensão chega de verdade à carga? ${desenho}`,
    answer: Vs - drop, unit: 'V', svg,
    steps: [idea, `Primeiro a perda no caminho: Vqueda = ${I} × ${fmt(Rf, 2)} = ${fmt(drop, 2)} V.`,
      `O que sobra: Vcarga = ${Vs} − ${fmt(drop, 2)} = ${fmt(Vs - drop, 2)} V.`,
      `É por isso que carga longe da bateria pede fio mais grosso: menos aperto, menos perda.`],
    hint: 'Ache a queda no fio e subtraia da tensão da fonte.',
    traps: [{ value: drop, msg: 'Isso é só a queda no fio. A carga recebe a fonte menos a queda.' }] });
  if (kind === 2) return EX({ prompt: `Fonte de ${Vs} V, fio de ${fmt(Rf, 2)} Ω, carga puxando ${I} A. A queda no fio é quantos por cento da tensão da fonte? ${desenho}`,
    answer: drop / Vs * 100, unit: '%', svg,
    steps: [idea, `Queda no fio: ${I} × ${fmt(Rf, 2)} = ${fmt(drop, 2)} V.`,
      `Em por cento da fonte: ${fmt(drop, 2)} ÷ ${Vs} × 100 = ${fmt(drop / Vs * 100, 1)}%.`,
      `Regra prática de hangar: queda acima de uns 3–5% já pede fio mais grosso ou caminho mais curto.`],
    hint: 'Ache a queda em volts e divida pela tensão da fonte, vezes 100.',
    traps: [{ value: drop, msg: 'Isso é a queda em volts. Para por cento, divida pela tensão da fonte e multiplique por 100.' }] });
  const maxDrop = pick(r, [0.5, 1, 1.4, 2, 2.8]);
  return EX({ prompt: `Você aceita perder no máximo ${fmt(maxDrop, 1)} V no fio de uma carga que puxa ${I} A (fonte de ${Vs} V). Qual é a maior resistência de fio permitida? ${desenho}`,
    answer: maxDrop / I, unit: 'Ω', altUnits: OHM, svg,
    steps: [idea, `A queda é Vqueda = I × Rfio. Você já sabe a queda máxima (${fmt(maxDrop, 1)} V) e a corrente (${I} A); falta o aperto máximo do fio.`,
      `Isole o Rfio: Rfio = Vqueda ÷ I = ${fmt(maxDrop, 1)} ÷ ${I} = ${fmt(maxDrop / I, 3)} Ω.`,
      `Com esse número você escolhe a bitola: o fio da corrida tem que ter resistência igual ou menor.`],
    hint: 'Divida a queda máxima pela corrente.',
    traps: [{ value: maxDrop * I, msg: 'Você multiplicou. Resistência máxima = queda máxima dividida pela corrente.' }] });
}

/* ---------- EXT-E2: resistência do fio e tabela AWG ---------- */
const AWG = [[10, 1.0], [12, 1.6], [14, 2.5], [16, 4.0], [18, 6.4], [20, 10.2]];
const awgTable = () => 'Tabela dada (cobre, aprox.): ' + AWG.map(([g, v]) => `AWG ${g} = ${fmt(v, 1)} Ω/1000 ft`).join(' · ') + '.';
function genE2(r, i) {
  const idea = `Fio mais comprido é mangueira mais comprida: mais aperto, resistência proporcional ao comprimento — dobrar o comprimento dobra a resistência. Fio mais grosso é mangueira mais larga: menos aperto — dobrar a área corta a resistência pela metade. Na prática ninguém decora constante: usa-se a tabela da bitola (AWG), que dá ohms por 1000 ft, e multiplica-se pela fração de 1000 ft da corrida. Lembre: na tabela, número AWG maior = fio mais fino = mais ohms.`;
  const [g, per] = pick(r, AWG); const L = pick(r, [10, 20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500]);
  const R = per * L / 1000, kind = i % 4;
  if (kind === 0) return EX({ prompt: `Uma corrida de ${L} ft de fio AWG ${g}. Qual é a resistência desse fio? ${awgTable()}`,
    answer: R, unit: 'Ω', altUnits: OHM,
    steps: [idea, `A tabela dá ${fmt(per, 1)} Ω para 1000 ft de AWG ${g}. A sua corrida tem ${L} ft, ou seja ${fmt(L / 1000, 3)} de 1000 ft.`,
      `Proporção direta: R = ${fmt(per, 1)} × ${L} ÷ 1000 = ${fmt(R, 3)} Ω.`,
      `Comprimento é proporção pura: metade do caminho, metade dos ohms.`],
    hint: 'Multiplique o valor da tabela pelo comprimento e divida por 1000.',
    traps: [{ value: per * L, msg: 'Faltou dividir por 1000: a tabela é ohms por 1000 ft, não por ft.' }] });
  if (kind === 1) { const I = pick(r, [5, 10, 15, 20, 30]);
    return EX({ prompt: `Corrida de ${L} ft de AWG ${g} alimentando uma carga de ${I} A. Quanta tensão cai no fio? ${awgTable()}`,
      answer: I * R, unit: 'V',
      steps: [idea, `Primeiro a resistência da corrida: R = ${fmt(per, 1)} × ${L} ÷ 1000 = ${fmt(R, 3)} Ω.`,
        `Queda no fio: V = I × R = ${I} × ${fmt(R, 3)} = ${fmt(I * R, 2)} V.`,
        `Se essa queda for grande demais para a carga, a saída é bitola mais grossa (AWG menor) ou caminho mais curto.`],
      hint: 'Ache R pela tabela e multiplique pela corrente.',
      traps: [{ value: R, msg: 'Isso é a resistência do fio, em ohms. A queda é corrente vezes essa resistência.' }] }); }
  if (kind === 2) { const [g2, per2] = pick(r, AWG.filter(([gg]) => gg !== g));
    return EX({ prompt: `A mesma corrida de ${L} ft, mas trocando o AWG ${g} por AWG ${g2}: qual passa a ser a resistência do fio? ${awgTable()}`,
      answer: per2 * L / 1000, unit: 'Ω', altUnits: OHM,
      steps: [idea, `O comprimento não muda (${L} ft); muda a bitola. AWG ${g2} tem ${fmt(per2, 1)} Ω/1000 ft na tabela${g2 < g ? ' — número menor, fio mais grosso, menos ohms' : ' — número maior, fio mais fino, mais ohms'}.`,
        `R = ${fmt(per2, 1)} × ${L} ÷ 1000 = ${fmt(per2 * L / 1000, 3)} Ω.`,
        `Compare com o AWG ${g}: ${fmt(R, 3)} Ω. Bitola é a alavanca para controlar a queda.`],
      hint: 'Use o valor da nova bitola na tabela, mesmo comprimento.',
      traps: [{ value: R, msg: `Esse é o valor do AWG ${g} antigo. Refaça com o valor do AWG ${g2} da tabela.` }] }); }
  const target = pick(r, [0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1]);
  return EX({ prompt: `Com fio AWG ${g}, que comprimento de corrida dá exatamente ${fmt(target, 2)} Ω de resistência? Responda em ft. ${awgTable()}`,
    answer: target / per * 1000, unit: 'ft',
    steps: [idea, `AWG ${g} dá ${fmt(per, 1)} Ω a cada 1000 ft. Você quer ${fmt(target, 2)} Ω, que é ${fmt(target / per, 3)} desse bloco de 1000 ft.`,
      `Comprimento = ${fmt(target, 2)} ÷ ${fmt(per, 1)} × 1000 = ${fmt(target / per * 1000, 1)} ft.`,
      `Proporção ao contrário: resistência alvo dividida pela da tabela, vezes 1000.`],
    hint: 'Divida a resistência alvo pelo valor da tabela e multiplique por 1000.',
    traps: [{ value: target * per * 1000, msg: 'Você multiplicou onde era dividir: comprimento = alvo ÷ tabela × 1000.' }] });
}

/* ---------- EXT-E3: código de cores e tolerância ---------- */
const COLORS = [['preto', 0], ['marrom', 1], ['vermelho', 2], ['laranja', 3], ['amarelo', 4], ['verde', 5], ['azul', 6], ['violeta', 7], ['cinza', 8], ['branco', 9]];
const colorTable = () => 'Tabela dada: ' + COLORS.map(([n, d]) => `${n}=${d}`).join(', ') + '; dourado = ±5%, prateado = ±10%.';
function genE3(r, i) {
  const idea = `O código de cores é um número escrito em faixas: as duas primeiras faixas são os dois algarismos, a terceira diz quantos zeros vêm depois (o multiplicador). Vermelho-violeta-laranja = 2, 7 e três zeros = 27.000 Ω = 27 kΩ. A última faixa é a tolerância: dourado ±5% quer dizer que o valor de verdade pode estar 5% acima ou abaixo do escrito — resistor não é peça exata, é peça dentro de uma faixa.`;
  const [c1, d1] = pick(r, COLORS.slice(1)); const [c2, d2] = pick(r, COLORS);
  const [c3, mult] = pick(r, COLORS.slice(0, 6)); const base = d1 * 10 + d2;
  const value = base * 10 ** mult; const tolPct = pick(r, [5, 10]);
  const tolName = tolPct === 5 ? 'dourado' : 'prateado'; const kind = i % 4;
  const faixas = `${c1}-${c2}-${c3}-${tolName}`;
  if (kind === 0) return EX({ prompt: `Um resistor tem as faixas ${faixas}. Qual é o valor dele, em Ω? ${colorTable()}`,
    answer: value, unit: 'Ω', altUnits: OHM,
    steps: [idea, `Algarismos: ${c1} = ${d1}, ${c2} = ${d2} → forma o número ${base}.`,
      `Multiplicador: ${c3} = ${mult}, ou seja ${mult} zero(s) depois: ${base} × 10^${mult} = ${fmt(value)} Ω${value >= 1000 ? ` (= ${fmt(value / 1000, 1)} kΩ)` : ''}.`,
      `A faixa ${tolName} não muda o valor escrito; ela diz o quanto o valor real pode fugir (±${tolPct}%).`],
    hint: 'Dois algarismos e depois os zeros do multiplicador.',
    traps: [{ value: base * mult, msg: 'Você multiplicou pelo algarismo. A terceira faixa é quantidade de zeros: multiplique por 10 elevado a ela.' }] });
  if (kind === 1) return EX({ prompt: `Resistor de faixas ${faixas} (valor ${fmt(value)} Ω, tolerância ±${tolPct}%). Qual é o maior valor que ele pode ter de verdade e ainda estar dentro da tolerância, em Ω? ${colorTable()}`,
    answer: value * (1 + tolPct / 100), unit: 'Ω', altUnits: OHM,
    steps: [idea, `±${tolPct}% de ${fmt(value)} Ω é ${fmt(value * tolPct / 100)} Ω para cima ou para baixo.`,
      `Maior valor aceitável: ${fmt(value)} + ${fmt(value * tolPct / 100)} = ${fmt(value * (1 + tolPct / 100))} Ω.`,
      `Mediu acima disso no multímetro? Resistor fora da faixa — troca-se.`],
    hint: 'Some a tolerância (em ohms) ao valor escrito.',
    traps: [{ value: value * (1 - tolPct / 100), msg: 'Esse é o menor valor da faixa. O maior é o valor escrito mais a tolerância.' }] });
  if (kind === 2) return EX({ prompt: `Resistor de faixas ${faixas} (valor ${fmt(value)} Ω, tolerância ±${tolPct}%). Qual é o menor valor aceitável, em Ω? ${colorTable()}`,
    answer: value * (1 - tolPct / 100), unit: 'Ω', altUnits: OHM,
    steps: [idea, `±${tolPct}% de ${fmt(value)} Ω é ${fmt(value * tolPct / 100)} Ω.`,
      `Menor valor aceitável: ${fmt(value)} − ${fmt(value * tolPct / 100)} = ${fmt(value * (1 - tolPct / 100))} Ω.`,
      `A faixa completa vai de ${fmt(value * (1 - tolPct / 100))} Ω a ${fmt(value * (1 + tolPct / 100))} Ω. Dentro dela, o resistor está bom.`],
    hint: 'Subtraia a tolerância (em ohms) do valor escrito.',
    traps: [{ value: value * (1 + tolPct / 100), msg: 'Esse é o maior valor da faixa. O menor é o valor escrito menos a tolerância.' }] });
  const P = pick(r, [0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2, 4, 5]);
  return EX({ prompt: `Um resistor dissipa ${fmt(P, 2)} W no circuito. Pela regra de segurança de usar resistor com wattagem de pelo menos o dobro do que ele dissipa, qual é a wattagem mínima do resistor a instalar, em W?`,
    answer: 2 * P, unit: 'W',
    steps: [idea, `A wattagem escrita no resistor é o máximo de calor que ele aguenta sem cozinhar. Trabalhar no limite encurta a vida dele.`,
      `Regra do dobro: wattagem mínima = 2 × ${fmt(P, 2)} = ${fmt(2 * P, 2)} W.`,
      `Na prática escolhe-se o tamanho comercial igual ou acima disso — nunca abaixo.`],
    hint: 'Dobre a potência dissipada.',
    traps: [{ value: P, msg: 'Isso é só o que ele dissipa, sem margem. A regra pede pelo menos o dobro de wattagem.' }] });
}

/* ---------- folha 52: células, bateria e resistência interna ---------- */
function gen52(r, i) {
  const idea = `Células são como pilhas pequenas. Em série, uma empurrando atrás da outra: a tensão soma, mas a capacidade (Ah) fica a de uma célula só — o empurrão cresce, o tanque não. Em paralelo, lado a lado: a tensão fica a de uma célula, e a capacidade soma — tanque maior, mesmo empurrão. E toda bateria tem um aperto escondido dentro dela, a resistência interna: sob carga, um pedaço da tensão se perde dentro da própria bateria, e a tensão nos terminais cai.`;
  const kind = i % 5;
  if (kind === 0) { const vc = pick(r, [1.2, 2, 3.6]); const n = pick(r, [4, 6, 10, 12, 19, 20, 24]);
    return EX({ prompt: `${n} células de ${fmt(vc, 1)} V ligadas em série. Qual é a tensão do conjunto?`,
      answer: n * vc, unit: 'V',
      steps: [idea, `Em série os empurrões somam: cada célula empurra ${fmt(vc, 1)} V atrás da outra.`,
        `Tensão total = ${n} × ${fmt(vc, 1)} = ${fmt(n * vc, 1)} V.`,
        `É assim que se monta bateria de 24 V: células de 2 V em série, uma atrás da outra.`],
      hint: 'Em série, multiplique a tensão da célula pelo número de células.',
      traps: [{ value: vc, msg: 'Isso é a tensão de uma célula só. Em série, as tensões somam.' }] }); }
  if (kind === 1) { const vc = pick(r, [1.2, 2]); const n = pick(r, [6, 10, 12, 19, 20]); const ah = pick(r, [10, 20, 25, 40, 50]);
    return EX({ prompt: `${n} células de ${fmt(vc, 1)} V e ${ah} Ah cada uma, em série. Qual é a capacidade do conjunto, em Ah?`,
      answer: ah, unit: 'Ah',
      steps: [idea, `Em série a tensão soma (${n} × ${fmt(vc, 1)} = ${fmt(n * vc, 1)} V), mas a mesma corrente atravessa todas as células.`,
        `A capacidade fica a de uma célula: ${ah} Ah. O tanque não cresceu; só o empurrão.`,
        `Conferindo pela energia: ${fmt(n * vc, 1)} V × ${ah} Ah = ${fmt(n * vc * ah)} Wh, que é ${n} vezes a energia de uma célula (${fmt(vc * ah)} Wh).`],
      hint: 'Em série soma a tensão; a capacidade (Ah) fica a de uma célula.',
      traps: [{ value: n * ah, msg: 'Você somou a capacidade como se fosse paralelo. Em série quem soma é a tensão; Ah fica o de uma célula.' }] }); }
  if (kind === 2) { const vc = pick(r, [12, 24]); const n = pick(r, [2, 3, 4, 5]); const ah = pick(r, [20, 25, 40, 50, 70]);
    return EX({ prompt: `${n} baterias de ${vc} V e ${ah} Ah ligadas em paralelo. Qual é a capacidade total, em Ah?`,
      answer: n * ah, unit: 'Ah',
      steps: [idea, `Em paralelo o empurrão fica o mesmo (${vc} V), mas os tanques se juntam.`,
        `Capacidade total = ${n} × ${ah} = ${n * ah} Ah.`,
        `Mais Ah = mais tempo alimentando a mesma carga, sem mudar a tensão.`],
      hint: 'Em paralelo, some as capacidades.',
      traps: [{ value: ah, msg: 'Isso é uma bateria só. Em paralelo as capacidades somam.' }] }); }
  if (kind === 3) { const E = pick(r, [12.6, 14, 24, 25.2, 28]); const ri_ = pick(r, [0.01, 0.02, 0.05, 0.08, 0.1]); const I = pick(r, [10, 20, 25, 40, 50, 100]);
    return EX({ prompt: `Uma bateria com força eletromotriz de ${fmt(E, 1)} V e resistência interna de ${fmt(ri_, 2)} Ω alimenta uma carga que puxa ${I} A. Qual é a tensão nos terminais, sob carga?`,
      answer: E - I * ri_, unit: 'V',
      steps: [idea, `Dentro da bateria há um aperto de ${fmt(ri_, 2)} Ω. Com ${I} A passando, perde-se lá dentro: ${I} × ${fmt(ri_, 2)} = ${fmt(I * ri_, 2)} V.`,
        `Tensão nos terminais = ${fmt(E, 1)} − ${fmt(I * ri_, 2)} = ${fmt(E - I * ri_, 2)} V.`,
        `É por isso que a tensão "cai" na partida: corrente alta, perda interna alta. Sem carga, volta aos ${fmt(E, 1)} V.`],
      hint: 'Subtraia a perda interna (I × r) da força eletromotriz.',
      traps: [{ value: E, msg: 'Isso é a tensão sem carga. Sob carga, a resistência interna rouba I × r volts.' }] }); }
  const vt = pick(r, [12, 24, 28, 48]); const vc = pick(r, [1.2, 2, 4, 6]);
  return EX({ prompt: `Quantas células de ${fmt(vc, 1)} V em série são precisas para montar um conjunto de ${vt} V?`,
    answer: vt / vc, unit: 'células',
    steps: [idea, `Em série cada célula soma ${fmt(vc, 1)} V de empurrão.`,
      `Número de células = ${vt} ÷ ${fmt(vc, 1)} = ${fmt(vt / vc)} células.`,
      `Conferindo: ${fmt(vt / vc)} × ${fmt(vc, 1)} = ${vt} V. Fecha.`],
    hint: 'Divida a tensão alvo pela tensão de cada célula.',
    traps: [{ value: vt * vc, msg: 'Você multiplicou. Células em série somam tensão: divida o alvo pela tensão de cada uma.' }] });
}

/* ---------- folha 53: capacitores e constante de tempo RC ---------- */
function gen53(r, i) {
  const idea = `Capacitor é um baldinho que guarda carga: a capacidade mede-se em farads, na prática microfarads (µF). Em paralelo os baldes se juntam: a capacitância soma. Em série é o contrário dos resistores — a capacitância total fica menor que a menor, com a conta de "produto sobre soma". E um resistor carregando um capacitor tem um ritmo próprio, a constante de tempo τ = R × C: em um τ o capacitor carrega cerca de 63% do caminho; em 5τ está praticamente cheio.`;
  const kind = i % 5;
  if (kind === 0) { const cs = [pick(r, [10, 22, 47, 100, 220, 470]), pick(r, [10, 22, 47, 100, 220, 470]), pick(r, [10, 22, 47, 100])];
    const tot = cs.reduce((a, b) => a + b, 0);
    return EX({ prompt: `Capacitores em paralelo: ${cs.map(c => c + ' µF').join(', ')}. Qual é a capacitância total, em µF?`,
      answer: tot, unit: 'µF', altUnits: { 'uf': 1 },
      steps: [idea, `Em paralelo os baldes ficam lado a lado, todos com a mesma tensão: a capacidade soma.`,
        `Ctotal = ${cs.join(' + ')} = ${tot} µF.`,
        `Repare que é o contrário dos resistores: capacitor em paralelo soma direto.`],
      hint: 'Capacitor em paralelo: some as capacitâncias.',
      traps: [{ value: 1 / cs.reduce((a, c) => a + 1 / c, 0), msg: 'Você usou a conta de série. Capacitor em paralelo soma direto — quem inverte é o resistor.' }] }); }
  if (kind === 1) { const [c1, c2] = pick(r, [[10, 10], [20, 20], [30, 15], [12, 6], [100, 100], [47, 47], [60, 30], [24, 8], [50, 50], [18, 9]]);
    const tot = c1 * c2 / (c1 + c2);
    return EX({ prompt: `Dois capacitores em série: ${c1} µF e ${c2} µF. Qual é a capacitância total, em µF?`,
      answer: tot, unit: 'µF', altUnits: { 'uf': 1 },
      steps: [idea, `Em série o balde efetivo encolhe: produto sobre soma, como resistor em paralelo.`,
        `Ctotal = (${c1} × ${c2}) ÷ (${c1} + ${c2}) = ${fmt(tot, 2)} µF.`,
        `Sanidade: ${fmt(tot, 2)} µF é menor que ${Math.min(c1, c2)} µF, o menor deles. Em série, sempre.`],
      hint: 'Produto sobre soma: (C1 × C2) ÷ (C1 + C2).',
      traps: [{ value: c1 + c2, msg: 'Você somou direto — isso é capacitor em paralelo. Em série é produto sobre soma.' }] }); }
  if (kind === 2) { const R = pick(r, [1000, 2000, 5000, 10000, 20000, 47000, 100000]); const C = pick(r, [10, 22, 47, 100, 220, 470, 1000]);
    const tau = R * C / 1e6;
    return EX({ prompt: `Um resistor de ${fmt(R)} Ω carrega um capacitor de ${C} µF. Qual é a constante de tempo τ = R × C, em segundos?`,
      answer: tau, unit: 's', altUnits: { 'ms': 0.001 }, tol: 0.02,
      steps: [idea, `Primeiro converta o capacitor para farads: ${C} µF = ${C} × 10⁻⁶ F.`,
        `τ = R × C = ${fmt(R)} × ${C} × 10⁻⁶ = ${fmt(tau, 3)} s.`,
        `Em ${fmt(tau, 3)} s o capacitor chega a uns 63% da tensão final; em 5τ = ${fmt(5 * tau, 2)} s, praticamente cheio.`],
      hint: 'Multiplique R por C em farads (µF × 10⁻⁶).',
      traps: [{ value: R * C, msg: 'Faltou converter µF para farads: multiplique por 10⁻⁶.' }] }); }
  if (kind === 3) { const tau = pick(r, [0.1, 0.2, 0.5, 1, 2, 2.5, 5]);
    return EX({ prompt: `Um circuito RC tem constante de tempo τ = ${fmt(tau, 1)} s. Em quanto tempo o capacitor fica praticamente carregado (5 constantes de tempo), em segundos?`,
      answer: 5 * tau, unit: 's', altUnits: { 'ms': 0.001 },
      steps: [idea, `Cada τ fecha 63% do caminho que falta — nunca chega a 100% de uma vez, vai chegando cada vez mais devagar.`,
        `A regra prática: 5τ = 5 × ${fmt(tau, 1)} = ${fmt(5 * tau, 1)} s, e aí está acima de 99% — cheio para qualquer uso de hangar.`,
        `Um τ só (${fmt(tau, 1)} s) é 63%, não "carregado".`],
      hint: 'Multiplique τ por 5.',
      traps: [{ value: tau, msg: 'Um τ é só 63% da carga. Praticamente cheio é 5τ.' }] }); }
  const tau = pick(r, [0.1, 0.22, 0.47, 1, 2.2, 4.7]); const R = pick(r, [1000, 10000, 100000]);
  const C = tau / R * 1e6;
  return EX({ prompt: `Você quer uma constante de tempo de ${fmt(tau, 2)} s usando um resistor de ${fmt(R)} Ω. Que capacitor precisa, em µF?`,
    answer: C, unit: 'µF', altUnits: { 'uf': 1 }, tol: 0.02,
    steps: [idea, `τ = R × C, então isole o C: C = τ ÷ R.`,
      `C = ${fmt(tau, 2)} ÷ ${fmt(R)} = ${fmt(tau / R, 8)} F. Em microfarads, multiplique por 10⁶: ${fmt(C)} µF.`,
      `Conferindo: ${fmt(R)} Ω × ${fmt(C)} µF = ${fmt(tau, 2)} s. Fecha.`],
    hint: 'C = τ ÷ R, e converta farads para µF (× 10⁶).',
    traps: [{ value: tau * R, msg: 'Você multiplicou. Para achar C, divida τ por R.' }] });
}

/* ---------- folha 54: AC — período, frequência, pico/RMS/médio ---------- */
function gen54(r, i) {
  const idea = `A corrente alternada é uma onda que vai e volta, como empurrar um balanço. Frequência (f, em hertz) é quantas voltas completas por segundo; período (T) é o tempo de uma volta só — um é o inverso do outro: f = 1/T. A tensão da onda sobe até um pico e desce; o número que o multímetro mostra e que faz trabalho de verdade é o RMS, menor que o pico: Vrms = Vpico ÷ √2 (√2 ≈ 1,414). Quando dizem "115 V AC", é RMS — o pico é bem maior.`;
  const kind = i % 5;
  if (kind === 0) { const f = pick(r, [50, 60, 100, 200, 400, 800, 1000]);
    return EX({ prompt: `Um gerador de avião trabalha a ${f} Hz. Qual é o período de cada ciclo, em milissegundos (ms)?`,
      answer: 1000 / f, unit: 'ms', altUnits: { 's': 1000 }, tol: 0.02,
      steps: [idea, `Período é o tempo de uma volta: T = 1 ÷ f.`,
        `T = 1 ÷ ${f} = ${fmt(1 / f, 5)} s = ${fmt(1000 / f, 2)} ms.`,
        `Frequência alta, volta rápida: a 400 Hz cada ciclo dura só 2,5 ms.`],
      hint: 'T = 1 ÷ f; converta segundos para ms (× 1000).',
      traps: [{ value: f, msg: 'Isso é a frequência. Período é o inverso: 1 dividido pela frequência.' }] }); }
  if (kind === 1) { const Tms = pick(r, [2.5, 5, 10, 16.7, 20, 25, 50]);
    return EX({ prompt: `Uma onda AC completa cada ciclo em ${fmt(Tms, 1)} ms. Qual é a frequência, em Hz?`,
      answer: 1000 / Tms, unit: 'Hz', tol: 0.02,
      steps: [idea, `Frequência é quantas voltas cabem num segundo: f = 1 ÷ T, com T em segundos.`,
        `${fmt(Tms, 1)} ms = ${fmt(Tms / 1000, 4)} s. f = 1 ÷ ${fmt(Tms / 1000, 4)} = ${fmt(1000 / Tms, 1)} Hz.`,
        `Atalho com ms: f = 1000 ÷ T(ms).`],
      hint: 'f = 1000 ÷ período em ms.',
      traps: [{ value: Tms, msg: 'Isso é o período. Frequência é o inverso dele.' }] }); }
  if (kind === 2) { const vrms = pick(r, [28, 115, 120, 230, 240]); const vp = vrms * Math.SQRT2;
    return EX({ prompt: `A rede AC é de ${vrms} V RMS. Qual é a tensão de pico da onda, em volts? (√2 ≈ 1,414)`,
      answer: vp, unit: 'V', tol: 0.02,
      steps: [idea, `O RMS é o valor "que trabalha"; o pico é o topo da onda, maior.`,
        `Vpico = Vrms × √2 = ${vrms} × 1,414 = ${fmt(vp, 1)} V.`,
        `É esse pico que o isolamento e os capacitores têm que aguentar — não os ${vrms} V do nome.`],
      hint: 'Multiplique o RMS por 1,414.',
      traps: [{ value: vrms / Math.SQRT2, msg: 'Você dividiu. O pico é maior que o RMS: multiplique por √2.' }] }); }
  if (kind === 3) { const vp = pick(r, [40, 100, 162.6, 200, 325, 400]); const vrms = vp / Math.SQRT2;
    return EX({ prompt: `No osciloscópio, a onda AC chega a ${fmt(vp, 1)} V de pico. Qual é o valor RMS, em volts? (√2 ≈ 1,414)`,
      answer: vrms, unit: 'V', tol: 0.02,
      steps: [idea, `O pico é o topo; o RMS, que faz o trabalho e que o multímetro mostra, é menor.`,
        `Vrms = Vpico ÷ √2 = ${fmt(vp, 1)} ÷ 1,414 = ${fmt(vrms, 1)} V.`,
        `Um resistor ligado nessa onda esquenta como se fossem ${fmt(vrms, 1)} V DC constantes.`],
      hint: 'Divida o pico por 1,414.',
      traps: [{ value: vp * Math.SQRT2, msg: 'Você multiplicou. RMS é menor que o pico: divida por √2.' }] }); }
  const vp = pick(r, [50, 100, 162.6, 200, 325]); const sub = ri(r, 0, 1);
  if (sub === 0) return EX({ prompt: `Uma onda AC tem pico de ${fmt(vp, 1)} V. Qual é a tensão pico-a-pico (do topo positivo ao fundo negativo), em volts?`,
    answer: 2 * vp, unit: 'V',
    steps: [idea, `A onda sobe até +${fmt(vp, 1)} V e desce até −${fmt(vp, 1)} V.`,
      `Pico-a-pico é a altura inteira: ${fmt(vp, 1)} + ${fmt(vp, 1)} = ${fmt(2 * vp, 1)} V.`,
      `No osciloscópio é o que você mede de ponta a ponta da onda.`],
    hint: 'Dobre o pico.',
    traps: [{ value: vp / Math.SQRT2, msg: 'Isso é o RMS. Pico-a-pico é o dobro do pico.' }] });
  return EX({ prompt: `Uma onda AC senoidal tem pico de ${fmt(vp, 1)} V. Qual é o valor médio (de meio ciclo), em volts? Use Vmédio = 0,637 × Vpico.`,
    answer: 0.637 * vp, unit: 'V', tol: 0.02,
    steps: [idea, `O valor médio é a "altura média" da metade positiva da onda — menor que o pico, e um pouco menor que o RMS.`,
      `Vmédio = 0,637 × ${fmt(vp, 1)} = ${fmt(0.637 * vp, 1)} V.`,
      `Não confunda: médio (0,637 × pico) serve para retificadores; RMS (0,707 × pico) é o que faz trabalho.`],
    hint: 'Multiplique o pico por 0,637.',
    traps: [{ value: vp / Math.SQRT2, msg: 'Isso é o RMS (0,707 × pico). O médio é 0,637 × pico.' }] });
}

/* ---------- folha 55: reatância e impedância ---------- */
function gen55(r, i) {
  const idea = `Em AC, bobina e capacitor também "apertam" a passagem, mas de um jeito que depende da frequência: é a reatância (X, em ohms). Bobina (indutor) aperta mais quando a frequência sobe: XL = 2πfL. Capacitor aperta menos quando a frequência sobe: XC = 1 ÷ (2πfC). Resistência e reatância não se somam direto — elas formam os lados de um triângulo retângulo, e a oposição total, a impedância Z, é a hipotenusa: Z = √(R² + X²). É Pitágoras outra vez.`;
  const kind = i % 5;
  if (kind === 0) { const f = pick(r, [50, 60, 400]); const Lmh = pick(r, [1, 2, 5, 10, 20, 50, 100]);
    const XL = 2 * Math.PI * f * Lmh / 1000;
    return EX({ prompt: `Uma bobina de ${Lmh} mH num circuito AC de ${f} Hz. Qual é a reatância indutiva XL = 2πfL, em Ω? (π ≈ 3,14)`,
      answer: XL, unit: 'Ω', altUnits: OHM, tol: 0.02,
      steps: [idea, `Converta a bobina para henrys: ${Lmh} mH = ${fmt(Lmh / 1000, 3)} H.`,
        `XL = 2 × 3,14 × ${f} × ${fmt(Lmh / 1000, 3)} = ${fmt(XL, 2)} Ω.`,
        `Frequência maior ou bobina maior: mais aperto. Em DC (f = 0), a bobina ideal não aperta nada.`],
      hint: 'XL = 2 × π × f × L, com L em henrys.',
      traps: [{ value: 2 * Math.PI * f * Lmh, msg: 'Faltou converter mH para H (÷ 1000).' }] }); }
  if (kind === 1) { const f = pick(r, [50, 60, 400]); const C = pick(r, [1, 2.2, 4.7, 10, 22, 47, 100]);
    const XC = 1 / (2 * Math.PI * f * C * 1e-6);
    return EX({ prompt: `Um capacitor de ${fmt(C, 1)} µF num circuito AC de ${f} Hz. Qual é a reatância capacitiva XC = 1 ÷ (2πfC), em Ω? (π ≈ 3,14)`,
      answer: XC, unit: 'Ω', altUnits: OHM, tol: 0.02,
      steps: [idea, `Converta o capacitor para farads: ${fmt(C, 1)} µF = ${fmt(C, 1)} × 10⁻⁶ F.`,
        `XC = 1 ÷ (2 × 3,14 × ${f} × ${fmt(C, 1)} × 10⁻⁶) = ${fmt(XC, 1)} Ω.`,
        `Capacitor maior ou frequência maior: menos aperto. Em DC o capacitor bloqueia de vez (XC infinito).`],
      hint: 'XC = 1 ÷ (2 × π × f × C), com C em farads.',
      traps: [{ value: 2 * Math.PI * f * C * 1e-6, msg: 'Você calculou o denominador. XC é 1 dividido por ele.' }] }); }
  if (kind === 2) { const k = pick(r, [1, 2, 3, 4, 5, 10, 20]); const R = 3 * k, X = 4 * k, Z = 5 * k;
    return EX({ prompt: `Um circuito AC tem resistência R = ${R} Ω e reatância X = ${X} Ω. Qual é a impedância total Z, em Ω?`,
      answer: Z, unit: 'Ω', altUnits: OHM,
      steps: [idea, `R e X são os catetos de um triângulo retângulo; Z é a hipotenusa.`,
        `Z = √(R² + X²) = √(${R}² + ${X}²) = √(${R * R} + ${X * X}) = √${R * R + X * X} = ${Z} Ω.`,
        `Repare: ${Z} é menos que ${R} + ${X} = ${R + X}. Resistência e reatância não se somam direto — somam-se "em triângulo".`],
      hint: 'Pitágoras: Z = √(R² + X²).',
      traps: [{ value: R + X, msg: 'Você somou direto. R e X formam um triângulo: Z é a hipotenusa, √(R² + X²).' }] }); }
  if (kind === 3) { const k = pick(r, [1, 2, 3, 4, 5, 10]); const R = 3 * k, X = 4 * k, Z = 5 * k;
    const V = pick(r, [28, 115, 120, 230]);
    return EX({ prompt: `Circuito AC com R = ${R} Ω e X = ${X} Ω, ligado a ${V} V RMS. Que corrente passa?`,
      answer: V / Z, unit: 'A', altUnits: MA, tol: 0.02,
      steps: [idea, `Primeiro a oposição total: Z = √(${R}² + ${X}²) = ${Z} Ω.`,
        `Lei de Ohm em AC: I = V ÷ Z = ${V} ÷ ${Z} = ${fmt(V / Z, 2)} A.`,
        `É a mesma lei de sempre — só troca R por Z quando há reatância.`],
      hint: 'Ache Z por Pitágoras e divida a tensão por ela.',
      traps: [{ value: V / (R + X), msg: 'Você somou R + X direto. Primeiro Z = √(R² + X²), depois I = V ÷ Z.' }] }); }
  const k = pick(r, [2, 3, 4, 5, 10, 20]); const R = 3 * k, X = 4 * k, Z = 5 * k;
  return EX({ prompt: `Um circuito AC tem impedância Z = ${Z} Ω e resistência R = ${R} Ω. Qual é a reatância X, em Ω?`,
    answer: X, unit: 'Ω', altUnits: OHM,
    steps: [idea, `No triângulo, Z é a hipotenusa e R um cateto. O outro cateto sai por Pitágoras ao contrário.`,
      `X = √(Z² − R²) = √(${Z}² − ${R}²) = √(${Z * Z} − ${R * R}) = √${Z * Z - R * R} = ${X} Ω.`,
      `Hipotenusa menos cateto: subtrai-se dentro da raiz, nunca fora.`],
    hint: 'X = √(Z² − R²).',
    traps: [{ value: Z - R, msg: 'Você subtraiu direto. É Pitágoras: subtraia os quadrados e tire a raiz.' }] });
}

/* ---------- folha 56: fase e fator de potência ---------- */
function gen56(r, i) {
  const idea = `Numa carga com bobina (motor, por exemplo), a corrente atrasa em relação à tensão — como empurrar um balanço fora do ritmo: parte do empurrão vai e volta sem fazer trabalho. O fator de potência (cos φ) diz que fração da potência aparente (S = V × I, em VA) vira trabalho de verdade (P, em W): P = V × I × cos φ. Fator 1,0 é ritmo perfeito; 0,8 quer dizer que só 80% do que o gerador entrega vira trabalho — o resto fica indo e voltando pelos fios, esquentando-os à toa.`;
  const kind = i % 5;
  if (kind === 0) { const V = pick(r, [115, 120, 230, 240]); const I = pick(r, [5, 10, 15, 20, 30]); const pf = pick(r, [0.7, 0.75, 0.8, 0.85, 0.9, 0.95]);
    return EX({ prompt: `Um motor em ${V} V puxa ${I} A com fator de potência ${fmt(pf, 2)}. Qual é a potência verdadeira, em W?`,
      answer: V * I * pf, unit: 'W', altUnits: { 'kw': 1000 }, tol: 0.02,
      steps: [idea, `Potência aparente: S = ${V} × ${I} = ${fmt(V * I)} VA — é o que os fios e o gerador "sentem".`,
        `A que vira trabalho: P = S × cos φ = ${fmt(V * I)} × ${fmt(pf, 2)} = ${fmt(V * I * pf)} W.`,
        `A diferença não sumiu: fica indo e voltando entre gerador e motor.`],
      hint: 'P = V × I × fator de potência.',
      traps: [{ value: V * I, msg: 'Isso é a potência aparente (VA). A verdadeira multiplica ainda pelo fator de potência.' }] }); }
  if (kind === 1) { const V = pick(r, [115, 120, 230]); const I = pick(r, [10, 20, 25, 40, 50]);
    return EX({ prompt: `Uma carga AC em ${V} V puxa ${I} A. Qual é a potência aparente, em VA?`,
      answer: V * I, unit: 'VA', altUnits: { 'kva': 1000 },
      steps: [idea, `Potência aparente é simplesmente tensão vezes corrente, sem desconto de ritmo.`,
        `S = ${V} × ${I} = ${fmt(V * I)} VA.`,
        `É por VA (ou kVA) que se dimensiona gerador e transformador: eles têm que aguentar a corrente toda, trabalhe ela ou não.`],
      hint: 'S = V × I, em VA.',
      traps: [{ value: V / I, msg: 'Você dividiu — isso daria a impedância. Aparente é V vezes I.' }] }); }
  if (kind === 2) { const k = pick(r, [100, 200, 250, 500, 1000]); const P = 3 * k, Q = 4 * k, S = 5 * k;
    return EX({ prompt: `Uma carga consome potência verdadeira P = ${fmt(P)} W e potência reativa Q = ${fmt(Q)} var. Qual é a potência aparente S, em VA?`,
      answer: S, unit: 'VA', altUnits: { 'kva': 1000 },
      steps: [idea, `P e Q também formam um triângulo retângulo: P num cateto, Q no outro, S na hipotenusa.`,
        `S = √(P² + Q²) = √(${fmt(P)}² + ${fmt(Q)}²) = ${fmt(S)} VA.`,
        `E o fator de potência dessa carga é P ÷ S = ${fmt(P)} ÷ ${fmt(S)} = 0,6 — ritmo bem fora do compasso.`],
      hint: 'Pitágoras outra vez: S = √(P² + Q²).',
      traps: [{ value: P + Q, msg: 'Você somou direto. P e Q somam-se em triângulo: S = √(P² + Q²).' }] }); }
  if (kind === 3) { const k = pick(r, [2, 4, 5, 10, 20]); const R = 3 * k, Z = 5 * k;
    return EX({ prompt: `Um circuito AC tem R = ${R} Ω e impedância Z = ${Z} Ω. Qual é o fator de potência (cos φ = R ÷ Z)?`,
      answer: R / Z, unit: '', tol: 0.02, absTol: 0.005,
      steps: [idea, `No triângulo R-X-Z, o cosseno do ângulo de fase é o cateto R dividido pela hipotenusa Z.`,
        `cos φ = ${R} ÷ ${Z} = ${fmt(R / Z, 2)}.`,
        `Ou seja: ${fmt(R / Z * 100)}% da potência aparente vira trabalho. Quanto mais perto de 1, melhor o ritmo.`],
      hint: 'Divida R por Z.',
      traps: [{ value: Z / R, msg: 'Você inverteu. Fator de potência é R ÷ Z — e nunca passa de 1.' }] }); }
  const P = pick(r, [920, 1150, 1840, 2300, 4600]); const V = pick(r, [115, 230]); const pf = pick(r, [0.8, 0.9, 1]);
  const I = P / (V * pf);
  return EX({ prompt: `Um motor precisa de ${fmt(P)} W de potência verdadeira, em ${V} V, com fator de potência ${fmt(pf, 1)}. Que corrente ele puxa?`,
    answer: I, unit: 'A', altUnits: MA, tol: 0.02,
    steps: [idea, `P = V × I × cos φ. Isole a corrente: I = P ÷ (V × cos φ).`,
      `I = ${fmt(P)} ÷ (${V} × ${fmt(pf, 1)}) = ${fmt(P)} ÷ ${fmt(V * pf, 1)} = ${fmt(I, 2)} A.`,
      `Fator de potência baixo cobra corrente extra para o mesmo trabalho — fio e gerador pagam a conta.`],
    hint: 'I = P ÷ (V × fator de potência).',
    traps: [{ value: P / V, msg: 'Você esqueceu o fator de potência no denominador. Com ritmo fora do compasso, a corrente é maior.' }] });
}

/* ---------- folha 57: transformador e trifásico ---------- */
function gen57(r, i) {
  const idea = `Transformador é uma gangorra de tensão e corrente: o que ele ganha em tensão de um lado, perde em corrente do outro — a potência (quase) se conserva. A razão é a das espiras: Vs ÷ Vp = Ns ÷ Np. Mais espiras no secundário, tensão maior e corrente menor; menos espiras, tensão menor e corrente maior. Como uma caixa de câmbio: força e velocidade trocam entre si. No trifásico, a tensão entre duas fases (linha) é √3 vezes a tensão de uma fase para o neutro: VL = √3 × Vfase (√3 ≈ 1,732).`;
  const kind = i % 6;
  if (kind === 0) { const ratio = pick(r, [2, 4, 5, 10]); const Vs = pick(r, [12, 24, 28, 115]); const Vp = Vs * ratio;
    return EX({ prompt: `Um transformador abaixador tem razão de espiras ${ratio}:1 (primário:secundário) e recebe ${Vp} V no primário. Qual é a tensão no secundário?`,
      answer: Vs, unit: 'V',
      steps: [idea, `Razão ${ratio}:1 quer dizer: para cada ${ratio} voltas no primário, 1 no secundário — a tensão cai na mesma proporção.`,
        `Vs = Vp ÷ ${ratio} = ${Vp} ÷ ${ratio} = ${Vs} V.`,
        `Em troca, o secundário pode entregar ${ratio} vezes mais corrente que o primário puxa.`],
      hint: 'Divida a tensão do primário pela razão.',
      traps: [{ value: Vp * ratio, msg: 'Você multiplicou. Transformador abaixador divide a tensão pela razão de espiras.' }] }); }
  if (kind === 1) { const ratio = pick(r, [2, 4, 5, 10]); const Vp = pick(r, [12, 24, 28, 115]);
    return EX({ prompt: `Um transformador elevador tem razão de espiras 1:${ratio} (primário:secundário) e recebe ${Vp} V no primário. Qual é a tensão no secundário?`,
      answer: Vp * ratio, unit: 'V',
      steps: [idea, `O secundário tem ${ratio} vezes mais espiras que o primário — a tensão sobe na mesma proporção.`,
        `Vs = Vp × ${ratio} = ${Vp} × ${ratio} = ${fmt(Vp * ratio)} V.`,
        `Mas a corrente disponível no secundário cai ${ratio} vezes: tensão e corrente trocam, potência se conserva.`],
      hint: 'Multiplique a tensão do primário pela razão.',
      traps: [{ value: Vp / ratio, msg: 'Você dividiu. Elevador multiplica a tensão — quem divide é a corrente.' }] }); }
  if (kind === 2) { const ratio = pick(r, [2, 4, 5, 10]); const Is = pick(r, [2, 4, 5, 10, 20]);
    return EX({ prompt: `Transformador abaixador ${ratio}:1. O secundário entrega ${Is} A à carga. Que corrente o primário puxa da rede (transformador ideal, sem perdas)?`,
      answer: Is / ratio, unit: 'A', altUnits: MA,
      steps: [idea, `A potência se conserva: o que sai em tensão × corrente é o que entra. Se a tensão caiu ${ratio} vezes, a corrente do primário é ${ratio} vezes menor que a do secundário.`,
        `Ip = Is ÷ ${ratio} = ${Is} ÷ ${ratio} = ${fmt(Is / ratio, 2)} A.`,
        `É a gangorra: lado de tensão alta, corrente baixa; lado de tensão baixa, corrente alta.`],
      hint: 'Divida a corrente do secundário pela razão.',
      traps: [{ value: Is * ratio, msg: 'Você multiplicou. No primário (tensão maior) a corrente é menor: divida pela razão.' }] }); }
  if (kind === 3) { const Pin = pick(r, [100, 200, 500, 1000, 2000]); const eff = pick(r, [80, 85, 90, 95, 98]);
    return EX({ prompt: `Um transformador recebe ${fmt(Pin)} W no primário e tem eficiência de ${eff}%. Quanta potência ele entrega no secundário, em W?`,
      answer: Pin * eff / 100, unit: 'W', altUnits: { 'kw': 1000 },
      steps: [idea, `Nenhum transformador real é perfeito: um pedaço vira calor no núcleo e nos enrolamentos.`,
        `Psaída = ${fmt(Pin)} × ${eff}% = ${fmt(Pin)} × ${fmt(eff / 100, 2)} = ${fmt(Pin * eff / 100)} W.`,
        `Perderam-se ${fmt(Pin - Pin * eff / 100)} W em calor — é o zumbido quente do transformador trabalhando.`],
      hint: 'Multiplique a potência de entrada pela eficiência.',
      traps: [{ value: Pin, msg: 'Isso seria eficiência de 100%. Multiplique pela eficiência dada.' }] }); }
  if (kind === 4) { const Vf = pick(r, [115, 120, 230, 240]);
    return EX({ prompt: `Num sistema trifásico, a tensão de fase (fase-neutro) é ${Vf} V. Qual é a tensão de linha (entre duas fases), em volts? (√3 ≈ 1,732)`,
      answer: Vf * Math.sqrt(3), unit: 'V', tol: 0.02,
      steps: [idea, `As três fases estão defasadas como três empurrões em ritmos diferentes; entre duas delas a diferença é maior que cada uma sozinha.`,
        `VL = √3 × Vfase = 1,732 × ${Vf} = ${fmt(Vf * Math.sqrt(3), 1)} V.`,
        `Não é o dobro: as fases não estão em oposição total, estão a 120° uma da outra — daí o √3.`],
      hint: 'Multiplique a tensão de fase por 1,732.',
      traps: [{ value: 2 * Vf, msg: 'Você dobrou. Entre fases é √3 vezes (≈1,732), não 2 vezes.' }] }); }
  const VL = pick(r, [200, 208, 400, 415, 480]);
  return EX({ prompt: `Num sistema trifásico, a tensão de linha é ${VL} V. Qual é a tensão de fase (fase-neutro), em volts? (√3 ≈ 1,732)`,
    answer: VL / Math.sqrt(3), unit: 'V', tol: 0.02,
    steps: [idea, `A tensão de linha é √3 vezes a de fase; para voltar, divida.`,
      `Vfase = VL ÷ √3 = ${VL} ÷ 1,732 = ${fmt(VL / Math.sqrt(3), 1)} V.`,
      `É essa tensão menor que alimenta as cargas ligadas entre fase e neutro.`],
    hint: 'Divida a tensão de linha por 1,732.',
    traps: [{ value: VL * Math.sqrt(3), msg: 'Você multiplicou. A fase é menor que a linha: divida por √3.' }] });
}

/* ---------- folha 58: binário, octal, hex, bits ---------- */
function gen58(r, i) {
  const idea = `O computador só conhece dois estados: ligado e desligado — 1 e 0. É o sistema binário. Cada posição vale o dobro da anterior, da direita para a esquerda: 1, 2, 4, 8, 16, 32, 64, 128… Para ler um número binário, some os valores das posições que têm 1. Um algarismo binário é um bit; 8 bits fazem um byte. Octal (base 8) e hexadecimal (base 16, com letras A–F valendo 10–15) são só jeitos curtos de escrever grupos de bits.`;
  const kind = i % 6;
  if (kind === 0) { const n = ri(r, 3, 255); const bin = n.toString(2);
    const parts = bin.split('').map((b, k) => b === '1' ? 2 ** (bin.length - 1 - k) : null).filter(x => x != null);
    return EX({ prompt: `O número binário ${bin} vale quanto em decimal?`,
      answer: n, unit: '', tol: 0, absTol: 0,
      steps: [idea, `Escreva o valor de cada posição, da direita para a esquerda: ${bin.split('').map((_, k) => 2 ** (bin.length - 1 - k)).join(', ')}.`,
        `Some só as posições com 1: ${parts.join(' + ')} = ${n}.`,
        `É assim que o avião lê palavras digitais: cada bit ligado soma o seu valor.`],
      hint: 'Some os valores (1, 2, 4, 8…) das posições com 1.',
      traps: [{ value: parseInt(bin, 10), msg: 'Você leu o binário como se fosse decimal. Cada posição vale uma potência de 2: some as que têm 1.' }] }); }
  if (kind === 1) { const n = ri(r, 3, 127); const bin = n.toString(2);
    const parts = bin.split('').map((b, k) => b === '1' ? 2 ** (bin.length - 1 - k) : null).filter(x => x != null);
    return EX({ prompt: `Escreva o número decimal ${n} em binário. (Digite só os algarismos 0 e 1, por exemplo 1010.)`,
      answer: parseInt(bin, 10), unit: '', tol: 0, absTol: 0,
      steps: [idea, `Quebre o ${n} em potências de 2: ${n} = ${parts.join(' + ')}.`,
        `Marque 1 nas posições ${parts.join(', ')} e 0 nas outras, da maior para a menor: ${bin}.`,
        `Confira somando de volta as posições com 1: dá ${n}.`],
      hint: 'Quebre o número em 64+32+16+8+4+2+1 e marque 1 onde usar.',
      traps: [{ value: n, msg: 'Isso é o decimal de novo. Em binário só entram algarismos 0 e 1, nas posições 1, 2, 4, 8…' }] }); }
  if (kind === 2) { const n = ri(r, 16, 255); const hex = n.toString(16).toUpperCase();
    const hi = Math.floor(n / 16), lo = n % 16;
    const dig = d => d < 10 ? String(d) : 'ABCDEF'[d - 10];
    return EX({ prompt: `O número hexadecimal ${hex} vale quanto em decimal? (A=10, B=11, C=12, D=13, E=14, F=15)`,
      answer: n, unit: '', tol: 0, absTol: 0,
      steps: [idea, `Em hexadecimal cada posição vale 16 vezes a anterior. ${hex}: o primeiro algarismo (${dig(hi)}) vale ${hi} × 16, o segundo (${dig(lo)}) vale ${lo}.`,
        `${hi} × 16 + ${lo} = ${hi * 16} + ${lo} = ${n}.`,
        `Um algarismo hex guarda exatamente 4 bits — por isso o hex é o atalho favorito de quem lê dados digitais.`],
      hint: 'Primeiro algarismo × 16, mais o segundo (A=10 … F=15).',
      traps: [{ value: hi * 10 + lo, msg: 'Você usou base 10. Em hexadecimal a primeira posição vale 16, não 10.' }] }); }
  if (kind === 3) { const n = ri(r, 8, 255); const oct = n.toString(8);
    return EX({ prompt: `Escreva o número decimal ${n} em octal (base 8). (Digite só os algarismos.)`,
      answer: parseInt(oct, 10), unit: '', tol: 0, absTol: 0,
      steps: [idea, `Em octal as posições valem 1, 8, 64… da direita para a esquerda.`,
        `Divida por 8 guardando os restos: ${n} ÷ 8 = ${Math.floor(n / 8)} resto ${n % 8}${n >= 64 ? `; ${Math.floor(n / 8)} ÷ 8 = ${Math.floor(n / 64)} resto ${Math.floor(n / 8) % 8}` : ''}. Lendo os restos de trás para a frente: ${oct}.`,
        `Confira: ${oct.split('').map((d, k) => `${d}×${8 ** (oct.length - 1 - k)}`).join(' + ')} = ${n}.`],
      hint: 'Divida por 8 repetidamente e leia os restos de trás para a frente.',
      traps: [{ value: n, msg: 'Isso é o decimal. Em octal as posições valem 1, 8, 64… — divida por 8 guardando os restos.' }] }); }
  if (kind === 4) { const sub = ri(r, 0, 1);
    if (sub === 0) { const bytes = pick(r, [2, 3, 4, 8, 16, 32, 64, 128, 256, 512, 1024]);
      return EX({ prompt: `Uma palavra digital tem ${bytes} bytes. Quantos bits são?`,
        answer: bytes * 8, unit: 'bits', tol: 0, absTol: 0,
        steps: [idea, `Cada byte é um grupo de 8 bits.`,
          `${bytes} × 8 = ${fmt(bytes * 8)} bits.`,
          `Byte é a "dúzia" dos computadores: conta-se em grupos de 8.`],
        hint: 'Multiplique os bytes por 8.',
        traps: [{ value: bytes, msg: 'Isso é o número de bytes. Cada byte tem 8 bits: multiplique por 8.' }] }); }
    const bits = pick(r, [16, 24, 32, 40, 64, 128, 256, 512, 1024, 2048]);
    return EX({ prompt: `Um barramento de dados transmite ${fmt(bits)} bits. Quantos bytes são?`,
      answer: bits / 8, unit: 'bytes', tol: 0, absTol: 0,
      steps: [idea, `Bits se agrupam de 8 em 8 para formar bytes.`,
        `${fmt(bits)} ÷ 8 = ${fmt(bits / 8)} bytes.`,
        `Se não dividisse exato, sobrariam bits soltos — aqui fecha certinho.`],
      hint: 'Divida os bits por 8.',
      traps: [{ value: bits * 8, msg: 'Você multiplicou. Bytes são grupos de 8 bits: divida por 8.' }] }); }
  const sub = ri(r, 0, 1); const nbits = pick(r, [4, 8, 10, 12, 16]);
  if (sub === 0) return EX({ prompt: `Um conversor analógico-digital de ${nbits} bits distingue quantos níveis diferentes?`,
    answer: 2 ** nbits, unit: 'níveis', tol: 0, absTol: 0,
    steps: [idea, `Cada bit a mais dobra as combinações: 1 bit = 2, 2 bits = 4, 3 bits = 8…`,
      `Com ${nbits} bits: 2^${nbits} = ${fmt(2 ** nbits)} níveis.`,
      `Mais bits, degraus mais finos para medir tensão, temperatura, posição.`],
    hint: 'Níveis = 2 elevado ao número de bits.',
    traps: [{ value: 2 * nbits, msg: 'Você multiplicou. Cada bit dobra: é 2 elevado ao número de bits.' }] });
  return EX({ prompt: `Com ${nbits} bits, qual é o maior número decimal que dá para escrever?`,
    answer: 2 ** nbits - 1, unit: '', tol: 0, absTol: 0,
    steps: [idea, `${nbits} bits fazem 2^${nbits} = ${fmt(2 ** nbits)} combinações.`,
      `Contando a partir do zero, a maior é ${fmt(2 ** nbits)} − 1 = ${fmt(2 ** nbits - 1)} (todos os bits em 1).`,
      `É o famoso 255 do byte: 8 bits, de 0 a 255.`],
    hint: 'Combinações = 2^bits; o maior número é isso menos 1 (começa no zero).',
    traps: [{ value: 2 ** nbits, msg: 'Isso é a quantidade de combinações. Como a contagem começa no 0, o maior número é um a menos.' }] });
}

/* ---------- as folhas ---------- */
export const LEVEL4 = [
  { id: '47', n: 47, level: L, title: 'Lei de Ohm: V = I × R', en: "Ohm's law", tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Calcular tensão, corrente e resistência, achando qualquer um dos três.',
    scenario: 'Circuito de 28 V, carga puxando corrente. A lei de Ohm diz quanto ela resiste, quanta corrente passa e quanta tensão cai.',
    idea: 'Pensa em água numa mangueira. Tensão (V) é a força que empurra. Corrente (I) é quanta água passa. Resistência (R) é o quanto a mangueira é apertada. Empurrão maior, mais água. Aperto maior, menos água.',
    formula: 'V = I × R', method: 'Para achar a resistência, divida V por I. Para achar a corrente, divida V por R. Para achar a tensão, multiplique I por R.', gen: gen47 },
  { id: '48', n: 48, level: L, title: 'Potência e energia elétrica', en: 'Electrical power & energy', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Calcular watts por P = V×I, I²R e V²/R, e energia em Wh (inclusive a guardada na bateria).',
    scenario: 'A lâmpada é de quantos watts? O resistor aguenta o calor? A bateria dura quanto tempo? Tudo isso é potência e energia.',
    idea: 'Potência é o ritmo do trabalho — a força do jato da mangueira: empurrão vezes quanta água passa. Energia é o total no balde: ritmo vezes tempo. Watt é ritmo; watt-hora é total.',
    formula: 'P = V × I = I² × R = V² ÷ R · E = P × t', method: 'Escolha a forma com os dados que você tem. Energia: multiplique watts por horas. Bateria: volts vezes ampère-hora dá watt-hora.', gen: gen48 },
  { id: '49', n: 49, level: L, title: 'Resistências em série', en: 'Resistors in series', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Somar resistências no mesmo caminho, achar a corrente e a tensão que cai em cada resistor — lendo o desenho do circuito.',
    scenario: 'Vários resistores um depois do outro no mesmo fio. A mesma corrente passa por todos; a tensão se reparte entre eles.',
    idea: 'Uma mangueira só, com vários apertos em fila. Cada aperto soma: Rt = R1 + R2 + … A água que passa é a mesma em todos; o empurrão se reparte, maior parte para o maior aperto.',
    formula: 'Rt = R1 + R2 + … · I = V ÷ Rt', method: 'Some todas as resistências. Corrente: tensão dividida pela total. Tensão num resistor: corrente vezes ele.', gen: gen49 },
  { id: '50A', n: 50, level: L, title: 'Paralelo: dois resistores', en: 'Parallel: two resistors', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Calcular a resistência total de dois ramais em paralelo (produto sobre soma) e as correntes — lendo o desenho.',
    scenario: 'Duas cargas ligadas entre os mesmos dois pontos do barramento. Abrir o segundo caminho facilita a passagem: a total cai abaixo do menor resistor.',
    idea: 'Dois caminhos lado a lado entre os mesmos pontos. A tensão é igual nos dois; a corrente se divide. A total é "produto sobre soma" — e tem que ser menor que o menor dos dois.',
    formula: 'Rt = (R1 × R2) ÷ (R1 + R2)', method: 'Multiplique os dois, divida pela soma dos dois. Confira: resultado menor que o menor resistor. Dois iguais em paralelo dão metade.', gen: gen50A },
  { id: '50B', n: 50, level: L, title: 'Paralelo: vários resistores', en: 'Parallel: many resistors', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Somar os inversos (1/R) de vários ramais em paralelo e inverter no fim — lendo o desenho.',
    scenario: 'Três, quatro cargas no mesmo barramento. A conta que soma fácil é a facilidade de cada caminho, não a resistência.',
    idea: 'Cada ramal tem uma facilidade de passagem: 1/R. Some as facilidades de todos e vire o resultado de cabeça para baixo no fim. Esquecer de inverter é o erro clássico.',
    formula: '1/Rt = 1/R1 + 1/R2 + … (inverter no fim!)', method: 'Some 1/R de cada ramal. Depois Rt = 1 dividido por essa soma. Confira: Rt menor que o menor ramal.', gen: gen50B },
  { id: '51', n: 51, level: L, title: 'Série-paralelo misto: redesenhando', en: 'Series-parallel circuits', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Reduzir um circuito misto bloco a bloco, redesenhando a cada passo, até um resistor só — e conferir com Kirchhoff.',
    scenario: 'Um resistor em série com um bloco em paralelo, ou ramos em paralelo com séries dentro. Não se resolve de uma vez: desmonta-se por partes.',
    idea: 'Ache um bloco que é só série ou só paralelo, troque-o por um resistor só (Req), redesenhe o circuito mais simples e repita. Cada redesenho tem um resistor a menos.',
    formula: 'reduzir bloco → redesenhar → repetir', method: 'Bloco paralelo: produto sobre soma. Ramo série: soma. Depois do redesenho, o circuito novo é mais simples. No fim, Kirchhoff confere: correntes do nó e quedas de tensão fecham com a fonte.', gen: gen51 },
  { id: 'EXT-E1', n: 51, level: L, title: 'Queda de tensão no fio', en: 'Voltage drop', tag: 'Extensão · EASA M3 · FAA · TC M/E · ANAC AVI',
    objective: 'Calcular a tensão perdida no fio, a que sobra para a carga, a queda em % e a resistência máxima permitida.',
    scenario: 'A carga fica longe da bateria e chega "fraca". O fio comprido roubou um pedaço da tensão no caminho.',
    idea: 'O fio é um resistor pequeno em série com a carga. A corrente atravessando esse aperto perde empurrão: Vqueda = I × Rfio. Para a carga sobra Vfonte − Vqueda.',
    formula: 'Vqueda = I × Rfio · Vcarga = Vfonte − Vqueda', method: 'Queda: corrente vezes resistência do fio. Carga: fonte menos queda. Em %: queda dividida pela fonte, vezes 100.', gen: genE1 },
  { id: 'EXT-E2', n: 51, level: L, title: 'Resistência do fio e tabela AWG', en: 'Wire resistance & AWG', tag: 'Extensão · EASA M3 · FAA · TC M/E · ANAC AVI',
    objective: 'Usar a tabela AWG (Ω/1000 ft) dada na folha para achar a resistência da corrida, a queda e o comprimento — proporção, sem decorar constante.',
    scenario: 'Escolher a bitola do fio pela distância da corrida e pela corrente da carga. Número AWG maior = fio mais fino = mais ohms.',
    idea: 'Fio mais comprido, mais aperto, em proporção direta: dobrar o comprimento dobra a resistência. A tabela dá ohms por 1000 ft de cada bitola; multiplique pela fração da corrida.',
    formula: 'R = (Ω/1000 ft da tabela) × L ÷ 1000', method: 'Pegue o valor da bitola na tabela dada, multiplique pelo comprimento em ft e divida por 1000. Depois, queda = I × R.', gen: genE2 },
  { id: 'EXT-E3', n: 51, level: L, title: 'Código de cores e tolerância', en: 'Resistor colour code', tag: 'Extensão · EASA M3 · FAA · ANAC AVI',
    objective: 'Ler o valor pelas faixas coloridas, achar a faixa de tolerância (mínimo e máximo) e a wattagem mínima pela regra do dobro.',
    scenario: 'Resistor pequeno não tem número escrito: tem faixas coloridas. E o valor de verdade pode fugir um pouco do escrito — dentro da tolerância, está bom.',
    idea: 'Duas faixas são os algarismos, a terceira diz quantos zeros vêm depois. A última é a tolerância: dourado ±5%, prateado ±10% — uma faixa de valores aceitáveis, não um número exato.',
    formula: 'valor = algarismos × 10^(multiplicador) · faixa = valor × (1 ± tolerância)', method: 'Algarismos da tabela dada, zeros do multiplicador. Mínimo e máximo: valor menos/mais a tolerância em ohms. Wattagem: pelo menos o dobro do dissipado.', gen: genE3 },
  { id: '52', n: 52, level: L, title: 'Células, bateria e resistência interna', en: 'Cells & internal resistance', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Montar conjuntos em série (soma tensão) e paralelo (soma capacidade) e calcular a tensão terminal sob carga.',
    scenario: 'Bateria de 24 V feita de células de 2 V; tensão que cai na partida por causa da resistência interna. Série e paralelo outra vez, agora nas fontes.',
    idea: 'Células em série: empurrões somam, tanque fica o de uma. Em paralelo: empurrão fica, tanques somam. E dentro de toda bateria há um aperto escondido que rouba tensão sob carga.',
    formula: 'série: V soma, Ah fica · paralelo: Ah soma, V fica · Vterminal = E − I × r', method: 'Série: multiplique a tensão pelo número de células. Paralelo: some os Ah. Sob carga: subtraia I × r da força eletromotriz.', gen: gen52 },
  { id: '53', n: 53, level: L, title: 'Capacitores e constante de tempo RC', en: 'Capacitors & RC time constant', tag: 'EASA M3 (B) · ANAC · FAA conceito',
    objective: 'Capacitores em paralelo (somam) e série (produto sobre soma) — o contrário dos resistores — e a constante de tempo τ = R×C.',
    scenario: 'Filtro, temporizador, fonte que segura a tensão: capacitor carregando através de resistor tem um ritmo próprio.',
    idea: 'Capacitor é um baldinho de carga. Em paralelo os baldes somam; em série o balde efetivo encolhe. O ritmo de carga é τ = R × C: em 1τ, 63%; em 5τ, praticamente cheio.',
    formula: 'paralelo: C soma · série: produto sobre soma · τ = R × C', method: 'Paralelo some direto. Série: (C1×C2)÷(C1+C2). τ: R vezes C em farads (µF × 10⁻⁶), resultado em segundos.', gen: gen53 },
  { id: '54', n: 54, level: L, title: 'AC: período, frequência, pico e RMS', en: 'AC: period, frequency, peak & RMS', tag: 'EASA M3 · TC E · ANAC AVI · FAA AC',
    objective: 'Converter período ↔ frequência e pico ↔ RMS ↔ médio ↔ pico-a-pico.',
    scenario: 'Gerador de 400 Hz, rede de 115 V RMS. O pico da onda é bem maior que os 115 do nome — e é o pico que o isolamento aguenta.',
    idea: 'A onda vai e volta como um balanço. Frequência é voltas por segundo; período é o tempo de uma volta. RMS é o valor que trabalha; pico é o topo da onda: Vrms = Vpico ÷ √2.',
    formula: 'f = 1/T · Vrms = Vpico ÷ 1,414 · Vmédio = 0,637 × Vpico', method: 'Período e frequência são inversos um do outro. Pico para RMS: divida por 1,414. RMS para pico: multiplique. Pico-a-pico: dobre o pico.', gen: gen54 },
  { id: '55', n: 55, level: L, title: 'Reatância e impedância', en: 'Reactance & impedance', tag: 'EASA M3 B1/B2 · TC E · ANAC AVI · FAA',
    objective: 'Calcular XL = 2πfL, XC = 1/(2πfC) e a impedância Z = √(R²+X²), e a corrente AC com Z.',
    scenario: 'Motor e bobina em AC apertam a passagem de um jeito que depende da frequência. Resistência e reatância somam-se em triângulo, não direto.',
    idea: 'Bobina aperta mais com frequência alta; capacitor, menos. R e X são catetos de um triângulo retângulo e a oposição total Z é a hipotenusa — Pitágoras outra vez.',
    formula: 'XL = 2πfL · XC = 1 ÷ (2πfC) · Z = √(R² + X²) · I = V ÷ Z', method: 'Converta mH→H e µF→F antes. Z por Pitágoras, nunca R+X direto. Corrente: tensão dividida por Z.', gen: gen55 },
  { id: '56', n: 56, level: L, title: 'Fase e fator de potência', en: 'Phase & power factor', tag: 'EASA M3 B1/B2 · TC E',
    objective: 'Potência verdadeira, aparente e reativa, fator de potência cos φ = R/Z e a corrente que ele cobra.',
    scenario: 'O gerador entrega kVA, o motor aproveita kW. A diferença é o ritmo fora do compasso entre tensão e corrente.',
    idea: 'Com bobina, a corrente atrasa: parte da potência vai e volta sem trabalhar. O fator de potência diz a fração que vira trabalho: P = V × I × cos φ. Fator 1 é ritmo perfeito.',
    formula: 'P = V × I × cos φ · S = V × I · S = √(P² + Q²) · cos φ = R ÷ Z', method: 'Aparente: V×I em VA. Verdadeira: aparente vezes o fator. Triângulo de potências: Pitágoras. Corrente: P ÷ (V × cos φ).', gen: gen56 },
  { id: '57', n: 57, level: L, title: 'Transformador e trifásico', en: 'Transformers & three-phase', tag: 'EASA M3 · FAA · TC M/E · ANAC',
    objective: 'Razão de espiras para tensão e corrente, eficiência, e tensão de linha ↔ fase no trifásico.',
    scenario: '115 V virando 28 V, ou o contrário. O transformador troca tensão por corrente como uma caixa de câmbio troca força por velocidade.',
    idea: 'Gangorra: o que ganha em tensão de um lado, perde em corrente do outro; a potência se conserva (menos as perdas). No trifásico, entre fases é √3 vezes a tensão fase-neutro.',
    formula: 'Vs/Vp = Ns/Np · Ip = Is ÷ razão · VL = 1,732 × Vfase', method: 'Abaixador divide a tensão e a corrente do primário é menor. Elevador multiplica a tensão. Eficiência: saída = entrada × %. Trifásico: linha = fase × 1,732.', gen: gen57 },
  { id: '58', n: 58, level: L, title: 'Binário, octal, hex e bits', en: 'Binary, octal, hex & bits', tag: 'EASA M5 · FAA · TC M/E · ANAC curso',
    objective: 'Converter binário ↔ decimal, ler hexadecimal, escrever octal, e contar bits, bytes e níveis de um conversor.',
    scenario: 'Palavras digitais entre caixas do avião (ARINC e afins): o computador só conhece ligado e desligado, 1 e 0.',
    idea: 'Cada posição binária vale o dobro da anterior: 1, 2, 4, 8, 16… Some as posições com 1 para ler. Oito bits fazem um byte; hex e octal são atalhos para grupos de bits.',
    formula: 'posições 1, 2, 4, 8, 16… · 1 byte = 8 bits · níveis = 2^bits', method: 'Binário→decimal: some as posições com 1. Decimal→binário: quebre em potências de 2. Hex: primeiro algarismo × 16 (A=10…F=15). Octal: divida por 8 guardando restos.', gen: gen58 },
];
