// Math for Mechanics — Nível 1 · Medidas e fórmulas (folhas 13–24B)
// Currículo 19/dez/2026 sec.4 (nível 1) + sec.9.5 (24A/24B gráfico de consumo).
// Linguagem da casa: ideia/analogia antes da fórmula, como quem ensina uma criança.
// Geradores parametrizados: gen(r, i), i=0..9, tipos variam com i, resposta
// bonita por construção (sortear a resposta, derivar os dados).
import { pick, ri, fmt, gcd, ex } from './helpers.mjs';

const LEVEL = 'Nível 1 · Medidas e fórmulas';

// fmt com espaço nos milhares: 2 000 (como se lê no hangar)
const f = (n, d = 4) => {
  const s = fmt(n, d);
  const [a, b] = s.split(',');
  const ai = a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return b ? ai + ',' + b : ai;
};

// Exercício: traps como pares [valor, mensagem]
function E(prompt, answer, unit, steps, hint, traps = [], tol = 0.01, absTol, altUnits, svg) {
  // Armadilha que cai dentro da tolerância da resposta não é armadilha: fora.
  const tolAbs = Math.max(Math.abs(answer) * tol, absTol ?? 0);
  const clean = traps.filter(([v]) => isFinite(v) && Math.abs(v - answer) > tolAbs);
  return ex({ prompt, answer, unit, steps, hint, tol, absTol, altUnits, svg,
    traps: clean.map(([value, msg]) => ({ value, msg })) });
}
// Conversão simples com o gesto sempre igual: ideia → conta → resultado → conferir ao contrário
function conv(o) {
  return E(o.prompt, o.answer, o.unit,
    [o.idea, o.calc, `Resultado: ${f(o.answer)} ${o.unit}.`, o.check],
    o.hint, o.trapValue != null ? [[o.trapValue, o.trapMsg]] : [],
    o.tol ?? 0.005, o.absTol, o.altUnits);
}
const sheet = (id, n, title, en, objective, scenario, idea, formula, method, gen) =>
  ({ id: String(id), n, level: LEVEL, title, en, objective, scenario, idea, formula, method, gen });

/* ================= 13 · mm ↔ in ↔ ft ================= */
function g13(r, i) {
  const IN = 25.4; // mm em 1 polegada
  switch (i) {
    case 0: { const inch = pick(r, [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]); const mm = inch * IN;
      return conv({ prompt: `O desenho pede um calço de ${f(mm, 1)} mm de largura. Quantas polegadas (in) são?`,
        answer: inch, unit: 'in', absTol: 0.02,
        idea: 'A polegada é uma régua maior que o milímetro: o mesmo comprimento, medido na régua maior, dá um número menor.',
        calc: `Cada polegada tem 25,4 mm, então divido: ${f(mm, 1)} ÷ 25,4 = ${f(inch)} in.`,
        check: `Conferindo ao contrário: ${f(inch)} × 25,4 = ${f(mm, 1)} mm. Bate.`,
        hint: 'Unidade maior, número menor: divida por 25,4.',
        trapValue: mm * IN, trapMsg: 'Multiplicou em vez de dividir. A polegada é maior que o mm, o número tinha de encolher, não crescer.' }); }
    case 1: { const inch = pick(r, [0.25, 0.5, 0.75, 1.25, 2.5, 3.5, 4.5, 6, 7.5]); const mm = inch * IN;
      return conv({ prompt: `Um parafuso tem ${f(inch)} in de comprimento. Quantos milímetros (mm) são?`,
        answer: mm, unit: 'mm', absTol: 0.1,
        idea: 'O milímetro é uma régua pequenina: o mesmo parafuso, medido nela, dá um número maior.',
        calc: `Cada polegada vale 25,4 mm, então multiplico: ${f(inch)} × 25,4 = ${f(mm)} mm.`,
        check: `Conferindo: ${f(mm)} ÷ 25,4 = ${f(inch)} in, o valor de partida.`,
        hint: 'Unidade menor, número maior: multiplique por 25,4.',
        trapValue: inch / IN, trapMsg: 'Dividiu em vez de multiplicar. Em mm o número cresce, porque o mm é pequenino.' }); }
    case 2: { const inch = ri(r, 18, 96, 6); const ft = inch / 12;
      return conv({ prompt: `Uma mangueira mede ${inch} in. Quantos pés (ft) são?`,
        answer: ft, unit: 'ft', absTol: 0.02,
        idea: 'O pé é uma régua feita de 12 polegadas enfileiradas. Perguntar "quantos pés" é perguntar quantos grupos de 12 cabem.',
        calc: `Grupos de 12: ${inch} ÷ 12 = ${f(ft)} ft.`,
        check: `Conferindo: ${f(ft)} × 12 = ${inch} in.`,
        hint: '1 ft = 12 in. Quantos grupos de 12?',
        trapValue: inch / 10, trapMsg: 'Dividiu por 10, como no sistema métrico. O pé tem 12 polegadas, não 10.' }); }
    case 3: { const ft = pick(r, [0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8]); const inch = ft * 12;
      return conv({ prompt: `A bancada tem ${f(ft)} ft de altura. Quantas polegadas (in) são?`,
        answer: inch, unit: 'in', absTol: 0.1,
        idea: 'Cada pé desenrola 12 polegadas. Com vários pés, são vários grupos de 12.',
        calc: `${f(ft)} × 12 = ${f(inch)} in.`,
        check: `Conferindo: ${f(inch)} ÷ 12 = ${f(ft)} ft.`,
        hint: 'Multiplique por 12.',
        trapValue: ft * 10, trapMsg: 'Multiplicou por 10. São 12 polegadas em cada pé.' }); }
    case 4: { const ft = pick(r, [1, 1.5, 2, 2.5, 3, 4, 5]); const mm = ft * 304.8;
      return conv({ prompt: `Um cabo de comando mede ${f(ft)} ft. Quantos milímetros (mm) são?`,
        answer: mm, unit: 'mm', absTol: 1,
        idea: 'É uma viagem de duas paragens: primeiro pés viram polegadas, depois polegadas viram milímetros. Ou direto: 1 ft = 304,8 mm.',
        calc: `Direto: ${f(ft)} × 304,8 = ${f(mm, 1)} mm. (Pelo caminho longo: ${f(ft)} ft = ${f(ft * 12)} in, e ${f(ft * 12)} × 25,4 = ${f(mm, 1)} mm.)`,
        check: `Conferindo: ${f(mm, 1)} ÷ 304,8 = ${f(ft)} ft.`,
        hint: '1 ft = 304,8 mm. Multiplique.',
        trapValue: ft * IN, trapMsg: 'Usou 25,4, que é o valor de 1 polegada. Um pé vale 304,8 mm.' }); }
    case 5: { const ft = pick(r, [0.5, 1, 1.5, 2, 3]); const mm = ft * 304.8;
      return conv({ prompt: `Uma chapa mede ${f(mm, 1)} mm de comprimento. Quantos pés (ft) são?`,
        answer: ft, unit: 'ft', absTol: 0.02,
        idea: 'O pé é uma régua bem maior que o milímetro: o número vai encolher muito, e está certo assim.',
        calc: `Cada pé tem 304,8 mm: ${f(mm, 1)} ÷ 304,8 = ${f(ft)} ft.`,
        check: `Conferindo: ${f(ft)} × 304,8 = ${f(mm, 1)} mm.`,
        hint: 'Divida por 304,8.',
        trapValue: mm / IN, trapMsg: 'Isso dá polegadas, não pés. Faltou ainda dividir por 12 (ou dividir direto por 304,8).' }); }
    case 6: { const ft = ri(r, 2, 6); const inch = pick(r, [2, 4, 6, 8, 10]); const tot = ft * 12 + inch;
      return E(`A altura da porta do hangar está marcada como ${ft} ft ${inch} in. Quantas polegadas (in) são no total?`,
        tot, 'in',
        ['É como dizer "2 dúzias e 4 ovos": primeiro transformo as dúzias em ovos soltos, depois somo os que já estavam soltos.',
         `Os pés viram polegadas: ${ft} × 12 = ${ft * 12} in.`,
         `Somando as polegadas soltas: ${ft * 12} + ${inch} = ${tot} in.`,
         `Conferindo: ${tot} ÷ 12 = ${ft} pés e sobram ${inch} in. Bate com a marca.`],
        'Transforme os pés em polegadas e some as soltas.',
        [[ft + inch, 'Somou pés com polegadas como se fossem a mesma coisa. Primeiro os pés viram polegadas (×12).']],
        0.005, 0.1); }
    case 7: { const mm = pick(r, [0.5, 0.8, 1, 1.6, 2, 3.2, 4.8, 6.4]); const inch = mm / IN;
      return conv({ prompt: `A espessura da chapa é ${f(mm, 1)} mm. Quantas polegadas (in) são? (responda com 4 casas, ex.: 0,0630)`,
        answer: inch, unit: 'in', tol: 0.01, absTol: 0.002,
        idea: 'Espessura de chapa em polegadas é um número pequenino, com zeros depois da vírgula. Não é erro: a polegada é grande ao lado da chapa fina.',
        calc: `${f(mm, 1)} ÷ 25,4 = ${f(inch)} in.`,
        check: `Conferindo: ${f(inch)} × 25,4 ≈ ${f(mm, 1)} mm.`,
        hint: 'Divida por 25,4 e não se assuste com o número pequeno.',
        trapValue: mm * IN, trapMsg: 'Multiplicou. Uma chapa de poucos mm nunca dá dezenas de polegadas.' }); }
    case 8: { const inch = pick(r, [15, 21, 27, 33, 39, 45, 51, 57]); const ft = inch / 12;
      return conv({ prompt: `Um tubo mede ${inch} in. Quantos pés (ft) são? (pode dar número com vírgula)`,
        answer: ft, unit: 'ft', absTol: 0.02,
        idea: 'Nem sempre os grupos de 12 fecham certinhos: o que sobra vira uma fração de pé, e escrevemos com vírgula.',
        calc: `${inch} ÷ 12 = ${f(ft)} ft.`,
        check: `Conferindo: ${f(ft)} × 12 = ${inch} in.`,
        hint: 'Divida por 12; a vírgula é bem-vinda.',
        trapValue: Math.floor(inch / 12), trapMsg: 'Jogou fora o resto. As polegadas que sobram também contam, como fração de pé.' }); }
    default: { const ft = ri(r, 6, 14); const mm = ft * 304.8;
      return conv({ prompt: `A envergadura marcada no desenho é ${ft} ft. Quantos milímetros (mm) são?`,
        answer: mm, unit: 'mm', absTol: 2,
        idea: 'Asa medida em mm dá um número grande, de milhares. É normal: o mm é pequenino ao lado de uma asa.',
        calc: `${ft} × 304,8 = ${f(mm, 1)} mm.`,
        check: `Conferindo: ${f(mm, 1)} ÷ 304,8 = ${ft} ft.`,
        hint: '1 ft = 304,8 mm.',
        trapValue: ft * 304.8 / 10, trapMsg: 'Faltou um zero: cada pé são 304,8 mm, não 30,48.' }); }
  }
}

/* ================= 14 · lb↔kg, gal↔L, in³→gal ================= */
function g14(r, i) {
  const LB = 0.45359237, GAL = 3.785411784; // kg por lb; litros por galão americano
  switch (i) {
    case 0: { const lb = ri(r, 20, 200, 10); const kg = lb * LB;
      return conv({ prompt: `Uma caixa de ferramentas pesa ${lb} lb na balança. Quantos quilogramas (kg) são?`,
        answer: kg, unit: 'kg', absTol: 0.1,
        idea: 'A libra é mais leve que o quilo: o mesmo peso, contado em quilos (unidade maior), dá um número menor — mais ou menos metade.',
        calc: `Cada libra vale 0,4536 kg: ${lb} × 0,4536 ≈ ${f(kg, 2)} kg.`,
        check: `Conferindo: ${f(kg, 2)} ÷ 0,4536 ≈ ${lb} lb. E o número em kg ficou perto de metade do número em lb, como devia.`,
        hint: 'Multiplique por 0,4536 (quase metade).',
        trapValue: lb / LB, trapMsg: 'Dividiu e o número cresceu. Em kg o número encolhe: o quilo é maior que a libra.' }); }
    case 1: { const kg = ri(r, 10, 100, 5); const lb = kg / LB;
      return conv({ prompt: `Um motor pesa ${kg} kg. Quantas libras (lb) são?`,
        answer: lb, unit: 'lb', absTol: 0.5,
        idea: 'A libra é menor que o quilo, então cabem mais libras no mesmo peso: o número cresce, um pouco mais que o dobro.',
        calc: `${kg} ÷ 0,4536 ≈ ${f(lb, 1)} lb. (Atalho de cabeça: kg × 2,2 ≈ lb.)`,
        check: `Conferindo: ${f(lb, 1)} × 0,4536 ≈ ${kg} kg.`,
        hint: 'Divida por 0,4536, ou multiplique por 2,2 para estimar.',
        trapValue: kg * LB, trapMsg: 'Multiplicou por 0,4536 e o número encolheu. Para lb o número cresce: divida.' }); }
    case 2: { const gal = ri(r, 5, 60, 5); const L = gal * GAL;
      return conv({ prompt: `O tanque leva ${gal} galões americanos (US gal) de combustível. Quantos litros (L) são?`,
        answer: L, unit: 'L', absTol: 0.2,
        idea: 'O galão americano é uma jarra grande, de quase 4 litros. Contar o mesmo combustível em litros (jarrinhas menores) dá um número quase 4 vezes maior.',
        calc: `${gal} × 3,785 ≈ ${f(L, 1)} L.`,
        check: `Conferindo: ${f(L, 1)} ÷ 3,785 ≈ ${gal} gal.`,
        hint: '1 US gal = 3,785 L. Multiplique.',
        trapValue: gal * 4.546, trapMsg: 'Usou 4,546, que é o galão imperial (britânico). Na aviação usa-se o galão americano: 3,785 L.' }); }
    case 3: { const gal = pick(r, [5, 8, 10, 12, 15, 20, 25, 30, 40]); const L = gal * GAL;
      return conv({ prompt: `Foram abastecidos ${f(L, 2)} L. Quantos galões americanos (US gal) são?`,
        answer: gal, unit: 'gal', absTol: 0.05,
        idea: 'Juntar litros em jarras grandes de galão: o número encolhe, quase 4 litros por jarra.',
        calc: `${f(L, 2)} ÷ 3,785 ≈ ${f(gal)} gal.`,
        check: `Conferindo: ${f(gal)} × 3,785 ≈ ${f(L, 2)} L.`,
        hint: 'Divida por 3,785.',
        trapValue: L * GAL, trapMsg: 'Multiplicou e o número explodiu. Em galões o número encolhe: divida por 3,785.' }); }
    case 4: { const gal = ri(r, 2, 20); const in3 = gal * 231;
      return conv({ prompt: `Um tanque retangular tem volume interno de ${f(in3)} in³ (polegadas cúbicas). Quantos galões americanos (gal) cabem?`,
        answer: gal, unit: 'gal', absTol: 0.05,
        idea: 'Imagine o tanque cheio de cubinhos de 1 polegada. Cada galão é um balde que leva 231 desses cubinhos. Quantos baldes?',
        calc: `${f(in3)} ÷ 231 = ${f(gal)} gal.`,
        check: `Conferindo: ${f(gal)} × 231 = ${f(in3)} in³.`,
        hint: '1 gal = 231 in³. Divida por 231.',
        trapValue: in3 / 100, trapMsg: 'Dividiu por 100, número redondo mas errado: o galão leva 231 in³.' }); }
    case 5: { const gal = pick(r, [0.5, 1, 1.5, 2, 2.5, 3, 4, 5]); const in3 = gal * 231;
      return conv({ prompt: `Um reservatório de óleo leva ${f(gal)} gal. Quantas polegadas cúbicas (in³) são?`,
        answer: in3, unit: 'in³', absTol: 1, altUnits: { 'in3': 1 },
        idea: 'Despejar o balde de galão em cubinhos de polegada: cada galão vira 231 cubinhos, o número cresce muito.',
        calc: `${f(gal)} × 231 = ${f(in3, 1)} in³.`,
        check: `Conferindo: ${f(in3, 1)} ÷ 231 = ${f(gal)} gal.`,
        hint: 'Multiplique por 231.',
        trapValue: gal * 100, trapMsg: 'Usou 100. O galão americano tem 231 in³, não 100.' }); }
    case 6: { const lb = ri(r, 5, 50, 5); const kg = lb * LB;
      return conv({ prompt: `A bagagem pesa ${lb} lb. Quantos quilogramas (kg) são?`,
        answer: kg, unit: 'kg', absTol: 0.05,
        idea: 'Mesma ideia da caixa de ferramentas: em kg o número fica perto de metade do número em lb.',
        calc: `${lb} × 0,4536 ≈ ${f(kg, 2)} kg.`,
        check: `Conferindo de cabeça: metade de ${lb} é ${f(lb / 2, 1)}, e ${f(kg, 2)} está um pouquinho abaixo — certo, porque a libra vale um pouco menos que meio quilo.`,
        hint: 'Multiplique por 0,4536.',
        trapValue: lb * 2.2, trapMsg: 'Multiplicou por 2,2, que é o caminho kg → lb. Aqui é o contrário: lb × 0,4536 = kg.' }); }
    case 7: { const kg = ri(r, 50, 100, 5); const lb = kg / LB;
      return conv({ prompt: `O piloto pesa ${kg} kg. Quantas libras (lb) são, para a folha de peso e balanceamento?`,
        answer: lb, unit: 'lb', absTol: 0.5,
        idea: 'Na folha de peso quase tudo é em lb. O número em lb é um pouco mais que o dobro do número em kg.',
        calc: `${kg} ÷ 0,4536 ≈ ${f(lb, 1)} lb.`,
        check: `Conferindo: ${f(lb, 1)} × 0,4536 ≈ ${kg} kg.`,
        hint: 'Divida por 0,4536 (ou × 2,2 de cabeça).',
        trapValue: kg * 2, trapMsg: 'Dobrou só. O fator certo é 2,2, não 2 — em peso e balanceamento essa diferença conta.' }); }
    case 8: { const L = ri(r, 20, 200, 10); const gal = L / GAL;
      return conv({ prompt: `A bomba marcou ${L} L abastecidos. Quantos galões americanos (gal) são, aproximadamente?`,
        answer: gal, unit: 'gal', tol: 0.01, absTol: 0.1,
        idea: 'Nem toda leitura da bomba cai num número redondo de galões. Tudo bem: dividimos e aceitamos a vírgula.',
        calc: `${L} ÷ 3,785 ≈ ${f(gal, 2)} gal.`,
        check: `Conferindo: ${f(gal, 2)} × 3,785 ≈ ${L} L.`,
        hint: 'Divida por 3,785.',
        trapValue: L / 4.546, trapMsg: 'Dividiu por 4,546 (galão imperial). O da aviação é o americano: 3,785 L.' }); }
    default: { const gal = pick(r, [0.5, 1.5, 2.5, 3.5, 5, 7.5]); const in3 = gal * 231;
      return conv({ prompt: `O volume interno de um tanque é ${f(in3, 1)} in³. Quantos galões americanos (gal) cabem?`,
        answer: gal, unit: 'gal', absTol: 0.05,
        idea: 'Cubinhos de polegada agrupados em baldes de 231: pode sobrar meio balde, e isso escreve-se com vírgula.',
        calc: `${f(in3, 1)} ÷ 231 = ${f(gal)} gal.`,
        check: `Conferindo: ${f(gal)} × 231 = ${f(in3, 1)} in³.`,
        hint: 'Divida por 231.',
        trapValue: in3 / 2310, trapMsg: 'Faltou um zero no divisor: é 231, não 2 310.' }); }
  }
}

