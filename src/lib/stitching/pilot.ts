// Costura curso↔folhas — âmbito do piloto F1 (dono, 23/dez/2026).
//
// Os MAPAS (lib/stitching/lessonSheetMap.ts, questionLessonMap.ts)
// são globais desde a Fase 0 — nascem completos para TC/FAA/ANAC.
// Mas os PONTEIROS só acendem fase a fase, para cada casa entrar
// provada de cada vez: F1 = AME/TC (cursos tcm1/tce1/str1/reg1,
// decks m/e/s/regs). FAA/ANAC acendem na F2, EASA na F3, Balloons
// na F4 — até lá, os pares dessas casas existem nos dados mas
// nenhuma superfície os renderiza.

/** Cursos com P2 (deep dive) e P2-retorno activos. */
export const STITCHING_PILOT_COURSES: ReadonlySet<string> = new Set([
  'tcm1',
  'tce1',
  'str1',
  'reg1',
]);

/** Licenças de deck com P1 (questão → lição) activo. */
export const STITCHING_PILOT_DECK_LICENSES: ReadonlySet<string> = new Set([
  'm',
  'e',
  's',
  'regs',
]);
