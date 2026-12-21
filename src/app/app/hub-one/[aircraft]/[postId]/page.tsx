import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Wrench,
  Search,
  Target,
  CircleCheck,
} from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { canResolveQuestion, canValidatePost, getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import type { HubPinDescriptor } from '@/lib/hub/constants';
import { getHubAircraftBySlug, getHubAircraftLabels } from '@/lib/hub/aircraft';
import { T, type DictKey } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  FlagPostButton,
  HubEditPostButton,
  HubEditReplyButton,
  MarkWorkedButton,
  QuestionStateButtons,
  ReplyForm,
  ValidatePanel,
  WorkedButton,
} from '@/components/hub/HubPostActions';
import { getEditedAtMap } from '@/lib/editedAt';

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
      <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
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
  const meta = await getHubAircraftBySlug(aircraft);
  if (!meta) notFound();

  const post = await prisma.hubPost.findUnique({
    where: { id: postId },
    include: {
      author: { select: { id: true, email: true, username: true } },
      reporter: { select: { id: true, email: true, username: true } },
      sourceQuestion: { select: { id: true } },
      convertedSolution: { select: { id: true } },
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

  // Marca "(editado)": SQL cru fail-soft (ver lib/editedAt).
  const [postEditedMap, replyEditedMap] = await Promise.all([
    getEditedAtMap('HubPost', [post.id]),
    getEditedAtMap(
      'HubReply',
      post.replies.map((r) => r.id),
    ),
  ]);
  const postEdited = postEditedMap.has(post.id);

  const isQuestion = post.kind === 'question';
  const isResolved = isQuestion && post.status === 'resolved';
  const winningReply = post.winningReplyId
    ? (post.replies.find((r) => r.id === post.winningReplyId) ?? null)
    : null;

  const labels = await getHubAircraftLabels();
  const myProfile = await getHubProfile(user);
  // Escada de privilégios: resolver (marcar/reabrir) = quem perguntou,
  // moderador ou Especialista desta aeronave; publicar como solução =
  // quem perguntou ou moderador. Sinalizar = Colaborador+ (não o autor).
  const canResolveQ = canResolveQuestion(user, myProfile, post);
  const canFlag =
    post.authorId !== user.id && (myProfile.validatedTotal >= 1 || myProfile.isModerator);

  // Histórico completo fica guardado (auditoria): no máximo UMA validação
  // ativa por post; as anuladas aparecem só no aviso de anulação.
  const activeValidation = post.validations.find((v) => !v.annulledAt) ?? null;
  const annulledValidation = activeValidation
    ? null
    : (post.validations.find((v) => v.annulledAt) ?? null);
  const validated = !!activeValidation;
  const myMark = post.workedMarks.some((m) => m.userId === user.id);

  // Pins de nível de quem aparece nesta página (autor do post, autores
  // das respostas, validador, relator) — especialista avaliado NESTA
  // aeronave.
  const pinsByUser = new Map<string, HubPinDescriptor[]>();
  {
    const people = new Map<string, { email: string; username: string | null }>();
    people.set(post.author.id, { email: post.author.email, username: post.author.username });
    if (post.reporter) {
      people.set(post.reporter.id, { email: post.reporter.email, username: post.reporter.username });
    }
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
        pinsByUser.set(id, hubPinDescriptors(prof, { aircraft: post.aircraft, labels }));
      }),
    );
  }

  // Painel de validação: soluções sem validação ativa, E perguntas
  // NOMEADAS (resolvidas por quem perguntou, ainda não convertidas) —
  // nelas o ato de validar É o crédito do especialista: a rota converte
  // + valida na mesma transação. A elegibilidade da pergunta é a da
  // autoria que a solução TERIA (autor = resposta marcada; relator =
  // quem perguntou), pela mesma canValidatePost.
  let validateUi: React.ReactNode = null;
  const creditableQuestion =
    isQuestion && isResolved && !post.convertedSolution && !!winningReply;
  if ((!isQuestion && !validated) || creditableQuestion) {
    const profile = myProfile;
    const replierIds = [...new Set(post.replies.map((r) => r.authorId))];
    const check = await canValidatePost(
      user,
      profile,
      creditableQuestion
        ? { authorId: winningReply!.authorId, aircraft: post.aircraft, reporterId: post.authorId }
        : { authorId: post.authorId, aircraft: post.aircraft, reporterId: post.reporterId },
      replierIds,
    );
    if (check.ok) {
      validateUi = (
        <Card className="rounded-[20px] border-[#bbf7d0] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
              <ShieldCheck className="h-5 w-5 text-[#15803d]" />
              <T k="hbModeratorPanel" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ValidatePanel postId={post.id} />
          </CardContent>
        </Card>
      );
    } else if (profile.isModerator || profile.specialistAircraft.includes(post.aircraft)) {
      // É moderador/especialista, mas está travado pela regra anti-esquema.
      const reasonKey: DictKey =
        check.reasonCode === 'own'
          ? 'hbReasonOwn'
          : check.reasonCode === 'replied'
            ? 'hbReasonReplied'
            : check.reasonCode === 'reporter'
              ? 'hbReasonReporter'
              : 'hbReasonRole';
      validateUi = (
        <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3 text-sm text-[#64748b]">
          <T k="hbCannotValidate" /> <T k={reasonKey} />
        </div>
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href={`/app/hub-one/${aircraft}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="hbBackToAircraft" vars={{ name: meta.name }} />
          </Link>
        <div className="flex flex-wrap items-center gap-2">
          {isQuestion ? (
            <Badge className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
              <HelpCircle className="h-3 w-3" /> <T k="hbKindQuestion" />
            </Badge>
          ) : (
            <Badge className="gap-1 border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a]" variant="outline">
              <Wrench className="h-3 w-3" /> <T k="hbKindSolution" />
            </Badge>
          )}
          {isQuestion && (
            <Badge
              className={
                isResolved
                  ? 'gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]'
                  : 'gap-1 border-[#d7dee8] bg-white text-[#64748b]'
              }
              variant="secondary"
            >
              <CheckCircle2 className="h-3 w-3" />{' '}
              <T k={isResolved ? 'hbStatusResolved' : 'hbStatusOpen'} />
            </Badge>
          )}
          {validated && (
            <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
              <BadgeCheck className="h-3 w-3" /> <T k="hbValidatedSolution" />
            </Badge>
          )}
          {post.ataChapter && (
            <Badge className="border-[#d7dee8] bg-[#f7f8fa] font-mono text-[#0b1e3a]" variant="outline">
              ATA {post.ataChapter}
            </Badge>
          )}
        </div>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a]">{post.title}</h1>
        <p className="text-xs text-[#64748b]">
          <T k="hbBy" /> {hubDisplayName(post.author)}{' '}
          <LevelPins pins={pinsByUser.get(post.author.id) ?? []} /> ·{' '}
          {post.createdAt.toLocaleDateString('en-CA')}
          {postEdited && (
            <>
              {' '}
              · <T k="hbEdited" />
            </>
          )}
        </p>
        {post.authorId === user.id && (
          <div className="pt-1">
            <HubEditPostButton
              postId={post.id}
              kind={post.kind}
              initial={{
                title: post.title,
                ataChapter: post.ataChapter ?? '',
                symptom: post.symptom,
                investigation: post.investigation ?? '',
                rootCause: post.rootCause ?? '',
                fix: post.fix ?? '',
                reference: post.reference ?? '',
              }}
            />
          </div>
        )}
        {!isQuestion && post.reporter && (
          <p className="text-xs text-[#64748b]">
            <T k="hbCaseReporter" /> {hubDisplayName(post.reporter)}{' '}
            <LevelPins pins={pinsByUser.get(post.reporter.id) ?? []} />
          </p>
        )}
      </div>

      <HubDisclaimer />

      {/* Solução convertida: de onde ela veio */}
      {!isQuestion && post.sourceQuestion && (
        <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3 text-sm text-[#334155]">
          <T k="hbFromQuestion" />{' '}
          <Link
            href={`/app/hub-one/${aircraft}/${post.sourceQuestion.id}`}
            className="font-medium text-[#b45309] underline"
          >
            <T k="hbViewQuestion" />
          </Link>
        </div>
      )}

      {/* Estado da pergunta: nomeação pendente do crédito (âmbar) ou
          já creditada/convertida (verde). */}
      {isResolved && !post.convertedSolution && (
        <div className="rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 text-sm text-[#92400e]">
          <T k="hbAwaitingValidation" />
        </div>
      )}
      {isResolved && post.convertedSolution && (
        <div className="rounded-[20px] border border-[#bbf7d0] bg-[#dcfce7] px-4 py-3 text-sm text-[#14532d]">
          <T k="hbResolvedBanner" />
        </div>
      )}
      {isQuestion && (
        <QuestionStateButtons
          convertedId={post.convertedSolution?.id ?? null}
          aircraft={aircraft}
        />
      )}
      {isQuestion && canFlag && (
        <div>
          <FlagPostButton postId={post.id} />
        </div>
      )}

      {/* Validation status */}
      {validated && activeValidation && (
        <div className="rounded-[20px] border border-[#bbf7d0] bg-[#dcfce7] px-4 py-3 text-sm text-[#14532d]">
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
          {activeValidation.reporterPointsAwarded > 0 && post.reporter && (
            <span className="block mt-1 text-[#166534]">
              <T k="hbCaseReporter" /> {hubDisplayName(post.reporter)}:{' '}
              <T k="hbPointsAwarded" vars={{ points: activeValidation.reporterPointsAwarded }} />
            </span>
          )}
          {activeValidation.note && (
            <span className="block mt-1 text-[#166534]">“{activeValidation.note}”</span>
          )}
        </div>
      )}
      {annulledValidation && (
        <div className="rounded-[20px] border border-[#fecaca] bg-[#fee2e2] px-4 py-3 text-sm text-[#7f1d1d]">
          <T k="hbAnnulledA" />{' '}
          <strong>
            <T k="hbAnnulledStrong" />
          </strong>{' '}
          <T k="hbAnnulledB" />
        </div>
      )}

      {/* Structured body */}
      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardContent className="space-y-5 pt-6">
          <Section icon={<CircleCheck className="h-4 w-4" />} title={<T k="hbSymptom" />}>
            {post.symptom}
          </Section>
          {post.investigation && (
            <Section
              icon={<Search className="h-4 w-4" />}
              title={<T k={isQuestion ? 'hbTriedLabel' : 'hbInvestigation'} />}
            >
              {post.investigation}
            </Section>
          )}
          {!isQuestion && post.rootCause && (
            <Section icon={<Target className="h-4 w-4" />} title={<T k="hbRootCause" />}>
              {post.rootCause}
            </Section>
          )}
          {!isQuestion && post.fix && (
            <Section icon={<Wrench className="h-4 w-4" />} title={<T k="hbFix" />}>
              {post.fix}
            </Section>
          )}
          {post.reference && (
            <Section icon={<BookOpen className="h-4 w-4" />} title={<T k="hbReference" />}>
              {post.reference}
            </Section>
          )}
        </CardContent>
      </Card>

      {/* Resposta vencedora fixada (pergunta resolvida) */}
      {isQuestion && winningReply && (
        <Card className="rounded-[20px] border-[#bbf7d0] bg-[#f0fdf4] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="space-y-2 pt-5">
            <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#15803d]">
              <CheckCircle2 className="h-4 w-4" />
              <T k="hbWinningAnswer" />
            </h3>
            <div className="text-xs text-[#64748b]">
              <span className="font-semibold text-[#0b1e3a]">{hubDisplayName(winningReply.author)}</span>{' '}
              <LevelPins pins={pinsByUser.get(winningReply.authorId) ?? []} /> ·{' '}
              {winningReply.createdAt.toLocaleDateString('en-CA')}
              {replyEditedMap.has(winningReply.id) && (
                <>
                  {' '}
                  · <T k="hbEdited" />
                </>
              )}
            </div>
            {winningReply.authorId === user.id && (
              <HubEditReplyButton postId={post.id} replyId={winningReply.id} initialBody={winningReply.body} />
            )}
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">{winningReply.body}</p>
          </CardContent>
        </Card>
      )}

      {/* Worked-for-me signal — só em soluções; na pergunta, o sinal é
          a resposta marcada como "a que funcionou". */}
      {!isQuestion && (
        <Card className="rounded-[20px] border-[#d7dee8] bg-[#f7f8fa] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-5 space-y-2">
            <WorkedButton postId={post.id} initialMarked={myMark} initialCount={post.workedMarks.length} />
            <p className="text-xs text-[#64748b]">
              <T k="hbWorkedNote" />
            </p>
            {canFlag && <FlagPostButton postId={post.id} />}
          </CardContent>
        </Card>
      )}

      {validateUi}

      {/* Replies */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          <T k="hbReplies" /> ({post.replies.length})
        </h2>
        {post.replies.map((r) => {
          const isWinning = isQuestion && post.winningReplyId === r.id;
          return (
            <div
              key={r.id}
              className={
                isWinning
                  ? 'rounded-[20px] border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 shadow-[0_8px_28px_rgba(13,33,63,0.05)]'
                  : 'rounded-[20px] border border-[#d7dee8] bg-white px-4 py-3 shadow-[0_8px_28px_rgba(13,33,63,0.05)]'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-[#64748b]">
                  <span className="font-semibold text-[#0b1e3a]">{hubDisplayName(r.author)}</span>{' '}
                  <LevelPins pins={pinsByUser.get(r.authorId) ?? []} /> ·{' '}
                  {r.createdAt.toLocaleDateString('en-CA')}
                  {replyEditedMap.has(r.id) && (
                    <>
                      {' '}
                      · <T k="hbEdited" />
                    </>
                  )}
                  {isWinning && (
                    <span className="ml-2 font-semibold text-[#15803d]">
                      · <T k="hbWinningAnswer" />
                    </span>
                  )}
                </div>
                <span className="inline-flex flex-wrap items-center gap-2">
                  {r.authorId === user.id && (
                    <HubEditReplyButton postId={post.id} replyId={r.id} initialBody={r.body} />
                  )}
                  {isQuestion && canResolveQ && (
                    <MarkWorkedButton
                      postId={post.id}
                      replyId={r.id}
                      isWinning={post.winningReplyId === r.id}
                    />
                  )}
                </span>
              </div>
              <p className="mt-1 whitespace-pre-wrap text-sm text-[#334155]">{r.body}</p>
            </div>
          );
        })}
        <Card className="rounded-[20px] border-[#d7dee8] bg-[#f7f8fa] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-5">
            <ReplyForm postId={post.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