/* ================= 15 · °C↔°F↔K, psi↔kPa↔bar ================= */
function g15(r, i) {
  const PSI_KPA = 6.89476, PSI_BAR = 0.0689476;
  const tempAlt = { c: 1, f: 1 };
  switch (i) {
    case 0: { const C = pick(r, [-10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 40]); const F = C * 9 / 5 + 32;
      return E(`A temperatura lá fora é ${C} °C. Quantos graus Fahrenheit (°F) são?`, F, '°F',
        ['As duas escalas são duas réguas para o mesmo calor, mas não começam no mesmo lugar: quando a água congela, uma diz 0 e a outra diz 32.',
         'Por isso a conta tem dois gestos: primeiro esticar (× 9/5, porque o grau Fahrenheit é menor), depois deslocar (+ 32, porque o zero é outro).',
         `Esticando: ${C} × 9/5 = ${f(C * 9 / 5, 1)}. Deslocando: ${f(C * 9 / 5, 1)} + 32 = ${f(F, 1)} °F.`,
         `Conferindo ao contrário: (${f(F, 1)} − 32) × 5/9 = ${C} °C.`],
        '°F = °C × 9/5 + 32. Não esqueça o +32.',
        [[C * 9 / 5, 'Esticou mas não deslocou: faltou o +32. Sem ele, 0 °C viraria 0 °F, e o certo é 32 °F.']],
        0.01, 0.6, tempAlt); }
    case 1: { const C = pick(r, [-10, 0, 10, 15, 20, 25, 30, 35]); const F = C * 9 / 5 + 32;
      return E(`Um manual americano fala em ${f(F, 1)} °F. Quantos graus Celsius (°C) são?`, C, '°C',
        ['Para voltar, desfazemos os dois gestos ao contrário: primeiro tirar o deslocamento (− 32), depois encolher (× 5/9).',
         `Tirando o 32: ${f(F, 1)} − 32 = ${f(F - 32, 1)}.`,
         `Encolhendo: ${f(F - 32, 1)} × 5/9 = ${f(C, 1)} °C.`,
         `Conferindo: ${C} × 9/5 + 32 = ${f(F, 1)} °F.`],
        '°C = (°F − 32) × 5/9. Primeiro o −32, depois o ×5/9.',
        [[F * 5 / 9, 'Encolheu antes de tirar o 32. A ordem importa: primeiro −32, depois ×5/9.']],
        0.01, 0.6, tempAlt); }
    case 2: { const C = pick(r, [-20, -10, 0, 10, 20, 30, 50, 80, 100]); const K = C + 273.15;
      return E(`O ar de admissão está a ${C} °C. Quantos kelvin (K) são?`, K, 'K',
        ['O kelvin é a mesma régua do Celsius, só que o zero dele fica no frio absoluto, o mais frio que existe. Os graus têm o mesmo tamanho.',
         'Como os graus são iguais, não há esticar nem encolher: só deslocar a régua de 273,15.',
         `${C} + 273,15 = ${f(K, 2)} K.`,
         `Conferindo: ${f(K, 2)} − 273,15 = ${C} °C. E repare: kelvin nunca é negativo.`],
        'K = °C + 273,15. Só somar.',
        [[C + 32, 'Somou 32, que é o deslocamento do Fahrenheit. O do kelvin é 273,15.']],
        0.01, 0.6); }
    case 3: { const C = pick(r, [-10, 0, 10, 20, 30, 40]); const K = C + 273.15;
      return E(`Um cálculo de gases pede a temperatura em Celsius, mas o dado é ${f(K, 2)} K. Quantos °C são?`, C, '°C',
        ['Voltar do kelvin é desfazer o deslocamento: tirar os 273,15.',
         `${f(K, 2)} − 273,15 = ${f(C, 1)} °C.`,
         `Conferindo: ${C} + 273,15 = ${f(K, 2)} K.`,
         'Guarde isto para a folha dos gases: lá a temperatura entra sempre em kelvin, nunca em °C.'],
        '°C = K − 273,15.',
        [[K - 273.15 + 32, 'Misturou o 32 do Fahrenheit no meio. Kelvin e Celsius só diferem de 273,15.']],
        0.01, 0.6, tempAlt); }
    case 4: { const psi = pick(r, [30, 40, 50, 100, 200, 500, 1000, 3000]); const kpa = psi * PSI_KPA;
      return conv({ prompt: `A pressão do pneu é ${f(psi)} psi. Quantos quilopascais (kPa) são?`,
        answer: kpa, unit: 'kPa', tol: 0.01, absTol: 1,
        idea: 'Pressão é empurrão espalhado por uma área. O kPa é uma unidade menor que o psi, então o número em kPa fica maior — quase 7 vezes maior.',
        calc: `Cada psi vale 6,895 kPa: ${f(psi)} × 6,895 ≈ ${f(kpa, 1)} kPa.`,
        check: `Conferindo: ${f(kpa, 1)} ÷ 6,895 ≈ ${f(psi)} psi.`,
        hint: 'Multiplique por 6,895 (quase 7).',
        trapValue: psi * 100, trapMsg: 'Multiplicou por 100. Isso é bar→kPa. De psi para kPa o fator é 6,895.' }); }
    case 5: { const psi = pick(r, [30, 50, 100, 200, 500]); const kpa = psi * PSI_KPA;
      return conv({ prompt: `O manômetro marca ${f(kpa, 1)} kPa. Quantos psi são?`,
        answer: psi, unit: 'psi', tol: 0.01, absTol: 0.5,
        idea: 'Voltando para a unidade maior (psi), o número encolhe quase 7 vezes.',
        calc: `${f(kpa, 1)} ÷ 6,895 ≈ ${f(psi)} psi.`,
        check: `Conferindo: ${f(psi)} × 6,895 ≈ ${f(kpa, 1)} kPa.`,
        hint: 'Divida por 6,895.',
        trapValue: kpa * PSI_KPA, trapMsg: 'Multiplicou e o número cresceu. Em psi o número encolhe: divida por 6,895.' }); }
    case 6: { const psi = pick(r, [50, 100, 150, 200, 300, 500, 1000, 3000]); const bar = psi * PSI_BAR;
      return conv({ prompt: `A pressão hidráulica é ${f(psi)} psi. Quantos bar são?`,
        answer: bar, unit: 'bar', tol: 0.01, absTol: 0.05,
        idea: 'O bar é uma unidade bem maior que o psi: 1 bar ≈ 14,5 psi. Contada em bar, a mesma pressão dá um número bem menor.',
        calc: `Cada psi vale 0,0689 bar: ${f(psi)} × 0,0689 ≈ ${f(bar, 2)} bar.`,
        check: `Conferindo de cabeça: ${f(bar, 1)} bar × 14,5 ≈ ${f(bar * 14.5, 0)} psi, perto dos ${f(psi)} psi.`,
        hint: 'Multiplique por 0,0689 (ou divida por 14,5).',
        trapValue: psi * PSI_KPA, trapMsg: 'Isso dá kPa, não bar. Repare: o número em bar tinha de encolher, não crescer.' }); }
    case 7: { const bar = pick(r, [2, 3, 5, 7, 10, 20, 50, 100, 200]); const psi = bar / PSI_BAR;
      return conv({ prompt: `Um acumulador está carregado a ${bar} bar. Quantos psi são?`,
        answer: psi, unit: 'psi', tol: 0.01, absTol: 1,
        idea: 'Cada bar desenrola cerca de 14,5 psi. Vários bar, vários grupos de 14,5.',
        calc: `${bar} ÷ 0,0689 ≈ ${f(psi, 1)} psi. (De cabeça: ${bar} × 14,5 = ${f(bar * 14.5, 1)} psi.)`,
        check: `Conferindo: ${f(psi, 1)} × 0,0689 ≈ ${bar} bar.`,
        hint: 'Multiplique por 14,5, aproximadamente.',
        trapValue: bar * 100, trapMsg: 'Multiplicou por 100: isso dá kPa. Para psi, o fator é 14,5.' }); }
    case 8: { const kpa = ri(r, 100, 1000, 50); const bar = kpa / 100;
      return conv({ prompt: `A pressão de óleo é ${kpa} kPa. Quantos bar são?`,
        answer: bar, unit: 'bar', absTol: 0.02,
        idea: 'Esta é a conversão mais amiga: o bar é exatamente 100 kPa. É só andar a vírgula duas casas.',
        calc: `${kpa} ÷ 100 = ${f(bar)} bar.`,
        check: `Conferindo: ${f(bar)} × 100 = ${kpa} kPa.`,
        hint: '1 bar = 100 kPa. Divida por 100.',
        trapValue: kpa / 10, trapMsg: 'Andou a vírgula só uma casa. São duas: divida por 100.' }); }
    default: { const C = pick(r, [0, 20, 40, 100]); const K = C + 273.15; const F = C * 9 / 5 + 32;
      return E(`Um sensor marca ${f(K, 2)} K e o manual pede °F. Quantos °F são?`, F, '°F',
        ['Não há atalho direto do kelvin para o Fahrenheit: passamos pelo Celsius, que é a ponte entre os dois.',
         `Primeiro kelvin → Celsius: ${f(K, 2)} − 273,15 = ${C} °C.`,
         `Depois Celsius → Fahrenheit: ${C} × 9/5 + 32 = ${f(F, 1)} °F.`,
         `Conferindo o caminho de volta: (${f(F, 1)} − 32) × 5/9 = ${C} °C, e ${C} + 273,15 = ${f(K, 2)} K.`],
        'Kelvin → Celsius (−273,15), depois Celsius → Fahrenheit (×9/5+32).',
        [[K * 9 / 5 + 32, 'Aplicou a fórmula do °C direto no kelvin. Primeiro tire os 273,15 para chegar ao Celsius.']],
        0.01, 0.6, tempAlt); }
  }
}

/* ================= 16 · torque in-lb ↔ ft-lb ↔ N·m ================= */
function g16(r, i) {
  const FT_NM = 1.35582, IN_NM = 0.112985;
  const alt = { 'n.m': 1, nm: 1, 'lb-ft': 1, 'lb-in': 1 };
  switch (i) {
    case 0: { const ft = pick(r, [5, 10, 15, 20, 25, 30, 40, 50]); const inl = ft * 12;
      return conv({ prompt: `O manual pede ${inl} in-lb de torque. A sua chave lê em ft-lb. Quantos ft-lb são?`,
        answer: ft, unit: 'ft-lb', absTol: 0.05, altUnits: alt,
        idea: 'Torque é força vezes distância da mão ao parafuso. Se a distância é medida em pés em vez de polegadas, ela fica 12 vezes "maior na régua", e o número do torque encolhe 12 vezes. É o mesmo aperto.',
        calc: `${inl} ÷ 12 = ${f(ft)} ft-lb.`,
        check: `Conferindo: ${f(ft)} × 12 = ${inl} in-lb.`,
        hint: 'in-lb → ft-lb: divida por 12.',
        trapValue: inl * 12, trapMsg: 'Multiplicou por 12. Em ft-lb o número encolhe: divida por 12. Apertar 12× mais parte o parafuso!' }); }
    case 1: { const ft = ri(r, 10, 100, 5); const inl = ft * 12;
      return conv({ prompt: `Um aperto de ${ft} ft-lb, quantos in-lb são?`,
        answer: inl, unit: 'in-lb', absTol: 1, altUnits: alt,
        idea: 'Medindo a distância em polegadas (régua menor), o número do torque cresce 12 vezes. Mesmo aperto, número maior.',
        calc: `${ft} × 12 = ${inl} in-lb.`,
        check: `Conferindo: ${inl} ÷ 12 = ${ft} ft-lb.`,
        hint: 'ft-lb → in-lb: multiplique por 12.',
        trapValue: ft / 12, trapMsg: 'Dividiu. Em in-lb o número cresce: multiplique por 12.' }); }
    case 2: { const ft = pick(r, [10, 20, 25, 30, 40, 50, 60, 80, 100]); const nm = ft * FT_NM;
      return conv({ prompt: `A porca da roda aperta com ${ft} ft-lb. Quantos newton-metros (N·m) são?`,
        answer: nm, unit: 'N·m', tol: 0.01, absTol: 0.2, altUnits: alt,
        idea: 'O N·m é um pouco menor que o ft-lb, então o mesmo aperto contado em N·m dá um número um pouco maior — cerca de um terço maior.',
        calc: `Cada ft-lb vale 1,356 N·m: ${ft} × 1,356 ≈ ${f(nm, 1)} N·m.`,
        check: `Conferindo: ${f(nm, 1)} ÷ 1,356 ≈ ${ft} ft-lb.`,
        hint: 'Multiplique por 1,356.',
        trapValue: ft / FT_NM, trapMsg: 'Dividiu e o número encolheu. Em N·m o número cresce um pouco: multiplique por 1,356.' }); }
    case 3: { const ft = pick(r, [10, 15, 20, 25, 30, 40, 50]); const nm = ft * FT_NM;
      return conv({ prompt: `O manual europeu pede ${f(nm, 1)} N·m. A sua chave lê em ft-lb. Quantos ft-lb são?`,
        answer: ft, unit: 'ft-lb', tol: 0.01, absTol: 0.1, altUnits: alt,
        idea: 'Voltando para a unidade um pouco maior (ft-lb), o número encolhe um pouco.',
        calc: `${f(nm, 1)} ÷ 1,356 ≈ ${f(ft)} ft-lb.`,
        check: `Conferindo: ${f(ft)} × 1,356 ≈ ${f(nm, 1)} N·m.`,
        hint: 'Divida por 1,356.',
        trapValue: nm * FT_NM, trapMsg: 'Multiplicou. Para ft-lb o número encolhe: divida por 1,356.' }); }
    case 4: { const inl = ri(r, 20, 200, 10); const nm = inl * IN_NM;
      return conv({ prompt: `Um parafuso pequeno aperta com ${inl} in-lb. Quantos N·m são?`,
        answer: nm, unit: 'N·m', tol: 0.01, absTol: 0.05, altUnits: alt,
        idea: 'O in-lb é uma unidade pequenina de torque. Em N·m o número fica bem menor — cerca de um nono.',
        calc: `Cada in-lb vale 0,113 N·m: ${inl} × 0,113 ≈ ${f(nm, 2)} N·m.`,
        check: `Conferindo pelo caminho longo: ${inl} in-lb = ${f(inl / 12, 2)} ft-lb, e ${f(inl / 12, 2)} × 1,356 ≈ ${f(nm, 2)} N·m.`,
        hint: 'Multiplique por 0,113.',
        trapValue: inl * FT_NM, trapMsg: 'Usou 1,356, que é o fator do ft-lb. Para in-lb o fator é 0,113.' }); }
    case 5: { const inl = pick(r, [50, 100, 150, 200, 250, 300]); const nm = inl * IN_NM;
      return conv({ prompt: `O aperto pedido é ${f(nm, 2)} N·m e a chave lê em in-lb. Quantos in-lb são?`,
        answer: inl, unit: 'in-lb', tol: 0.01, absTol: 1, altUnits: alt,
        idea: 'Despejar N·m na unidadinha in-lb: o número cresce umas 9 vezes.',
        calc: `${f(nm, 2)} ÷ 0,113 ≈ ${f(inl)} in-lb.`,
        check: `Conferindo: ${f(inl)} × 0,113 ≈ ${f(nm, 2)} N·m.`,
        hint: 'Divida por 0,113.',
        trapValue: nm / FT_NM, trapMsg: 'Isso dá ft-lb, não in-lb. Faltou multiplicar por 12 (ou dividir por 0,113 direto).' }); }
    case 6: { const inl = pick(r, [30, 42, 54, 66, 78, 90, 102, 114, 126, 138, 150, 162, 174]); const ft = inl / 12;
      return conv({ prompt: `A vela de ignição aperta com ${inl} in-lb. Quantos ft-lb são? (pode dar vírgula)`,
        answer: ft, unit: 'ft-lb', absTol: 0.05, altUnits: alt,
        idea: 'Nem todo aperto em in-lb fecha um número inteiro de ft-lb. A vírgula é bem-vinda — o que não pode é arredondar sem pensar.',
        calc: `${inl} ÷ 12 = ${f(ft)} ft-lb.`,
        check: `Conferindo: ${f(ft)} × 12 = ${inl} in-lb.`,
        hint: 'Divida por 12.',
        trapValue: Math.round(inl / 12), trapMsg: 'Arredondou para inteiro e perdeu um pedaço do aperto. Guarde a vírgula.' }); }
    case 7: { const ft = pick(r, [2, 3, 4, 5, 6, 8, 10]); const nm = ft * FT_NM;
      return conv({ prompt: `Um aperto leve de ${ft} ft-lb, quantos N·m são?`,
        answer: nm, unit: 'N·m', tol: 0.01, absTol: 0.05, altUnits: alt,
        idea: 'Mesmo gesto de antes, número pequeno: em N·m cresce cerca de um terço.',
        calc: `${ft} × 1,356 ≈ ${f(nm, 2)} N·m.`,
        check: `Conferindo: ${f(nm, 2)} ÷ 1,356 ≈ ${ft} ft-lb.`,
        hint: 'Multiplique por 1,356.',
        trapValue: ft * 12, trapMsg: 'Multiplicou por 12: isso converte ft-lb para in-lb, não para N·m.' }); }
    case 8: { const nm = ri(r, 10, 100, 5); const ft = nm / FT_NM;
      return conv({ prompt: `Um aperto de ${nm} N·m, quantos ft-lb são, aproximadamente?`,
        answer: ft, unit: 'ft-lb', tol: 0.01, absTol: 0.1, altUnits: alt,
        idea: 'Nem sempre o manual dá um número que converte redondo. Dividimos e aceitamos a vírgula, sem inventar precisão.',
        calc: `${nm} ÷ 1,356 ≈ ${f(ft, 1)} ft-lb.`,
        check: `Conferindo: ${f(ft, 1)} × 1,356 ≈ ${nm} N·m.`,
        hint: 'Divida por 1,356.',
        trapValue: nm * FT_NM, trapMsg: 'Multiplicou. Em ft-lb o número encolhe: divida por 1,356.' }); }
    default: { const ft = ri(r, 10, 50, 5); const inl = ft * 12;
      return conv({ prompt: `A porca da hélice aperta com ${inl} in-lb. Quantos ft-lb são?`,
        answer: ft, unit: 'ft-lb', absTol: 0.1, altUnits: alt,
        idea: 'Número grande em in-lb, número de gente em ft-lb: é só agrupar de 12 em 12.',
        calc: `${inl} ÷ 12 = ${f(ft)} ft-lb.`,
        check: `Conferindo: ${f(ft)} × 12 = ${inl} in-lb.`,
        hint: 'Divida por 12.',
        trapValue: inl / 10, trapMsg: 'Dividiu por 10. São 12 polegadas num pé, não 10.' }); }
  }
}

