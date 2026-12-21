import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Award } from 'lucide-react';

import { getFamCourse } from '@/lib/fam/courses';
import { getSessionUser } from '@/lib/serverAuth';
import { prisma } from '@/lib/prisma';
import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import {
  INSTRUCTOR_OF_RECORD,
  courseCompliance,
} from '@/lib/fam/courseCompliance';
import { courseMedalCourse } from '@/lib/courseMedals';
import {
  evaluateAndRecordCompletion,
  getCourseCompletion,
} from '@/lib/fam/completionServer';
import { getUserFullName, getUserProfileDetails } from '@/lib/userNameServer';
import PrintButton from '@/components/fam/PrintButton';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Certificado de conclusão de curso (Fase 1 do enquadramento FAA,
// 16/dez/2026). Documento gerado no servidor a partir do registro de
// conclusão do servidor — só existe quando a régua fechou (todos os
// módulos + Prova Final aprovada, nos cursos K-17). Os campos seguem
// a lista do guia FAA-G-8082-19 (parecer §2): nome do aluno, curso,
// nº de identificação do curso, descrição do conteúdo, horas de
// instrução declaradas, data, local, validade e instrutor.
//
// FRONTEIRA (a mesma das medalhas K-17): é um certificado de
// CONCLUSÃO de um curso de estudo da casa — não é certificação,
// licença, rating nem crédito regulamentar, e esta página não alega
// aceitação por nenhuma autoridade. O documento imprime em inglês
// (é um documento formal, como as questões).
export const dynamic = 'force-dynamic';

function fmtDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function FamCertificatePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getFamCourse(slug);
  if (!course) notFound();

  const sessionUser = await getSessionUser();

  if (!sessionUser) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-10">
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
              <Award className="h-5 w-5" />
              <T k="certTitle" />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-[#334155]">
              <T k="certSignIn" />
            </p>
            <Button asChild size="sm" className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
              <Link href={ROUTES.login}>
                <T k="certSignInCta" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Avaliação preguiçosa: se a régua fechou desde a última visita, a
  // conclusão nasce aqui. Fail-soft — sem tabelas, cai pro estado
  // "ainda não concluído".
  await evaluateAndRecordCompletion(sessionUser.id, slug).catch(() => null);
  const completion = await getCourseCompletion(sessionUser.id, slug);
  const compliance = courseCompliance(slug);

  if (!completion || !compliance) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-10">
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
              <Award className="h-5 w-5" />
              <T k="certTitle" />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-[#334155]">
              <T k={completion ? 'certNotYetAvailable' : 'certNotCompleted'} />
            </p>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="rounded-full border-[#d7dee8] font-semibold text-[#0b1e3a]"
            >
              <Link href={ROUTES.famCourse(slug)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                <T k="certBackToCourse" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const fullName = await getUserFullName(sessionUser.id);
  // Licença declarada pelo aluno (extensão da Fase 1, 16/dez/2026):
  // se ele preencheu tipo/número no perfil, o certificado ganha uma
  // linha — rotulada como DECLARADA pelo aluno, sem qualquer alegação
  // de verificação pela casa. Sem os campos, o documento não muda.
  const profileDetails = await getUserProfileDetails(sessionUser.id);
  const declaredLicence = [profileDetails.licenceType, profileDetails.licenceNumber]
    .filter((v): v is string => !!v)
    .join(' · ');
  const userRow = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: { username: true, email: true },
  });
  const fallbackName =
    userRow?.username?.trim() || (userRow?.email ?? sessionUser.email).split('@')[0];
  const studentName = fullName ?? fallbackName;
  const completedDate = fmtDate(completion.completedAt);
  const passMark = courseMedalCourse(slug)?.passMark ?? 70;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <Button
          asChild
          size="sm"
          variant="outline"
          className="rounded-full border-[#d7dee8] font-semibold text-[#0b1e3a]"
        >
          <Link href={ROUTES.famCourse(slug)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            <T k="certBackToCourse" />
          </Link>
        </Button>
        <PrintButton label="Print / Save as PDF" />
      </div>

      {!fullName && (
        <p className="no-print mb-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <T k="certNameFallbackNote" />{' '}
          <Link href={`${ROUTES.account}#profile`} className="font-semibold underline">
            <T k="certNameFallbackCta" />
          </Link>
        </p>
      )}

      {/* ── O documento ─────────────────────────────────────────── */}
      <div className="cert-print-root rounded-[6px] border-4 border-double border-[#0b1e3a] bg-white px-6 py-8 shadow-sm md:px-12 md:py-12">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-[#64748b]">
          Hangar 101
        </p>
        <h1 className="mt-2 text-center font-serif text-3xl font-bold text-[#0b1e3a] md:text-4xl">
          Certificate of Completion
        </h1>
        <p className="mt-6 text-center text-sm text-[#334155]">
          This is to certify that
        </p>
        <p className="mt-2 border-b border-[#d7dee8] pb-3 text-center font-serif text-2xl font-semibold text-[#0b1e3a] md:text-3xl">
          {studentName}
        </p>
        <p className="mt-4 text-center text-sm text-[#334155]">
          has successfully completed the course
        </p>
        <p className="mt-1 text-center text-xl font-bold text-[#0b1e3a]">
          {course.title}
        </p>

        <dl className="mx-auto mt-8 grid max-w-xl gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Course identification No.
            </dt>
            <dd className="font-medium text-[#0b1e3a]">{compliance.courseIdNumber}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Certificate No.
            </dt>
            <dd className="font-medium text-[#0b1e3a]">{completion.certificateId}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Instruction hours
            </dt>
            <dd className="font-medium text-[#0b1e3a]">
              {compliance.declaredHours.toFixed(1)} hours
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Date of completion
            </dt>
            <dd className="font-medium text-[#0b1e3a]">{completedDate}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Location
            </dt>
            <dd className="font-medium text-[#0b1e3a]">{compliance.location}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Expiration date
            </dt>
            <dd className="font-medium text-[#0b1e3a]">
              None — record of completion
            </dd>
          </div>
          {completion.finalPct !== null && (
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
                Final Test result
              </dt>
              <dd className="font-medium text-[#0b1e3a]">
                {completion.finalPct}% (pass mark {passMark}%)
              </dd>
            </div>
          )}
          {declaredLicence && (
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
                Licence (declared by the student)
              </dt>
              <dd className="font-medium text-[#0b1e3a]">{declaredLicence}</dd>
            </div>
          )}
        </dl>

        <div className="mx-auto mt-6 max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
            Description of content
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#334155]">
            {compliance.syllabusSummary}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <p className="font-serif text-2xl italic text-[#0b1e3a]">
            {INSTRUCTOR_OF_RECORD.name}
          </p>
          <div className="mt-1 border-t border-[#0b1e3a] pt-2">
            <p className="text-sm font-semibold text-[#0b1e3a]">
              {INSTRUCTOR_OF_RECORD.name}
            </p>
            <p className="text-xs text-[#64748b]">
              {INSTRUCTOR_OF_RECORD.title} — {INSTRUCTOR_OF_RECORD.credential}
            </p>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-xl border-t border-[#eef1f5] pt-4 text-center text-[11px] leading-relaxed text-[#64748b]">
          This certificate records completion of a Hangar 101 study and
          professional-development course. It is not a licence,
          certification, rating or endorsement, and it does not replace
          training required by a regulator or an employer.
        </p>
      </div>
    </div>
  );
}
