import type { Metadata } from 'next';

import HomePage from '@/components/home/HomePage';
import { STUDY_SHEET_META } from '@/lib/studySheets/data';

// A landing é um componente de cliente (vive do LanguageProvider);
// este wrapper de servidor existe para a página poder declarar a
// sua metadata — títulos/descrições por página + canonical, sem
// hreflang (a língua é uma preferência do cliente sobre o MESMO
// URL). O conteúdo mora em components/home/HomePage.tsx.
// Landing nova (21/dez/2026, mock aprovado): a revista saiu da
// landing e vive na sua casa (/aviation) e no chrome; o wrapper
// só busca as contagens das Study Sheets para a faixa de números.
export const metadata: Metadata = {
  title: 'Hangar 101 — Aircraft Maintenance Exam Prep & Training',
  description:
    'Pass your aircraft maintenance licence exam — AME (Transport Canada), FAA A&P, ANAC MMA and EASA Part-66 question banks in the real exam format, aircraft familiarization courses and continuing training. Try the free demo, no card required.',
  alternates: { canonical: '/' },
};

// ISR (23/dez/2026, auditoria de CPU da Vercel): a landing só lê o
// registo em memória das folhas — nada por pedido nem por utilizador.
// Gerada uma vez e servida da CDN; regenera no máximo 1×/hora.
export const revalidate = 3600;

export default async function Page() {
  // Study Sheets nos números da landing: contagens computadas AQUI
  // no servidor a partir do registo de folhas — o componente de
  // cliente recebe só os dois números, sem arrastar o sheets.json
  // (1,5 MB) pro bundle.
  const sheetStats = {
    sheets: STUDY_SHEET_META.length,
    fixation: STUDY_SHEET_META.reduce((s, sh) => s + sh.fixationCount, 0),
  };
  return <HomePage sheetStats={sheetStats} />;
}