/* ================= 17 · potências, quadrados e cubos ================= */
function g17(r, i) {
  switch (i) {
    case 0: { const a = ri(r, 3, 20);
      return E(`Uma placa quadrada tem ${a} cm de lado. Qual é a área dela, em cm²?`, a * a, 'cm²',
        ['Área é contar quantos quadradinhos de 1 cm cabem dentro da placa: são fileiras de quadradinhos.',
         `Cabem ${a} fileiras, cada uma com ${a} quadradinhos.`,
         `Área = ${a} × ${a} = ${a * a} cm². É isto que "${a}²" quer dizer: o número multiplicado por ele mesmo.`,
         `Conferindo o tamanho: uma placa de ${a} cm de lado tem área bem maior que ${a} cm² — ${a * a} faz sentido.`],
        'Quadrado = lado × lado.',
        [[a * 2, 'Multiplicou por 2. O expoente 2 não é "vezes 2": é o número vezes ele mesmo.'],
         [a * 4, 'Isso é o perímetro (a volta toda). Área é lado × lado.']],
        0.005, 0.1, { cm2: 1 }); }
    case 1: { const a = ri(r, 2, 12);
      return E(`Uma caixa cúbica tem ${a} cm de aresta. Qual é o volume dela, em cm³?`, a ** 3, 'cm³',
        ['Volume é contar cubinhos de 1 cm dentro da caixa: primeiro uma camada, depois empilhar as camadas.',
         `Uma camada tem ${a} × ${a} = ${a * a} cubinhos.`,
         `São ${a} camadas: ${a * a} × ${a} = ${a ** 3} cm³. É isto que "${a}³" quer dizer: o número vezes ele mesmo, três vezes.`,
         `Conferindo: ${a} × ${a} × ${a} = ${a ** 3}.`],
        'Cubo = lado × lado × lado.',
        [[a * 3, 'Multiplicou por 3. O expoente 3 é o número vezes ele mesmo três vezes, não "vezes 3".'],
         [a * a, 'Parou na camada de baixo (isso é a área da base). Faltou empilhar as camadas: × lado outra vez.']],
        0.005, 0.1, { cm3: 1 }); }
    case 2: { const a = ri(r, 3, 15);
      return E(`Quanto é ${a}²?`, a * a, '',
        [`O expoentezinho 2 é uma ordem curta: "multiplique o número por ele mesmo".`,
         `Escrevendo por extenso: ${a}² = ${a} × ${a}.`,
         `Multiplicando: ${a} × ${a} = ${a * a}.`,
         `Conferindo o tamanho: ${a}² tem de ser bem maior que ${a} × 2 = ${a * 2}.`],
        'a² = a × a.',
        [[a * 2, 'Fez a × 2. O 2 do expoente conta quantas vezes o número entra na multiplicação, não é um fator.']],
        0.005, 0.01); }
    case 3: { const a = ri(r, 2, 9);
      return E(`Quanto é ${a}³?`, a ** 3, '',
        ['O expoentezinho 3 manda: "o número vezes ele mesmo, três vezes seguidas".',
         `${a}³ = ${a} × ${a} × ${a}.`,
         `Primeiro ${a} × ${a} = ${a * a}. Depois ${a * a} × ${a} = ${a ** 3}.`,
         `Conferindo: ${a}³ cresce rápido — ${a ** 3} é bem maior que ${a} × 3 = ${a * 3}.`],
        'a³ = a × a × a, um passo de cada vez.',
        [[a * 3, 'Fez a × 3. O expoente não multiplica: ele conta os fatores.'],
         [a * a, 'Parou em a². O cubo tem um fator a mais.']],
        0.005, 0.01); }
    case 4: { const n = ri(r, 2, 6);
      return E(`Quanto é 10^${n}? (dez elevado a ${n})`, 10 ** n, '',
        ['Potência de 10 é a mais amiga: cada vez que multiplicamos por 10, nasce um zero no fim.',
         `10^${n} é o 10 multiplicado por ele mesmo ${n} vezes.`,
         `Isso dá o 1 seguido de ${n} zeros: ${f(10 ** n)}.`,
         'Guarde: o expoente conta os zeros. É a base da notação científica da folha 19.'],
        '10 elevado a n = 1 com n zeros.',
        [[10 * n, 'Fez 10 × n. Potência não é multiplicar pelo expoente: é repetir a multiplicação.'],
         [10 ** (n - 1), 'Faltou um zero: o expoente conta todos os zeros.']],
        0.005, 0.1); }
    case 5: { const a = pick(r, [0.5, 1.5, 2.5, 0.2, 0.4, 1.2]);
      return E(`Quanto é (${f(a)})²?`, a * a, '',
        ['Número com vírgula também se multiplica por ele mesmo, sem medo. Os parênteses só dizem "este número inteiro, ao quadrado".',
         `(${f(a)})² = ${f(a)} × ${f(a)}.`,
         `${f(a)} × ${f(a)} = ${f(a * a)}.`,
         a < 1 ? 'Repare: número menor que 1, ao quadrado, fica ainda menor. Está certo assim.'
               : `Conferindo: ${f(a * a)} é maior que ${f(a)} × 2 = ${f(a * 2)}, como deve ser.`],
        'Multiplique o número por ele mesmo, vírgula e tudo.',
        [[a * 2, 'Dobrou em vez de elevar ao quadrado. a² = a × a.']],
        0.01, 0.001); }
    case 6: { const [p, q] = pick(r, [[1, 2], [3, 4], [2, 3], [3, 5], [5, 8]]); const v = (p / q) ** 2;
      const g = gcd(p * p, q * q);
      return E(`Quanto é (${p}/${q})²? (pode responder em decimal)`, v, '',
        ['Fração ao quadrado: o de cima multiplica por ele mesmo, e o de baixo também. Cada um cuida de si.',
         `(${p}/${q})² = (${p} × ${p}) / (${q} × ${q}) = ${p * p}/${q * q}${g > 1 ? ` = ${p * p / g}/${q * q / g}` : ''}.`,
         `Em decimal: ${p * p}/${q * q} = ${f(v)}.`,
         'Conferindo o tamanho: fração menor que 1, ao quadrado, encolhe ainda mais.'],
        'Eleve o numerador e o denominador, cada um ao quadrado.',
        [[(p * 2) / q, 'Dobrou só o de cima. Os dois, cima e baixo, vão ao quadrado.'],
         [p / (q * q), 'Elevou só o denominador. O numerador também se multiplica por ele mesmo.']],
        0.01, 0.001); }
    case 7: { const a = ri(r, 2, 9);
      return E(`Quanto é (−${a})²?`, a * a, '',
        ['O sinal de menos está dentro dos parênteses, então ele também entra na multiplicação.',
         `(−${a})² = (−${a}) × (−${a}).`,
         `Menos vezes menos dá mais: (−${a}) × (−${a}) = ${a * a}.`,
         `Cuidado com o primo dele: −${a}² (sem parênteses) seria −${a * a}. Os parênteses mudam tudo.`],
        'Menos vezes menos = mais.',
        [[-(a * a), 'Deu negativo. Com parênteses, o menos multiplica por ele mesmo: menos × menos = mais.']],
        0.005, 0.01); }
    case 8: { const a = ri(r, 10, 60, 5);
      return E(`Uma chapa quadrada tem ${a} mm de lado. Qual é a área dela, em mm²?`, a * a, 'mm²',
        ['Mesma placa de antes, régua menor: fileiras de quadradinhos de 1 mm.',
         `São ${a} fileiras de ${a} quadradinhos.`,
         `Área = ${a} × ${a} = ${f(a * a)} mm².`,
         `Conferindo: em cm² seriam ${f(a * a / 100)} cm², porque cada cm² leva 100 mm².`],
        'Área do quadrado = lado × lado.',
        [[a * 2, 'Dobrou o lado. Área é lado vezes lado.']],
        0.005, 0.1, { mm2: 1 }); }
    default: { const base = pick(r, [2, 3]); const n = base === 2 ? ri(r, 3, 7) : ri(r, 3, 5);
      let steps = [`${base}^${n} é o ${base} multiplicado por ele mesmo ${n} vezes. Vamos um passo de cada vez, como subir degraus.`];
      let acc = base; const parts = [String(base)];
      for (let k = 2; k <= n; k++) { acc *= base; parts.push(String(acc)); }
      steps.push(`Degrau a degrau: ${parts.join(' → ')}.`);
      steps.push(`Resultado: ${base}^${n} = ${acc}.`);
      steps.push(`Conferindo o tamanho: cada degrau multiplica por ${base}, então o número cresce depressa — ${acc} faz sentido.`);
      return E(`Quanto é ${base}^${n}?`, acc, '', steps,
        `Multiplique por ${base}, ${n} vezes no total, sem pular degrau.`,
        [[base * n, 'Fez base × expoente. Potência é multiplicação repetida, não um produto só.'],
         [n ** base, 'Trocou base e expoente de lugar. Quem se repete é a base, o número de baixo.']],
        0.005, 0.01); }
  }
}

