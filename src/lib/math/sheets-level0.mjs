// Math for Mechanics — Nível 0 · Sobrevivência (currículo 19/dez/2026, sec. 4 + 9.5)
// 13 folhas físicas: 1–10, 11A, 11B, 12. Um padrão por folha, 10 exercícios,
// tipos/incógnitas variam com i. Resposta bonita primeiro, números novos por semente.
import { pick, ri, fmt, gcd, lcm, ex } from './helpers.mjs';

const LV = 'Nível 0 · Sobrevivência';

/* ---------- folha 1: quatro operações e ordem ---------- */
function gen1(r, i) {
  const kind = i % 5;
  if (kind === 0) { // a + b × c : primeiro os grupos
    const b = ri(r, 3, 12), c = ri(r, 4, 15), a = ri(r, 5, 60);
    const ans = a + b * c;
    const ctx = pick(r, [['parafusos', 'caixas'], ['rebites', 'pacotes'], ['arruelas', 'saquinhos'], ['porcas', 'caixas']]);
    return ex({ prompt: `Na bancada já há ${a} ${ctx[0]} soltos. Você abre ${b} ${ctx[1]} com ${c} ${ctx[0]} em cada um. Quantos ${ctx[0]} ficam no total?`,
      answer: ans, unit: ctx[0],
      steps: [`Pensa em dois montes: o monte que já estava na bancada (${a}) e os montes novos que vêm nas caixas.`,
        `Primeiro conte só o que veio nas caixas. São ${b} grupos de ${c}: somar o mesmo tanto ${b} vezes é multiplicar. ${b} × ${c} = ${b * c} ${ctx[0]}.`,
        `Agora sim, junte os dois montes: ${a} + ${b * c} = ${ans} ${ctx[0]}.`,
        `Repare na ordem: os grupos (×) se contam antes de juntar os montes (+). É a regra da fila: multiplicar e dividir passam na frente de somar e subtrair.`],
      hint: 'Primeiro conte quantos vêm nas caixas (multiplique). Depois junte com os que já estavam na bancada.',
      traps: [{ value: (a + b) * c, msg: 'Você somou primeiro e multiplicou depois. Os grupos se contam primeiro: multiplique, depois some.' }] });
  }
  if (kind === 1) { // (a + b) × c : parênteses primeiro
    const a = ri(r, 3, 20), b = ri(r, 2, 15), c = ri(r, 3, 12);
    const ans = (a + b) * c;
    const ctx = pick(r, [['litros de óleo', 'L'], ['kg de bagagem', 'kg'], ['minutos de inspeção', 'min']]);
    return ex({ prompt: `Cada avião leva ${a} + ${b} ${ctx[0]} (duas partes somadas). Para ${c} aviões iguais, quanto é no total? Escreva a conta como (${a} + ${b}) × ${c}.`,
      answer: ans, unit: ctx[1],
      steps: [`Os parênteses são um cercadinho: o que está dentro se resolve primeiro, antes de tudo.`,
        `Dentro do cercadinho: ${a} + ${b} = ${a + b}. É o tanto de um avião só.`,
        `São ${c} aviões iguais, então esse tanto se repete ${c} vezes: ${a + b} × ${c} = ${ans} ${ctx[1]}.`,
        `Sem os parênteses a conta seria outra. O cercadinho muda a ordem — e muda a resposta.`],
      hint: 'Resolva primeiro o que está dentro dos parênteses. Depois multiplique pelos aviões.',
      traps: [{ value: a + b * c, msg: 'Você multiplicou antes de somar, ignorando os parênteses. Dentro do cercadinho resolve-se primeiro.' }] });
  }
  if (kind === 2) { // a × b − c : grupos menos os usados
    const a = ri(r, 4, 15), b = ri(r, 5, 20), c = ri(r, 3, a * b - 10);
    const ans = a * b - c;
    const ctx = pick(r, [['rebites', 'chapas'], ['parafusos', 'painéis'], ['abraçadeiras', 'mangueiras']]);
    return ex({ prompt: `Você tem ${a} pacotes com ${b} ${ctx[0]} cada um e usa ${c} ${ctx[0]} nos ${ctx[1]}. Quantos ${ctx[0]} sobram?`,
      answer: ans, unit: ctx[0],
      steps: [`Primeiro descubra quantos você tinha antes de usar. São ${a} grupos de ${b}: ${a} × ${b} = ${a * b} ${ctx[0]}.`,
        `Desse total, saíram ${c} para os ${ctx[1]}. Tirar é subtrair: ${a * b} − ${c} = ${ans}.`,
        `Sobram ${ans} ${ctx[0]}. Repare: o grupo (×) veio antes de tirar (−), porque você precisa saber o total antes de tirar dele.`],
      hint: 'Primeiro ache o total dos pacotes (multiplique). Depois tire os que foram usados.',
      traps: [{ value: a * (b - c) > 0 ? a * (b - c) : a * b + c, msg: 'Confira a ordem: primeiro o total dos pacotes, depois tire os usados — não tire de dentro de um pacote só.' }] });
  }
  if (kind === 3) { // a ÷ b + c : repartir e juntar (resposta primeiro)
    const b = pick(r, [2, 3, 4, 5, 6, 8, 10, 12]), q = ri(r, 4, 40), a = b * q, c = ri(r, 3, 50);
    const ans = q + c;
    const ctx = pick(r, [['litros de combustível', 'L', 'tanques'], ['kg de carga', 'kg', 'compartimentos'], ['minutos de trabalho', 'min', 'mecânicos']]);
    return ex({ prompt: `${a} ${ctx[0]} são repartidos igualmente por ${b} ${ctx[2]}. Depois, cada um recebe mais ${c} ${ctx[1]}. Com quanto fica cada um?`,
      answer: ans, unit: ctx[1],
      steps: [`Primeiro a repartição. Repartir ${a} por ${b} em partes iguais é dividir: ${a} ÷ ${b} = ${q} ${ctx[1]} para cada um.`,
        `Depois vem o reforço: cada um ganha mais ${c} ${ctx[1]}. Junte: ${q} + ${c} = ${ans} ${ctx[1]}.`,
        `A divisão passou na frente da soma, como manda a fila: × e ÷ antes de + e −.`],
      hint: 'Primeiro reparta (divida). Depois some o reforço.',
      traps: [{ value: (a + c) / b, msg: 'Você somou o reforço antes de repartir. O reforço é para cada um, depois da repartição: divida primeiro.' }] });
  }
  // kind 4: a − b × c + d : duas operações fortes e fracas misturadas
  const b = ri(r, 2, 9), c = ri(r, 3, 12), d = ri(r, 5, 80), a = b * c + ri(r, 20, 200);
  const ans = a - b * c + d;
  return ex({ prompt: `Um tanque tinha ${a} L. Saíram ${b} baldes de ${c} L cada um, e depois entraram ${d} L novos. Quantos litros há agora?`,
    answer: ans, unit: 'L',
    steps: [`Primeiro conte o que saiu nos baldes: ${b} grupos de ${c} L são ${b} × ${c} = ${b * c} L. A multiplicação passa na frente.`,
      `Tire isso do que havia: ${a} − ${b * c} = ${a - b * c} L.`,
      `Agora junte o que entrou: ${a - b * c} + ${d} = ${ans} L.`,
      `A fila foi: primeiro o grupo (×), depois tirar e juntar (− e +), na ordem em que aparecem, da esquerda para a direita.`],
    hint: 'Primeiro conte os baldes (multiplique). Depois tire do tanque e some o que entrou.',
    traps: [{ value: (a - b) * c + d, msg: 'Você tirou os baldes antes de contar quantos litros eles levam. Primeiro o grupo: baldes × litros de cada um.' }] });
}

/* ---------- folha 2: números com sinal ---------- */
function gen2(r, i) {
  const kind = i % 5;
  if (kind === 0) { // temperatura sobe a partir do negativo
    const start = -ri(r, 3, 25), rise = ri(r, 4, 30);
    const ans = start + rise === 0 ? rise + 1 + start : start + rise;
    const up = ans === start + rise ? rise : rise + 1;
    return ex({ prompt: `De manhã, no pátio, fazia ${fmt(start)} °C. Até ao meio-dia a temperatura subiu ${up} graus. Que temperatura faz agora?`,
      answer: ans, unit: '°C', absTol: 0.01,
      steps: [`Pensa num termômetro como uma régua em pé. O zero fica no meio: acima dele é positivo, abaixo é negativo.`,
        `Você começa em ${fmt(start)} °C, ou seja, ${-start} graus abaixo do zero.`,
        `Subir ${up} graus é andar ${up} passos para cima na régua: ${fmt(start)} + ${up} = ${fmt(ans)} °C.`,
        ans < 0 ? `Ainda está abaixo do zero, por isso o sinal continua negativo.` : `Você passou do zero e ficou acima dele, por isso o sinal ficou positivo.`],
      hint: 'Comece abaixo do zero e ande para cima os graus que subiram.',
      traps: [{ value: start - up, msg: 'Você andou para baixo. Subir temperatura é andar para cima na régua: some.' },
              { value: Math.abs(start) + up, msg: 'Você esqueceu que começou abaixo do zero. O começo negativo conta: −' + (-start) + ' + ' + up + '.' }] });
  }
  if (kind === 1) { // temperatura cai, cruzando o zero
    const start = ri(r, 2, 18), drop = start + ri(r, 2, 20);
    const ans = start - drop;
    return ex({ prompt: `Ao entardecer fazia ${start} °C. Durante a noite a temperatura caiu ${drop} graus. Que temperatura fez de madrugada?`,
      answer: ans, unit: '°C', absTol: 0.01,
      steps: [`No termômetro, cair é andar para baixo na régua.`,
        `Você começa em ${start} °C, acima do zero, e desce ${drop} passos: ${start} − ${drop} = ${fmt(ans)} °C.`,
        `Como desceu mais do que havia acima do zero, passou para baixo dele. Por isso a resposta é negativa: ${fmt(ans)} °C.`],
      hint: 'Desça os graus da queda a partir da temperatura do entardecer. Se passar do zero, o sinal fica negativo.',
      traps: [{ value: drop - start, msg: 'Quase: o tamanho está certo, mas faltou o sinal. Você passou para baixo do zero, então é negativo.' }] });
  }
  if (kind === 2) { // braço à frente do datum: momento negativo
    const W = pick(r, [10, 20, 25, 40, 50, 80, 100]), arm = ri(r, 5, 60);
    const ans = -W * arm;
    return ex({ prompt: `Neste avião de treino, o datum (o zero da régua) fica atrás do nariz. Um equipamento de ${W} lb está ${arm} in à frente do datum, por isso o braço dele é −${arm} in. Qual é o momento dele? (momento = peso × braço)`,
      answer: ans, unit: 'lb·in', absTol: 0.01,
      steps: [`O datum é o zero da régua. Para trás dele, os braços são positivos. À frente dele, são negativos — é só o lado da régua onde a coisa está.`,
        `Momento é peso vezes braço: ${W} × (−${arm}).`,
        `Positivo vezes negativo dá negativo: o tamanho é ${W} × ${arm} = ${fmt(W * arm)}, e o sinal é menos. Momento: ${fmt(ans)} lb·in.`,
        `O sinal negativo não é erro: ele diz que esse peso puxa a gangorra para o lado do nariz.`],
      hint: 'Multiplique peso pelo braço, sem esquecer o sinal negativo do braço.',
      traps: [{ value: W * arm, msg: 'O tamanho está certo, mas faltou o sinal: braço à frente do datum é negativo, então o momento também é.' }] });
  }
  if (kind === 3) { // tirar um negativo: a − (−b)
    const a = ri(r, 5, 60), b = ri(r, 3, 50);
    const ans = a + b;
    return ex({ prompt: `A estação A do avião está a ${a} in do datum. A estação B está a −${b} in (à frente do datum). Quantas polegadas separam as duas estações?`,
      answer: ans, unit: 'in', absTol: 0.01,
      steps: [`Pensa na régua do avião, com o zero no datum. A estação B está ${b} in de um lado do zero; a estação A está ${a} in do outro lado.`,
        `Para ir de B até A, você anda ${b} in até ao zero e depois mais ${a} in. A distância total junta os dois pedaços.`,
        `Na conta, isso é ${a} − (−${b}). Tirar um negativo é o mesmo que somar: ${a} + ${b} = ${ans} in.`],
      hint: 'As estações estão em lados opostos do zero. A distância junta os dois pedaços: some.',
      traps: [{ value: a - b, msg: 'Você subtraiu como se estivessem do mesmo lado. Estão em lados opostos do zero: a distância é a soma.' }] });
  }
  // kind 4: diferença entre duas temperaturas (resposta positiva)
  const hi = ri(r, 5, 35), lo = -ri(r, 3, 30);
  const ans = hi - lo;
  return ex({ prompt: `Num teste, o óleo chegou a ${hi} °C e o ar de fora estava a ${fmt(lo)} °C. Quantos graus de diferença há entre o óleo e o ar?`,
    answer: ans, unit: '°C', absTol: 0.01,
    steps: [`Diferença é a distância entre dois pontos na régua do termômetro.`,
      `Do ar, a ${fmt(lo)} °C, até ao zero são ${-lo} graus. Do zero até ao óleo, a ${hi} °C, são mais ${hi} graus.`,
      `Junte os dois pedaços: ${-lo} + ${hi} = ${ans} graus de diferença.`,
      `Na conta: ${hi} − (${fmt(lo)}) = ${ans}. Tirar um negativo soma.`],
    hint: 'Conte os graus do ponto frio até ao zero, e do zero até ao ponto quente. Some os dois pedaços.',
    traps: [{ value: hi + lo, msg: 'Você somou o negativo direto. Diferença é distância na régua: do frio ao zero, mais do zero ao quente.' }] });
}

