'use client';

// Cartão de entrada do curso Licence S (str1) nas páginas das
// matérias S (Standard Practices, Rating Structures) e onde mais
// for montado (22/dez/2026, auditoria de paridade com tcm1/tce1):
// o mesmo molde do cartão EASA — faixa de arte com o tratamento de
// estado da casa (do aluno = a cores; sem passe = preto e branco +
// cadeado; o estado não se escreve no cartão). O curso abre com o
// passe da Licence S (produto 's', accessProducts ['s']) e o
// cadeado lê o passe DESTA licença. As chaves i18n strCourse* são
// as mesmas do cartão da home da licença S.

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

import { CardArtBand } from '@/components/student-home/SpaceBits';
import { cardArtFor } from '@/lib/cardArt';
import { getLicenseExperience, getStudentState } from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

export default function Str1CourseCard({
  licenceId,
  bare = false,
}: {
  licenceId: string;
  /** bare = sem a moldura de página (o cartão vive DENTRO do
   *  separador Curso do motor, alinhamento EASA 21/dez/2026). */
  bare?: boolean;
}) {
  const { t } = useLang();
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState();
      if (!alive || !s) return;
      const exp = getLicenseExperience(s, licenceId);
      setLocked(exp?.plan !== 'premium');
    })();
    return () => {
      alive = false;
    };
  }, [licenceId]);

  return (
    <div className={bare ? 'w-full' : 'mx-auto w-full max-w-3xl px-4 pt-6'}>
      <Link
        href={ROUTES.famCourse('str1')}
        className="card-link-focus block transition hover:-translate-y-0.5"
      >
        <div className="flex flex-col overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
          <CardArtBand
            art={cardArtFor('ame-s')}
            emblem="/emblems/ame.png"
            label=""
            locked={locked}
          />
          <div className="flex flex-col p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
                <GraduationCap className="h-4 w-4 text-[#0d213f]" />
              </span>
              <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f] md:text-lg">
                {t('strCourseT')}
              </div>
            </div>
            <p className="mt-2 text-xs text-[#64748b] md:text-sm">{t('strCourseD')}</p>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[#334155]">
              <li>{t('strCourseL1')}</li>
              <li>{t('strCourseL2')}</li>
              <li>{t('strCourseL3')}</li>
            </ul>
            <div className="pt-4">
              <span className="inline-flex h-10 items-center rounded-xl bg-[#f59e0b] px-4 text-sm font-bold text-[#0d213f]">
                {t('strCourseOpen')}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
