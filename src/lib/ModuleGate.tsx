// src/lib/ModuleGate.tsx
import React from 'react';

import type { LicenseId } from '@/lib/routes';
import { getEffectiveFlag } from '@/lib/moduleFlags';

type Props = {
  licenseId: LicenseId;
  moduleId?: any; // opcional (home pode não ter)
  title: string;
  backHref?: string;
  children: React.ReactNode;
};

export default function ModuleGate({
  licenseId,
  moduleId,
  title,
  backHref,
  children,
}: Props) {
  const flag = getEffectiveFlag(licenseId as any, moduleId as any);

  if (flag.status === 'active') return <>{children}</>;

  return (
    <div className="mx-auto w-full max-w-3xl py-10">
      <div className="rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm">
        <div className="text-xs text-[#64748b]">Module status</div>
        <h1 className="mt-1 text-xl font-semibold text-[#0d213f]">{title}</h1>

        <div className="mt-3 inline-flex items-center rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs font-medium text-[#92400e]">
          {flag.status === 'coming_soon' ? 'Coming soon' : 'Under maintenance'}
        </div>

        <p className="mt-3 text-sm text-[#64748b]">
          {flag.message || 'This content is not available right now.'}
        </p>

        {backHref ? (
          <div className="mt-5">
            <a
              href={backHref}
              className="inline-flex items-center rounded-xl border border-[#d7dee8] bg-white px-4 py-2 text-sm font-medium text-[#0d213f] hover:bg-[#f7f8fa]"
            >
              Back
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
