// Math for Mechanics — Nível 2 · Geometria do hangar (folhas 25–34B)
// Currículo 19/dez/2026 sec.4 (nível 2) + 9.4 sheetmetal (34A/34B).
// Geradores parametrizados: valores redondos/realistas primeiro, resposta
// derivada — nunca o contrário. Determinístico pela semente (helpers).
// Trig (32/33): valores de sen/cos/tan dados no enunciado — a calculadora
// de exame é básica, ninguém decora tabela aqui.
import { pick, ri, fmt } from './helpers.mjs';

const LV = 'Nível 2 · Geometria do hangar';
const PI = Math.PI;
const sq = (u) => ({ [u.replace('²', '2')]: 1, ['sq' + u.replace('²', '')]: 1 });
const cb = (u) => ({ [u.replace('³', '3')]: 1 });

/* ---------- croquis SVG (imprimíveis, gerados dos parâmetros) ---------- */
// Fileira de furos numa chapa: pitch = centro a centro, edge = borda ao centro.
function rowSvg(holes, { edgeLabel = 'edge', pitchLabel = 'pitch', totalLabel = '' } = {}) {
  const n = Math.max(2, Math.min(holes, 9));
  const x0 = 62, x1 = 258, y = 66, step = (x1 - x0) / (n - 1);
  let circles = '';
  for (let k = 0; k < n; k++) {
    const x = Math.round(x0 + k * step);
    circles += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#222" stroke-width="1.6"/>`
      + `<line x1="${x}" y1="38" x2="${x}" y2="94" stroke="#888" stroke-width="0.7" stroke-dasharray="4 3"/>`;
  }
  const dim = (xa, xb, yy, label) =>
    `<line x1="${xa}" y1="${yy}" x2="${xb}" y2="${yy}" stroke="#222" stroke-width="1"/>`
    + `<line x1="${xa}" y1="${yy - 4}" x2="${xa}" y2="${yy + 4}" stroke="#222" stroke-width="1"/>`
    + `<line x1="${xb}" y1="${yy - 4}" x2="${xb}" y2="${yy + 4}" stroke="#222" stroke-width="1"/>`
    + `<text x="${(xa + xb) / 2}" y="${yy - 5}" font-size="11" text-anchor="middle" fill="#222">${label}</text>`;
  return `<svg viewBox="0 0 320 132" width="320" role="img" aria-label="Chapa com fileira de ${n} furos: edge da borda ao centro do primeiro furo, pitch de centro a centro">`
    + `<rect x="25" y="34" width="270" height="64" fill="none" stroke="#222" stroke-width="1.8"/>`
    + `<line x1="25" y1="${y}" x2="295" y2="${y}" stroke="#888" stroke-width="0.7" stroke-dasharray="6 3"/>`
    + circles
    + dim(x0, Math.round(x0 + step), 22, pitchLabel)
    + dim(25, x0, 118, edgeLabel)
    + (totalLabel ? dim(25, 295, 130, totalLabel) : '')
    + `</svg>`;
}
// Triângulo retângulo genérico com etiquetas dos lados.
function triSvg(hip, opp, adj) {
  return `<svg viewBox="0 0 320 150" width="320" role="img" aria-label="Triângulo retângulo: ${hip}, ${opp}, ${adj}">`
    + `<polygon points="60,120 260,120 260,30" fill="none" stroke="#222" stroke-width="1.8"/>`
    + `<polyline points="242,120 242,102 260,102" fill="none" stroke="#222" stroke-width="1.2"/>`
    + `<path d="M 92 120 A 32 32 0 0 0 87 105" fill="none" stroke="#222" stroke-width="1.2"/>`
    + `<text x="102" y="116" font-size="12" fill="#222">θ</text>`
    + `<text x="130" y="66" font-size="12" text-anchor="middle" fill="#222">${hip}</text>`
    + `<text x="272" y="78" font-size="12" fill="#222">${opp}</text>`
    + `<text x="160" y="140" font-size="12" text-anchor="middle" fill="#222">${adj}</text>`
    + `</svg>`;
}

/* ---------- folha 25: perímetro e área — retângulo/triângulo ---------- */
function gen25(r, i) {
  const kind = i % 5;
  if (kind === 0) { // perímetro do retângulo: a fita à volta
    const L = pick(r, [8, 10, 12, 14, 16, 18, 20, 24, 30, 36, 40, 48]);
    const W = pick(r, [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20].filter(x => x < L));
    const ans = 2 * (L + W);
    const ctx = pick(r, ['painel de inspeção', 'tampa de acesso', 'janela de inspeção']);
    return { prompt: `Você vai pôr fita de vedação à volta de um ${ctx} retangular de ${L} in por ${W} in. Quantas polegadas de fita precisa, dando a volta inteira?`,
      answer: ans, unit: 'in', tol: 0.01,
      steps: [`Perímetro é o caminho à volta da forma, como andar à volta de uma cerca e voltar ao ponto de partida.`,
        `Ande pelos quatro lados: ${L} + ${W} + ${L} + ${W}. Repare que os lados se repetem: dois comprimentos e dois lados curtos.`,
        `Some um comprimento com um lado curto: ${L} + ${W} = ${L + W} in. Isso é meia volta.`,
        `A volta inteira é o dobro: 2 × ${L + W} = ${ans} in de fita.`],
      hint: 'Some um lado comprido com um lado curto — isso é meia volta. Depois dobre.',
      traps: [{ value: L * W, msg: 'Isso é a área, o espaço de dentro. A fita vai à volta, pelo caminho dos lados: isso é o perímetro.' },
              { value: L + W, msg: 'Isso é só meia volta. A fita dá a volta inteira: dobre esse valor.' }] };
  }
  if (kind === 1) { // área do retângulo: quadradinhos
    const L = pick(r, [6, 8, 10, 12, 15, 16, 18, 20, 24, 25, 30, 36, 40]);
    const W = pick(r, [3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20].filter(x => x <= L));
    const ans = L * W;
    const ctx = pick(r, ['chapa de reparo', 'painel', 'placa de reforço']);
    return { prompt: `Uma ${ctx} retangular mede ${L} in de comprimento por ${W} in de largura. Qual é a área dela, em in²?`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`Área é quantos quadradinhos de 1 in por 1 in cabem dentro da forma, como ladrilhos num chão. Cada quadradinho é 1 in².`,
        `Numa fileira cabem ${L} quadradinhos, um por cada polegada do comprimento.`,
        `São ${W} fileiras empilhadas, uma por cada polegada da largura.`,
        `Total de quadradinhos: ${L} × ${W} = ${fmt(ans)} in².`],
      hint: 'Pense em quadradinhos de 1 in² em fileiras: comprimento × largura.',
      traps: [{ value: 2 * (L + W), msg: 'Isso é o perímetro, a volta por fora. Área é o espaço de dentro: multiplique comprimento pela largura.' }] };
  }
  if (kind === 2) { // área do triângulo: metade do retângulo
    const b = pick(r, [6, 8, 10, 12, 14, 16, 18, 20, 24, 30]);
    const h = pick(r, [4, 5, 6, 8, 9, 10, 12, 15].filter(x => (b * x) % 2 === 0));
    const ans = b * h / 2;
    return { prompt: `Um reforço triangular (gusset) tem base de ${b} in e altura de ${h} in. Qual é a área dele, em in²?`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`Um triângulo é metade de um retângulo cortado na diagonal, como um sanduíche cortado ao meio: as duas metades são iguais.`,
        `O retângulo inteiro teria base ${b} in e altura ${h} in: área ${b} × ${h} = ${fmt(b * h)} in².`,
        `O triângulo é só metade disso. Divida por 2: ${fmt(b * h)} ÷ 2 = ${fmt(ans)} in².`],
      hint: 'Base × altura dá o retângulo inteiro. O triângulo é metade: divida por 2.',
      traps: [{ value: b * h, msg: 'Você achou o retângulo inteiro. O triângulo é metade dele: divida por 2.' }] };
  }
  if (kind === 3) { // perímetro do triângulo
    const a = pick(r, [5, 6, 8, 9, 10, 12, 13, 15, 17, 20]);
    const b = pick(r, [6, 8, 10, 12, 14, 15, 16, 18, 20, 24].filter(x => x !== a));
    const c = pick(r, [7, 9, 11, 13, 15, 17, 19, 21, 25].filter(x => x < a + b && x > Math.abs(a - b)));
    const ans = a + b + c;
    return { prompt: `Um suporte triangular tem lados de ${a} in, ${b} in e ${c} in. Você vai passar um cordão de selante à volta dele inteiro. Quantas polegadas de cordão são?`,
      answer: ans, unit: 'in', tol: 0.01,
      steps: [`Perímetro é andar à volta da forma inteira e voltar ao início.`,
        `O triângulo tem três lados: ande por todos eles, sem esquecer nenhum.`,
        `Some: ${a} + ${b} + ${c} = ${ans} in de cordão.`],
      hint: 'Some os três lados. Perímetro é a volta inteira.',
      traps: [{ value: a * b / 2, msg: 'Isso seria área de triângulo. O cordão vai à volta: some os três lados.' }] };
  }
  // lado que falta, dado o perímetro
  const L = pick(r, [12, 14, 16, 18, 20, 24, 25, 30, 36, 40]);
  const W = pick(r, [4, 5, 6, 8, 9, 10, 12, 15].filter(x => x < L));
  const per = 2 * (L + W);
  return { prompt: `Um painel retangular tem perímetro de ${per} in e comprimento de ${L} in. Qual é a largura dele?`,
    answer: W, unit: 'in', tol: 0.01,
    steps: [`Perímetro é a volta inteira: dois comprimentos e dois lados curtos.`,
      `Meia volta — um comprimento mais uma largura — é metade do perímetro: ${per} ÷ 2 = ${per / 2} in.`,
      `Nessa meia volta, o comprimento já ocupa ${L} in. O que sobra é a largura: ${per / 2} − ${L} = ${W} in.`],
    hint: 'Metade do perímetro é comprimento + largura. Tire o comprimento e sobra a largura.',
    traps: [{ value: per - L, msg: 'Você tirou só um comprimento da volta inteira. Primeiro pegue meia volta: divida o perímetro por 2.' },
            { value: per / 2, msg: 'Isso é comprimento + largura juntos. Ainda falta tirar o comprimento.' }] };
}