/* ---------- folha 3: frações somar/subtrair (calços) — adaptada do piloto ---------- */
function gen3(r, i) {
  const kind = i % 4;
  const dens = [4, 8, 16, 32];
  const ctx = pick(r, ['calços (shims)', 'chapas de ajuste', 'arruelas de espessura']);
  if (kind === 2) { // três calços juntos
    const d = pick(r, [8, 16, 32]);
    const n1 = ri(r, 1, d / 2), n2 = ri(r, 1, d / 2), n3 = ri(r, 1, d / 2);
    const num = n1 + n2 + n3, g = gcd(num, d), ans = num / d;
    return ex({ prompt: `Você empilha três ${ctx}: ${n1}/${d} in, ${n2}/${d} in e ${n3}/${d} in. Que espessura total fica? (em in, decimal ou fração)`,
      answer: ans, unit: 'in', tol: 0.002, absTol: 0.001,
      steps: [`Aqui os pedaços já têm todos o mesmo tamanho: pedacinhos de 1/${d} in. Não precisa cortar mais fino.`,
        `Então é só contar pedacinhos: ${n1} + ${n2} + ${n3} = ${num} pedacinhos.`,
        `Fica ${num}/${d} in. O número de baixo não muda, porque o tamanho do pedacinho não mudou.`,
        g > 1 ? `Dá para juntar em pedaços maiores: divida cima e baixo por ${g}. Fica ${num / g}/${d / g} in, que em decimal é ${fmt(ans)} in.`
              : `Em decimal, ${num}/${d} in é ${fmt(ans)} in. É o mesmo tamanho, só escrito de outro jeito.`],
      hint: 'Os pedaços já são iguais. Some só os números de cima e mantenha o de baixo.',
      traps: [{ value: num / (3 * d), msg: 'Você somou também os números de baixo. Eles só dizem o tamanho do pedaço — quem se soma é a quantidade de pedaços.' }] });
  }
  let d1 = pick(r, dens), d2 = pick(r, dens);
  let n1 = ri(r, 1, d1 - 1), n2 = ri(r, 1, d2 - 1);
  const sub = kind === 1 || kind === 3; // 1: tirar; 3: falta quanto (incógnita)
  if (sub && n1 / d1 <= n2 / d2) { const td = d1, tn = n1; d1 = d2; n1 = n2; d2 = td; n2 = tn; }
  const L = lcm(d1, d2), a = n1 * (L / d1), b = n2 * (L / d2);
  const num = sub ? a - b : a + b, den = L, g = gcd(num, den), ans = num / den;
  const trapV = (sub ? Math.abs(n1 - n2) : n1 + n2) / (d1 + d2);
  if (ans <= 0 || Math.abs(trapV - ans) <= Math.max(ans * 0.002, 0.001)) return gen3(r, i + 4);
  const prompt = kind === 0 ? `Você junta ${ctx} de ${n1}/${d1} in e ${n2}/${d2} in. Que espessura total fica? (em in, decimal ou fração)`
    : kind === 1 ? `Um pacote de ${ctx} tem ${n1}/${d1} in de espessura. Você tira uma peça de ${n2}/${d2} in. Que espessura sobra? (em in, decimal ou fração)`
    : `O manual pede uma espessura total de ${n1}/${d1} in de ${ctx}. Você já colocou ${n2}/${d2} in. Quanto falta colocar? (em in, decimal ou fração)`;
  return ex({ prompt, answer: ans, unit: 'in', tol: 0.002, absTol: 0.001,
    steps: [`Pensa numa régua de 1 in cortada em pedaços iguais. Em ${n1}/${d1}, o número de baixo (${d1}) diz em quantos pedaços a régua foi cortada. O número de cima (${n1}) diz quantos pedaços você pegou.`,
      `O problema: os pedaços de 1/${d1} e os de 1/${d2} têm tamanhos diferentes. Não dá para contar pedaços de tamanhos diferentes juntos.`,
      `Então cortamos mais fino, até os pedaços ficarem do mesmo tamanho: pedaços de 1/${L}. O tamanho total não muda — só muda o jeito de contar.`,
      `Agora conte de novo: ${n1}/${d1} é o mesmo que ${a} pedacinhos de 1/${L}, ou seja ${a}/${L}. E ${n2}/${d2} é o mesmo que ${b} pedacinhos, ou seja ${b}/${L}.`,
      sub ? `Agora sim, os pedacinhos são iguais. Tire ${b} de ${a}: ${a} − ${b} = ${num} pedacinhos. Ficam ${num}/${den} in. O número de baixo não muda, porque o tamanho do pedacinho não mudou.`
          : `Agora sim, os pedacinhos são iguais. Junte os dois montes: ${a} + ${b} = ${num} pedacinhos. Fica ${num}/${den} in. O número de baixo não muda, porque o tamanho do pedacinho não mudou.`,
      g > 1 ? `Dá para juntar os pedacinhos em pedaços maiores: divida cima e baixo por ${g}. Fica ${num / g}/${den / g} in, que em decimal é ${fmt(ans)} in.`
            : `Em decimal, ${num}/${den} in é ${fmt(ans)} in. É o mesmo tamanho, só escrito de outro jeito.`],
    hint: `Primeiro deixe os pedaços do mesmo tamanho: pedaços de 1/${L}. Depois conte quantos pedacinhos cada fração tem.`,
    traps: [{ value: trapV, msg: 'Você mexeu também nos números de baixo. Eles só dizem o tamanho do pedaço — quem se soma ou tira é a quantidade de pedaços, o número de cima.' }] });
}

/* ---------- folha 4: frações multiplicar/dividir/simplificar ---------- */
function gen4(r, i) {
  const kind = i % 5;
  if (kind === 0) { // fração de um valor: n/d de X
    const d = pick(r, [2, 3, 4, 5, 6, 8, 10]), n = ri(r, 1, d - 1), part = pick(r, [5, 10, 15, 20, 25]);
    const X = d * part, ans = n * part;
    const ctx = pick(r, [['do tanque de combustível', 'L'], ['da carga máxima', 'kg'], ['do óleo do motor', 'L']]);
    return ex({ prompt: `Um tanque comporta ${X} ${ctx[1]}. Você enche ${n}/${d} ${ctx[0]}. Quantos ${ctx[1]} colocou?`,
      answer: ans, unit: ctx[1],
      steps: [`Fração de um valor é pegar pedaços dele. Imagina os ${X} ${ctx[1]} cortados em ${d} partes iguais, como uma pizza.`,
        `Cada parte vale ${X} ÷ ${d} = ${part} ${ctx[1]}.`,
        `Você pegou ${n} dessas partes: ${n} × ${part} = ${ans} ${ctx[1]}.`,
        `Na conta curta: ${n}/${d} de ${X} é ${n} × ${X} ÷ ${d}. Primeiro reparta, depois pegue os pedaços.`],
      hint: `Reparta o total em ${d} partes iguais e pegue ${n} delas.`,
      traps: [n * n === d
        ? { value: part, msg: 'Isso é uma parte só. Você pegou ' + n + ' partes: multiplique pelo número de cima.' }
        : { value: X / n, msg: 'Você dividiu pelo número de cima. Quem manda no corte é o número de baixo: reparta por ele e pegue os pedaços do número de cima.' }] });
  }
  if (kind === 1) { // fração × fração
    const d1 = pick(r, [2, 3, 4, 8]), d2 = pick(r, [2, 3, 4, 5, 8]);
    const n1 = ri(r, 1, d1 - 1), n2 = ri(r, 1, d2 - 1);
    const num = n1 * n2, den = d1 * d2, g = gcd(num, den), ans = num / den;
    return ex({ prompt: `Uma chapa tem ${n1}/${d1} in de espessura. Você desbasta e ela fica com ${n2}/${d2} da espessura original. Que espessura fica? (em in, decimal ou fração)`,
      answer: ans, unit: 'in', tol: 0.002, absTol: 0.001,
      steps: [`"Ficar com ${n2}/${d2} de ${n1}/${d1}" é pegar um pedaço de um pedaço. Isso é multiplicar frações.`,
        `Multiplicar frações é direto: cima vezes cima, baixo vezes baixo. ${n1} × ${n2} = ${num} em cima; ${d1} × ${d2} = ${den} em baixo. Fica ${num}/${den} in.`,
        g > 1 ? `Simplifique dividindo cima e baixo por ${g}: ${num / g}/${den / g} in, que em decimal é ${fmt(ans)} in.`
              : `Em decimal, ${num}/${den} in é ${fmt(ans)} in.`,
        `Repare: o resultado é menor do que a espessura original. Faz sentido: você pegou só um pedaço dela.`],
      hint: 'Pedaço de pedaço é multiplicar: cima vezes cima, baixo vezes baixo.',
      traps: [{ value: (n1 + n2) / (d1 + d2), msg: 'Você somou cima com cima e baixo com baixo. Pedaço de pedaço multiplica: cima × cima, baixo × baixo.' }] });
  }
  if (kind === 2) { // quantos pedaços cabem: fração ÷ fração (ou inteiro ÷ fração)
    const d = pick(r, [2, 4, 8, 16]), n = pick(r, [1, 3, 5, 7].filter(x => x < d)) || 1;
    const whole = ri(r, 1, 4), ans = whole * d / n;
    if (!Number.isInteger(ans)) return gen4(r, i + 5); // mantém resposta bonita
    return ex({ prompt: `Você corta calços de ${n}/${d} in de espessura a partir de uma barra de ${whole} in. Quantos calços inteiros saem da barra?`,
      answer: ans, unit: 'calços',
      steps: [`A pergunta é: quantos pedaços de ${n}/${d} in cabem em ${whole} in? "Quantos cabem" é dividir.`,
        `Dividir por uma fração é o mesmo que multiplicar pela fração virada de cabeça para baixo: ${whole} ÷ ${n}/${d} vira ${whole} × ${d}/${n}.`,
        `Por quê? Porque em 1 in cabem ${d} pedacinhos de 1/${d}; cada calço leva ${n} pedacinhos. Contar calços é contar grupos.`,
        `Então: ${whole} × ${d} ÷ ${n} = ${ans} calços.`],
      hint: 'Quantos pedaços cabem é dividir. Dividir por fração: vire a fração e multiplique.',
      traps: [{ value: whole * n / d, msg: 'Você multiplicou pela fração sem virar. Dividir por fração pede virar de cabeça para baixo e depois multiplicar.' }] });
  }
  if (kind === 3) { // repartir uma fração: fração ÷ inteiro
    const d = pick(r, [2, 4, 8]), n = ri(r, 1, d - 1), k = pick(r, [2, 3, 4]);
    const ans = n / (d * k);
    return ex({ prompt: `Você tem ${n}/${d} L de um produto e reparte igualmente por ${k} recipientes. Quanto vai em cada recipiente? (em L, decimal ou fração)`,
      answer: ans, unit: 'L', tol: 0.002, absTol: 0.001,
      steps: [`Você tem um pedaço, ${n}/${d} L, e quer cortá-lo em ${k} partes iguais.`,
        `Cortar cada pedacinho em ${k} partes menores multiplica o número de baixo por ${k}: os pedaços ficam ${k} vezes menores.`,
        `Então ${n}/${d} ÷ ${k} = ${n}/${d * k} L, que em decimal é ${fmt(ans)} L.`,
        `Repare: repartir deixou o pedaço menor, como tinha de ser.`],
      hint: 'Repartir uma fração corta os pedaços menores: multiplique o número de baixo.',
      traps: [{ value: n * k / d, msg: 'Você multiplicou o número de cima e o pedaço cresceu. Repartir encolhe: multiplique o número de baixo.' }] });
  }
  // kind 4: simplificar
  const d0 = pick(r, [2, 3, 4, 5, 8]), n0 = ri(r, 1, d0 - 1), k = pick(r, [2, 3, 4, 5, 6, 8]);
  const n = n0 * k, d = d0 * k, ans = n0 / d0;
  return ex({ prompt: `No desenho antigo, um calço vem marcado como ${n}/${d} in. Simplifique a fração: que espessura é essa? (em in, decimal ou fração simplificada)`,
    answer: ans, unit: 'in', tol: 0.002, absTol: 0.001,
    steps: [`Simplificar é juntar pedacinhos pequenos em pedaços maiores, sem mudar o tamanho total.`,
      `Veja o que divide os dois números, o de cima (${n}) e o de baixo (${d}): o ${k} divide os dois.`,
      `Divida cima e baixo pelo mesmo número: ${n} ÷ ${k} = ${n0} e ${d} ÷ ${k} = ${d0}. Fica ${n0}/${d0} in.`,
      `É a mesma espessura, escrita com números menores. Em decimal: ${fmt(ans)} in.`,
      `Cuidado: só pode dividir os dois pelo mesmo número. Dividir só um deles muda o tamanho.`],
    hint: 'Ache um número que divide o de cima e o de baixo. Divida os dois por ele.',
    traps: [{ value: (n - k) / (d - k), msg: 'Você subtraiu dos dois números. Simplificar é dividir cima e baixo pelo mesmo número, não subtrair.' }] });
}

