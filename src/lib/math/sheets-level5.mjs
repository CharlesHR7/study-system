// Math for Mechanics — Nível 5 · Prova e hangar (18 folhas)
// Currículo 19/dez/2026 sec.4 nível 5 + 9.3 (EXT-Q1) + 9.4 (61/EXT-S) + 9.5 (63A/63B) + 9.6 (59A–60C).
// Regras/dados sempre dados no enunciado; avião/carta fictícios de treino; resposta primeiro (número bonito).
import { pick, ri, fmt, round, ex } from './helpers.mjs';

const LV = 'Nível 5 · Prova e hangar';
const T = (value, msg) => ({ value: round(value, 6), msg });
const F = (n, d = 4) => fmt(n, d);

/* ---------- SVG: avião lateral com régua do datum ---------- */
function planeSVG(markers = []) {
  const x = arm => 50 + (arm + 30) * 2.8; // braço −30..170 in → 50..610 px
  let ticks = '';
  for (let a = -20; a <= 160; a += 10) {
    const major = a % 20 === 0;
    ticks += `<line x1="${x(a)}" y1="168" x2="${x(a)}" y2="${major ? 182 : 176}" stroke="currentColor" stroke-width="1"/>`;
    if (major) ticks += `<text x="${x(a)}" y="196" font-size="11" text-anchor="middle" fill="currentColor">${a}</text>`;
  }
  const marks = markers.map((m, k) => `
    <line x1="${x(m.arm)}" y1="${k % 2 ? 58 : 34}" x2="${x(m.arm)}" y2="168" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>
    <circle cx="${x(m.arm)}" cy="105" r="5" fill="currentColor"/>
    <text x="${x(m.arm)}" y="${k % 2 ? 52 : 28}" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">${m.label}</text>`).join('');
  return `<svg viewBox="0 0 640 210" width="100%" role="img" aria-label="Avião de treino de lado, régua de braços em polegadas a partir do datum (zero)">
  <path d="M70 105 Q75 82 130 78 L430 78 Q540 80 585 55 L600 52 L592 92 Q595 118 560 126 L150 128 Q80 126 70 105 Z" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M300 126 L345 158 L385 158 L350 126 Z" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M560 80 L600 38 L618 38 L598 88 Z" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="150" cy="142" r="11" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="420" cy="142" r="11" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="${x(0)}" y1="20" x2="${x(0)}" y2="182" stroke="currentColor" stroke-width="2.5"/>
  <text x="${x(0)}" y="15" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">DATUM = 0</text>
  <line x1="42" y1="168" x2="618" y2="168" stroke="currentColor" stroke-width="1.5"/>${ticks}
  <text x="618" y="210" font-size="11" text-anchor="end" fill="currentColor">braço (in), positivo para trás →</text>${marks}</svg>`;
}

/* ---------- SVG: chapa dobrada em L ---------- */
function sheetSVG(a, b, extra = '') {
  return `<svg viewBox="0 0 640 240" width="100%" role="img" aria-label="Chapa dobrada em L com pernas cotadas">
  <path d="M150 40 L150 170 Q150 190 170 190 L520 190" fill="none" stroke="currentColor" stroke-width="7"/>
  <path d="M150 40 L150 170 Q150 190 170 190 L520 190" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" transform="translate(0,-9)"/>
  <line x1="110" y1="40" x2="110" y2="190" stroke="currentColor" stroke-width="1"/>
  <line x1="150" y1="222" x2="520" y2="222" stroke="currentColor" stroke-width="1"/>
  <text x="98" y="118" font-size="14" text-anchor="middle" fill="currentColor" transform="rotate(-90 98 118)">${a}</text>
  <text x="335" y="238" font-size="14" text-anchor="middle" fill="currentColor">${b}</text>
  <text x="205" y="150" font-size="13" fill="currentColor">${extra}</text></svg>`;
}

/* ---------- SVG: carta de consumo fictícia (63B), 3 painéis encadeados ---------- */
function panel(x0, title, xs, ys, xLab, fmtX, fmtY) {
  const W = 185, H = 130, y0 = 52;
  const xmin = xs[0], xmax = xs[xs.length - 1], ymin = Math.min(...ys), ymax = Math.max(...ys);
  const px = v => x0 + 34 + (v - xmin) / (xmax - xmin) * (W - 44);
  const py = v => y0 + H - 26 - (v - ymin) / (ymax - ymin || 1) * (H - 44);
  let g = `<text x="${x0 + W / 2}" y="${y0 - 8}" font-size="12.5" font-weight="bold" text-anchor="middle" fill="currentColor">${title}</text>`;
  ys.forEach((v, k) => { g += `<line x1="${px(xmin)}" y1="${py(v)}" x2="${px(xmax)}" y2="${py(v)}" stroke="currentColor" stroke-width="0.5" opacity="0.45"/><text x="${px(xmin) - 4}" y="${py(v) + 4}" font-size="10.5" text-anchor="end" fill="currentColor">${fmtY(v)}</text>`; });
  xs.forEach(v => { g += `<line x1="${px(v)}" y1="${py(ymin)}" x2="${px(v)}" y2="${py(ymax)}" stroke="currentColor" stroke-width="0.5" opacity="0.45"/><text x="${px(v)}" y="${y0 + H - 12}" font-size="10.5" text-anchor="middle" fill="currentColor">${fmtX(v)}</text>`; });
  g += `<polyline points="${xs.map((v, k) => `${px(v)},${py(ys[k])}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  g += xs.map((v, k) => `<circle cx="${px(v)}" cy="${py(ys[k])}" r="3.5" fill="currentColor"/>`).join('');
  g += `<text x="${x0 + W / 2}" y="${y0 + H + 4}" font-size="11" text-anchor="middle" fill="currentColor">${xLab}</text>`;
  return g;
}
function chartSVG() {
  const temps = [-10, 0, 10, 20], alts = [0, 2000, 4000, 6000, 8000, 10000], weights = [900, 1000, 1100, 1200, 1300];
  return `<svg viewBox="0 0 640 262" width="100%" role="img" aria-label="Carta fictícia de consumo: painel 1 temperatura, painel 2 altitude, painel 3 peso">
  <text x="320" y="20" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">CARTA FICTÍCIA DE TREINO — nunca para voo real</text>
  <text x="320" y="38" font-size="11.5" text-anchor="middle" fill="currentColor">fuel flow (L/h) = base do peso + correção da altitude + correção da temperatura</text>
  ${panel(8, '1 · Temperatura → correção', temps, temps.map(t => t / 5), 'desvio ISA (°C)', v => (v > 0 ? '+' : '') + v, v => (v > 0 ? '+' : '') + v)}
  ${panel(222, '2 · Altitude → correção', alts, alts.map(a => (10000 - a) / 1000), 'altitude (×1000 ft)', v => v / 1000, v => '+' + v)}
  ${panel(436, '3 · Peso → base', weights, weights.map(w => 30 + (w - 900) / 50), 'peso (kg)', v => v, v => v)}
  </svg>`;
}

/* ================= 59A datum / braço ================= */
function gen59A(r, i) {
  const item = pick(r, ['bagagem', 'bateria', 'tanque', 'piloto', 'caixa de ferramentas', 'passageiro de trás']);
  const type = i % 4;
  if (type === 0) { // estação − datum = braço (pode ser negativo)
    const datum = pick(r, [0, 10, 20, 50]);
    const arm = pick(r, [-15, -10, -5, 35, 45, 60, 75, 90, 95, 110, 125]);
    const station = datum + arm;
    return ex({ prompt: `Avião fictício de treino. O datum fica na estação ${datum} in da régua do fabricante. O item (${item}) fica na estação ${station} in. Qual é o braço (arm) do item, em polegadas? (braço positivo para trás do datum)`,
      answer: arm, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm, label: item }]),
      steps: ['Pense na gangorra: o datum é o zero da régua. Braço é só a distância do item até esse zero.', `Braço = estação do item − estação do datum = ${station} − ${datum}.`, arm < 0 ? `Deu ${arm} in: o sinal negativo só diz "está à frente do datum". Não é erro.` : `Braço = ${arm} in, para trás do datum.`],
      hint: 'Subtraia a estação do datum da estação do item. Sinal negativo = à frente do zero.',
      traps: [T(station, 'Isso é a estação na régua do fabricante, não o braço. O braço mede-se a partir do datum.'), T(Math.abs(arm), 'Quase: perdeu o sinal. À frente do datum o braço é negativo.')] });
  }
  if (type === 1) { // distância entre dois itens
    const a1 = ri(r, 30, 60, 5), d = ri(r, 25, 70, 5), a2 = a1 + d;
    return ex({ prompt: `No avião fictício, o piloto senta no braço ${a1} in e a bagagem no braço ${a2} in (os dois medidos do mesmo datum). Quantas polegadas separam a bagagem do piloto?`,
      answer: d, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm: a1, label: 'piloto' }, { arm: a2, label: 'bagagem' }]),
      steps: ['Os dois braços nascem do mesmo zero, por isso dá para comparar e subtrair.', `Distância = ${a2} − ${a1}.`, `= ${d} in. A bagagem está ${d} in atrás do piloto.`],
      hint: 'Mesmo zero, mesma régua: subtraia os braços.',
      traps: [T(a1 + a2, 'Somou os braços. Distância entre dois pontos da régua é a diferença.')] });
  }
  if (type === 2) { // estação a partir do braço
    const datum = pick(r, [10, 20, 40, 50]), arm = ri(r, 35, 130, 5), station = datum + arm;
    return ex({ prompt: `O datum do avião fictício fica na estação ${datum} in. O item (${item}) tem braço de ${arm} in. Em que estação da régua do fabricante ele fica?`,
      answer: station, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm, label: item }]),
      steps: ['Braço é a distância a partir do datum; estação é a leitura na régua do fabricante.', `Estação = estação do datum + braço = ${datum} + ${arm}.`, `= ${station} in.`],
      hint: 'Some o braço à estação onde o datum mora.',
      traps: [T(arm - datum, 'Subtraiu ao contrário: o item está atrás do datum, a estação cresce.')] });
  }
  const d = ri(r, 5, 25, 5), front = r() < 0.5, arm = front ? -d : d + 40;
  return ex({ prompt: front
      ? `No desenho do avião fictício, a bateria fica ${d} in à FRENTE do datum. Qual é o braço dela, com sinal, em polegadas?`
      : `No desenho do avião fictício, o item (${item}) fica ${arm} in ATRÁS do datum. Qual é o braço dele, com sinal, em polegadas?`,
    answer: arm, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm, label: front ? 'bateria' : item }]),
    steps: ['Convenção da folha: para trás do datum é positivo; para a frente é negativo.', front ? `À frente do zero, o braço leva sinal menos: −${d} in.` : `Atrás do zero, sinal mais: +${arm} in.`, 'O sinal não é enfeite: é ele que faz a conta do momento puxar para o lado certo.'],
    hint: 'Frente do datum = negativo. Trás = positivo.',
    traps: front ? [T(d, 'Faltou o sinal: à frente do datum o braço é negativo.')] : [T(-arm, 'Sinal trocado: atrás do datum o braço é positivo.')] });
}

/* ================= 59B momento ================= */
function gen59B(r, i) {
  const type = i % 5;
  if (type === 0) {
    const w = ri(r, 20, 300, 10), a = ri(r, 35, 120, 5);
    return ex({ prompt: `Um item de ${w} lb fica no braço ${a} in do avião fictício. Qual é o momento dele, em lb·in?`,
      answer: w * a, unit: 'lb·in', svg: planeSVG([{ arm: a, label: `${w} lb` }]),
      steps: ['Momento é a força de virar a gangorra: peso longe do zero manda mais.', `Momento = peso × braço = ${w} × ${a}.`, `= ${F(w * a, 0)} lb·in.`],
      hint: 'Peso vezes braço. Criança leve na ponta levanta adulto perto do meio.',
      traps: [T(w + a, 'Somou peso com braço. Momento é multiplicação.'), T(round(w / a, 3), 'Dividiu ao contrário: momento = peso × braço.')] });
  }
  if (type === 1) {
    const items = [['piloto', ri(r, 140, 220, 10), ri(r, 35, 45, 1)], ['combustível', ri(r, 100, 300, 20), ri(r, 45, 55, 1)], ['bagagem', ri(r, 20, 100, 10), ri(r, 85, 110, 5)]];
    const tw = items.reduce((s, x) => s + x[1], 0), tm = items.reduce((s, x) => s + x[1] * x[2], 0);
    return ex({ prompt: `Avião fictício carregado: ${items.map(x => `${x[0]} ${x[1]} lb no braço ${x[2]} in`).join('; ')}. Qual é a soma dos momentos dos três, em lb·in?`,
      answer: tm, unit: 'lb·in', svg: planeSVG(items.map(x => ({ arm: x[2], label: x[0] }))),
      steps: ['Cada peso senta num lugar da gangorra e faz o seu momento.', items.map(x => `${x[0]}: ${x[1]} × ${x[2]} = ${F(x[1] * x[2], 0)} lb·in`).join(' · ') + '.', `Some os três momentos: total ${F(tm, 0)} lb·in. (Peso total: ${tw} lb — vai servir na folha do CG.)`],
      hint: 'Um momento de cada vez, depois some. Não some os braços.',
      traps: [T(tw * items.reduce((s, x) => s + x[2], 0), 'Multiplicou peso total pela soma dos braços. Cada peso tem o seu braço.')] });
  }
  if (type === 2) {
    const w = ri(r, 50, 250, 10), a = ri(r, 40, 110, 5), m = w * a;
    return ex({ prompt: `Um item no braço ${a} in faz um momento de ${F(m, 0)} lb·in. Quanto ele pesa, em lb?`,
      answer: w, unit: 'lb',
      steps: ['Momento = peso × braço. Para achar o peso, desfaz-se a multiplicação.', `Peso = momento ÷ braço = ${F(m, 0)} ÷ ${a}.`, `= ${w} lb.`],
      hint: 'Isole o peso: divida o momento pelo braço.',
      traps: [T(m * a, 'Multiplicou outra vez. Isolar é desfazer: dividir.')] });
  }
  if (type === 3) {
    const w = ri(r, 50, 250, 10), a = ri(r, 40, 110, 5), m = w * a;
    return ex({ prompt: `Um item de ${w} lb faz um momento de ${F(m, 0)} lb·in. Qual é o braço dele, em polegadas?`,
      answer: a, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm: a, label: `${w} lb` }]),
      steps: ['Momento = peso × braço.', `Braço = momento ÷ peso = ${F(m, 0)} ÷ ${w}.`, `= ${a} in atrás do datum.`],
      hint: 'Divida o momento pelo peso.',
      traps: [T(round(m / (w * 2), 2), 'Confira a divisão: momento ÷ peso, uma vez só.')] });
  }
  const w1 = ri(r, 100, 200, 10), a1 = ri(r, 35, 50, 1), w2 = ri(r, 40, 120, 10), a2 = ri(r, 85, 115, 5);
  const total = w1 * a1 + w2 * a2;
  return ex({ prompt: `O momento total de dois itens é ${F(total, 0)} lb·in. O primeiro (${w1} lb no braço ${a1} in) já está contado. Qual é o momento do segundo item (${w2} lb no braço ${a2} in), em lb·in?`,
    answer: w2 * a2, unit: 'lb·in',
    steps: [`Momento do primeiro: ${w1} × ${a1} = ${F(w1 * a1, 0)} lb·in.`, `Momento do segundo = total − primeiro = ${F(total, 0)} − ${F(w1 * a1, 0)}.`, `= ${F(w2 * a2, 0)} lb·in. Confira direto: ${w2} × ${a2} = ${F(w2 * a2, 0)}. Bate.`],
    hint: 'Total menos a parte conhecida. Ou direto: peso × braço do segundo.',
    traps: [T(total + w1 * a1, 'Somou em vez de tirar a parte conhecida do total.')] });
}