/* ---------- folha 26: área da asa (trapézio) — reutilizada do piloto ---------- */
function gen26(r, i) {
  const root = pick(r, [4, 5, 6, 7, 8, 9, 10]);
  const tip = pick(r, [2, 3, 4, 5].filter(x => x < root)) || 2;
  const span = pick(r, [10, 12, 15, 16, 20, 24, 25, 30, 32, 36, 40]);
  const ans = (root + tip) / 2 * span;
  return { prompt: `Uma asa tem corda na raiz (root chord) de ${root} ft, corda na ponta (tip chord) de ${tip} ft e envergadura (span) de ${span} ft. Qual é a área da asa?`,
    answer: ans, unit: 'ft²', tol: 0.01, altUnits: sq('ft²'),
    steps: [`Primeiro as palavras: corda é a largura da asa, da frente para trás. Na raiz, perto do corpo do avião, ela é larga: ${root} ft. Na ponta, ela é estreita: ${tip} ft. A asa vai afinando. Envergadura (span) é o comprimento de uma ponta à outra: ${span} ft.`,
      `Se a asa fosse um retângulo com a largura da raiz, a área sairia grande demais. Com a largura da ponta, sairia pequena demais.`,
      `O truque é usar a largura do meio, a média das duas. Média é o meio-termo: some as duas e divida por 2. (${root} + ${tip}) ÷ 2 = ${fmt((root + tip) / 2, 1)} ft.`,
      `Agora imagine a asa como um retângulo com essa largura do meio. Área de retângulo é largura × comprimento: ${fmt((root + tip) / 2, 1)} × ${span} = ${fmt(ans)} ft².`],
    hint: 'A asa afina. Use a largura do meio: some as duas cordas e divida por 2. Depois multiplique pela envergadura.',
    traps: [{ value: (root + tip) * span, msg: 'Você somou as cordas, mas esqueceu de dividir por 2 para achar a largura do meio.' },
            { value: root * span, msg: 'Você usou só a largura da raiz. A asa afina até a ponta — use a largura do meio, a média das duas.' }] };
}

/* ---------- folha 27: círculo — circunferência e área (pistão) ---------- */
function gen27(r, i) {
  const kind = i % 4;
  if (kind === 0) { // circunferência pelo diâmetro
    const D = pick(r, [2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]);
    const ans = PI * D;
    const ctx = pick(r, ['tubo', 'duto de ar', 'tambor de óleo']);
    return { prompt: `Um ${ctx} tem ${D} in de diâmetro. Que comprimento de cinta precisa para dar a volta inteira nele? (π ≈ 3,1416)`,
      answer: ans, unit: 'in', tol: 0.01,
      steps: [`Diâmetro é a linha que atravessa o círculo pelo meio, de um lado ao outro: ${D} in.`,
        `Circunferência é o caminho à volta do círculo, como a cinta enrolada nele.`,
        `O segredo do círculo: a volta inteira é sempre um pouco mais de 3 vezes o diâmetro. Esse "um pouco mais de 3" tem nome: π (pi), mais ou menos 3,1416.`,
        `Então multiplique: 3,1416 × ${D} = ${fmt(ans, 2)} in de cinta.`],
      hint: 'A volta do círculo é π vezes o diâmetro. Multiplique por 3,1416.',
      traps: [{ value: 2 * PI * D, msg: 'Você dobrou. Volta = π × diâmetro, sem dobrar — o dobro só aparece quando se parte do raio.' },
              { value: PI * (D / 2) ** 2, msg: 'Isso é a área, o espaço de dentro. A cinta vai à volta: π × diâmetro.' }] };
  }
  if (kind === 1) { // área do pistão pelo diâmetro
    const D = pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]);
    const rad = D / 2, ans = PI * rad * rad;
    return { prompt: `Um pistão hidráulico tem ${D} in de diâmetro. Qual é a área da face dele, em in²? (π ≈ 3,1416)`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`A face do pistão é um círculo. Área de círculo usa o raio, não o diâmetro. Raio é metade do diâmetro: do centro até à borda. Aqui, ${D} ÷ 2 = ${fmt(rad, 1)} in.`,
        `A receita da área é π × raio × raio. O raio entra duas vezes — é o raio "ao quadrado".`,
        `Primeiro raio × raio: ${fmt(rad, 1)} × ${fmt(rad, 1)} = ${fmt(rad * rad, 2)}.`,
        `Depois vezes π: 3,1416 × ${fmt(rad * rad, 2)} = ${fmt(ans, 2)} in². É nessa área que a pressão empurra — por isso ela importa tanto no pistão.`],
      hint: 'Primeiro ache o raio (metade do diâmetro). Depois π × raio × raio.',
      traps: [{ value: PI * D * D, msg: 'Você usou o diâmetro como se fosse o raio — a área saiu 4 vezes maior. Raio é metade do diâmetro.' },
              { value: PI * D, msg: 'Isso é a circunferência, a volta. Área é π × raio × raio.' }] };
  }
  if (kind === 2) { // circunferência pelo raio
    const rad = pick(r, [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10]);
    const ans = 2 * PI * rad;
    return { prompt: `Uma polia tem raio de ${fmt(rad, 1)} in. Que comprimento de correia encosta numa volta inteira dela? (π ≈ 3,1416)`,
      answer: ans, unit: 'in', tol: 0.01,
      steps: [`Raio é do centro até à borda: ${fmt(rad, 1)} in. O diâmetro, de um lado ao outro, é o dobro: 2 × ${fmt(rad, 1)} = ${fmt(2 * rad, 1)} in.`,
        `A volta do círculo é π vezes o diâmetro.`,
        `Como o diâmetro é 2 × raio, a receita fica: volta = 2 × π × raio.`,
        `Multiplique: 2 × 3,1416 × ${fmt(rad, 1)} = ${fmt(ans, 2)} in de correia por volta.`],
      hint: 'Com o raio, a volta é 2 × π × raio. O 2 aparece porque o diâmetro é o dobro do raio.',
      traps: [{ value: PI * rad, msg: 'Faltou o 2. Partindo do raio, a volta é 2 × π × raio.' },
              { value: PI * rad * rad, msg: 'Isso é a área do círculo. A correia vai à volta: 2 × π × raio.' }] };
  }
  // diâmetro a partir da volta (inverso)
  const D = pick(r, [3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20]);
  const C = Math.round(PI * D * 100) / 100;
  return { prompt: `Uma cinta de ${fmt(C, 2)} in dá exatamente a volta num tubo redondo. Qual é o diâmetro do tubo? (π ≈ 3,1416)`,
    answer: D, unit: 'in', tol: 0.01,
    steps: [`Você sabe o caminho à volta do círculo: ${fmt(C, 2)} in. Falta a linha que atravessa pelo meio, o diâmetro.`,
      `A volta é π vezes o diâmetro — ou seja, a volta é o diâmetro repetido 3,1416 vezes.`,
      `Para desfazer, divida a volta por π: ${fmt(C, 2)} ÷ 3,1416 = ${fmt(D, 2)} in.`,
      `Faz sentido: o diâmetro é bem menor que a volta, um pouco menos de um terço dela.`],
    hint: 'A volta é π × diâmetro. Para achar o diâmetro, divida a volta por π.',
    traps: [{ value: C * PI, msg: 'Você multiplicou. A volta já é maior que o diâmetro — para voltar ao diâmetro, divida por π.' },
            { value: C / (2 * PI), msg: 'Isso é o raio, metade do caminho. O diâmetro é o dobro: divida só por π.' }] };
}

/* ---------- folha 28: tanque caixa → galões — reutilizada do piloto ---------- */
function gen28(r, i) {
  if (i % 2 === 0) {
    const L = pick(r, [12, 18, 24, 30, 36, 48]);
    const W = pick(r, [8, 10, 12, 14, 16, 18, 24]);
    const H = pick(r, [6, 8, 9, 10, 12, 14, 16, 18]);
    const vol = L * W * H, ans = vol / 231;
    return { prompt: `Um tanque em forma de caixa mede ${L} in de comprimento, ${W} in de largura e ${H} in de altura. Quantos galões americanos (US gal) cabem nele? (1 gal = 231 in³)`,
      answer: ans, unit: 'gal', tol: 0.01, altUnits: { usgal: 1 },
      steps: [`Volume é quantos cubinhos cabem dentro. Imagina encher o tanque com cubinhos de 1 in de lado. Cada cubinho é 1 in³.`,
        `No fundo do tanque, uma camada tem ${L} × ${W} = ${fmt(L * W)} cubinhos.`,
        `São ${H} camadas empilhadas. Total de cubinhos: ${fmt(L * W)} × ${H} = ${fmt(vol)} in³.`,
        `Agora troque o nome: 1 galão é uma jarra grande que leva 231 cubinhos. Quantas jarras cabem? Divida os cubinhos em grupos de 231: ${fmt(vol)} ÷ 231 = ${fmt(ans, 2)} gal.`],
      hint: 'Primeiro conte os cubinhos: comprimento × largura × altura. Depois divida por 231 para virar galões.',
      traps: [{ value: vol, msg: 'Isso é a quantidade de cubinhos (in³). Ainda falta juntar em galões: divida por 231.' },
              { value: vol / 128, msg: '128 é outra conta, de onças. Aqui cada galão leva 231 cubinhos — divida por 231.' }] };
  }
  const gal = pick(r, [5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100]);
  const ans = gal * 231;
  return { prompt: `Você precisa de um tanque de ${gal} US gal. Que volume interno, em in³, ele precisa ter? (1 gal = 231 in³)`,
    answer: ans, unit: 'in³', tol: 0.01, altUnits: cb('in³'),
    steps: [`Pensa em cubinhos de 1 in de lado. Cada cubinho é 1 in³.`,
      `Um galão é uma jarra grande que leva 231 cubinhos.`,
      `Você precisa de ${gal} jarras dessas: ${gal} × 231 = ${fmt(ans)} cubinhos, ou seja ${fmt(ans)} in³.`,
      `O número cresceu, e está certo: o cubinho é bem menor que o galão.`],
    hint: 'Cada galão leva 231 cubinhos. Multiplique os galões por 231.',
    traps: [{ value: gal / 231, msg: 'Você dividiu. O cubinho é menor que o galão, então o número cresce — multiplique por 231.' }] };
}