/* ---------- folha 5: fração ↔ decimal — adaptada do piloto ---------- */
function gen5(r, i) {
  const kind = i % 4;
  if (kind === 0 || kind === 2) { // fração -> decimal (64 avos / outros denominadores)
    const d = kind === 0 ? 64 : pick(r, [8, 16, 32]);
    const n = kind === 0 ? pick(r, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 63])
                         : ri(r, 1, d - 1);
    const dec = n / d, unitVal = 1 / d;
    return ex({ prompt: `No desenho, a medida é ${n}/${d} in. Escreva em decimal (in), para conferir no micrômetro.`,
      answer: dec, unit: 'in', tol: 0.002, absTol: 0.0006,
      steps: [`Imagina 1 in de régua dividido em ${d} pedacinhos iguais, como uma pizza cortada em ${d} fatias fininhas.`,
        `${n}/${d} quer dizer: você pegou ${n} desses pedacinhos. O número de baixo (${d}) é o total de pedacinhos. O número de cima (${n}) é quantos você pegou.`,
        `O micrômetro não fala em pedacinhos. Ele fala em decimal. Mas é o mesmo tamanho — só muda o jeito de escrever.`,
        `Quanto vale 1 pedacinho só? Reparta 1 in em ${d} partes iguais: 1 ÷ ${d} = ${fmt(unitVal, 6)} in.`,
        `Você tem ${n} pedacinhos. Somar o mesmo valor ${n} vezes é multiplicar: ${n} × ${fmt(unitVal, 6)} = ${fmt(dec, 6)} in.`],
      hint: `Um pedacinho vale ${fmt(unitVal, 6)} in. Quantos pedacinhos você tem? Multiplique.`,
      traps: [{ value: n / 100, msg: `Você dividiu por 100, como se fossem 100 pedacinhos. São ${d} pedacinhos — divida por ${d}.` }] });
  }
  // decimal -> quantidade de pedacinhos
  const d = kind === 1 ? 64 : pick(r, [16, 32]);
  const n = ri(r, 1, d - 1), dec = n / d;
  return ex({ prompt: `Você mediu ${fmt(dec, 6)} in no micrômetro. Quantos pedacinhos de 1/${d} in são? (responda só a quantidade: ex. 13 quer dizer 13/${d})`,
    answer: n, unit: `/${d}`, tol: 0.001, absTol: 0.01,
    steps: [`Imagina 1 in de régua dividido em ${d} pedacinhos iguais. Cada pedacinho é 1/${d} in.`,
      `A pergunta é: quantos desses pedacinhos cabem no tamanho que você mediu, ${fmt(dec, 6)} in?`,
      `Um in inteiro tem ${d} pedacinhos. Então, para contar pedacinhos, multiplique o tamanho por ${d}.`,
      `${fmt(dec, 6)} × ${d} = ${n} pedacinhos. Ou seja: ${n}/${d} in.`],
    hint: `Para contar pedacinhos de 1/${d}, multiplique o decimal por ${d}.`,
    traps: [{ value: dec * 100, msg: `Você multiplicou por 100, como se fossem 100 pedacinhos. São ${d} — multiplique por ${d}.` }] });
}

/* ---------- folha 6: decimais operar e arredondar ---------- */
function gen6(r, i) {
  const kind = i % 5;
  if (kind === 0) { // somar decimais alinhando a vírgula
    const a = ri(r, 105, 4999) / 100, b = ri(r, 105, 2999) / 100;
    const ans = Math.round((a + b) * 100) / 100;
    const ctx = pick(r, [['mm', 'duas chapas empilhadas'], ['mm', 'dois calços empilhados'], ['kg', 'duas peças na balança']]);
    return ex({ prompt: `Uma peça mede ${fmt(a, 2)} ${ctx[0]} e outra mede ${fmt(b, 2)} ${ctx[0]} (${ctx[1]}). Qual é o total?`,
      answer: ans, unit: ctx[0], tol: 0.001, absTol: 0.001,
      steps: [`Decimal é número com pedaço: a vírgula separa a parte inteira dos pedacinhos.`,
        `Para somar, alinhe as vírgulas, uma embaixo da outra. Assim inteiro soma com inteiro, décimo com décimo, centésimo com centésimo.`,
        `${fmt(a, 2)} + ${fmt(b, 2)} = ${fmt(ans, 2)} ${ctx[0]}.`,
        `Confira o tamanho: o total tem de ser maior que cada peça sozinha, e mais ou menos a soma das partes inteiras.`],
      hint: 'Alinhe as vírgulas e some coluna por coluna, da direita para a esquerda.',
      traps: [{ value: Math.round((a + b / 10) * 100) / 100, msg: 'Parece que a vírgula desalinhou. Alinhe vírgula com vírgula: centésimo soma com centésimo.' }] });
  }
  if (kind === 1) { // subtrair: folga = furo − pino
    const pin = ri(r, 500, 3000) / 100, gap = ri(r, 5, 95) / 100, hole = Math.round((pin + gap) * 100) / 100;
    return ex({ prompt: `Um furo mede ${fmt(hole, 2)} mm e o pino que entra nele mede ${fmt(pin, 2)} mm. Qual é a folga entre os dois?`,
      answer: gap, unit: 'mm', tol: 0.001, absTol: 0.001,
      steps: [`Folga é o espaço que sobra: o tamanho do furo menos o tamanho do pino.`,
        `Alinhe as vírgulas e subtraia: ${fmt(hole, 2)} − ${fmt(pin, 2)} = ${fmt(gap, 2)} mm.`,
        `Folga pequena é normal aqui — é o espaço de respiro entre as peças. Se desse negativa, o pino nem entrava.`],
      hint: 'Folga é furo menos pino. Alinhe as vírgulas e subtraia.',
      traps: [{ value: Math.round((hole + pin) * 100) / 100, msg: 'Você somou. Folga é o que sobra: tamanho do furo menos tamanho do pino.' }] });
  }
  if (kind === 2) { // multiplicar decimal × inteiro / decimal × decimal simples
    if (r() < 0.5) {
      const t = ri(r, 12, 95) / 10, k = ri(r, 3, 12), ans = Math.round(t * k * 10) / 10;
      return ex({ prompt: `Cada chapa tem ${fmt(t, 1)} mm de espessura. Você empilha ${k} chapas iguais. Que altura fica a pilha?`,
        answer: ans, unit: 'mm', tol: 0.001, absTol: 0.01,
        steps: [`Empilhar chapas iguais é somar o mesmo tanto ${k} vezes. Somar o mesmo tanto muitas vezes é multiplicar.`,
          `${fmt(t, 1)} × ${k}: primeiro multiplique como se não houvesse vírgula, ${Math.round(t * 10)} × ${k} = ${Math.round(t * 10) * k}.`,
          `Agora devolva a vírgula: havia 1 casa depois da vírgula, então o resultado tem 1 casa: ${fmt(ans, 1)} mm.`],
        hint: 'Multiplique sem olhar a vírgula, depois devolva a casa decimal.',
        traps: [{ value: Math.round(t * 10) * k, msg: 'Você esqueceu de devolver a vírgula. Havia 1 casa decimal — o resultado também tem 1 casa.' }] });
    }
    const side = () => { let v = ri(r, 12, 48); if (v % 10 === 0) v += 1; return v; };
    let a10 = side(), b10 = side();
    while ((a10 * b10) % 10 < 2 || (a10 * b10) % 10 > 8) b10 = side(); // 2ª casa decimal visível: armadilha distinta
    const a = a10 / 10, b = b10 / 10, ans = a10 * b10 / 100;
    return ex({ prompt: `Uma placa retangular mede ${fmt(a, 1)} cm por ${fmt(b, 1)} cm. Qual é a área dela? (área = lado × lado)`,
      answer: ans, unit: 'cm²', tol: 0.0001, absTol: 0.001,
      steps: [`Área é quantos quadradinhos de 1 cm × 1 cm cabem na placa. Para retângulo, multiplique um lado pelo outro.`,
        `Multiplique primeiro sem as vírgulas: ${Math.round(a * 10)} × ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}.`,
        `Conte as casas decimais dos dois números: 1 + 1 = 2 casas. Então o resultado tem 2 casas: ${fmt(ans, 2)} cm².`],
      hint: 'Multiplique sem vírgula e depois conte as casas decimais dos dois lados: são 2 no resultado.',
      traps: [{ value: Math.round(a * b * 10) / 10, msg: 'Você devolveu só 1 casa decimal. São 1 casa de cada número: 2 casas no resultado.' }] });
  }
  if (kind === 3) { // dividir decimal: repartir
    const k = pick(r, [2, 4, 5, 8, 10]), each = ri(r, 15, 250) / 10, total = Math.round(each * k * 10) / 10;
    const ctx = pick(r, [['L de óleo', 'L', 'recipientes'], ['kg de parafusos', 'kg', 'caixas'], ['m de cabo', 'm', 'pedaços iguais']]);
    return ex({ prompt: `${fmt(total, 1)} ${ctx[0]} são repartidos igualmente por ${k} ${ctx[2]}. Quanto vai em cada um?`,
      answer: each, unit: ctx[1], tol: 0.001, absTol: 0.01,
      steps: [`Repartir em partes iguais é dividir: ${fmt(total, 1)} ÷ ${k}.`,
        `Pensa em décimos: ${fmt(total, 1)} são ${Math.round(total * 10)} décimos. Reparta os décimos por ${k}: ${Math.round(total * 10)} ÷ ${k} = ${Math.round(each * 10)} décimos.`,
        `${Math.round(each * 10)} décimos escritos com vírgula são ${fmt(each, 1)} ${ctx[1]} em cada um.`,
        `Confira multiplicando de volta: ${fmt(each, 1)} × ${k} = ${fmt(total, 1)}. Bateu.`],
      hint: 'Divida o total pela quantidade de partes. Confira multiplicando de volta.',
      traps: [{ value: Math.round(total * k * 10) / 10, msg: 'Você multiplicou. Repartir é dividir — cada parte fica menor que o total.' }] });
  }
  // kind 4: arredondar (2 casas ou 1 casa, conforme i)
  const places = i < 5 ? 2 : 1;
  const m = ri(r, 1005, 9999), raw = m / 1000; // milésimos inteiros, sem erro de float
  const divisor = 10 ** (3 - places);
  const kept = Math.floor(m / divisor) / 10 ** places;
  const ans = Math.floor((m + divisor / 2) / divisor) / 10 ** places;
  const nextDigit = Math.floor(m / (divisor / 10)) % 10;
  return ex({ prompt: `O micrômetro mostrou ${fmt(raw, 3)} mm. O relatório pede o valor arredondado para ${places} ${places > 1 ? 'casas decimais' : 'casa decimal'}. Que valor você escreve?`,
    answer: ans, unit: 'mm', tol: 0.00001, absTol: 0.0001,
    steps: [`Arredondar é trocar o número por um vizinho mais simples, com menos casas depois da vírgula, sem mudar quase nada o tamanho.`,
      `Você quer ficar com ${places} casa${places > 1 ? 's' : ''}: por enquanto, ${fmt(kept, places)} mm. Agora olhe só o algarismo seguinte, o primeiro que vai embora: é o ${nextDigit}.`,
      nextDigit >= 5 ? `Esse algarismo é 5 ou mais, ou seja, o pedaço que vai embora é metade ou mais de um passo. Então suba um passo: ${fmt(kept, places)} vira ${fmt(ans, places)} mm.`
                      : `Esse algarismo é menor que 5, ou seja, o pedaço que vai embora é menos de metade de um passo. Então fique onde está: ${fmt(ans, places)} mm.`,
      `Regra da casa: olhe um algarismo só, o primeiro que sai. 5 ou mais, sobe. Menos de 5, fica.`],
    hint: `Fique com ${places} casa${places > 1 ? 's' : ''} e olhe o algarismo seguinte: 5 ou mais, suba um passo; menos de 5, fique.`,
    traps: [{ value: nextDigit >= 5 ? kept : Math.round((kept + 10 ** -places) * 1000) / 1000,
      msg: nextDigit >= 5 ? 'Você cortou sem subir. O algarismo seguinte é 5 ou mais: suba um passo.' : 'Você subiu sem precisar. O algarismo seguinte é menor que 5: fique onde está.' }] });
}