/* ================= 59C CG ================= */
function gen59C(r, i) {
  const type = i % 4;
  if (type === 0) {
    const cg = ri(r, 38, 52, 1), W = ri(r, 1200, 2400, 100), M = cg * W;
    return ex({ prompt: `Avião fictício carregado: peso total ${W} lb, soma dos momentos ${F(M, 0)} lb·in. Onde fica o CG (centro de gravidade), em polegadas do datum?`,
      answer: cg, unit: 'in', absTol: 0.02, svg: planeSVG([{ arm: cg, label: 'CG' }]),
      steps: ['CG é o ponto onde a gangorra equilibra, como se todo o peso pendurasse num ponto só.', `CG = soma dos momentos ÷ soma dos pesos = ${F(M, 0)} ÷ ${W}.`, `= ${cg} in.`],
      hint: 'Momentos somados divididos pelos pesos somados.',
      traps: [T(round(W / cg, 2), 'Inverteu a divisão: é momento ÷ peso.')] });
  }
  if (type === 1) { // dois itens, CG construído
    const cg = ri(r, 40, 50, 1), w1 = pick(r, [100, 200]), w2 = pick(r, [100, 200, 300]);
    const d1 = pick(r, [6, 9, 12]), a1 = cg - d1, a2 = cg + w1 * d1 / w2;
    return ex({ prompt: `Dois itens no avião fictício: ${w1} lb no braço ${a1} in e ${w2} lb no braço ${F(a2, 1)} in. Onde fica o CG dos dois juntos, em polegadas?`,
      answer: cg, unit: 'in', absTol: 0.02, svg: planeSVG([{ arm: a1, label: `${w1} lb` }, { arm: a2, label: `${w2} lb` }]),
      steps: [`Momentos: ${w1} × ${a1} = ${F(w1 * a1, 0)} e ${w2} × ${F(a2, 1)} = ${F(w2 * a2, 0)} lb·in.`, `CG = (${F(w1 * a1, 0)} + ${F(w2 * a2, 0)}) ÷ (${w1} + ${w2}).`, `= ${cg} in. Repare: o CG fica mais perto do item mais pesado — é média ponderada, não média simples.`],
      hint: 'Some momentos, some pesos, divida. Peso maior puxa o ponto para perto dele.',
      traps: [T(round((a1 + a2) / 2, 2), 'Isso é a média simples dos braços — só valeria com pesos iguais. CG é média ponderada pelo peso.')] });
  }
  if (type === 2) { // três itens com offsets que se anulam
    const cg = ri(r, 40, 48, 1);
    const items = [['avião vazio', 1200, cg - 2], ['piloto', 200, cg - 4], ['combustível + bagagem', 400, cg + 8]];
    const W = 1800, M = items.reduce((s, x) => s + x[1] * x[2], 0);
    return ex({ prompt: `Avião fictício: ${items.map(x => `${x[0]} ${x[1]} lb no braço ${x[2]} in`).join('; ')}. Qual é o CG, em polegadas?`,
      answer: cg, unit: 'in', absTol: 0.02, svg: planeSVG(items.map(x => ({ arm: x[2], label: x[0].split(' ')[0] }))),
      steps: ['Momento de cada um: ' + items.map(x => `${x[1]} × ${x[2]} = ${F(x[1] * x[2], 0)}`).join(' · ') + '.', `Soma dos momentos ${F(M, 0)} lb·in; soma dos pesos ${W} lb.`, `CG = ${F(M, 0)} ÷ ${W} = ${cg} in.`],
      hint: 'Três momentos, três pesos, uma divisão no fim.',
      traps: [T(round(items.reduce((s, x) => s + x[2], 0) / 3, 2), 'Média simples dos braços não serve: o avião vazio pesa muito mais e puxa o CG para perto dele.')] });
  }
  const cg = ri(r, 39, 51, 1), W = ri(r, 1400, 2600, 100), M = cg * W;
  return ex({ prompt: `Para o CG do avião fictício ficar em ${cg} in com peso total de ${W} lb, qual tem de ser a soma dos momentos, em lb·in?`,
    answer: M, unit: 'lb·in',
    steps: ['CG = momentos ÷ pesos. Virando a fórmula: momentos = CG × pesos.', `Momentos = ${cg} × ${W}.`, `= ${F(M, 0)} lb·in.`],
    hint: 'Desfaça a divisão multiplicando.',
    traps: [T(round(W / cg, 1), 'Dividiu. Aqui a incógnita é o momento: CG × peso total.')] });
}

/* ================= 60A envelope / margem ================= */
function gen60A(r, i) {
  const fwd = ri(r, 34, 40, 1), width = ri(r, 8, 14, 1), aft = fwd + width;
  const type = i % 5;
  const base = `Envelope fictício de treino (limites dados aqui, não decorar): CG permitido entre ${fwd} in (frente) e ${aft} in (trás).`;
  if (type === 0) {
    const cg = ri(r, fwd + 1, aft - 1, 1);
    return ex({ prompt: `${base} O CG calculado deu ${cg} in. Qual é a margem até ao limite de trás, em polegadas?`,
      answer: aft - cg, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm: fwd, label: 'frente' }, { arm: cg, label: 'CG' }, { arm: aft, label: 'trás' }]),
      steps: ['Envelope é a faixa segura da gangorra. Margem é quanto ainda dá para andar até à borda.', `Margem atrás = limite de trás − CG = ${aft} − ${cg}.`, `= ${aft - cg} in. Margem pequena atrás = pouco peso atrás já empurra para fora, e CG atrás demais é o limite perigoso (avião "solto", sair do stall fica difícil).`],
      hint: 'Limite de trás menos CG.',
      traps: [T(cg - fwd, 'Essa é a margem até ao limite da FRENTE. A pergunta é a de trás.')] });
  }
  if (type === 1) {
    const cg = ri(r, fwd + 1, aft - 1, 1);
    return ex({ prompt: `${base} O CG calculado deu ${cg} in. Qual é a margem até ao limite da frente, em polegadas?`,
      answer: cg - fwd, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm: fwd, label: 'frente' }, { arm: cg, label: 'CG' }, { arm: aft, label: 'trás' }]),
      steps: [`Margem na frente = CG − limite da frente = ${cg} − ${fwd}.`, `= ${cg - fwd} in.`, 'CG muito na frente: nariz pesado, manche duro, rodar na decolagem custa — estável até demais.'],
      hint: 'CG menos limite da frente.',
      traps: [T(aft - cg, 'Essa é a margem de trás. A pergunta é a da frente.')] });
  }
  if (type === 2) {
    const out = ri(r, 1, 4, 1), cg = aft + out;
    return ex({ prompt: `${base} O CG calculado deu ${cg} in. Quantas polegadas ele está FORA do envelope, para trás?`,
      answer: out, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm: fwd, label: 'frente' }, { arm: aft, label: 'trás' }, { arm: cg, label: 'CG' }]),
      steps: [`Compare com o limite de trás: ${cg} − ${aft}.`, `= ${out} in fora, para trás.`, 'Fora da faixa não se decola: tira-se peso de trás, move-se carga para a frente ou põe-se lastro calculado (folhas seguintes).'],
      hint: 'CG menos limite de trás.',
      traps: [T(cg - fwd, 'Isso mede desde o limite da frente. Fora atrás mede-se desde o limite de trás.')] });
  }
  if (type === 3) {
    return ex({ prompt: `${base} Qual é a largura total do envelope, em polegadas?`,
      answer: width, unit: 'in', absTol: 0.01, svg: planeSVG([{ arm: fwd, label: 'frente' }, { arm: aft, label: 'trás' }]),
      steps: ['Largura da faixa = limite de trás − limite da frente.', `= ${aft} − ${fwd} = ${width} in.`, 'É dentro dessa faixa que o CG tem de viver, na decolagem e na chegada.'],
      hint: 'Trás menos frente.',
      traps: [T(aft + fwd, 'Somou os limites. Largura é diferença.')] });
  }
  const cg = fwd + width / 2, pct = 50;
  const cg2 = ri(r, fwd + 1, aft - 1, 1);
  const p = round((cg2 - fwd) / width * 100, 1);
  return ex({ prompt: `${base} O CG deu ${cg2} in. A que porcentagem do caminho da faixa ele está, contando do limite da frente (0%) ao de trás (100%)? Responda em %.`,
    answer: p, unit: '%', tol: 0.02, absTol: 0.2,
    steps: [`Quanto andou desde a frente: ${cg2} − ${fwd} = ${cg2 - fwd} in.`, `Faixa total: ${width} in. Fração do caminho: ${cg2 - fwd} ÷ ${width}.`, `× 100 = ${F(p, 1)}%. Perto de 100% = colado no limite perigoso de trás.`],
    hint: 'Distância desde a frente dividida pela largura da faixa, vezes 100.',
    traps: [T(round((aft - cg2) / width * 100, 1), 'Mediu desde trás. A pergunta conta do limite da frente.')] });
}

