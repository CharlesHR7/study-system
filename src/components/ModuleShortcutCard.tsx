'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import * as Ent from '@/lib/entitlementsClient';
import { licenceUnlockHref } from '@/lib/routes';

type Props = {
  title: string;
  description?: string;
  href: string;

  /**
   * Key used for entitlement check, e.g:
   * "m.airframe", "e.rating-avionics", "regs.core", etc.
   */
  moduleKey: string;

  /**
   * Optional: show a tiny badge in the corner
   */
  badgeText?: string;

  /**
   * Optional: disable card even if unlocked (e.g. coming soon)
   */
  disabled?: boolean;

  /**
   * Optional icon for hub cards
   */
  icon?: React.ReactNode;
};

export default function ModuleShortcutCard({
  title,
  description,
  href,
  moduleKey,
  badgeText,
  disabled,
  icon,
}: Props) {
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<Ent.StudentState | null>(null);

  useEffect(() => {
    let alive = true;

    (async () => {
      const s = await Ent.getStudentState();
      if (!alive) return;
      setStudent(s);
      setReady(true);
    })();

    return () => {
      alive = false;
    };
  }, []);

  // Access comes ONLY from the licence-plan map (single source of truth) —
  // the legacy flat module-grant list is no longer consulted.
  const unlocked = useMemo(() => {
    if (!ready) return false;
    return Ent.canAccessModuleFromState(student, moduleKey);
  }, [ready, student, moduleKey]);

  const isLogbook = useMemo(() => {
    const k = (moduleKey || '').toLowerCase();
    return k.includes('logbook');
  }, [moduleKey]);

  const canOpen = !!unlocked && !disabled;

  // Decide CTA target + label. Travado: o destino é o cartão de
  // desbloqueio no topo da página da licença (Esqueleto, estágio 2 —
  // design 6.3/6.4), não mais Meus Planos; licença sem página de
  // desbloqueio cai pra Meus Planos pelo próprio helper.
  const ctaHref = canOpen
    ? href
    : licenceUnlockHref(moduleKey.split('.')[0]);
  const ctaLabel = !ready
    ? 'Loading…'
    : canOpen
      ? 'Open'
      : disabled
        ? 'Coming soon'
        : 'Manage access';

  // Lock badge label (simple heuristic)
  const lockLabel = isLogbook ? 'Requires Premium' : 'Locked';

  return (
    <Card className="relative h-full overflow-hidden rounded-[30px] border-[#d7dee8] bg-white shadow-sm">

      <div className="relative h-full flex flex-col">
        <CardHeader className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              {icon ? (
                <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]">
                  {icon}
                </div>
              ) : null}

              <div className="space-y-1">
                <CardTitle className="text-base text-[#0d213f]">{title}</CardTitle>
                {description ? (
                  <CardDescription className="text-sm text-[#64748b]">
                    {description}
                  </CardDescription>
                ) : null}
              </div>
            </div>

            {badgeText ? (
              <Badge
                variant="secondary"
                className="shrink-0 bg-[#f7f8fa] text-[#334155] border border-[#d7dee8]"
              >
                {badgeText}
              </Badge>
            ) : null}
          </div>

          {/* Lock status */}
          {!ready ? (
            <Badge
              variant="outline"
              className="w-fit border-[#d7dee8] bg-[#f7f8fa] text-[#334155]"
            >
              …
            </Badge>
          ) : unlocked ? null : disabled ? (
            <Badge
              variant="outline"
              className="w-fit border-[#d7dee8] bg-[#f7f8fa] text-[#334155]"
            >
              Coming soon
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="w-fit gap-1 border-[#d7dee8] bg-[#f7f8fa] text-[#334155]"
            >
              <Lock className="h-3 w-3" />
              {lockLabel}
            </Badge>
          )}
        </CardHeader>

        <CardFooter className="mt-auto">
          <Button
            asChild
            className="w-full bg-[#0b1e3a] text-white hover:bg-[#122e56] border border-[#0b1e3a]"
            disabled={!ready ? true : disabled ? true : false}
            variant="outline"
          >
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