/* ---------- folha 29: volume — cilindro, esfera, cone ---------- */
function gen29(r, i) {
  const kind = i % 4;
  if (kind === 0) { // cilindro → galões
    const D = pick(r, [10, 12, 14, 16, 18, 20, 24]);
    const H = pick(r, [12, 18, 20, 24, 30, 36, 40, 48]);
    const rad = D / 2, vol = PI * rad * rad * H, ans = vol / 231;
    return { prompt: `Um tanque cilíndrico tem ${D} in de diâmetro e ${H} in de altura. Quantos US gal cabem nele? (π ≈ 3,1416; 1 gal = 231 in³)`,
      answer: ans, unit: 'gal', tol: 0.01, altUnits: { usgal: 1 },
      steps: [`Cilindro é um círculo empilhado para cima, como uma pilha de moedas: cada camada é o círculo do fundo.`,
        `Primeiro a área do círculo do fundo. Raio é metade do diâmetro: ${D} ÷ 2 = ${rad} in. Área = π × raio × raio = 3,1416 × ${rad} × ${rad} = ${fmt(PI * rad * rad, 1)} in².`,
        `Agora empilhe essa camada pela altura: volume = área do fundo × altura = ${fmt(PI * rad * rad, 1)} × ${H} = ${fmt(vol)} in³ de cubinhos.`,
        `Junte os cubinhos em galões, 231 por galão: ${fmt(vol)} ÷ 231 = ${fmt(ans, 2)} gal.`],
      hint: 'Área do círculo do fundo vezes a altura dá os cubinhos. Depois divida por 231.',
      traps: [{ value: vol, msg: 'Isso é o volume em cubinhos (in³). Ainda falta juntar em galões: divida por 231.' },
              { value: PI * D * D * H / 231, msg: 'Você usou o diâmetro como raio. Raio é metade do diâmetro — e entra duas vezes na conta.' }] };
  }
  if (kind === 1) { // deslocamento de um cilindro do motor
    const bore = pick(r, [3, 3.5, 4, 4.5, 5, 5.5, 6]);
    const stroke = pick(r, [3, 3.5, 4, 4.5, 5, 6]);
    const rad = bore / 2, ans = PI * rad * rad * stroke;
    return { prompt: `Um cilindro do motor tem diâmetro interno (bore) de ${fmt(bore, 1)} in e curso do pistão (stroke) de ${fmt(stroke, 1)} in. Qual é o volume varrido por esse cilindro, em in³? (π ≈ 3,1416)`,
      answer: ans, unit: 'in³', tol: 0.01, altUnits: cb('in³'),
      steps: [`O pistão sobe e desce dentro de um tubo redondo. O espaço que ele varre é um cilindro: círculo do fundo empilhado pela altura do curso.`,
        `Raio é metade do bore: ${fmt(bore, 1)} ÷ 2 = ${fmt(rad, 2)} in. Área do círculo = π × raio × raio = 3,1416 × ${fmt(rad, 2)} × ${fmt(rad, 2)} = ${fmt(PI * rad * rad, 2)} in².`,
        `Empilhe pelo curso: volume = ${fmt(PI * rad * rad, 2)} × ${fmt(stroke, 1)} = ${fmt(ans, 2)} in³.`,
        `Some os cilindros todos e você tem o deslocamento do motor — é daí que vem o número em in³ no nome de muitos motores.`],
      hint: 'Área do círculo (π × raio × raio) vezes o curso.',
      traps: [{ value: PI * bore * bore * stroke, msg: 'Você usou o bore inteiro como raio. Raio é metade do bore.' },
              { value: PI * rad * rad, msg: 'Isso é só a área do círculo. Falta empilhar pelo curso: multiplique pelo stroke.' }] };
  }
  if (kind === 2) { // esfera
    const rad = pick(r, [2, 3, 4, 5, 6, 7.5, 9, 10, 12]);
    const ans = 4 / 3 * PI * rad ** 3;
    const ctx = pick(r, ['tanque esférico de pressão', 'boia esférica', 'reservatório esférico']);
    return { prompt: `Um ${ctx} tem raio de ${fmt(rad, 1)} in. Qual é o volume dele, em in³? (π ≈ 3,1416)`,
      answer: ans, unit: 'in³', tol: 0.01, altUnits: cb('in³'),
      steps: [`Esfera é a bola perfeita. A receita do volume dela é: 4/3 × π × raio × raio × raio. O raio entra três vezes, porque a bola cresce em três direções: comprimento, largura e altura.`,
        `Raio três vezes: ${fmt(rad, 1)} × ${fmt(rad, 1)} × ${fmt(rad, 1)} = ${fmt(rad ** 3, 1)}.`,
        `Vezes π: 3,1416 × ${fmt(rad ** 3, 1)} = ${fmt(PI * rad ** 3, 1)}.`,
        `E vezes 4/3, que é o jeitinho da bola: ${fmt(PI * rad ** 3, 1)} × 4 ÷ 3 = ${fmt(ans, 1)} in³.`],
      hint: 'Volume da esfera: 4/3 × π × raio × raio × raio.',
      traps: [{ value: PI * rad ** 3, msg: 'Faltou o 4/3 da esfera. Multiplique por 4 e divida por 3.' },
              { value: 4 / 3 * PI * (2 * rad) ** 3, msg: 'Você usou o diâmetro como raio — o volume saiu 8 vezes maior. A receita pede o raio.' }] };
  }
  // cone: um terço do cilindro
  const D = pick(r, [6, 8, 9, 10, 12, 14, 16, 18, 20]);
  const H = pick(r, [6, 9, 12, 15, 18, 21, 24, 30]);
  const rad = D / 2, cyl = PI * rad * rad * H, ans = cyl / 3;
  return { prompt: `Um funil em forma de cone tem boca de ${D} in de diâmetro e ${H} in de altura. Que volume ele comporta, em in³? (π ≈ 3,1416)`,
    answer: ans, unit: 'in³', tol: 0.01, altUnits: cb('in³'),
    steps: [`Cone é o cilindro afinando até virar ponta, como um chapéu de festa. O segredo: dentro do cilindro de mesma boca e mesma altura cabem exatamente 3 cones.`,
      `Primeiro o cilindro imaginário. Raio é metade do diâmetro: ${D} ÷ 2 = ${fmt(rad, 1)} in. Área do círculo = 3,1416 × ${fmt(rad, 1)} × ${fmt(rad, 1)} = ${fmt(PI * rad * rad, 1)} in².`,
      `Volume do cilindro: ${fmt(PI * rad * rad, 1)} × ${H} = ${fmt(cyl, 1)} in³.`,
      `O cone é um terço disso: ${fmt(cyl, 1)} ÷ 3 = ${fmt(ans, 1)} in³.`],
    hint: 'Ache o volume do cilindro de mesma boca e altura. O cone é um terço dele.',
    traps: [{ value: cyl, msg: 'Isso é o cilindro inteiro. O cone afina até a ponta: é um terço do cilindro.' }] };
}