/* ---------- folha 7: porcentagem de um valor ---------- */
function gen7(r, i) {
  const ctxs = [
    ['O limite de desgaste é', 'de', 'mm', 'Quantos mm de desgaste são permitidos?'],
    ['A reserva de combustível deve ser', 'da capacidade de', 'L', 'Quantos litros são a reserva?'],
    ['O torque de encosto (snug) é', 'do torque final de', 'N·m', 'Qual é o torque de encosto?'],
    ['A bateria está carregada a', 'da capacidade de', 'Ah', 'Quantos Ah há na bateria?'],
    ['O desconto para a oficina é de', 'sobre', 'C$', 'Quantos C$ de desconto são?'],
  ];
  const [pre, mid, unit, ask] = ctxs[i % ctxs.length];
  const base = pick(r, [40, 50, 60, 80, 100, 120, 150, 160, 200, 240, 250, 300, 400, 500, 600, 800]);
  const p = pick(r, [1, 2, 5, 10, 12.5, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90]);
  const ans = base * p / 100;
  return ex({ prompt: `${pre} ${fmt(p)}% ${mid} ${base} ${unit}. ${ask}`,
    answer: ans, unit, tol: 0.005, absTol: 0.01,
    steps: [`Porcentagem quer dizer "em cada 100". Imagina ${base} ${unit} dividido em 100 pedacinhos iguais.`,
      `Um pedacinho só, ou seja 1%, vale ${base} ÷ 100 = ${fmt(base / 100, 2)} ${unit}.`,
      `Você quer ${fmt(p)} pedacinhos (${fmt(p)}%). Somar o mesmo valor ${fmt(p)} vezes é multiplicar: ${fmt(p)} × ${fmt(base / 100, 2)} = ${fmt(ans)} ${unit}.`,
      p === 10 ? `Atalho para guardar: 10% é só andar a vírgula uma casa para a esquerda.` :
      p === 50 ? `Atalho para guardar: 50% é metade — dividir por 2.` :
      p === 25 ? `Atalho para guardar: 25% é um quarto — dividir por 4.` :
      `Confira o tamanho: ${fmt(p)}% é ${p < 50 ? 'menos da metade' : p > 50 ? 'mais da metade' : 'metade'} de ${base}, e ${fmt(ans)} combina com isso.`],
    hint: `Ache primeiro quanto vale 1% de ${base}: divida por 100. Depois multiplique por ${fmt(p)}.`,
    traps: [p === 10
        ? { value: base / 100, msg: 'Isso é 1% só, um pedacinho. Você quer 10 pedacinhos: multiplique por 10.' }
        : { value: base / p, msg: 'Você dividiu pelo número da porcentagem. Primeiro ache 1% (divida por 100), depois pegue quantos pedacinhos a porcentagem pede.' },
            { value: base * p, msg: 'Você esqueceu o "em cada 100". Porcentagem pede dividir por 100 no caminho.' }] });
}

/* ---------- folha 8: porcentagem aumento/redução/quantos% — adaptada do piloto ---------- */
function gen8(r, i) {
  const kind = i % 5;
  if (kind === 0 || kind === 1) { // subir / descer p%
    const up = kind === 0;
    const base = pick(r, [80, 100, 120, 150, 200, 250, 300, 400, 500]), p = pick(r, [5, 10, 15, 20, 25, 30, 40]);
    const change = base * p / 100, ans = up ? base + change : base - change;
    return ex({ prompt: up ? `A tensão do cabo era ${base} lb e subiu ${p}% com o ajuste. Qual é a tensão agora?`
                           : `Um componente de ${base} lb perde ${p}% do peso na versão nova. Qual é o peso novo?`,
      answer: ans, unit: 'lb',
      steps: [`Primeiro descubra quanto é ${p}% de ${base} lb. Imagina ${base} lb dividido em 100 pedacinhos iguais.`,
        `Um pedacinho (1%) vale ${base} ÷ 100 = ${fmt(base / 100, 2)} lb. Então ${p} pedacinhos valem ${p} × ${fmt(base / 100, 2)} = ${fmt(change)} lb.`,
        up ? `A tensão subiu esse tanto. Some ao valor de antes: ${base} + ${fmt(change)} = ${fmt(ans)} lb.`
           : `O peso caiu esse tanto. Tire do valor de antes: ${base} − ${fmt(change)} = ${fmt(ans)} lb.`],
      hint: `Ache quanto vale ${p}% de ${base} e depois ${up ? 'some ao valor de antes' : 'tire do valor de antes'}.`,
      traps: [{ value: change, msg: 'Isso é só o tanto que ' + (up ? 'subiu' : 'caiu') + '. Ainda falta ' + (up ? 'somar ao' : 'tirar do') + ' valor de antes.' }] });
  }
  if (kind === 2) { // quantos % é (parte do total)
    const whole = pick(r, [40, 50, 80, 100, 125, 160, 200, 250, 400, 500]);
    const p = pick(r, [5, 10, 12.5, 15, 20, 25, 30, 40, 50, 60, 75, 80]);
    const part = whole * p / 100;
    const ctx = pick(r, [['parafusos inspecionados', 'estavam com o torque errado', 'dos parafusos'],
                        ['litros do tanque', 'já foram usados', 'do tanque'],
                        ['rebites da fileira', 'precisam ser trocados', 'dos rebites']]);
    return ex({ prompt: `De ${whole} ${ctx[0]}, ${fmt(part)} ${ctx[1]}. Que porcentagem ${ctx[2]} é essa?`,
      answer: p, unit: '%',
      steps: [`A pergunta é: que pedaço do total são esses ${fmt(part)}?`,
        `Divida o pedaço pelo total: ${fmt(part)} ÷ ${whole} = ${fmt(part / whole, 3)}. Isso diz que parte do todo eles são, escrito em decimal.`,
        `Porcentagem é esse mesmo pedaço, mas contado "em cada 100". Para traduzir, multiplique por 100: ${fmt(part / whole, 3)} × 100 = ${fmt(p)}%.`],
      hint: 'Divida a parte pelo total. Depois multiplique por 100 para falar "em cada 100".',
      traps: [{ value: whole / part * 100, msg: 'Você dividiu ao contrário. É o pedaço dividido pelo total, não o total pelo pedaço.' }] });
  }
  if (kind === 3) { // de old para new: quantos % subiu/caiu
    const oldV = pick(r, [40, 50, 80, 100, 125, 160, 200, 250, 400]);
    const p = pick(r, [5, 10, 20, 25, 40, 50]), up = r() < 0.5;
    const newV = up ? oldV * (1 + p / 100) : oldV * (1 - p / 100);
    const diff = Math.abs(newV - oldV);
    return ex({ prompt: `O consumo era ${fmt(oldV)} L/h e passou a ${fmt(newV)} L/h. De quantos por cento foi a ${up ? 'subida' : 'queda'}?`,
      answer: p, unit: '%',
      steps: [`Primeiro ache o tamanho da mudança: de ${fmt(oldV)} para ${fmt(newV)} são ${fmt(diff)} L/h de diferença.`,
        `Agora a pergunta é: essa diferença é que pedaço do valor de antes (${fmt(oldV)})? A comparação é sempre com o ponto de partida.`,
        `Divida a diferença pelo valor de antes: ${fmt(diff)} ÷ ${fmt(oldV)} = ${fmt(diff / oldV, 3)}.`,
        `Traduza para "em cada 100": ${fmt(diff / oldV, 3)} × 100 = ${p}%.`],
      hint: 'Ache a diferença e divida pelo valor de antes (o ponto de partida). Depois multiplique por 100.',
      traps: [{ value: Math.round(diff / newV * 10000) / 100, msg: 'Você comparou com o valor novo. Porcentagem de mudança compara com o ponto de partida, o valor de antes.' }] });
  }
  // kind 4: voltar atrás — dado o valor depois do aumento, achar o original
  const orig = pick(r, [50, 80, 100, 120, 150, 200, 250, 400]), p = pick(r, [10, 20, 25, 50]);
  const now = orig * (1 + p / 100);
  return ex({ prompt: `Depois de um aumento de ${p}%, o preço de uma peça ficou C$ ${fmt(now)}. Quanto custava antes do aumento?`,
    answer: orig, unit: 'C$', tol: 0.002, absTol: 0.01,
    steps: [`Pensa no preço antigo como 100 pedacinhos (100%). O aumento juntou mais ${p} pedacinhos, então o preço novo tem ${100 + p} pedacinhos.`,
      `Esses ${100 + p} pedacinhos valem C$ ${fmt(now)}. Um pedacinho só vale ${fmt(now)} ÷ ${100 + p} = C$ ${fmt(now / (100 + p), 2)}.`,
      `O preço antigo tinha 100 pedacinhos: 100 × ${fmt(now / (100 + p), 2)} = C$ ${fmt(orig)}.`,
      `Cuidado com a armadilha: tirar ${p}% do preço novo não volta ao antigo, porque a porcentagem mudou de base.`],
    hint: `O preço novo é ${100 + p}% do antigo. Divida por ${100 + p} para achar 1% e multiplique por 100.`,
    traps: [{ value: now * (1 - p / 100), msg: `Você tirou ${p}% do preço novo. Não volta: a porcentagem do aumento era sobre o preço antigo, que é menor.` }] });
}