/* ================= 18 · raiz quadrada e cúbica ================= */
function g18(r, i) {
  switch (i) {
    case 0: { const a = ri(r, 3, 15);
      return E(`Quanto é √${a * a}?`, a, '',
        ['A raiz quadrada é a pergunta ao contrário do quadrado: "que número, multiplicado por ele mesmo, dá isto?"',
         `Procuramos um número que vezes ele mesmo dê ${a * a}.`,
         `${a} × ${a} = ${a * a}. Então √${a * a} = ${a}.`,
         'Conferindo: elevar a resposta ao quadrado tem de devolver o número da pergunta.'],
        'Pense: quem vezes ele mesmo dá esse número?',
        [[(a * a) / 2, 'Dividiu por 2. Raiz não é metade: é desfazer o quadrado.'],
         [a * a * a * a, 'Elevou ao quadrado em vez de desfazer. A raiz anda para trás.']],
        0.005, 0.01); }
    case 1: { const a = ri(r, 4, 20);
      return E(`Uma placa quadrada tem área de ${a * a} cm². Quantos cm tem cada lado?`, a, 'cm',
        ['Sabemos quantos quadradinhos cabem na placa e queremos o lado: é desfazer a área do quadrado, ou seja, tirar a raiz.',
         `Lado = √${a * a}.`,
         `Como ${a} × ${a} = ${a * a}, o lado é ${a} cm.`,
         `Conferindo: uma placa de ${a} cm de lado tem mesmo ${a * a} cm² de área.`],
        'Lado do quadrado = raiz da área.',
        [[(a * a) / 4, 'Dividiu a área por 4 (pensou no perímetro). O lado é a raiz da área.'],
         [(a * a) / 2, 'Tirou a metade. Raiz quadrada não é metade.']],
        0.005, 0.01); }
    case 2: { const a = ri(r, 2, 10);
      return E(`Quanto é ∛${a ** 3}? (raiz cúbica)`, a, '',
        ['A raiz cúbica desfaz o cubo: "que número, vezes ele mesmo três vezes, dá isto?"',
         `Procuramos um número com o cubo igual a ${a ** 3}.`,
         `${a} × ${a} × ${a} = ${a ** 3}. Então ∛${a ** 3} = ${a}.`,
         'Conferindo: elevar a resposta ao cubo devolve o número da pergunta.'],
        'Quem, ao cubo, dá esse número?',
        [[(a ** 3) / 3, 'Dividiu por 3. Raiz cúbica não é terça parte: é desfazer o cubo.']],
        0.005, 0.01); }
    case 3: { const a = ri(r, 3, 12);
      return E(`Uma caixa cúbica tem volume de ${a ** 3} cm³. Quantos cm tem cada aresta?`, a, 'cm',
        ['Sabemos quantos cubinhos cabem na caixa e queremos a aresta: desfazer o cubo, tirar a raiz cúbica.',
         `Aresta = ∛${a ** 3}.`,
         `Como ${a} × ${a} × ${a} = ${a ** 3}, a aresta é ${a} cm.`,
         `Conferindo: caixa de ${a} cm de aresta leva mesmo ${a ** 3} cm³.`],
        'Aresta do cubo = raiz cúbica do volume.',
        [[Math.round(Math.sqrt(a ** 3)), 'Tirou a raiz quadrada. Volume pede raiz cúbica: são três dimensões.']],
        0.005, 0.01); }
    case 4: { const a = pick(r, [0.5, 1.5, 2.5, 0.2, 0.3, 0.9]); const v = a * a;
      return E(`Quanto é √${f(v)}?`, a, '',
        ['Número com vírgula também pode ser quadrado de outro número com vírgula.',
         `Procuramos quem vezes ele mesmo dá ${f(v)}.`,
         `${f(a)} × ${f(a)} = ${f(v)}. Então √${f(v)} = ${f(a)}.`,
         'Conferindo: quadrado da resposta = número da pergunta.'],
        'Pense no número com vírgula que, ao quadrado, dá isto.',
        [[v / 2, 'Tirou a metade. Raiz desfaz o quadrado, não divide por 2.']],
        0.01, 0.001); }
    case 5: { const n = pick(r, [10, 20, 30, 40, 50, 60, 70, 80, 90, 120, 150, 200]);
      const lo = Math.floor(Math.sqrt(n)), hi = lo + 1;
      return E(`Estime √${n} (aproximado, com uma casa decimal chega).`, Math.sqrt(n), '',
        ['Nem todo número é quadrado perfeito. Aí a raiz cai entre dois inteiros, e estimamos onde, como quem estima uma medida entre dois riscos da régua.',
         `Enquadrando: ${lo}² = ${lo * lo} e ${hi}² = ${hi * hi}. Como ${n} está entre ${lo * lo} e ${hi * hi}, √${n} está entre ${lo} e ${hi}.`,
         `Tentando e conferindo ao quadrado, chega-se a √${n} ≈ ${f(Math.sqrt(n), 2)}.`,
         `Conferindo: ${f(Math.sqrt(n), 2)}² ≈ ${f((Math.round(Math.sqrt(n) * 100) / 100) ** 2, 1)}, perto de ${n}. Estimativa boa é assim: perto, não exata.`],
        `Entre ${lo} e ${hi}: tente um valor, eleve ao quadrado e ajuste.`,
        [[n / 2, 'Tirou a metade. A raiz de um número grande é bem menor que a metade dele.'],
         [lo, 'Parou no inteiro de baixo. A raiz cai entre os dois inteiros: estime a casa decimal.']],
        0.02, 0.15); }
    case 6: { const [p, q] = pick(r, [[3, 4], [1, 2], [2, 3], [4, 5], [5, 8]]); const v = p / q;
      return E(`Quanto é √(${p * p}/${q * q})? (pode responder em decimal)`, v, '',
        ['Raiz de fração: tire a raiz do de cima e a do de baixo, cada uma por si.',
         `√${p * p} = ${p} e √${q * q} = ${q}.`,
         `Então √(${p * p}/${q * q}) = ${p}/${q} = ${f(v)}.`,
         `Conferindo: (${p}/${q})² = ${p * p}/${q * q}. Bate.`],
        'Raiz do numerador sobre raiz do denominador.',
        [[(p * p) / q, 'Tirou a raiz só do denominador. Os dois lados pedem raiz.'],
         [p / (q * q), 'Tirou a raiz só do numerador. O denominador também.']],
        0.01, 0.001); }
    case 7: { const [a, b, c] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
      return E(`Um reforço diagonal fecha um triângulo retângulo de lados ${a} cm e ${b} cm. A diagonal mede √(${a}² + ${b}²). Quantos cm são?`, c, 'cm',
        ['A diagonal é a hipotenusa: o lado comprido do triângulo retângulo. A conta dela junta os quadrados dos dois lados curtos e tira a raiz — é o teorema de Pitágoras, que a folha 31 vai abrir com calma.',
         `Quadrados: ${a}² = ${a * a} e ${b}² = ${b * b}. Somando: ${a * a} + ${b * b} = ${a * a + b * b}.`,
         `Raiz: √${a * a + b * b} = ${c} cm, porque ${c} × ${c} = ${c * c}.`,
         `Conferindo o tamanho: a diagonal (${c} cm) é maior que cada lado curto, mas menor que a soma deles (${a + b} cm). Faz sentido.`],
        'Some os quadrados e tire a raiz do total.',
        [[a + b, 'Somou os lados. A diagonal é a raiz da soma dos quadrados, não a soma dos lados.'],
         [Math.sqrt(a + b), 'Tirou a raiz da soma dos lados. Primeiro eleve cada lado ao quadrado, depois some, depois a raiz.']],
        0.005, 0.01); }
    case 8: { const a = pick(r, [15, 20, 25, 30]);
      return E(`Um tanque cúbico de treino tem volume de ${f(a ** 3)} cm³. Quantos cm tem cada aresta?`, a, 'cm',
        ['Volume grande, mesma ideia: a aresta é a raiz cúbica do volume.',
         `Aresta = ∛${f(a ** 3)}.`,
         `Como ${a} × ${a} × ${a} = ${f(a ** 3)}, a aresta é ${a} cm.`,
         'Conferindo: cubo da resposta = volume da pergunta.'],
        'Quem, ao cubo, dá esse volume?',
        [[Math.round(Math.sqrt(a ** 3)), 'Tirou a raiz quadrada. Para volume é raiz cúbica.']],
        0.005, 0.05); }
    default: { const n = pick(r, [300, 500, 600, 700, 800]);
      const lo = Math.floor(Math.sqrt(n)), hi = lo + 1;
      return E(`Uma placa quadrada tem ${n} cm² de área. Estime o lado dela, em cm (aproximado).`, Math.sqrt(n), 'cm',
        ['O lado é a raiz da área. Como a área não é quadrado perfeito, o lado cai entre dois inteiros e estimamos.',
         `Enquadrando: ${lo}² = ${lo * lo} e ${hi}² = ${hi * hi}. O lado está entre ${lo} cm e ${hi} cm.`,
         `Tentando e conferindo: lado ≈ ${f(Math.sqrt(n), 1)} cm.`,
         `Conferindo: ${f(Math.sqrt(n), 1)}² ≈ ${f((Math.round(Math.sqrt(n) * 10) / 10) ** 2, 0)}, perto dos ${n} cm². Para cortar chapa, depois mede-se de verdade; a estimativa serve para não errar feio.`],
        `Lado = √${n}, entre ${lo} e ${hi}.`,
        [[n / 4, 'Dividiu a área por 4. O lado é a raiz da área.'],
         [lo, 'Parou no inteiro de baixo. Estime também a casa decimal.']],
        0.02, 0.3); }
  }
}

/* ================= 19 · notação científica e prefixos ================= */
function g19(r, i) {
  switch (i) {
    case 0: { const k = pick(r, [1, 2.2, 4.7, 10, 22, 47, 100]);
      return E(`Um resistor é de ${f(k)} kΩ (quilo-ohms). Quantos ohms (Ω) são?`, k * 1000, 'Ω',
        ['Prefixo é um apelido para um número grande ou pequeno. "Quilo" quer dizer mil: 1 kΩ é um pacote de 1 000 Ω.',
         `${f(k)} kΩ são ${f(k)} pacotes de mil: ${f(k)} × 1 000 = ${f(k * 1000)} Ω.`,
         'Na prática: a vírgula anda três casas para a direita.',
         `Conferindo: ${f(k * 1000)} Ω ÷ 1 000 = ${f(k)} kΩ.`],
        'Quilo = mil. Multiplique por 1 000.',
        [[k * 100, 'Multiplicou por 100. Quilo é mil: três zeros, não dois.'],
         [k / 1000, 'Dividiu. De kΩ para Ω o número cresce.']],
        0.005, 1, { ohm: 1, ohms: 1 }); }
    case 1: { const ma = ri(r, 50, 950, 50);
      return E(`Uma lâmpada consome ${ma} mA (miliampères). Quantos ampères (A) são?`, ma / 1000, 'A',
        ['"Mili" quer dizer milésimo: 1 mA é uma fatiazinha de ampère, cortada em mil. Juntar as fatias de volta dá um número pequeno, com vírgula.',
         `${ma} mA = ${ma} ÷ 1 000 = ${f(ma / 1000)} A.`,
         'Na prática: a vírgula anda três casas para a esquerda.',
         `Conferindo: ${f(ma / 1000)} A × 1 000 = ${ma} mA.`],
        'Mili = milésimo. Divida por 1 000.',
        [[ma / 100, 'Dividiu por 100. Mili é milésimo: divida por 1 000, três casas.'],
         [ma * 1000, 'Multiplicou. Em ampères o número encolhe: a unidade é maior.']],
        0.005, 0.001); }
    case 2: { const a = pick(r, [0.05, 0.1, 0.25, 0.5, 0.75, 1.5, 2]);
      return E(`Uma corrente de ${f(a)} A, quantos miliampères (mA) são?`, a * 1000, 'mA',
        ['Cortar o ampère em fatias de milésimo: cada ampère vira 1 000 mA, e o número cresce.',
         `${f(a)} × 1 000 = ${f(a * 1000)} mA.`,
         'A vírgula anda três casas para a direita.',
         `Conferindo: ${f(a * 1000)} mA ÷ 1 000 = ${f(a)} A.`],
        'A → mA: multiplique por 1 000.',
        [[a * 100, 'Multiplicou por 100. São três casas: ×1 000.']],
        0.005, 0.5); }
    case 3: { const mhz = pick(r, [1, 5, 10, 25, 118, 121.5]);
      return E(`Um rádio trabalha em ${f(mhz)} MHz (megahertz). Quantos quilohertz (kHz) são?`, mhz * 1000, 'kHz',
        ['A escada dos prefixos sobe de mil em mil: mili, unidade, quilo, mega. Descer um degrau (mega → quilo) multiplica por 1 000.',
         `${f(mhz)} MHz × 1 000 = ${f(mhz * 1000)} kHz.`,
         `Conferindo: ${f(mhz * 1000)} kHz ÷ 1 000 = ${f(mhz)} MHz.`,
         'Guarde a escada: cada degrau vale mil. É só contar degraus.'],
        'Mega → quilo: um degrau, ×1 000.',
        [[mhz * 100, 'Multiplicou por 100. Cada degrau da escada vale 1 000.']],
        0.005, 1); }
    case 4: { const khz = ri(r, 1000, 10000, 500);
      return E(`Uma frequência de ${f(khz)} kHz, quantos megahertz (MHz) são?`, khz / 1000, 'MHz',
        ['Subir um degrau da escada (quilo → mega) divide por 1 000: a unidade fica maior, o número encolhe.',
         `${f(khz)} ÷ 1 000 = ${f(khz / 1000)} MHz.`,
         `Conferindo: ${f(khz / 1000)} MHz × 1 000 = ${f(khz)} kHz.`,
         'Mesma escada de sempre: degrau para cima, divide por mil.'],
        'kHz → MHz: divida por 1 000.',
        [[khz / 100, 'Dividiu por 100. O degrau vale 1 000.']],
        0.005, 0.01); }
    case 5: { const c = pick(r, [1.2, 2.5, 3.2, 4.7, 5, 7.5, 9]); const n = ri(r, 3, 6);
      return E(`Escreva por extenso: ${f(c)} × 10^${n} = quanto?`, c * 10 ** n, '',
        ['Notação científica é uma maneira curta de escrever número grande: um número pequeno vezes uma potência de 10, que diz quantas casas a vírgula anda.',
         `10^${n} faz a vírgula andar ${n} casas para a direita.`,
         `${f(c)} com a vírgula andando ${n} casas vira ${f(c * 10 ** n)}.`,
         `Conferindo: ${f(c * 10 ** n)} tem a vírgula ${n} casas à direita da posição em ${f(c)}. Bate.`],
        `Ande a vírgula ${n} casas para a direita.`,
        [[c * 10 * n, 'Multiplicou por 10×expoente. O expoente conta casas da vírgula, não é um fator.'],
         [c * 10 ** (n - 1), 'Andou uma casa a menos. Conte as casas com o dedo.']],
        0.005, 0.1); }
    case 6: { const c = pick(r, [1.5, 2.4, 3.6, 4.8, 6.5, 8.2]); const n = ri(r, 3, 5); const v = c * 10 ** n;
      return E(`Complete a notação científica: ${f(v)} = ? × 10^${n}. Digite só o número que falta.`, c, '',
        ['É o caminho de volta: encolher o número grande até ele ficar entre 1 e 10, e o expoente guarda quantas casas a vírgula andou.',
         `Andando a vírgula de ${f(v)} para a esquerda, ${n} casas, chegamos a ${f(c)}.`,
         `Então ${f(v)} = ${f(c)} × 10^${n}, e o número que falta é ${f(c)}.`,
         `Conferindo: ${f(c)} × 10^${n} = ${f(v)}. Bate.`],
        `Ande a vírgula ${n} casas para a esquerda.`,
        [[c * 10, 'Andou uma casa a menos: o número da frente tem de ficar entre 1 e 10.'],
         [c / 10, 'Andou uma casa a mais. Entre 1 e 10, nem mais nem menos.']],
        0.005, 0.01); }
    case 7: { const uf = pick(r, [100, 470, 1000, 2200, 4700, 10000]);
      return E(`Um capacitor é de ${f(uf)} µF (microfarads). Quantos milifarads (mF) são?`, uf / 1000, 'mF',
        ['"Micro" é um degrau abaixo de "mili" na escada: 1 mF leva 1 000 µF. Subir esse degrau divide por 1 000.',
         `${f(uf)} ÷ 1 000 = ${f(uf / 1000)} mF.`,
         `Conferindo: ${f(uf / 1000)} mF × 1 000 = ${f(uf)} µF.`,
         'Escada completa: micro → mili → unidade → quilo → mega, sempre de mil em mil.'],
        'µF → mF: divida por 1 000.',
        [[uf / 100, 'Dividiu por 100. O degrau micro→mili também vale 1 000.']],
        0.005, 0.001); }
    case 8: { const kw = pick(r, [1.5, 2, 5, 10, 25, 50, 100]);
      return E(`Um gerador entrega ${f(kw)} kW (quilowatts). Quantos watts (W) são?`, kw * 1000, 'W',
        ['Quilo é mil, seja ohm, watt ou metro: o apelido é o mesmo.',
         `${f(kw)} × 1 000 = ${f(kw * 1000)} W.`,
         `Conferindo: ${f(kw * 1000)} W ÷ 1 000 = ${f(kw)} kW.`,
         'Repare como a folha inteira é um gesto só: contar degraus de mil.'],
        'kW → W: multiplique por 1 000.',
        [[kw * 100, 'Multiplicou por 100. Quilo é mil.']],
        0.005, 1); }
    default: { const c = pick(r, [2, 5, 10, 25, 50]);
      return E(`Uma corrente escrita como ${c} × 10⁻³ A, quantos miliampères (mA) são?`, c, 'mA',
        ['Expoente negativo anda a vírgula para o outro lado: 10⁻³ é um milésimo, o mesmo "mili" de antes, só que escrito de outro jeito.',
         `${c} × 10⁻³ A = ${c} milésimos de ampère.`,
         `E milésimo de ampère é exatamente o miliampère: ${c} mA.`,
         'Guarde a tradução: 10⁻³ = mili, 10³ = quilo, 10⁶ = mega. Notação científica e prefixo são a mesma ideia com duas roupas.'],
        '10⁻³ A é o miliampère.',
        [[c / 1000, 'Dividiu outra vez. O 10⁻³ já é o mili: o número em mA é o próprio coeficiente.'],
         [c * 1000, 'Multiplicou por mil. Em mA o valor é o coeficiente, sem mexer.']],
        0.005, 0.01); }
  }
}