/* ---------- folha 30: área de superfície (material, pintura) ---------- */
function gen30(r, i) {
  const kind = i % 5;
  if (kind === 0) { // caixa fechada
    const L = pick(r, [8, 10, 12, 14, 15, 16, 18, 20, 24]);
    const W = pick(r, [6, 8, 9, 10, 12, 14, 15, 16].filter(x => x <= L));
    const H = pick(r, [4, 5, 6, 8, 9, 10, 12].filter(x => x <= W));
    const ans = 2 * (L * W + L * H + W * H);
    return { prompt: `Uma caixa de ferramenta fechada mede ${L} in × ${W} in × ${H} in (comprimento × largura × altura). Quanta chapa vai nela, contando todas as faces, em in²? (ignore dobras e sobreposições)`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`Área de superfície é desmontar a caixa e deitar todas as faces no chão, como abrir uma caixa de papelão. Some a área de cada face.`,
        `As faces vêm em pares iguais: fundo e tampa são ${L} × ${W} = ${L * W} in² cada uma.`,
        `Frente e trás são ${L} × ${H} = ${L * H} in² cada uma. Os dois lados são ${W} × ${H} = ${W * H} in² cada um.`,
        `Some um de cada par: ${L * W} + ${L * H} + ${W * H} = ${L * W + L * H + W * H}. Isso é meia caixa. Dobre para a caixa inteira: 2 × ${L * W + L * H + W * H} = ${fmt(ans)} in².`],
      hint: 'Três pares de faces iguais. Some um de cada par e dobre.',
      traps: [{ value: L * W + L * H + W * H, msg: 'Isso é meia caixa — um de cada par. Cada face tem uma gêmea do outro lado: dobre.' },
              { value: L * W * H, msg: 'Isso é o volume, o espaço de dentro. Chapa é superfície: some as faces.' }] };
  }
  if (kind === 1) { // caixa aberta (bandeja)
    const L = pick(r, [10, 12, 14, 15, 16, 18, 20, 24, 30]);
    const W = pick(r, [6, 8, 9, 10, 12, 14, 15].filter(x => x <= L));
    const H = pick(r, [2, 3, 4, 5, 6, 8]);
    const ans = L * W + 2 * L * H + 2 * W * H;
    return { prompt: `Uma bandeja aberta em cima mede ${L} in × ${W} in, com paredes de ${H} in de altura. Quanta chapa vai nela, em in²? (ignore dobras e sobreposições)`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`Desmonte a bandeja na cabeça e deite as peças no chão: um fundo e quatro paredes. Não tem tampa — é aberta.`,
        `Fundo: ${L} × ${W} = ${L * W} in².`,
        `Paredes compridas, frente e trás: cada uma ${L} × ${H} = ${L * H} in². As duas: 2 × ${L * H} = ${2 * L * H} in².`,
        `Paredes curtas, os lados: cada uma ${W} × ${H} = ${W * H} in². As duas: 2 × ${W * H} = ${2 * W * H} in².`,
        `Some tudo: ${L * W} + ${2 * L * H} + ${2 * W * H} = ${fmt(ans)} in².`],
      hint: 'Fundo + duas paredes compridas + duas paredes curtas. Sem tampa.',
      traps: [{ value: 2 * (L * W + L * H + W * H), msg: 'Você contou a tampa. A bandeja é aberta em cima: tire um fundo da conta.' },
              { value: L * W, msg: 'Isso é só o fundo. Faltam as quatro paredes.' }] };
  }
  if (kind === 2) { // lateral do cilindro (tubo)
    const D = pick(r, [2, 3, 4, 5, 6, 8, 10, 12]);
    const H = pick(r, [10, 12, 15, 18, 20, 24, 30, 36, 48]);
    const ans = PI * D * H;
    return { prompt: `Um tubo de ${D} in de diâmetro e ${H} in de comprimento vai receber revestimento por fora, só na lateral. Que área é essa, em in²? (π ≈ 3,1416)`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`Truque: desenrole a lateral do tubo e deite no chão, como tirar o rótulo de uma lata e abrir. Vira um retângulo.`,
        `Um lado do retângulo é o comprimento do tubo: ${H} in. O outro lado é a volta do tubo, a circunferência: π × diâmetro = 3,1416 × ${D} = ${fmt(PI * D, 2)} in.`,
        `Área do retângulo desenrolado: ${fmt(PI * D, 2)} × ${H} = ${fmt(ans, 1)} in².`],
      hint: 'Desenrole a lateral: vira retângulo de volta (π × D) por comprimento.',
      traps: [{ value: PI * D, msg: 'Isso é só a volta do tubo. Falta multiplicar pelo comprimento.' },
              { value: PI * (D / 2) ** 2 * H, msg: 'Isso é volume. Revestimento é superfície: desenrole a lateral em retângulo.' }] };
  }
  if (kind === 3) { // cilindro fechado (tanque pintar)
    const D = pick(r, [10, 12, 14, 16, 18, 20, 24]);
    const H = pick(r, [12, 15, 18, 20, 24, 30, 36]);
    const rad = D / 2, lat = PI * D * H, caps = 2 * PI * rad * rad, ans = lat + caps;
    return { prompt: `Um tanque cilíndrico fechado tem ${D} in de diâmetro e ${H} in de altura. Vai ser pintado por fora, inteiro. Que área recebe tinta, em in²? (π ≈ 3,1416)`,
      answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
      steps: [`Pinte por partes: a lateral desenrolada, mais as duas tampas redondas.`,
        `Lateral: desenrole como rótulo de lata. Volta = π × ${D} = ${fmt(PI * D, 2)} in. Retângulo: ${fmt(PI * D, 2)} × ${H} = ${fmt(lat, 1)} in².`,
        `Cada tampa é um círculo de raio ${rad} in: π × ${rad} × ${rad} = ${fmt(PI * rad * rad, 1)} in². São duas tampas: 2 × ${fmt(PI * rad * rad, 1)} = ${fmt(caps, 1)} in².`,
        `Some: ${fmt(lat, 1)} + ${fmt(caps, 1)} = ${fmt(ans, 1)} in².`],
      hint: 'Lateral desenrolada (π × D × altura) mais duas tampas redondas.',
      traps: [{ value: lat, msg: 'Você pintou só a lateral. Faltam as duas tampas redondas.' },
              { value: lat + PI * rad * rad, msg: 'Você contou uma tampa só. O tanque fechado tem duas.' }] };
  }
  // esfera: superfície
  const rad = pick(r, [2, 3, 4, 5, 6, 8, 9, 10, 12]);
  const ans = 4 * PI * rad * rad;
  return { prompt: `Um reservatório esférico de raio ${rad} in vai ser pintado por fora. Que área recebe tinta, em in²? (π ≈ 3,1416)`,
    answer: ans, unit: 'in²', tol: 0.01, altUnits: sq('in²'),
    steps: [`A pele da esfera tem receita própria: 4 × π × raio × raio. Pensa assim: são 4 círculos do tamanho do meio da bola, colados à volta dela.`,
      `Raio × raio: ${rad} × ${rad} = ${rad * rad}.`,
      `Vezes π: 3,1416 × ${rad * rad} = ${fmt(PI * rad * rad, 1)} in². Isso é um círculo só.`,
      `Vezes 4, para a bola inteira: 4 × ${fmt(PI * rad * rad, 1)} = ${fmt(ans, 1)} in².`],
    hint: 'Superfície da esfera: 4 × π × raio × raio.',
    traps: [{ value: PI * rad * rad, msg: 'Isso é um círculo só, o do meio da bola. A pele inteira são 4 desses: multiplique por 4.' },
            { value: 4 / 3 * PI * rad ** 3, msg: 'Isso é o volume, o espaço de dentro. Tinta vai na pele: 4 × π × raio × raio.' }] };
}

/* ---------- folha 31: Pitágoras / hipotenusa ---------- */
const TRIPLES = [[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20],[7,24,25],
  [20,21,29],[10,24,26],[15,20,25],[9,40,41],[12,35,37],[18,24,30],[16,30,34],[12,9,15],[24,32,40]];
function gen31(r, i) {
  const kind = i % 4;
  const [a, b, c] = pick(r, TRIPLES);
  const u = pick(r, ['in', 'ft', 'cm']);
  if (kind === 1) { // cateto que falta
    const known = r() < 0.5 ? a : b, missing = known === a ? b : a;
    return { prompt: `Um cabo tensor é a hipotenusa de um triângulo retângulo: ele mede ${c} ${u}. Um dos catetos (o lado reto) mede ${known} ${u}. Quanto mede o outro cateto?`,
      answer: missing, unit: u, tol: 0.01, svg: triSvg('hipotenusa', 'cateto', 'cateto'),
      steps: [`Num triângulo com canto quadrado (ângulo reto), o lado inclinado em frente ao canto chama-se hipotenusa. É sempre o lado mais comprido.`,
        `A regra de Pitágoras: hipotenusa × hipotenusa = cateto × cateto + cateto × cateto. Como quadrados de papel: o quadrado do lado inclinado tem a mesma área que os quadrados dos dois lados retos juntos.`,
        `Aqui falta um cateto, então tire o quadrado conhecido do quadrado da hipotenusa: ${c} × ${c} − ${known} × ${known} = ${c * c} − ${known * known} = ${missing * missing}.`,
        `Esse ${missing * missing} é o cateto vezes ele mesmo. Que número vezes ele mesmo dá ${missing * missing}? É ${missing}, porque ${missing} × ${missing} = ${missing * missing}. Cateto: ${missing} ${u}.`],
      hint: 'Quadrado da hipotenusa menos quadrado do cateto conhecido. Depois ache que número vezes ele mesmo dá isso.',
      traps: [{ value: c - known, msg: 'Você subtraiu os lados direto. Pitágoras trabalha com os quadrados: subtraia os quadrados, depois tire a raiz.' },
              { value: c * c - known * known, msg: 'Isso é o cateto vezes ele mesmo. Falta o último gesto: que número vezes ele mesmo dá esse valor?' }] };
  }
  const ctx = [
    `Para conferir se um painel está no esquadro, você mede os lados: ${a} ${u} por ${b} ${u}. Se estiver certo, quanto tem de medir a diagonal, de canto a canto?`,
    `Um suporte vai do ponto A ao ponto B: B está ${a} ${u} para o lado e ${b} ${u} para cima de A. Que comprimento de suporte liga os dois em linha reta?`,
    `Uma escada encosta na parede: o pé está a ${a} ${u} da parede e ela toca a parede a ${b} ${u} de altura. Quanto mede a escada, do pé até ao ponto onde toca?`][kind === 0 ? 0 : kind - 1];
  return { prompt: ctx, answer: c, unit: u, tol: 0.01, svg: triSvg('hipotenusa', `cateto ${b} ${u}`, `cateto ${a} ${u}`),
    steps: [`Os dois lados retos formam um canto quadrado (ângulo reto), como o canto de uma folha de papel. O lado inclinado que fecha o triângulo chama-se hipotenusa — é o que você procura.`,
      `A regra de Pitágoras: hipotenusa × hipotenusa = cateto × cateto + cateto × cateto. Imagina quadrados de papel colados em cada lado: o quadrado do lado inclinado tem a mesma área que os dois quadrados dos lados retos juntos.`,
      `Some os quadrados dos catetos: ${a} × ${a} + ${b} × ${b} = ${a * a} + ${b * b} = ${c * c}.`,
      `Então a hipotenusa vezes ela mesma dá ${c * c}. Que número vezes ele mesmo dá ${c * c}? É ${c}, porque ${c} × ${c} = ${c * c}. Hipotenusa: ${c} ${u}. Repare: é mais curta que andar pelos dois lados retos (${a} + ${b} = ${a + b} ${u}) — o atalho da diagonal.`],
    hint: 'Some cateto×cateto dos dois lados retos. Depois ache que número vezes ele mesmo dá essa soma.',
    traps: [{ value: a + b, msg: 'Você somou os lados retos — isso é andar à volta do canto. A diagonal é o atalho: use Pitágoras.' },
            { value: a * a + b * b, msg: 'Isso é a hipotenusa vezes ela mesma. Falta o último gesto: que número vezes ele mesmo dá esse valor?' }] };
}

/* ---------- folhas 32/33: trigonometria do triângulo retângulo ---------- */
// Ângulos bonitos com valores dados no enunciado (calculadora básica de exame).
const ANG = [
  { deg: 30, sin: 0.5, cos: 0.866, tan: 0.577 },
  { deg: 45, sin: 0.707, cos: 0.707, tan: 1 },
  { deg: 60, sin: 0.866, cos: 0.5, tan: 1.732 }];
const angTxt = (A) => `Dados: sen ${A.deg}° = ${fmt(A.sin, 3)}; cos ${A.deg}° = ${fmt(A.cos, 3)}; tan ${A.deg}° = ${fmt(A.tan, 3)}.`;

