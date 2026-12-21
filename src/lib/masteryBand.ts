// src/lib/masteryBand.ts
//
// Faixas de domínio por assunto (dono, 21/dez/2026 02:40 +
// extensão 02:54/02:55): Forte / Pode melhorar / Fraco — a
// MESMA régua em todo o lado (cartões de seção da Prática/Exame,
// resultados por tópico, faixa de desempenho do módulo e, desde
// 21/dez/2026 09:16, os separadores Matérias/Testes dos espaços
// de licença): dominada = score ≥3 (lib/progress.ts); assunto só
// é classificado com ≥5 questões VISTAS (abaixo disso, 'nodata'/
// sem selo — há começo, não há juízo). CORREÇÃO DE RÉGUA (dono,
// 21/dez/2026 08:55): a % é a PRONTIDÃO no tópico inteiro —
// dominadas sobre o TOTAL de questões do tópico, NÃO só sobre
// as vistas ("como pode estar forte se viu apenas algumas
// questões?"). Limiares mantidos: Forte ≥75% · Pode melhorar
// 40–74% · Fraco <40% (da prontidão). Sem nenhuma vista → null
// (sem selo). Vive aqui, numa fonte só, pra nenhuma superfície
// reinventar a conta (nasceu no AdvancedEngine e foi extraída
// quando os espaços passaram a usar a mesma classificação).

export type MasteryBand =
  | { kind: 'strong' | 'improve' | 'weak'; pct: number }
  | { kind: 'nodata' };

export function classifyMasteryBand(
  seen: number,
  mastered: number,
  total: number,
): MasteryBand | null {
  if (seen <= 0) return null;
  if (seen < 5) return { kind: 'nodata' };
  if (total <= 0) return null;
  const pct = mastered / total;
  return {
    kind: pct >= 0.75 ? 'strong' : pct >= 0.4 ? 'improve' : 'weak',
    pct: Math.round(pct * 100),
  };
}