/* ================= 20 · expressões algébricas e parênteses ================= */
function g20(r, i) {
  switch (i) {
    case 0: { const a = ri(r, 2, 9), x = ri(r, 2, 12), b = ri(r, 1, 20);
      return E(`Na folha de carga aparece a expressão ${a}x + ${b} (em lb), onde x é o peso de cada caixa. Se x = ${x}, quanto vale a expressão?`, a * x + b, 'lb',
        ['A letra x é uma caixa fechada com um número dentro. A conta só começa quando abrimos a caixa e pomos o número no lugar da letra.',
         `Substituindo x = ${x}: ${a} × ${x} + ${b}. Repare: "${a}x" quer dizer "${a} vezes x", o sinal de vezes está escondido.`,
         `Primeiro a multiplicação: ${a} × ${x} = ${a * x}. Depois a soma: ${a * x} + ${b} = ${a * x + b} lb.`,
         'Ordem da casa: multiplicação e divisão antes de soma e subtração. Sempre.'],
        'Ponha o número no lugar do x; multiplique antes de somar.',
        [[a + x + b, 'Somou tudo. O ' + a + 'x é ' + a + ' vezes x, não ' + a + ' mais x.'],
         [(a + b) * x, 'Somou antes de multiplicar. A multiplicação tem prioridade.']],
        0.005, 0.01); }
    case 1: { const a = ri(r, 2, 6), x = ri(r, 2, 12), b = ri(r, 1, 10);
      return E(`Quanto vale ${a}(x + ${b}) quando x = ${x}?`, a * (x + b), '',
        ['Os parênteses são uma cerca: o que está dentro resolve-se primeiro, antes de qualquer coisa de fora.',
         `Dentro da cerca: x + ${b} = ${x} + ${b} = ${x + b}.`,
         `Fora da cerca, o ${a} multiplica o resultado inteiro: ${a} × ${x + b} = ${a * (x + b)}.`,
         `Conferindo pelo outro caminho: ${a}x + ${a * b} = ${a * x} + ${a * b} = ${a * (x + b)}. Mesmo resultado.`],
        'Parênteses primeiro, depois multiplique.',
        [[a * x + b, 'Ignorou a cerca: multiplicou só o x. O ' + a + ' multiplica tudo o que está dentro dos parênteses.'],
         [a + x + b, 'Somou tudo. O número encostado nos parênteses está multiplicando.']],
        0.005, 0.01); }
    case 2: { const a = ri(r, 2, 20), b = ri(r, 2, 9), x = ri(r, 2, 12);
      return E(`Quanto vale ${a} + ${b}x quando x = ${x}?`, a + b * x, '',
        ['Sem parênteses, quem manda é a ordem das operações: multiplicação antes de soma, mesmo que a soma apareça primeiro na fila.',
         `Substituindo: ${a} + ${b} × ${x}.`,
         `Multiplicação primeiro: ${b} × ${x} = ${b * x}. Depois: ${a} + ${b * x} = ${a + b * x}.`,
         'É como numa receita: há passos que vêm antes, mesmo escritos depois.'],
        'Multiplique antes de somar.',
        [[(a + b) * x, 'Fez da esquerda para a direita, somando primeiro. A multiplicação passa à frente.']],
        0.005, 0.01); }
    case 3: { const x = ri(r, 2, 9), b = ri(r, 1, 30);
      return E(`Quanto vale x² + ${b} quando x = ${x}?`, x * x + b, '',
        ['Primeiro abrir a caixa da letra, depois respeitar a ordem: potência antes de soma.',
         `Substituindo: ${x}² + ${b}.`,
         `Potência: ${x}² = ${x} × ${x} = ${x * x}. Soma: ${x * x} + ${b} = ${x * x + b}.`,
         'Ordem completa da casa: parênteses, potências, multiplicação/divisão, soma/subtração.'],
        'Potência antes de soma.',
        [[(x + b) ** 2, 'Somou antes de elevar ao quadrado. A potência só alcança o x.'],
         [x * 2 + b, 'Fez x × 2. x² é x vezes x.']],
        0.005, 0.01); }
    case 4: { const a = ri(r, 2, 6), x = ri(r, 2, 15), y = ri(r, 2, 15);
      return E(`O consumo de um trecho é (x + y) × ${a} litros, com x = ${x} e y = ${y}. Quantos litros são?`, (x + y) * a, 'L',
        ['Duas caixas para abrir, x e y, e uma cerca (os parênteses) para resolver primeiro.',
         `Dentro da cerca: ${x} + ${y} = ${x + y}.`,
         `Fora: ${x + y} × ${a} = ${(x + y) * a} L.`,
         'Conferindo o tamanho: somar primeiro e multiplicar depois dá mais que multiplicar um só — e é isso que a cerca manda.'],
        'Parênteses primeiro.',
        [[x + y * a, 'Multiplicou só o y. A cerca manda somar x + y antes de multiplicar.']],
        0.005, 0.01); }
    case 5: { const a = ri(r, 3, 9), b = ri(r, 2, 4), x = ri(r, 8, 15), y = ri(r, 1, 5); // ax > by sempre: resposta positiva
      return E(`Quanto vale ${a}x − ${b}y quando x = ${x} e y = ${y}?`, a * x - b * y, '',
        ['Cada letra abre a sua caixa, cada multiplicação resolve-se, e só no fim a subtração.',
         `Substituindo: ${a} × ${x} − ${b} × ${y}.`,
         `Multiplicações: ${a} × ${x} = ${a * x} e ${b} × ${y} = ${b * y}.`,
         `Subtração: ${a * x} − ${b * y} = ${a * x - b * y}.`],
        'Multiplicações primeiro, subtração no fim.',
        [[(a - b) * (x - y), 'Misturou as letras. Cada termo resolve-se sozinho: ax de um lado, by do outro.'],
         [a * x - b - y, 'Esqueceu que ' + b + 'y é ' + b + ' vezes y.']],
        0.005, 0.01); }
    case 6: { const a = ri(r, 10, 60, 2), b = ri(r, 10, 60, 2);
      return E(`Duas medições de folga deram ${a} e ${b} (em milésimos). A média é (${a} + ${b}) / 2. Quanto vale?`, (a + b) / 2, '',
        ['Média é repartir igual: juntar tudo e dividir pelo número de medições. Os parênteses garantem que a soma vem antes da divisão.',
         `Soma: ${a} + ${b} = ${a + b}.`,
         `Repartindo por 2: ${a + b} ÷ 2 = ${(a + b) / 2}.`,
         `Conferindo: a média (${(a + b) / 2}) fica entre as duas medições, como deve ser.`],
        'Some primeiro (parênteses), divida depois.',
        [[a + b / 2, 'Dividiu só a segunda medição. A cerca manda somar tudo antes de repartir.']],
        0.005, 0.01); }
    case 7: { const a = ri(r, 2, 8), b = ri(r, 1, 8), x = b + ri(r, 2, 12);
      return E(`Quanto vale ${a}(x − ${b}) quando x = ${x}?`, a * (x - b), '',
        ['Cerca primeiro, como sempre: dentro dos parênteses resolve-se antes de multiplicar.',
         `Dentro: ${x} − ${b} = ${x - b}.`,
         `Fora: ${a} × ${x - b} = ${a * (x - b)}.`,
         `Conferindo pelo outro caminho: ${a}x − ${a * b} = ${a * x} − ${a * b} = ${a * (x - b)}.`],
        'Parênteses primeiro.',
        [[a * x - b, 'Multiplicou só o x e subtraiu o ' + b + ' uma vez. O ' + a + ' alcança tudo dentro da cerca.']],
        0.005, 0.01); }
    case 8: { const x = ri(r, 2, 6), a = ri(r, 2, 6), b = ri(r, 1, 15);
      return E(`Quanto vale x² + ${a}x + ${b} quando x = ${x}?`, x * x + a * x + b, '',
        ['Três pedaços para resolver, na ordem da casa: potência, multiplicação, somas.',
         `Substituindo x = ${x}: ${x}² + ${a} × ${x} + ${b}.`,
         `Potência e multiplicação: ${x}² = ${x * x} e ${a} × ${x} = ${a * x}.`,
         `Somando tudo: ${x * x} + ${a * x} + ${b} = ${x * x + a * x + b}.`],
        'Potência, depois multiplicação, depois somas.',
        [[(x + a + b) ** 2, 'Somou tudo e elevou ao quadrado. Cada pedaço resolve-se no seu lugar.'],
         [x * 2 + a * x + b, 'Fez x × 2 no lugar de x².']],
        0.005, 0.01); }
    default: { let a, x, c, res, b, guard = 0;
      do { a = ri(r, 2, 4); x = ri(r, 2, 8); c = ri(r, 2, 5); res = ri(r, 5, 15); b = c * res - a * x; } while (b <= 0 && guard++ < 50);
      if (b <= 0) { a = 2; x = 3; c = 2; res = 10; b = c * res - a * x; }
      return E(`Quanto vale (${a}x + ${b}) / ${c} quando x = ${x}?`, res, '',
        ['A barra de fração também é uma cerca: tudo o que está em cima resolve-se antes de dividir.',
         `Em cima: ${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}.`,
         `Dividindo: ${a * x + b} ÷ ${c} = ${res}.`,
         `Conferindo ao contrário: ${res} × ${c} = ${a * x + b}, o valor de cima. Bate.`],
        'Resolva o de cima inteiro, depois divida.',
        [[a * x + b / c, 'Dividiu só o último termo. A barra divide tudo o que está em cima.']],
        0.005, 0.01); }
  }
}

/* ================= 21 · equação linear ================= */
function g21(r, i) {
  switch (i) {
    case 0: { const x = ri(r, 3, 40), a = ri(r, 2, 30);
      return E(`Resolva: x + ${a} = ${x + a}. Quanto vale x?`, x, '',
        ['Uma equação é uma balança equilibrada: o que está de um lado pesa o mesmo que o outro. Para deixar o x sozinho, tiramos o mesmo peso dos dois pratos.',
         `O x tem um +${a} colado. Desfazemos tirando ${a} dos dois lados: x + ${a} − ${a} = ${x + a} − ${a}.`,
         `Sobra x = ${x}.`,
         `Conferindo na balança: ${x} + ${a} = ${x + a}. Equilibrada.`],
        'Desfaça o +a tirando a dos dois lados.',
        [[x + a + a, 'Somou em vez de tirar. Para desfazer um +a, subtrai-se a.']],
        0.005, 0.01); }
    case 1: { const x = ri(r, 10, 60), a = ri(r, 2, 9);
      return E(`Resolva: x − ${a} = ${x - a}. Quanto vale x?`, x, '',
        ['Mesma balança: o x perdeu ' + a + ' pelo caminho. Para repô-lo, somamos ' + a + ' aos dois pratos.',
         `x − ${a} + ${a} = ${x - a} + ${a}.`,
         `Sobra x = ${x}.`,
         `Conferindo: ${x} − ${a} = ${x - a}. Bate.`],
        'Desfaça o −a somando a dos dois lados.',
        [[x - a - a, 'Subtraiu outra vez. Para desfazer um −a, soma-se a.']],
        0.005, 0.01); }
    case 2: { const x = ri(r, 2, 15), a = ri(r, 2, 9);
      return E(`Resolva: ${a}x = ${a * x}. Quanto vale x?`, x, '',
        [`"${a}x" são ${a} caixas iguais pesando juntas ${a * x}. Cada caixa pesa o total repartido por ${a}.`,
         `Repartindo: dividimos os dois lados por ${a}: x = ${a * x} ÷ ${a}.`,
         `E o x fica sozinho: x = ${x}.`,
         `Conferindo: ${a} × ${x} = ${a * x}. Bate.`],
        'Desfaça a multiplicação dividindo.',
        [[a * x - a, 'Subtraiu o coeficiente. ' + a + 'x desfaz-se dividindo por ' + a + ', não subtraindo.'],
         [a * x * a, 'Multiplicou outra vez. O caminho de volta da multiplicação é a divisão.']],
        0.005, 0.01); }
    case 3: { const x0 = ri(r, 2, 15), a = ri(r, 2, 9); const x = x0 * a;
      return E(`Resolva: x / ${a} = ${x0}. Quanto vale x?`, x, '',
        [`O x foi repartido em ${a} partes iguais e cada parte vale ${x0}. O inteiro é as ${a} partes juntas outra vez.`,
         `Multiplicamos os dois lados por ${a}: x = ${x0} × ${a}.`,
         `E o x fica sozinho: x = ${x}.`,
         `Conferindo: ${x} ÷ ${a} = ${x0}. Bate.`],
        'Desfaça a divisão multiplicando.',
        [[x0 / a, 'Dividiu outra vez. Para desfazer uma divisão, multiplica-se.']],
        0.005, 0.01); }
    case 4: { const x = ri(r, 2, 15), a = ri(r, 2, 8), b = ri(r, 1, 20);
      return E(`Resolva: ${a}x + ${b} = ${a * x + b}. Quanto vale x?`, x, '',
        ['O x está vestido com duas peças: primeiro foi multiplicado por ' + a + ', depois somaram-lhe ' + b + '. Para o despir, tiramos as peças ao contrário: primeiro a última que entrou.',
         `Tirando o +${b} dos dois lados: ${a}x = ${a * x + b} − ${b} = ${a * x}.`,
         `Desfazendo a multiplicação: x = ${a * x} ÷ ${a} = ${x}.`,
         `Conferindo: ${a} × ${x} + ${b} = ${a * x + b}. Bate.`],
        'Primeiro desfaça a soma, depois a multiplicação.',
        [[(a * x + b) / a, 'Dividiu antes de tirar o +' + b + '. A ordem de desfazer é a contrária da de vestir.']],
        0.005, 0.01); }
    case 5: { const x = ri(r, 4, 15), a = ri(r, 2, 8), b = ri(r, 1, 15);
      return E(`Resolva: ${a}x − ${b} = ${a * x - b}. Quanto vale x?`, x, '',
        ['Mesma roupa, peça diferente: multiplicaram o x e depois tiraram-lhe ' + b + '. Desfazemos ao contrário.',
         `Repondo o ${b} nos dois lados: ${a}x = ${a * x - b} + ${b} = ${a * x}.`,
         `Desfazendo a multiplicação: x = ${a * x} ÷ ${a} = ${x}.`,
         `Conferindo: ${a} × ${x} − ${b} = ${a * x - b}. Bate.`],
        'Primeiro reponha o que foi tirado, depois divida.',
        [[(a * x - b) / a, 'Dividiu antes de repor o ' + b + '. Desfazer é ao contrário de vestir.']],
        0.005, 0.01); }
    case 6: { const x = ri(r, 2, 12), a = ri(r, 2, 6), b = ri(r, 1, 10);
      return E(`Resolva: ${a}(x + ${b}) = ${a * (x + b)}. Quanto vale x?`, x, '',
        ['Aqui o x está dentro de uma cerca, e a cerca inteira foi multiplicada. Desfazemos de fora para dentro.',
         `Dividindo os dois lados por ${a}: x + ${b} = ${a * (x + b)} ÷ ${a} = ${x + b}.`,
         `Tirando o +${b}: x = ${x + b} − ${b} = ${x}.`,
         `Conferindo: ${a} × (${x} + ${b}) = ${a} × ${x + b} = ${a * (x + b)}. Bate.`],
        'Primeiro divida pelo número de fora, depois tire o de dentro.',
        [[a * (x + b) - b, 'Tirou o ' + b + ' antes de dividir. De fora para dentro: primeiro o ×' + a + '.']],
        0.005, 0.01); }
    case 7: { const x = ri(r, 2, 12), a = ri(r, 5, 9), c = ri(r, 2, a - 2), b = ri(r, 1, 15);
      const d = (a - c) * x + b;
      return E(`Resolva: ${a}x + ${b} = ${c}x + ${d}. Quanto vale x?`, x, '',
        ['Agora há x nos dois pratos da balança. Primeiro juntamos todos os x de um lado só, tirando o mesmo dos dois pratos.',
         `Tirando ${c}x dos dois lados: ${a}x − ${c}x + ${b} = ${d}, ou seja, ${a - c}x + ${b} = ${d}.`,
         `Tirando o +${b}: ${a - c}x = ${d} − ${b} = ${(a - c) * x}. Dividindo: x = ${(a - c) * x} ÷ ${a - c} = ${x}.`,
         `Conferindo nos dois lados: ${a} × ${x} + ${b} = ${a * x + b} e ${c} × ${x} + ${d} = ${c * x + d}. Iguais.`],
        'Junte os x de um lado, os números do outro.',
        [[(d - b) / (a + c), 'Somou os coeficientes de x. Ao passar para o outro lado, o ' + c + 'x subtrai: fica (' + a + '−' + c + ')x.']],
        0.005, 0.01); }
    case 8: { const x = pick(r, [12.5, 20, 25.5, 30, 40.5, 50, 60.5, 80]); const used = ri(r, 10, 60, 5);
      return E(`Um tanque tinha x litros, gastou ${used} L no voo e sobraram ${f(x)} L. Escrevendo x − ${used} = ${f(x)}, quantos litros tinha no início?`, x + used, 'L',
        ['A equação conta a história do tanque: o que havia, menos o que gastou, é o que sobrou.',
         `Para recuperar o início, repomos o gasto: x = ${f(x)} + ${used}.`,
         `Logo, no início havia x = ${f(x + used)} L.`,
         `Conferindo a história: ${f(x + used)} − ${used} = ${f(x)} L sobrando. Bate.`],
        'Início = sobra + gasto.',
        [[x - used > 0 ? x - used : x + used + used, 'Subtraiu o gasto da sobra. O início é maior que a sobra: some o gasto.']],
        0.005, 0.05); }
    default: { const x = ri(r, 3, 12), a = ri(r, 2, 6), b = ri(r, 1, Math.min(10, a * x - 2)); // x da resposta positivo
      return E(`Resolva: (x + ${b}) / ${a} = ${x}. Quanto vale x?`, a * x - b, '',
        ['O x está dentro da cerca, e a cerca inteira foi dividida. Desfazemos de fora para dentro.',
         `Multiplicando os dois lados por ${a}: x + ${b} = ${x} × ${a} = ${a * x}.`,
         `Tirando o +${b}: x = ${a * x} − ${b} = ${a * x - b}.`,
         `Conferindo: (${a * x - b} + ${b}) ÷ ${a} = ${a * x} ÷ ${a} = ${x}. Bate.`],
        'Primeiro desfaça a divisão de fora, depois a soma de dentro.',
        [[a * x + b, 'Somou o ' + b + ' no fim em vez de tirar. Dentro da cerca era x + ' + b + ': para isolar, subtrai-se.']],
        0.005, 0.01); }
  }
}