function gen32(r, i) {
  const kind = i % 5;
  const A = pick(r, ANG);
  const u = pick(r, ['ft', 'in', 'm']);
  const idea = `Num triângulo com canto quadrado, escolha um ângulo (θ). O lado inclinado é a hipotenusa. O lado reto em frente ao ângulo é o cateto oposto — ele "olha" para o ângulo. O lado reto colado no ângulo é o cateto adjacente. Seno, cosseno e tangente são só razões fixas entre esses lados: para um dado ângulo, a proporção é sempre a mesma, seja o triângulo grande ou pequeno, como uma receita que escala.`;
  if (kind === 0) { // oposto = hip × sen
    const hyp = pick(r, [10, 20, 25, 40, 50, 60, 80, 100].filter(x => Number.isInteger(x * A.sin * 100) || A.sin === 0.5));
    const ans = hyp * A.sin;
    return { prompt: `Um cabo de sustentação de ${hyp} ${u} faz um ângulo de ${A.deg}° com o chão. A que altura do chão está a ponta de cima do cabo? ${angTxt(A)}`,
      answer: ans, unit: u, tol: 0.01, svg: triSvg(`hipotenusa ${hyp} ${u}`, 'oposto = altura ?', 'adjacente'),
      steps: [idea,
        `O cabo é a hipotenusa (${hyp} ${u}). A altura é o lado em frente ao ângulo: o cateto oposto.`,
        `Quem liga oposto com hipotenusa é o seno: sen θ = oposto ÷ hipotenusa. Ou seja, o oposto é uma fração fixa da hipotenusa — a fração é o seno.`,
        `Então oposto = hipotenusa × sen ${A.deg}° = ${hyp} × ${fmt(A.sin, 3)} = ${fmt(ans, 2)} ${u} de altura.`],
      hint: 'Altura é o cateto oposto ao ângulo. Oposto = hipotenusa × seno.',
      traps: [...(A.deg === 45 ? [] : [{ value: hyp * A.cos, msg: 'Você usou o cosseno, que dá o lado colado no ângulo (o alcance no chão). A altura, em frente ao ângulo, pede o seno.' }]),
              { value: hyp / A.sin, msg: 'Você dividiu. O cateto é menor que a hipotenusa: multiplique a hipotenusa pela fração, o seno.' }] };
  }
  if (kind === 1) { // adjacente = hip × cos
    const hyp = pick(r, [10, 20, 25, 40, 50, 60, 80, 100]);
    const ans = hyp * A.cos;
    return { prompt: `Uma escada de ${hyp} ${u} encosta fazendo ${A.deg}° com o chão. A que distância da parede está o pé da escada? ${angTxt(A)}`,
      answer: ans, unit: u, tol: 0.01, svg: triSvg(`hipotenusa ${hyp} ${u}`, 'oposto', 'adjacente = distância ?'),
      steps: [idea,
        `A escada é a hipotenusa (${hyp} ${u}). A distância do pé à parede é o lado colado no ângulo, deitado no chão: o cateto adjacente.`,
        `Quem liga adjacente com hipotenusa é o cosseno: cos θ = adjacente ÷ hipotenusa. O adjacente é uma fração fixa da hipotenusa — a fração é o cosseno.`,
        `Então adjacente = hipotenusa × cos ${A.deg}° = ${hyp} × ${fmt(A.cos, 3)} = ${fmt(ans, 2)} ${u}.`],
      hint: 'A distância no chão é o cateto adjacente. Adjacente = hipotenusa × cosseno.',
      traps: A.deg === 45
        ? [{ value: hyp / A.cos, msg: 'Você dividiu. O cateto é menor que a hipotenusa: multiplique a hipotenusa pela fração, o cosseno. (A 45° seno e cosseno valem o mesmo — as duas componentes são iguais.)' }]
        : [{ value: hyp * A.sin, msg: 'Você usou o seno, que dá a altura onde a escada toca. A distância no chão, colada no ângulo, pede o cosseno.' }] };
  }
  if (kind === 2) { // oposto = adj × tan
    const adj = pick(r, [5, 10, 15, 20, 25, 30, 40, 50]);
    const ans = adj * A.tan;
    return { prompt: `Uma rampa sobe com ângulo de ${A.deg}°. Avançando ${adj} ${u} na horizontal, quantos ${u} ela sobe? ${angTxt(A)}`,
      answer: ans, unit: u, tol: 0.01, svg: triSvg('hipotenusa', 'oposto = subida ?', `adjacente ${adj} ${u}`),
      steps: [idea,
        `Aqui a hipotenusa não entra. Você sabe o avanço no chão (adjacente, ${adj} ${u}) e quer a subida (oposto).`,
        `Quem liga os dois catetos é a tangente: tan θ = oposto ÷ adjacente. Ela diz quanto sobe por cada tanto que avança — como a inclinação de um telhado.`,
        `Então oposto = adjacente × tan ${A.deg}° = ${adj} × ${fmt(A.tan, 3)} = ${fmt(ans, 2)} ${u} de subida.`],
      hint: 'Sem hipotenusa na jogada, é a tangente: subida = avanço × tan.',
      traps: [{ value: adj / A.tan, msg: 'Você dividiu. Tangente maior quer dizer subida maior para o mesmo avanço: multiplique.' },
              { value: adj * A.sin, msg: 'O seno liga com a hipotenusa, que aqui não foi dada. Cateto com cateto é tangente.' }] };
  }
  if (kind === 3) { // hip = oposto ÷ sen (inverso)
    const hyp = pick(r, [10, 20, 25, 40, 50, 60, 80, 100]);
    const opp = Math.round(hyp * A.sin * 100) / 100;
    return { prompt: `Você precisa alcançar um ponto a ${fmt(opp, 2)} ${u} de altura com uma escada inclinada a ${A.deg}°. Que comprimento de escada precisa? ${angTxt(A)}`,
      answer: hyp, unit: u, tol: 0.01, svg: triSvg('hipotenusa = escada ?', `oposto ${fmt(opp, 2)} ${u}`, 'adjacente'),
      steps: [idea,
        `A altura é o cateto oposto (${fmt(opp, 2)} ${u}). A escada é a hipotenusa — o que você procura.`,
        `O seno diz que o oposto é uma fração da hipotenusa: oposto = hipotenusa × sen ${A.deg}°. A altura é só ${fmt(A.sin, 3)} da escada.`,
        `Para desfazer, divida a altura pela fração: hipotenusa = ${fmt(opp, 2)} ÷ ${fmt(A.sin, 3)} = ${fmt(hyp, 2)} ${u}. A escada é mais comprida que a altura, como tem de ser — ela vai inclinada.`],
      hint: 'A altura é uma fração (o seno) da escada. Divida a altura pelo seno.',
      traps: [{ value: opp * A.sin, msg: 'Você multiplicou e a escada saiu menor que a altura — impossível. Divida a altura pelo seno.' },
              ...(A.deg === 45 ? [] : [{ value: opp / A.cos, msg: 'Você usou o cosseno, que liga o lado do chão. Altura em frente ao ângulo pede o seno.' }])] };
  }
  // adjacente = oposto ÷ tan
  const adj = pick(r, [5, 10, 15, 20, 25, 30, 40]);
  const opp = Math.round(adj * A.tan * 100) / 100;
  return { prompt: `Um suporte inclinado sobe ${fmt(opp, 2)} ${u} com ângulo de ${A.deg}°. Qual é o avanço dele na horizontal? ${angTxt(A)}`,
    answer: adj, unit: u, tol: 0.01, svg: triSvg('hipotenusa', `oposto ${fmt(opp, 2)} ${u}`, 'adjacente = avanço ?'),
    steps: [idea,
      `Subida é o cateto oposto (${fmt(opp, 2)} ${u}); avanço é o adjacente. Cateto com cateto é tangente: tan θ = oposto ÷ adjacente.`,
      `Ou seja: oposto = adjacente × tan ${A.deg}°. Para deixar o adjacente sozinho, divida.`,
      `Adjacente = ${fmt(opp, 2)} ÷ ${fmt(A.tan, 3)} = ${fmt(adj, 2)} ${u} de avanço.`],
    hint: 'Tangente liga os catetos. Avanço = subida ÷ tan.',
    traps: [{ value: opp * A.tan, msg: 'Você multiplicou. Para achar o avanço a partir da subida, divida pela tangente.' }] };
}