/* ================= 60B adicionar / tirar / mover ================= */
function gen60B(r, i) {
  const type = i % 5;
  const cg = ri(r, 40, 48, 1);
  if (type === 0) { // adicionar atrás
    const W = pick(r, [1600, 1800, 2000]), w = pick(r, [100, 200]), d = pick(r, [1, 2]);
    const a = cg + d * (W + w) / w, cgNew = cg + d;
    return ex({ prompt: `Avião fictício com ${W} lb e CG em ${cg} in. Entram ${w} lb de bagagem no braço ${F(a, 0)} in. Qual é o CG novo, em polegadas?`,
      answer: cgNew, unit: 'in', absTol: 0.02, svg: planeSVG([{ arm: cg, label: 'CG' }, { arm: a, label: 'bagagem' }]),
      steps: ['Truque: o avião inteiro conta como um peso só pendurado no CG dele.', `Momentos: ${W} × ${cg} = ${F(W * cg, 0)} mais ${w} × ${F(a, 0)} = ${F(w * a, 0)} lb·in. Peso novo ${W + w} lb.`, `CG novo = ${F(W * cg + w * a, 0)} ÷ ${W + w} = ${cgNew} in. Peso que entra puxa o CG para o lado dele: andou ${d} in para trás.`],
      hint: 'Avião = um peso no CG. Some o momento novo e divida pelo peso novo.',
      traps: [T(cg - d, 'Andou para o lado errado: bagagem atrás puxa o CG para trás.')] });
  }
  if (type === 1) { // tirar (combustível/bagagem)
    const W = pick(r, [1800, 2000, 2200]), w = pick(r, [100, 200]), d = pick(r, [1, 2]);
    const a = cg + d * (W - w) / w, cgNew = cg - d;
    return ex({ prompt: `Avião fictício com ${W} lb e CG em ${cg} in. Saem ${w} lb que estavam no braço ${F(a, 0)} in. Qual é o CG novo, em polegadas?`,
      answer: cgNew, unit: 'in', absTol: 0.02, svg: planeSVG([{ arm: cg, label: 'CG' }, { arm: a, label: 'sai' }]),
      steps: ['Peso que sai empurra o CG para longe do lugar onde ele estava.', `Momento novo = ${W} × ${cg} − ${w} × ${F(a, 0)} = ${F(W * cg - w * a, 0)} lb·in. Peso novo ${W - w} lb.`, `CG novo = ${F(W * cg - w * a, 0)} ÷ ${W - w} = ${cgNew} in (andou para a frente).`],
      hint: 'Subtraia momento e peso do que saiu. Não some.',
      traps: [T(cg + d, 'Sinal trocado: tirar peso de trás traz o CG para a frente.')] });
  }
  if (type === 2) { // mover
    const W = pick(r, [1600, 2000, 2400]), w = pick(r, [80, 100, 120, 160]), dist = pick(r, [20, 25, 40, 50]);
    const d = w * dist / W, cgNew = round(cg + d, 2);
    return ex({ prompt: `Avião fictício com ${W} lb e CG em ${cg} in. Movem-se ${w} lb de carga ${dist} in para trás (o peso total não muda). Qual é o CG novo, em polegadas?`,
      answer: cgNew, unit: 'in', absTol: 0.02,
      steps: ['Mover peso anda o CG na direção do movimento. Quanto: ΔCG = peso movido × distância movida ÷ peso total.', `ΔCG = ${w} × ${dist} ÷ ${W} = ${F(d, 2)} in.`, `CG novo = ${cg} + ${F(d, 2)} = ${F(cgNew, 2)} in.`],
      hint: 'Peso movido vezes distância, dividido pelo peso total.',
      traps: [T(round(cg + dist, 2), 'O CG não anda a distância toda da carga — anda só a fração que a carga pesa no avião.')] });
  }
  if (type === 3) { // distância a mover para um ΔCG
    const W = pick(r, [1600, 2000]), w = pick(r, [80, 100, 160]), d = pick(r, [1, 2]);
    const dist = d * W / w;
    return ex({ prompt: `Avião fictício com ${W} lb. Quer-se andar o CG ${d} in para trás movendo uma carga de ${w} lb. Quantas polegadas essa carga tem de andar para trás?`,
      answer: dist, unit: 'in', absTol: 0.02,
      steps: ['ΔCG = peso movido × distância ÷ peso total. Isole a distância.', `Distância = ΔCG × peso total ÷ peso movido = ${d} × ${W} ÷ ${w}.`, `= ${F(dist, 1)} in.`],
      hint: 'Vire a fórmula do mover: distância = ΔCG × W ÷ w.',
      traps: [T(round(d * w / W * 100, 1), 'Inverteu a fração. Carga leve tem de andar MUITO para mexer o CG.')] });
  }
  // peso a adicionar para um ΔCG, braço dado
  const W = pick(r, [1600, 1800, 2000]), d = pick(r, [1, 2]), w = pick(r, [100, 200]);
  const a = cg + d + W * d / w;
  return ex({ prompt: `Avião fictício com ${W} lb e CG em ${cg} in. Quantas lb de carga no braço ${F(a, 0)} in são precisas para o CG andar para ${cg + d} in?`,
    answer: w, unit: 'lb',
    steps: ['Chame w ao peso que entra. CG novo = (momento atual + w × braço) ÷ (peso atual + w).', `(${F(W * cg, 0)} + w × ${F(a, 0)}) ÷ (${W} + w) = ${cg + d}. Resolvendo: w × (${F(a, 0)} − ${cg + d}) = ${W} × ${d}.`, `w = ${F(W * d, 0)} ÷ ${F(a - cg - d, 0)} = ${w} lb.`],
    hint: 'Monte a equação do CG novo e isole w. Repare no (braço − CG novo).',
    traps: [T(round(W * d / (a - cg), 1), 'Quase: no denominador entra (braço − CG NOVO), não (braço − CG atual), porque o peso novo também entra no total.')] });
}

/* ================= 60C combustível queimando / lastro ================= */
function gen60C(r, i) {
  const type = i % 4;
  const cg = ri(r, 41, 48, 1);
  if (type === 0) { // queima, tanque atrás do CG → CG anda para a frente
    const W = pick(r, [2000, 2200, 2400]), fuel = pick(r, [200, 300]), d = pick(r, [1, 2]);
    const a = cg + d * (W - fuel) / fuel, cgArr = cg - d;
    return ex({ prompt: `Avião fictício decola com ${W} lb, CG em ${cg} in. O tanque fica no braço ${F(a, 0)} in (atrás do CG) e queimam-se ${fuel} lb de combustível no voo. Qual é o CG na chegada, em polegadas?`,
      answer: cgArr, unit: 'in', absTol: 0.02, svg: planeSVG([{ arm: cg, label: 'CG' }, { arm: a, label: 'tanque' }]),
      steps: ['Combustível queimando é peso que sai: o CG anda para longe do tanque.', `Momento na chegada = ${W} × ${cg} − ${fuel} × ${F(a, 0)} = ${F(W * cg - fuel * a, 0)} lb·in. Peso na chegada ${W - fuel} lb.`, `CG chegada = ${F(W * cg - fuel * a, 0)} ÷ ${W - fuel} = ${cgArr} in. Por isso confere-se o CG na decolagem E na chegada.`],
      hint: 'Tirar peso: subtraia momento e peso do combustível queimado.',
      traps: [T(cg + d, 'Tanque atrás do CG esvaziando traz o CG para a FRENTE, não para trás.')] });
  }
  if (type === 1) { // queima, tanque à frente do CG → CG anda para trás
    const W = pick(r, [2000, 2200]), fuel = pick(r, [200, 400]), d = pick(r, [1, 2]);
    const a = cg - d * (W - fuel) / fuel, cgArr = cg + d;
    return ex({ prompt: `Avião fictício decola com ${W} lb, CG em ${cg} in. O tanque fica no braço ${F(a, 0)} in (à frente do CG) e queimam-se ${fuel} lb. Qual é o CG na chegada, em polegadas?`,
      answer: cgArr, unit: 'in', absTol: 0.02, svg: planeSVG([{ arm: a, label: 'tanque' }, { arm: cg, label: 'CG' }]),
      steps: ['O tanque esvazia à frente, então o CG foge para trás.', `Momento na chegada = ${W} × ${cg} − ${fuel} × ${F(a, 0)} = ${F(W * cg - fuel * a, 0)} lb·in; peso ${W - fuel} lb.`, `CG chegada = ${cgArr} in. Se o limite de trás estivesse perto, era aqui que ele saía do envelope — no fim do voo, não no começo.`],
      hint: 'Peso que sai empurra o CG para longe dele.',
      traps: [T(cg - d, 'Tanque à frente esvaziando empurra o CG para TRÁS.')] });
  }
  if (type === 2) { // lastro no nariz para trazer CG para alvo
    const [W, w, d] = pick(r, [[1600, 100, 1], [1800, 100, 1], [2000, 100, 1], [1600, 100, 2], [2000, 200, 2], [1800, 200, 2], [1600, 50, 1]]);
    const target = cg - d, a = target - W * d / w;
    return ex({ prompt: `Avião fictício com ${W} lb e CG em ${cg} in, atrás demais. Vai pôr-se lastro no braço ${F(a, 0)} in (nariz) para trazer o CG para ${target} in. Quantas lb de lastro são precisas?`,
      answer: w, unit: 'lb', svg: planeSVG([{ arm: a, label: 'lastro' }, { arm: target, label: 'alvo' }, { arm: cg, label: 'CG' }]),
      steps: ['Lastro é remédio calculado: peso posto de propósito no lugar certo.', `Equação: (${F(W * cg, 0)} + w × ${F(a, 0)}) ÷ (${W} + w) = ${target} → w × (${target} − ${F(a, 0)}) = ${W} × ${d}.`, `w = ${F(W * d, 0)} ÷ ${F(target - a, 0)} = ${w} lb.`],
      hint: 'Mesma equação de adicionar peso, isolando o lastro.',
      traps: [T(round(W * d / (cg - a), 1), 'Denominador certo é (CG alvo − braço do lastro), porque o lastro também entra no peso total.')] });
  }
  // zero-fuel CG: tirar todo o combustível
  const W = pick(r, [2100, 2400, 2700]), fuel = pick(r, [300, 450, 600]), d = pick(r, [1, 2, 3]);
  const a = cg + d * (W - fuel) / fuel, zfw = W - fuel, cgZ = cg - d;
  return ex({ prompt: `Avião fictício com ${W} lb e CG em ${cg} in, dos quais ${fuel} lb são combustível no braço ${F(a, 0)} in. Qual é o CG sem combustível (zero-fuel), em polegadas?`,
    answer: cgZ, unit: 'in', absTol: 0.02,
    steps: [`Peso sem combustível: ${W} − ${fuel} = ${zfw} lb.`, `Momento sem combustível: ${W} × ${cg} − ${fuel} × ${F(a, 0)} = ${F(W * cg - fuel * a, 0)} lb·in.`, `CG zero-fuel = ${F(W * cg - fuel * a, 0)} ÷ ${zfw} = ${cgZ} in. É o CG do avião "seco" — outra conferência que a carta pode pedir.`],
    hint: 'Tire todo o combustível: momento e peso.',
    traps: [T(cg + d, 'Combustível atrás do CG saindo traz o CG para a frente.')] });
}

/* ================= 61 bend allowance / setback ================= */
function gen61(r, i) {
  const t = pick(r, [0.04, 0.05, 0.08, 0.1, 0.125]);
  const mult = pick(r, [1, 2, 3]), rad = round(mult * t, 3), K = pick(r, [0.3, 0.4, 0.5]);
  const neutral = round(rad + K * t, 4), type = i % 5;
  const dados = `chapa de espessura t = ${F(t, 3)} in, raio interno de dobra r = ${F(rad, 3)} in, fator K = ${F(K, 1)} (dados da folha)`;
  if (type === 0 || type === 2) {
    const ang = type === 0 ? 90 : pick(r, [45, 135]);
    const ba = round(ang / 180 * 3.1416 * neutral, 3);
    return ex({ prompt: `Suporte em L de ${dados}, dobra de ${ang}°. Use π = 3,1416. Qual é o bend allowance (comprimento do arco da dobra na linha neutra), em polegadas?`,
      answer: ba, unit: 'in', tol: 0.01, absTol: 0.004, svg: sheetSVG('perna', 'perna', `dobra ${ang}° · r=${F(rad, 3)} · t=${F(t, 3)}`),
      steps: ['Dobrar chapa é enrolar um pedacinho dela: o material do arco mora na linha neutra, a K×t da face interna.', `Raio da linha neutra = r + K×t = ${F(rad, 3)} + ${F(K, 1)}×${F(t, 3)} = ${F(neutral, 4)} in.`, `BA = (ângulo ÷ 180) × π × raio neutro = (${ang} ÷ 180) × 3,1416 × ${F(neutral, 4)} ≈ ${F(ba, 3)} in.`],
      hint: 'Primeiro o raio neutro (r + K·t), depois a fração da circunferência.',
      traps: [T(round(ang / 180 * 3.1416 * rad, 3), 'Usou só o raio interno. O arco que conta é o da linha neutra: r + K×t.'),
              T(round(ang / 180 * 3.1416 * (rad + t), 3), 'Usou a face externa (r + t). A linha neutra fica dentro da espessura: r + K×t.')] });
  }
  if (type === 1) {
    const sb = round(rad + t, 3);
    return ex({ prompt: `Dobra de 90° em ${dados}. Qual é o setback (distância do vértice imaginário das pernas até onde a dobra começa), em polegadas?`,
      answer: sb, unit: 'in', absTol: 0.002, svg: sheetSVG('perna', 'perna', `90° · r=${F(rad, 3)} · t=${F(t, 3)}`),
      steps: ['Se as pernas continuassem retas, encontravam-se num canto vivo imaginário. O setback mede desse canto até ao começo da curva.', `Numa dobra de 90°: setback = r + t = ${F(rad, 3)} + ${F(t, 3)}.`, `= ${F(sb, 3)} in.`],
      hint: '90 graus: raio interno mais espessura.',
      traps: [T(rad, 'Faltou a espessura: setback = r + t.'), T(round(rad + K * t, 3), 'Isso é o raio neutro, do bend allowance. Setback usa a espessura inteira.')] });
  }
  if (type === 3) {
    return ex({ prompt: `Em ${dados}, qual é o raio da linha neutra (r + K×t), em polegadas?`,
      answer: neutral, unit: 'in', absTol: 0.001,
      steps: ['A linha neutra é a camada que nem estica nem encolhe ao dobrar.', `r + K×t = ${F(rad, 3)} + ${F(K, 1)} × ${F(t, 3)} = ${F(rad, 3)} + ${F(K * t, 4)}.`, `= ${F(neutral, 4)} in.`],
      hint: 'K vezes a espessura, somado ao raio interno.',
      traps: [T(round(rad + t, 3), 'Somou a espessura inteira. A linha neutra fica a K×t da face interna.')] });
  }
  const sb = round(rad + t, 3);
  return ex({ prompt: `Uma dobra de 90° tem raio interno r = ${F(rad, 3)} in e setback medido de ${F(sb, 3)} in. Qual é a espessura t da chapa, em polegadas?`,
    answer: t, unit: 'in', absTol: 0.001,
    steps: ['Setback de 90° = r + t. Isole o t.', `t = setback − r = ${F(sb, 3)} − ${F(rad, 3)}.`, `= ${F(t, 3)} in.`],
    hint: 'Desfaça a soma: setback menos raio.',
    traps: [T(round(sb + rad, 3), 'Somou. t = setback − r.')] });
}

