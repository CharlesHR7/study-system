import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  ShieldCheck,
  Wrench,
  Search,
  Target,
  CircleCheck,
} from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { canValidatePost, getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import { hubAircraftBySlug, type HubPinDescriptor } from '@/lib/hub/constants';
import { T, type DictKey } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ReplyForm, ValidatePanel, WorkedButton } from '@/components/hub/HubPostActions';

export const dynamic = 'force-dynamic';

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#0d213f]">
        {icon}
        {title}
      </h3>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">{children}</p>
    </div>
  );
}

export default async function HubPostPage({
  params,
}: {
  params: Promise<{ aircraft: string; postId: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { aircraft, postId } = await params;
  const meta = hubAircraftBySlug(aircraft);
  if (!meta) notFound();

  const post = await prisma.hubPost.findUnique({
    where: { id: postId },
    include: {
      author: { select: { id: true, email: true, username: true } },
      replies: {
        orderBy: { createdAt: 'asc' },
        include: { author: { select: { email: true, username: true } } },
      },
      workedMarks: { select: { userId: true } },
      validations: {
        orderBy: { createdAt: 'desc' },
        include: { validator: { select: { email: true, username: true } } },
      },
    },
  });
  if (!post || post.aircraft !== aircraft) notFound();

  // Histórico completo fica guardado (auditoria): no máximo UMA validação
  // ativa por post; as anuladas aparecem só no aviso de anulação.
  const activeValidation = post.validations.find((v) => !v.annulledAt) ?? null;
  const annulledValidation = activeValidation
    ? null
    : (post.validations.find((v) => v.annulledAt) ?? null);
  const validated = !!activeValidation;
  const myMark = post.workedMarks.some((m) => m.userId === user.id);

  // Pins de nível de quem aparece nesta página (autor do post, autores
  // das respostas, validador) — especialista avaliado NESTA aeronave.
  const pinsByUser = new Map<string, HubPinDescriptor[]>();
  {
    const people = new Map<string, { email: string; username: string | null }>();
    people.set(post.author.id, { email: post.author.email, username: post.author.username });
    for (const r of post.replies) {
      people.set(r.authorId, { email: r.author.email, username: r.author.username });
    }
    if (activeValidation) {
      people.set(activeValidation.validatorId, {
        email: activeValidation.validator.email,
        username: activeValidation.validator.username,
      });
    }
    await Promise.all(
      [...people.entries()].map(async ([id, u]) => {
        const prof = await getHubProfile({ id, email: u.email, username: u.username });
        pinsByUser.set(id, hubPinDescriptors(prof, { aircraft: post.aircraft }));
      }),
    );
  }

  // Painel de validação: só aparece quando ainda não há validação ativa.
  let validateUi: React.ReactNode = null;
  if (!validated) {
    const profile = await getHubProfile(user);
    const replierIds = [...new Set(post.replies.map((r) => r.authorId))];
    const check = await canValidatePost(
      user,
      profile,
      { authorId: post.authorId, aircraft: post.aircraft },
      replierIds,
    );
    if (check.ok) {
      validateUi = (
        <Card className="rounded-[30px] border-[#bbf7d0] bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-[#0d213f]">
              <ShieldCheck className="h-5 w-5 text-[#15803d]" />
              <T k="hbModeratorPanel" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ValidatePanel postId={post.id} />
          </CardContent>
        </Card>
      );
    } else if (profile.isFoundingModerator || profile.specialistAircraft.includes(post.aircraft)) {
      // É moderador/especialista, mas está travado pela regra anti-esquema.
      const reasonKey: DictKey =
        check.reasonCode === 'own'
          ? 'hbReasonOwn'
          : check.reasonCode === 'replied'
            ? 'hbReasonReplied'
            : 'hbReasonRole';
      validateUi = (
        <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3 text-sm text-[#64748b]">
          <T k="hbCannotValidate" /> <T k={reasonKey} />
        </div>
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link
          href={`/app/hub-one/${aircraft}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b] hover:text-[#0d213f]"
        >
          <ArrowLeft className="h-3 w-3" /> {meta.name}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {validated && (
            <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
              <BadgeCheck className="h-3 w-3" /> <T k="hbValidatedSolution" />
            </Badge>
          )}
          {post.ataChapter && (
            <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
              ATA {post.ataChapter}
            </Badge>
          )}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0d213f]">{post.title}</h1>
        <p className="text-xs text-[#64748b]">
          <T k="hbBy" /> {hubDisplayName(post.author)}{' '}
          <LevelPins pins={pinsByUser.get(post.author.id) ?? []} /> ·{' '}
          {post.createdAt.toLocaleDateString('en-CA')}
        </p>
      </div>

      <HubDisclaimer />

      {/* Validation status */}
      {validated && activeValidation && (
        <div className="rounded-2xl border border-[#bbf7d0] bg-[#dcfce7] px-4 py-3 text-sm text-[#14532d]">
          <span className="font-semibold">
            <T k="hbFinallyValidated" />
          </span>{' '}
          <T k="hbBy" /> {hubDisplayName(activeValidation.validator)}{' '}
          <LevelPins pins={pinsByUser.get(activeValidation.validatorId) ?? []} /> <T k="hbOn" />{' '}
          {activeValidation.createdAt.toLocaleDateString('en-CA')}
          {activeValidation.pointsAwarded > 0 ? (
            <>
              {' '}
              <T k="hbPointsAwarded" vars={{ points: activeValidation.pointsAwarded }} />
            </>
          ) : (
            <>
              {' '}
              <T k="hbPointsZero" />
            </>
          )}
          {activeValidation.note && (
            <span className="block mt-1 text-[#166534]">“{activeValidation.note}”</span>
          )}
        </div>
      )}
      {annulledValidation && (
        <div className="rounded-2xl border border-[#fecaca] bg-[#fee2e2] px-4 py-3 text-sm text-[#7f1d1d]">
          <T k="hbAnnulledA" />{' '}
          <strong>
            <T k="hbAnnulledStrong" />
          </strong>{' '}
          <T k="hbAnnulledB" />
        </div>
      )}

      {/* Structured body */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardContent className="space-y-5 pt-6">
          <Section icon={<CircleCheck className="h-4 w-4" />} title={<T k="hbSymptom" />}>
            {post.symptom}
          </Section>
          <Section icon={<Search className="h-4 w-4" />} title={<T k="hbInvestigation" />}>
            {post.investigation}
          </Section>
          <Section icon={<Target className="h-4 w-4" />} title={<T k="hbRootCause" />}>
            {post.rootCause}
          </Section>
          <Section icon={<Wrench className="h-4 w-4" />} title={<T k="hbFix" />}>
            {post.fix}
          </Section>
          {post.reference && (
            <Section icon={<BookOpen className="h-4 w-4" />} title={<T k="hbReference" />}>
              {post.reference}
            </Section>
          )}
        </CardContent>
      </Card>

      {/* Worked-for-me signal */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
        <CardContent className="pt-5 space-y-2">
          <WorkedButton postId={post.id} initialMarked={myMark} initialCount={post.workedMarks.length} />
          <p className="text-xs text-[#64748b]">
            <T k="hbWorkedNote" />
          </p>
        </CardContent>
      </Card>

      {validateUi}

      {/* Replies */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
          <T k="hbReplies" /> ({post.replies.length})
        </h2>
        {post.replies.map((r) => (
          <div key={r.id} className="rounded-2xl border border-[#d7dee8] bg-white px-4 py-3">
            <div className="text-xs text-[#64748b]">
              <span className="font-semibold text-[#0d213f]">{hubDisplayName(r.author)}</span>{' '}
              <LevelPins pins={pinsByUser.get(r.authorId) ?? []} /> ·{' '}
              {r.createdAt.toLocaleDateString('en-CA')}
            </div>
            <p className="mt-1 whitespace-pre-wrap text-sm text-[#334155]">{r.body}</p>
          </div>
        ))}
        <Card className="rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
          <CardContent className="pt-5">
            <ReplyForm postId={post.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
