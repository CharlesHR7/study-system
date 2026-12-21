'use client';

import { useLang, type Lang } from '@/lib/i18n';

// Data formatada no idioma ACTIVO (QA do dono, 21/dez/2026): a língua
// vive no cliente (LanguageProvider/localStorage), por isso a data dos
// cartões de espaço e da Student Home não pode ser formatada no
// servidor — o fmtDate antigo de SpaceBits fixava 'en' e mostrava
// "Dec 29, 2026" dentro da interface em português. Mesmo mapa de
// locales das homes de espaço (MSpaceHome & c.ª).
const LOCALES: Record<Lang, string> = { en: 'en', pt: 'pt-BR', es: 'es', fr: 'fr-CA' };

export function LocalizedDate({ iso }: { iso: string | null | undefined }) {
  const { lang } = useLang();
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return <>{new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: 'medium' }).format(d)}</>;
}