/* ================= EXT-S1 bend deduction / flat length ================= */
function genEXTS1(r, i) {
  const type = i % 5;
  const [sb, ba] = pick(r, [[0.15, 0.21], [0.2, 0.24], [0.25, 0.3], [0.125, 0.18], [0.2, 0.3], [0.15, 0.24], [0.25, 0.36]]);
  const ded = round(2 * sb - ba, 3);
  if (type === 0) {
    return ex({ prompt: `Dobra de 90° com setback ${F(sb, 3)} in e bend allowance ${F(ba, 2)} in (dados da folha). Qual é o bend deduction, em polegadas?`,
      answer: ded, unit: 'in', absTol: 0.002, svg: sheetSVG('perna L1', 'perna L2', `setback ${F(sb, 3)} · BA ${F(ba, 2)}`),
      steps: ['As duas pernas medidas até ao canto imaginário contam o canto duas vezes; a curva real é mais curta.', `Bend deduction = 2 × setback − BA = 2 × ${F(sb, 3)} − ${F(ba, 2)}.`, `= ${F(ded, 3)} in. É isto que se tira da soma das pernas para cortar a chapa plana.`],
      hint: 'Dois setbacks menos o bend allowance.',
      traps: [T(round(sb - ba, 3), 'Só um setback. São dois: um de cada perna.')] });
  }
  const L1 = pick(r, [2, 2.5, 3, 4]), L2 = pick(r, [1.5, 2, 3, 3.5]);
  const flat = round(L1 + L2 - ded, 3);
  if (type === 1) {
    return ex({ prompt: `Suporte em L: pernas de ${F(L1, 1)} in e ${F(L2, 1)} in (medidas até ao canto imaginário), bend deduction de ${F(ded, 3)} in dado. Qual é o comprimento desenvolvido (flat length) da chapa plana antes de dobrar, em polegadas?`,
      answer: flat, unit: 'in', absTol: 0.002, svg: sheetSVG(`L1 = ${F(L1, 1)} in`, `L2 = ${F(L2, 1)} in`, `deduction ${F(ded, 3)}`),
      steps: ['Chapa plana = perna + perna, menos o que a dobra "economiza" no canto.', `Flat = ${F(L1, 1)} + ${F(L2, 1)} − ${F(ded, 3)}.`, `= ${F(flat, 3)} in. Corte nisto, dobre, e as pernas saem na medida.`],
      hint: 'Some as pernas e SUBTRAIA o deduction.',
      traps: [T(round(L1 + L2 + ded, 3), 'Somou o deduction. Ele subtrai: a curva é mais curta que o canto vivo.')] });
  }
  if (type === 2) { // conta completa: r,t,K → flat
    const t = pick(r, [0.05, 0.08, 0.1]), rad = round(pick(r, [1, 2]) * t, 3), K = pick(r, [0.3, 0.4, 0.5]);
    const baC = round(0.5 * 3.1416 * (rad + K * t), 3), sbC = round(rad + t, 3), dedC = round(2 * sbC - baC, 3);
    const flatC = round(L1 + L2 - dedC, 3);
    return ex({ prompt: `Suporte em L, dobra de 90°: pernas ${F(L1, 1)} in e ${F(L2, 1)} in, chapa t = ${F(t, 2)} in, raio interno r = ${F(rad, 2)} in, K = ${F(K, 1)} (dados da folha, π = 3,1416). Qual é o comprimento desenvolvido da chapa plana, em polegadas?`,
      answer: flatC, unit: 'in', tol: 0.01, absTol: 0.004, svg: sheetSVG(`L1 = ${F(L1, 1)} in`, `L2 = ${F(L2, 1)} in`, `r=${F(rad, 2)} · t=${F(t, 2)} · K=${F(K, 1)}`),
      steps: [`BA = ½ × π × (r + K·t) = 0,5 × 3,1416 × (${F(rad, 2)} + ${F(K, 1)}×${F(t, 2)}) ≈ ${F(baC, 3)} in. Setback = r + t = ${F(sbC, 3)} in.`,
        `Deduction = 2 × ${F(sbC, 3)} − ${F(baC, 3)} = ${F(dedC, 3)} in.`,
        `Flat = ${F(L1, 1)} + ${F(L2, 1)} − ${F(dedC, 3)} = ${F(flatC, 3)} in.`],
      hint: 'Três gestos: BA, setback→deduction, pernas menos deduction.',
      traps: [T(round(L1 + L2 + dedC, 3), 'Somou o deduction no fim. Ele subtrai.'),
              T(round(L1 + L2 - baC, 3), 'Tirou o BA direto. Quem sai da soma das pernas é o deduction (2×setback − BA).')] });
  }
  if (type === 3) {
    return ex({ prompt: `Chapa plana cortada com ${F(flat, 3)} in vai virar um L com uma perna de ${F(L1, 1)} in e bend deduction de ${F(ded, 3)} in. Qual fica a outra perna, em polegadas?`,
      answer: L2, unit: 'in', absTol: 0.002,
      steps: ['Flat = L1 + L2 − deduction. Isole o L2.', `L2 = flat − L1 + deduction = ${F(flat, 3)} − ${F(L1, 1)} + ${F(ded, 3)}.`, `= ${F(L2, 1)} in.`],
      hint: 'Desfaça: flat menos a perna conhecida, mais o deduction de volta.',
      traps: [T(round(flat - L1 - ded, 3), 'Sinal do deduction trocado ao isolar: ele volta somando.')] });
  }
  return ex({ prompt: `Um L de pernas ${F(L1, 1)} in e ${F(L2, 1)} in saiu de uma chapa plana de ${F(flat, 3)} in. Qual foi o bend deduction usado, em polegadas?`,
    answer: ded, unit: 'in', absTol: 0.002,
    steps: ['Flat = L1 + L2 − deduction, logo deduction = L1 + L2 − flat.', `= ${F(L1, 1)} + ${F(L2, 1)} − ${F(flat, 3)}.`, `= ${F(ded, 3)} in.`],
    hint: 'Soma das pernas menos a chapa plana.',
    traps: [T(round(flat - L1 - L2, 3), 'Subtraiu ao contrário e deu negativo. Deduction = pernas − flat.')] });
}

/* ================= EXT-S2 peso de chapa / desperdício ================= */
function genEXTS2(r, i) {
  const type = i % 5;
  if (type === 0 || type === 4) {
    const L = pick(r, [10, 12, 20, 24]), Wd = pick(r, [5, 6, 10, 12]), t = pick(r, [0.05, 0.08, 0.1, 0.125]);
    const dens = 0.1, vol = round(L * Wd * t, 3), wt = round(vol * dens, 3);
    if (type === 0) return ex({ prompt: `Chapa retangular de ${L} in × ${Wd} in, espessura ${F(t, 3)} in. Densidade dada na folha: ${F(dens, 1)} lb/in³. Quanto pesa a chapa, em lb?`,
      answer: wt, unit: 'lb', absTol: 0.01,
      steps: ['Peso de chapa é volume vezes densidade, como encher uma caixa fininha.', `Volume = ${L} × ${Wd} × ${F(t, 3)} = ${F(vol, 2)} in³.`, `Peso = ${F(vol, 2)} × ${F(dens, 1)} = ${F(wt, 2)} lb.`],
      hint: 'Área × espessura = volume; volume × densidade = peso.',
      traps: [T(round(L * Wd * dens, 2), 'Esqueceu a espessura: área sozinha não é volume.')] });
    return ex({ prompt: `Uma chapa de ${L} in × ${Wd} in pesa ${F(wt, 2)} lb, com densidade dada de ${F(dens, 1)} lb/in³. Qual é a espessura dela, em polegadas?`,
      answer: t, unit: 'in', absTol: 0.002,
      steps: ['Peso = área × espessura × densidade. Isole a espessura.', `Espessura = peso ÷ (área × densidade) = ${F(wt, 2)} ÷ (${L * Wd} × ${F(dens, 1)}).`, `= ${F(t, 3)} in.`],
      hint: 'Divida o peso por área vezes densidade.',
      traps: [T(round(wt / dens, 2), 'Isso é o volume. Ainda falta dividir pela área.')] });
  }
  if (type === 1 || type === 2) {
    const need = pick(r, [40, 50, 80, 100, 120, 200]), waste = pick(r, [5, 10, 15, 20, 25]);
    const order = round(need * (1 + waste / 100), 2);
    if (type === 1) return ex({ prompt: `Um reparo precisa de ${need} in² de chapa aproveitável. A oficina conta ${waste}% de desperdício de corte (regra dada aqui). Quantos in² de chapa encomendar?`,
      answer: order, unit: 'in²', absTol: 0.05,
      steps: ['Desperdício é um extra por cima do que se aproveita.', `${waste}% de ${need} = ${F(need * waste / 100, 1)} in² de extra.`, `Encomendar ${need} + ${F(need * waste / 100, 1)} = ${F(order, 1)} in².`],
      hint: 'Some a porcentagem ao necessário, não subtraia.',
      traps: [T(round(need * (1 - waste / 100), 1), 'Subtraiu o desperdício. Encomenda-se A MAIS, não a menos.')] });
    return ex({ prompt: `Encomendaram-se ${F(order, 1)} in² de chapa já contando ${waste}% de desperdício sobre o aproveitável. Quantos in² são aproveitáveis no reparo?`,
      answer: need, unit: 'in²', absTol: 0.05,
      steps: ['O total é o aproveitável mais a porcentagem dele: total = aproveitável × (1 + desperdício).', `Aproveitável = ${F(order, 1)} ÷ ${F(1 + waste / 100, 2)}.`, `= ${need} in². (Não é tirar ${waste}% do total — a porcentagem foi calculada sobre o aproveitável.)`],
      hint: 'Divida por (1 + porcentagem), não tire a porcentagem do total.',
      traps: [T(round(order * (1 - waste / 100), 1), 'Tirou a porcentagem do total. O desperdício foi somado sobre o aproveitável, então desfaz-se dividindo.')] });
  }
  const area = pick(r, [100, 200, 240, 300]), t = pick(r, [0.05, 0.1]), dens = 0.1, waste = pick(r, [10, 20]);
  const wt = round(area * t * dens * (1 + waste / 100), 2);
  return ex({ prompt: `Reparo com ${area} in² de chapa de ${F(t, 2)} in, densidade dada ${F(dens, 1)} lb/in³, mais ${waste}% de desperdício de corte. Quanto pesa o material a encomendar, em lb?`,
    answer: wt, unit: 'lb', absTol: 0.02,
    steps: [`Peso aproveitável = ${area} × ${F(t, 2)} × ${F(dens, 1)} = ${F(area * t * dens, 2)} lb.`,
      `Com desperdício: × ${F(1 + waste / 100, 2)}.`, `= ${F(wt, 2)} lb a encomendar.`],
    hint: 'Primeiro o peso da peça, depois o extra do desperdício.',
    traps: [T(round(area * t * dens, 2), 'Esqueceu o desperdício no fim.')] });
}

/* ================= EXT-Q1 mistura por razão ================= */
function genEXTQ1(r, i) {
  const [a, b, prod, unit] = pick(r, [
    [10, 1, 'selante (base:catalisador)', 'g'], [4, 1, 'tinta (tinta:endurecedor)', 'ml'],
    [2, 1, 'resina de compósito (resina:endurecedor)', 'g'], [3, 1, 'primer (primer:catalisador)', 'ml'],
    [100, 5, 'selante (base:catalisador)', 'g'], [5, 1, 'tinta (tinta:diluente)', 'ml']]);
  const parts = a + b, type = i % 5;
  const regra = `Mistura de ${prod} na razão ${a}:${b} em ${unit === 'g' ? 'massa' : 'volume'} (razão dada no enunciado, como manda o produto).`;
  if (type === 0) {
    const total = parts * pick(r, [10, 20, 50]), cat = total * b / parts;
    return ex({ prompt: `${regra} Quer-se um lote total de ${total} ${unit}. Quanto vai do segundo componente (o do "${b}"), em ${unit}?`,
      answer: cat, unit, absTol: 0.01,
      steps: [`Razão ${a}:${b} quer dizer: de cada ${parts} partes do lote, ${a} são do primeiro e ${b} do segundo. Como repartir um bolo em ${parts} fatias.`,
        `Uma parte vale ${total} ÷ ${parts} = ${F(total / parts, 1)} ${unit}.`, `Segundo componente = ${b} × ${F(total / parts, 1)} = ${F(cat, 1)} ${unit}.`],
      hint: 'Divida o total pelo total de partes, depois multiplique pelas partes do componente.',
      traps: [T(round(total * a / parts, 1), 'Calculou o PRIMEIRO componente. A pergunta é o segundo — razão invertida é o erro clássico.'),
              T(round(total * b / 100, 1), 'Confundiu parte com porcentagem. ' + b + ' partes em ' + parts + ' não é ' + b + '%.')] });
  }
  if (type === 1) {
    const total = parts * pick(r, [10, 20, 50]), base = total * a / parts;
    return ex({ prompt: `${regra} Lote total de ${total} ${unit}. Quanto vai do primeiro componente (o do "${a}"), em ${unit}?`,
      answer: base, unit, absTol: 0.01,
      steps: [`Total de partes: ${a} + ${b} = ${parts}. Uma parte = ${total} ÷ ${parts} = ${F(total / parts, 1)} ${unit}.`,
        `Primeiro componente = ${a} partes × ${F(total / parts, 1)}.`, `= ${F(base, 1)} ${unit}.`],
      hint: 'Valor de uma parte, vezes as partes do componente.',
      traps: [T(round(total * b / parts, 1), 'Esse é o segundo componente. Confira qual lado da razão a pergunta pede.')] });
  }
  if (type === 2) {
    const one = pick(r, [10, 20, 25, 50]), base = a * one, cat = b * one;
    return ex({ prompt: `${regra} Já se pesaram ${base} ${unit} do primeiro componente. Quanto do segundo componente se junta, em ${unit}?`,
      answer: cat, unit, absTol: 0.01,
      steps: [`Se ${a} partes = ${base} ${unit}, uma parte = ${base} ÷ ${a} = ${one} ${unit}.`,
        `Segundo componente = ${b} × ${one}.`, `= ${cat} ${unit}.`],
      hint: 'Ache o valor de uma parte a partir do que já tem.',
      traps: [T(round(base * a / b, 1), 'Inverteu a razão. O segundo componente é o menor dos dois aqui.')] });
  }
  if (type === 3) {
    const one = pick(r, [10, 20, 50]), cat = b * one, total = parts * one;
    return ex({ prompt: `${regra} Há ${cat} ${unit} do segundo componente e quer-se usar tudo. Qual é o lote total que sai, em ${unit}?`,
      answer: total, unit, absTol: 0.01,
      steps: [`${b} parte(s) = ${cat} ${unit}, logo uma parte = ${one} ${unit}.`,
        `Lote total = ${parts} partes × ${one}.`, `= ${total} ${unit}.`],
      hint: 'Uma parte primeiro, depois o total de partes.',
      traps: [T(a * one, 'Isso é só o primeiro componente. Total inclui os dois.')] });
  }
  const one = pick(r, [10, 20]), k = pick(r, [2, 3, 4]), base = a * one, cat = b * one;
  return ex({ prompt: `${regra} A receita de bancada é ${base} ${unit} do primeiro + ${cat} ${unit} do segundo. Para um lote ${k} vezes maior, quanto vai do segundo componente, em ${unit}?`,
    answer: cat * k, unit, absTol: 0.01,
    steps: ['Escalar o lote é multiplicar tudo pelo mesmo número — a razão não muda.', `Segundo componente: ${cat} × ${k}.`, `= ${cat * k} ${unit}. (O primeiro também multiplica: ${base * k} ${unit}.)`],
    hint: 'Multiplique os dois lados pelo mesmo fator.',
    traps: [T(cat + k, 'Somou o fator. Escalar é multiplicar.')] });
}

