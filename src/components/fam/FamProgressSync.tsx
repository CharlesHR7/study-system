'use client';

import { useEffect } from 'react';

import { getFamCourse } from '@/lib/fam/courses';
import { pullMergeCourseProgress, pushCourseProgress } from '@/lib/fam/completionClient';

/**
 * Sincronização invisível do progresso do curso com o servidor
 * (Fase 1 FAA, 16/dez/2026): ao montar, desce e mescla os registos
 * do servidor e sobe o instantâneo local; depois, acorda a cada
 * escrita local ('fam:progressDirty' / 'fam:lessonsDoneChanged') com
 * debounce, e faz um último push quando a página fica escondida.
 * Sem login/rede/tabelas, falha em silêncio — o estudo local não
 * muda. Não renderiza nada.
 */
export default function FamProgressSync({ courseSlug }: { courseSlug: string }) {
  useEffect(() => {
    const course = getFamCourse(courseSlug);
    if (!course) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const push = () => {
      void pushCourseProgress(course);
    };
    const schedule = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(push, 1200);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') push();
    };

    void (async () => {
      await pullMergeCourseProgress(course);
      if (!cancelled) push();
    })();

    window.addEventListener('fam:progressDirty', schedule);
    window.addEventListener('fam:lessonsDoneChanged', schedule);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      window.removeEventListener('fam:progressDirty', schedule);
      window.removeEventListener('fam:lessonsDoneChanged', schedule);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [courseSlug]);

  return null;
}