/* ---------- folha 9: razão simplificar/comparar ---------- */
function gen9(r, i) {
  const kind = i % 5;
  if (kind === 0) { // simplificar razão de mistura, perguntar o segundo termo
    const a0 = pick(r, [2, 3, 4, 5, 10]), b0 = pick(r, [1, 2, 3, 5].filter(x => gcd(a0, x) === 1)) || 1;
    const k = pick(r, [2, 3, 4, 5, 6, 10]);
    return ex({ prompt: `Um selante é misturado com ${a0 * k} partes de base para ${b0 * k} partes de catalisador. Simplificando a razão, são ${a0} partes de base para quantas partes de catalisador?`,
      answer: b0, unit: 'partes', absTol: 0.01,
      steps: [`Razão é a receita da mistura: quanto de um para quanto do outro. ${a0 * k} para ${b0 * k} é a receita grande.`,
        `Simplificar é encolher a receita sem mudar o gosto: divida os dois lados pelo mesmo número. Aqui o ${k} divide os dois.`,
        `${a0 * k} ÷ ${k} = ${a0} partes de base, e ${b0 * k} ÷ ${k} = ${b0} partes de catalisador.`,
        `A receita pequena, ${a0} para ${b0}, faz a mesma mistura que a grande. Só é mais fácil de lembrar.`],
      hint: 'Divida os dois lados da razão pelo mesmo número, até não dar mais.',
      traps: [b0 * k - k === b0
        ? { value: b0 * k, msg: 'Você simplificou só um lado. Divida os dois lados pelo mesmo número.' }
        : { value: b0 * k - k, msg: 'Você subtraiu dos dois lados. Simplificar razão é dividir os dois lados pelo mesmo número.' }] });
  }
  if (kind === 1) { // razão de compressão / bypass: X:1
    const small = pick(r, [40, 50, 60, 80, 100]), ratio = pick(r, [6, 7, 8, 9, 10, 12, 15, 20]);
    const big = small * ratio;
    const comp = r() < 0.5;
    return ex({ prompt: comp ? `Num cilindro de treino, o volume com o pistão embaixo é ${big} cm³ e com o pistão em cima é ${small} cm³. Qual é a razão de compressão? (responda o número antes do :1, ex. 8 quer dizer 8:1)`
                             : `Num motor de treino, passam ${big} kg/s de ar pelo desvio (bypass) e ${small} kg/s pelo núcleo. Qual é a razão de bypass? (responda o número antes do :1)`,
      answer: ratio, unit: ':1', absTol: 0.01,
      steps: [`Razão de ${comp ? 'compressão' : 'bypass'} compara o tanto grande com o tanto pequeno: quantos pequenos cabem no grande?`,
        `"Quantos cabem" é dividir: ${big} ÷ ${small} = ${ratio}.`,
        `Ou seja, o tanto grande é ${ratio} vezes o pequeno. Escreve-se ${ratio}:1, lê-se "${ratio} para 1".`,
        comp ? `É o aperto do cilindro: o ar é espremido até ficar ${ratio} vezes menor.` : `É quanto ar contorna o núcleo para cada parte que atravessa o núcleo.`],
      hint: 'Divida o tanto grande pelo tanto pequeno. O resultado é o número antes do :1.',
      traps: [{ value: small / big, msg: 'Você dividiu ao contrário. A razão compara o grande com o pequeno: grande ÷ pequeno.' }] });
  }
  if (kind === 2) { // repartir total na razão a:b
    const a = pick(r, [2, 3, 4, 5]), b = pick(r, [1, 2, 3].filter(x => x !== a)), part = pick(r, [5, 10, 15, 20, 25]);
    const total = (a + b) * part, askA = r() < 0.5;
    return ex({ prompt: `Um total de ${total} L é repartido entre dois tanques na razão ${a}:${b} (o primeiro fica com a parte maior). Quantos litros vão para o ${askA ? 'primeiro' : 'segundo'} tanque?`,
      answer: (askA ? a : b) * part, unit: 'L',
      steps: [`Pensa na razão como fatias de bolo: o primeiro tanque leva ${a} fatias, o segundo leva ${b} fatias. Juntos são ${a} + ${b} = ${a + b} fatias.`,
        `Cada fatia vale o total repartido pelas fatias: ${total} ÷ ${a + b} = ${part} L por fatia.`,
        `O ${askA ? 'primeiro' : 'segundo'} tanque leva ${askA ? a : b} fatias: ${askA ? a : b} × ${part} = ${(askA ? a : b) * part} L.`],
      hint: `Some as fatias (${a} + ${b}), ache quanto vale 1 fatia e multiplique pelas fatias do tanque pedido.`,
      traps: [{ value: total / 2, msg: 'Você repartiu meio a meio. A razão não é igual: um tanque leva mais fatias que o outro.' },
              { value: (askA ? b : a) * part, msg: 'Isso é a parte do outro tanque. Confira qual tanque a pergunta pede.' }] });
  }
  if (kind === 3) { // comparar duas razões: qual mistura é mais forte (resposta: partes por 1)
    const strong = pick(r, [8, 10, 12, 15, 20, 25]), weak = pick(r, [4, 5, 6, 8, 10].filter(x => x < strong)) || 4;
    const k1 = pick(r, [2, 3, 4, 5]), k2 = pick(r, [2, 3, 4, 5]);
    return ex({ prompt: `Mistura A: ${strong * k1} partes de combustível para ${k1} de óleo. Mistura B: ${weak * k2} partes de combustível para ${k2} de óleo. Na mistura mais "rica" em óleo (a que tem menos combustível para cada parte de óleo), quantas partes de combustível vão para cada 1 parte de óleo?`,
      answer: weak, unit: 'partes', absTol: 0.01,
      steps: [`Para comparar receitas, deixe as duas falando a mesma língua: quantas partes de combustível para 1 parte só de óleo.`,
        `Mistura A: divida os dois lados por ${k1}. Fica ${strong} para 1.`,
        `Mistura B: divida os dois lados por ${k2}. Fica ${weak} para 1.`,
        `Quem tem menos combustível para o mesmo óleo é a mais rica em óleo: a mistura B, com ${weak} partes de combustível para cada 1 de óleo.`],
      hint: 'Simplifique as duas razões até o óleo virar 1. Depois compare.',
      traps: [{ value: strong, msg: 'Essa é a mistura com mais combustível por óleo, ou seja, a menos rica em óleo. A pergunta pede a mais rica.' }] });
  }
  // kind 4: engrenagens — razão de dentes e voltas
  const ratio = pick(r, [2, 3, 4, 5, 6]), small = pick(r, [12, 15, 18, 20, 24, 30]), big = small * ratio;
  if (r() < 0.5) {
    const bigTurns = pick(r, [2, 3, 4, 5, 10]), smallTurns = bigTurns * ratio;
    return ex({ prompt: `Uma engrenagem pequena de ${small} dentes engrena numa grande de ${big} dentes. Quando a pequena dá ${smallTurns} voltas, quantas voltas dá a grande?`,
      answer: bigTurns, unit: 'voltas', absTol: 0.01,
      steps: [`Primeiro a razão entre os dentes: ${big} ÷ ${small} = ${ratio}. A grande tem ${ratio} vezes mais dentes que a pequena.`,
        `Dente com dente: para a grande dar 1 volta, todos os ${big} dentes dela precisam passar. Nesse tempo, a pequena gira ${ratio} vezes.`,
        `Então a grande gira ${ratio} vezes mais devagar. Se a pequena deu ${smallTurns} voltas, a grande deu ${smallTurns} ÷ ${ratio} = ${bigTurns} voltas.`],
      hint: `Ache a razão dos dentes (${big} ÷ ${small}). A grande gira esse tanto de vezes mais devagar: divida as voltas da pequena.`,
      traps: [{ value: smallTurns * ratio, msg: 'Você multiplicou. A engrenagem grande gira mais devagar, não mais rápido: divida pela razão.' }] });
  }
  return ex({ prompt: `Uma engrenagem pequena tem ${small} dentes e a grande tem ${big} dentes. Qual é a razão entre elas? (responda quantos dentes da grande há para cada 1 dente da pequena, ex. 3 quer dizer 3:1)`,
    answer: ratio, unit: ':1', absTol: 0.01,
    steps: [`Razão aqui é: quantas vezes a grande é maior que a pequena?`,
      `"Quantas vezes cabe" é dividir: ${big} ÷ ${small} = ${ratio}.`,
      `A razão é ${ratio}:1. Para cada volta da grande, a pequena dá ${ratio} voltas — é assim que a razão de dentes vira razão de velocidade.`],
    hint: 'Divida os dentes da grande pelos dentes da pequena.',
    traps: [{ value: small / big, msg: 'Você dividiu ao contrário. É dentes da grande ÷ dentes da pequena.' }] });
}

/* ---------- folha 10: proporção / regra de três — adaptada do piloto ---------- */
function gen10(r, i) {
  const kind = i % 5;
  if (kind === 0) { // consumo: total em h2
    const rate = pick(r, [20, 25, 30, 40, 45, 50, 60, 75, 80, 90, 100]);
    const h1 = pick(r, [2, 3, 4, 5]); let h2 = pick(r, [3, 4, 5, 6, 7, 8]); if (h2 === h1) h2 += 1;
    return ex({ prompt: `O avião gasta ${rate * h1} L de combustível em ${h1} h de voo, gastando sempre do mesmo jeito. Quanto ele gasta em ${h2} h?`,
      answer: rate * h2, unit: 'L',
      steps: [`Se ele gasta do mesmo jeito, cada hora gasta a mesma quantidade.`,
        `Descubra quanto ele gasta em 1 hora só: reparta ${rate * h1} L pelas ${h1} h. ${rate * h1} ÷ ${h1} = ${rate} L por hora.`,
        `Em ${h2} h, ele gasta esse tanto ${h2} vezes: ${rate} × ${h2} = ${rate * h2} L.`],
      hint: 'Primeiro descubra quanto ele gasta em 1 hora só. Depois multiplique pelas horas.',
      traps: [{ value: rate * h2 / h1, msg: 'Confira a ordem: primeiro divida para achar o gasto de 1 hora, depois multiplique pelas horas novas.' }] });
  }
  if (kind === 1) { // receita de selante escalada
    const a = pick(r, [2, 3, 4, 5, 10]), b = pick(r, [1, 2, 3, 5].filter(x => x !== a)) || 1, mult = pick(r, [2, 3, 4, 5, 6, 8]);
    return ex({ prompt: `Um selante é misturado assim: ${a} partes de base para ${b} parte${b > 1 ? 's' : ''} de catalisador. Se você usar ${a * mult} partes de base, quantas partes de catalisador precisa?`,
      answer: b * mult, unit: 'partes', absTol: 0.01,
      steps: [`Pensa numa receita de bolo. Se você faz a receita ${mult} vezes, todos os ingredientes crescem ${mult} vezes.`,
        `Quantas vezes a receita cresceu? A base foi de ${a} para ${a * mult}: ${a * mult} ÷ ${a} = ${mult} vezes.`,
        `Então o catalisador também cresce ${mult} vezes: ${b} × ${mult} = ${b * mult} partes.`],
      hint: 'Quantas vezes a receita cresceu? O catalisador cresce o mesmo tanto de vezes.',
      traps: [{ value: b + (a * mult - a), msg: 'Você somou a diferença. Receita não soma — a receita inteira se repete, então multiplique.' }] });
  }
  if (kind === 2) { // preço por litro
    const price = pick(r, [4, 5, 6, 8, 10, 12, 15, 20, 25]), q1 = pick(r, [2, 4, 5, 10]);
    let q2 = pick(r, [3, 6, 7, 8, 9, 12, 15]); if (q2 === q1) q2 += 1;
    return ex({ prompt: `${q1} L de óleo custam C$ ${price * q1}. Quanto custam ${q2} L, pelo mesmo preço?`,
      answer: price * q2, unit: 'C$',
      steps: [`O preço por litro é sempre o mesmo. Então primeiro descubra quanto custa 1 litro só.`,
        `Reparta C$ ${price * q1} pelos ${q1} L: ${price * q1} ÷ ${q1} = C$ ${price} por litro.`,
        `Agora são ${q2} L, cada um custando C$ ${price}: ${q2} × ${price} = C$ ${price * q2}.`],
      hint: 'Primeiro ache o preço de 1 litro só. Depois multiplique pelos litros.',
      traps: [{ value: price * q1 * q2, msg: 'Você multiplicou direto, sem achar o preço de 1 litro. Primeiro divida o preço pelos litros.' }] });
  }
  if (kind === 3) { // incógnita é o tempo (autonomia simples)
    const rate = pick(r, [20, 25, 30, 40, 50, 60, 75, 80, 100]), h = pick(r, [2, 3, 4, 5, 6, 8]);
    const fuel = rate * h, h1 = pick(r, [2, 3, 4]);
    return ex({ prompt: `Um avião gasta ${rate * h1} L em ${h1} h, sempre do mesmo jeito. Com ${fuel} L úteis no tanque, quantas horas ele voa?`,
      answer: h, unit: 'h', absTol: 0.01,
      steps: [`Primeiro o gasto de 1 hora só: ${rate * h1} ÷ ${h1} = ${rate} L por hora.`,
        `Agora a pergunta é: quantos trechos de 1 hora, cada um gastando ${rate} L, cabem nos ${fuel} L?`,
        `"Quantos cabem" é dividir: ${fuel} ÷ ${rate} = ${h} trechos. Cada trecho é 1 hora: ${h} h de voo.`],
      hint: 'Ache o gasto de 1 hora. Depois divida o combustível pelo gasto de cada hora.',
      traps: [{ value: fuel * rate, msg: 'Você multiplicou. A pergunta é quantas horas cabem no tanque: divida o combustível pelo gasto por hora.' }] });
  }
  // kind 4: proporção inversa — mais mecânicos, menos tempo
  const m1 = pick(r, [2, 3, 4]), t1 = pick(r, [6, 8, 12, 24]), work = m1 * t1;
  const m2 = pick(r, [2, 3, 4, 6, 8].filter(x => x !== m1 && work % x === 0)) || m1 * 2;
  const t2 = work / m2;
  return ex({ prompt: `${m1} mecânicos fazem uma inspeção em ${t1} h, trabalhando no mesmo ritmo. Se forem ${m2} mecânicos, em quantas horas fazem a mesma inspeção?`,
    answer: t2, unit: 'h', absTol: 0.01,
    steps: [`Cuidado: aqui é o contrário do combustível. Mais mecânicos não é mais tempo — é menos tempo. O trabalho total é o mesmo.`,
      `Conte o trabalho em "horas de um mecânico só": ${m1} mecânicos × ${t1} h = ${work} horas de trabalho de uma pessoa.`,
      `Reparta esse trabalho pelos ${m2} mecânicos: ${work} ÷ ${m2} = ${t2} h.`,
      `Na vida real há limite (nem todo mundo cabe no mesmo painel), mas na conta da prova é assim: um sobe, o outro desce, e o produto fica igual.`],
    hint: 'Ache o trabalho total (mecânicos × horas) e reparta pelos mecânicos novos.',
    traps: [{ value: Math.round(t1 * m2 / m1 * 100) / 100, msg: 'Você fez proporção direta. Aqui é inversa: mais mecânicos, menos tempo. O trabalho total é que fica igual.' }] });
}