/* ================= 62 tolerâncias / ajustes / desenho ================= */
function gen62(r, i) {
  const type = i % 6;
  const nom = pick(r, [0.25, 0.375, 0.5, 0.75, 1, 1.25, 2]), tol = pick(r, [0.001, 0.002, 0.005, 0.01, 0.015]);
  const dados = `cota do desenho (dada aqui): ${F(nom, 3)} ± ${F(tol, 3)} in`;
  if (type === 0) return ex({ prompt: `Num desenho, ${dados}. Qual é a maior medida aceitável, em polegadas?`,
    answer: round(nom + tol, 3), unit: 'in', absTol: 0.0006,
    steps: ['± quer dizer: pode passar um bocadinho para cima e para baixo do nominal.', `Maior aceitável = nominal + tolerância = ${F(nom, 3)} + ${F(tol, 3)}.`, `= ${F(nom + tol, 3)} in.`],
    hint: 'Nominal mais tolerância.',
    traps: [T(round(nom - tol, 3), 'Essa é a MENOR aceitável. A pergunta é a maior.')] });
  if (type === 1) return ex({ prompt: `Num desenho, ${dados}. Qual é a menor medida aceitável, em polegadas?`,
    answer: round(nom - tol, 3), unit: 'in', absTol: 0.0006,
    steps: [`Menor aceitável = nominal − tolerância = ${F(nom, 3)} − ${F(tol, 3)}.`, `= ${F(nom - tol, 3)} in.`, 'Entre esse valor e o máximo, a peça está dentro do desenho.'],
    hint: 'Nominal menos tolerância.',
    traps: [T(round(nom + tol, 3), 'Essa é a maior. A pergunta é a menor.')] });
  if (type === 2) return ex({ prompt: `Num desenho, ${dados}. Qual é a largura total da faixa de tolerância (do mínimo ao máximo), em polegadas?`,
    answer: round(2 * tol, 3), unit: 'in', absTol: 0.0006,
    steps: ['A faixa vai de nominal − tolerância até nominal + tolerância.', `Largura = 2 × ${F(tol, 3)}.`, `= ${F(2 * tol, 3)} in. O ± conta para os dois lados.`],
    hint: 'O ± vale para cima E para baixo: dobre.',
    traps: [T(tol, 'Só metade da faixa. O ± abre para os dois lados.')] });
  if (type === 3) { // folga furo-eixo
    const hole = round(nom + pick(r, [0.002, 0.004, 0.006, 0.01]), 3), shaft = round(nom - pick(r, [0.001, 0.002, 0.004]), 3);
    return ex({ prompt: `Um furo mede ${F(hole, 3)} in e o eixo que entra nele mede ${F(shaft, 3)} in. Qual é a folga (clearance) entre eles, em polegadas?`,
      answer: round(hole - shaft, 3), unit: 'in', absTol: 0.0006,
      steps: ['Folga é o espaço que sobra: furo maior que o eixo, a peça entra solta.', `Folga = furo − eixo = ${F(hole, 3)} − ${F(shaft, 3)}.`, `= ${F(hole - shaft, 3)} in.`],
      hint: 'Furo menos eixo.',
      traps: [T(round(hole + shaft, 3), 'Somou. Folga é diferença.')] });
  }
  if (type === 4) { // interferência
    const shaft = round(nom + pick(r, [0.001, 0.002, 0.003]), 3), hole = round(nom - pick(r, [0.001, 0.002]), 3);
    return ex({ prompt: `Um eixo mede ${F(shaft, 3)} in e o furo mede ${F(hole, 3)} in. De quanto é a interferência (quanto o eixo é maior que o furo), em polegadas?`,
      answer: round(shaft - hole, 3), unit: 'in', absTol: 0.0006,
      steps: ['Eixo maior que o furo: entra apertado, à pressão. Isso é interferência, o contrário da folga.', `Interferência = eixo − furo = ${F(shaft, 3)} − ${F(hole, 3)}.`, `= ${F(shaft - hole, 3)} in.`],
      hint: 'Eixo menos furo, quando o eixo é o maior.',
      traps: [T(round(hole - shaft, 3), 'Deu negativo: subtraiu ao contrário. Interferência = eixo − furo.')] });
  }
  const scale = pick(r, [2, 4, 5]), paper = pick(r, [1.5, 2, 2.5, 3]);
  return ex({ prompt: `Um desenho está em escala 1:${scale} (dada no desenho): 1 in no papel = ${scale} in na peça. Uma distância medida no papel tem ${F(paper, 1)} in. Qual é a medida real da peça, em polegadas?`,
    answer: paper * scale, unit: 'in', absTol: 0.01,
    steps: ['Escala é uma razão: a peça é maior que o desenho pelo fator da escala.', `Medida real = ${F(paper, 1)} × ${scale}.`, `= ${F(paper * scale, 1)} in. (No hangar, cota escrita manda mais que medir o papel — isto é só leitura de escala.)`],
    hint: 'Multiplique pelo fator da escala.',
    traps: [T(round(paper / scale, 2), 'Dividiu. Escala 1:' + scale + ' quer dizer peça MAIOR que o desenho.')] });
}

/* ================= 63A combustível ================= */
function gen63A(r, i) {
  const type = i % 6, ff = pick(r, [30, 36, 40, 45, 50, 60, 75, 90, 120]);
  if (type === 0) {
    const t = pick(r, [1.5, 2, 2.5, 3, 4]);
    return ex({ prompt: `Um avião fictício consome ${ff} L/h (fuel flow dado). Quanto combustível gasta num voo de ${F(t, 1)} h, em litros?`,
      answer: ff * t, unit: 'L', absTol: 0.1,
      steps: ['Fuel flow é "litros por cada hora", como uma torneira aberta sempre igual.', `Consumo = fuel flow × tempo = ${ff} × ${F(t, 1)}.`, `= ${F(ff * t, 0)} L.`],
      hint: 'Litros por hora vezes horas.',
      traps: [T(round(ff / t, 1), 'Dividiu. Mais horas = mais litros: multiplique.')] });
  }
  if (type === 1) {
    const end = pick(r, [2, 2.5, 3, 3.5, 4, 5]), reserve = pick(r, [20, 30, 45, 60]);
    const usable = ff * end + reserve;
    return ex({ prompt: `Avião fictício: ${usable} L de combustível útil a bordo, fuel flow de ${ff} L/h, e a reserva obrigatória (dada aqui) é ${reserve} L, que não se gasta. Qual é a autonomia (endurance), em horas?`,
      answer: end, unit: 'h', absTol: 0.02,
      steps: ['A reserva sai da conta ANTES: ela é o colchão que fica no tanque.', `Combustível para voar = ${usable} − ${reserve} = ${usable - reserve} L.`, `Autonomia = ${usable - reserve} ÷ ${ff} = ${F(end, 1)} h.`],
      hint: 'Tire a reserva primeiro, depois divida pelo fuel flow.',
      traps: [T(round(usable / ff, 2), 'Esqueceu a reserva. Ela não entra no tempo de voo.')] });
  }
  if (type === 2) {
    const end = pick(r, [2, 2.5, 3, 4]), speed = pick(r, [90, 100, 110, 120, 140]), reserve = pick(r, [30, 45]);
    const usable = ff * end + reserve;
    return ex({ prompt: `Avião fictício: ${usable} L úteis, fuel flow ${ff} L/h, reserva dada de ${reserve} L, velocidade de cruzeiro ${speed} kt (milhas náuticas por hora). Qual é o alcance (range), em milhas náuticas?`,
      answer: end * speed, unit: 'nm', absTol: 0.5,
      steps: [`Autonomia primeiro: (${usable} − ${reserve}) ÷ ${ff} = ${F(end, 1)} h.`,
        `Alcance = autonomia × velocidade = ${F(end, 1)} × ${speed}.`, `= ${end * speed} nm.`],
      hint: 'Horas de voo primeiro (sem reserva), depois vezes a velocidade.',
      traps: [T(round(usable / ff * speed, 0), 'Usou a reserva no alcance. Reserva não voa.')] });
  }
  if (type === 3) {
    const t = pick(r, [2, 2.5, 3, 4]), used = ff * t;
    return ex({ prompt: `Num voo de ${F(t, 1)} h gastaram-se ${used} L. Qual foi o fuel flow médio, em L/h?`,
      answer: ff, unit: 'L/h', absTol: 0.1,
      steps: ['Consumo = fuel flow × tempo. Isole o fuel flow.', `Fuel flow = ${used} ÷ ${F(t, 1)}.`, `= ${ff} L/h.`],
      hint: 'Litros divididos pelas horas.',
      traps: [T(round(used * t, 0), 'Multiplicou. Por hora é divisão.')] });
  }
  if (type === 4) {
    const dist = pick(r, [200, 300, 400, 450]), speed = pick(r, [100, 120, 150]), reserve = pick(r, [30, 45, 60]);
    const t = dist / speed, need = round(ff * t + reserve, 1);
    return ex({ prompt: `Viagem fictícia de ${dist} nm a ${speed} kt, fuel flow de ${ff} L/h e reserva dada de ${reserve} L. Quanto combustível tem de haver a bordo à partida, em litros?`,
      answer: need, unit: 'L', absTol: 0.2,
      steps: [`Tempo de voo = ${dist} ÷ ${speed} = ${F(t, 2)} h.`,
        `Combustível do voo = ${ff} × ${F(t, 2)} = ${F(ff * t, 1)} L.`,
        `Mais a reserva: ${F(ff * t, 1)} + ${reserve} = ${F(need, 1)} L a bordo.`],
      hint: 'Tempo, depois consumo, depois some a reserva.',
      traps: [T(round(ff * t, 1), 'Esqueceu de somar a reserva no fim.')] });
  }
  const start = ff * pick(r, [4, 5, 6]), t = pick(r, [1.5, 2, 2.5, 3]);
  return ex({ prompt: `Parte-se com ${start} L, fuel flow de ${ff} L/h. Quanto combustível resta após ${F(t, 1)} h de voo, em litros?`,
    answer: start - ff * t, unit: 'L', absTol: 0.1,
    steps: [`Gasto em ${F(t, 1)} h: ${ff} × ${F(t, 1)} = ${F(ff * t, 0)} L.`,
      `Resta = ${start} − ${F(ff * t, 0)}.`, `= ${F(start - ff * t, 0)} L.`],
    hint: 'Gasto primeiro, depois tire do inicial.',
    traps: [T(round(start / ff, 1), 'Isso seria a autonomia em horas, não os litros que restam.')] });
}

