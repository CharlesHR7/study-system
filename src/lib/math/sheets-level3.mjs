// Math for Mechanics — Nível 3 · Física aplicada (folhas 35–46, com 44A/44B)
// Currículo 19/dez/2026, sec.4 nível 3 + sec.9.2 (trilha física).
// Geradores parametrizados: valores redondos/realistas sorteados, resposta
// derivada — nunca o contrário. Constantes (g, c, α, ρ) sempre dadas no
// enunciado: nada para decorar. Incógnita roda por exercício (i % tipos).
import { pick, fmt } from './helpers.mjs';

const LV = 'Nível 3 · Física aplicada';

/* desenhos simples, gerados dos mesmos números do enunciado (imprimível P&B) */
const leverSvg = (f1, d1, d2) => `<svg viewBox="0 0 320 90" role="img" aria-label="Alavanca: esforço a ${fmt(d1, 1)} m do apoio, carga a ${fmt(d2, 1)} m do apoio" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="35" x2="300" y2="35" stroke="currentColor" stroke-width="3"/><polygon points="185,35 170,65 200,65" fill="none" stroke="currentColor" stroke-width="2"/><line x1="45" y1="12" x2="45" y2="33" stroke="currentColor" stroke-width="2"/><polygon points="45,35 40,26 50,26" fill="currentColor"/><rect x="255" y="15" width="40" height="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="30" y="10" font-size="11" fill="currentColor">esforço ${fmt(f1)} N</text><text x="252" y="10" font-size="11" fill="currentColor">carga</text><text x="80" y="55" font-size="11" fill="currentColor">${fmt(d1, 1)} m</text><text x="215" y="55" font-size="11" fill="currentColor">${fmt(d2, 1)} m</text><text x="168" y="82" font-size="11" fill="currentColor">apoio</text></svg>`;
const gearSvg = (z1, z2) => `<svg viewBox="0 0 320 110" role="img" aria-label="Duas engrenagens engrenadas: motora com ${z1} dentes, movida com ${z2} dentes" xmlns="http://www.w3.org/2000/svg"><circle cx="95" cy="55" r="38" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="6 4"/><circle cx="215" cy="55" r="48" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="6 4"/><circle cx="95" cy="55" r="4" fill="currentColor"/><circle cx="215" cy="55" r="4" fill="currentColor"/><text x="52" y="108" font-size="11" fill="currentColor">motora: ${z1} dentes</text><text x="172" y="108" font-size="11" fill="currentColor">movida: ${z2} dentes</text></svg>`;
const venturiSvg = (a1, v1, a2, v2) => `<svg viewBox="0 0 320 100" role="img" aria-label="Tubo que estreita no meio: entrada área ${fmt(a1)} e velocidade ${fmt(v1)}, garganta área ${fmt(a2)} e velocidade ${fmt(v2)}" xmlns="http://www.w3.org/2000/svg"><path d="M10 20 L120 20 L165 38 L200 38 L310 20 L310 80 L200 62 L165 62 L120 80 L10 80 Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="25" y="14" font-size="11" fill="currentColor">A₁=${fmt(a1)} · v₁=${fmt(v1)} m/s</text><text x="150" y="92" font-size="11" fill="currentColor">A₂=${fmt(a2)} · v₂=${fmt(v2)} m/s</text></svg>`;

