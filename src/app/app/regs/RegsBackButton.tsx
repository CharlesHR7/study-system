'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';

// Retorno do REGS consciente da licença (correção 2026-12-01): o REGS serve
// todas as licenças AME, mas o back era fixo "Back to M". As páginas de
// origem (Study Hub e os hubs M/E/S) ligam com ?from=<ctx>; o contexto fica
// guardado na sessão pra sobreviver à navegação interna (cars/standards).
// Sem contexto conhecido, o pai comum a todas as licenças é o Study Hub.
const CONTEXTS: Record<string, { href: string; label: string }> = {
  m: { href: ROUTES.m, label: 'Back to M' },
  e: { href: ROUTES.e, label: 'Back to E' },
  s: { href: ROUTES.s, label: 'Back to S' },
  balloons: { href: ROUTES.balloons, label: 'Back to Balloons' },
  hub: { href: ROUTES.appHub, label: 'Back to Study Hub' },
};

const STORAGE_KEY = 'regsFrom';

export default function RegsBackButton() {
  const [ctx, setCtx] = useState(CONTEXTS.hub);

  useEffect(() => {
    try {
      const from = new URLSearchParams(window.location.search).get('from');
      if (from && CONTEXTS[from]) {
        sessionStorage.setItem(STORAGE_KEY, from);
        setCtx(CONTEXTS[from]);
        return;
      }
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved && CONTEXTS[saved]) setCtx(CONTEXTS[saved]);
    } catch {
      // sem storage — fica o pai comum (Study Hub)
    }
  }, []);

  return (
    <Button
      asChild
      variant="outline"
      size="sm"
      className="btn-outline-light"
    >
      <Link href={ctx.href} className="flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        {ctx.label}
      </Link>
    </Button>
  );
}
