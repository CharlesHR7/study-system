// src/lib/examConfig.ts
//
// Configuração de exame por licença (12/dez/2026) — fonte única do
// molde de TESTE de módulo do motor de estudo (AdvancedEngine):
// nota de corte e segundos por questão.
//
// Porquê: o exame real EASA Part-66 (Appendix II ao Anexo III do
// Regulamento (UE) n.º 1321/2014) aprova a 75% e dá 75 segundos por
// questão (ex.: Módulo 11 categoria A = 108 questões em 135 min) —
// diferente do molde da casa (70%, 60 s/questão), que continua a ser
// o das restantes famílias (AME/TC, FAA, ANAC…), INTOCADO.
//
// Os tamanhos de prova (nº de questões por módulo/trilha) NÃO vivem
// aqui: vivem em src/lib/easa.ts (examQuestions/examMinutes) e nas
// páginas de módulo (defaultTestQuestionCount). Aqui só o corte e o
// ritmo — as duas coisas que o motor aplicava hardcoded.

export interface ExamConfig {
  /** Nota de corte do teste de módulo, em percentagem (0–100). */
  passMark: number;
  /** Tempo de prova por questão, em segundos. */
  secondsPerQuestion: number;
}

/** Licenças EASA Part-66 (trilhas do EASA One, ver src/lib/easa.ts). */
const EASA_LICENSE_IDS: ReadonlySet<string> = new Set([
  'easa-a',
  'easa-b1',
  'easa-b2',
  'easa-b3',
]);

/** Molde real Part-66 (Appendix II): aprovação a 75%, 75 s/questão. */
const EASA_EXAM_CONFIG: ExamConfig = { passMark: 75, secondsPerQuestion: 75 };

/** Molde da casa (decisão do dono, 29/nov/2026): 70%, 1 min/questão. */
const HOUSE_EXAM_CONFIG: ExamConfig = { passMark: 70, secondsPerQuestion: 60 };

export function isEasaLicenseId(licenseId?: string | null): boolean {
  return licenseId != null && EASA_LICENSE_IDS.has(licenseId);
}

/**
 * Configuração de exame da licença dada. Qualquer licença fora das
 * trilhas EASA (incl. undefined — motores sem licenseId, ex.: FAM)
 * recebe o molde da casa.
 */
export function getExamConfig(licenseId?: string | null): ExamConfig {
  return isEasaLicenseId(licenseId) ? EASA_EXAM_CONFIG : HOUSE_EXAM_CONFIG;
}
