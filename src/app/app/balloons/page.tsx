'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, ClipboardList, GraduationCap } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import UnlockCard from '@/components/student/UnlockCard';
import LicenceStudyNote from '@/components/LicenceStudyNote';
import { SpaceBreadcrumb } from '@/components/spaces/SpaceChrome';
import { CardArtBand } from '@/components/student-home/SpaceBits';
import { cardArtFor } from '@/lib/cardArt';
import { getLicenseExperience, getStudentState } from '@/lib/entitlementsClient';

// Página da casa Balloons — chrome 100% localizado (QA logado,
// 21/dez/2026: a página aparecia inteira em inglês na interface PT).
// Nome uniforme da casa: "Balloons (BREGS)" (chave blnTitle), o mesmo
// do cartão da home e da sidebar.
//
// MODELO NOVO (dono, 21/dez/2026 14:42 — "essa página aí não parece
// estar no modelo novo"): a home entra na anatomia dos espaços —
// breadcrumb, cabeçalho com o SELO da licença (emblema AME, como nas
// páginas novas), cartões de entrada com a faixa de arte do cartão
// correspondente e o tratamento de estado da frente da arte (sem
// passe = preto e branco + cadeado; do aluno = a cores). Textos,
// links, UnlockCard e a nota de estudo INTOCADOS.
// (21/dez/2026 15:19: o cartão do Logbook ganhou arte fotográfica
// própria — ame-balloons-logbook — em vez do blueprint + emblema.)

type Entry = {
  href: string;
  art: string | null;
  emblem: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
};

function EntryCard({ entry, locked }: { entry: Entry; locked: boolean }) {
  return (
    <Link href={entry.href} className="card-link-focus block h-full transition hover:-translate-y-0.5">
      <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
        <CardArtBand art={entry.art} emblem={entry.emblem} label="" locked={locked} />
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
              {entry.icon}
            </span>
            <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f] md:text-lg">
              {entry.title}
            </div>
          </div>
          <p className="mt-2 text-xs text-[#64748b] md:text-sm">{entry.description}</p>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[#334155]">
            {entry.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="mt-auto pt-4">
            {/* Visual label only — the whole card is the Link
                (one control per destination). */}
            <span className="inline-flex h-10 items-center rounded-xl bg-[#f59e0b] px-4 text-sm font-bold text-[#0d213f]">
              {entry.cta}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function BalloonsMenuPage() {
  const { t } = useLang();

  // Estado visual dos cartões (adenda da arte, 21/dez/2026 14:01):
  // a MESMA leitura do UnlockCard — premium da licença = a cores;
  // sem passe = preto e branco + cadeado. Enquanto o estado carrega
  // (ou falha), a faixa nasce neutra, sem cadeado — como nos cartões
  // FAM/Training.
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState();
      if (!alive || !s) return;
      const exp = getLicenseExperience(s, 'balloons');
      setLocked(exp?.plan !== 'premium');
    })();
    return () => {
      alive = false;
    };
  }, []);

  const entries: Entry[] = [
    {
      href: ROUTES.module('balloons', 'hub'),
      art: cardArtFor('ame-balloons'),
      emblem: '/emblems/ame.png',
      icon: <BookOpen className="h-4 w-4 text-[#0d213f]" />,
      title: t('blnHubT'),
      description: t('blnHubD'),
      bullets: [t('blnHubL1'), t('blnHubL2'), t('blnHubL3')],
      cta: t('blnHubOpen'),
    },
    {
      href: ROUTES.balloonsLogbook,
      // Arte fotográfica própria (dono, 21/dez/2026 15:19 — "isso
      // do logbook ficou feio, não consegue uma imagem melhor?
      // Como nos outros?"): logbook aberto na bancada com o hangar
      // de balões atrás; sai o blueprint + emblema vazio.
      art: cardArtFor('ame-balloons-logbook'),
      emblem: '/emblems/logbook.png',
      icon: <ClipboardList className="h-4 w-4 text-[#0d213f]" />,
      title: t('blnLogT'),
      description: t('blnLogD'),
      bullets: [t('blnLogL1'), t('blnLogL2'), t('blnLogL3')],
      cta: t('blnLogOpen'),
    },
    {
      // O curso desenhado no molde do HF1 (21/dez/2026), dentro do
      // passe Balloons — a faixa usa a primeira fotografia do
      // próprio curso (domínio público, registo bal1Media).
      href: ROUTES.famCourse('bal1'),
      art: '/figures/bal1/mass-ascent.jpg',
      emblem: '/emblems/ame.png',
      icon: <GraduationCap className="h-4 w-4 text-[#0d213f]" />,
      title: t('blnCourseT'),
      description: t('blnCourseD'),
      bullets: [t('blnCourseL1'), t('blnCourseL2'), t('blnCourseL3')],
      cta: t('blnCourseOpen'),
    },
  ];

  return (
    <div className="space-y-6">
      <SpaceBreadcrumb
        crumbs={[
          { label: t('sbStudentHome'), href: ROUTES.appHome },
          { label: t('sbMyHangar'), href: ROUTES.myHangar },
          { label: 'AME One', href: ROUTES.appHub },
          { label: t('blnTitle') },
        ]}
      />

      {/* Header — anatomia do SpaceHeader dos espaços: selo da
          licença + nome display + linha do regulador. */}
      <div className="mt-3 flex items-center gap-4" data-space-header>
        <Image
          src="/emblems/ame.png"
          alt=""
          width={58}
          height={58}
          className="h-[58px] w-[58px] shrink-0 rounded-full"
          aria-hidden
        />
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f] md:text-[28px]">
            {t('blnTitle')}
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            {t('blnChip')} – {t('shlBalloons')}
          </p>
        </div>
      </div>

      <p className="max-w-2xl text-sm text-[#334155]">{t('blnIntro')}</p>

      {/* Cartão de desbloqueio (Esqueleto, estágio 2) */}
      <UnlockCard productId="balloons" />

      {/* Primary actions */}
      <div className="grid gap-4 md:grid-cols-2">
        {entries.map((e) => (
          <EntryCard key={e.href} entry={e} locked={locked} />
        ))}
      </div>

      {/* Cartão final — esqueleto comum (Alternativa A, 4/dez/2026) */}
      <LicenceStudyNote variant="balloons" />
    </div>
  );
}
