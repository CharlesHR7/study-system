'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, Lock } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  hasPassedLessonTest,
  loadLessonTests,
  loadLessonsDone,
  saveLessonsDone,
} from '@/lib/fam/completion';
import { lessonChainUnlocked } from '@/lib/fam/completionRules';

import FamLessonQuickTest from './FamLessonQuickTest';
import Hf1DesignedLesson, { Hf1GlossaryCard } from './Hf1DesignedLesson';
import type { DesignedGlossaryRow, DesignedLesson } from '@/lib/fam/hf1Media';

/** Ponte P2 da costura (23/dez/2026): o deep dive de uma lição —
 * a folha emparelhada, resolvida no SERVIDOR pela página de lições
 * (título, rota e se abre com o passe deste aluno). */
export type DeepDiveLink = {
  sheetId: string;
  titlePt: string;
  titleEn: string;
  href: string;
  open: boolean;
  /** Casa da folha para a linha de bloqueio ("Abre com o passe X"). */
  passLabel: string;
};

export type FlowSection = {
  id: string;
  title: string | null;
  html: string;
  /** Código do tópico da lição ("3.1"); null = seção que não é lição. */
  topicCode: string | null;
  /** Deep dives da lição (costura P2) — resolvidos no servidor. */
  deepDive?: DeepDiveLink[];
  /** Página desenhada (HF1, 21/dez/2026): quando presente, o corpo da
   *  lição renderiza no modelo das Study Sheets em vez do HTML corrido. */
  designed?: DesignedLesson | null;
  /** Linhas do glossário do módulo (HF1): tabela desenhada. */
  glossary?: DesignedGlossaryRow[] | null;
};

