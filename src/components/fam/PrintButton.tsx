'use client';

import { Printer } from 'lucide-react';

import { Button } from '@/components/ui/button';

/** Botão de impressão do certificado (o aluno guarda o PDF pelo diálogo do navegador). */
export default function PrintButton({ label }: { label: string }) {
  return (
    <Button
      type="button"
      size="sm"
      className="no-print border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
      onClick={() => window.print()}
    >
      <Printer className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );
}
