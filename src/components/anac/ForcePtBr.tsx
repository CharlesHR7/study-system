'use client';

// src/components/anac/ForcePtBr.tsx
//
// ANAC One (30/nov/2026): a área do ANAC é TODA em PT-BR — decisão do
// Charles registrada no DESIGN do ANAC One (a prova da ANAC é em
// português; exceção deliberada à regra de inglês da família). Este
// componente mora nos layouts da área: ao montar, fixa o idioma do app
// em 'pt'; ao sair da área, devolve o idioma que a pessoa tinha. Não
// grava preferência nova — o idioma fora da área continua sendo o dela.

import { useEffect } from 'react';

import { useLang, type Lang } from '@/lib/i18n';

export default function ForcePtBr() {
  const { lang, setLang } = useLang();

  useEffect(() => {
    const previous: Lang = lang;
    if (previous !== 'pt') setLang('pt');
    return () => {
      if (previous !== 'pt') setLang(previous);
    };
    // Só na montagem/desmontagem da área — `lang` muda por nós mesmos.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