/* ================= 63B carta de consumo (SVG) ================= */
function gen63B(r, i) {
  const temp = pick(r, [-10, 0, 10, 20]), alt = pick(r, [0, 2000, 4000, 6000, 8000, 10000]);
  const weight = pick(r, [900, 1000, 1100, 1200, 1300]);
  const cTemp = temp / 5, cAlt = (10000 - alt) / 1000, base = 30 + (weight - 900) / 50;
  const ff = base + cAlt + cTemp;
  const dados = `carta fictícia de treino abaixo (nunca para voo real): peso ${weight} kg, altitude ${F(alt, 0)} ft, temperatura ISA${temp >= 0 ? '+' : ''}${temp} °C. Siga os painéis com o dedo: 1) correção da temperatura, 2) correção da altitude, 3) base do peso; fuel flow = base + as duas correções`;
  const leitura = [
    `Painel 1: ISA${temp >= 0 ? '+' : ''}${temp} °C → correção ${cTemp >= 0 ? '+' : ''}${F(cTemp, 0)} L/h. Painel 2: ${F(alt, 0)} ft → correção +${F(cAlt, 0)} L/h (mais baixo = ar mais denso = mais consumo nesta carta).`,
    `Painel 3: ${weight} kg → base ${base} L/h.`,
    `Fuel flow = ${base} ${cAlt >= 0 ? '+' : '−'} ${Math.abs(cAlt)} ${cTemp >= 0 ? '+' : '−'} ${Math.abs(cTemp)} = ${ff} L/h.`];
  const type = i % 4, svg = chartSVG();
  if (type === 0) return ex({ prompt: `Use a ${dados}. Qual é o fuel flow, em L/h?`,
    answer: ff, unit: 'L/h', tol: 0.05, svg, steps: leitura,
    hint: 'Três leituras nos painéis, uma soma. Mais peso e mais calor = mais consumo.',
    traps: [T(base, 'Leu só a base do peso. Faltam as correções de altitude e temperatura.'),
            T(base + cAlt - cTemp, 'Sinal da correção de temperatura trocado: calor a mais aumenta o consumo nesta carta.')] });
  if (type === 1) {
    const end = pick(r, [2, 2.5, 3, 4]), reserve = pick(r, [20, 30, 40]);
    const usable = ff * end + reserve;
    return ex({ prompt: `Use a ${dados}. Com ${usable} L úteis a bordo e reserva dada de ${reserve} L, qual é a autonomia, em horas?`,
      answer: end, unit: 'h', tol: 0.05, svg,
      steps: [...leitura, `Autonomia = (${usable} − ${reserve}) ÷ ${ff} = ${F(end, 1)} h (reserva fora da conta).`],
      hint: 'Carta primeiro (fuel flow), depois a conta da folha 63A.',
      traps: [T(round(usable / ff, 2), 'Esqueceu a reserva depois de ler a carta.')] });
  }
  if (type === 2) {
    const end = pick(r, [2, 3, 4]), speed = pick(r, [90, 100, 110, 120]), reserve = pick(r, [20, 30]);
    const usable = ff * end + reserve;
    return ex({ prompt: `Use a ${dados}. Com ${usable} L úteis, reserva dada de ${reserve} L e cruzeiro a ${speed} kt, qual é o alcance, em milhas náuticas?`,
      answer: end * speed, unit: 'nm', tol: 0.05, svg,
      steps: [...leitura, `Autonomia = (${usable} − ${reserve}) ÷ ${ff} = ${end} h.`, `Alcance = ${end} × ${speed} = ${end * speed} nm.`],
      hint: 'Carta → fuel flow → autonomia → alcance. Um gesto de cada vez.',
      traps: [T(round(usable / ff * speed, 0), 'Alcance com a reserva dentro. Reserva não voa.')] });
  }
  const t = pick(r, [2, 2.5, 3]), reserve = pick(r, [20, 30, 45]);
  const need = round(ff * t + reserve, 1);
  return ex({ prompt: `Use a ${dados}. Para um voo de ${F(t, 1)} h com reserva dada de ${reserve} L, quanto combustível tem de haver a bordo, em litros?`,
    answer: need, unit: 'L', tol: 0.05, svg,
    steps: [...leitura, `Voo: ${ff} × ${F(t, 1)} = ${F(ff * t, 1)} L. Mais reserva ${reserve} L.`, `Total a bordo: ${F(need, 1)} L.`],
    hint: 'Leia o fuel flow na carta, multiplique pelas horas, some a reserva.',
    traps: [T(round(ff * t, 1), 'Esqueceu a reserva no fim.')] });
}

/* ================= 64 motor: razões aplicadas ================= */
function gen64(r, i) {
  const type = i % 6;
  if (type === 0) { // razão de compressão
    const clear = pick(r, [40, 50, 60, 80]), ratio = pick(r, [6, 7, 8, 9, 10]);
    const disp = clear * (ratio - 1);
    return ex({ prompt: `Cilindro fictício: volume deslocado pelo pistão ${disp} cm³, volume da câmara no ponto morto superior ${clear} cm³. Qual é a razão de compressão? (responda só o número da razão, ex.: 8 para 8:1)`,
      answer: ratio, unit: 'razão', absTol: 0.02,
      steps: ['Razão de compressão compara o cilindro cheio (pistão em baixo) com o apertado (pistão em cima).',
        `Volume total em baixo = ${disp} + ${clear} = ${disp + clear} cm³.`,
        `Razão = ${disp + clear} ÷ ${clear} = ${ratio}, ou seja ${ratio}:1.`],
      hint: 'Some a câmara ao deslocado antes de dividir.',
      traps: [T(round(disp / clear, 2), 'Esqueceu de somar o volume da câmara no numerador.')] });
  }
  if (type === 1) { // deslocamento de um cilindro
    const bore = pick(r, [8, 10, 12]), stroke = pick(r, [8, 10, 12]);
    const vol = round(3.1416 / 4 * bore * bore * stroke, 1);
    return ex({ prompt: `Cilindro fictício com diâmetro (bore) de ${bore} cm e curso (stroke) de ${stroke} cm. Use π = 3,1416. Qual é o deslocamento de UM cilindro, em cm³?`,
      answer: vol, unit: 'cm³', tol: 0.01, absTol: 0.5,
      steps: ['Deslocamento é o volume do tubo que o pistão varre: área do círculo × curso.',
        `Área = π/4 × diâmetro² = 3,1416/4 × ${bore}² = ${F(3.1416 / 4 * bore * bore, 1)} cm².`,
        `Volume = ${F(3.1416 / 4 * bore * bore, 1)} × ${stroke} ≈ ${F(vol, 1)} cm³.`],
      hint: 'Área do pistão (π/4·d²) vezes o curso.',
      traps: [T(round(3.1416 * bore * bore * stroke, 0), 'Usou o diâmetro como raio. Com diâmetro, a área é π/4 × d².')] });
  }
  if (type === 2) { // deslocamento total
    const per = pick(r, [400, 500, 600, 750]), n = pick(r, [4, 6, 8]);
    return ex({ prompt: `Motor fictício de ${n} cilindros, cada um desloca ${per} cm³. Qual é o deslocamento total do motor, em litros? (1 L = 1.000 cm³, dado)`,
      answer: round(per * n / 1000, 2), unit: 'L', absTol: 0.01,
      steps: [`Total em cm³: ${n} × ${per} = ${per * n} cm³.`, `Em litros: ${per * n} ÷ 1.000.`, `= ${F(per * n / 1000, 2)} L.`],
      hint: 'Multiplique pelos cilindros, depois converta cm³ para litros.',
      traps: [T(per * n, 'Isso está em cm³. A pergunta pede litros.')] });
  }
  if (type === 3) { // EPR
    const p2 = pick(r, [10, 12, 14, 15]), epr = pick(r, [1.2, 1.4, 1.5, 1.6, 2]);
    const p7 = round(p2 * epr, 1);
    return ex({ prompt: `Motor a jato fictício: pressão total na entrada do compressor ${p2} psi, pressão total na saída da turbina ${F(p7, 1)} psi (valores dados). Qual é o EPR (razão saída ÷ entrada)? Responda só o número.`,
      answer: epr, unit: 'razão', absTol: 0.01,
      steps: ['EPR é só uma razão de pressões: quanto o motor "apertou" o ar de uma ponta à outra.',
        `EPR = ${F(p7, 1)} ÷ ${p2}.`, `= ${F(epr, 2)}.`],
      hint: 'Saída dividida pela entrada.',
      traps: [T(round(p2 / p7, 2), 'Inverteu a razão: EPR = saída ÷ entrada, maior que 1.')] });
  }
  if (type === 4) { // bypass ratio
    const core = pick(r, [10, 20, 25, 40]), bpr = pick(r, [4, 5, 6, 8, 10]), fan = core * bpr;
    return ex({ prompt: `Turbofan fictício: passam ${fan} kg/s de ar pelo fan (por fora) e ${core} kg/s pelo núcleo (core). Qual é o bypass ratio? (responda só o número, ex.: 5 para 5:1)`,
      answer: bpr, unit: 'razão', absTol: 0.01,
      steps: ['Bypass ratio compara o ar que contorna o núcleo com o que atravessa o motor.',
        `BPR = ${fan} ÷ ${core}.`, `= ${bpr}, ou seja ${bpr}:1 — de cada ${bpr + 1} kg de ar, ${bpr} vão por fora.`],
      hint: 'Ar do fan dividido pelo ar do núcleo.',
      traps: [T(round((fan + core) / core, 1), 'Somou o núcleo no numerador. Bypass é só o ar de fora ÷ núcleo.')] });
  }
  const fuel = pick(r, [4, 5, 8, 10, 20]), ratio = pick(r, [12, 15]), air = fuel * ratio;
  return ex({ prompt: `Mistura fictícia na razão ar:combustível de ${ratio}:1 em massa (razão dada). Para queimar ${fuel} kg de combustível, quantos kg de ar são precisos?`,
    answer: air, unit: 'kg', absTol: 0.01,
    steps: [`Razão ${ratio}:1 quer dizer ${ratio} kg de ar para cada 1 kg de combustível.`,
      `Ar = ${ratio} × ${fuel}.`, `= ${air} kg. Mistura mais rica = razão menor; mais pobre = razão maior.`],
    hint: 'Multiplique o combustível pelo número da razão.',
    traps: [T(round(fuel / ratio, 2), 'Dividiu. O ar é a parte grande da mistura.')] });
}

/* ================= 65 extensão de chave de torque ================= */
function gen65(r, i) {
  const [L, E] = pick(r, [[10, 2], [12, 3], [12, 4], [15, 5], [10, 5], [14, 2], [18, 6]]);
  const factor = (L + E) / L, type = i % 5;
  const dados = `chave de torque de comprimento L = ${L} in com adaptador/extensão de E = ${E} in em linha reta (dados da folha). Regra dada: torque real = torque lido × (L + E) ÷ L`;
  if (type === 0) {
    const read = pick(r, [40, 50, 60, 80, 100]), real = round(read * factor, 1);
    return ex({ prompt: `Com ${dados}. A chave marca ${read} ft·lb. Qual é o torque real no parafuso, em ft·lb?`,
      answer: real, unit: 'ft·lb', absTol: 0.1,
      steps: ['Adaptador em linha alonga a alavanca: a mesma força na mão faz mais torque no parafuso do que a chave "pensa".',
        `Fator = (${L} + ${E}) ÷ ${L} = ${F(factor, 3)}.`,
        `Torque real = ${read} × ${F(factor, 3)} = ${F(real, 1)} ft·lb.`],
      hint: 'Fator (L+E)/L maior que 1: o real é maior que o lido.',
      traps: [T(round(read / factor, 1), 'Dividiu pelo fator. Com extensão em linha, o torque real é MAIOR que o lido.')] });
  }
  if (type === 1) {
    const real = pick(r, [48, 60, 72, 90, 120]), read = round(real / factor, 1);
    return ex({ prompt: `Com ${dados}. Quer-se um torque real de ${real} ft·lb no parafuso. Quanto deve marcar a chave, em ft·lb?`,
      answer: read, unit: 'ft·lb', absTol: 0.1,
      steps: ['A extensão ajuda, então a chave marca menos do que o torque que se quer.',
        `Leitura = torque real × L ÷ (L + E) = ${real} × ${L} ÷ ${L + E}.`,
        `= ${F(read, 1)} ft·lb.`],
      hint: 'Vire a regra: leitura = real × L/(L+E).',
      traps: [T(round(real * factor, 1), 'Multiplicou pelo fator. Para achar a leitura, divide-se — a chave marca menos.')] });
  }
  if (type === 2) {
    return ex({ prompt: `Com ${dados}. Qual é o fator de correção (L + E) ÷ L? Responda só o número.`,
      answer: round(factor, 4), unit: 'fator', absTol: 0.001,
      steps: [`L + E = ${L} + ${E} = ${L + E} in de alavanca total.`,
        `Fator = ${L + E} ÷ ${L}.`, `= ${F(factor, 3)}. Maior que 1: a extensão aumenta o torque real.`],
      hint: 'Alavanca total dividida pela alavanca da chave.',
      traps: [T(round(L / (L + E), 3), 'Inverteu: fator = (L+E)/L, maior que 1.')] });
  }
  if (type === 3) {
    const read = pick(r, [50, 60, 80]), real = round(read * factor, 1), extra = round(real - read, 1);
    return ex({ prompt: `Com ${dados}. A chave marca ${read} ft·lb. Quantos ft·lb a mais do que o lido o parafuso recebe de verdade?`,
      answer: extra, unit: 'ft·lb', absTol: 0.1,
      steps: [`Torque real = ${read} × (${L} + ${E}) ÷ ${L} = ${F(real, 1)} ft·lb.`,
        `A mais = ${F(real, 1)} − ${read}.`, `= ${F(extra, 1)} ft·lb. É por isso que extensão sem correção aperta demais.`],
      hint: 'Real primeiro, depois a diferença para o lido.',
      traps: [T(real, 'Isso é o torque real inteiro. A pergunta é só o extra.')] });
  }
  const read = pick(r, [40, 50, 60]), real = round(read * factor, 1);
  return ex({ prompt: `Chave de L = ${L} in marca ${read} ft·lb e o torque real no parafuso é ${F(real, 1)} ft·lb, com adaptador em linha. Regra dada: real = lido × (L + E) ÷ L. Qual é o comprimento E do adaptador, em polegadas?`,
    answer: E, unit: 'in', absTol: 0.02,
    steps: [`Fator = real ÷ lido = ${F(real, 1)} ÷ ${read} = ${F(factor, 3)}.`,
      `L + E = fator × L = ${F(factor, 3)} × ${L} = ${L + E} in.`,
      `E = ${L + E} − ${L} = ${E} in.`],
    hint: 'Fator primeiro, alavanca total depois, tire o L.',
    traps: [T(L + E, 'Isso é a alavanca total. Falta tirar o comprimento da chave.')] });
}

