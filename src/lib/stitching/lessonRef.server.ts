// Costura P1 — resolução no SERVIDOR do ponteiro questão → lição
// (dono, 23/dez/2026). A rota do deck chama isto depois de construir
// o deck (que já só é servido a quem tem a licença): cada questão
// ganha `lessonRef` com o destino JÁ resolvido — curso, módulo,
// lição, âncora e se abre com o passe deste aluno.
//
// Regras:
// - Só licenças do piloto F1 (m/e/s/regs) — as outras fases acendem
//   os seus decks quando entrarem (os mapas já existem).
// - Só níveis 'lesson' e 'module' viram ponteiro. O nível 'course'
//   (último recurso do mapa) NÃO renderiza: hoje são 118 questões do
//   deck E cujos tópicos de Práticas Padrão (estruturas, chapa,
//   powerplant…) estão FORA do âmbito do curso tce1 — um ponteiro
//   para a página do curso ensinaria nada e fingiria cobertura.
//   Ausência silenciosa + dívida declarada na guarda e na auditoria
//   de cobertura (cobertura-piloto-ame-2026-12-23.md).
// - Direitos: o destino verifica-se com canAccessFamModule contra o
//   acesso DESTE aluno; fechado → lessonRef.locked (a cadeia mostra
//   o estado bloqueado da casa em vez de desaparecer — D3 residual:
//   bancos partilhados, ex. REGS dentro de passes AME).

import 'server-only';

import type { DeckPayload } from '@/lib/study/decks.server';
import type { LessonRefPayload } from '@/components/study/AdvancedEngine';
import { QUESTION_LESSON } from './questionLessonMap';
import { STITCHING_PILOT_DECK_LICENSES } from './pilot';
import { getFamCourse } from '@/lib/fam/courses';
import { canAccessFamModule, type UserAccess } from '@/lib/serverAuth';
import { ROUTES } from '@/lib/routes';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function attachLessonRefs(
  deck: DeckPayload,
  license: string,
  access: UserAccess,
): DeckPayload {
  if (!STITCHING_PILOT_DECK_LICENSES.has(license)) return deck;
  let touched = false;
  const sections = deck.sections.map((section) => ({
    ...section,
    questions: section.questions.map((q) => {
      const e = QUESTION_LESSON[`${license}:${q.id}`];
      if (!e || e.level === 'course' || !e.moduleId) return q;
      const course = getFamCourse(e.course);
      if (!course) return q;
      const moduleNum = Number(e.moduleId);
      const entitled = canAccessFamModule(access, course, moduleNum);
      const base = ROUTES.famCourseSub(course.slug, `${e.moduleId}/lessons`);
      const lessonRef: LessonRefPayload = {
        course: e.course,
        courseTitle: e.courseTitle,
        moduleId: e.moduleId,
        moduleTitle: e.moduleTitle ?? '',
        topicCode: e.topicCode,
        lessonTitle: e.lessonTitle,
        href:
          e.level === 'lesson' && e.lessonHeading
            ? `${base}#${slugify(e.lessonHeading)}`
            : base,
        locked: !entitled || undefined,
      };
      touched = true;
      return { ...q, lessonRef };
    }),
  }));
  return touched ? { ...deck, sections } : deck;
}