/* ---------- folha 11A: média simples (sec. 9.5) ---------- */
function gen11A(r, i) {
  const kind = i % 4;
  if (kind === 0 || kind === 2) { // média de medições / consumos (resposta primeiro)
    const n = kind === 0 ? pick(r, [3, 4, 4, 5]) : pick(r, [3, 4, 5, 6]);
    const mean = kind === 0 ? ri(r, 20, 90) / 10 : pick(r, [30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100]);
    // desvios que somam zero
    const devs = []; let acc = 0;
    for (let k = 0; k < n - 1; k++) { const d = kind === 0 ? ri(r, -8, 8) / 10 : pick(r, [-15, -10, -5, 0, 5, 10, 15]); devs.push(d); acc += d; }
    devs.push(kind === 0 ? Math.round(-acc * 10) / 10 : -acc);
    const vals = devs.map(d => Math.round((mean + d) * 10) / 10);
    if (vals.some(v => v <= 0) || new Set(vals).size === 1) return gen11A(r, i + 4);
    const sum = Math.round(vals.reduce((s, v) => s + v, 0) * 10) / 10;
    const list = vals.map(v => fmt(v, kind === 0 ? 1 : 0)).join(', ');
    return ex({ prompt: kind === 0
        ? `Você mediu a mesma folga ${n} vezes e achou: ${list} mm. Qual é a folga média?`
        : `Em ${n} voos iguais, o consumo foi: ${list} L por voo. Qual é o consumo médio por voo?`,
      answer: mean, unit: kind === 0 ? 'mm' : 'L', tol: 0.002, absTol: 0.01,
      steps: [`Média é repartir igual: junta tudo num monte só e reparte igualmente por todos, como se cada um tivesse ficado com o mesmo tanto.`,
        `Primeiro junte tudo: ${vals.map(v => fmt(v, kind === 0 ? 1 : 0)).join(' + ')} = ${fmt(sum, kind === 0 ? 1 : 0)} ${kind === 0 ? 'mm' : 'L'}.`,
        `Agora reparta pelos ${n} ${kind === 0 ? 'medidas' : 'voos'}: ${fmt(sum, kind === 0 ? 1 : 0)} ÷ ${n} = ${fmt(mean, kind === 0 ? 1 : 0)} ${kind === 0 ? 'mm' : 'L'}.`,
        `Confira: a média tem de ficar entre o menor e o maior valor. ${fmt(mean, kind === 0 ? 1 : 0)} fica entre ${fmt(Math.min(...vals), kind === 0 ? 1 : 0)} e ${fmt(Math.max(...vals), kind === 0 ? 1 : 0)} — faz sentido.`],
      hint: 'Some todos os valores e divida por quantos são.',
      traps: [{ value: sum, msg: 'Isso é a soma. Média é a soma repartida igualmente: ainda falta dividir por quantos são.' },
              { value: Math.round(sum / (n - 1) * 100) / 100, msg: `Você dividiu por ${n - 1}. São ${n} valores — divida por ${n}.` }] });
  }
  if (kind === 1) { // achar o valor que falta, dada a média
    const n = pick(r, [3, 4, 5]), mean = pick(r, [20, 25, 30, 40, 50, 60, 80, 100]);
    const devs = []; let acc = 0;
    for (let k = 0; k < n - 2; k++) { const d = pick(r, [-10, -5, 0, 5, 10]); devs.push(d); acc += d; }
    const lastDev = pick(r, [-10, -5, 5, 10]); devs.push(lastDev); acc += lastDev;
    const missing = mean - acc;
    const known = devs.map(d => mean + d);
    if (missing <= 0 || missing === mean || known.some(v => v <= 0)) return gen11A(r, i + 4);
    const sumKnown = known.reduce((s, v) => s + v, 0), total = mean * n;
    return ex({ prompt: `A média de ${n} voos foi ${mean} L por voo. Nos primeiros ${n - 1} voos o consumo foi: ${known.join(', ')} L. Quanto foi o consumo do último voo?`,
      answer: missing, unit: 'L',
      steps: [`Média é repartir igual. Se a média de ${n} voos é ${mean} L, o total dos ${n} voos é ${n} × ${mean} = ${total} L.`,
        `Some os voos que você conhece: ${known.join(' + ')} = ${sumKnown} L.`,
        `O último voo é o que falta para fechar o total: ${total} − ${sumKnown} = ${missing} L.`],
      hint: `Primeiro ache o total: média × quantidade de voos. Depois tire os voos conhecidos.`,
      traps: [{ value: mean, msg: 'O último voo não é igual à média — ele é o que falta para o total fechar. Ache o total primeiro.' }] });
  }
  // kind 3: total a partir da média
  const n = pick(r, [3, 4, 5, 6, 8, 10]), mean = pick(r, [15, 20, 25, 30, 40, 45, 50, 60, 75, 90, 120]);
  const ctx = pick(r, [['voos', 'L de combustível'], ['dias de inspeção', 'h de trabalho'], ['trechos', 'km']]);
  return ex({ prompt: `Em ${n} ${ctx[0]}, a média foi ${mean} ${ctx[1].split(' ')[0]} por ${ctx[0] === 'voos' ? 'voo' : ctx[0] === 'trechos' ? 'trecho' : 'dia'}. Qual foi o total de ${ctx[1]}?`,
    answer: mean * n, unit: ctx[1].split(' ')[0],
    steps: [`Média é o tanto que cada um teria se tudo fosse repartido igual: ${mean} ${ctx[1].split(' ')[0]} para cada um dos ${n}.`,
      `Para voltar ao total, junte esse tanto ${n} vezes. Somar o mesmo tanto muitas vezes é multiplicar.`,
      `${n} × ${mean} = ${mean * n} ${ctx[1].split(' ')[0]} no total.`],
    hint: 'Total é média vezes a quantidade.',
    traps: [{ value: mean / n, msg: 'Você dividiu. Para sair da média e chegar ao total, multiplique pela quantidade.' }] });
}

