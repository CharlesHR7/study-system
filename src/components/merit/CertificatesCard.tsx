'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { getFamCourse } from '@/lib/fam/courses';
import { ROUTES } from '@/lib/routes';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type CertificateRow = {
  course: string;
  certificateId: string;
  finalPct: number | null;
  completedAt: string;
  certificateAvailable: boolean;
};

/**
 * Certificados de conclusão (Fase 1 FAA, 16/dez/2026): lista as
 * conclusões de curso registadas NO SERVIDOR do aluno. Cursos com
 * registo de conformidade (horas declaradas) ligam ao certificado;
 * os outros mostram a conclusão registada, sem documento — nada se
 * promete antes de existir. Sem conclusões, o cartão não renderiza.
 *
 * Fronteira: isto NÃO é a medalha K-17 (CourseMedalsCard) — a
 * medalha é a marca de estudo da comunidade; o certificado é o
 * documento formal de conclusão. Os dois vivem lado a lado sem se
 * confundirem.
 */
export default function CertificatesCard() {
  const { t } = useLang();
  const [rows, setRows] = useState<CertificateRow[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/fam/certificates');
        if (!res.ok) throw new Error('load failed');
        const data = (await res.json()) as { certificates?: CertificateRow[] };
        if (!cancelled) setRows(Array.isArray(data.certificates) ? data.certificates : []);
      } catch {
        if (!cancelled) setRows([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!rows || rows.length === 0) return null;

  const fmtDate = (iso: string) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
      ? ''
      : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
          <Award className="h-5 w-5 text-[#b45309]" />
          {t('certTitle')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-[#eef1f5]">
          {rows.map((row) => {
            const course = getFamCourse(row.course);
            return (
              <li
                key={row.certificateId}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0b1e3a]">
                    {course?.title ?? row.course}
                  </p>
                  <p className="text-xs text-[#64748b]">
                    {t('certCompletedOn').replace('{date}', fmtDate(row.completedAt))}
                    {row.finalPct !== null ? ` · ${row.finalPct}%` : ''}
                  </p>
                </div>
                {row.certificateAvailable ? (
                  <Link
                    href={ROUTES.famCourseSub(row.course, 'certificate')}
                    className="shrink-0 rounded-full border border-[#0b1e3a] bg-[#0b1e3a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#122e56]"
                  >
                    {t('certView')}
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1.5 text-xs font-medium text-[#64748b]">
                    {t('certRecorded')}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