function gen33(r, i) {
  const kind = i % 5;
  const A = pick(r, ANG);
  if (kind === 0 || kind === 1) { // componentes de força
    const F = pick(r, [50, 80, 100, 120, 150, 200, 250, 300, 400, 500]);
    const horiz = kind === 0;
    const ans = F * (horiz ? A.cos : A.sin);
    return { prompt: `Um cabo puxa com ${F} lb de força, inclinado a ${A.deg}° acima da horizontal. Quanto dessa força puxa ${horiz ? 'na horizontal, para a frente' : 'na vertical, para cima'}? ${angTxt(A)}`,
      answer: ans, unit: 'lb', tol: 0.01, svg: triSvg(`força ${F} lb`, 'vertical', 'horizontal'),
      steps: [`Uma força inclinada faz dois trabalhos ao mesmo tempo: puxa para a frente e puxa para cima. Desenhe o triângulo: a força é a hipotenusa, e os catetos são as duas componentes — a parte horizontal e a parte vertical.`,
        horiz ? `A parte horizontal é o cateto colado no ângulo, o adjacente. Quem liga adjacente com hipotenusa é o cosseno.`
              : `A parte vertical é o cateto em frente ao ângulo, o oposto. Quem liga oposto com hipotenusa é o seno.`,
        `${horiz ? 'Horizontal' : 'Vertical'} = força × ${horiz ? 'cos' : 'sen'} ${A.deg}° = ${F} × ${fmt(horiz ? A.cos : A.sin, 3)} = ${fmt(ans, 1)} lb.`,
        `Repare: cada componente é menor que a força inteira. A força se reparte entre os dois trabalhos — nenhuma parte sozinha é a força toda.`],
      hint: horiz ? 'Componente colada no ângulo: força × cosseno.' : 'Componente em frente ao ângulo: força × seno.',
      traps: A.deg === 45
        ? [{ value: F / A.cos, msg: 'Você dividiu. Cada componente é uma fração da força, menor que ela: multiplique. (A 45° as duas componentes são iguais.)' }]
        : [{ value: F * (horiz ? A.sin : A.cos), msg: horiz ? 'Você usou o seno, que dá a parte vertical. A parte horizontal, colada no ângulo, pede o cosseno.' : 'Você usou o cosseno, que dá a parte horizontal. A parte vertical, em frente ao ângulo, pede o seno.' }] };
  }
  if (kind === 2) { // magnitude a partir das componentes (Pitágoras)
    const [a, b, c] = pick(r, TRIPLES);
    const k = pick(r, [1, 2, 5, 10]);
    const fx = a * k, fy = b * k, ans = c * k;
    return { prompt: `Uma força tem componente horizontal de ${fx} lb e componente vertical de ${fy} lb. Qual é a força total, na diagonal?`,
      answer: ans, unit: 'lb', tol: 0.01, svg: triSvg('força total ?', `vertical ${fy} lb`, `horizontal ${fx} lb`),
      steps: [`As duas componentes são os catetos de um triângulo com canto quadrado. A força total é a hipotenusa, a diagonal.`,
        `Pitágoras: força × força = ${fx} × ${fx} + ${fy} × ${fy} = ${fmt(fx * fx)} + ${fmt(fy * fy)} = ${fmt(ans * ans)}.`,
        `Que número vezes ele mesmo dá ${fmt(ans * ans)}? É ${ans}, porque ${ans} × ${ans} = ${fmt(ans * ans)}. Força total: ${ans} lb.`,
        `Repare: é menos que ${fx} + ${fy} = ${fx + fy} lb. Somar as componentes direto exagera — a diagonal é o atalho.`],
      hint: 'Componentes são catetos; a força total é a hipotenusa. Pitágoras.',
      traps: [{ value: fx + fy, msg: 'Você somou as componentes como se apontassem para o mesmo lado. Elas fazem canto quadrado: a total é a diagonal, por Pitágoras.' }] };
  }
  if (kind === 3) { // ângulo a partir das componentes (tan dada)
    const fx = pick(r, [10, 20, 25, 40, 50, 100]);
    const fy = Math.round(fx * A.tan * 100) / 100;
    return { prompt: `Uma força tem componente horizontal de ${fx} lb e vertical de ${fmt(fy, 2)} lb. Qual é o ângulo dela acima da horizontal, em graus? (Dados: tan 30° = 0,577; tan 45° = 1,000; tan 60° = 1,732)`,
      answer: A.deg, unit: '°', tol: 0.01, absTol: 0.5, altUnits: { graus: 1, deg: 1 },
      svg: triSvg('força', `vertical ${fmt(fy, 2)} lb`, `horizontal ${fx} lb`),
      steps: [`O ângulo mora entre a força e a horizontal. A componente vertical é o cateto oposto a ele; a horizontal é o adjacente.`,
        `Quem liga os dois catetos é a tangente: tan θ = oposto ÷ adjacente = vertical ÷ horizontal.`,
        `Divida: ${fmt(fy, 2)} ÷ ${fx} = ${fmt(A.tan, 3)}.`,
        `Agora compare com os dados: tan ${A.deg}° = ${fmt(A.tan, 3)}. Bateu — o ângulo é ${A.deg}°. Tangente maior quer dizer força mais em pé; menor, mais deitada.`],
      hint: 'Divida vertical por horizontal e compare com as tangentes dadas.',
      traps: [{ value: A.tan, msg: 'Isso é a tangente do ângulo, ainda não é o ângulo. Compare esse valor com as tangentes dadas para saber quantos graus são.' },
              ...(A.deg === 45 ? [] : [{ value: 90 - A.deg, msg: 'Você dividiu ao contrário: tangente é oposto (vertical) dividido pelo adjacente (horizontal).' }])] };
  }
  // coordenadas: polar → retangular (ponto a partir de distância e ângulo)
  const dist = pick(r, [10, 20, 25, 40, 50, 60, 80, 100]);
  const horiz = r() < 0.5;
  const ans = dist * (horiz ? A.cos : A.sin);
  return { prompt: `Um furo fica a ${dist} in de um ponto de referência, na direção de ${A.deg}° acima da horizontal. Quantas polegadas ${horiz ? 'para o lado (na horizontal)' : 'para cima (na vertical)'} ele fica desse ponto? ${angTxt(A)}`,
    answer: ans, unit: 'in', tol: 0.01, svg: triSvg(`distância ${dist} in`, 'para cima', 'para o lado'),
    steps: [`Distância e ângulo é o jeito "polar" de dizer onde um ponto está: ande tanto, nesta direção. O desenho e a máquina querem o outro jeito, "retangular": quanto para o lado e quanto para cima, como coordenadas num mapa.`,
      `Desenhe o triângulo: a distância é a hipotenusa. "Para o lado" é o cateto colado no ângulo (adjacente, cosseno); "para cima" é o cateto em frente ao ângulo (oposto, seno).`,
      horiz ? `Para o lado = distância × cos ${A.deg}° = ${dist} × ${fmt(A.cos, 3)} = ${fmt(ans, 2)} in.`
            : `Para cima = distância × sen ${A.deg}° = ${dist} × ${fmt(A.sin, 3)} = ${fmt(ans, 2)} in.`],
    hint: horiz ? 'Para o lado é o adjacente: distância × cosseno.' : 'Para cima é o oposto: distância × seno.',
    traps: A.deg === 45
      ? [{ value: dist / A.cos, msg: 'Você dividiu. Cada coordenada é uma fração da distância, menor que ela: multiplique. (A 45° as duas coordenadas são iguais.)' }]
      : [{ value: dist * (horiz ? A.sin : A.cos), msg: horiz ? 'Você usou o seno, que dá o "para cima". "Para o lado", colado no ângulo, pede o cosseno.' : 'Você usou o cosseno, que dá o "para o lado". "Para cima", em frente ao ângulo, pede o seno.' }] };
}

/* ---------- folha 34A: pitch e edge distance como múltiplos de D ---------- */
// A regra vem dada no enunciado — no trabalho real quem manda é o desenho/manual.
const RIVETS = [
  { txt: '3/32', D: 3 / 32 }, { txt: '1/8', D: 1 / 8 }, { txt: '5/32', D: 5 / 32 },
  { txt: '3/16', D: 3 / 16 }, { txt: '1/4', D: 1 / 4 }];
function gen34A(r, i) {
  const kind = i % 4;
  const rv = pick(r, RIVETS);
  const nota = `Primeiro as palavras, olhando o croqui: D é o diâmetro do rebite. Pitch é a distância de centro a centro de dois rebites vizinhos na fileira. Edge distance é da borda da chapa até ao centro do furo — até ao centro, não até à beirinha do furo. As regras de espaçamento vêm escritas como múltiplos de D, e quem manda é o desenho ou o manual de reparo: aqui a regra vem dada no enunciado, você só faz a conta.`;
  if (kind === 0) { // edge = k·D
    const k = pick(r, [2, 2.5, 3]);
    const ans = k * rv.D;
    return { prompt: `Rebite de ${rv.txt} in de diâmetro (D = ${fmt(rv.D, 4)} in). A regra dada no desenho é: edge distance mínimo = ${fmt(k, 1)}D. Quantas polegadas é esse edge distance mínimo?`,
      answer: ans, unit: 'in', tol: 0.01, absTol: 0.002, svg: rowSvg(5),
      steps: [nota,
        `${fmt(k, 1)}D quer dizer: pegue o diâmetro ${fmt(k, 1)} vezes. Como medir com a própria largura do rebite, enfileirando ${fmt(k, 1)} rebites imaginários da borda até ao centro do furo.`,
        `D vale ${fmt(rv.D, 4)} in. Multiplique: ${fmt(k, 1)} × ${fmt(rv.D, 4)} = ${fmt(ans, 4)} in.`,
        `Por que existe essa regra? Furo perto demais da borda rasga a chapa: sobra pouca carne entre o furo e a borda para segurar a carga.`],
      hint: `Edge distance é ${fmt(k, 1)} vezes o diâmetro. Multiplique D por ${fmt(k, 1)}.`,
      traps: [{ value: ans - rv.D / 2, msg: 'Você mediu até à beirinha do furo. Edge distance mede-se até ao centro do furo.' },
              { value: rv.D / k, msg: 'Você dividiu. Múltiplo de D é D repetido: multiplique.' }] };
  }
  if (kind === 1) { // pitch = k·D
    const k = pick(r, [4, 5, 6, 8]);
    const ans = k * rv.D;
    return { prompt: `Rebite de ${rv.txt} in de diâmetro (D = ${fmt(rv.D, 4)} in). A regra dada é: pitch = ${k}D. Quantas polegadas de pitch são, de centro a centro?`,
      answer: ans, unit: 'in', tol: 0.01, absTol: 0.002, svg: rowSvg(5),
      steps: [nota,
        `${k}D quer dizer o diâmetro repetido ${k} vezes, do centro de um rebite até ao centro do vizinho.`,
        `D vale ${fmt(rv.D, 4)} in. Multiplique: ${k} × ${fmt(rv.D, 4)} = ${fmt(ans, 4)} in de pitch.`,
        `Por que não juntar os rebites bem pertinho? Furos colados enfraquecem a chapa entre eles; longe demais, a junta abre e vaza. O múltiplo de D equilibra os dois.`],
      hint: `Pitch é ${k} vezes o diâmetro, de centro a centro. Multiplique.`,
      traps: [{ value: ans - rv.D, msg: 'Isso é o vão livre entre as beirinhas dos furos. Pitch mede-se de centro a centro.' }] };
  }
  if (kind === 2) { // pitch em polegadas → quantos D
    const k = pick(r, [3, 4, 5, 6, 7, 8]);
    const pitch = k * rv.D;
    return { prompt: `Numa fileira de rebites de ${rv.txt} in (D = ${fmt(rv.D, 4)} in), você mediu pitch de ${fmt(pitch, 4)} in, de centro a centro. Esse pitch é quantos D? (responda só a quantidade de vezes: ex. 6 quer dizer 6D)`,
      answer: k, unit: 'D', tol: 0.01, absTol: 0.05, svg: rowSvg(5),
      steps: [nota,
        `A pergunta é: quantos diâmetros cabem dentro desse pitch? Como contar quantas réguas de tamanho D cabem no espaço.`,
        `Contar quantas vezes um tamanho cabe em outro é dividir: ${fmt(pitch, 4)} ÷ ${fmt(rv.D, 4)} = ${k}.`,
        `Pitch = ${k}D. É assim que se confere uma fileira contra a regra do desenho: mede-se em polegadas, compara-se em D.`],
      hint: 'Quantos D cabem no pitch? Divida o pitch pelo diâmetro.',
      traps: [{ value: pitch / (rv.D / 2), msg: 'Você dividiu pelo raio. A régua aqui é o diâmetro inteiro, D.' }] };
  }
  // maior D permitido dado o edge disponível e a regra
  const k = pick(r, [2, 2.5, 3]);
  const edge = k * rv.D;
  return { prompt: `Da borda da chapa ao centro do furo há ${fmt(edge, 4)} in de edge distance. A regra dada é: edge distance mínimo = ${fmt(k, 1)}D. Qual é o maior diâmetro de rebite (D) que respeita a regra, em polegadas?`,
    answer: rv.D, unit: 'in', tol: 0.01, absTol: 0.002, svg: rowSvg(5),
    steps: [nota,
      `A regra diz: o edge distance tem de ser pelo menos ${fmt(k, 1)} vezes o diâmetro. Rebite maior pede mais carne até à borda.`,
      `No limite, edge = ${fmt(k, 1)} × D. Para achar o D, desfaça a multiplicação, dividindo: D = ${fmt(edge, 4)} ÷ ${fmt(k, 1)} = ${fmt(rv.D, 4)} in.`,
      `Isso é ${rv.txt} in. Rebite maior que isso ficaria perto demais da borda para o tamanho dele.`],
    hint: `Edge = ${fmt(k, 1)} × D. Para achar o D, divida o edge por ${fmt(k, 1)}.`,
    traps: [{ value: edge * k, msg: 'Você multiplicou e o rebite saiu maior que o espaço até à borda. Divida o edge pelo múltiplo.' }] };
}