// Fluxo de progressão por lição dos cursos Training (regra da tríade,
// proprietário 2026-12-06): as lições do módulo renderizam em cadeia —
// a primeira lição da página abre se o teste rápido da ÚLTIMA lição do
// módulo anterior estiver aprovado (ou se for o primeiro módulo); cada
// lição seguinte abre quando a anterior passa no teste rápido (≥70%).
// Seções que não são lições (introdução, glossário) nunca trancam.
// A lição trancada mostra só o título e o aviso — o corpo não renderiza.
// O progresso é o registro local do aparelho (completion.ts), o mesmo
// modelo documentado de todo o progresso FAM; a proteção de CONTEÚDO
// pago continua a ser a porta de entitlement no servidor, intocada.
// Anti-cola (proprietário 2026-12-06 ~23:09): enquanto o aluno faz o
// teste rápido de uma lição, o corpo DESSA lição fica desfocado e
// inerte (blur + pointer-events-none + select-none + aria-hidden +
// inert) — responde-se de memória, não a ler a resposta na página.
// Terminada a tentativa, o corpo volta ao normal: quem falhou revê as
// explicações e pode reler antes de repetir (o ciclo de mestria fica).
// É um dissuasor visual do lado do cliente, dentro do modelo de
// progresso por aparelho — não é uma barreira de segurança de conteúdo.
// Preview do DONO (proprietário, 21/dez/2026 17:00–17:01): com
// ownerPreview (isOwnerEmail verificado no SERVIDOR pela página de
// aulas — o cliente nunca o afirma), a conta dele abre qualquer
// lição para NAVEGAÇÃO/LEITURA, sem cumprir a cadeia. Abrir não
// escreve progresso: nenhuma escrita nasce da renderização — as
// únicas escritas continuam a ser recordLessonTest (tentativa real)
// e handlePassed (aprovação real). Nas lições abertas SÓ pelo
// preview, o teste rápido recebe suppressEmptyAutoPass: nem o caso
// "sem perguntas" marca a lição sem um teste feito de verdade.
// Para todos os outros alunos, a régua fica exactamente igual.
export default function FamLessonFlow({
  courseSlug,
  moduleId,
  sections,
  prevRef,
  nextHref,
  ownerPreview = false,
}: {
  courseSlug: string;
  moduleId: string;
  sections: FlowSection[];
  /** Última lição do módulo anterior (a chave desta página). */
  prevRef: { moduleId: string; topicCode: string } | null;
  /** Para onde vai o CTA depois da última lição do módulo. */
  nextHref: string;
  /** Conta do dono verificada no SERVIDOR (isOwnerEmail na página):
   *  abre todas as lições para leitura, sem escrever progresso. */
  ownerPreview?: boolean;
}) {
  const { t, lang } = useLang();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [passedMap, setPassedMap] = useState<Record<string, boolean>>({});
  const [prevPassed, setPrevPassed] = useState(false);
  /** topicCode da lição cujo teste rápido está a decorrer (corpo desfocado). */
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const lessons = useMemo(
    () => sections.filter((s) => s.topicCode !== null),
    [sections],
  );
  // O total de conclusões conta SÓ aulas de verdade (secções com
  // topicCode = títulos "Lesson N.M"): o glossário e as pontes têm
  // título mas não são aulas — o módulo 00 do HF1 dizia "4 aulas" no
  // cabeçalho e contava "0/5" no progresso (QA logado, 21/dez/2026 —
  // P1.8).
  const lessonIds = useMemo(() => lessons.map((s) => s.id), [lessons]);

  useEffect(() => {
    const rec = loadLessonTests(courseSlug, moduleId);
    const map: Record<string, boolean> = {};
    for (const l of lessons) map[l.topicCode!] = rec[l.topicCode!]?.passed === true;
    setPassedMap(map);
    setPrevPassed(
      prevRef === null
        ? true
        : hasPassedLessonTest(courseSlug, prevRef.moduleId, prevRef.topicCode),
    );
    setReady(true);
    // lessons/prevRef são estáveis por página (server render)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseSlug, moduleId]);

  function handlePassed(section: FlowSection) {
    if (section.topicCode) {
      setPassedMap((m) => ({ ...m, [section.topicCode!]: true }));
    }
    // Passar no teste rápido marca a lição como concluída no registro
    // que o cartão de progresso e a regra de conclusão lêem.
    const rec = loadLessonsDone(courseSlug, moduleId);
    const done = new Set(rec.done);
    done.add(section.id);
    saveLessonsDone(courseSlug, moduleId, {
      total: lessonIds.length,
      done: [...done].filter((id) => lessonIds.includes(id)),
    });
    window.dispatchEvent(new CustomEvent('fam:lessonsDoneChanged'));
  }

  function goNext(fromTopic: string | null) {
    const idx = lessons.findIndex((l) => l.topicCode === fromTopic);
    const next = idx >= 0 ? lessons[idx + 1] : undefined;
    if (next) {
      document
        .getElementById(next.id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      router.push(nextHref);
    }
  }

  if (!ready) {
    return (
      <div className="space-y-6">
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-24 rounded-[20px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
          >
            {s.title && (
              <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">{s.title}</h2>
            )}
          </section>
        ))}
      </div>
    );
  }

  let lessonIdx = -1;
  return (
    <div className="space-y-6">
      {sections.map((s) => {
        const isLesson = s.topicCode !== null;
        if (isLesson) lessonIdx += 1;
        const idx = lessonIdx;
        // A régua da cadeia, sem preview (a mesma de sempre) — decide
        // também o suppressEmptyAutoPass: uma lição aberta sem a
        // cumprir (só leitura do dono) não se marca sozinha.
        const chainUnlocked = lessonChainUnlocked({
          isLesson,
          index: idx,
          prevModulePassed: prevPassed,
          prevLessonPassed:
            idx > 0 ? passedMap[lessons[idx - 1].topicCode!] === true : false,
          ownerPreview: false,
        });
        const unlocked = lessonChainUnlocked({
          isLesson,
          index: idx,
          prevModulePassed: prevPassed,
          prevLessonPassed:
            idx > 0 ? passedMap[lessons[idx - 1].topicCode!] === true : false,
          ownerPreview,
        });

        if (isLesson && !unlocked) {
          return (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-[20px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-5 md:p-7"
            >
              <h2 className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
                <Lock className="h-5 w-5 text-[#64748b]" /> {s.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#334155]">{t('ltLocked')}</p>
              <p className="mt-1 text-sm text-[#64748b]">{t('ltLockedBody')}</p>
            </section>
          );
        }

        const testing = isLesson && activeTopic === s.topicCode;
        return (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-24 rounded-[20px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
          >
            <div
              className={
                testing
                  ? 'lesson-prose pointer-events-none blur-md select-none transition-[filter] duration-300'
                  : 'lesson-prose transition-[filter] duration-300'
              }
              aria-hidden={testing || undefined}
              inert={testing || undefined}
              {...(s.designed || s.glossary
                ? {}
                : { dangerouslySetInnerHTML: { __html: s.html } })}
            >
              {s.designed ? (
                <Hf1DesignedLesson lesson={s.designed} />
              ) : s.glossary ? (
                <Hf1GlossaryCard rows={s.glossary} />
              ) : null}
            </div>
            {isLesson && (
              <FamLessonQuickTest
                courseSlug={courseSlug}
                moduleId={moduleId}
                topicCode={s.topicCode!}
                suppressEmptyAutoPass={!chainUnlocked}
                onPassed={() => handlePassed(s)}
                onNext={() => goNext(s.topicCode)}
                onActiveChange={(a) =>
                  setActiveTopic(a ? s.topicCode : null)
                }
              />
            )}
            {/* Costura P2 (23/dez/2026): depois do teste rápido, a
                porta de saída da lição — o DEEP DIVE (termo fixo nas
                4 línguas, decisão D1). Folha fechada ao passe: o
                bloco mostra o cadeado e leva à capa bloqueada da
                folha — nunca a um beco. */}
            {isLesson && s.deepDive && s.deepDive.length > 0 && (
              <div className="mt-5 space-y-2">
                {s.deepDive.map((d) => (
                  <a
                    key={d.sheetId}
                    href={d.href}
                    className="block rounded-[14px] border border-[#0b1e3a] bg-[#0b1e3a] p-4 text-white transition-colors hover:bg-[#122e56]"
                  >
                    <span className="flex items-center gap-2 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
                      <BookOpen className="h-4 w-4" /> Deep dive
                      {!d.open && <Lock className="h-3.5 w-3.5 text-slate-300" />}
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {d.sheetId} · {lang === 'pt' ? d.titlePt : d.titleEn}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-slate-300">
                      {d.open ? t('ddSub') : t('ddLocked').replace('{pass}', d.passLabel)}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