/* ---------- folha 11B: média ponderada (sec. 9.5) ---------- */
function gen11B(r, i) {
  const kind = i % 4;
  if (kind === 0 || kind === 2) { // consumo médio por trecho (2 ou 3 trechos)
    const t1 = pick(r, [1, 2, 2, 3]), t2 = pick(r, [1, 1, 2, 3].filter(x => x !== t1)) || 1;
    const avg = pick(r, [35, 40, 45, 50, 55, 60, 70, 80]);
    const d = pick(r, [5, 10, 15, 20]) * (r() < 0.5 ? 1 : -1);
    const r1 = avg + d, r2 = avg - d * t1 / t2; // média ponderada = avg, resposta primeiro
    if (r1 <= 0 || r2 <= 0 || !Number.isInteger(r2) || r1 === r2) return gen11B(r, i + 4);
    const tot = r1 * t1 + r2 * t2, tt = t1 + t2;
    if (kind === 2) { // três trechos: junta um trecho na média
      const t3 = pick(r, [1, 2]), tot3 = tot + avg * t3, tt3 = tt + t3;
      return ex({ prompt: `Um voo teve três trechos: ${t1} h a ${r1} L/h, ${t2} h a ${r2} L/h e ${t3} h a ${avg} L/h. Qual foi o consumo médio do voo inteiro, em L/h?`,
        answer: avg, unit: 'L/h',
        steps: [`Média ponderada é isto: quem fica mais tempo na mesa come mais. O trecho mais longo conta mais na média.`,
          `Primeiro ache o combustível de cada trecho. Trecho 1: ${t1} × ${r1} = ${r1 * t1} L. Trecho 2: ${t2} × ${r2} = ${r2 * t2} L. Trecho 3: ${t3} × ${avg} = ${avg * t3} L.`,
          `Some o combustível: ${r1 * t1} + ${r2 * t2} + ${avg * t3} = ${tot3} L. Some o tempo: ${t1} + ${t2} + ${t3} = ${tt3} h.`,
          `Consumo médio é combustível total repartido pelo tempo total: ${tot3} ÷ ${tt3} = ${avg} L/h.`,
          `Não é a média simples dos três consumos, porque os trechos não duraram o mesmo tempo.`],
        hint: 'Ache o combustível de cada trecho, some tudo e divida pelo tempo total.',
        traps: [{ value: Math.round((r1 + r2 + avg) / 3 * 100) / 100, msg: 'Você fez a média simples dos consumos. Os trechos têm tempos diferentes — quem fica mais tempo conta mais. Some o combustível e divida pelo tempo total.' }] });
    }
    return ex({ prompt: `Um voo teve dois trechos: ${t1} h a ${r1} L/h e ${t2} h a ${r2} L/h. Qual foi o consumo médio do voo inteiro, em L/h?`,
      answer: avg, unit: 'L/h',
      steps: [`Média ponderada é isto: quem fica mais tempo na mesa come mais. O trecho de ${Math.max(t1, t2)} h pesa mais na média que o de ${Math.min(t1, t2)} h.`,
        `Primeiro ache o combustível de cada trecho. Trecho 1: ${t1} × ${r1} = ${r1 * t1} L. Trecho 2: ${t2} × ${r2} = ${r2 * t2} L.`,
        `Some o combustível: ${r1 * t1} + ${r2 * t2} = ${tot} L. Some o tempo: ${t1} + ${t2} = ${tt} h.`,
        `Consumo médio é o total repartido pelo tempo total: ${tot} ÷ ${tt} = ${avg} L/h.`,
        `Repare: não é (${r1} + ${r2}) ÷ 2 = ${fmt((r1 + r2) / 2, 1)}. Isso só valeria se os dois trechos durassem o mesmo tempo.`],
      hint: 'Ache o combustível de cada trecho, some tudo e divida pelo tempo total. Não faça a média das médias.',
      traps: [{ value: (r1 + r2) / 2, msg: 'Você fez a média simples dos dois consumos. Os trechos têm tempos diferentes — o mais longo conta mais. Some o combustível e divida pelo tempo total.' }] });
  }
  if (kind === 1) { // preço médio ponderado por quantidade
    const q1 = pick(r, [10, 20, 30, 40, 50]), q2 = pick(r, [10, 20, 30, 40, 50].filter(x => x !== q1)) || 20;
    const avg = pick(r, [4, 5, 6, 8, 10, 12]), d = pick(r, [1, 2, 3]) * (r() < 0.5 ? 1 : -1);
    const p1 = avg + d, p2 = avg - d * q1 / q2;
    if (p1 <= 0 || p2 <= 0 || !Number.isInteger(p2)) return gen11B(r, i + 4);
    const tot = p1 * q1 + p2 * q2, tq = q1 + q2;
    return ex({ prompt: `Você comprou ${q1} parafusos a C$ ${p1} cada um e depois ${q2} parafusos iguais a C$ ${p2} cada um. Qual foi o preço médio por parafuso?`,
      answer: avg, unit: 'C$',
      steps: [`Preço médio não é a média dos dois preços, porque você comprou quantidades diferentes de cada um. Quem tem mais parafusos conta mais.`,
        `Primeiro o gasto de cada compra: ${q1} × ${p1} = C$ ${p1 * q1} e ${q2} × ${p2} = C$ ${p2 * q2}.`,
        `Gasto total: ${p1 * q1} + ${p2 * q2} = C$ ${tot}. Parafusos no total: ${q1} + ${q2} = ${tq}.`,
        `Preço médio é o gasto total repartido pelos parafusos: ${tot} ÷ ${tq} = C$ ${avg} por parafuso.`],
      hint: 'Ache o gasto total e a quantidade total. Divida um pelo outro.',
      traps: [{ value: (p1 + p2) / 2, msg: 'Você fez a média simples dos preços. As quantidades são diferentes — a compra maior pesa mais na média.' }] });
  }
  // kind 3: achar o consumo do segundo trecho, dada a média
  const t1 = pick(r, [1, 2, 3]), t2 = pick(r, [1, 2, 3].filter(x => x !== t1)) || 1;
  const avg = pick(r, [40, 45, 50, 55, 60, 70]), d = pick(r, [5, 10, 15]) * (r() < 0.5 ? 1 : -1);
  const r1 = avg + d, r2 = avg - d * t1 / t2;
  if (r1 <= 0 || r2 <= 0 || !Number.isInteger(r2)) return gen11B(r, i + 4);
  const tot = avg * (t1 + t2);
  return ex({ prompt: `Um voo de ${t1 + t2} h teve consumo médio de ${avg} L/h. No primeiro trecho, de ${t1} h, o consumo foi ${r1} L/h. Qual foi o consumo no segundo trecho, de ${t2} h, em L/h?`,
    answer: r2, unit: 'L/h',
    steps: [`Se a média do voo inteiro é ${avg} L/h em ${t1 + t2} h, o combustível total foi ${avg} × ${t1 + t2} = ${tot} L.`,
      `O primeiro trecho gastou ${t1} × ${r1} = ${r1 * t1} L.`,
      `Sobrou para o segundo trecho: ${tot} − ${r1 * t1} = ${tot - r1 * t1} L, gastos em ${t2} h.`,
      `Consumo do segundo trecho: ${tot - r1 * t1} ÷ ${t2} = ${r2} L/h.`],
    hint: 'Ache o combustível total pela média, tire o primeiro trecho e divida pelo tempo do segundo.',
    traps: [{ value: 2 * avg - r1, msg: 'Isso valeria se os trechos durassem o mesmo tempo. Eles não duram — trabalhe com o combustível total.' }] });
}

/* ---------- folha 12: fatores, múltiplos, MDC/MMC ---------- */
function gen12(r, i) {
  const kind = i % 5;
  const coprimePair = () => { const a = pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]); const b = pick(r, [3, 4, 5, 7, 8, 9, 11, 13].filter(x => gcd(a, x) === 1 && x !== a)) || 5; return [a, b]; };
  if (kind === 0) { // MDC: cortar barras em pedaços iguais, o maior possível
    const g = pick(r, [6, 8, 10, 12, 15, 20, 24, 25, 30]), [a, b] = coprimePair();
    const A = g * a, B = g * b;
    return ex({ prompt: `Você tem duas barras, uma de ${A} cm e outra de ${B} cm. Quer cortar as duas em pedaços todos do mesmo tamanho, o maior possível, sem sobrar nada. Que tamanho tem cada pedaço?`,
      answer: g, unit: 'cm', absTol: 0.01,
      steps: [`Fator de um número é um número que divide ele sem sobrar nada. Por exemplo, os fatores de 12 são 1, 2, 3, 4, 6 e 12.`,
        `O tamanho do pedaço tem de dividir as duas barras sem sobra. Então ele é um fator comum de ${A} e de ${B}.`,
        `Você quer o maior deles: o maior divisor comum, o MDC. MDC de ${A} e ${B} é ${g}.`,
        `Confira: ${A} ÷ ${g} = ${a} pedaços e ${B} ÷ ${g} = ${b} pedaços. Não sobra nada, e pedaço maior que ${g} já não divide as duas.`],
      hint: 'O pedaço tem de dividir as duas barras sem sobra. Ache o maior número que divide as duas: o MDC.',
      traps: [{ value: lcm(A, B), msg: 'Isso é o MMC, o encontro dos múltiplos. Aqui você corta para baixo: é o maior divisor comum, o MDC.' },
              Math.abs(a - b) === 1
                ? { value: g * 2, msg: 'Esse tamanho não divide as duas barras sem sobra. Ache o maior número que divide as duas: o MDC.' }
                : { value: Math.abs(A - B), msg: 'A diferença não divide as duas barras sem sobra. Ache o maior número que divide as duas: o MDC.' }] });
  }
  if (kind === 1) { // MMC: inspeções que coincidem
    const g = pick(r, [2, 3, 4, 5, 6]), [a, b] = coprimePair();
    const A = g * a, B = g * b, ans = lcm(A, B);
    return ex({ prompt: `Uma inspeção se repete a cada ${A} h de voo e outra a cada ${B} h. As duas foram feitas juntas hoje. Daqui a quantas horas de voo elas caem juntas de novo, pela primeira vez?`,
      answer: ans, unit: 'h', absTol: 0.01,
      steps: [`Múltiplo de um número é ele vezes 1, vezes 2, vezes 3... Os múltiplos de ${A} são ${A}, ${A * 2}, ${A * 3}, ${A * 4}... São as horas em que a primeira inspeção cai.`,
        `Os múltiplos de ${B} são ${B}, ${B * 2}, ${B * 3}, ${B * 4}... São as horas da segunda inspeção.`,
        `Você procura a primeira hora que aparece nas duas listas: o menor múltiplo comum, o MMC. MMC de ${A} e ${B} é ${ans}.`,
        `Confira: ${ans} ÷ ${A} = ${ans / A} repetições da primeira e ${ans} ÷ ${B} = ${ans / B} da segunda. Daqui a ${ans} h, as duas caem juntas.`],
      hint: 'Liste os múltiplos de cada intervalo e ache o primeiro número que aparece nas duas listas: o MMC.',
      traps: [{ value: gcd(A, B), msg: 'Isso é o MDC, que serve para cortar em pedaços. Aqui as inspeções se encontram para a frente: é o MMC.' },
              { value: A * B, msg: 'Multiplicar os dois dá um encontro, mas não o primeiro. O MMC é o menor múltiplo comum.' }] });
  }
  if (kind === 2) { // contar fatores/divisores
    const N = pick(r, [12, 18, 20, 24, 30, 36, 40, 48, 60, 72, 84, 96, 100, 120]);
    const divs = []; for (let d = 1; d <= N; d++) if (N % d === 0) divs.push(d);
    return ex({ prompt: `Quantos divisores (fatores) tem o número ${N}? Conte também o 1 e o próprio ${N}.`,
      answer: divs.length, unit: 'divisores', absTol: 0.01,
      steps: [`Divisor de ${N} é um número que divide ${N} sem sobrar nada.`,
        `Teste um por um, com calma: ${divs.map(d => `${N} ÷ ${d} = ${N / d}`).join('; ')}.`,
        `Os divisores são: ${divs.join(', ')}.`,
        `Contando: são ${divs.length} divisores. Repare que eles vêm em pares que multiplicam para ${N}.`],
      hint: 'Teste quais números dividem sem sobra, um por um, sem esquecer o 1 e o próprio número.',
      traps: [{ value: divs.length - 2, msg: 'Você esqueceu de contar o 1 e o próprio número. Eles também são divisores.' }] });
  }
  if (kind === 3) { // MDC: kits iguais com dois estoques
    const g = pick(r, [4, 5, 6, 8, 10, 12, 15, 20]), [a, b] = coprimePair();
    const A = g * a, B = g * b;
    return ex({ prompt: `Você tem ${A} parafusos e ${B} porcas. Quer montar o maior número possível de kits iguais, usando tudo, sem sobrar peça. Quantos kits consegue montar?`,
      answer: g, unit: 'kits', absTol: 0.01,
      steps: [`Cada kit leva o mesmo tanto de parafusos e o mesmo tanto de porcas. O número de kits tem de dividir ${A} sem sobra e também dividir ${B} sem sobra.`,
        `Você quer o maior número de kits: o maior divisor comum de ${A} e ${B}, o MDC, que é ${g}.`,
        `Confira: cada kit leva ${A} ÷ ${g} = ${a} parafusos e ${B} ÷ ${g} = ${b} porcas. ${g} kits, e não sobra nada.`],
      hint: 'O número de kits divide os dois estoques sem sobra. Ache o maior divisor comum: o MDC.',
      traps: [{ value: lcm(A, B), msg: 'Isso é o MMC. Montar kits é repartir para baixo: maior divisor comum, o MDC.' }] });
  }
  // kind 4: MMC engrenagens — dentes alinham de novo / voltas
  const g = pick(r, [2, 3, 4, 6]), [a, b] = coprimePair();
  const A = g * a, B = g * b, ans = lcm(A, B) / A;
  return ex({ prompt: `Duas engrenagens engrenam: a primeira tem ${A} dentes e a segunda tem ${B} dentes. Você marca um dente de cada uma, bem no ponto de contato. Quantas voltas a primeira engrenagem dá até os dois dentes marcados se encontrarem de novo no mesmo ponto?`,
    answer: ans, unit: 'voltas', absTol: 0.01,
    steps: [`Cada volta da primeira engrenagem faz passar ${A} dentes pelo ponto de contato. Os encontros possíveis são nos múltiplos de ${A}: ${A}, ${A * 2}, ${A * 3}... dentes.`,
      `A segunda engrenagem volta ao dente marcado a cada ${B} dentes: múltiplos de ${B}: ${B}, ${B * 2}, ${B * 3}...`,
      `O primeiro encontro é o menor múltiplo comum de ${A} e ${B}: o MMC é ${lcm(A, B)} dentes.`,
      `A primeira engrenagem passa ${A} dentes por volta, então são ${lcm(A, B)} ÷ ${A} = ${ans} voltas até os dentes marcados se encontrarem.`],
    hint: 'Ache o MMC dos dentes (o primeiro encontro) e divida pelos dentes da primeira engrenagem.',
    traps: [{ value: lcm(A, B), msg: 'Isso é a quantidade de dentes até ao encontro. A pergunta pede voltas da primeira: divida pelos dentes dela.' },
            { value: a, msg: 'Isso é quantas voltas dá a segunda engrenagem. A pergunta pede as voltas da primeira.' }] });
}