/* ---------- folha 34B: layout de furos — intervalos, furos, margens ---------- */
function gen34B(r, i) {
  const kind = i % 4;
  const ideia = `Fileira de furos é como postes de uma cerca: entre os postes há vãos (intervalos). O número de furos é sempre um a mais que o número de intervalos — como os dedos da mão: 5 dedos, 4 espaços entre eles. E a fileira tem duas margens, uma em cada ponta: do primeiro furo à borda e do último furo à outra borda. Esquecer uma margem ou contar furos como intervalos são os dois erros clássicos.`;
  if (kind === 0) { // quantos furos cabem
    const edge = pick(r, [0.5, 0.75, 1, 1.25]);
    const pitch = pick(r, [0.75, 1, 1.25, 1.5, 2]);
    const intervals = ri(r, 3, 7);
    const slack = pick(r, [0, 0.25, 0.5].filter(x => x < pitch));
    const L = 2 * edge + intervals * pitch + slack;
    const ans = intervals + 1;
    return { prompt: `Uma chapa tem ${fmt(L, 2)} in de comprimento. A fileira de furos começa e termina a ${fmt(edge, 2)} in das bordas (edge distance), com pitch de ${fmt(pitch, 2)} in de centro a centro. Quantos furos cabem na fileira?`,
      answer: ans, unit: 'furos', tol: 0.001, absTol: 0.01, svg: rowSvg(ans, { totalLabel: `${fmt(L, 2)} in` }),
      steps: [ideia,
        `Primeiro tire as duas margens do comprimento: sobra o espaço onde a fileira pode andar. ${fmt(L, 2)} − ${fmt(edge, 2)} − ${fmt(edge, 2)} = ${fmt(L - 2 * edge, 2)} in.`,
        `Quantos intervalos de ${fmt(pitch, 2)} in cabem nesse espaço? Divida: ${fmt(L - 2 * edge, 2)} ÷ ${fmt(pitch, 2)} = ${fmt((L - 2 * edge) / pitch, 2)}. Só contam intervalos inteiros: cabem ${intervals} intervalos${slack ? `, e sobra um restinho de ${fmt(slack, 2)} in que não dá outro intervalo` : ''}.`,
        `Furos são intervalos mais um — o poste do fim da cerca: ${intervals} + 1 = ${ans} furos.`],
      hint: 'Tire as duas margens, divida pelo pitch para achar os intervalos, e some 1 para os furos.',
      traps: [{ value: intervals, msg: 'Você contou os intervalos e parou. Furos = intervalos + 1, como postes da cerca.' },
              ...(Math.floor((L - edge) / pitch) + 1 === ans ? [] : [{ value: Math.floor((L - edge) / pitch) + 1, msg: 'Você tirou uma margem só. A fileira tem margem nas duas pontas.' }])] };
  }
  if (kind === 1) { // pitch real, furos repartidos entre as margens
    const edge = pick(r, [0.5, 0.75, 1, 1.25, 1.5]);
    const holes = ri(r, 4, 9);
    const pitch = pick(r, [0.75, 1, 1.25, 1.5, 2, 2.5]);
    const L = 2 * edge + (holes - 1) * pitch;
    return { prompt: `Uma chapa de ${fmt(L, 2)} in vai levar ${holes} furos numa fileira, com o primeiro e o último a ${fmt(edge, 2)} in das bordas, todos igualmente espaçados. Qual é o pitch, de centro a centro?`,
      answer: pitch, unit: 'in', tol: 0.01, absTol: 0.005, svg: rowSvg(holes, { totalLabel: `${fmt(L, 2)} in` }),
      steps: [ideia,
        `Tire as duas margens: o espaço entre o primeiro e o último furo é ${fmt(L, 2)} − ${fmt(edge, 2)} − ${fmt(edge, 2)} = ${fmt(L - 2 * edge, 2)} in.`,
        `${holes} furos fazem ${holes} − 1 = ${holes - 1} intervalos entre eles. É entre os intervalos que o espaço se reparte.`,
        `Reparta igualmente: ${fmt(L - 2 * edge, 2)} ÷ ${holes - 1} = ${fmt(pitch, 2)} in de pitch.`],
      hint: 'Espaço entre primeiro e último furo, dividido pelo número de intervalos (furos − 1).',
      traps: [{ value: (L - 2 * edge) / holes, msg: 'Você dividiu pelos furos. O espaço se reparte entre os intervalos, que são furos − 1.' },
              { value: L / (holes - 1), msg: 'Você esqueceu de tirar as duas margens antes de repartir.' }] };
  }
  if (kind === 2) { // centrar a sobra: margem nova de cada lado
    const edgeMin = pick(r, [0.5, 0.75, 1]);
    const pitch = pick(r, [1, 1.25, 1.5, 2]);
    const intervals = ri(r, 3, 7);
    const slack = pick(r, [0.5, 1, 1.5, 2].filter(x => x < pitch + 1));
    const L = 2 * edgeMin + intervals * pitch + slack;
    const ans = edgeMin + slack / 2;
    return { prompt: `Chapa de ${fmt(L, 2)} in, pitch de ${fmt(pitch, 2)} in, edge distance mínimo de ${fmt(edgeMin, 2)} in. Cabem ${intervals + 1} furos e sobra espaço. Centrando a fileira — sobra repartida igual nas duas pontas — qual fica o edge distance de cada lado?`,
      answer: ans, unit: 'in', tol: 0.01, absTol: 0.005, svg: rowSvg(intervals + 1, { totalLabel: `${fmt(L, 2)} in` }),
      steps: [ideia,
        `${intervals + 1} furos fazem ${intervals} intervalos. A fileira, do primeiro ao último furo, ocupa ${intervals} × ${fmt(pitch, 2)} = ${fmt(intervals * pitch, 2)} in.`,
        `O que sobra da chapa para as duas margens juntas: ${fmt(L, 2)} − ${fmt(intervals * pitch, 2)} = ${fmt(L - intervals * pitch, 2)} in.`,
        `Centrando, cada ponta fica com metade da sobra: ${fmt(L - intervals * pitch, 2)} ÷ 2 = ${fmt(ans, 2)} in de edge distance de cada lado — acima do mínimo de ${fmt(edgeMin, 2)} in, como tem de ser. Centrar é o gesto de oficina: a sobra nunca fica toda de um lado só.`],
      hint: 'Comprimento menos o espaço da fileira é a sobra das duas margens. Divida por 2.',
      traps: [{ value: L - intervals * pitch, msg: 'Isso é a sobra das duas pontas juntas. Centrando, cada lado fica com metade.' },
              { value: edgeMin, msg: 'Esse é o mínimo da regra. Como sobrou espaço, ao centrar cada margem fica maior que o mínimo.' }] };
  }
  // comprimento necessário
  const edge = pick(r, [0.5, 0.75, 1, 1.25, 1.5]);
  const holes = ri(r, 4, 10);
  const pitch = pick(r, [0.75, 1, 1.25, 1.5, 2]);
  const ans = 2 * edge + (holes - 1) * pitch;
  return { prompt: `Você precisa de uma fileira com ${holes} furos, pitch de ${fmt(pitch, 2)} in e edge distance de ${fmt(edge, 2)} in em cada ponta. Que comprimento de chapa precisa, no mínimo?`,
    answer: ans, unit: 'in', tol: 0.01, absTol: 0.005, svg: rowSvg(Math.min(holes, 9)),
    steps: [ideia,
      `${holes} furos fazem ${holes} − 1 = ${holes - 1} intervalos entre eles.`,
      `A fileira, do primeiro ao último furo, ocupa ${holes - 1} × ${fmt(pitch, 2)} = ${fmt((holes - 1) * pitch, 2)} in.`,
      `Some a margem de cada ponta: ${fmt((holes - 1) * pitch, 2)} + ${fmt(edge, 2)} + ${fmt(edge, 2)} = ${fmt(ans, 2)} in de chapa.`],
    hint: 'Intervalos (furos − 1) vezes o pitch, mais as duas margens.',
    traps: [{ value: holes * pitch + 2 * edge, msg: 'Você contou um intervalo a mais. Intervalos são furos − 1.' },
            { value: (holes - 1) * pitch + edge, msg: 'Você somou uma margem só. São duas pontas, duas margens.' }] };
}