/* ================= 22 · deixar a letra sozinha (isolar variável) ================= */
function g22(r, i) {
  const altM = { cm: 0.01 };
  switch (i) {
    case 0: { const F = ri(r, 20, 200, 10), d = pick(r, [0.2, 0.25, 0.4, 0.5]); const T = F * d;
      return E(`Torque: T = F × d. O aperto pede T = ${f(T)} N·m com uma chave de d = ${f(d)} m. Que força F perpendicular ao cabo, em newtons, a mão tem de fazer?`, F, 'N',
        ['A fórmula é uma gangorra de três lugares: T de um lado, F e d do outro. Queremos a letra F sozinha, para depois pôr os números.',
         'Como F está multiplicado por d, desfazemos dividindo os dois lados por d: F = T ÷ d. A letra ficou sozinha — isto é isolar a variável.',
         `Agora os números: F = ${f(T)} ÷ ${f(d)} = ${f(F)} N.`,
         `Conferindo: ${f(F)} N × ${f(d)} m = ${f(T)} N·m, o torque pedido. E a unidade fecha: N × m = N·m.`],
        'Isole primeiro: F = T ÷ d. Depois substitua.',
        [[T * d, 'Multiplicou T por d. Para isolar o F, divide-se: F = T ÷ d. Chave mais comprida pede menos força, não mais.']],
        0.01, 0.5); }
    case 1: { const d = pick(r, [0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), F = ri(r, 20, 150, 10); const T = F * d;
      return E(`Torque: T = F × d. Com força perpendicular de F = ${F} N, que comprimento de chave d, em metros, dá T = ${f(T)} N·m?`, d, 'm',
        ['Mesma gangorra, outra letra para isolar: agora é o d que fica sozinho.',
         'd está multiplicado por F, então dividimos os dois lados por F: d = T ÷ F.',
         `Números: d = ${f(T)} ÷ ${F} = ${f(d)} m (ou seja, ${f(d * 100)} cm).`,
         `Conferindo: ${F} N × ${f(d)} m = ${f(T)} N·m. Bate.`],
        'd = T ÷ F.',
        [[T * F, 'Multiplicou. Para isolar o d, divide-se o torque pela força.'],
         [F / T, 'Inverteu a divisão: é T ÷ F, torque por cima.']],
        0.01, 0.005, altM); }
    case 2: { const [V, I, R] = pick(r, [[28, 4, 7], [28, 2, 14], [24, 4, 6], [12, 2, 6], [28, 7, 4], [24, 2, 12], [12, 4, 3], [28, 1, 28], [14, 2, 7], [28, 0.5, 56]]);
      return E(`Eletricidade: V = I × R. Um circuito tem V = ${f(V)} V e R = ${R} Ω. Qual é a corrente I, em ampères?`, I, 'A',
        ['A fórmula de Ohm é a mesma gangorra: V de um lado, I e R do outro. Isolamos o I.',
         'I está multiplicado por R: dividimos os dois lados por R. Fica I = V ÷ R.',
         `Números: I = ${f(V)} ÷ ${R} = ${f(I)} A.`,
         `Conferindo: ${f(I)} A × ${R} Ω = ${f(V)} V. Bate.`],
        'I = V ÷ R.',
        [[V * R, 'Multiplicou V por R. Resistência maior tem de dar corrente menor: divide-se.']],
        0.01, 0.01); }
    case 3: { const [V, I, R] = pick(r, [[28, 4, 7], [28, 2, 14], [24, 4, 6], [12, 2, 6], [28, 7, 4], [24, 2, 12], [12, 4, 3], [14, 2, 7], [28, 0.5, 56], [12, 0.5, 24]]);
      return E(`Eletricidade: V = I × R. Com V = ${f(V)} V e corrente I = ${f(I)} A, qual é a resistência R, em ohms?`, R, 'Ω',
        ['Gangorra de Ohm outra vez, agora isolando o R.',
         'R está multiplicado por I: dividimos os dois lados por I. Fica R = V ÷ I.',
         `Números: R = ${f(V)} ÷ ${f(I)} = ${f(R)} Ω.`,
         `Conferindo: ${f(I)} A × ${f(R)} Ω = ${f(V)} V. Bate.`],
        'R = V ÷ I.',
        [[V * I, 'Multiplicou. Para isolar o R, divide-se V por I.'],
         [I / V, 'Inverteu: é V ÷ I, a tensão por cima.']],
        0.01, 0.05, { ohm: 1, ohms: 1 }); }
    case 4: { const P = pick(r, [100, 200, 500, 1000, 3000]), A = pick(r, [0.5, 2, 4]); const F = P * A;
      return E(`Pressão: P = F ÷ A. Um pistão de A = ${f(A)} in² recebe P = ${f(P)} psi. Que força F, em lb, ele faz?`, F, 'lb',
        ['Aqui a fórmula já nasce com divisão: P = F ÷ A. Para isolar o F, desfazemos a divisão multiplicando.',
         'Multiplicando os dois lados por A: F = P × A. O F ficou sozinho.',
         `Números: F = ${f(P)} × ${f(A)} = ${f(F)} lb.`,
         `Conferindo as unidades: psi é lb/in²; lb/in² × in² cancela o in² e sobra lb. A unidade fecha, bom sinal.`],
        'F = P × A.',
        [[P / A, 'Dividiu outra vez. O F estava dividido por A: para o libertar, multiplica-se.']],
        0.01, 1); }
    case 5: { const A = pick(r, [0.5, 2, 4, 5]), P = pick(r, [100, 250, 500, 1000, 1500]); const F = P * A;
      return E(`Pressão: P = F ÷ A. Para fazer F = ${f(F)} lb de força com P = ${f(P)} psi, que área de pistão A, em in², é precisa?`, A, 'in²',
        ['Isolar o A pede dois gestos: ele está em baixo na fração, e queremos trazê-lo para cima, sozinho.',
         'Primeiro multiplicamos os dois lados por A: P × A = F. Depois dividimos os dois lados por P: A = F ÷ P.',
         `Números: A = ${f(F)} ÷ ${f(P)} = ${f(A)} in².`,
         `Conferindo: ${f(F)} lb ÷ ${f(A)} in² = ${f(P)} psi. Bate.`],
        'A = F ÷ P.',
        [[P / F, 'Inverteu a fração: é F ÷ P, força por cima.'],
         [F * P, 'Multiplicou. Área maior com a mesma pressão faz mais força; para achar a área, divide-se.']],
        0.01, 0.01, { in2: 1 }); }
    case 6: { const v = ri(r, 60, 240, 20), t = pick(r, [0.5, 1.5, 2, 2.5, 3]); const d = v * t;
      return E(`Velocidade: v = d ÷ t. Um voo de ${f(d)} km a ${v} km/h demora quantas horas (t)?`, t, 'h',
        ['A fórmula da velocidade é outra gangorra: v = d ÷ t. Queremos o t sozinho.',
         'Multiplicamos os dois lados por t: v × t = d. Depois dividimos por v: t = d ÷ v.',
         `Números: t = ${f(d)} ÷ ${v} = ${f(t)} h.`,
         `Conferindo: em ${f(t)} h a ${v} km/h percorrem-se ${v} × ${f(t)} = ${f(d)} km. Bate.`],
        't = d ÷ v.',
        [[d * v, 'Multiplicou distância por velocidade. Tempo é distância a dividir pela velocidade.'],
         [v / d, 'Inverteu: é d ÷ v, distância por cima.']],
        0.01, 0.01, { min: 1 / 60 }); }
    case 7: { const v = ri(r, 60, 240, 20), t = pick(r, [0.5, 1.5, 2, 3]); const d = v * t;
      return E(`Velocidade: v = d ÷ t. A ${v} km/h durante ${f(t)} h, que distância d, em km, se percorre?`, d, 'km',
        ['Isolando o d: ele está dividido por t, então multiplicamos os dois lados por t.',
         'Fica d = v × t. A letra d sozinha, pronta para os números.',
         `Números: d = ${v} × ${f(t)} = ${f(d)} km.`,
         `Conferindo as unidades: km/h × h cancela o h e sobra km. Fecha.`],
        'd = v × t.',
        [[v / t, 'Dividiu. Distância é velocidade vezes tempo: mais tempo, mais caminho.']],
        0.01, 0.5); }
    case 8: { const W = ri(r, 20, 200, 10), arm = ri(r, 20, 100, 10); const M = W * arm;
      return E(`Momento: M = W × braço. Um item a ${arm} in do datum cria momento M = ${f(M)} lb·in. Quanto pesa W, em lb?`, W, 'lb',
        ['Momento é a gangorra do peso e balanceamento: peso vezes distância ao datum. Isolamos o peso.',
         'W está multiplicado pelo braço: dividimos os dois lados pelo braço. Fica W = M ÷ braço.',
         `Números: W = ${f(M)} ÷ ${arm} = ${f(W)} lb.`,
         `Conferindo: ${f(W)} lb × ${arm} in = ${f(M)} lb·in. Bate.`],
        'W = M ÷ braço.',
        [[M * arm, 'Multiplicou. Item mais longe do datum cria mais momento com o mesmo peso: para achar o peso, divide-se.']],
        0.01, 0.5); }
    default: { const w = pick(r, [0.5, 1, 1.5, 2, 2.5, 4]), l = pick(r, [2, 3, 4, 5, 6, 8]); const A = l * w;
      return E(`Área: A = comprimento × largura. Uma chapa de ${l} m de comprimento tem área A = ${f(A)} m². Qual é a largura, em metros?`, w, 'm',
        ['A fórmula da área também é gangorra: A de um lado, comprimento e largura do outro.',
         'A largura está multiplicada pelo comprimento: dividimos os dois lados pelo comprimento. Largura = A ÷ comprimento.',
         `Números: largura = ${f(A)} ÷ ${l} = ${f(w)} m.`,
         `Conferindo: ${l} m × ${f(w)} m = ${f(A)} m². Bate.`],
        'Largura = área ÷ comprimento.',
        [[A * l, 'Multiplicou. Para isolar a largura, divide-se a área pelo comprimento.']],
        0.01, 0.01, altM); }
  }
}

/* ================= 23 · substituir e conferir a unidade ================= */
function g23(r, i) {
  switch (i) {
    case 0: { const F = ri(r, 20, 200, 10), dcm = pick(r, [20, 25, 40, 50, 60]); const T = F * dcm / 100;
      return E(`Torque T = F × d, com F = ${F} N e chave de d = ${dcm} cm. Qual é T, em N·m?`, T, 'N·m',
        ['Antes de substituir, olhe para as unidades como quem olha para as etiquetas das peças: a fórmula quer metros, e o dado veio em centímetros. Peça trocada não monta.',
         `Convertendo primeiro: ${dcm} cm = ${f(dcm / 100)} m.`,
         `Agora sim, substituir: T = ${F} × ${f(dcm / 100)} = ${f(T)} N·m.`,
         'Conferindo a unidade: N × m = N·m. Se tivéssemos usado cm, sairia N·cm, e o número viria 100 vezes maior — sinal clássico de unidade esquecida.'],
        'Converta cm → m antes de substituir.',
        [[F * dcm, 'Esqueceu de converter: usou cm como se fossem metros. O torque saiu 100× maior.']],
        0.01, 0.05, { 'n.m': 1, nm: 1 }); }
    case 1: { const ima = ri(r, 100, 900, 100), R = ri(r, 5, 50, 5); const V = ima / 1000 * R;
      return E(`Tensão V = I × R, com I = ${ima} mA e R = ${R} Ω. Qual é V, em volts?`, V, 'V',
        ['A fórmula de Ohm quer a corrente em ampères. O dado veio em miliampères: converter antes de substituir.',
         `Convertendo: ${ima} mA = ${f(ima / 1000)} A.`,
         `Substituindo: V = ${f(ima / 1000)} × ${R} = ${f(V)} V.`,
         'Conferindo o tamanho: corrente pequenina em resistência modesta dá tensão pequenina. Faz sentido.'],
        'mA → A primeiro (÷1 000), depois V = I × R.',
        [[ima * R, 'Usou mA como ampères: a tensão saiu 1 000× maior. Converta antes.']],
        0.01, 0.01); }
    case 2: { const flow = pick(r, [20, 30, 40, 60]), min = pick(r, [15, 30, 45, 90]); const L = flow * min / 60;
      return E(`Um motor consome ${flow} L/h. Quanto combustível gasta em ${min} minutos, em litros?`, L, 'L',
        ['Consumo é vazão vezes tempo: litros = (L/h) × h. A fórmula quer o tempo em horas, e o dado veio em minutos.',
         `Convertendo: ${min} min = ${f(min / 60)} h.`,
         `Substituindo: ${flow} × ${f(min / 60)} = ${f(L)} L.`,
         'Conferindo as unidades: L/h × h cancela o h e sobra L. Fecha.'],
        'Minutos → horas primeiro (÷60).',
        [[flow * min, 'Multiplicou L/h por minutos direto. O tempo tem de entrar em horas.']],
        0.01, 0.05); }
    case 3: { const v = pick(r, [5, 10, 15, 20, 25]), tmin = pick(r, [1, 2, 5, 10]); const d = v * tmin * 60;
      return E(`Um avião rebocado percorre ${f(d)} m em ${tmin} min. Qual é a velocidade média, em m/s?`, v, 'm/s',
        ['Velocidade é distância a dividir pelo tempo — mas a resposta pede m/s, então o tempo tem de entrar em segundos.',
         `Convertendo: ${tmin} min = ${tmin * 60} s.`,
         `Substituindo: v = ${f(d)} ÷ ${tmin * 60} = ${v} m/s.`,
         'Conferindo as unidades: m ÷ s = m/s. Se o tempo entrasse em minutos, sairia m/min, outra coisa.'],
        'Minutos → segundos primeiro (×60).',
        [[d / tmin, 'Dividiu por minutos: isso dá m/min, não m/s. Converta o tempo para segundos.']],
        0.01, 0.05); }
    case 4: { const a = ri(r, 20, 100, 10), b = ri(r, 20, 100, 10); const A = a / 10 * (b / 10);
      return E(`Uma chapa mede ${a} mm × ${b} mm. Qual é a área dela, em cm²?`, A, 'cm²',
        ['Área é lado vezes lado, mas a resposta pede cm²: converter os lados para cm antes de multiplicar, ou o resultado sai em mm².',
         `Convertendo: ${a} mm = ${f(a / 10)} cm e ${b} mm = ${f(b / 10)} cm.`,
         `Área: ${f(a / 10)} × ${f(b / 10)} = ${f(A)} cm².`,
         'Conferindo pelo outro caminho: em mm² seriam ' + f(a * b) + ' mm², e cada cm² leva 100 mm², logo ' + f(a * b) + ' ÷ 100 = ' + f(A) + ' cm². Bate.'],
        'Converta os lados para cm, depois multiplique.',
        [[a * b, 'Isso é a área em mm². Para cm², divida por 100 (ou converta os lados antes).'],
         [a * b / 10, 'Dividiu por 10. Área converte com o quadrado: 1 cm² = 100 mm².']],
        0.01, 0.05, { cm2: 1 }); }
    case 5: { const P = ri(r, 500, 3000, 100), h = pick(r, [2, 4, 5, 10]); const kwh = P * h / 1000;
      return E(`Um aquecedor de ${f(P)} W fica ligado ${h} h. Quanta energia gasta, em kWh?`, kwh, 'kWh',
        ['Energia é potência vezes tempo. Em watts e horas sai watt-hora; a resposta pede quilowatt-hora, mil vezes maior.',
         `Primeiro em Wh: ${f(P)} × ${h} = ${f(P * h)} Wh.`,
         `Convertendo para kWh: ${f(P * h)} ÷ 1 000 = ${f(kwh)} kWh.`,
         'Conferindo: kW × h = kWh, a unidade da conta da luz. Fecha.'],
        'W × h = Wh; depois ÷1 000 para kWh.',
        [[P * h, 'Parou nos Wh. A pergunta pede kWh: divida por 1 000.']],
        0.01, 0.01); }
    case 6: { const P = pick(r, [500, 1000, 1500, 2000, 3000]), A = pick(r, [0.5, 2, 3]); const F = P * A;
      return E(`Força hidráulica F = P × A, com P = ${f(P)} psi e pistão de A = ${f(A)} in². Qual é F, em lb?`, F, 'lb',
        ['Aqui as unidades já nascem casadas: psi quer dizer, escondido, "libras por polegada quadrada" (lb/in²).',
         `Substituindo: F = ${f(P)} × ${f(A)} = ${f(F)} lb.`,
         'Conferindo o cancelamento: lb/in² × in² — o in² de baixo cancela com o in² de cima e sobra lb, a unidade pedida.',
         'É para isto que serve conferir a unidade: se sobra a unidade certa, a fórmula foi montada do jeito certo.'],
        'psi = lb/in²; multiplicando por in² sobra lb.',
        [[P / A, 'Dividiu. Força é pressão vezes área: pistão maior, mais força.']],
        0.01, 1); }
    case 7: { const F = ri(r, 20, 200, 10), dmm = pick(r, [200, 250, 400, 500]); const T = F * dmm / 1000;
      return E(`Torque T = F × d, com F = ${F} N e chave de d = ${dmm} mm. Qual é T, em N·m?`, T, 'N·m',
        ['Outra vez a etiqueta: a fórmula quer metros, o dado veio em milímetros.',
         `Convertendo: ${dmm} mm = ${f(dmm / 1000)} m.`,
         `Substituindo: T = ${F} × ${f(dmm / 1000)} = ${f(T)} N·m.`,
         'Conferindo: N × m = N·m. Com mm sairia N·mm e um número 1 000× maior.'],
        'mm → m primeiro (÷1 000).',
        [[F * dmm, 'Usou mm como metros: torque 1 000× maior. Converta antes de substituir.']],
        0.01, 0.05, { 'n.m': 1, nm: 1 }); }
    case 8: { const A = pick(r, [2, 4, 5, 10, 20]), pcm = ri(r, 5, 50, 5); const F = pcm * A; const kpa = pcm * 10;
      return E(`Pressão P = F ÷ A, com F = ${f(F)} N sobre A = ${A} cm². Qual é P, em kPa? (lembrete: 1 N/cm² = 10 kPa)`, kpa, 'kPa',
        ['Substituir direto dá a pressão em N/cm², porque a área veio em cm². Depois convertemos com o lembrete dado.',
         `Substituindo: P = ${f(F)} ÷ ${A} = ${pcm} N/cm².`,
         `Convertendo: ${pcm} × 10 = ${kpa} kPa.`,
         'Conferindo a unidade final: kPa, a pedida. Dois gestos, nesta ordem: conta, depois conversão da unidade que sobrou.'],
        'Calcule em N/cm² e converta ×10 para kPa.',
        [[pcm, 'Parou em N/cm². A pergunta pede kPa: multiplique por 10.']],
        0.01, 0.5); }
    default: { const L = ri(r, 1, 10); const cm3 = L * 1000;
      return E(`Um reservatório tem volume de ${f(cm3)} cm³. Quantos litros (L) são?`, L, 'L',
        ['O litro é um cubo de 10 cm de lado: 10 × 10 × 10 = 1 000 cm³. Cada litro leva mil cubinhos de centímetro.',
         `Agrupando de mil em mil: ${f(cm3)} ÷ 1 000 = ${L} L.`,
         `Conferindo: ${L} L × 1 000 = ${f(cm3)} cm³.`,
         'Guarde a ponte: 1 L = 1 000 cm³. É a mesma escada de mil da folha 19.'],
        'cm³ → L: divida por 1 000.',
        [[cm3 / 100, 'Dividiu por 100. O litro leva 1 000 cm³, não 100.']],
        0.005, 0.01); }
  }
}

/* ================= gráficos SVG (24A/24B) ================= */
// Gráfico de linha gerado dos mesmos parâmetros do enunciado: grelha, eixos e
// escalas legíveis, preto e branco imprimível, sem script.
function chart({ title, xLabel, yLabel, xMax, yMax, xStep, yStep, pts, markX, markY }) {
  const L = 72, R = 616, T = 46, B = 356;
  const X = v => L + (v / xMax) * (R - L);
  const Y = v => B - (v / yMax) * (B - T);
  const yOnLine = xv => { const [x1, y1] = pts[0], [x2, y2] = pts[pts.length - 1];
    return y1 + (y2 - y1) * (xv - x1) / (x2 - x1); };
  const xOnLine = yv => { const [x1, y1] = pts[0], [x2, y2] = pts[pts.length - 1];
    return x1 + (x2 - x1) * (yv - y1) / (y2 - y1); };
  let s = `<svg viewBox="0 0 640 430" width="640" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="#000">`;
  s += `<rect x="0" y="0" width="640" height="430" fill="#fff"/>`;
  s += `<text x="${L}" y="26" font-size="15" font-weight="bold">${title}</text>`;
  for (let v = 0; v <= yMax + 1e-9; v += yStep) {
    s += `<line x1="${L}" y1="${Y(v).toFixed(1)}" x2="${R}" y2="${Y(v).toFixed(1)}" stroke="#bbb" stroke-width="1"/>`;
    s += `<text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" font-size="12" text-anchor="end">${f(v, 2)}</text>`;
  }
  for (let v = 0; v <= xMax + 1e-9; v += xStep) {
    s += `<line x1="${X(v).toFixed(1)}" y1="${T}" x2="${X(v).toFixed(1)}" y2="${B}" stroke="#ddd" stroke-width="1"/>`;
    s += `<text x="${X(v).toFixed(1)}" y="${B + 20}" font-size="12" text-anchor="middle">${f(v, 2)}</text>`;
  }
  s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#000" stroke-width="2"/>`;
  s += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#000" stroke-width="2"/>`;
  const line = pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
  s += `<polyline points="${line}" fill="none" stroke="#000" stroke-width="3"/>`;
  for (const [x, y] of pts)
    s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4" fill="#fff" stroke="#000" stroke-width="2"/>`;
  if (markX != null) {
    const yv = yOnLine(markX);
    s += `<line x1="${X(markX).toFixed(1)}" y1="${B}" x2="${X(markX).toFixed(1)}" y2="${Y(yv).toFixed(1)}" stroke="#555" stroke-width="2" stroke-dasharray="6 4"/>`;
    s += `<circle cx="${X(markX).toFixed(1)}" cy="${Y(yv).toFixed(1)}" r="5" fill="#000"/>`;
  }
  if (markY != null) {
    const xv = xOnLine(markY);
    s += `<line x1="${L}" y1="${Y(markY).toFixed(1)}" x2="${X(xv).toFixed(1)}" y2="${Y(markY).toFixed(1)}" stroke="#555" stroke-width="2" stroke-dasharray="6 4"/>`;
    s += `<circle cx="${X(xv).toFixed(1)}" cy="${Y(markY).toFixed(1)}" r="5" fill="#000"/>`;
  }
  s += `<text x="${(L + R) / 2}" y="412" font-size="14" text-anchor="middle">${xLabel}</text>`;
  s += `<text x="20" y="${(T + B) / 2}" font-size="14" text-anchor="middle" transform="rotate(-90 20 ${(T + B) / 2})">${yLabel}</text>`;
  s += '</svg>';
  return s;
}
function fuelParams(r) {
  const F0 = pick(r, [120, 160, 180, 200, 240]);
  const Tmax = pick(r, [4, 5, 6]);
  let rate = pick(r, [10, 15, 20, 25, 30]);
  while (F0 - rate * Tmax < 20 && rate > 10) rate -= 5;
  return { F0, rate, Tmax };
}
const fuelChart = (label, p, mark) => chart({
  title: `${label} — combustível restante (treino, fictício)`,
  xLabel: 'tempo de voo (h)', yLabel: 'combustível restante (L)',
  xMax: p.Tmax, yMax: p.F0 + 20, xStep: 1, yStep: 20,
  pts: [[0, p.F0], [p.Tmax, p.F0 - p.rate * p.Tmax]], ...mark });

/* ================= 24A · ler gráfico de consumo ================= */
function g24A(r, i) {
  const labels = ['Voo de treino A', 'Voo de treino B', 'Voo de treino C', 'Voo de treino D',
    'Voo de treino E', 'Voo de treino F', 'Voo de treino G', 'Voo de treino H',
    'Voo de treino I', 'Voo de treino J'];
  const label = labels[i];
  const p = fuelParams(r);
  const readSteps = (t, ans) => [
    'Um gráfico é um mapa: o eixo de baixo (horizontal) conta o tempo, o eixo do lado (vertical) conta o combustível. Cada ponto da linha é um encontro dos dois: "nesta hora, resta tanto".',
    `Ache ${t} h no eixo de baixo e suba com o dedo, em linha reta, até tocar a linha do gráfico (a linha tracejada ajuda).`,
    `Do ponto de encontro, ande para a esquerda até ao eixo do combustível e leia a escala: cada risquinho grande vale 20 L.`,
    `Lê-se cerca de ${f(ans)} L. Gráfico não é conta exata: ler dentro de 5% já é ler bem — é assim que se lê carta de verdade, com régua e olho.`];
  if (i === 2 || i === 5 || i === 8) { // tempo quando resta X
    const t = ri(r, 1, p.Tmax - 1); const fuel = p.F0 - p.rate * t;
    return E(`No gráfico do ${label.toLowerCase()}, ao fim de quantas horas restam ${f(fuel)} L de combustível?`,
      t, 'h',
      ['Agora a leitura anda ao contrário: partimos do combustível, no eixo do lado, e queremos chegar ao tempo, no eixo de baixo.',
       `Ache ${f(fuel)} L no eixo vertical e ande para a direita até tocar a linha do gráfico (a tracejada ajuda).`,
       'Do ponto de encontro, desça em linha reta até ao eixo do tempo e leia as horas.',
       `Lê-se cerca de ${t} h. Como sempre no gráfico, uma leitura dentro de 5% está boa.`],
      'Do eixo do combustível para a linha, depois descer ao eixo do tempo.',
      [[fuel / p.rate, 'Dividiu o combustível que resta pelo consumo. O gráfico já fez essa conta: leia o tempo no eixo de baixo.'],
       [p.Tmax, 'Leu o fim do gráfico. O ponto pedido está onde a tracejada toca a linha.']],
      0.05, 0.25, null, fuelChart(label, p, { markY: fuel }));
  }
  if (i === 4 || i === 9) { // combustível gasto até t
    const t = ri(r, 1, p.Tmax - 1); const rest = p.F0 - p.rate * t; const used = p.rate * t;
    return E(`No gráfico do ${label.toLowerCase()}, quantos litros já foram gastos ao fim de ${t} h de voo?`,
      used, 'L',
      ['O gráfico mostra o que resta. O que foi gasto é a diferença entre o que havia no início e o que resta agora — como olhar para o copo e ver quanto já se bebeu.',
       `Leitura do início (tempo 0): ${f(p.F0)} L. Leitura às ${t} h: suba do eixo do tempo até à linha e ande para a esquerda — cerca de ${f(rest)} L.`,
       `Gasto = início − resto = ${f(p.F0)} − ${f(rest)} = ${f(used)} L.`,
       'Conferindo: gasto + resto tem de dar o início. E a leitura do gráfico aceita 5% de folga.'],
      'Leia o início e o resto; o gasto é a diferença.',
      [[rest, 'Isso é o que resta, não o que foi gasto. Gasto = início − resto.'],
       [p.F0, 'Isso é o combustível inicial. Falta tirar o que ainda resta.']],
      0.05, 5, null, fuelChart(label, p, { markX: t }));
  }
  if (i === 6) { // consumo por hora (inclinação)
    const t1 = 1, t2 = p.Tmax - 1; const drop = p.rate * (t2 - t1);
    return E(`Pelo gráfico do ${label.toLowerCase()}, qual é o consumo do motor, em litros por hora (L/h)?`,
      p.rate, 'L/h',
      ['A linha desce porque o combustível vai gastando. Quão depressa ela desce é o consumo: quanto cai, a dividir pelo tempo que demorou a cair.',
       `Leia dois pontos afastados: às ${t1} h restam cerca de ${f(p.F0 - p.rate * t1)} L; às ${t2} h, cerca de ${f(p.F0 - p.rate * t2)} L.`,
       `Queda: ${f(p.F0 - p.rate * t1)} − ${f(p.F0 - p.rate * t2)} = ${f(drop)} L em ${t2 - t1} h. Consumo = ${f(drop)} ÷ ${t2 - t1} = ${f(p.rate)} L/h.`,
       'Conferindo: em cada hora a linha desce o mesmo tanto — é por isso que ela é reta. Leitura com 5% de folga está boa.'],
      'Queda de combustível ÷ horas entre as duas leituras.',
      [[drop, 'Isso é a queda total entre os dois pontos. Falta dividir pelas horas.'],
       [p.F0 / p.Tmax, 'Dividiu o inicial pelo tempo total do gráfico, mas no fim ainda resta combustível. Use a queda entre dois pontos.']],
      0.05, 2, null, fuelChart(label, p, {}));
  }
  const t = i === 0 ? 2 : ri(r, 1, p.Tmax - 1);
  const ans = p.F0 - p.rate * t;
  return E(`No gráfico do ${label.toLowerCase()}, quantos litros de combustível restam ao fim de ${t} h de voo?`,
    ans, 'L', readSteps(t, ans),
    'Suba das horas até à linha, depois ande para a esquerda e leia os litros.',
    [[p.F0, 'Isso é o combustível do início (tempo 0). Às ' + t + ' h já se gastou uma parte.'],
     [p.rate * t, 'Isso é o que foi gasto até lá. A pergunta pede o que resta.']],
    0.05, 5, null, fuelChart(label, p, { markX: t }));
}

/* ================= 24B · interpolar entre dois pontos ================= */
function interpTable(o) {
  const { intro, x1, x2, y1, y2, fn, fd, unit, xUnit, absTol } = o;
  const xAsk = x1 + (x2 - x1) * fn / fd;
  const yAsk = y1 + (y2 - y1) * fn / fd;
  const g = gcd(fn, fd), fr = `${fn / g}/${fd / g}`;
  const traps = [
    [y1, 'Leu o ponto vizinho de baixo. O valor pedido está entre os dois pontos: é preciso andar a fração do caminho.'],
    [y2, 'Leu o ponto vizinho de cima. Entre os dois pontos, o valor também fica entre os dois valores.'],
    [y1 + (y2 - y1), 'Somou a mudança inteira. Só se soma a fração da mudança correspondente à fração do caminho.']];
  if (fn * 2 !== fd) traps.push([(y1 + y2) / 2,
    'Fez a média dos dois valores, que só serve no meio exato do caminho. Aqui andámos ' + fr + ' do caminho.']);
  return E(`${intro} Tabela de treino (fictícia): a ${f(x1)} ${xUnit}, ${f(y1)} ${unit}; a ${f(x2)} ${xUnit}, ${f(y2)} ${unit}. Estimando em linha reta entre os dois pontos, qual é o valor a ${f(xAsk)} ${xUnit}?`,
    yAsk, unit,
    ['Interpolar é estimar um ponto entre dois pontos conhecidos, como estimar onde fica uma casa entre dois marcos da estrada: andamos uma fração do caminho e a resposta anda a mesma fração.',
     `Primeiro, que fração do caminho andámos? De ${f(x1)} a ${f(x2)} ${xUnit} são ${f(x2 - x1)}; de ${f(x1)} a ${f(xAsk)} são ${f(xAsk - x1)}. Fração: ${f(xAsk - x1)}/${f(x2 - x1)} = ${fr} do caminho.`,
     `A mudança total do valor é ${f(y2)} − ${f(y1)} = ${f(y2 - y1)} ${unit}. Andamos ${fr} dela: ${fr} × (${f(y2 - y1)}) = ${f((y2 - y1) * fn / fd)} ${unit}.`,
     `Somando ao ponto de partida: ${f(y1)} + (${f((y2 - y1) * fn / fd)}) = ${f(yAsk)} ${unit}.`,
     'Aviso importante: isto é interpolar, estimar entre pontos conhecidos. Estimar fora da tabela, para lá do último ponto, chama-se extrapolar — aí a linha pode mudar de rumo sem avisar, e não se faz sem o manual mandar.'],
    `Fração do caminho × mudança total, somada ao ponto de partida.`,
    traps, 0.01, absTol);
}
function g24B(r, i) {
  switch (i) {
    case 0: { const x1 = pick(r, [0, 2000, 4000]), y1 = pick(r, [38, 42, 46, 50]), dy = pick(r, [-4, -6, -8, -10]);
      return interpTable({ intro: 'O consumo cai com a altitude.', x1, x2: x1 + 4000, y1, y2: y1 + dy,
        fn: 1, fd: 2, unit: 'L/h', xUnit: 'ft', absTol: 0.2 }); }
    case 1: { const x1 = pick(r, [0, 2000]), y1 = pick(r, [40, 44, 48, 52]), dy = pick(r, [-4, -8, -12]);
      return interpTable({ intro: 'O consumo cai com a altitude.', x1, x2: x1 + 4000, y1, y2: y1 + dy,
        fn: 1, fd: 4, unit: 'L/h', xUnit: 'ft', absTol: 0.2 }); }
    case 2: { const x1 = pick(r, [0, 10, 20]), y1 = pick(r, [600, 700, 800]), dy = pick(r, [80, 100, 120]);
      return interpTable({ intro: 'Dia mais quente, corrida de decolagem mais comprida.', x1, x2: x1 + 20, y1, y2: y1 + dy,
        fn: 1, fd: 2, unit: 'm', xUnit: '°C', absTol: 2 }); }
    case 3: { const x1 = pick(r, [800, 900, 1000]), y1 = pick(r, [30, 35, 40]), dy = pick(r, [4, 6, 8, 10]);
      return interpTable({ intro: 'Avião mais pesado consome mais.', x1, x2: x1 + 200, y1, y2: y1 + dy,
        fn: 3, fd: 4, unit: 'L/h', xUnit: 'kg', absTol: 0.2 }); }
    case 4: { const p = fuelParams(r); const t = ri(r, 1, p.Tmax - 2) + 0.5;
      const ans = p.F0 - p.rate * t;
      return E(`No gráfico de treino (fictício), quantos litros restam ao fim de ${f(t)} h de voo? O ponto cai entre duas horas inteiras: estime entre os pontos vizinhos.`,
        ans, 'L',
        ['O ponto pedido não cai num risco do gráfico: cai entre duas horas. É a mesma ideia da tabela, mas desenhada: andar a fração do caminho entre os pontos vizinhos.',
         `Suba de ${f(t)} h (a meio caminho entre ${Math.floor(t)} h e ${Math.ceil(t)} h) até à linha tracejada tocar a linha do gráfico.`,
         `Ande para a esquerda e leia o eixo do combustível, estimando entre os riscos de 20 L: cerca de ${f(ans)} L.`,
         'Gráfico lê-se com folga de 5%. E o aviso de sempre: entre pontos conhecidos estima-se; para lá do fim do gráfico (extrapolar), não, sem o manual mandar.'],
        'Suba entre as duas horas, toque a linha e leia à esquerda, estimando entre riscos.',
        [[p.F0 - p.rate * Math.floor(t), 'Leu a hora inteira de baixo. O ponto está a meio caminho para a hora seguinte: o combustível já baixou mais um pouco.'],
         [p.F0 - p.rate * Math.ceil(t), 'Leu a hora inteira de cima. Ainda não chegámos lá: resta um pouco mais.'],
         [p.F0, 'Isso é o combustível do início do voo. Às ' + f(t) + ' h já se gastou uma boa parte.']],
        0.05, 5, null, fuelChart('Voo de treino', p, { markX: t })); }
    case 5: { const x1 = pick(r, [0, 2000, 4000]), y1 = pick(r, [85, 90, 95]), dy = pick(r, [-8, -12, -16]);
      return interpTable({ intro: 'O motor perde potência com a altitude.', x1, x2: x1 + 4000, y1, y2: y1 + dy,
        fn: 1, fd: 2, unit: '%', xUnit: 'ft', absTol: 0.2 }); }
    case 6: { const x1 = pick(r, [0, 10, 20]), y1 = pick(r, [100, 120, 140]), dy = pick(r, [10, 20, 30]);
      return interpTable({ intro: 'A correção de combustível sobe com a temperatura.', x1, x2: x1 + 20, y1, y2: y1 + dy,
        fn: 1, fd: 4, unit: 'L', xUnit: '°C', absTol: 0.5 }); }
    case 7: { const x1 = pick(r, [900, 1000, 1100]), y1 = pick(r, [650, 700, 750]), dy = pick(r, [80, 120, 160]);
      return interpTable({ intro: 'Mais peso, mais pista para decolar.', x1, x2: x1 + 200, y1, y2: y1 + dy,
        fn: 3, fd: 4, unit: 'm', xUnit: 'kg', absTol: 2 }); }
    case 8: { const y0 = pick(r, [40, 50, 60]), drop = pick(r, [2, 2.5, 3, 4]);
      const xAsk = pick(r, [3000, 5000, 6000]); const ans = y0 - drop * xAsk / 1000;
      const svg = chart({ title: 'Consumo × altitude (treino, fictício)',
        xLabel: 'altitude (ft)', yLabel: 'consumo (L/h)',
        xMax: 8000, yMax: y0 + 10, xStep: 2000, yStep: 10,
        pts: [[0, y0], [8000, y0 - drop * 8]], markX: xAsk });
      return E(`No gráfico de treino (fictício) de consumo por altitude, qual é o consumo a ${f(xAsk)} ft? O ponto cai entre os riscos: estime.`,
        ans, 'L/h',
        ['Mesma leitura de mapa: altitude em baixo, consumo ao lado, e o ponto pedido entre os riscos da grelha.',
         `Suba de ${f(xAsk)} ft até à linha (a tracejada ajuda) e ande para a esquerda.`,
         `Leia o consumo estimando entre os riscos de 10 L/h: cerca de ${f(ans)} L/h.`,
         'Leitura de gráfico aceita 5% de folga. Entre pontos conhecidos, estima-se; para lá do gráfico, extrapolar, só com o manual a mandar.'],
        'Suba da altitude à linha e leia o consumo à esquerda.',
        [[y0, 'Leu o consumo ao nível do mar (altitude 0). A ' + f(xAsk) + ' ft o consumo já baixou.'],
         [y0 - drop * 8, 'Leu o fim do gráfico (8 000 ft). O ponto pedido está antes disso.']],
        0.05, 2, null, svg); }
    default: {
      if (r() < 0.5) { const x1 = pick(r, [0, 3000]), y1 = pick(r, [42, 45, 48, 51]), dy = pick(r, [-6, -9, -12]);
        return interpTable({ intro: 'O consumo cai com a altitude, e agora o ponto não cai no meio nem no quarto do caminho.', x1, x2: x1 + 3000, y1, y2: y1 + dy,
          fn: 1, fd: 3, unit: 'L/h', xUnit: 'ft', absTol: 0.2 }); }
      const x1 = pick(r, [0, 5000]), y1 = pick(r, [45, 50, 55]), dy = pick(r, [-10, -15]);
      return interpTable({ intro: 'O consumo cai com a altitude, e agora o ponto não cai no meio nem no quarto do caminho.', x1, x2: x1 + 5000, y1, y2: y1 + dy,
        fn: 2, fd: 5, unit: 'L/h', xUnit: 'ft', absTol: 0.2 }); }
  }
}

/* ================= as 13 folhas do nível ================= */
export const LEVEL1 = [
  sheet('13', 13, 'Converter comprimento: mm, polegadas e pés', 'Length conversion — mm / in / ft',
    'passar uma medida de comprimento entre milímetros, polegadas e pés sem trocar o sentido da conta',
    'O desenho vem em polegadas, a chapa na prateleira está marcada em milímetros, e a fita métrica da bancada fala as duas línguas. Quem converte errado corta errado.',
    'Converter é medir a mesma coisa com outra régua. Régua maior, número menor; régua menor, número maior. Antes de qualquer conta, pergunte: "a régua nova é maior ou menor?" — a resposta diz se o número cresce ou encolhe, e apanha o erro mais comum antes de ele acontecer.',
    '1 in = 25,4 mm · 1 ft = 12 in = 304,8 mm',
    'Para polegadas a partir de mm, divida por 25,4; ao contrário, multiplique. Pés e polegadas trocam de 12 em 12. No fim, confira ao contrário: a conta inversa tem de devolver o número de partida.',
    g13),
  sheet('14', 14, 'Converter peso e volume: lb, kg, galões e litros', 'Weight & volume conversion — lb / kg / gal / L',
    'passar peso entre libras e quilos, e volume entre galões americanos, litros e polegadas cúbicas',
    'A balança fala libras, o manual europeu fala quilos; a bomba marca litros, a folha de peso quer galões. E o tanque, medido por dentro em polegadas cúbicas, tem de virar galões.',
    'Cada unidade é um recipiente de tamanho diferente para a mesma coisa: a libra é uma caixinha menor que o quilo, o galão é uma jarra de quase 4 litros, e dentro de cada galão cabem 231 cubinhos de polegada. Contar a mesma coisa em recipientes maiores dá número menor — sempre.',
    '1 lb = 0,4536 kg · 1 US gal = 3,785 L = 231 in³',
    'lb → kg multiplique por 0,4536 (quase metade); kg → lb divida (um pouco mais que o dobro). Galões americanos para litros: ×3,785; ao contrário ÷3,785. Polegadas cúbicas para galões: ÷231. Cuidado com o galão imperial (4,546 L): na aviação não é esse.',
    g14),
  sheet('15', 15, 'Temperatura e pressão: °C, °F, K, psi, kPa e bar', 'Temperature & pressure conversion',
    'converter temperatura entre Celsius, Fahrenheit e kelvin, e pressão entre psi, kPa e bar',
    'O termômetro da rampa fala Celsius, o manual americano fala Fahrenheit, o cálculo de gases exige kelvin — e o manômetro do pneu pode vir em psi, kPa ou bar conforme o país.',
    'Temperatura tem uma armadilha que o comprimento não tem: as réguas não começam no mesmo zero. Por isso a conta tem dois gestos — esticar ou encolher o grau, e deslocar o zero. Pressão é mais simples: é empurrão por área, e trocar de unidade é só trocar o tamanho da régua.',
    '°F = °C × 9/5 + 32 · K = °C + 273,15 · 1 psi = 6,895 kPa = 0,0689 bar · 1 bar = 100 kPa',
    'Celsius para Fahrenheit: ×9/5 e depois +32; ao contrário, −32 e depois ×5/9, nesta ordem. Kelvin é o Celsius deslocado de 273,15, sem esticar. Pressão: psi→kPa ×6,895, psi→bar ×0,0689, bar→kPa ×100.',
    g15),
  sheet('16', 16, 'Converter torque: in-lb, ft-lb e N·m', 'Torque conversion — in-lb / ft-lb / N·m',
    'passar um aperto entre in-lb, ft-lb e newton-metros sem apertar 12 vezes demais',
    'O manual pede o aperto numa unidade e a chave de torque lê noutra. É a conversão onde o erro não é só um número errado: é um parafuso partido ou uma porca solta.',
    'Torque é força vezes distância da mão ao parafuso. Se a distância passa a ser medida numa régua maior (pés em vez de polegadas), o número do torque encolhe na mesma proporção — o aperto é o mesmo, só a régua mudou. Número que cresce quando devia encolher é alarme imediato.',
    '1 ft-lb = 12 in-lb = 1,356 N·m · 1 in-lb = 0,113 N·m',
    'in-lb → ft-lb divida por 12; ft-lb → in-lb multiplique por 12. ft-lb → N·m multiplique por 1,356; ao contrário divida. in-lb → N·m multiplique por 0,113. Confira sempre o sentido: em ft-lb o número é o menor dos três.',
    g16),
  sheet('17', 17, 'Potências: quadrados e cubos', 'Powers, squares & cubes',
    'ler e calcular quadrados, cubos e potências sem confundir expoente com multiplicação',
    'Área de chapa, volume de tanque, energia, corrente ao quadrado no aquecimento de um fio: o hangar está cheio de números multiplicados por eles mesmos.',
    'O expoentezinho é uma ordem curta: "multiplique este número por ele mesmo, tantas vezes". O quadrado nasce da placa: fileiras de quadradinhos. O cubo nasce da caixa: camadas de cubinhos. Quem vê a placa e a caixa nunca mais faz "vezes 2" no lugar do quadrado.',
    'a² = a × a · a³ = a × a × a · 10ⁿ = 1 com n zeros',
    'Escreva a multiplicação por extenso antes de calcular, um fator de cada vez. Fração ao quadrado: cima e baixo, cada um por si. Número negativo entre parênteses ao quadrado fica positivo.',
    g17),
  sheet('18', 18, 'Raiz quadrada e raiz cúbica', 'Square & cube roots',
    'desfazer quadrados e cubos: achar o lado pela área, a aresta pelo volume, e estimar raízes não perfeitas',
    'Sabemos a área da placa e precisamos do lado para cortar; sabemos o volume do tanque e queremos a aresta. É a conta da folha anterior andando para trás.',
    'A raiz é uma pergunta ao contrário: "que número, multiplicado por ele mesmo, dá isto?" Como desfazer um nó: o quadrado amarra, a raiz desamarra. E quando o número não é quadrado perfeito, a raiz cai entre dois inteiros — estimamos onde, como entre dois riscos da régua.',
    '√(a²) = a · ∛(a³) = a',
    'Procure o número cujo quadrado (ou cubo) é o dado, e confira elevando a resposta. Para estimar: enquadre entre dois inteiros, tente um valor, eleve ao quadrado e ajuste.',
    g18),
  sheet('19', 19, 'Notação científica e prefixos: mili, quilo, mega', 'Scientific notation & prefixes',
    'ler e converter mili, quilo, mega e micro, e escrever números grandes e pequenos em notação científica',
    'Resistor de 4,7 kΩ, corrente de 250 mA, rádio em 118 MHz, capacitor de 4 700 µF: a elétrica fala quase só em prefixos, e cada prefixo é um número escondido.',
    'Prefixo é apelido de número: quilo é mil, mili é milésimo, mega é um milhão. Imagine uma escada onde cada degrau vale mil: micro, mili, unidade, quilo, mega. Converter é contar degraus. A notação científica é a mesma escada escrita com potências de 10: o expoente conta as casas que a vírgula anda.',
    'mili = 10⁻³ · quilo = 10³ · mega = 10⁶ · cada degrau = ×1 000',
    'Descer um degrau (mega→quilo, quilo→unidade, unidade→mili) multiplica por 1 000; subir divide por 1 000. Em notação científica, expoente positivo anda a vírgula para a direita, negativo para a esquerda.',
    g19),
  sheet('20', 20, 'Expressões algébricas e parênteses', 'Algebraic expressions & parentheses',
    'substituir valores numa expressão com letras e respeitar a ordem das operações',
    'A folha de carga, a fórmula do consumo, a média das medições: tudo chega como expressão com letras, à espera dos números do dia.',
    'A letra é uma caixa fechada com um número dentro. Substituir é abrir a caixa e pôr o número no lugar. Os parênteses são uma cerca: o que está dentro resolve-se primeiro. Sem cerca, manda a ordem da casa: potências, depois multiplicação e divisão, só no fim soma e subtração.',
    'parênteses → potências → × ÷ → + −',
    'Substitua cada letra pelo seu número, resolva dentro dos parênteses, depois potências, multiplicações e divisões, e só então somas e subtrações. Lembre: "3x" é "3 vezes x", com o sinal escondido.',
    g20),
  sheet('21', 21, 'Equação linear: achar o x', 'Linear equations',
    'resolver equações de uma incógnita desfazendo as operações ao contrário, dos dois lados',
    'Quanto combustível havia no início? Que peso falta para fechar a conta? Metade das perguntas do hangar é um x escondido numa igualdade.',
    'Uma equação é uma balança equilibrada: os dois pratos pesam o mesmo. Podemos tirar ou pôr o mesmo peso nos dois pratos que ela continua equilibrada. Resolver é ir tirando as peças que prendem o x — desfazendo cada operação com a sua contrária, e na ordem contrária à que vestiram o x.',
    'desfazer ao contrário, sempre dos dois lados',
    'Soma desfaz-se subtraindo, subtração somando, multiplicação dividindo, divisão multiplicando. Primeiro desfaça a última operação que entrou. No fim, confira substituindo o x na equação original: os dois lados têm de bater.',
    g21),
  sheet('22', 22, 'Deixar a letra sozinha: isolar a variável', 'Isolating the variable in a formula',
    'isolar qualquer letra de uma fórmula — F do torque, I de Ohm, A da pressão — e só depois substituir',
    'A fórmula quase nunca vem arrumada para a letra que precisamos: o manual dá T = F × d e a pergunta é a força; dá V = I × R e a pergunta é a corrente.',
    'Toda a fórmula simples é uma gangorra de três lugares. Isolar a letra é deixá-la sozinha num prato, desfazendo o que a prende: se está multiplicada, divide-se; se está dividida, multiplica-se — sempre dos dois lados, como na balança da folha anterior. Primeiro a letra sozinha, depois os números: assim a fórmula serve para qualquer valor.',
    'T = F×d → F = T÷d · V = I×R → I = V÷R · P = F÷A → F = P×A',
    'Identifique o que prende a letra procurada e desfaça com a operação contrária dos dois lados. Com a letra isolada, substitua os números e confira: o resultado, posto de volta na fórmula, tem de devolver o dado de partida — e a unidade tem de fechar.',
    g22),
  sheet('23', 23, 'Substituir e conferir a unidade', 'Substitution & unit checking',
    'converter as unidades antes de substituir numa fórmula e usar o cancelamento das unidades como conferência',
    'A chave mede 40 cm e a fórmula quer metros; a corrente vem em miliampères e Ohm quer ampères. A conta certa com a unidade errada dá a resposta errada — às vezes 1 000 vezes errada.',
    'Unidade é a etiqueta da peça: peça com etiqueta trocada não monta, mesmo parecendo igual. Antes de substituir, ponha todas as etiquetas na língua que a fórmula fala. Depois, as unidades cancelam-se como frações — km/h vezes h sobra km — e se no fim sobra a unidade pedida, a montagem está certa.',
    'converter → substituir → conferir a unidade',
    'Leia a fórmula e pergunte que unidade cada letra espera. Converta os dados antes de substituir. No fim, cancele as unidades como frações: tem de sobrar exatamente a unidade da resposta.',
    g23),
  sheet('24A', 24, 'Ler o gráfico de consumo: eixos, escala e ponto', 'Reading a fuel-consumption graph',
    'ler um gráfico tempo × combustível restante: achar o ponto, ler a escala e estimar com folga de 5%',
    'Cartas de consumo, curvas de performance, tendências de motor: no hangar, muita resposta não se calcula — lê-se num gráfico, com o dedo e com a régua.',
    'Um gráfico é um mapa de encontros: o eixo de baixo conta uma coisa (o tempo), o eixo do lado conta outra (o combustível), e cada ponto da linha é um encontro dos dois: "nesta hora, resta tanto". Ler é subir de um eixo até à linha e andar até ao outro eixo. Gráfico não é conta exata: ler dentro de 5% já é ler bem.',
    'subir do eixo x até à linha → andar até ao eixo y → ler a escala',
    'Identifique o que cada eixo conta e quanto vale cada risquinho da escala. Suba do valor conhecido até à linha, ande na horizontal até ao outro eixo e leia, estimando entre riscos. Para a leitura ao contrário, troque os eixos. Os gráficos desta folha são de treino, fictícios — nunca para voo real.',
    g24A),
  sheet('24B', 24, 'Interpolar entre dois pontos (e não extrapolar)', 'Interpolation between two points',
    'estimar um valor entre dois pontos conhecidos de uma tabela ou gráfico, andando a fração do caminho',
    'A tabela dá o consumo a 2 000 ft e a 4 000 ft, mas o voo vai a 3 000 ft. A carta quase nunca tem a linha exata do nosso caso: estima-se entre as linhas que há.',
    'Interpolar é estimar onde fica uma casa entre dois marcos da estrada: se andámos metade do caminho entre os marcos, a resposta anda metade do caminho entre os valores. A fração do caminho é a mesma fração da mudança. Fora dos marcos, porém, a estrada pode virar sem avisar — isso é extrapolar, e não se faz sem o manual mandar.',
    'valor = partida + fração do caminho × mudança total',
    'Calcule a fração do caminho entre os dois pontos conhecidos, multiplique pela mudança total do valor e some ao ponto de partida. Confira: a resposta tem de ficar entre os dois valores da tabela. Tabelas e gráficos desta folha são de treino, fictícios.',
    g24B),
];