/* ================= 66 carga elétrica / margem do gerador ================= */
function gen66(r, i) {
  const type = i % 5;
  const names = ['rádio', 'transponder', 'luzes de navegação', 'bomba de combustível', 'pitot aquecido', 'instrumentos', 'luz de pouso', 'flaps'];
  if (type === 0 || type === 1 || type === 4) {
    const k = ri(r, 4, 6, 1), loads = [];
    for (let j = 0; j < k; j++) loads.push([names[j], pick(r, [2, 3, 4, 5, 6, 8, 10])]);
    const total = loads.reduce((s, x) => s + x[1], 0);
    const lista = loads.map(x => `${x[0]} ${x[1]} A`).join(', ');
    if (type === 0) return ex({ prompt: `Barramento fictício com estas cargas ligadas ao mesmo tempo: ${lista}. Qual é a corrente total, em ampères?`,
      answer: total, unit: 'A', absTol: 0.01,
      steps: ['Cargas em paralelo no barramento somam as correntes, como torneiras abertas no mesmo cano.',
        `Some tudo: ${loads.map(x => x[1]).join(' + ')}.`, `= ${total} A.`],
      hint: 'Some as correntes de todas as cargas.',
      traps: [T(Math.max(...loads.map(x => x[1])), 'Isso é só a maior carga. O gerador alimenta todas ao mesmo tempo.')] });
    const gen = total + pick(r, [10, 15, 20, 25, 30]);
    if (type === 1) return ex({ prompt: `Gerador fictício de ${gen} A alimenta: ${lista}. Qual é a margem que sobra, em ampères?`,
      answer: gen - total, unit: 'A', absTol: 0.01,
      steps: [`Carga total: ${loads.map(x => x[1]).join(' + ')} = ${total} A.`,
        `Margem = capacidade − carga = ${gen} − ${total}.`, `= ${gen - total} A de sobra.`],
      hint: 'Some as cargas, tire da capacidade do gerador.',
      traps: [T(total, 'Isso é a carga total, não a margem que sobra.')] });
    const gen2 = pick(r, [40, 50, 60, 80, 100]);
    const pct = round(total / gen2 * 100, 1);
    return ex({ prompt: `Gerador fictício de ${gen2} A alimenta: ${lista}. A carga total é que porcentagem da capacidade do gerador? Responda em %.`,
      answer: pct, unit: '%', absTol: 0.2,
      steps: [`Carga total: ${total} A.`, `Porcentagem = ${total} ÷ ${gen2} × 100.`, `= ${F(pct, 1)}% da capacidade.`],
      hint: 'Carga dividida pela capacidade, vezes 100.',
      traps: [T(round((gen2 - total) / gen2 * 100, 1), 'Calculou a margem em %. A pergunta é a carga em %.')] });
  }
  if (type === 2) {
    const V = pick(r, [14, 28]), watts = pick(r, [140, 280, 420, 560, 700, 840]);
    const amps = watts / V;
    return ex({ prompt: `Um conjunto de cargas soma ${watts} W num sistema de ${V} V (dados da folha). Quantos ampères isso pede ao gerador? (P = V × I)`,
      answer: amps, unit: 'A', absTol: 0.05,
      steps: ['Potência é tensão vezes corrente. Isole a corrente.', `I = P ÷ V = ${watts} ÷ ${V}.`, `= ${F(amps, 1)} A.`],
      hint: 'Watts divididos pelos volts.',
      traps: [T(round(watts * V, 0), 'Multiplicou. I = P ÷ V.')] });
  }
  const gen = pick(r, [50, 60, 80, 100]), reservePct = pick(r, [20, 25]), load = pick(r, [20, 25, 30, 35]);
  const usable = gen * (1 - reservePct / 100), extra = round(usable - load, 1);
  return ex({ prompt: `Gerador fictício de ${gen} A. Regra dada nesta folha: manter ${reservePct}% da capacidade como reserva, sem usar. A carga atual é ${load} A. Quantos ampères de carga nova ainda cabem, respeitando a reserva?`,
    answer: extra, unit: 'A', absTol: 0.05,
    steps: [`Capacidade utilizável = ${gen} × (1 − ${F(reservePct / 100, 2)}) = ${F(usable, 1)} A.`,
      `Cabe ainda = utilizável − carga atual = ${F(usable, 1)} − ${load}.`, `= ${F(extra, 1)} A.`],
    hint: 'Tire a reserva da capacidade antes de comparar com a carga.',
    traps: [T(gen - load, 'Esqueceu a reserva obrigatória da regra dada.')] });
}

/* ================= 67 simultâneas / quadráticas simples ================= */
function gen67(r, i) {
  const type = i % 5;
  if (type === 0 || type === 1) {
    const x = ri(r, 15, 60, 5), y = ri(r, 5, x - 5, 5), S = x + y, D = x - y;
    const ctx = pick(r, [['tanque esquerdo', 'tanque direito', 'L'], ['carga do barramento A', 'carga do barramento B', 'A'], ['bagagem da frente', 'bagagem de trás', 'lb']]);
    const askX = type === 0;
    return ex({ prompt: `Dois valores desconhecidos: ${ctx[0]} (x) e ${ctx[1]} (y). Juntos somam ${S} ${ctx[2]} e a diferença entre eles é ${D} ${ctx[2]} (x é o maior). Quanto vale ${askX ? 'x' : 'y'}, em ${ctx[2]}?`,
      answer: askX ? x : y, unit: ctx[2], absTol: 0.01,
      steps: ['Duas equações, duas incógnitas: x + y = ' + S + ' e x − y = ' + D + '. Somando as duas, o y some.',
        `2x = ${S} + ${D} = ${S + D}, logo x = ${x}.`,
        askX ? `x = ${x} ${ctx[2]}. (E y = ${S} − ${x} = ${y}.)` : `y = ${S} − x = ${S} − ${x} = ${y} ${ctx[2]}.`],
      hint: 'Some as equações para eliminar uma incógnita.',
      traps: [T(round(S / 2, 1), 'Metade da soma só valeria se fossem iguais — mas há uma diferença de ' + D + '.')] });
  }
  if (type === 2) {
    const x = ri(r, 4, 15, 1), y = ri(r, 3, 12, 1), S = x + y, M = 2 * x + y;
    return ex({ prompt: `Sistema dado: x + y = ${S} e 2x + y = ${M}. Quanto vale x? (responda só o número)`,
      answer: x, unit: '', absTol: 0.01,
      steps: ['Subtraia a primeira equação da segunda: o y cancela.', `(2x + y) − (x + y) = ${M} − ${S}.`, `x = ${x}. (Confira: y = ${S} − ${x} = ${y}; 2×${x} + ${y} = ${M}. Bate.)`],
      hint: 'Uma equação menos a outra elimina o y.',
      traps: [T(y, 'Esse é o y. A pergunta pede o x.')] });
  }
  if (type === 3) {
    const x = pick(r, [5, 6, 8, 9, 10, 12, 15, 20]), A = x * x;
    return ex({ prompt: `Uma placa quadrada de chapa tem área de ${A} in². Qual é o lado dela, em polegadas? (x² = ${A})`,
      answer: x, unit: 'in', absTol: 0.01,
      steps: ['Área do quadrado = lado × lado = x². Desfazer o quadrado é tirar a raiz.',
        `x = √${A}.`, `= ${x} in. (Lado negativo não existe em chapa: fica a raiz positiva.)`],
      hint: 'Raiz quadrada da área.',
      traps: [T(round(A / 2, 1), 'Metade não é raiz. Procure o número que vezes ele mesmo dá ' + A + '.')] });
  }
  const x = ri(r, 3, 12, 1), b = pick(r, [2, 4, 6, 8]), A = x * (x + b);
  return ex({ prompt: `Um painel retangular tem largura x e comprimento x + ${b} in, com área de ${A} in². Qual é a largura x, em polegadas?`,
    answer: x, unit: 'in', absTol: 0.01,
    steps: [`Área: x × (x + ${b}) = ${A}, ou seja x² + ${b}x − ${A} = 0.`,
      `Fatorando: (x + ${x + b})(x − ${x}) = 0.`,
      `Largura positiva: x = ${x} in. Confira: ${x} × ${x + b} = ${A}. Bate.`],
    hint: 'Monte x(x+' + b + ')=' + A + ' e procure dois números que multiplicam para ' + A + ' diferindo de ' + b + '.',
    traps: [T(x + b, 'Esse é o comprimento. A pergunta é a largura x.')] });
}

/* ================= 68 índices negativos/fracionários e log ================= */
function gen68(r, i) {
  const type = i % 6;
  if (type === 0) {
    const [base, n] = pick(r, [[2, 1], [2, 2], [2, 3], [2, 4], [5, 2], [10, 1], [10, 2], [10, 3]]);
    const ans = round(1 / base ** n, 6);
    return ex({ prompt: `Quanto vale ${base}^(−${n})? (índice negativo; responda o número decimal)`,
      answer: ans, unit: '', absTol: 0.0001,
      steps: ['Índice negativo não dá número negativo: ele manda virar a fração, ir para o denominador.',
        `${base}^(−${n}) = 1 ÷ ${base}^${n} = 1 ÷ ${base ** n}.`, `= ${F(ans, 4)}.`],
      hint: 'Negativo no índice = 1 sobre a potência positiva.',
      traps: [T(-(base ** n), 'Índice negativo não torna o resultado negativo — ele inverte a fração.')] });
  }
  if (type === 1) {
    const [base, ans] = pick(r, [[9, 3], [16, 4], [25, 5], [36, 6], [49, 7], [64, 8], [100, 10], [144, 12]]);
    return ex({ prompt: `Quanto vale ${base}^(1/2)? (índice fracionário; responda o número)`,
      answer: ans, unit: '', absTol: 0.001,
      steps: ['Índice 1/2 é a raiz quadrada disfarçada: o denominador diz qual raiz tirar.',
        `${base}^(1/2) = √${base}.`, `= ${ans}, porque ${ans} × ${ans} = ${base}.`],
      hint: '1/2 no índice = raiz quadrada.',
      traps: [T(round(base / 2, 1), 'Metade do número não é raiz. Qual número vezes ele mesmo dá ' + base + '?')] });
  }
  if (type === 2) {
    const [base, p, q, ans] = pick(r, [[8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 4, 8], [32, 2, 5, 4], [64, 1, 3, 4], [125, 1, 3, 5]]);
    return ex({ prompt: `Quanto vale ${base}^(${p}/${q})? (responda o número)`,
      answer: ans, unit: '', absTol: 0.001,
      steps: ['Índice fracionário junta duas ordens: denominador = raiz, numerador = potência.',
        `Primeiro a raiz ${q}ª de ${base}, depois elevar a ${p} (ou ao contrário, dá o mesmo).`,
        `${base}^(${p}/${q}) = ${ans}.`],
      hint: 'Denominador manda na raiz; numerador manda na potência.',
      traps: [T(round(base * p / q, 2), 'Não é multiplicar pela fração. Índice fracionário é raiz + potência.')] });
  }
  if (type === 3) {
    const [base, ans] = pick(r, [[10, 1], [100, 2], [1000, 3], [10000, 4], [100000, 5]]);
    return ex({ prompt: `Quanto vale log10(${F(base, 0)})? (logaritmo na base 10; responda o número)`,
      answer: ans, unit: '', absTol: 0.001,
      steps: ['Logaritmo pergunta ao contrário da potência: "10 elevado a quanto dá este número?"',
        `10^${ans} = ${F(base, 0)}.`, `Logo log10(${F(base, 0)}) = ${ans}.`],
      hint: 'Quantos zeros / qual expoente do 10 produz esse número?',
      traps: [T(base / 10, 'Log não divide por 10. Ele procura o expoente.')] });
  }
  if (type === 4) {
    const [base, ans] = pick(r, [[2, 1], [4, 2], [8, 3], [16, 4], [32, 5], [64, 6], [1024, 10]]);
    return ex({ prompt: `Quanto vale log2(${base})? (logaritmo na base 2; responda o número)`,
      answer: ans, unit: '', absTol: 0.001,
      steps: ['Mesma pergunta, outra base: "2 elevado a quanto dá ' + base + '?"',
        `2^${ans} = ${base}.`, `Logo log2(${base}) = ${ans}. É a conta por trás de bits: ${base} valores precisam de ${ans} bits.`],
      hint: 'Conte quantas vezes dobrar a partir de 1 até chegar lá.',
      traps: [T(round(base / 2, 1), 'Metade não é log. Procure o expoente do 2.')] });
  }
  const ratio = pick(r, [10, 100, 1000, 10000]), db = 10 * Math.log10(ratio);
  return ex({ prompt: `Um sinal ficou ${F(ratio, 0)} vezes mais potente. Regra dada: ganho em decibéis = 10 × log10(razão de potência). Qual é o ganho, em dB?`,
    answer: db, unit: 'dB', absTol: 0.05,
    steps: ['Decibel é logaritmo a trabalhar: comprime razões enormes em números manejáveis.',
      `log10(${F(ratio, 0)}) = ${F(Math.log10(ratio), 0)}.`,
      `Ganho = 10 × ${F(Math.log10(ratio), 0)} = ${db} dB.`],
    hint: 'Log da razão primeiro, depois vezes 10.',
    traps: [T(ratio, 'Isso é a razão crua. Em dB ela vira 10 × log10(razão).')] });
}

