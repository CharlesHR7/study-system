'use client';

// Cartão de entrada do curso ANAC Grupo Motopropulsor (ancgmp1) na página do
// módulo GMP e na home do espaço anac-gmp (22/dez/2026):
// o mesmo molde dos cartões de licença — faixa de arte com o
// tratamento de estado da casa (do aluno = a cores; sem passe =
// preto e branco + cadeado; o estado não se escreve no cartão).
// O curso abre com o passe DESTE módulo (accessProducts
// ['anac-gmp'] — o Pacote MMA 'anac-bundle' concede a linha
// 'anac-gmp' em purchaseRules e abre o curso por ela; passes
// avulsos de CEL/AVI não abrem o GMP), e o cadeado lê o
// passe DESTE módulo ('anac-gmp').

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

import { CardArtBand } from '@/components/student-home/SpaceBits';
import { cardArtFor } from '@/lib/cardArt';
import { getLicenseExperience, getStudentState } from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

export default function Ancgmp1CourseCard({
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
        href={ROUTES.famCourse('ancgmp1')}
        className="card-link-focus block transition hover:-translate-y-0.5"
      >
        <div className="flex flex-col overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
          <CardArtBand
            art={cardArtFor('anac-gmp')}
            emblem="/emblems/anac.png"
            label=""
            locked={locked}
          />
          <div className="flex flex-col p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
                <GraduationCap className="h-4 w-4 text-[#0d213f]" />
              </span>
              <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f] md:text-lg">
                {t('ancgmp1CourseT')}
              </div>
            </div>
            <p className="mt-2 text-xs text-[#64748b] md:text-sm">{t('ancgmp1CourseD')}</p>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[#334155]">
              <li>{t('ancgmp1CourseL1')}</li>
              <li>{t('ancgmp1CourseL2')}</li>
              <li>{t('ancgmp1CourseL3')}</li>
            </ul>
            <div className="pt-4">
              <span className="inline-flex h-10 items-center rounded-xl bg-[#f59e0b] px-4 text-sm font-bold text-[#0d213f]">
                {t('ancgmp1CourseOpen')}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