/* ---------- folha 35: velocidade, distância, tempo, aceleração ---------- */
function gen35(r, i) {
  const kind = i % 5;
  const idea = `Velocidade é "quanto anda em 1 hora" (ou em 1 segundo). Pensa no rebocador a puxar o avião no pátio: se ele anda 10 km em cada hora, em 3 horas anda esse tanto 3 vezes. A fórmula só junta as três coisas: distância (d) = velocidade (v) × tempo (t).`;
  if (kind <= 2) {
    const v = pick(r, [10, 15, 20, 25, 30, 40, 50, 60, 80, 90, 100, 120]);
    const t = pick(r, [0.5, 1.5, 2, 2.5, 3, 4, 5, 6]);
    const d = v * t;
    const ctx = pick(r, ['Um avião de instrução', 'Um avião pequeno em voo de traslado', 'O rebocador com o avião a reboque']);
    if (kind === 0) return { prompt: `${ctx} percorreu ${fmt(d)} km em ${fmt(t, 1)} h, sempre no mesmo ritmo. Qual foi a velocidade média, em km/h?`,
      answer: v, unit: 'km/h', tol: 0.01,
      steps: [idea, `A distância toda, ${fmt(d)} km, foi repartida igualmente pelas ${fmt(t, 1)} horas.`,
        `Para saber o tanto de 1 hora só, reparta: ${fmt(d)} ÷ ${fmt(t, 1)} = ${v} km em cada hora.`,
        `Isso é a velocidade: ${v} km/h. Na fórmula, deixar o v sozinho é v = d ÷ t.`],
      hint: 'Reparta a distância pelas horas. Divida.',
      traps: [{ value: d * t, msg: 'Você multiplicou. Para achar o tanto de 1 hora, reparta a distância pelas horas — divida.' }] };
    if (kind === 1) return { prompt: `${ctx} vai a ${v} km/h durante ${fmt(t, 1)} h. Que distância ele percorre, em km?`,
      answer: d, unit: 'km', tol: 0.01, altUnits: { 'm': 0.001 },
      steps: [idea, `A ${v} km/h, em 1 hora ele anda ${v} km.`,
        `São ${fmt(t, 1)} horas, então ele anda esse tanto ${fmt(t, 1)} vezes: ${v} × ${fmt(t, 1)} = ${fmt(d)} km.`],
      hint: 'Em 1 hora anda esse tanto. Multiplique pelas horas.',
      traps: [{ value: v / t, msg: 'Você dividiu. Mais horas, mais distância — multiplique velocidade pelo tempo.' }] };
    return { prompt: `${ctx} vai a ${v} km/h. Quanto tempo ele leva para percorrer ${fmt(d)} km? (em h)`,
      answer: t, unit: 'h', tol: 0.01, altUnits: { 'min': 1 / 60 },
      steps: [idea, `Em cada hora ele anda um trecho de ${v} km.`,
        `Quantos trechos de ${v} km cabem em ${fmt(d)} km? Divida: ${fmt(d)} ÷ ${v} = ${fmt(t, 1)} trechos.`,
        `Cada trecho leva 1 hora, então são ${fmt(t, 1)} h. Na fórmula: t = d ÷ v.`],
      hint: 'Quantos trechos de 1 hora cabem na distância? Divida a distância pela velocidade.',
      traps: [{ value: d * v, msg: 'Você multiplicou. A pergunta é quantos trechos cabem — isso é dividir.' }] };
  }
  if (kind === 3) { // aceleração
    const a = pick(r, [0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
    const t = pick(r, [2, 4, 5, 6, 8, 10, 12]);
    const v0 = pick(r, [5, 10, 15, 20]);
    const v1 = v0 + a * t;
    const aIdea = `Aceleração é "quanto a velocidade cresce em cada segundo". Pensa no avião na corrida de decolagem: a cada segundo ele fica um bocadinho mais rápido. Se ganha 2 m/s em cada segundo, a aceleração é 2 m/s² — lê-se "metros por segundo, por segundo".`;
    if (r() < 0.5) return { prompt: `Na corrida de decolagem, um avião passa de ${v0} m/s para ${fmt(v1, 1)} m/s em ${t} s, ganhando velocidade sempre do mesmo jeito. Qual é a aceleração, em m/s²?`,
      answer: a, unit: 'm/s²', tol: 0.01,
      steps: [aIdea, `Primeiro: quanto a velocidade cresceu no total? ${fmt(v1, 1)} − ${v0} = ${fmt(a * t, 1)} m/s. Esse crescimento tem nome: Δv (lê-se "delta v", quer dizer "mudança de velocidade").`,
        `Esse crescimento foi repartido pelos ${t} segundos: ${fmt(a * t, 1)} ÷ ${t} = ${fmt(a, 1)} m/s ganhos em cada segundo.`,
        `Aceleração: ${fmt(a, 1)} m/s². Na fórmula: a = Δv ÷ t.`],
      hint: 'Primeiro ache quanto a velocidade cresceu (final menos inicial). Depois reparta pelos segundos.',
      traps: [{ value: v1 / t, msg: 'Você usou a velocidade final inteira. A aceleração conta só o crescimento: velocidade final menos a inicial, repartido pelo tempo.' }] };
    return { prompt: `Um avião começa a corrida a ${v0} m/s e acelera a ${fmt(a, 1)} m/s² (ganha ${fmt(a, 1)} m/s em cada segundo) durante ${t} s. Que velocidade ele tem no fim, em m/s?`,
      answer: v1, unit: 'm/s', tol: 0.01, altUnits: { 'km/h': 1 / 3.6 },
      steps: [aIdea, `Em cada segundo ele ganha ${fmt(a, 1)} m/s. Em ${t} segundos, ganha esse tanto ${t} vezes: ${fmt(a, 1)} × ${t} = ${fmt(a * t, 1)} m/s.`,
        `Some ao que ele já tinha: ${v0} + ${fmt(a * t, 1)} = ${fmt(v1, 1)} m/s.`],
      hint: 'Ache quanto ele ganha no total (aceleração × segundos) e some à velocidade inicial.',
      traps: [{ value: a * t, msg: 'Isso é só o tanto que ele ganhou. Ainda falta somar a velocidade que ele já tinha no começo.' }] };
  }
  // km/h ↔ m/s
  const vms = pick(r, [5, 10, 15, 20, 25, 30, 40, 50]);
  const vkmh = vms * 3.6;
  if (r() < 0.5) return { prompt: `O vento no pátio está a ${fmt(vkmh)} km/h. Quanto é isso em m/s? (Dica da folha: para passar de km/h para m/s, divida por 3,6.)`,
    answer: vms, unit: 'm/s', tol: 0.01, altUnits: { 'km/h': 1 / 3.6 },
    steps: [idea, `Km/h conta quilômetros em 1 hora. M/s conta metros em 1 segundo — pedacinhos bem menores, de tempo e de distância.`,
      `A troca entre os dois nomes é sempre o mesmo número: 3,6. De km/h para m/s o número encolhe, então divida: ${fmt(vkmh)} ÷ 3,6 = ${vms} m/s.`,
      `Confira com um número conhecido: 36 km/h são 10 m/s. Se o seu resultado não bate com essa ideia, trocou o sentido.`],
    hint: 'De km/h para m/s o número encolhe: divida por 3,6.',
    traps: [{ value: vkmh * 3.6, msg: 'Você multiplicou. De km/h para m/s o número encolhe — divida por 3,6.' }] };
  return { prompt: `Na corrida, o avião está a ${vms} m/s. Quanto é isso em km/h? (Dica da folha: para passar de m/s para km/h, multiplique por 3,6.)`,
    answer: vkmh, unit: 'km/h', tol: 0.01, altUnits: { 'm/s': 3.6 },
    steps: [idea, `M/s conta metros em 1 segundo. Km/h conta quilômetros em 1 hora inteira — um tempo muito maior, então o número cresce.`,
      `A troca é sempre 3,6. De m/s para km/h, multiplique: ${vms} × 3,6 = ${fmt(vkmh)} km/h.`,
      `Confira: 10 m/s são 36 km/h. O número em km/h é sempre maior que o número em m/s.`],
    hint: 'De m/s para km/h o número cresce: multiplique por 3,6.',
    traps: [{ value: vms / 3.6, msg: 'Você dividiu. De m/s para km/h o número cresce — multiplique por 3,6.' }] };
}

/* ---------- folha 36: força, massa, peso, atrito ---------- */
function gen36(r, i) {
  const kind = i % 5;
  const idea = `Massa é "quanto de matéria" a peça tem, em kg — é o que a balança mostra. Força é empurrão ou puxão, em newtons (N). Para fazer uma massa acelerar, precisa empurrar: massa maior ou aceleração maior pede empurrão maior. Por isso a fórmula multiplica: F = m × a.`;
  if (kind === 0) { // peso = m × g
    const m = pick(r, [10, 20, 25, 40, 50, 80, 100, 120, 200, 250, 500]);
    const g = pick(r, [10, 9.81]);
    const w = m * g;
    const ctx = pick(r, ['Uma caixa de ferramentas', 'Um motor pequeno', 'Uma bateria', 'Um tambor de óleo']);
    return { prompt: `${ctx} tem massa de ${m} kg. Qual é o peso dela, em N? (Use g = ${fmt(g, 2)} m/s² — é a aceleração com que a Terra puxa tudo para baixo.)`,
      answer: w, unit: 'N', tol: 0.01, altUnits: { 'kn': 1000 },
      steps: [idea, `Peso é a força com que a Terra puxa a peça para baixo. A Terra "acelera" tudo a g = ${fmt(g, 2)} m/s², então o peso é a mesma conta da força: massa × aceleração.`,
        `Multiplique: ${m} × ${fmt(g, 2)} = ${fmt(w, 1)} N.`,
        `Repare: massa (kg) e peso (N) não são a mesma coisa. A massa é a peça; o peso é o puxão da Terra nela. Na Lua, a massa era a mesma e o peso, menor.`],
      hint: 'Peso é massa vezes g. Multiplique.',
      traps: [{ value: m, msg: 'Isso é a massa, em kg. Peso é força, em N: multiplique a massa por g.' },
              { value: m / g, msg: 'Você dividiu. Peso é massa vezes g — multiplique.' }] };
  }
  if (kind === 1 || kind === 2) { // F = m × a, isolar
    const m = pick(r, [10, 20, 25, 40, 50, 80, 100, 200, 400, 500, 1000]);
    const a = pick(r, [0.5, 1.5, 2, 2.5, 4, 5]);
    const F = m * a;
    const ctx = pick(r, ['um carrinho de bagagem', 'uma caixa pesada sobre rodízios', 'um avião leve sendo rebocado']);
    if (kind === 1) return { prompt: `Que força é preciso para acelerar ${ctx} de ${m} kg a ${fmt(a, 1)} m/s²? (Ignore o atrito.)`,
      answer: F, unit: 'N', tol: 0.01, altUnits: { 'kn': 1000 },
      steps: [idea, `Você sabe a massa (${m} kg) e a aceleração que quer (${fmt(a, 1)} m/s²). Falta o empurrão.`,
        `Multiplique os dois: ${m} × ${fmt(a, 1)} = ${fmt(F)} N.`,
        `Faz sentido: para acelerar o dobro, ou uma massa do dobro, o empurrão dobra junto.`],
      hint: 'Força é massa vezes aceleração. Multiplique.',
      traps: [{ value: m / a, msg: 'Você dividiu. Massa maior pede mais força, não menos — multiplique massa pela aceleração.' }] };
    if (r() < 0.5) return { prompt: `Uma força de ${fmt(F)} N acelera ${ctx} a ${fmt(a, 1)} m/s². Qual é a massa dele, em kg? (Ignore o atrito.)`,
      answer: m, unit: 'kg', tol: 0.01,
      steps: [idea, `Você sabe o empurrão (${fmt(F)} N) e a aceleração (${fmt(a, 1)} m/s²). Falta a massa.`,
        `Como F = m × a, para achar a massa divida a força pela aceleração: ${fmt(F)} ÷ ${fmt(a, 1)} = ${m} kg.`,
        `Faz sentido: com o mesmo empurrão, se acelera pouco é porque a massa é grande.`],
      hint: 'Divida a força pela aceleração. O resultado é a massa, em kg.',
      traps: [{ value: F * a, msg: 'Você multiplicou. Para achar a massa, divida a força pela aceleração.' }] };
    return { prompt: `Uma força de ${fmt(F)} N empurra ${ctx} de ${m} kg. Que aceleração ele ganha, em m/s²? (Ignore o atrito.)`,
      answer: a, unit: 'm/s²', tol: 0.01,
      steps: [idea, `Você sabe o empurrão (${fmt(F)} N) e a massa (${m} kg). Falta a aceleração.`,
        `Como F = m × a, para achar a aceleração divida a força pela massa: ${fmt(F)} ÷ ${m} = ${fmt(a, 1)} m/s².`,
        `Faz sentido: o mesmo empurrão acelera muito uma peça leve e pouco uma peça pesada.`],
      hint: 'Divida a força pela massa. O resultado é a aceleração.',
      traps: [{ value: F * m, msg: 'Você multiplicou. Para achar a aceleração, divida a força pela massa.' }] };
  }
  // atrito: F = μ × normal
  const mu = pick(r, [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const N = pick(r, [200, 400, 500, 800, 1000, 1200, 2000, 4000]);
  const F = mu * N;
  const aIdea = `Atrito é a força que segura duas superfícies quando uma tenta deslizar sobre a outra — como arrastar uma caixa no chão do hangar. Quanto mais a caixa aperta o chão (esse aperto chama-se força normal), mais o atrito segura. E chão áspero segura mais que chão liso: isso é o coeficiente de atrito, a letra grega μ (lê-se "mi"). μ pequeno = escorrega fácil; μ grande = agarra.`;
  if (kind === 3) return { prompt: `Uma caixa aperta o chão com ${fmt(N)} N de força normal. O coeficiente de atrito entre a caixa e o chão é μ = ${fmt(mu, 2)}. Que força de atrito segura a caixa, em N?`,
    answer: F, unit: 'N', tol: 0.01, altUnits: { 'kn': 1000 },
    steps: [aIdea, `O μ diz que fração do aperto vira força segurando. μ = ${fmt(mu, 2)} quer dizer: de cada 100 N de aperto, ${fmt(mu * 100)} N viram atrito.`,
      `Multiplique o aperto por essa fração: ${fmt(N)} × ${fmt(mu, 2)} = ${fmt(F)} N.`,
      `Na fórmula: força de atrito = μ × força normal.`],
    hint: 'Multiplique a força normal pelo μ.',
    traps: [{ value: N / mu, msg: 'Você dividiu. O atrito é uma fração do aperto — menor que ele. Multiplique pelo μ.' },
            { value: N, msg: 'Isso é o aperto inteiro. O atrito é só a fração dele que o μ indica: multiplique pelo μ.' }] };
  if (r() < 0.5) return { prompt: `Para arrastar uma caixa que aperta o chão com ${fmt(N)} N, é preciso vencer ${fmt(F)} N de atrito. Qual é o coeficiente de atrito μ entre a caixa e o chão? (responda só o número, sem unidade)`,
    answer: mu, unit: '', tol: 0.02, absTol: 0.005,
    steps: [aIdea, `O μ é a fração do aperto que vira atrito. A pergunta é: que fração de ${fmt(N)} N são ${fmt(F)} N?`,
      `Divida o atrito pelo aperto: ${fmt(F)} ÷ ${fmt(N)} = ${fmt(mu, 2)}.`,
      `μ não tem unidade: é só uma fração, um "quanto de cada 1". μ = ${fmt(mu, 2)} quer dizer que o atrito é ${fmt(mu * 100)}% do aperto.`],
    hint: 'Divida a força de atrito pela força normal.',
    traps: [{ value: N / F, msg: 'Você dividiu ao contrário. É atrito dividido pelo aperto — e o μ sai menor que 1.' }] };
  const m = pick(r, [20, 40, 50, 80, 100, 200]);
  const w = m * 10, f2 = mu * w;
  return { prompt: `Uma caixa de ${m} kg está no chão do hangar (use g = 10 m/s²). O coeficiente de atrito é μ = ${fmt(mu, 2)}. Que força é preciso para começar a arrastá-la, em N?`,
    answer: f2, unit: 'N', tol: 0.01, altUnits: { 'kn': 1000 },
    steps: [aIdea, `Primeiro ache com que força a caixa aperta o chão: é o peso dela. Peso = massa × g = ${m} × 10 = ${fmt(w)} N. Num chão plano, esse peso é a força normal.`,
      `O atrito é a fração μ desse aperto: ${fmt(w)} × ${fmt(mu, 2)} = ${fmt(f2)} N.`,
      `É essa a força que você precisa vencer para ela começar a deslizar.`],
    hint: 'Primeiro o peso (massa × g). Depois multiplique o peso pelo μ.',
    traps: [{ value: w, msg: 'Isso é o peso da caixa. O atrito é só a fração μ dele: multiplique pelo μ.' },
            { value: m * mu, msg: 'Você usou a massa direto. Primeiro vire massa em peso (× g), depois multiplique pelo μ.' }] };
}

/* ---------- folha 37: torque T = F × d (reutilizada do piloto) ---------- */
function gen37(r, i) {
  const F = pick(r, [20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250]);
  const d = pick(r, [0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]);
  const T = F * d, ask = i % 3;
  const cm = r() < 0.4, dTxt = cm ? `${fmt(d * 100)} cm` : `${fmt(d, 2)} m`;
  const ctx = pick(r, ['na ponta da chave', 'na ponta da chave de torque', 'no cabo da catraca']);
  const idea = `Torque é a força de girar o parafuso, empurrando perpendicular ao cabo da chave (de lado, não ao longo dela). Pensa numa porta: empurrar perto da dobradiça é difícil; empurrar na maçaneta, longe da dobradiça, é fácil. Com a chave é igual: quanto mais longe do parafuso você empurra, mais torque a mesma força faz. Por isso a fórmula multiplica força (F) pela distância (d): T = F × d.`;
  const conv = cm ? [`A chave mede ${fmt(d * 100)} cm, mas a fórmula quer a distância em metros. Como 100 cm fazem 1 m, divida por 100: ${fmt(d * 100)} cm = ${fmt(d, 2)} m.`] : [];
  if (ask === 0) return { prompt: `Você empurra com ${F} N de força, perpendicular ao cabo, ${ctx} de ${dTxt}. Que torque chega no parafuso, em N·m?`,
    answer: T, unit: 'N·m', tol: 0.01, altUnits: { 'nm': 1 },
    steps: [idea, ...conv,
      `Agora multiplique a força pela distância: ${F} × ${fmt(d, 2)} = ${fmt(T, 2)} N·m.`,
      `N·m lê-se "newton-metro": é força vezes distância, do jeito que a fórmula pede.`],
    hint: 'Torque é força vezes distância, com a distância em metros. Multiplique.',
    traps: [{ value: F / d, msg: 'Você dividiu. Empurrar mais longe faz mais torque, não menos — multiplique força pela distância.' },
            ...(cm ? [{ value: F * d * 100, msg: 'Você usou os centímetros direto. A fórmula quer metros: divida os cm por 100 primeiro.' }] : [])] };
  if (ask === 1) return { prompt: `O manual pede ${fmt(T, 2)} N·m de torque e a sua chave tem ${dTxt}. Que força perpendicular ao cabo você precisa fazer na ponta, em N?`,
    answer: F, unit: 'N', tol: 0.01, altUnits: { 'kn': 1000 },
    steps: [idea, ...conv,
      `Você já sabe o torque que precisa (${fmt(T, 2)} N·m) e o tamanho da chave (${fmt(d, 2)} m). Falta a força.`,
      `Como torque é força × distância, para achar a força divida o torque pela distância: ${fmt(T, 2)} ÷ ${fmt(d, 2)} = ${F} N.`,
      `Faz sentido: chave mais longa pede menos força na mão.`],
    hint: 'Divida o torque pelo tamanho da chave, em metros.',
    traps: [{ value: T * d, msg: 'Você multiplicou. Para achar a força, divida o torque pela distância da chave.' },
            ...(cm ? [{ value: T / (d * 100), msg: 'Você dividiu pelos centímetros. A fórmula quer metros: divida os cm por 100 primeiro.' }] : [])] };
  return { prompt: `Você empurra com ${F} N de força, perpendicular ao cabo. Que comprimento de chave precisa para fazer ${fmt(T, 2)} N·m de torque? (responda em m)`,
    answer: d, unit: 'm', tol: 0.01, altUnits: { 'cm': 0.01 },
    steps: [idea,
      `Você já sabe o torque que precisa (${fmt(T, 2)} N·m) e a força da sua mão (${F} N). Falta o tamanho da chave.`,
      `Como torque é força × distância, para achar a distância divida o torque pela força: ${fmt(T, 2)} ÷ ${F} = ${fmt(d, 2)} m.`,
      `Faz sentido: com menos força na mão, precisa de uma chave mais longa.`],
    hint: 'Divida o torque pela força. O resultado é o tamanho da chave, em metros.',
    traps: [{ value: T * F, msg: 'Você multiplicou. Para achar o tamanho da chave, divida o torque pela força.' }] };
}

/* ---------- folha 38: pressão e força hidráulica ---------- */
function gen38(r, i) {
  const kind = i % 4;
  const idea = `Pressão é força espalhada. Pensa em pisar na neve: com sapato fino você afunda, com raquete larga não. A mesma força, espalhada numa área maior, aperta menos em cada pedacinho. A fórmula diz isso: pressão (P) = força (F) ÷ área (A). Psi quer dizer "libras em cada polegada quadrada": é a força que há em cada pedacinho de 1 in².`;
  if (kind === 3) { // pistão pelo diâmetro: área primeiro
    const dia = pick(r, [1, 2, 3, 4, 5]);
    const P = pick(r, [1000, 1500, 2000, 2500, 3000]);
    const A = 3.14 * dia * dia / 4, F = P * A;
    const ctx = pick(r, ['Um atuador do trem de pouso', 'Um pistão hidráulico', 'Um cilindro do sistema hidráulico']);
    return { prompt: `${ctx} tem pistão com ${dia} in de diâmetro e recebe ${fmt(P)} psi de pressão. Que força ele faz, em lb? (Use π = 3,14. Área do círculo = π × diâmetro² ÷ 4.)`,
      answer: F, unit: 'lb', tol: 0.01,
      steps: [idea, `Primeiro ache a área do pistão, porque a pressão aperta a área inteira. Área do círculo = π × diâmetro² ÷ 4 = 3,14 × ${dia}² ÷ 4 = ${fmt(A, 3)} in².`,
        `Em cada pedacinho de 1 in² há ${fmt(P)} lb de força. O pistão tem ${fmt(A, 3)} pedacinhos.`,
        `Some a força de todos os pedacinhos, multiplicando: ${fmt(P)} × ${fmt(A, 3)} = ${fmt(F)} lb.`,
        `Na fórmula, isso é deixar o F sozinho: F = P × A.`],
      hint: 'Primeiro a área do pistão (π × diâmetro² ÷ 4). Depois multiplique a pressão pela área.',
      traps: [{ value: P * dia, msg: 'Você multiplicou a pressão pelo diâmetro. A pressão aperta a área do pistão, não o diâmetro: ache a área primeiro.' },
              { value: P / A, msg: 'Você dividiu. Cada pedacinho já tem essa força; o total é maior — multiplique pela área.' }] };
  }
  const A = pick(r, [0.5, 2, 2.5, 4, 5, 8, 10, 12.5, 20, 25]);
  const P = pick(r, [100, 200, 250, 400, 500, 1000, 1500, 2000, 2500, 3000]);
  const F = P * A;
  if (kind === 0) return { prompt: `Um pistão hidráulico tem área de ${fmt(A, 1)} in² e pressão de ${fmt(P)} psi. Que força ele faz, em lb?`,
    answer: F, unit: 'lb', tol: 0.01,
    steps: [idea, `Em cada pedacinho de 1 in² há ${fmt(P)} lb de força.`,
      `O pistão tem ${fmt(A, 1)} pedacinhos desses. Some a força de todos: ${fmt(A, 1)} × ${fmt(P)} = ${fmt(F)} lb.`,
      `Na fórmula, isso é deixar o F sozinho: F = P × A. Para desfazer a divisão, multiplique.`],
    hint: 'Cada polegada quadrada tem essa força. Quantas polegadas quadradas são? Multiplique.',
    traps: [{ value: P / A, msg: 'Você dividiu. Se cada pedacinho já tem essa força, o total é maior — multiplique pela área.' }] };
  if (kind === 1) return { prompt: `Você precisa de ${fmt(F)} lb de força, com pressão hidráulica de ${fmt(P)} psi. Que área de pistão precisa, em in²?`,
    answer: A, unit: 'in²', tol: 0.01,
    steps: [idea, `Cada pedacinho de 1 in² entrega ${fmt(P)} lb de força.`,
      `Você precisa de ${fmt(F)} lb no total. Quantos pedacinhos precisa juntar? Divida o total pelo que cada pedacinho entrega: ${fmt(F)} ÷ ${fmt(P)} = ${fmt(A, 1)} pedacinhos.`,
      `Cada pedacinho é 1 in², então a área é ${fmt(A, 1)} in². Na fórmula: A = F ÷ P.`],
    hint: 'Cada polegada quadrada entrega um tanto de força. Divida a força total por esse tanto.',
    traps: [{ value: F * P, msg: 'Você multiplicou. A pergunta é quantos pedacinhos precisa — isso é dividir o total pelo que cada um entrega.' }] };
  return { prompt: `Uma força de ${fmt(F)} lb aperta uma área de ${fmt(A, 1)} in² (por exemplo, o pé do macaco no piso). Qual é a pressão, em psi?`,
    answer: P, unit: 'psi', tol: 0.01, altUnits: { 'lb/in²': 1 },
    steps: [idea, `A força total, ${fmt(F)} lb, se espalha igualmente pelos ${fmt(A, 1)} pedacinhos de 1 in².`,
      `Reparta a força pelos pedacinhos: ${fmt(F)} ÷ ${fmt(A, 1)} = ${fmt(P)} lb em cada pedacinho.`,
      `"Libras em cada polegada quadrada" é psi. Pressão: ${fmt(P)} psi. Na fórmula: P = F ÷ A.`],
    hint: 'Reparta a força total pelos pedacinhos de área. Divida.',
    traps: [{ value: F * A, msg: 'Você multiplicou. Pressão é a força repartida pela área — divida.' }] };
}

/* ---------- folha 39: trabalho, energia, potência, hp ---------- */
function gen39(r, i) {
  const kind = i % 5;
  const idea = `Trabalho é empurrar uma coisa e ela andar: força vezes distância, W = F × d, medido em joules (J). Energia é trabalho guardado — a peça levantada ou em movimento guarda a capacidade de fazer trabalho. Potência é a pressa: quanto trabalho sai em cada segundo, P = W ÷ t, medida em watts (W).`;
  if (kind === 0) {
    const F = pick(r, [50, 100, 120, 200, 250, 400, 500, 800, 1000]);
    const d = pick(r, [2, 2.5, 4, 5, 8, 10, 12, 20]);
    const W = F * d;
    const ctx = pick(r, ['empurra um carrinho de ferramentas', 'puxa uma caixa com uma corda', 'arrasta um suporte pelo hangar']);
    if (r() < 0.6) return { prompt: `Você ${ctx} com ${F} N de força, ao longo de ${fmt(d, 1)} m. Quanto trabalho você faz, em J?`,
      answer: W, unit: 'J', tol: 0.01, altUnits: { 'kj': 1000 },
      steps: [idea, `Em cada metro do caminho, você entrega ${F} J de trabalho.`,
        `São ${fmt(d, 1)} metros, então some esse tanto ${fmt(d, 1)} vezes, multiplicando: ${F} × ${fmt(d, 1)} = ${fmt(W)} J.`],
      hint: 'Trabalho é força vezes distância. Multiplique.',
      traps: [{ value: F / d, msg: 'Você dividiu. Empurrar por mais metros é mais trabalho, não menos — multiplique força pela distância.' }] };
    return { prompt: `Um guincho faz ${fmt(W)} J de trabalho levantando uma carga com ${F} N de força. Que distância a carga subiu, em m?`,
      answer: d, unit: 'm', tol: 0.01, altUnits: { 'cm': 0.01 },
      steps: [idea, `Em cada metro que a carga sobe, o guincho gasta ${F} J.`,
        `Quantos metros cabem em ${fmt(W)} J? Divida o trabalho total pelo gasto de 1 metro: ${fmt(W)} ÷ ${F} = ${fmt(d, 1)} m.`,
        `Na fórmula W = F × d, deixar o d sozinho é d = W ÷ F.`],
      hint: 'Divida o trabalho pela força. O resultado é a distância, em metros.',
      traps: [{ value: W * F, msg: 'Você multiplicou. Para achar a distância, divida o trabalho pela força.' }] };
  }
  if (kind === 1) { // potência W = trabalho/tempo, isolar tempo
    const P = pick(r, [100, 200, 250, 400, 500, 750, 1000, 1500, 2000]);
    const t = pick(r, [2, 4, 5, 8, 10, 20, 30, 60]);
    const W = P * t;
    if (r() < 0.6) return { prompt: `Um motor elétrico faz ${fmt(W)} J de trabalho em ${t} s, sempre no mesmo ritmo. Qual é a potência dele, em W?`,
      answer: P, unit: 'W', tol: 0.01, altUnits: { 'kw': 1000 },
      steps: [idea, `O trabalho todo, ${fmt(W)} J, foi repartido igualmente pelos ${t} segundos.`,
        `Para saber o tanto de 1 segundo só, reparta: ${fmt(W)} ÷ ${t} = ${fmt(P)} J em cada segundo.`,
        `Joule por segundo tem nome próprio: watt. Potência: ${fmt(P)} W.`],
      hint: 'Reparta o trabalho pelos segundos. Divida.',
      traps: [{ value: W * t, msg: 'Você multiplicou. Potência é o trabalho repartido pelo tempo — divida.' }] };
    return { prompt: `Um guincho de ${fmt(P)} W precisa fazer ${fmt(W)} J de trabalho para levantar um motor. Quanto tempo ele leva, em s?`,
      answer: t, unit: 's', tol: 0.01, altUnits: { 'min': 60 },
      steps: [idea, `Em cada segundo, o guincho entrega ${fmt(P)} J de trabalho.`,
        `Quantos segundos precisa juntar para chegar a ${fmt(W)} J? Divida o total pelo tanto de 1 segundo: ${fmt(W)} ÷ ${fmt(P)} = ${t} s.`],
      hint: 'Divida o trabalho total pela potência (o tanto de cada segundo).',
      traps: [{ value: W * P, msg: 'Você multiplicou. A pergunta é quantos segundos precisa — isso é dividir.' }] };
  }
  if (kind === 2) { // energia cinética
    const m = pick(r, [2, 4, 5, 10, 20, 40, 50, 100]);
    const v = pick(r, [2, 3, 4, 5, 6, 10, 20]);
    const Ec = 0.5 * m * v * v;
    const ctx = pick(r, ['Um carrinho de bagagem', 'Uma caixa sobre rodízios', 'Um tambor rolando devagar']);
    return { prompt: `${ctx} tem massa de ${m} kg e vai a ${v} m/s. Quanta energia de movimento (energia cinética) ele tem, em J? (Ec = ½ × m × v²)`,
      answer: Ec, unit: 'J', tol: 0.01, altUnits: { 'kj': 1000 },
      steps: [`Energia cinética é a energia guardada no movimento: é o trabalho que a peça em movimento consegue fazer ao parar — por isso uma caixa rápida machuca mais que uma devagar. A fórmula é Ec = ½ × massa × velocidade². O ² quer dizer "velocidade vezes ela mesma".`,
        `Primeiro a velocidade ao quadrado: ${v} × ${v} = ${v * v}. Repare: dobrar a velocidade quadruplica esse pedaço — é por isso que velocidade pesa tanto.`,
        `Agora junte tudo: metade da massa, ${m} ÷ 2 = ${fmt(m / 2, 1)}, vezes o quadrado: ${fmt(m / 2, 1)} × ${v * v} = ${fmt(Ec)} J.`],
      hint: 'Primeiro velocidade vezes ela mesma. Depois metade da massa vezes esse resultado.',
      traps: [{ value: m * v * v, msg: 'Você esqueceu a metade (½) da fórmula. Energia cinética é metade da massa vezes velocidade ao quadrado.' },
              { value: 0.5 * m * v, msg: 'Você usou a velocidade uma vez só. É velocidade ao quadrado: velocidade vezes ela mesma.' }] };
  }
  if (kind === 3) { // energia potencial
    const m = pick(r, [5, 10, 20, 25, 40, 50, 80, 100, 200]);
    const h = pick(r, [1.5, 2, 2.5, 3, 4, 5, 6, 10]);
    const Ep = m * 10 * h;
    const ctx = pick(r, ['Um motor', 'Uma caixa de peças', 'Uma bateria pesada']);
    return { prompt: `${ctx} de ${m} kg está no guincho, a ${fmt(h, 1)} m de altura. Quanta energia guardada pela altura (energia potencial) ele tem, em J? (Ep = m × g × h, use g = 10 m/s².)`,
      answer: Ep, unit: 'J', tol: 0.01, altUnits: { 'kj': 1000 },
      steps: [`Energia potencial é trabalho guardado na altura: se a peça cair, a Terra devolve esse trabalho na queda. É por isso que nada fica pendurado sobre a cabeça de ninguém no hangar. A fórmula é Ep = massa × g × altura.`,
        `Primeiro o peso da peça: ${m} × 10 = ${fmt(m * 10)} N.`,
        `Levantar esse peso por ${fmt(h, 1)} m é trabalho = força × distância: ${fmt(m * 10)} × ${fmt(h, 1)} = ${fmt(Ep)} J guardados.`],
      hint: 'Primeiro o peso (massa × g). Depois peso vezes altura.',
      traps: [{ value: m * h, msg: 'Você esqueceu o g. Primeiro vire massa em peso (× g), depois multiplique pela altura.' },
              { value: m * 10, msg: 'Isso é só o peso. Ainda falta multiplicar pela altura.' }] };
  }
  // hp ↔ W
  const hp = pick(r, [1, 2, 3, 4, 5, 10, 20, 50, 100, 150, 200]);
  const W = hp * 746;
  if (r() < 0.5) return { prompt: `Um motor tem ${hp} hp de potência. Quanto é isso em watts? (1 hp = 746 W.)`,
    answer: W, unit: 'W', tol: 0.01, altUnits: { 'kw': 1000 },
    steps: [idea, `Hp (horsepower, "cavalo de força") é só outro nome para potência — um nome grande: dentro de 1 hp cabem 746 W.`,
      `Você tem ${hp} pacotes grandes. Cada um vale 746 W: ${hp} × 746 = ${fmt(W)} W.`,
      `O número cresceu, e está certo: watt é o nome menor.`],
    hint: 'Cada hp vale 746 W. Multiplique por 746.',
    traps: [{ value: hp / 746, msg: 'Você dividiu. Watt é o nome menor, então o número cresce — multiplique por 746.' }] };
  return { prompt: `Um motor elétrico entrega ${fmt(W)} W de potência. Quanto é isso em hp? (1 hp = 746 W.)`,
    answer: hp, unit: 'hp', tol: 0.01,
    steps: [idea, `Hp é o pacote grande de potência: dentro de 1 hp cabem 746 W.`,
      `Junte os watts em grupos de 746. Cada grupo vira 1 hp. Juntar em grupos é dividir: ${fmt(W)} ÷ 746 = ${hp} hp.`,
      `O número encolheu, e está certo: hp é o nome maior.`],
    hint: 'Junte os watts em grupos de 746. Divida por 746.',
    traps: [{ value: W * 746, msg: 'Você multiplicou. Hp é o nome maior, então o número encolhe — divida por 746.' }] };
}

/* ---------- folha 40: máquinas simples — alavanca, vantagem, eficiência ---------- */
function gen40(r, i) {
  const kind = i % 4;
  const idea = `Alavanca é a gangorra do hangar: uma barra apoiada num ponto. A criança leve sentada longe do apoio levanta o adulto sentado perto. O que importa é força × distância de cada lado: quando os dois lados empatam, a gangorra equilibra. Por isso: esforço × distância do esforço = carga × distância da carga.`;
  if (kind === 0 || kind === 1) {
    const ratio = pick(r, [2, 2.5, 3, 4, 5, 6, 8, 10]);
    const d2 = pick(r, [0.2, 0.25, 0.4, 0.5]);
    const d1 = ratio * d2;
    const F1 = pick(r, [20, 25, 40, 50, 60, 80, 100]);
    const F2 = F1 * ratio;
    const ctx = pick(r, ['Uma alavanca levanta a roda para trocar o pneu', 'Uma barra de alavanca move um motor no suporte', 'Um macaco de alavanca levanta a cauda']);
    if (kind === 0) return { prompt: `${ctx}: a carga de ${fmt(F2)} N está a ${fmt(d2, 2)} m do apoio, e você empurra a ${fmt(d1, 2)} m do apoio, do outro lado. Que força de esforço você precisa fazer, em N?`,
      answer: F1, unit: 'N', tol: 0.01, svg: leverSvg(F1, d1, d2),
      steps: [idea, `Primeiro ache o "lado da carga": força × distância = ${fmt(F2)} × ${fmt(d2, 2)} = ${fmt(F2 * d2)} N·m. É esse tanto que o seu lado precisa empatar.`,
        `O seu lado é esforço × ${fmt(d1, 2)} m. Para achar o esforço, divida o empate pela sua distância: ${fmt(F2 * d2)} ÷ ${fmt(d1, 2)} = ${F1} N.`,
        `Repare: você empurra ${fmt(ratio, 1)} vezes mais longe que a carga, então faz ${fmt(ratio, 1)} vezes menos força. A alavanca troca distância por força.`],
      hint: 'Ache carga × distância dela. Depois divida pela distância do seu esforço.',
      traps: [{ value: F2 * ratio, msg: 'Você inverteu os lados. Empurrar mais longe pede menos força, não mais: divida pelo tanto de vezes que a sua distância é maior.' },
              { value: F2, msg: 'Isso é a carga inteira. Com a alavanca mais longa do seu lado, o esforço é menor que a carga.' }] };
    return { prompt: `${ctx}: você empurra com ${F1} N a ${fmt(d1, 2)} m do apoio, e a carga está a ${fmt(d2, 2)} m do apoio, do outro lado. Que carga essa alavanca consegue levantar, em N?`,
      answer: F2, unit: 'N', tol: 0.01, svg: leverSvg(F1, d1, d2),
      steps: [idea, `Primeiro ache o "seu lado": esforço × distância = ${F1} × ${fmt(d1, 2)} = ${fmt(F1 * d1)} N·m. É esse tanto que o lado da carga precisa empatar.`,
        `O lado da carga é carga × ${fmt(d2, 2)} m. Para achar a carga, divida o empate pela distância dela: ${fmt(F1 * d1)} ÷ ${fmt(d2, 2)} = ${fmt(F2)} N.`,
        `Repare: a carga está ${fmt(ratio, 1)} vezes mais perto do apoio, então a alavanca levanta ${fmt(ratio, 1)} vezes a sua força.`],
      hint: 'Ache esforço × distância dele. Depois divida pela distância da carga.',
      traps: [{ value: F1 / ratio, msg: 'Você inverteu os lados. A carga perto do apoio sai maior que o esforço, não menor.' }] };
  }
  if (kind === 2) { // vantagem mecânica
    const ma = pick(r, [2, 3, 4, 5, 6, 8, 10, 12, 20]);
    const F1 = pick(r, [25, 40, 50, 80, 100, 125, 200]);
    const F2 = ma * F1;
    const ctx = pick(r, ['Um conjunto de roldanas (talha)', 'Um macaco de rosca', 'Uma alavanca comprida']);
    if (r() < 0.5) return { prompt: `${ctx} levanta uma carga de ${fmt(F2)} N com um esforço de só ${F1} N. Qual é a vantagem mecânica dele? (responda só o número: quantas vezes ele multiplica a sua força)`,
      answer: ma, unit: '', tol: 0.01,
      steps: [`Vantagem mecânica é "quantas vezes a máquina multiplica a sua força". Pensa numa troca: você entrega força pequena e recebe força grande — mas em troca puxa muito mais corda, ou empurra por um caminho muito mais longo. Nada é de graça: troca-se distância por força.`,
        `A pergunta é: quantas vezes ${F1} N cabem em ${fmt(F2)} N? Divida a carga pelo esforço: ${fmt(F2)} ÷ ${F1} = ${ma}.`,
        `Vantagem mecânica ${ma}: cada 1 N seu vira ${ma} N na carga — e a sua mão anda ${ma} vezes o caminho da carga.`],
      hint: 'Divida a carga pelo esforço.',
      traps: [{ value: F1 / F2, msg: 'Você dividiu ao contrário. É carga dividida pelo esforço — e o resultado é maior que 1.' }] };
    return { prompt: `${ctx} tem vantagem mecânica de ${ma} (multiplica a força por ${ma}). Que esforço é preciso para levantar uma carga de ${fmt(F2)} N, em N? (Ignore as perdas.)`,
      answer: F1, unit: 'N', tol: 0.01,
      steps: [`Vantagem mecânica é "quantas vezes a máquina multiplica a sua força". Em troca, a sua mão anda esse tanto de vezes mais caminho que a carga.`,
        `Se cada 1 N seu vira ${ma} N na carga, para juntar ${fmt(F2)} N de carga você entrega a carga repartida por ${ma}: ${fmt(F2)} ÷ ${ma} = ${F1} N de esforço.`,
        `Em troca, a sua mão anda ${ma} vezes o caminho que a carga sobe. Força pequena, caminho comprido — é sempre essa a troca.`],
      hint: 'Divida a carga pela vantagem mecânica.',
      traps: [{ value: F2 * ma, msg: 'Você multiplicou. A máquina ajuda: o esforço é menor que a carga — divida.' }] };
  }
  // eficiência
  const eff = pick(r, [60, 70, 75, 80, 85, 90, 95]);
  const Win = pick(r, [200, 400, 500, 800, 1000, 2000, 4000]);
  const Wout = Win * eff / 100;
  const ctx = pick(r, ['Um guincho', 'Um conjunto de roldanas', 'Um macaco hidráulico']);
  if (r() < 0.6) return { prompt: `${ctx} recebe ${fmt(Win)} J de trabalho e entrega ${fmt(Wout)} J levantando a carga. O resto vira calor e atrito. Qual é a eficiência dele, em %?`,
    answer: eff, unit: '%', tol: 0.01,
    steps: [`Nenhuma máquina entrega tudo o que recebe: um pedaço sempre escapa em atrito e calor. Eficiência é "que pedaço do que entrou saiu como trabalho útil", contado em cada 100 — porcentagem.`,
      `Divida o que saiu pelo que entrou: ${fmt(Wout)} ÷ ${fmt(Win)} = ${fmt(eff / 100, 2)}. Isso é o pedaço, em decimal.`,
      `Para falar "em cada 100", multiplique por 100: ${fmt(eff / 100, 2)} × 100 = ${eff}%. De cada 100 J que entram, ${eff} J levantam a carga.`],
    hint: 'Divida o trabalho que saiu pelo que entrou. Depois multiplique por 100.',
    traps: [{ value: Win / Wout * 100, msg: 'Você dividiu ao contrário — e eficiência nunca passa de 100%. É o que saiu dividido pelo que entrou.' }] };
  return { prompt: `${ctx} tem eficiência de ${eff}% (de cada 100 J que entram, ${eff} J viram trabalho útil). Quantos joules de trabalho útil ele entrega se receber ${fmt(Win)} J, em J?`,
    answer: Wout, unit: 'J', tol: 0.01, altUnits: { 'kj': 1000 },
    steps: [`Eficiência é o pedaço do trabalho que sobrevive ao atrito e ao calor. ${eff}% quer dizer: de cada 100 J que entram, ${eff} J saem como trabalho útil.`,
      `Um pedacinho de 1% vale ${fmt(Win)} ÷ 100 = ${fmt(Win / 100, 1)} J.`,
      `Pegue ${eff} pedacinhos: ${eff} × ${fmt(Win / 100, 1)} = ${fmt(Wout)} J de trabalho útil.`],
    hint: 'Ache quanto vale 1% do trabalho que entra e multiplique pela eficiência.',
    traps: [{ value: Win * 100 / eff, msg: 'Você dividiu pela eficiência. O trabalho útil é menor que o que entra — pegue a porcentagem dele.' }] };
}

/* ---------- folha 41: engrenagens e correias — razão e rpm ---------- */
function gen41(r, i) {
  const kind = i % 4;
  const idea = `Engrenagens são rodas dentadas que se empurram dente a dente. Pensa em duas rodas encostadas: quando a pequena dá uma volta, ela empurra todos os dentes dela pela grande — a grande anda só esse tanto de dentes. Roda com o dobro de dentes gira à metade da velocidade, mas com o dobro de força de girar. É a mesma troca da alavanca: velocidade por força.`;
  const z1 = pick(r, [12, 15, 16, 18, 20, 24, 25, 30, 36, 40]);
  const k = pick(r, [2, 2.5, 3, 4, 5]);
  const z2 = z1 * k;
  const rpm1 = pick(r, [600, 900, 1200, 1500, 1800, 2400, 3000, 3600]);
  const rpm2 = rpm1 / k;
  if (kind === 0) return { prompt: `Uma engrenagem motora de ${z1} dentes gira a ${fmt(rpm1)} rpm e engrena numa movida de ${fmt(z2)} dentes. A quantas rpm gira a movida?`,
    answer: rpm2, unit: 'rpm', tol: 0.01, svg: gearSvg(z1, z2),
    steps: [idea, `Primeiro compare os tamanhos: a movida tem ${fmt(z2)} ÷ ${z1} = ${fmt(k, 1)} vezes os dentes da motora.`,
      `Roda ${fmt(k, 1)} vezes maior gira ${fmt(k, 1)} vezes mais devagar. Divida a velocidade: ${fmt(rpm1)} ÷ ${fmt(k, 1)} = ${fmt(rpm2)} rpm.`,
      `Na fórmula: rpm da movida = rpm da motora × (dentes da motora ÷ dentes da movida).`],
    hint: 'Quantas vezes a movida é maior? Divida as rpm por esse tanto de vezes.',
    traps: [{ value: rpm1 * k, msg: 'Você multiplicou. Engrenagem maior gira mais devagar, não mais rápido — divida.' }] };
  if (kind === 1) { // motora menor? velocidade sobe: movida menor
    return { prompt: `Num acessório, a engrenagem motora tem ${fmt(z2)} dentes, gira a ${fmt(rpm2)} rpm e engrena numa movida menor, de ${z1} dentes. A quantas rpm gira a movida?`,
      answer: rpm1, unit: 'rpm', tol: 0.01, svg: gearSvg(z2, z1),
      steps: [idea, `Compare os tamanhos: a motora tem ${fmt(z2)} ÷ ${z1} = ${fmt(k, 1)} vezes os dentes da movida.`,
        `A movida é ${fmt(k, 1)} vezes menor, então gira ${fmt(k, 1)} vezes mais rápido: ${fmt(rpm2)} × ${fmt(k, 1)} = ${fmt(rpm1)} rpm.`,
        `Em troca, ela entrega ${fmt(k, 1)} vezes menos força de girar. Velocidade e força trocam sempre.`],
      hint: 'A movida é menor: ela gira mais rápido. Multiplique as rpm pelo tanto de vezes.',
      traps: [{ value: rpm2 / k, msg: 'Você dividiu. Engrenagem menor gira mais rápido — multiplique.' }] };
  }
  if (kind === 2) { // correia / polias, ou achar dentes
    if (r() < 0.5) {
      const d1 = pick(r, [5, 6, 8, 10, 12]);
      const d2 = d1 * k;
      return { prompt: `Uma correia liga uma polia motora de ${d1} cm de diâmetro, girando a ${fmt(rpm1)} rpm, a uma polia movida de ${fmt(d2)} cm. A quantas rpm gira a movida? (Correia não escorrega.)`,
        answer: rpm2, unit: 'rpm', tol: 0.01,
        steps: [`Correia é como a corrente da bicicleta: ela anda à mesma velocidade dos dois lados. Polia maior tem a borda mais comprida, então precisa de menos voltas para a correia andar o mesmo tanto — gira mais devagar. Vale a mesma conta das engrenagens, com diâmetros no lugar dos dentes.`,
          `A movida é ${fmt(d2)} ÷ ${d1} = ${fmt(k, 1)} vezes maior que a motora.`,
          `Então gira ${fmt(k, 1)} vezes mais devagar: ${fmt(rpm1)} ÷ ${fmt(k, 1)} = ${fmt(rpm2)} rpm.`],
        hint: 'Quantas vezes a polia movida é maior? Divida as rpm por esse tanto.',
        traps: [{ value: rpm1 * k, msg: 'Você multiplicou. Polia maior gira mais devagar — divida.' }] };
    }
    return { prompt: `Uma engrenagem motora de ${z1} dentes gira a ${fmt(rpm1)} rpm. A movida precisa girar a ${fmt(rpm2)} rpm. Quantos dentes a movida precisa ter?`,
      answer: z2, unit: 'dentes', tol: 0.01,
      steps: [idea, `Primeiro: quantas vezes mais devagar a movida gira? ${fmt(rpm1)} ÷ ${fmt(rpm2)} = ${fmt(k, 1)} vezes.`,
        `Para girar ${fmt(k, 1)} vezes mais devagar, ela precisa de ${fmt(k, 1)} vezes os dentes da motora: ${z1} × ${fmt(k, 1)} = ${fmt(z2)} dentes.`],
      hint: 'Ache quantas vezes a velocidade cai. A movida precisa desse tanto de vezes mais dentes.',
      traps: [{ value: z1 / k, msg: 'Você dividiu. Girar mais devagar pede mais dentes, não menos — multiplique.' }] };
  }
  // idler: engrenagem intermediária não muda a razão
  const zid = pick(r, [18, 24, 30, 36, 48].filter(z => z !== z2));
  return { prompt: `Entre a motora de ${z1} dentes (${fmt(rpm1)} rpm) e a movida de ${fmt(z2)} dentes há uma engrenagem intermediária (idler) de ${zid} dentes. A quantas rpm gira a movida?`,
    answer: rpm2, unit: 'rpm', tol: 0.01,
    steps: [idea, `A intermediária só passa o movimento adiante — e inverte o sentido de giro mais uma vez. O tamanho dela não entra na conta final.`,
      `Veja por quê: da motora para a intermediária, a velocidade muda por ${z1}/${zid}. Da intermediária para a movida, muda por ${zid}/${fmt(z2)}. Multiplicando os dois, o ${zid} cancela: sobra ${z1}/${fmt(z2)}.`,
      `Então vale só motora e movida: a movida é ${fmt(k, 1)} vezes maior, gira ${fmt(k, 1)} vezes mais devagar: ${fmt(rpm1)} ÷ ${fmt(k, 1)} = ${fmt(rpm2)} rpm.`],
    hint: 'A intermediária (idler) não muda a razão: conte só motora e movida.',
    traps: [{ value: rpm1 * z1 / zid, msg: 'Isso é a velocidade da intermediária, não da movida. A intermediária não muda a razão final: use só motora e movida.' },
            { value: rpm1 * k, msg: 'Você multiplicou. Movida maior gira mais devagar — divida.' }] };
}

/* ---------- folha 42: densidade e gravidade específica — combustível ---------- */
function gen42(r, i) {
  const kind = i % 4;
  const idea = `Densidade diz quanto pesa 1 litro do fluido. Pensa em duas garrafas de 1 litro: uma de água, uma de combustível. A de combustível é mais leve — tem menos massa no mesmo espaço. A letra ρ (lê-se "rô") é o apelido da densidade: ρ = massa ÷ volume. É por isso que avião se abastece pensando em peso, não só em litros: o que a asa sente é massa.`;
  const rho = pick(r, [0.72, 0.75, 0.8, 0.84, 0.9]);
  const V = pick(r, [50, 100, 125, 200, 250, 400, 500, 1000]);
  const m = rho * V;
  const fuel = rho <= 0.75 ? 'gasolina de aviação' : rho <= 0.84 ? 'querosene de aviação (Jet A)' : 'óleo';
  if (kind === 0) return { prompt: `Um tanque recebe ${V} L de ${fuel}, com densidade de ${fmt(rho, 2)} kg/L. Que massa de combustível entrou, em kg?`,
    answer: m, unit: 'kg', tol: 0.01, altUnits: { 'lb': 0.4536 },
    steps: [idea, `Cada litro pesa ${fmt(rho, 2)} kg.`,
      `São ${V} litros, então some esse peso ${V} vezes, multiplicando: ${V} × ${fmt(rho, 2)} = ${fmt(m)} kg.`,
      `Na fórmula ρ = m ÷ V, deixar o m sozinho é m = ρ × V.`],
    hint: 'Cada litro pesa esse tanto. Multiplique pelos litros.',
    traps: [{ value: V / rho, msg: 'Você dividiu. Mais litros, mais massa — multiplique o peso de 1 litro pelos litros.' },
            { value: V, msg: 'Isso seria o peso se fosse água (1 kg/L). Combustível é mais leve que água: multiplique pela densidade dele.' }] };
  if (kind === 1) return { prompt: `O plano de voo pede ${fmt(m)} kg de ${fuel}, com densidade de ${fmt(rho, 2)} kg/L. Quantos litros o abastecedor precisa colocar, em L?`,
    answer: V, unit: 'L', tol: 0.01, altUnits: { 'gal': 3.785 },
    steps: [idea, `Cada litro entrega ${fmt(rho, 2)} kg de massa.`,
      `Quantos litros precisa juntar para chegar a ${fmt(m)} kg? Divida a massa total pelo peso de 1 litro: ${fmt(m)} ÷ ${fmt(rho, 2)} = ${V} L.`,
      `Na fórmula: V = m ÷ ρ.`],
    hint: 'Quantos litros precisa para juntar essa massa? Divida a massa pelo peso de 1 litro.',
    traps: [{ value: m * rho, msg: 'Você multiplicou. A pergunta é quantos litros cabem nessa massa — isso é dividir.' }] };
  if (kind === 2) return { prompt: `Você pesou uma amostra: ${fmt(m)} kg de fluido ocupam ${V} L. Qual é a densidade dele, em kg/L?`,
    answer: rho, unit: 'kg/L', tol: 0.01,
    steps: [idea, `A massa total, ${fmt(m)} kg, está repartida pelos ${V} litros.`,
      `Reparta: ${fmt(m)} ÷ ${V} = ${fmt(rho, 2)} kg em cada litro.`,
      `Isso é a densidade: ${fmt(rho, 2)} kg/L. Comparando com a água (1,00 kg/L), esse fluido é ${rho < 1 ? 'mais leve' : 'igual'} — ${rho < 1 ? 'flutua na água' : 'nem flutua nem afunda'}.`],
    hint: 'Reparta a massa pelos litros. Divida.',
    traps: [{ value: m * V, msg: 'Você multiplicou. Densidade é a massa repartida pelo volume — divida.' },
            { value: V / m, msg: 'Você dividiu ao contrário. É massa dividida pelo volume.' }] };
  // gravidade específica (SG)
  const sg = pick(r, [0.72, 0.75, 0.8, 0.85, 0.9, 1.25]);
  const V2 = pick(r, [100, 200, 250, 400, 500]);
  const m2 = sg * V2;
  if (r() < 0.6) return { prompt: `Um fluido tem gravidade específica (specific gravity, SG) de ${fmt(sg, 2)}. Quantos kg pesam ${V2} L dele? (Água tem SG 1,00 e pesa 1 kg por litro.)`,
    answer: m2, unit: 'kg', tol: 0.01, altUnits: { 'lb': 0.4536 },
    steps: [`Gravidade específica é uma comparação com a água: SG ${fmt(sg, 2)} quer dizer "pesa ${fmt(sg * 100)}% do que pesaria o mesmo volume de água". SG menor que 1 flutua; maior que 1 afunda. Não tem unidade — é só a comparação.`,
      `Se fosse água, ${V2} L pesariam ${V2} kg (1 kg por litro).`,
      `Esse fluido pesa ${fmt(sg, 2)} disso: ${V2} × ${fmt(sg, 2)} = ${fmt(m2)} kg. Ou seja, a densidade dele é ${fmt(sg, 2)} kg/L.`],
    hint: 'SG é a fração do peso da água. Multiplique o volume (em litros) pelo SG.',
    traps: [{ value: V2 / sg, msg: 'Você dividiu. SG menor que 1 pesa menos que a água — multiplique pelo SG.' },
            { value: sg, msg: 'Isso é só a comparação com a água. Falta multiplicar pelo volume.' }] };
  return { prompt: `Uma amostra de ${V2} L de fluido pesa ${fmt(m2)} kg. Qual é a gravidade específica (SG) dele? (Água pesa 1 kg por litro. Responda só o número.)`,
    answer: sg, unit: '', tol: 0.01, absTol: 0.005,
    steps: [`Gravidade específica compara o fluido com a água: quantas vezes ele pesa o que pesaria o mesmo volume de água.`,
      `Se fosse água, ${V2} L pesariam ${V2} kg. A amostra pesa ${fmt(m2)} kg.`,
      `Divida o peso da amostra pelo peso da água: ${fmt(m2)} ÷ ${V2} = ${fmt(sg, 2)}. SG = ${fmt(sg, 2)} — ${sg < 1 ? 'mais leve que água, flutua' : 'mais pesado que água, afunda'}.`],
    hint: 'Divida o peso da amostra pelo peso do mesmo volume de água.',
    traps: [{ value: V2 / m2, msg: 'Você dividiu ao contrário. É peso da amostra dividido pelo peso da água.' }] };
}

/* ---------- folha 43: leis dos gases P-V-T (Kelvin!) ---------- */
function gen43(r, i) {
  const kind = i % 4;
  const idea = `Gás é um monte de bolinhas se batendo dentro da caixa. Aquecer é fazer as bolinhas correrem mais rápido: elas batem mais forte nas paredes — a pressão sobe, ou o gás empurra e ocupa mais espaço. Apertar a caixa (volume menor) também faz as batidas apertarem: pressão sobe. As três coisas — pressão, volume e temperatura — estão amarradas: P₁×V₁÷T₁ = P₂×V₂÷T₂.`;
  const kelvin = `Atenção à armadilha desta folha: temperatura de gás se conta em Kelvin (K), nunca em °C. O zero do °C é só onde a água congela — as bolinhas ainda correm muito ali. O zero de verdade, onde tudo para, é −273 °C. Por isso: K = °C + 273. Usar °C direto na conta é o erro clássico da prova.`;
  if (kind === 0) { // P sobe com T, volume fixo (garrafa/pneu)
    const [t1c, t2c] = pick(r, [[27, 87], [0, 82], [17, 72], [27, 57], [-23, 27], [7, 63]]);
    const T1 = t1c + 273, T2 = t2c + 273;
    const P1 = pick(r, [100, 150, 200, 250, 300, 400]);
    const P2 = P1 * T2 / T1;
    const ctx = pick(r, ['Uma garrafa de oxigênio fechada', 'Um pneu de avião parado no pátio', 'Um acumulador hidráulico com gás']);
    return { prompt: `${ctx} está a ${fmt(P1)} kPa e ${t1c} °C. O sol esquenta o gás até ${t2c} °C, sem o volume mudar. Qual é a pressão nova, em kPa? (K = °C + 273.)`,
      answer: P2, unit: 'kPa', tol: 0.01,
      steps: [idea, kelvin,
        `Primeiro passe as temperaturas para Kelvin: ${t1c} + 273 = ${T1} K e ${t2c} + 273 = ${T2} K.`,
        `O volume não muda, então a pressão cresce na mesma proporção que a temperatura em Kelvin: ${T2} ÷ ${T1} = ${fmt(T2 / T1, 3)} vezes.`,
        `Multiplique a pressão por esse tanto: ${fmt(P1)} × ${fmt(T2 / T1, 3)} = ${fmt(P2, 1)} kPa.`],
      hint: 'Primeiro °C para Kelvin (+273). Depois a pressão cresce na proporção das temperaturas em Kelvin.',
      traps: [{ value: t1c !== 0 ? P1 * t2c / t1c : P1 * 2, msg: 'Você usou a temperatura em °C direto. Gás se conta em Kelvin: some 273 antes de fazer a proporção.' },
              { value: P1 * T1 / T2, msg: 'Você inverteu a proporção. Esquentou, a pressão sobe: multiplique por T₂÷T₁, em Kelvin.' }] };
  }
  if (kind === 1) { // Boyle: P×V constante
    const ratio = pick(r, [2, 3, 4, 5, 8, 10]);
    const V1 = pick(r, [2, 4, 5, 10, 20, 40]);
    const P1 = pick(r, [50, 100, 120, 150, 200, 300]);
    const squeeze = r() < 0.6;
    const V2 = squeeze ? V1 / ratio : V1 * ratio;
    const P2 = squeeze ? P1 * ratio : P1 / ratio;
    if (squeeze) return { prompt: `Num cilindro, ${fmt(V1, 1)} L de gás estão a ${fmt(P1)} kPa. O pistão aperta o gás até ele ocupar só ${fmt(V2, 2)} L, sem esquentar. Qual é a pressão nova, em kPa?`,
      answer: P2, unit: 'kPa', tol: 0.01,
      steps: [idea, `A temperatura não muda. Então pressão × volume fica sempre o mesmo número: apertou o volume, a pressão sobe na mesma proporção.`,
        `Quantas vezes o volume encolheu? ${fmt(V1, 1)} ÷ ${fmt(V2, 2)} = ${ratio} vezes menor.`,
        `Então a pressão fica ${ratio} vezes maior: ${fmt(P1)} × ${ratio} = ${fmt(P2)} kPa. É assim que o compressor enche a garrafa.`],
      hint: 'Volume encolheu quantas vezes? A pressão cresce esse tanto de vezes.',
      traps: [{ value: P1 / ratio, msg: 'Você dividiu. Apertar o gás sobe a pressão, não desce — multiplique.' }] };
    return { prompt: `Gás a ${fmt(P1)} kPa ocupa ${fmt(V1, 1)} L num cilindro e se expande, sem esquentar nem esfriar, até ${fmt(V2, 1)} L. Qual é a pressão nova, em kPa?`,
      answer: P2, unit: 'kPa', tol: 0.01,
      steps: [idea, `A temperatura não muda. Então pressão × volume fica sempre o mesmo número: deu mais espaço, a pressão cai na mesma proporção.`,
        `Quantas vezes o volume cresceu? ${fmt(V2, 1)} ÷ ${fmt(V1, 1)} = ${ratio} vezes maior.`,
        `Então a pressão fica ${ratio} vezes menor: ${fmt(P1)} ÷ ${ratio} = ${fmt(P2, 1)} kPa.`],
      hint: 'Volume cresceu quantas vezes? A pressão cai esse tanto de vezes: divida.',
      traps: [{ value: P1 * ratio, msg: 'Você multiplicou. Dar mais espaço ao gás derruba a pressão — divida.' }] };
  }
  if (kind === 2) { // V cresce com T, pressão fixa
    const [t1c, t2c] = pick(r, [[27, 87], [0, 82], [17, 72], [-23, 27], [7, 63]]);
    const T1 = t1c + 273, T2 = t2c + 273;
    const V1 = pick(r, [5, 10, 15, 20, 25, 30, 50]);
    const V2 = V1 * T2 / T1;
    return { prompt: `Um balão de ar quente de treino tem ${V1} L de ar a ${t1c} °C. O queimador esquenta o ar até ${t2c} °C, com a pressão igual à de fora. Que volume o ar passa a ocupar, em L? (K = °C + 273.)`,
      answer: V2, unit: 'L', tol: 0.01,
      steps: [idea, kelvin,
        `Primeiro Kelvin: ${t1c} + 273 = ${T1} K e ${t2c} + 273 = ${T2} K.`,
        `A pressão não muda, então o volume cresce na mesma proporção que a temperatura em Kelvin: ${T2} ÷ ${T1} = ${fmt(T2 / T1, 3)} vezes.`,
        `Multiplique o volume: ${V1} × ${fmt(T2 / T1, 3)} = ${fmt(V2, 1)} L. Ar quente ocupa mais espaço — é o que faz o balão subir.`],
      hint: 'Primeiro °C para Kelvin (+273). O volume cresce na proporção das temperaturas em Kelvin.',
      traps: [{ value: t1c !== 0 ? V1 * t2c / t1c : V1 * 2, msg: 'Você usou °C direto. Gás se conta em Kelvin: some 273 antes da proporção.' },
              { value: V1 * T1 / T2, msg: 'Você inverteu a proporção. Esquentou, o volume cresce: multiplique por T₂÷T₁, em Kelvin.' }] };
  }
  // achar T2 em °C dada a pressão nova
  const [t1c, t2c] = pick(r, [[27, 87], [0, 82], [17, 72], [-23, 27], [7, 63], [27, 57]]);
  const T1 = t1c + 273, T2 = t2c + 273;
  const P1 = pick(r, [100, 150, 200, 250, 300]);
  const P2 = P1 * T2 / T1;
  return { prompt: `Uma garrafa fechada estava a ${fmt(P1)} kPa e ${t1c} °C. Depois de ficar ao sol, o manômetro mostra ${fmt(P2, 1)} kPa. A que temperatura o gás chegou, em °C? (K = °C + 273.)`,
    answer: t2c, unit: '°C', tol: 0.02, absTol: 0.5,
    steps: [idea, kelvin,
      `A garrafa é fechada: o volume não muda. Então a temperatura em Kelvin cresce na mesma proporção que a pressão.`,
      `A pressão cresceu ${fmt(P2, 1)} ÷ ${fmt(P1)} = ${fmt(T2 / T1, 3)} vezes. A temperatura inicial em Kelvin é ${t1c} + 273 = ${T1} K.`,
      `Temperatura nova: ${T1} × ${fmt(T2 / T1, 3)} = ${T2} K. Para voltar a °C, tire 273: ${T2} − 273 = ${t2c} °C.`],
    hint: 'Ache a proporção das pressões, aplique na temperatura em Kelvin e no fim tire 273 para voltar a °C.',
    traps: [{ value: T2, msg: 'Isso é a temperatura em Kelvin. A pergunta pede °C: tire 273.' },
            { value: t1c * P2 / P1, msg: 'Você aplicou a proporção nos °C. Primeiro passe para Kelvin (+273), faça a proporção, depois volte.' }] };
}

/* ---------- folha 44A: calor Q = m × c × ΔT ---------- */
function gen44A(r, i) {
  const kind = i % 4;
  const idea = `Calor é energia passando de um corpo para outro. Para esquentar uma peça, precisa entregar energia — e cada material é "preguiçoso" de um jeito: a água pede muita energia para subir 1 °C, o aço pede pouca. Essa preguiça de cada material é o calor específico, a letra c, e a folha sempre dá o valor. A conta junta três coisas: quanta massa, quanta preguiça e quantos graus quer subir: Q = m × c × ΔT. ΔT (lê-se "delta T") é a mudança de temperatura: final menos inicial.`;
  const mat = pick(r, [
    { nome: 'água', c: 4.2 }, { nome: 'óleo', c: 2.0 }, { nome: 'alumínio', c: 0.9 },
    { nome: 'aço', c: 0.5 }, { nome: 'cobre', c: 0.4 }]);
  const m = pick(r, [2, 4, 5, 10, 20, 25, 50, 100]);
  const dT = pick(r, [10, 20, 25, 40, 50, 60, 80, 100]);
  const Q = m * mat.c * dT;
  const t1 = pick(r, [10, 15, 20, 25, 30]);
  const t2 = t1 + dT;
  if (kind === 0) return { prompt: `Quantos kJ de calor é preciso entregar para esquentar ${m} kg de ${mat.nome} de ${t1} °C até ${t2} °C? (Calor específico do material: c = ${fmt(mat.c, 1)} kJ por kg e por °C.)`,
    answer: Q, unit: 'kJ', tol: 0.01, altUnits: { 'j': 0.001 },
    steps: [idea, `Primeiro, quantos graus a temperatura sobe: ΔT = ${t2} − ${t1} = ${dT} °C. Não é a temperatura final — é só o tamanho da subida.`,
      `Para 1 kg subir 1 °C, precisa de ${fmt(mat.c, 1)} kJ. Para ${m} kg subirem ${dT} °C, multiplique tudo: ${m} × ${fmt(mat.c, 1)} × ${dT} = ${fmt(Q)} kJ.`],
    hint: 'Primeiro ΔT (final menos inicial). Depois massa × c × ΔT.',
    traps: [{ value: m * mat.c * t2, msg: 'Você usou a temperatura final. O que importa é a subida: ΔT = final menos inicial.' },
            { value: m * dT, msg: 'Você esqueceu o c, a "preguiça" do material. Multiplique também pelo calor específico dado.' }] };
  if (kind === 1) return { prompt: `Um aquecedor entrega ${fmt(Q)} kJ a ${m} kg de ${mat.nome} (c = ${fmt(mat.c, 1)} kJ por kg e por °C), sem perdas. Quantos graus a temperatura sobe, em °C?`,
    answer: dT, unit: '°C', tol: 0.01,
    steps: [idea, `Pense em degraus: subir ${m} kg em 1 °C custa m × c = ${m} × ${fmt(mat.c, 1)} = ${fmt(m * mat.c, 1)} kJ por grau.`,
      `Quantos degraus cabem em ${fmt(Q)} kJ? Divida o calor total pelo custo de 1 grau: ${fmt(Q)} ÷ ${fmt(m * mat.c, 1)} = ${dT} °C de subida.`,
      `Na fórmula Q = m × c × ΔT, deixar o ΔT sozinho é ΔT = Q ÷ (m × c).`],
    hint: 'Ache quanto custa subir 1 grau (massa × c) e divida o calor total por isso.',
    traps: [{ value: Q / m, msg: 'Você esqueceu o c. Subir 1 grau custa massa × c: divida o calor por esse produto.' }] };
  if (kind === 2) return { prompt: `Com ${fmt(Q)} kJ de calor, quantos kg de ${mat.nome} (c = ${fmt(mat.c, 1)} kJ por kg e por °C) dá para esquentar em ${dT} °C, sem perdas?`,
    answer: m, unit: 'kg', tol: 0.01,
    steps: [idea, `Esquentar 1 kg em ${dT} °C custa c × ΔT = ${fmt(mat.c, 1)} × ${dT} = ${fmt(mat.c * dT, 1)} kJ por kg.`,
      `Quantos kg cabem em ${fmt(Q)} kJ? Divida o calor total pelo custo de 1 kg: ${fmt(Q)} ÷ ${fmt(mat.c * dT, 1)} = ${m} kg.`],
    hint: 'Ache quanto custa esquentar 1 kg (c × ΔT) e divida o calor total por isso.',
    traps: [{ value: Q / dT, msg: 'Você esqueceu o c. Esquentar 1 kg custa c × ΔT: divida o calor por esse produto.' }] };
  return { prompt: `Num teste, ${fmt(Q)} kJ esquentaram ${m} kg de um material em ${dT} °C, sem perdas. Qual é o calor específico c dele, em kJ por kg e por °C?`,
    answer: mat.c, unit: 'kJ/kg·°C', tol: 0.02, absTol: 0.02,
    steps: [idea, `O c é a "preguiça" do material: quantos kJ custa subir 1 kg em 1 °C.`,
      `O calor todo, ${fmt(Q)} kJ, foi repartido por ${m} kg e por ${dT} graus. Reparta pelos dois: ${fmt(Q)} ÷ ${m} ÷ ${dT} = ${fmt(mat.c, 2)} kJ por kg e por °C.`,
      `Para comparar: água tem c = 4,2 (muito preguiçosa, demora a esquentar e a esfriar); aço tem c = 0,5.`],
    hint: 'Divida o calor pela massa e pelos graus: c = Q ÷ (m × ΔT).',
    traps: [{ value: Q / m, msg: 'Você repartiu só pela massa. Falta repartir também pelos graus de subida.' }] };
}

/* ---------- folha 44B: expansão térmica ΔL = α × L × ΔT ---------- */
function gen44B(r, i) {
  const kind = i % 4;
  const idea = `Quase tudo cresce um bocadinho quando esquenta e encolhe quando esfria — como a tampa de metal que solta do vidro com água quente. Numa peça comprida, esse bocadinho soma: uma barra longa cresce mais que uma curta, com o mesmo calor. Cada material cresce num ritmo, dado pela letra grega α (lê-se "alfa"), e a folha sempre dá o valor. A conta: crescimento ΔL = α × comprimento × mudança de temperatura.`;
  const mat = pick(r, [
    { nome: 'aço', a: 12 }, { nome: 'alumínio', a: 23 }, { nome: 'cobre', a: 17 }, { nome: 'latão', a: 19 }]);
  const L = pick(r, [1, 2, 2.5, 4, 5, 8, 10, 20]);
  const dT = pick(r, [10, 20, 25, 40, 50, 60, 80, 100]);
  const dLmm = mat.a * L * dT / 1000;
  const aTxt = `${mat.a}×10⁻⁶ por °C (ou seja, 0,0000${mat.a} por °C)`;
  const ctx = pick(r, ['Um cabo de comando', 'Uma barra de ligação (pushrod)', 'Um tubo do sistema', 'Uma longarina de treino']);
  if (kind === 0 || kind === 1) return { prompt: `${ctx} de ${mat.nome} tem ${fmt(L, 1)} m de comprimento. A temperatura sobe ${dT} °C. Quantos mm ele cresce? (α do ${mat.nome} = ${aTxt}.)`,
    answer: dLmm, unit: 'mm', tol: 0.01, absTol: 0.02, altUnits: { 'm': 1000, 'cm': 10 },
    steps: [idea, `O α é pequenininho: ${aTxt}. Quer dizer que cada metro cresce só 0,0000${mat.a} m por grau — por isso a resposta final sai em mm, não em metros.`,
      `Multiplique os três: ΔL = 0,0000${mat.a} × ${fmt(L, 1)} × ${dT} = ${fmt(dLmm / 1000, 6)} m.`,
      `Para falar em mm, multiplique por 1000 (1 m = 1000 mm): ${fmt(dLmm / 1000, 6)} × 1000 = ${fmt(dLmm, 2)} mm. Pouco — mas numa folga de comando, ${fmt(dLmm, 1)} mm muda o ajuste.`],
    hint: 'Multiplique α × comprimento × ΔT. O resultado sai em metros: multiplique por 1000 para virar mm.',
    traps: [{ value: dLmm / 1000, msg: 'Isso é o crescimento em metros. A pergunta pede mm: multiplique por 1000.' },
            { value: mat.a * L * dT, msg: 'Você esqueceu que o α é ×10⁻⁶, um número bem pequenininho. Use α = 0,0000' + mat.a + ' na conta.' }] };
  if (kind === 2) return { prompt: `${ctx} de ${mat.nome} tem ${fmt(L, 1)} m e cresceu ${fmt(dLmm, 2)} mm ao esquentar. Quantos graus a temperatura subiu, em °C? (α do ${mat.nome} = ${aTxt}.)`,
    answer: dT, unit: '°C', tol: 0.01,
    steps: [idea, `Primeiro passe o crescimento para metros: ${fmt(dLmm, 2)} mm ÷ 1000 = ${fmt(dLmm / 1000, 6)} m. A fórmula quer tudo na mesma unidade.`,
      `Em cada grau, a peça cresce α × L = 0,0000${mat.a} × ${fmt(L, 1)} = ${fmt(mat.a * L / 1e6, 7)} m por grau.`,
      `Quantos graus cabem no crescimento total? Divida: ${fmt(dLmm / 1000, 6)} ÷ ${fmt(mat.a * L / 1e6, 7)} = ${dT} °C.`],
    hint: 'Passe o crescimento para metros. Depois divida por (α × comprimento).',
    traps: [{ value: dLmm / (mat.a * L / 1e6), msg: 'Você usou o crescimento em mm com o comprimento em metros. Passe tudo para a mesma unidade primeiro.' }] };
  return { prompt: `Uma peça de ${mat.nome} cresce ${fmt(dLmm, 2)} mm quando a temperatura sobe ${dT} °C. Qual é o comprimento dela, em m? (α do ${mat.nome} = ${aTxt}.)`,
    answer: L, unit: 'm', tol: 0.01, altUnits: { 'cm': 0.01, 'mm': 0.001 },
    steps: [idea, `Primeiro o crescimento em metros: ${fmt(dLmm, 2)} mm ÷ 1000 = ${fmt(dLmm / 1000, 6)} m.`,
      `Cada metro de peça cresce α × ΔT = 0,0000${mat.a} × ${dT} = ${fmt(mat.a * dT / 1e6, 7)} m nesse calor.`,
      `Quantos metros de peça precisa para crescer ${fmt(dLmm / 1000, 6)} m no total? Divida: ${fmt(dLmm / 1000, 6)} ÷ ${fmt(mat.a * dT / 1e6, 7)} = ${fmt(L, 1)} m. Peça mais comprida cresce mais — é a soma dos bocadinhos.`],
    hint: 'Passe o crescimento para metros e divida por (α × ΔT).',
    traps: [{ value: dLmm / (mat.a * dT / 1e6), msg: 'Você misturou mm com metros. Passe o crescimento para metros antes de dividir.' }] };
}

/* ---------- folha 45: Bernoulli / venturi / pitot — conta simples ---------- */
function gen45(r, i) {
  const kind = i % 4;
  const idea = `Pensa numa mangueira apertada com o dedo na ponta: a água sai em jato rápido. Ar e fluido fazem o mesmo: onde o caminho estreita, eles aceleram para passar o mesmo tanto por segundo. E aqui vem o truque de Bernoulli: onde o ar corre mais rápido, ele aperta menos as paredes — a pressão cai. É esse truque que levanta a asa e que o tubo de pitot mede.`;
  if (kind === 0 || kind === 1) { // continuidade A1v1 = A2v2
    const ratio = pick(r, [2, 2.5, 3, 4, 5]);
    const A2 = pick(r, [2, 4, 5, 10, 20]);
    const A1 = A2 * ratio;
    const v1 = pick(r, [4, 5, 8, 10, 12, 15, 20]);
    const v2 = v1 * ratio;
    if (kind === 0) return { prompt: `Num venturi de treino, o ar entra por uma boca de ${fmt(A1)} cm² a ${v1} m/s e passa pela garganta estreita de ${fmt(A2)} cm². Que velocidade o ar tem na garganta, em m/s?`,
      answer: v2, unit: 'm/s', tol: 0.01, altUnits: { 'km/h': 1 / 3.6 }, svg: venturiSvg(A1, v1, A2, v2),
      steps: [idea, `O mesmo tanto de ar que entra tem de sair: nada fica guardado dentro do tubo. Por isso área × velocidade fica o mesmo número nas duas bocas: A₁×v₁ = A₂×v₂.`,
        `A garganta é ${fmt(A1)} ÷ ${fmt(A2)} = ${fmt(ratio, 1)} vezes mais estreita que a entrada.`,
        `Então o ar corre ${fmt(ratio, 1)} vezes mais rápido nela: ${v1} × ${fmt(ratio, 1)} = ${fmt(v2, 1)} m/s. E onde corre mais rápido, a pressão é menor — é o que puxa combustível no carburador.`],
      hint: 'Quantas vezes a garganta é mais estreita? A velocidade cresce esse tanto de vezes.',
      traps: [{ value: v1 / ratio, msg: 'Você dividiu. Onde estreita, o ar acelera — multiplique.' }] };
    return { prompt: `Num tubo que estreita, o ar vai a ${v1} m/s na parte larga de ${fmt(A1)} cm² e acelera até ${fmt(v2, 1)} m/s na garganta. Qual é a área da garganta, em cm²?`,
      answer: A2, unit: 'cm²', tol: 0.01, svg: venturiSvg(A1, v1, A2, v2),
      steps: [idea, `O mesmo tanto de ar passa nas duas bocas: área × velocidade é o mesmo número dos dois lados. Na parte larga: ${fmt(A1)} × ${v1} = ${fmt(A1 * v1)}.`,
        `Na garganta, esse mesmo total é área × ${fmt(v2, 1)}. Para achar a área, divida: ${fmt(A1 * v1)} ÷ ${fmt(v2, 1)} = ${fmt(A2)} cm².`,
        `Repare: a velocidade cresceu ${fmt(ratio, 1)} vezes, então a área encolheu ${fmt(ratio, 1)} vezes. Um compensa o outro.`],
      hint: 'Ache área × velocidade na parte larga e divida pela velocidade da garganta.',
      traps: [{ value: A1 * ratio, msg: 'Você multiplicou. Onde o ar acelera, a área é menor, não maior — divida.' }] };
  }
  if (kind === 2) { // pressão dinâmica q = ½ρv²
    const rho = pick(r, [1.2, 1.0, 0.8]);
    const v = pick(r, [10, 20, 30, 40, 50, 60]);
    const q = 0.5 * rho * v * v;
    return { prompt: `Um avião voa a ${v} m/s em ar com densidade ρ = ${fmt(rho, 1)} kg/m³ (valor dado). Qual é a pressão dinâmica do ar, em Pa? (q = ½ × ρ × v².)`,
      answer: q, unit: 'Pa', tol: 0.01, altUnits: { 'kpa': 1000 },
      steps: [`Pressão dinâmica é o "empurrão do vento": a força com que o ar em movimento bate numa superfície de frente. É ela que a asa usa para sustentar e que o pitot sente. A fórmula é q = ½ × ρ × v² — o ² é velocidade vezes ela mesma, por isso dobrar a velocidade quadruplica o empurrão.`,
        `Primeiro a velocidade ao quadrado: ${v} × ${v} = ${v * v}.`,
        `Agora metade da densidade vezes esse quadrado: ½ × ${fmt(rho, 1)} × ${v * v} = ${fmt(q)} Pa.`],
      hint: 'Primeiro velocidade vezes ela mesma. Depois metade da densidade vezes esse resultado.',
      traps: [{ value: rho * v * v, msg: 'Você esqueceu a metade (½) da fórmula.' },
              { value: 0.5 * rho * v, msg: 'Você usou a velocidade uma vez só. É velocidade ao quadrado: velocidade vezes ela mesma.' }] };
  }
  // pitot: total = estática + dinâmica
  const rho = 1.2;
  const v = pick(r, [20, 30, 40, 50, 60]);
  const q = 0.5 * rho * v * v;
  const ps = pick(r, [70000, 80000, 90000, 100000, 101000]);
  const pt = ps + q;
  if (r() < 0.5) return { prompt: `Em voo a ${v} m/s (ρ do ar = 1,2 kg/m³, dado), a pressão estática do ar é ${fmt(ps)} Pa. O tubo de pitot, virado para o vento, sente a pressão total. Quanto ele sente, em Pa? (Pressão dinâmica q = ½ × ρ × v²; total = estática + dinâmica.)`,
    answer: pt, unit: 'Pa', tol: 0.001, absTol: 20, altUnits: { 'kpa': 1000 },
    steps: [`O pitot é um tubinho virado para o vento: o ar entra e para dentro dele, entregando o empurrão do movimento. A tomada estática, de lado, sente só a pressão do ar parado em volta. O instrumento de velocidade compara os dois: total menos estática é o empurrão do vento, e dele sai a velocidade.`,
      `Primeiro a pressão dinâmica: q = ½ × 1,2 × ${v}² = 0,6 × ${v * v} = ${fmt(q)} Pa.`,
      `A pressão total é a estática mais esse empurrão: ${fmt(ps)} + ${fmt(q)} = ${fmt(pt)} Pa.`],
    hint: 'Primeiro a pressão dinâmica (½ × ρ × v²). Depois some à pressão estática.',
    traps: [{ value: q, msg: 'Isso é só a pressão dinâmica, o empurrão do vento. O pitot sente a total: some a pressão estática.' },
            { value: ps - q, msg: 'Você subtraiu. O pitot sente mais que a estática, não menos: some a pressão dinâmica.' }] };
  return { prompt: `O pitot sente pressão total de ${fmt(pt)} Pa e a tomada estática sente ${fmt(ps)} Pa. Qual é a pressão dinâmica, em Pa? (É a diferença que o instrumento de velocidade usa.)`,
    answer: q, unit: 'Pa', tol: 0.01, altUnits: { 'kpa': 1000 },
    steps: [`O pitot, virado para o vento, sente a pressão total: a do ar em volta mais o empurrão do movimento. A tomada estática sente só a do ar em volta.`,
      `Para isolar o empurrão do vento, tire a estática da total: ${fmt(pt)} − ${fmt(ps)} = ${fmt(q)} Pa.`,
      `Essa diferença é a pressão dinâmica q = ½ρv². Como ela cresce com o quadrado da velocidade, o instrumento lê velocidade a partir dela.`],
    hint: 'Pressão dinâmica é total menos estática. Subtraia.',
    traps: [{ value: pt + ps, msg: 'Você somou. A dinâmica é a diferença entre total e estática — subtraia.' }] };
}

/* ---------- folha 46: tensão, deformação, margem ---------- */
function gen46(r, i) {
  const kind = i % 5;
  const idea = `Tensão (stress) é força espalhada dentro do material — a mesma ideia da pressão, mas dentro da peça. Pensa em dois cabos segurando o mesmo peso: o cabo fino sofre mais em cada pedacinho da seção; o grosso reparte a força por mais material. Por isso tensão = força ÷ área da seção. Cada material tem um limite: passou dele, a peça deforma para sempre ou rompe.`;
  const A = pick(r, [10, 20, 25, 40, 50, 80, 100, 200]);
  const stress = pick(r, [50, 80, 100, 120, 150, 200, 240, 300]);
  const F = stress * A;
  if (kind === 0) return { prompt: `Um cabo de comando com seção de ${A} mm² segura uma força de ${fmt(F)} N. Qual é a tensão dentro do cabo, em MPa? (1 MPa = 1 N em cada mm².)`,
    answer: stress, unit: 'MPa', tol: 0.01, altUnits: { 'n/mm²': 1 },
    steps: [idea, `A força de ${fmt(F)} N se reparte pelos ${A} pedacinhos de 1 mm² da seção.`,
      `Reparta: ${fmt(F)} ÷ ${A} = ${stress} N em cada pedacinho.`,
      `Newton por mm² tem nome: MPa. Tensão no cabo: ${stress} MPa.`],
    hint: 'Reparta a força pela área da seção. Divida.',
    traps: [{ value: F * A, msg: 'Você multiplicou. Tensão é a força repartida pela área — divida.' }] };
  if (kind === 1) {
    if (r() < 0.5) return { prompt: `Um parafuso com seção de ${A} mm² trabalha a ${stress} MPa de tensão. Que força ele está segurando, em N? (1 MPa = 1 N em cada mm².)`,
      answer: F, unit: 'N', tol: 0.01, altUnits: { 'kn': 1000 },
      steps: [idea, `Em cada pedacinho de 1 mm² há ${stress} N de força.`,
        `A seção tem ${A} pedacinhos. Some a força de todos: ${stress} × ${A} = ${fmt(F)} N.`],
      hint: 'Cada mm² segura esse tanto. Multiplique pela área.',
      traps: [{ value: stress / A, msg: 'Você dividiu. Se cada pedacinho já segura esse tanto, o total é maior — multiplique pela área.' }] };
    return { prompt: `Uma barra precisa segurar ${fmt(F)} N sem passar de ${stress} MPa de tensão. Qual é a menor seção que ela pode ter, em mm²? (1 MPa = 1 N em cada mm².)`,
      answer: A, unit: 'mm²', tol: 0.01,
      steps: [idea, `Cada pedacinho de 1 mm² pode segurar no máximo ${stress} N.`,
        `Quantos pedacinhos precisa juntar para segurar ${fmt(F)} N? Divida a força pelo que cada pedacinho aguenta: ${fmt(F)} ÷ ${stress} = ${A} pedacinhos.`,
        `Cada pedacinho é 1 mm², então a seção mínima é ${A} mm². Na prática usa-se mais que o mínimo — é a margem, que vem já a seguir nesta folha.`],
      hint: 'Divida a força pela tensão máxima que cada mm² aguenta.',
      traps: [{ value: F * stress, msg: 'Você multiplicou. A pergunta é quantos pedacinhos precisa — isso é dividir.' }] };
  }
  if (kind === 2) { // deformação strain = ΔL/L
    const L = pick(r, [500, 1000, 2000, 2500, 4000]);
    const pct = pick(r, [0.05, 0.1, 0.2, 0.25, 0.4, 0.5]);
    const dL = L * pct / 100;
    return { prompt: `Sob carga, uma barra de ${fmt(L)} mm estica ${fmt(dL, 2)} mm. Qual é a deformação (strain) dela, em %?`,
      answer: pct, unit: '%', tol: 0.02, absTol: 0.005,
      steps: [`Deformação (strain) é "quanto esticou comparado com o tamanho que tinha". Esticar 1 mm numa barra curta é muito; numa barra comprida, é pouco. Por isso se compara o esticamento com o comprimento: deformação = ΔL ÷ L.`,
        `Divida o esticamento pelo comprimento: ${fmt(dL, 2)} ÷ ${fmt(L)} = ${fmt(pct / 100, 5)}. Isso é a fração, em decimal.`,
        `Para falar "em cada 100", multiplique por 100: ${fmt(pct / 100, 5)} × 100 = ${fmt(pct, 2)}%. A barra ficou ${fmt(pct, 2)}% mais comprida.`],
      hint: 'Divida o esticamento pelo comprimento original. Depois multiplique por 100 para virar %.',
      traps: [{ value: L / dL, msg: 'Você dividiu ao contrário. É esticamento dividido pelo comprimento — e sai um número bem pequeno.' },
              { value: dL / L, msg: 'Isso é a fração em decimal. A pergunta pede %: multiplique por 100.' }] };
  }
  // margem vs limite / fator de segurança
  const limit = pick(r, [200, 250, 300, 400, 500, 600]);
  const usedPct = pick(r, [40, 60, 70, 75, 80]);
  const actual = limit * usedPct / 100;
  const marginPct = 100 - usedPct;
  if (kind === 3) return { prompt: `O material de uma peça rompe a ${limit} MPa (limite dado). No trabalho normal, ela fica a ${fmt(actual)} MPa. Qual é a margem até ao limite, em % do limite?`,
    answer: marginPct, unit: '%', tol: 0.01,
    steps: [idea, `Margem é o espaço que sobra até ao limite — como a distância até à beira do penhasco. Primeiro ache quanto falta em MPa: ${limit} − ${fmt(actual)} = ${fmt(limit - actual)} MPa.`,
      `Agora compare esse espaço com o limite inteiro: ${fmt(limit - actual)} ÷ ${limit} = ${fmt(marginPct / 100, 2)}.`,
      `Em cada 100: ${fmt(marginPct / 100, 2)} × 100 = ${marginPct}% de margem. A peça usa ${usedPct}% do limite e guarda ${marginPct}% de reserva.`],
    hint: 'Primeiro quanto falta até ao limite. Depois divida pelo limite e multiplique por 100.',
    traps: [{ value: usedPct, msg: `Isso é quanto a peça já usa do limite (${usedPct}%). A margem é o que sobra: 100 − ${usedPct}.` }] };
  const sf = pick(r, [1.5, 2, 2.5, 3, 4, 5]);
  const load = pick(r, [200, 400, 500, 800, 1000, 2000]);
  const breaking = load * sf;
  return { prompt: `Um cabo rompe com ${fmt(breaking)} N, mas no serviço ele só segura ${fmt(load)} N. Qual é o fator de segurança? (responda só o número: quantas vezes a carga de ruptura é maior que a de serviço)`,
    answer: sf, unit: '', tol: 0.01,
    steps: [`Fator de segurança é a reserva escrita como "quantas vezes": quantas vezes a peça aguenta a carga do dia a dia antes de romper. É a margem da folha anterior, dita de outro jeito — e é o que protege contra rajada, desgaste e conta errada.`,
      `A pergunta é: quantas vezes ${fmt(load)} N cabem em ${fmt(breaking)} N? Divida a ruptura pelo serviço: ${fmt(breaking)} ÷ ${fmt(load)} = ${fmt(sf, 1)}.`,
      `Fator de segurança ${fmt(sf, 1)}: o cabo aguentaria ${fmt(sf, 1)} vezes a carga normal antes de romper.`],
    hint: 'Divida a carga de ruptura pela carga de serviço.',
    traps: [{ value: load / breaking, msg: 'Você dividiu ao contrário. É ruptura dividida pelo serviço — e sai maior que 1.' }] };
}

/* ---------- declaração das 13 folhas ---------- */
export const LEVEL3 = [
  { id: '35', n: 35, level: LV, title: 'Velocidade, distância, tempo e aceleração', en: 'Speed, distance, time, acceleration',
    objective: 'Achar velocidade, distância e tempo um a partir dos outros dois, converter km/h ↔ m/s e calcular aceleração simples.',
    scenario: 'Tempo de voo, corrida de decolagem, vento no pátio: velocidade é distância repartida pelo tempo, e aceleração é o quanto a velocidade cresce a cada segundo.',
    idea: 'Velocidade é "quanto anda em 1 hora". Se anda 10 km em cada hora, em 3 horas anda esse tanto 3 vezes. Aceleração é o primo dela: "quanto a velocidade cresce em cada segundo", como o avião ganhando velocidade na corrida.',
    formula: 'd = v × t · a = Δv ÷ t · km/h ÷ 3,6 = m/s', method: 'Para o tanto de 1 hora, reparta dividindo. Para o total, multiplique. Aceleração: primeiro o crescimento da velocidade, depois reparta pelos segundos.', gen: gen35 },
  { id: '36', n: 36, level: LV, title: 'Força, massa, peso e atrito', en: 'Force, mass, weight, friction',
    objective: 'Calcular força (F = m × a), peso (massa × g) e força de atrito (μ × força normal), isolando qualquer letra.',
    scenario: 'Empurrar o carrinho, pesar a caixa, arrastar o tambor pelo chão do hangar: massa não é peso, e atrito é a fração do aperto que segura o deslize.',
    idea: 'Massa é quanto de matéria a peça tem, em kg. Força é empurrão, em newtons. Peso é o puxão da Terra na massa. Atrito é a mão invisível do chão segurando a caixa: quanto mais ela aperta o chão, mais ele segura.',
    formula: 'F = m × a · peso = m × g · atrito = μ × normal', method: 'Multiplique massa pela aceleração (ou por g, para o peso). Atrito é a fração μ do aperto contra o chão. Constantes sempre dadas no enunciado.', gen: gen36 },
  { id: '37', n: 37, level: LV, title: 'Torque: T = F × d', en: 'Torque',
    objective: 'Calcular o torque no parafuso, a força na mão e o tamanho da chave.',
    scenario: 'O manual pede 25 N·m e a chave tem 25 cm. Quanta força a sua mão faz? Isso é torque.',
    idea: 'Torque é a força de girar, empurrando perpendicular ao cabo da chave. Como a porta: empurrar na maçaneta, longe da dobradiça, é fácil; empurrar perto da dobradiça é difícil. Quanto mais longe do parafuso você empurra, mais torque a mesma força faz.',
    formula: 'T = F × d  (d em metros)', method: 'Empurre perpendicular ao cabo. Multiplique força pela distância. Para achar a força, divida o torque pela distância. Para achar a distância, divida o torque pela força.', gen: gen37 },
  { id: '38', n: 38, level: LV, title: 'Pressão e força hidráulica', en: 'Pressure and hydraulic force',
    objective: 'Calcular pressão, força no pistão e área necessária — incluindo achar a área do pistão pelo diâmetro.',
    scenario: 'Sistema hidráulico a 3.000 psi empurrando um pistão: a força que sai é a pressão somada em cada pedacinho da área.',
    idea: 'Pressão é força espalhada, como pisar na neve de raquete ou de sapato fino. Psi é a força que há em cada pedacinho de 1 in²: some os pedacinhos e tem a força total do pistão.',
    formula: 'P = F ÷ A · F = P × A · área do pistão = π × diâmetro² ÷ 4', method: 'Cada polegada quadrada entrega a força do psi. Multiplique pela área para o total; divida para achar área ou pressão.', gen: gen38 },
  { id: '39', n: 39, level: LV, title: 'Trabalho, energia, potência e hp', en: 'Work, energy, power, horsepower',
    objective: 'Calcular trabalho (F × d), energia cinética e potencial, potência (trabalho ÷ tempo) e converter hp ↔ W.',
    scenario: 'Guincho levantando motor, caixa rolando pelo hangar, motor de tantos hp: trabalho é força andando, energia é trabalho guardado, potência é a pressa.',
    idea: 'Trabalho é empurrar e a coisa andar. Energia é trabalho guardado — na altura da peça pendurada ou no movimento da caixa rolando. Potência é quanto trabalho sai em cada segundo: a pressa da máquina.',
    formula: 'W = F × d · Ec = ½mv² · Ep = mgh · P = W ÷ t · 1 hp = 746 W', method: 'Trabalho: força vezes distância. Potência: reparta o trabalho pelos segundos. Nas energias, primeiro o quadrado da velocidade ou o peso, depois junte.', gen: gen39 },
  { id: '40', n: 40, level: LV, title: 'Máquinas simples: alavanca, vantagem e eficiência', en: 'Simple machines, mechanical advantage, efficiency',
    objective: 'Equilibrar uma alavanca (esforço × distância = carga × distância), calcular vantagem mecânica e eficiência em %.',
    scenario: 'Barra de alavanca, talha de roldanas, macaco: a máquina troca distância por força — e sempre perde um pedaço em atrito.',
    idea: 'Alavanca é a gangorra: a criança leve longe do apoio levanta o adulto perto dele. O que empata dos dois lados é força × distância. Vantagem mecânica é quantas vezes a máquina multiplica a sua força; eficiência é que pedaço do trabalho sobrevive ao atrito.',
    formula: 'F₁×d₁ = F₂×d₂ · vantagem = carga ÷ esforço · eficiência = sai ÷ entra × 100', method: 'Ache força × distância de um lado e divida pela distância do outro. Eficiência nunca passa de 100%.', gen: gen40 },
  { id: '41', n: 41, level: LV, title: 'Engrenagens e correias: razão e rpm', en: 'Gears, belts and rpm',
    objective: 'Calcular rpm de saída por razão de dentes ou de polias, achar dentes necessários e saber que a intermediária (idler) não muda a razão.',
    scenario: 'Redução da hélice, acionamento de acessório, correia do alternador: roda maior gira mais devagar e com mais força de girar.',
    idea: 'Engrenagens se empurram dente a dente. Roda com o dobro de dentes gira à metade da velocidade, com o dobro de força. Correia faz o mesmo com diâmetros. A engrenagem do meio (idler) só passa o movimento e inverte o sentido — o tamanho dela não muda a conta final.',
    formula: 'rpm₂ = rpm₁ × (dentes₁ ÷ dentes₂)', method: 'Quantas vezes a movida é maior? Divida as rpm por esse tanto. Menor? Multiplique. Idler não entra na conta.', gen: gen41 },
  { id: '42', n: 42, level: LV, title: 'Densidade e gravidade específica: combustível', en: 'Density and specific gravity',
    objective: 'Passar combustível de massa para volume e de volume para massa pela densidade, e usar gravidade específica (SG) comparando com a água.',
    scenario: 'O plano pede kg, o abastecedor coloca litros. Quem converte errado decola pesado ou leve demais — a asa sente massa, não litros.',
    idea: 'Densidade é quanto pesa 1 litro. Duas garrafas de 1 litro, uma de água e uma de combustível: a de combustível é mais leve. Gravidade específica é essa comparação com a água escrita como fração: SG 0,80 pesa 80% do que pesaria a mesma água.',
    formula: 'ρ = m ÷ V · m = ρ × V · SG = peso ÷ peso do mesmo volume de água', method: 'Cada litro pesa o tanto da densidade: multiplique pelos litros, ou divida a massa pelo peso de 1 litro.', gen: gen42 },
  { id: '43', n: 43, level: LV, title: 'Leis dos gases: pressão, volume, temperatura', en: 'Gas laws (P-V-T, Kelvin)',
    objective: 'Prever pressão, volume e temperatura de um gás quando um deles muda — sempre com temperatura em Kelvin.',
    scenario: 'Garrafa de oxigênio ao sol, pneu que esquenta, compressor apertando ar: pressão, volume e temperatura estão amarrados um no outro.',
    idea: 'Gás é um monte de bolinhas se batendo dentro da caixa. Esquentar faz as bolinhas correrem mais: batem mais forte e a pressão sobe. Apertar a caixa também sobe a pressão. E temperatura de gás conta-se em Kelvin, do zero de verdade — usar °C direto é o erro clássico.',
    formula: 'P₁×V₁÷T₁ = P₂×V₂÷T₂ · K = °C + 273', method: 'Primeiro passe a temperatura para Kelvin. Depois trabalhe com proporções: quantas vezes um lado mudou, o outro muda igual (ou ao contrário, no aperto).', gen: gen43 },
  { id: '44A', n: 44, level: LV, title: 'Calor: Q = m × c × ΔT', en: 'Heat and specific heat',
    objective: 'Calcular o calor para esquentar uma massa, a subida de temperatura e a massa, com o calor específico dado na folha.',
    scenario: 'Aquecer óleo, degelar uma peça, testar um material: cada material é preguiçoso de um jeito para esquentar, e a conta junta massa, preguiça e graus.',
    idea: 'Para esquentar uma peça precisa entregar energia. A água pede muita energia por grau; o aço, pouca. Essa preguiça de cada material é o calor específico c — sempre dado no enunciado, nada para decorar.',
    formula: 'Q = m × c × ΔT  (ΔT = final − inicial)', method: 'Primeiro a subida de temperatura (ΔT). Depois massa × c × ΔT. Para isolar, ache o custo de 1 grau ou de 1 kg e divida.', gen: gen44A },
  { id: '44B', n: 44, level: LV, title: 'Expansão térmica: ΔL = α × L × ΔT', en: 'Thermal expansion',
    objective: 'Calcular quanto uma peça cresce ao esquentar (em mm), a subida de temperatura e o comprimento, com o α dado na folha.',
    scenario: 'Cabo de comando que muda o ajuste no calor, folga que fecha, tampa que solta com água quente: peça comprida cresce mais, porque os bocadinhos somam.',
    idea: 'Quase tudo cresce um bocadinho quando esquenta e encolhe quando esfria. Numa peça longa, o bocadinho de cada pedaço soma. Cada material cresce num ritmo, o α — sempre dado no enunciado.',
    formula: 'ΔL = α × L × ΔT', method: 'Multiplique os três; o crescimento sai em metros, multiplique por 1000 para falar em mm. Cuidado para não misturar mm com metros ao isolar.', gen: gen44B },
  { id: '45', n: 45, level: LV, title: 'Bernoulli, venturi e pitot', en: 'Bernoulli, venturi, pitot',
    objective: 'Calcular velocidade na garganta do venturi (A₁v₁ = A₂v₂), pressão dinâmica (q = ½ρv²) e pressão total do pitot.',
    scenario: 'Carburador puxando combustível, asa sustentando, instrumento de velocidade lendo o pitot: onde o ar corre mais rápido, a pressão cai.',
    idea: 'Mangueira apertada com o dedo: a água sai em jato. Onde o caminho estreita, o ar acelera para passar o mesmo tanto — e onde corre mais rápido, aperta menos as paredes. Esse truque levanta a asa e alimenta o pitot.',
    formula: 'A₁×v₁ = A₂×v₂ · q = ½ × ρ × v² · total = estática + dinâmica', method: 'Estreitou quantas vezes? A velocidade cresce esse tanto. Pressão dinâmica: primeiro o quadrado da velocidade, depois metade da densidade.', gen: gen45 },
  { id: '46', n: 46, level: LV, title: 'Tensão, deformação e margem', en: 'Stress, strain and margin',
    objective: 'Calcular tensão (força ÷ área), deformação (ΔL ÷ L em %), margem até ao limite e fator de segurança.',
    scenario: 'Cabo de comando, parafuso, barra sob carga: a força se reparte pela seção, e o que protege a peça é a margem que sobra até ao limite do material.',
    idea: 'Tensão é força espalhada dentro do material: cabo fino sofre mais em cada pedacinho que cabo grosso, com o mesmo peso. Deformação é quanto esticou comparado com o tamanho que tinha. Margem é o espaço que sobra até à beira — o limite.',
    formula: 'tensão = F ÷ A · deformação = ΔL ÷ L · margem = (limite − atual) ÷ limite', method: 'Reparta a força pela área. Deformação compara esticamento com comprimento. Margem é o que falta, não o que já se usa.', gen: gen46 },
];