/* ================= declarações das folhas ================= */
const S = (id, n, title, en, objective, scenario, idea, formula, method, gen) =>
  ({ id, n, level: LV, title, en, objective, scenario, idea, formula, method, gen });

export const LEVEL5 = [
  S('59A', 59, 'Datum e braço: o zero da régua', 'Datum & arm',
    'Ler a régua do avião: onde fica o zero e qual é o braço de cada item, com sinal.',
    'Bagagem atrás, bateria à frente do datum — cada peso senta num lugar da gangorra.',
    'Imagina o avião como uma gangorra comprida, do nariz à cauda. O datum é o zero da régua que o fabricante escolheu. Braço é só a distância de cada peso até esse zero: para trás é positivo, para a frente é negativo. Sem zero comum, não há soma possível depois.',
    'braço = estação do item − estação do datum',
    'Ache o zero (datum), meça a distância até ele e ponha o sinal: atrás +, frente −.', gen59A),
  S('59B', 59, 'Momento: a força de virar a gangorra', 'Moment',
    'Calcular momento = peso × braço e somar momentos e pesos.',
    'Piloto, combustível e bagagem, cada um com o seu momento.',
    'Criança leve na ponta da gangorra levanta adulto perto do meio. Momento é isso em número: peso vezes distância ao zero. Peso longe manda mais, sem pesar mais. É o mesmo gesto do torque da chave — aqui quem empurra é a gravidade.',
    'momento = peso × braço (lb·in)',
    'Um momento de cada vez, depois some momentos com momentos e pesos com pesos.', gen59B),
  S('59C', 59, 'CG: o ponto de equilíbrio', 'Centre of gravity',
    'Achar o CG como média ponderada: soma dos momentos ÷ soma dos pesos.',
    'Avião vazio + piloto + combustível: onde equilibra?',
    'CG é o ponto onde a gangorra ficaria parada, como se todo o peso estivesse pendurado num ponto só. É a média ponderada disfarçada: o peso maior puxa o ponto para perto dele. Média simples dos braços só valeria se todos pesassem igual — nunca valem.',
    'CG = soma dos momentos ÷ soma dos pesos',
    'Momentos somados, pesos somados, uma divisão no fim.', gen59C),
  S('60A', 60, 'Envelope: a faixa segura e a margem', 'CG envelope & margin',
    'Conferir se o CG está dentro da faixa dada e medir a margem até cada limite.',
    'CG calculado na mão, limites dados na folha: está dentro? Sobra quanto?',
    'Envelope é a faixa segura da gangorra, entre o limite da frente e o de trás. CG na frente demais: nariz pesado, manche duro. CG atrás demais: avião solto, sair do stall fica difícil ou impossível — é o limite perigoso. Margem é quanto ainda dá para andar até à borda.',
    'margem atrás = limite de trás − CG · margem na frente = CG − limite da frente',
    'Compare o CG com cada limite dado; margem é a diferença até à borda.', gen60A),
  S('60B', 60, 'Adicionar, tirar e mover peso', 'Adding, removing & shifting weight',
    'Calcular o CG novo quando entra, sai ou se move carga.',
    'Bagagem que entra atrás, carga que muda de lugar.',
    'Peso que entra puxa o CG para o lado dele; peso que sai empurra o CG para longe. O truque que simplifica tudo: o avião inteiro conta como um peso só pendurado no CG dele. Aí adicionar, tirar ou mover vira conta de dois pesos.',
    'CG novo = (momento atual ± momento do item) ÷ (peso atual ± peso do item) · mover: ΔCG = w × distância ÷ W',
    'Avião = um peso no CG. Some ou tire momento e peso juntos; mover usa ΔCG = w·d/W.', gen60B),
  S('60C', 60, 'Combustível queimando e lastro', 'Fuel burn & ballast',
    'CG na chegada depois da queima, CG zero-fuel e lastro calculado.',
    'O tanque esvazia no voo e o CG anda; lastro no nariz traz de volta.',
    'Combustível queimando muda o CG durante o voo: o tanque esvazia e o CG anda para longe dele. Por isso confere-se o CG na decolagem e na chegada. Lastro é o remédio calculado: peso posto de propósito no lugar certo para trazer o CG de volta para dentro da faixa.',
    'CG chegada = (momento − combustível × braço do tanque) ÷ (peso − combustível)',
    'Queima é peso que sai: subtraia momento e peso. Lastro resolve a equação do CG alvo.', gen60C),
  S('61', 61, 'Chapa: bend allowance e setback', 'Bend allowance & setback',
    'Calcular o arco da dobra na linha neutra e o setback de 90°.',
    'Suporte em L dobrado na oficina, com r, t e K dados.',
    'Dobrar chapa é enrolar um pedacinho dela. A camada do meio, a linha neutra, nem estica nem encolhe: é o comprimento dela no arco que conta, o bend allowance. Setback é a distância do canto imaginário das pernas até onde a curva começa.',
    'BA = (ângulo ÷ 180) × π × (r + K×t) · setback (90°) = r + t',
    'Raio neutro primeiro (r + K·t), depois a fração da circunferência. K e tabelas vêm dados.', gen61),
  S('EXT-S1', 61, 'Bend deduction e comprimento desenvolvido', 'Bend deduction & flat length',
    'Do deduction ao tamanho da chapa plana antes de dobrar.',
    'Cortar a chapa plana certa para o L sair na medida.',
    'As pernas medidas até ao canto imaginário contam o canto duas vezes, mas a curva real é mais curta. O bend deduction é exatamente essa economia: tira-se da soma das pernas e sai o comprimento da chapa plana a cortar.',
    'deduction = 2 × setback − BA · flat = L1 + L2 − deduction',
    'Pernas somadas menos o deduction. Somar o deduction é o erro que a folha caça.', genEXTS1),
  S('EXT-S2', 61, 'Peso de chapa e desperdício', 'Sheet weight & waste',
    'Peso da chapa por área × espessura × densidade e material com desperdício %.',
    'Quanto pesa o reparo e quanta chapa encomendar.',
    'Chapa é uma caixa fininha: área vezes espessura dá o volume, volume vezes densidade dá o peso. E corte sempre desperdiça um pedaço — encomenda-se a mais pela porcentagem dada, e desfazer essa conta é dividir, não tirar a porcentagem do total.',
    'peso = área × espessura × densidade · encomenda = necessário × (1 + desperdício)',
    'Volume primeiro, peso depois; desperdício soma por cima e desfaz-se dividindo.', genEXTS2),
  S('EXT-Q1', 61, 'Mistura por razão: selante, tinta, resina', 'Mixing ratios',
    'Repartir lote por razão dada: total→partes, parte→total, escalar.',
    'Selante 10:1, tinta com endurecedor, resina de compósito — razão dada no produto.',
    'Razão de mistura é repartir um bolo em fatias iguais: 10:1 quer dizer que de cada 11 partes do lote, 10 são base e 1 é catalisador. Ache o valor de uma parte e o resto é multiplicar. Inverter base e catalisador é o erro que estraga o lote — e parte não é porcentagem.',
    'uma parte = total ÷ (a + b) · componente = partes dele × uma parte',
    'Total de partes, valor de uma parte, vezes as partes do componente pedido.', genEXTQ1),
  S('62', 62, 'Tolerâncias, ajustes e desenho', 'Tolerances & fits',
    'Ler cota ±, faixa de tolerância, folga, interferência e escala.',
    'Furo e eixo medidos, cota do desenho na mão: entra? Está dentro?',
    'Nenhuma peça sai perfeita, então o desenho dá uma folguinha para cada lado: o ±. Furo maior que o eixo deixa folga e entra solto; eixo maior que o furo é interferência e entra à pressão. A conta é sempre diferença entre duas medidas.',
    'máx = nominal + tol · mín = nominal − tol · folga = furo − eixo · interferência = eixo − furo',
    'Nominal mais/menos tolerância; ajuste é diferença com o sinal a dizer folga ou aperto.', gen62),
  S('63A', 63, 'Combustível: consumo, autonomia e alcance', 'Fuel flow, endurance & range',
    'Fuel flow × tempo, autonomia sem a reserva e alcance.',
    'Quantos litros, quantas horas, quantas milhas — com a reserva fora da conta.',
    'Fuel flow é uma torneira aberta sempre igual: litros por hora. Autonomia é quanto tempo a torneira aguenta, mas a reserva sai da conta antes — ela é o colchão que fica no tanque. Alcance é autonomia vezes velocidade: horas vezes milhas por hora.',
    'consumo = FF × tempo · autonomia = (útil − reserva) ÷ FF · alcance = autonomia × velocidade',
    'Reserva fora primeiro; depois dividir pelo FF; alcance multiplica pela velocidade.', gen63A),
  S('63B', 63, 'Carta de consumo da aeronave', 'Fuel consumption chart',
    'Entrar com temperatura, altitude e peso na carta dada e ler o fuel flow.',
    'Carta fictícia de treino em três painéis encadeados — seguir com o dedo.',
    'Carta é um mapa de seguir com o dedo: entra-se com uma coisa, anda-se até à linha, sai-se com outra. Nesta carta fictícia de treino, três painéis encadeados dão a base do peso e as correções de altitude e temperatura; somando, sai o fuel flow — e daí autonomia e alcance como na folha anterior. Carta de treino, nunca para voo real.',
    'fuel flow = base (peso) + correção (altitude) + correção (temperatura)',
    'Painel 1 temperatura, painel 2 altitude, painel 3 peso; some as três leituras.', gen63B),
  S('64', 64, 'Motor: razões aplicadas', 'Engine ratios',
    'Razão de compressão, deslocamento, EPR, bypass e mistura ar:combustível.',
    'Cilindro, turbofan e mistura — tudo razão com nome de motor.',
    'Motor é cheio de razões com nome próprio, mas a conta é a mesma da folha de razão: comparar duas grandezas dividindo. Compressão compara cilindro cheio com apertado, bypass compara ar de fora com ar do núcleo, EPR compara pressão de saída com a de entrada.',
    'compressão = (deslocado + câmara) ÷ câmara · BPR = fan ÷ núcleo · EPR = saída ÷ entrada',
    'Identifique o que vai em cima e o que vai embaixo da razão; deslocamento é área × curso.', gen64),
  S('65', 65, 'Extensão de chave de torque', 'Torque wrench extension',
    'Corrigir a leitura quando um adaptador alonga a chave em linha reta.',
    'Adaptador na ponta da chave: o parafuso recebe mais do que a chave marca.',
    'Adaptador em linha reta alonga a alavanca, então a mesma força na mão faz mais torque no parafuso do que a chave pensa. O fator de correção é a alavanca total dividida pela alavanca da chave — sempre maior que 1. Para acertar o torque desejado, a chave tem de marcar menos.',
    'torque real = lido × (L + E) ÷ L · leitura = desejado × L ÷ (L + E)',
    'Fator (L+E)/L primeiro; real multiplica, leitura divide.', gen65),
  S('66', 66, 'Carga elétrica e margem do gerador', 'Electrical load analysis',
    'Somar cargas do barramento, margem e porcentagem da capacidade.',
    'Rádio, luzes, bomba, pitot: tudo ligado ao mesmo tempo no gerador.',
    'Cargas no barramento são torneiras abertas no mesmo cano: as correntes somam. Margem é o que sobra da capacidade do gerador depois de alimentar tudo — e se a regra dada manda guardar uma reserva, ela sai da capacidade antes da conta.',
    'carga total = soma das correntes · margem = capacidade − carga · I = P ÷ V',
    'Some as cargas, compare com a capacidade (menos reserva, se a regra mandar).', gen66),
  S('67', 67, 'Simultâneas e quadráticas simples', 'Simultaneous & quadratic equations',
    'Duas incógnitas com duas equações; x² e painel retangular.',
    'Dois tanques, soma e diferença conhecidas; placa quadrada e painel.',
    'Duas incógnitas pedem duas pistas: somando ou subtraindo as equações, uma incógnita some e a outra aparece. Quadrática simples é desfazer um quadrado — lado da placa pela raiz da área — ou fatorar o retângulo cuja largura e comprimento diferem de um valor dado.',
    'x + y = S, x − y = D → 2x = S + D · x² = A → x = √A · x(x + b) = A → fatorar',
    'Elimine uma incógnita somando/subtraindo; quadrática resolve por raiz ou fatoração.', gen67),
  S('68', 68, 'Índices negativos, fracionários e log: o que são', 'Indices & logarithms',
    'O que significam 2^(−3), 9^(1/2) e log10(1000) — sem decorar técnica.',
    'Índices e log aparecem em elétrica, bits e decibéis.',
    'Índice negativo não dá número negativo: manda virar a fração. Índice fracionário é raiz disfarçada: 1/2 é raiz quadrada. E logaritmo é a pergunta ao contrário da potência — "10 elevado a quanto dá isto?" — a conta por trás de bits e decibéis.',
    'a^(−n) = 1 ÷ a^n · a^(1/2) = √a · log10(x) = expoente que faz 10^expoente = x',
    'Traduza o símbolo para a pergunta dele antes de calcular.', gen68),
];