export const LEVEL0 = [
  { id: '1', n: 1, level: LV, title: 'Quatro operações e ordem', en: 'Four operations — order',
    objective: 'Somar, subtrair, multiplicar e dividir na ordem certa, com e sem parênteses.',
    scenario: 'Quase toda conta da prova junta duas ou três operações. Fazer na ordem errada dá uma resposta errada com números certos.',
    idea: 'Pensa numa fila com prioridade. Os grupos (× e ÷) passam na frente, porque primeiro você conta quantos há em cada grupo. Depois vêm juntar e tirar (+ e −), da esquerda para a direita. Os parênteses são um cercadinho: dentro deles resolve-se antes de tudo.',
    formula: '1º ( ) · 2º × ÷ · 3º + −', method: 'Parênteses primeiro. Depois multiplicar e dividir. Por último somar e subtrair, da esquerda para a direita.', gen: gen1 },
  { id: '2', n: 2, level: LV, title: 'Números com sinal', en: 'Signed numbers',
    objective: 'Trabalhar com números negativos: temperaturas abaixo de zero e braços à frente do datum.',
    scenario: 'No inverno canadense a temperatura vive abaixo de zero, e no peso e balanceamento tudo o que está à frente do datum tem braço negativo. O sinal faz parte do número.',
    idea: 'Pensa numa régua com o zero no meio. De um lado, positivos; do outro, negativos. O sinal só diz de que lado do zero você está. Somar é andar para um lado; subtrair é andar para o outro. Tirar um negativo é andar ao contrário do contrário: acaba somando.',
    formula: 'a − (−b) = a + b · positivo × negativo = negativo', method: 'Localize o ponto na régua, ande os passos que a conta pede e veja de que lado do zero você parou.', gen: gen2 },
  { id: '3', n: 3, level: LV, title: 'Frações: somar e subtrair', en: 'Fractions — shims',
    objective: 'Somar e tirar espessuras escritas em frações de polegada, como os calços (shims) do hangar.',
    scenario: 'O manual pede uma folga exata e você tem calços de várias espessuras em fração. Somar a fração errada é deixar a folga errada.',
    idea: 'Fração é pedaço de um inteiro. Pensa numa pizza: o número de baixo diz em quantas fatias iguais ela foi cortada; o número de cima diz quantas fatias você pegou. Para somar fatias, elas precisam ter o mesmo tamanho. Se não têm, corte mais fino até ficarem iguais — e aí é só contar.',
    formula: 'a/b ± c/d → pedaços do mesmo tamanho', method: 'Deixe os pedaços do mesmo tamanho, conte quantos pedacinhos cada fração tem, e some ou tire só a quantidade de pedacinhos.', gen: gen3 },
  { id: '4', n: 4, level: LV, title: 'Frações: multiplicar, dividir, simplificar', en: 'Fractions — multiply & divide',
    objective: 'Pegar fração de um valor, multiplicar e dividir frações e simplificar sem mudar o tamanho.',
    scenario: 'Encher 3/4 do tanque, cortar calços de 1/8 de uma barra, simplificar o 12/32 do desenho antigo: é a mesma família de gestos.',
    idea: 'Multiplicar fração é pegar pedaço de pedaço: cima vezes cima, baixo vezes baixo. Dividir por fração é perguntar "quantos pedaços cabem": vire a fração de cabeça para baixo e multiplique. Simplificar é juntar pedacinhos em pedaços maiores, dividindo cima e baixo pelo mesmo número.',
    formula: 'a/b × c/d = (a×c)/(b×d) · ÷ fração = × fração virada', method: 'Pedaço de pedaço multiplica direto. Quantos cabem: vire e multiplique. Simplificar: divida cima e baixo pelo mesmo número.', gen: gen4 },
  { id: '5', n: 5, level: LV, title: 'Fração ↔ decimal', en: 'Fraction ↔ decimal (64ths)',
    objective: 'Passar de frações de 64 avos, como vem no desenho, para decimal, como mostra o micrômetro — e voltar.',
    scenario: 'O desenho fala em pedacinhos de 1/64. O micrômetro fala em decimal. É o mesmo tamanho, com dois nomes. Você precisa traduzir sem errar.',
    idea: 'Imagina 1 in de régua dividido em 64 pedacinhos iguais. 59/64 quer dizer: peguei 59 pedacinhos. Decimal é só outro jeito de escrever o mesmo tamanho. Um pedacinho vale 1 ÷ 64 = 0,015625 in.',
    formula: 'n/64 = n × 0,015625 · decimal × 64 = quantidade de pedacinhos', method: 'De fração para decimal: conte os pedacinhos e multiplique pelo valor de um. De decimal para fração: multiplique pela quantidade de pedacinhos do inteiro.', gen: gen5 },
  { id: '6', n: 6, level: LV, title: 'Decimais: operar e arredondar', en: 'Decimals & rounding',
    objective: 'Somar, subtrair, multiplicar e dividir decimais e arredondar para as casas que o relatório pede.',
    scenario: 'Micrômetro, folga e tolerância vivem em decimal. Alinhar a vírgula errado ou arredondar para o lado errado muda a peça de "dentro" para "fora".',
    idea: 'A vírgula separa a parte inteira dos pedacinhos. Somar e subtrair pede vírgula alinhada com vírgula, para pedacinho somar com pedacinho. Multiplicar pede contar as casas decimais no fim. Arredondar é escolher o vizinho mais simples: olhe o primeiro algarismo que sai — 5 ou mais, sobe; menos de 5, fica.',
    formula: 'vírgula com vírgula · casas decimais somam na multiplicação', method: 'Alinhe as vírgulas para somar e subtrair. Na multiplicação, conte as casas decimais. Para arredondar, olhe um algarismo só.', gen: gen6 },
  { id: '7', n: 7, level: LV, title: 'Porcentagem de um valor', en: 'Percentage of a value',
    objective: 'Achar quanto vale uma porcentagem de um valor: limite de desgaste, reserva, torque de encosto.',
    scenario: 'Limite de desgaste, reserva de combustível e torque de encosto vêm em porcentagem. Mas na peça você precisa do número de verdade, em mm, L ou N·m.',
    idea: 'Porcentagem quer dizer "em cada 100". Imagina o valor dividido em 100 pedacinhos iguais. 1% é um pedacinho. 20% são 20 pedacinhos. Primeiro ache quanto vale 1 pedacinho; depois pegue quantos a porcentagem pede.',
    formula: '1% de X = X ÷ 100 · p% de X = p × (X ÷ 100)', method: 'Divida por 100 para achar 1%. Multiplique pela porcentagem para pegar os pedacinhos.', gen: gen7 },
  { id: '8', n: 8, level: LV, title: 'Porcentagem: aumento, redução, quantos %', en: 'Percentage change',
    objective: 'Calcular quanto sobe ou desce em porcentagem, que porcentagem uma parte é do total e voltar atrás de um aumento.',
    scenario: 'Tensão que subiu 15%, peça que perdeu 20% do peso, parafusos com torque errado, preço depois do aumento. A pergunta muda, a ideia é a mesma.',
    idea: 'Tudo nasce do pedacinho de 1%. Para subir ou descer, ache o tanto da mudança e junte ou tire do valor de antes. Para "quantos % é", divida a parte pelo total e traduza para "em cada 100". E atenção à base: porcentagem de mudança compara sempre com o ponto de partida.',
    formula: 'novo = antigo ± p% do antigo · % = parte ÷ total × 100', method: 'Ache 1% do valor de antes, pegue os pedacinhos da mudança e some ou tire. Para quantos %: parte ÷ total × 100.', gen: gen8 },
  { id: '9', n: 9, level: LV, title: 'Razão: simplificar e comparar', en: 'Ratio',
    objective: 'Simplificar razões de mistura, ler razão de compressão e bypass, repartir na razão e comparar misturas.',
    scenario: 'Mistura de selante, compressão do cilindro, bypass do motor, engrenagens: tudo é "quanto de um para quanto do outro".',
    idea: 'Razão é receita: quanto de um para quanto do outro. Simplificar é encolher a receita dividindo os dois lados pelo mesmo número, sem mudar o gosto. Para comparar receitas, deixe as duas falando a mesma língua: quanto para 1. E repartir na razão é cortar o bolo em fatias: some as fatias, ache o valor de uma e multiplique.',
    formula: 'a:b simplifica dividindo os dois lados · X:1 = grande ÷ pequeno', method: 'Divida os dois lados pelo mesmo número até não dar mais. Para comparar, reduza até um lado virar 1.', gen: gen9 },
  { id: '10', n: 10, level: LV, title: 'Proporção / regra de três', en: 'Proportion',
    objective: 'Resolver contas de proporção achando primeiro o valor de 1 unidade: consumo, mistura de selante, preço por litro — e a inversa, mais mecânicos, menos tempo.',
    scenario: 'Se gasta tanto em 3 horas, quanto gasta em 5? Se a mistura é 10 para 1, quanto vai de catalisador? É sempre a mesma ideia: a receita se repete.',
    idea: 'Pensa numa receita de bolo. Dobrou a receita, dobrou tudo. O truque é achar o valor de 1 unidade só — 1 hora, 1 litro — e depois multiplicar pelo tanto que você precisa. Na proporção inversa é o contrário: mais mecânicos, menos tempo, e o trabalho total fica igual.',
    formula: 'valor de 1 = total ÷ quantidade', method: 'Ache o valor de 1 unidade dividindo. Depois multiplique pela quantidade nova. Na inversa, ache o total e reparta.', gen: gen10 },
  { id: '11A', n: 11, level: LV, title: 'Média simples: repartir igual', en: 'Mean — average',
    objective: 'Calcular a média de medições e de consumos, achar o valor que falta e voltar da média ao total.',
    scenario: 'Você mediu a mesma folga quatro vezes e deu quatro números um pouco diferentes. A média é o número honesto para o relatório. Consumo médio por voo é a mesma conta.',
    idea: 'Média é repartir igual: junta tudo num monte só e reparte igualmente por todos, como se cada um tivesse ficado com o mesmo tanto. Por isso média é soma dividida por quantos são. E ela tem de ficar entre o menor e o maior valor — se sair disso, a conta errou.',
    formula: 'média = soma ÷ quantos são · total = média × quantos são', method: 'Some todos os valores e divida por quantos são. Para o total, multiplique a média pela quantidade.', gen: gen11A },
  { id: '11B', n: 11, level: LV, title: 'Média ponderada: quem fica mais tempo conta mais', en: 'Weighted mean',
    objective: 'Calcular consumo médio por trecho, preço médio por quantidade e o trecho que falta, pesando cada parte pelo tempo ou pela quantidade.',
    scenario: '2 h a 40 L/h mais 1 h a 55 L/h não dá média de 47,5. O trecho longo gastou mais combustível e manda mais na média. É a mesma ideia que depois vira o CG do avião.',
    idea: 'Quem fica mais tempo na mesa come mais. Na média ponderada, cada valor conta na proporção do seu peso — tempo, quantidade, trecho. O caminho seguro é voltar ao total de verdade: some o combustível de todos os trechos e divida pelo tempo total. Média das médias, sem pesar, é a armadilha clássica.',
    formula: 'média = Σ(valor × peso) ÷ Σ pesos', method: 'Ache o total de verdade (combustível, gasto), some os pesos (tempo, quantidade) e divida um pelo outro.', gen: gen11B },
  { id: '12', n: 12, level: LV, title: 'Fatores, múltiplos, MDC e MMC', en: 'Factors, multiples, GCD & LCM',
    objective: 'Achar fatores e múltiplos, o maior divisor comum (cortar, montar kits) e o menor múltiplo comum (inspeções e engrenagens que se encontram).',
    scenario: 'Cortar barras em pedaços iguais sem sobra, montar kits sem sobrar peça, saber quando duas inspeções caem juntas: MDC corta para baixo, MMC encontra para a frente. É também a base do denominador comum das frações.',
    idea: 'Fator é quem divide sem sobrar nada. Múltiplo é o número vezes 1, 2, 3... O MDC é o maior fator que dois números partilham: serve para cortar e repartir. O MMC é o primeiro múltiplo que dois números partilham: serve para saber quando duas coisas se encontram de novo.',
    formula: 'MDC = maior divisor comum · MMC = menor múltiplo comum', method: 'Cortar ou repartir sem sobra: MDC. Encontrar de novo para a frente: MMC.', gen: gen12 },
];
