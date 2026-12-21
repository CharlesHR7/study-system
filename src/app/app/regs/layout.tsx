import React from 'react';
import Link from 'next/link';
import { FileText, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import RegsBackButton from './RegsBackButton';

export default function RegsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <ShieldCheck className="h-3 w-3 text-[#0d213f]" />
            <span>REGS – CARs &amp; Standards</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            <T k="rgTitle" />
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            <T k="rgDesc" />
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <RegsBackButton />

          {/* Study Sheets — entrada única da casa (a família Compass
              legada foi aposentada, 21/dez/2026) */}
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
          >
            <Link href={ROUTES.compassSheets} className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <T k="sbSheets" />
            </Link>
          </Button>
        </div>
      </div>

      {children}
    </div>
  );
}
