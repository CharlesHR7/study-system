// src/lib/masteryBand.ts
//
// Faixas de domínio por assunto — a MESMA régua em todo o lado
// (cartões de seção da Prática/Exame, resultados por tópico,
// Progresso do módulo e os separadores Matérias/Testes/Progresso
// dos espaços de licença): dominada = score ≥3 (lib/progress.ts);
// a % é a PRONTIDÃO no tópico inteiro — dominadas sobre o TOTAL
// de questões elegíveis do tópico, NÃO só sobre as vistas
// (correção de régua do dono, 21/dez/2026 08:55: "como pode estar
// forte se viu apenas algumas questões?"). O denominador é o
// total que as superfícies já recebem — as questões atualmente
// servidas no banco daquela seção/matéria (desativadas ou
// removidas do banco já não são servidas, logo não contam).
// Cobertura (vistas/total) e resultado em exames continuam
// indicadores SEPARADOS ao lado do selo — nunca são misturados
// na % do selo (segunda opinião ChatGPT + dono, 21/dez/2026).
//
// RÉGUA NOVA DE 6 NÍVEIS + 1 ESTADO AUXILIAR (dono, 21/dez/2026
// 13:37–13:44, depois de segunda opinião do ChatGPT e da
// recomendação aceite por ele — substitui os 4 estados antigos
// Fraco / Pode melhorar / Forte / Masterizado):
//   - NÃO INICIADO: 0 questões únicas vistas (cinzento).
//   - INICIADO: 1+ vistas mas abaixo da amostra mínima — estado
//     auxiliar, mostra as vistas (X/Y), SEM selo de domínio: há
//     começo, não há juízo (nasce do problema que o dono viu nas
//     seções 29/30 sem estado nenhum, 21/dez/2026 13:35).
//   - Amostra mínima ADAPTATIVA pra classificar:
//     Nmin = min(30, max(5, ⌈10% do total do assunto⌉)) vistas
//     únicas — total 15–50 → 5; 100 → 10; 200 → 20; 341 → 30
//     (5 fixas era precisão falsa numa seção de 341 questões).
//   - FRACO <40% · PROGREDINDO 40–59% · BOM 60–74% ·
//     FORTE 75–99% · DOMINADO = dominadas = total elegível
//     (100%, dourado).
// Nomes fechados pelo dono: "Pode melhorar" sai de vez (a faixa
// 40–74% era larga demais e o nome não dizia que já há
// progresso); "Em desenvolvimento" foi REJEITADO ("parece que
// estamos a mexer na página") — é PROGREDINDO; "Mestre" foi
// rejeitado — o selo descreve o estado do ASSUNTO, não um
// título do aluno: é DOMINADO. Rótulos EN em inglês americano
// natural: Not started · Started · Weak · Progressing · Good ·
// Strong · Mastered.

export type MasteryBand =
  | { kind: 'notstarted' }
  | { kind: 'started'; seen: number; total: number }
  | { kind: 'weak' | 'progressing' | 'good' | 'strong' | 'mastered'; pct: number };

/**
 * Amostra mínima (questões únicas vistas) pra um assunto poder
 * ser classificado: 10% do total, com piso de 5 e teto de 30.
 */
export function masteryMinSample(total: number): number {
  if (total <= 0) return 5;
  return Math.min(30, Math.max(5, Math.ceil(total * 0.1)));
}

export function classifyMasteryBand(
  seen: number,
  mastered: number,
  total: number,
): MasteryBand {
  if (total <= 0 || seen <= 0) return { kind: 'notstarted' };
  // Dominado: dominou TUDO o que o assunto tem de elegível
  // (a dominada implica vista, por isso mastered = total ⇒
  // seen = total — vale mesmo abaixo da amostra mínima, porque
  // aqui não há amostra: há o assunto inteiro).
  if (mastered >= total) return { kind: 'mastered', pct: 100 };
  if (seen < masteryMinSample(total)) return { kind: 'started', seen, total };
  const pct = mastered / total;
  return {
    kind: pct >= 0.75 ? 'strong' : pct >= 0.6 ? 'good' : pct >= 0.4 ? 'progressing' : 'weak',
    pct: Math.round(pct * 100),
  };
}