// Rede de segurança: trap nunca pode coincidir com a resposta (ex. sen=cos a 45°).
const clean = (fn) => (r, i) => {
  const e = fn(r, i);
  const tol = Math.max(Math.abs(e.answer) * (e.tol ?? 0.01), e.absTol ?? 0);
  e.traps = (e.traps || []).filter(t => Math.abs(t.value - e.answer) > tol);
  if (!e.traps.length) e.traps = [{ value: e.answer * 2, msg: 'Confira a conta no rascunho: esse valor é o dobro da resposta.' }];
  return e;
};

/* ---------- as 11 folhas ---------- */
export const LEVEL2 = [
  { id: '25', n: 25, level: LV, title: 'Perímetro e área: retângulo e triângulo', en: 'Perimeter & area',
    objective: 'Distinguir a volta (perímetro) do espaço de dentro (área) e calcular os dois em retângulos e triângulos.',
    scenario: 'Fita de vedação à volta do painel pede perímetro; chapa de reparo pede área. Trocar os dois é o erro que esta folha mata.',
    idea: 'Perímetro é andar à volta da forma, como à volta de uma cerca. Área é quantos quadradinhos de 1×1 cabem dentro, como ladrilhos no chão. O triângulo é metade de um retângulo cortado na diagonal.',
    formula: 'retângulo: P = 2×(C+L) · A = C×L — triângulo: A = base×altura÷2',
    method: 'Volta: some os lados. Dentro: multiplique os lados do retângulo; no triângulo, metade disso.', gen: clean(gen25) },
  { id: '26', n: 26, level: LV, title: 'Área da asa (trapézio)', en: 'Wing area',
    objective: 'Calcular a área de uma asa que afina da raiz para a ponta.',
    scenario: 'Área da asa cai direto na prova e entra em conta de sustentação e carga na asa.',
    idea: 'A asa é larga na raiz e estreita na ponta. Nem um retângulo largo, nem um estreito: use a largura do meio. A média das duas cordas é essa largura do meio.',
    formula: 'área = ((raiz + ponta) ÷ 2) × envergadura',
    method: 'Some as duas cordas, divida por 2 para achar a largura do meio, e multiplique pela envergadura.', gen: clean(gen26) },
  { id: '27', n: 27, level: LV, title: 'Círculo: circunferência e área do pistão', en: 'Circle — circumference & area',
    objective: 'Calcular a volta do círculo e a área da face, partindo do diâmetro ou do raio — e voltar da volta ao diâmetro.',
    scenario: 'Cinta à volta do tubo é circunferência; força do pistão nasce da área da face. As duas contas vivem do π e do raio.',
    idea: 'A volta do círculo é sempre um pouco mais de 3 vezes o diâmetro: esse número é o π. A área usa o raio duas vezes: π × raio × raio. Raio é metade do diâmetro, do centro à borda.',
    formula: 'volta = π × D = 2 × π × r · área = π × r × r',
    method: 'Volta: π vezes o diâmetro. Área: primeiro o raio (metade do diâmetro), depois π × raio × raio.', gen: clean(gen27) },
  { id: '28', n: 28, level: LV, title: 'Tanque em caixa → galões', en: 'Tank volume',
    objective: 'Calcular quantos galões cabem num tanque em forma de caixa.',
    scenario: 'Capacidade de tanque é volume disfarçado: mede a caixa, conta o espaço de dentro e troca o nome para galões.',
    idea: 'Volume é quantos cubinhos cabem dentro. Encha a caixa de cubinhos de 1 in: camada do fundo vezes a altura. Depois junte os cubinhos em galões — cada galão leva 231 cubinhos.',
    formula: 'cubinhos = C × L × A · galões = cubinhos ÷ 231',
    method: 'Comprimento × largura × altura dá os cubinhos (in³). Divida por 231 para virar galões.', gen: clean(gen28) },
  { id: '29', n: 29, level: LV, title: 'Volume: cilindro, esfera e cone', en: 'Volume — cylinder, sphere, cone',
    objective: 'Calcular volume de tanque cilíndrico, deslocamento de cilindro, esfera e cone.',
    scenario: 'Tanque redondo, cilindro do motor, reservatório esférico, funil: quatro formas, uma ideia só — a área da base empilhada, com o jeitinho de cada forma.',
    idea: 'Cilindro é o círculo do fundo empilhado pela altura, como pilha de moedas. Cone é um terço do cilindro de mesma boca e altura. Esfera é 4/3 × π × raio três vezes.',
    formula: 'cilindro: π×r×r×h · cone: cilindro÷3 · esfera: 4/3×π×r×r×r',
    method: 'Área do círculo vezes a altura. Cone: divida por 3. Esfera: raio três vezes, vezes π, vezes 4/3.', gen: clean(gen29) },
  { id: '30', n: 30, level: LV, title: 'Área de superfície: material e pintura', en: 'Surface area',
    objective: 'Calcular quanta chapa ou tinta vai numa caixa, bandeja, tubo, tanque e esfera.',
    scenario: 'Antes de cortar chapa ou abrir a lata de primer, alguém tem de saber a área da pele inteira da peça.',
    idea: 'Desmonte a peça na cabeça e deite todas as faces no chão. Caixa: três pares de faces iguais. Lateral do cilindro desenrola e vira retângulo, como rótulo de lata. A pele da esfera são 4 círculos do meio dela.',
    formula: 'caixa: 2×(CL+CH+LH) · lateral: π×D×h · esfera: 4×π×r×r',
    method: 'Some face a face, sem esquecer a gêmea de cada uma — e sem inventar tampa onde não há.', gen: clean(gen30) },
  { id: '31', n: 31, level: LV, title: 'Pitágoras: a hipotenusa', en: 'Pythagoras',
    objective: 'Achar o lado inclinado de um triângulo com canto quadrado — e o cateto que falta.',
    scenario: 'Diagonal para conferir o esquadro do painel, suporte entre dois pontos deslocados, comprimento da escada: tudo é a hipotenusa.',
    idea: 'No triângulo de canto quadrado, o quadrado do lado inclinado tem a mesma área que os quadrados dos dois lados retos juntos. Some os quadrados dos catetos e ache que número vezes ele mesmo dá essa soma.',
    formula: 'hipotenusa² = cateto² + cateto²',
    method: 'Some cateto×cateto dos dois lados. Depois tire a raiz: que número vezes ele mesmo dá a soma?', gen: clean(gen31) },
  { id: '32', n: 32, level: LV, title: 'Ângulos: seno, cosseno e tangente', en: 'Sine, cosine, tangent',
    objective: 'Achar altura, alcance, subida e comprimento usando sen/cos/tan do ângulo, com os valores dados na folha.',
    scenario: 'Cabo inclinado, escada, rampa, suporte: quem sabe qual razão liga os lados que tem resolve sem decorar tabela — os valores vêm dados, como a calculadora básica de exame pede.',
    idea: 'Para um dado ângulo, a proporção entre os lados é sempre a mesma, como receita que escala. Seno liga oposto com hipotenusa; cosseno liga adjacente com hipotenusa; tangente liga os dois catetos.',
    formula: 'sen θ = oposto÷hip · cos θ = adjacente÷hip · tan θ = oposto÷adjacente',
    method: 'Nomeie os lados a partir do ângulo — oposto, adjacente, hipotenusa — e a razão certa aparece.', gen: clean(gen32) },
  { id: '33', n: 33, level: LV, title: 'Componentes de força e coordenadas', en: 'Force components & coordinates',
    objective: 'Repartir uma força inclinada nas partes horizontal e vertical, juntar componentes de volta, achar o ângulo e passar de distância+ângulo para lado+cima.',
    scenario: 'Cabo que puxa inclinado faz dois trabalhos ao mesmo tempo. E um furo marcado por distância e ângulo tem de virar coordenadas para o desenho.',
    idea: 'A força inclinada é a hipotenusa; as componentes são os catetos. Para a frente é cosseno, para cima é seno. Juntar as componentes de volta é Pitágoras; o ângulo sai da tangente.',
    formula: 'horizontal = F×cos θ · vertical = F×sen θ · F = √(Fx²+Fy²) · tan θ = Fy÷Fx',
    method: 'Desenhe o triângulo da força. Componente colada no ângulo: cosseno. Em frente: seno.', gen: clean(gen33) },
  { id: '34A', n: 34, level: LV, title: 'Rebites I: pitch e edge distance em D', en: 'Rivet pitch & edge distance',
    objective: 'Usar pitch e edge distance como múltiplos do diâmetro do rebite, com a regra dada no enunciado — e conferir uma fileira medida contra a regra.',
    scenario: 'Furo perto demais da borda rasga a chapa; furos colados enfraquecem a junta. Por isso o desenho escreve os espaçamentos em múltiplos de D — e quem manda é o desenho/manual, nunca um número decorado.',
    idea: 'D é o diâmetro do rebite, e ele vira a própria régua: 4D é o diâmetro repetido 4 vezes. Pitch mede-se de centro a centro; edge distance, da borda ao centro do furo.',
    formula: 'espaçamento = múltiplo × D · múltiplo = espaçamento ÷ D',
    method: 'Múltiplo dado: multiplique por D. Medida dada: divida por D para saber quantos D são.', gen: clean(gen34A) },
  { id: '34B', n: 34, level: LV, title: 'Rebites II: layout da fileira de furos', en: 'Hole layout',
    objective: 'Contar quantos furos cabem numa chapa, repartir o pitch entre as margens, centrar a sobra e dimensionar a chapa.',
    scenario: 'Marcar a fileira na chapa antes de furar: quantos rebites, com que pitch, com que margem em cada ponta. Errar um furo aqui é furar a chapa errada.',
    idea: 'Furos são postes de cerca: o número de intervalos é sempre furos menos um. E há margem nas duas pontas — a sobra centra-se, repartida igual dos dois lados.',
    formula: 'intervalos = furos − 1 · comprimento = 2×edge + intervalos×pitch',
    method: 'Tire as duas margens, trabalhe com os intervalos, e no fim some 1 para os furos.', gen: clean(gen34B) },
];
