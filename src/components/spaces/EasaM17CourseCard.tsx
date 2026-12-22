'use client';

// src/components/spaces/EasaM17CourseCard.tsx
//
// Cartão de entrada do curso EASA Module 17 (easa-m17) nas páginas
// do módulo M17 das trilhas A, B1 e B3 (21/dez/2026): o mesmo molde
// do cartão do M10/M6/M13/M14/M15/M16 — faixa de arte da trilha com o
// tratamento de estado da casa (do aluno = a cores; sem passe =
// preto e branco + cadeado; o estado não se escreve no cartão).
// O curso abre com o premium de QUALQUER trilha que TEM Módulo 17
// (accessProducts = easa-a/b1/b3 — o M17 NÃO existe na trilha B2),
// e o cartão mora nas páginas do módulo dessas trilhas:
// o cadeado lê o passe DA trilha da página, que é a leitura
// honesta da página onde ele está.

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

import { CardArtBand } from '@/components/student-home/SpaceBits';
import { cardArtFor } from '@/lib/cardArt';
import { getLicenseExperience, getStudentState } from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

export default function EasaM17CourseCard({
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
        href={ROUTES.famCourse('easa-m17')}
        className="card-link-focus block transition hover:-translate-y-0.5"
      >
        <div className="flex flex-col overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
          <CardArtBand
            art={cardArtFor(licenceId)}
            emblem="/emblems/easa.png"
            label=""
            locked={locked}
          />
          <div className="flex flex-col p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
                <GraduationCap className="h-4 w-4 text-[#0d213f]" />
              </span>
              <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f] md:text-lg">
                {t('easaM17CourseT')}
              </div>
            </div>
            <p className="mt-2 text-xs text-[#64748b] md:text-sm">{t('easaM17CourseD')}</p>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[#334155]">
              <li>{t('easaM17CourseL1')}</li>
              <li>{t('easaM17CourseL2')}</li>
              <li>{t('easaM17CourseL3')}</li>
            </ul>
            <div className="pt-4">
              <span className="inline-flex h-10 items-center rounded-xl bg-[#f59e0b] px-4 text-sm font-bold text-[#0d213f]">
                {t('easaM17CourseOpen')}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
